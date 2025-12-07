import { useState } from "react";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Nation, alienIcon, Sector } from "@/lib/game-data";
import { useGame } from "@/context/game-context";
import { useToast } from "@/hooks/use-toast";
import { Sword, Shield, Flag, Globe, Skull, Radar, AlertTriangle, Crosshair, Users, Handshake, Radio, Truck, Eye, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import worldMap from '@assets/Screenshot_2025-12-06_6.59.28_PM_1765073079815.png';
import spyIcon from '@assets/generated_images/spy_or_secret_agent_icon.png';
import tradeIcon from '@assets/generated_images/trade_or_cargo_icon.png';

export default function Military() {
  const { gameState, setGameState } = useGame();
  const { toast } = useToast();
  const [selectedNation, setSelectedNation] = useState<Nation | null>(null);
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);
  const [mapError, setMapError] = useState(false);

  const handleMobilize = () => {
    setGameState(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        militaryReadiness: Math.min(100, prev.stats.militaryReadiness + 10)
      }
    }));
    toast({
      title: "Forces Mobilized",
      description: "Military readiness increased. Troops are on high alert.",
    });
  };

  const handleFortify = () => {
    setGameState(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        militaryReadiness: Math.min(100, prev.stats.militaryReadiness + 5)
      }
    }));
    toast({
      title: "Defenses Fortified",
      description: "Defensive positions strengthened across all sectors.",
    });
  };

  const handleFundXenoBiology = () => {
    if (gameState.alienThreat.researchProgress >= 100) {
        toast({ title: "Research Complete", description: "We have learned all we can for now.", variant: "default" });
        return;
    }
    setGameState(prev => ({
        ...prev,
        alienThreat: {
            ...prev.alienThreat,
            researchProgress: Math.min(100, prev.alienThreat.researchProgress + 10)
        }
    }));
    toast({
        title: "Research Funded",
        description: "Scientists are analyzing the signal patterns.",
    });
  };

  const handleInterceptComms = () => {
      toast({
          title: "Communications Intercepted",
          description: "Encrypted chatter from The Iron Syndicate suggests troop movements in the north.",
      });
  }

  const handleAction = (action: string, targetId: string) => {
    // Simulation Logic for Map Conquest
    if (action === 'conquer' && selectedSector) {
        setGameState(prev => {
            const newSectors = prev.mapSectors.map(s => 
                s.id === selectedSector.id ? { ...s, ownerId: 'dwr' } : s
            );
            const dwrCount = newSectors.filter(s => s.ownerId === 'dwr').length;
            const totalSectors = newSectors.length;
            
            return {
                ...prev,
                mapSectors: newSectors,
                stats: {
                    ...prev.stats,
                    territoryControl: Math.round((dwrCount / totalSectors) * 100),
                    militaryReadiness: Math.max(0, prev.stats.militaryReadiness - 10) // Cost to invade
                }
            };
        });
        toast({
            title: "Sector Conquered",
            description: `Invasion of ${selectedSector.name} successful! Territory claimed for the Republic.`,
        });
        setSelectedSector(null);
        return;
    }

    // Standard Nation actions
    if (action === 'espionage') {
        handleInterceptComms();
    } else {
        console.log(`Action: ${action} against ${targetId}`);
        toast({
            title: "Diplomatic Action",
            description: `${action.replace('_', ' ')} initiated against target! Deployment in progress.`,
        });
    }
  };

  const getSectorColor = (ownerId: string) => {
      switch(ownerId) {
          case 'dwr': return 'bg-primary/40 border-primary/60 hover:bg-primary/60';
          case 'iron-syndicate': return 'bg-zinc-500/40 border-zinc-500/60 hover:bg-zinc-500/60';
          case 'sacred-dominion': return 'bg-purple-600/40 border-purple-600/60 hover:bg-purple-600/60';
          case 'crimson-corsairs': return 'bg-red-600/40 border-red-600/60 hover:bg-red-600/60';
          case 'azure-technocracy': return 'bg-cyan-400/40 border-cyan-400/60 hover:bg-cyan-400/60';
          case 'wandering-clans': return 'bg-green-700/40 border-green-700/60 hover:bg-green-700/60';
          default: return 'bg-transparent border-white/10 hover:bg-white/10';
      }
  };

  return (
    <Layout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-display text-primary mb-2">Defense & Diplomacy</h2>
          <p className="text-muted-foreground">
            Manage international relations, defense readiness, and global threats.
          </p>
        </div>
        <div className="flex gap-4">
           <Card className="bg-red-950/30 border-red-900/50">
               <CardContent className="p-4 flex items-center gap-3">
                   <Radar className="text-red-500 animate-pulse" />
                   <div>
                       <div className="text-xs text-red-400 font-mono uppercase">Threat Level</div>
                       <div className="text-xl font-bold text-red-500 uppercase">{gameState.stats.threatLevel}</div>
                   </div>
               </CardContent>
           </Card>
        </div>
      </div>

      {/* News Ticker */}
      <div className="w-full bg-black/40 border-y border-white/10 mb-8 overflow-hidden flex items-center h-10">
          <div className="bg-primary h-full px-4 flex items-center font-bold text-xs text-white uppercase tracking-wider z-10">
              Global News Network
          </div>
          <div className="whitespace-nowrap animate-marquee text-xs font-mono text-primary-foreground/80 flex items-center gap-8 px-4">
              <span>:: IRON SYNDICATE MOBILIZES TROOPS NEAR SECTOR B4 ::</span>
              <span>:: AZURE TECHNOCRACY ANNOUNCES BREAKTHROUGH IN FUSION ENERGY ::</span>
              <span>:: PIRATE RAIDS INCREASE IN SOUTHERN SHIPPING LANES ::</span>
              <span>:: DWR APPROVAL RATING STABILIZES AT {gameState.stats.approval.toFixed(1)}% ::</span>
              <span>:: UNIDENTIFIED SIGNAL DETECTED - ORIGIN UNKNOWN ::</span>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Map Section */}
        <div className="lg:col-span-2 space-y-6">
            <Card className="overflow-hidden bg-black/40 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-blue-400" />
                        Global Strategic Command
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0 relative group">
                     {/* Interactive Map Display */}
                    <div className="relative aspect-video bg-blue-950/50 overflow-hidden select-none">
                        {!mapError ? (
                            <img 
                                src={worldMap}
                                alt="Strategic Map" 
                                className="w-full h-full object-cover opacity-90"
                                onError={() => setMapError(true)}
                            />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900 text-zinc-500 space-y-2">
                                <AlertTriangle className="w-12 h-12 mb-2 opacity-50" />
                                <p className="font-mono text-sm">SATELLITE UPLINK OFFLINE</p>
                                <p className="text-xs">Visual feed unavailable. Relying on telemetry data.</p>
                            </div>
                        )}
                        
                        {/* Interactive Grid Overlay */}
                        <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-0.5 p-0.5">
                            {gameState.mapSectors.map((sector) => (
                                <Tooltip key={sector.id}>
                                    <TooltipTrigger asChild>
                                        <div 
                                            className={cn(
                                                "border transition-all duration-200 flex items-center justify-center cursor-pointer backdrop-blur-[1px]",
                                                getSectorColor(sector.ownerId),
                                                selectedSector?.id === sector.id ? "ring-2 ring-white bg-white/20" : ""
                                            )}
                                            onClick={() => setSelectedSector(sector)}
                                        >
                                            <span className="text-[10px] font-mono text-white/70 bg-black/40 px-1 rounded">
                                                {sector.id}
                                            </span>
                                            {sector.ownerId === 'dwr' && (
                                                <div className="absolute bottom-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_10px_theme(colors.primary.DEFAULT)]" />
                                            )}
                                        </div>
                                    </TooltipTrigger>
                                    <TooltipContent side="bottom">
                                        <div className="text-xs font-bold">{sector.name}</div>
                                        <div className="text-[10px] uppercase text-muted-foreground">Controlled by: {sector.ownerId}</div>
                                    </TooltipContent>
                                </Tooltip>
                            ))}
                        </div>

                        {/* Map Controls / Selected Sector Info */}
                        {selectedSector && (
                            <div className="absolute bottom-4 right-4 bg-black/90 backdrop-blur p-4 rounded border border-white/10 space-y-3 w-64 z-20 shadow-2xl">
                                <div className="flex justify-between items-start border-b border-white/10 pb-2">
                                    <div>
                                        <h4 className="text-sm font-bold text-white">{selectedSector.name}</h4>
                                        <div className="text-xs text-gray-400 font-mono">Sector {selectedSector.id}</div>
                                    </div>
                                    <Badge variant={selectedSector.ownerId === 'dwr' ? 'default' : 'outline'}>
                                        {selectedSector.ownerId === 'dwr' ? 'CONTROLLED' : 'FOREIGN'}
                                    </Badge>
                                </div>
                                
                                <div className="space-y-1 text-xs text-gray-300">
                                    <div className="flex justify-between">
                                        <span>Terrain Type:</span>
                                        <span className="uppercase">{selectedSector.type}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Strategic Value:</span>
                                        <span className="text-yellow-500">High</span>
                                    </div>
                                </div>

                                {selectedSector.ownerId !== 'dwr' ? (
                                    <Button 
                                        className="w-full" 
                                        size="sm" 
                                        variant="destructive"
                                        onClick={() => handleAction('conquer', selectedSector.id)}
                                    >
                                        <Crosshair className="w-3 h-3 mr-2" />
                                        Authorize Invasion
                                    </Button>
                                ) : (
                                    <Button className="w-full" size="sm" variant="secondary" disabled>
                                        <Shield className="w-3 h-3 mr-2" />
                                        Sector Secure
                                    </Button>
                                )}
                            </div>
                        )}

                        {/* Territory Legend */}
                        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur p-3 rounded border border-white/10 space-y-2 max-w-xs pointer-events-none">
                            <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-1 border-b border-gray-700 pb-1">Territory Control</h4>
                            <div className="flex items-center gap-2 text-xs">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                                <span className="text-white font-mono truncate">D.W.R. (You)</span>
                                <span className="text-white ml-auto">{gameState.stats.territoryControl}%</span>
                            </div>
                        </div>

                        {/* Alien Threat Indicator */}
                        <div className="absolute bottom-4 left-4 animate-pulse pointer-events-none">
                             <Badge variant="outline" className="border-purple-500/50 text-purple-400 bg-purple-950/20 backdrop-blur">
                                <AlertTriangle className="w-3 h-3 mr-2" />
                                Unidentified Signals Detected in Sector 7
                             </Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
                {gameState.neighbors.map((nation) => (
                    <NationCard 
                        key={nation.id} 
                        nation={nation} 
                        onAction={handleAction}
                    />
                ))}
            </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-primary" />
                        Military Readiness
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-center py-4 bg-muted/20 rounded-lg">
                        <div className="text-5xl font-display font-bold text-primary">{gameState.stats.militaryReadiness}%</div>
                        <div className="text-sm text-muted-foreground uppercase tracking-wider mt-1">Defense Capability</div>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                                <span>Infantry Divisions</span>
                                <span className="font-mono">12 Active</span>
                            </div>
                            <Progress value={60} className="h-1.5" />
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                                <span>Naval Fleet</span>
                                <span className="font-mono">4 Carrier Groups</span>
                            </div>
                            <Progress value={30} className="h-1.5" />
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                                <span>Air Superiority</span>
                                <span className="font-mono">8 Squadrons</span>
                            </div>
                            <Progress value={45} className="h-1.5" />
                        </div>
                    </div>

                    <div className="pt-4 border-t border-border grid grid-cols-2 gap-2">
                         <Button onClick={handleMobilize} className="w-full" variant="default" size="sm">
                            <Crosshair className="w-4 h-4 mr-2" />
                            Mobilize
                         </Button>
                         <Button onClick={handleFortify} className="w-full" variant="outline" size="sm">
                            <Shield className="w-4 h-4 mr-2" />
                            Fortify
                         </Button>
                    </div>
                </CardContent>
            </Card>

             {/* Covert Ops Panel */}
             <Card className="bg-zinc-950 border-zinc-800">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-500">
                        <Eye className="w-5 h-5" />
                        Covert Operations
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 bg-black/40 p-3 rounded border border-zinc-800">
                        <img src={spyIcon} alt="Spy" className="w-12 h-12 rounded bg-black border border-green-500/30" />
                        <div className="flex-1">
                            <div className="text-xs font-mono text-green-500 uppercase mb-1">Active Agents</div>
                            <div className="text-xl font-bold text-white">3 / 5</div>
                        </div>
                    </div>
                    <Button onClick={handleInterceptComms} className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-600" size="sm">
                         <Radio className="w-4 h-4 mr-2" />
                         Intercept Comms
                    </Button>
                </CardContent>
             </Card>

             {/* Trade Panel */}
             <Card className="bg-blue-950/10 border-blue-500/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-blue-400">
                        <Truck className="w-5 h-5" />
                        Resource Exchange
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-center gap-4 bg-black/40 p-3 rounded border border-blue-500/20">
                        <img src={tradeIcon} alt="Trade" className="w-12 h-12 rounded bg-black border border-blue-500/30" />
                        <div className="flex-1">
                            <div className="text-xs font-mono text-blue-400 uppercase mb-1">Trade Balance</div>
                            <div className="text-xl font-bold text-white">+$2.4B</div>
                        </div>
                    </div>
                    <Button className="w-full bg-blue-900/30 hover:bg-blue-800/30 text-blue-300 border border-blue-500/30" size="sm">
                         <Handshake className="w-4 h-4 mr-2" />
                         Manage Agreements
                    </Button>
                </CardContent>
             </Card>

            <Card className="bg-purple-950/10 border-purple-500/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-purple-400">
                        <Skull className="w-5 h-5" />
                        Xeno-Threat Research
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-center py-4">
                        <img src={alienIcon} alt="Alien" className="w-24 h-24 rounded-full border-2 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.5)] bg-black" />
                    </div>
                    <p className="text-xs text-purple-300/80 italic text-center border-l-2 border-purple-500/50 pl-3">
                        "Strange geometric vessels have been sighted near the atmospheric boundary. They do not respond to hails."
                    </p>
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs text-purple-400">
                            <span>Analysis Progress</span>
                            <span>{gameState.alienThreat.researchProgress}%</span>
                        </div>
                        <Progress value={gameState.alienThreat.researchProgress} className="h-1 bg-purple-950" indicatorClassName="bg-purple-500" />
                    </div>
                    <Button onClick={handleFundXenoBiology} className="w-full bg-purple-900/50 hover:bg-purple-800/50 text-purple-300 border border-purple-500/30">
                        Fund Xeno-Biology
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </Layout>
  );
}

function NationCard({ nation, onAction }: { nation: Nation, onAction: (action: string, id: string) => void }) {
    const isHostile = nation.relationship === 'active_war' || nation.relationship === 'cold_war';
    const isAlly = nation.relationship === 'ally';

    return (
        <Card className={cn(
            "transition-all duration-300 border-l-4 h-full flex flex-col",
            isHostile ? "border-l-red-500" : isAlly ? "border-l-blue-500" : "border-l-green-500"
        )}>
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <img src={nation.flag} alt={nation.name} className="w-10 h-10 rounded object-cover shadow-sm border border-border bg-muted" />
                        <div>
                            <CardTitle className="text-base leading-tight">{nation.name}</CardTitle>
                            <CardDescription className="text-[10px] uppercase tracking-wide font-bold mt-0.5">{nation.ideology}</CardDescription>
                        </div>
                    </div>
                    <Badge variant={isHostile ? "destructive" : isAlly ? "default" : "secondary"}>
                        {nation.relationship.replace('_', ' ')}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 flex-1">
                <p className="text-xs text-muted-foreground line-clamp-3">
                    {nation.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                        <div className="text-[10px] text-muted-foreground uppercase">Military Power</div>
                        <Progress value={nation.militaryStrength} className="h-1" indicatorClassName={isHostile ? "bg-red-500" : "bg-blue-500"} />
                    </div>
                    <div className="space-y-1">
                        <div className="text-[10px] text-muted-foreground uppercase">Territory Size</div>
                        <Progress value={nation.territory} className="h-1" indicatorClassName="bg-gray-500" />
                    </div>
                </div>
            </CardContent>
            <CardFooter className="gap-2 pt-2 border-t border-border mt-auto">
                {isHostile ? (
                    <Button 
                        size="sm" 
                        variant="destructive" 
                        className="flex-1 h-8 text-xs"
                        onClick={() => onAction('declare_war', nation.id)}
                    >
                        <Sword className="w-3 h-3 mr-1.5" />
                        Attack
                    </Button>
                ) : (
                    <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 h-8 text-xs hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/50"
                        onClick={() => onAction('declare_war', nation.id)}
                    >
                        <Sword className="w-3 h-3 mr-1.5" />
                        Declare War
                    </Button>
                )}
                
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button 
                            size="sm" 
                            variant="secondary" 
                            className="flex-1 h-8 text-xs"
                            onClick={() => onAction('diplomacy', nation.id)}
                        >
                            <Handshake className="w-3 h-3 mr-1.5" />
                            Diplomacy
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Open diplomatic channels</TooltipContent>
                </Tooltip>
            </CardFooter>
        </Card>
    )
}
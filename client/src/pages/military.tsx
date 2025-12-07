import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Nation, alienIcon, Sector } from "@/lib/game-data";
import { useGame } from "@/context/game-context";
import { useToast } from "@/hooks/use-toast";
import { Sword, Shield, Flag, Globe, Skull, Radar, AlertTriangle, Crosshair, Users, Handshake, Radio, Truck, Eye, MapPin, Target, Activity, Zap, Lock, Terminal } from "lucide-react";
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
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMobilize = () => {
    const cost = 5;
    if (gameState.stats.treasury < cost) {
         toast({ title: "Insufficient Funds", description: "Cannot afford mobilization costs.", variant: "destructive" });
         return;
    }
    setGameState(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        militaryReadiness: Math.min(100, prev.stats.militaryReadiness + 10),
        treasury: prev.stats.treasury - cost
      }
    }));
    toast({
      title: "Forces Mobilized",
      description: `Military readiness increased. Cost: $${cost}B.`,
      className: "bg-red-950 border-red-800 text-red-100",
    });
  };

  const handleFortify = () => {
    const cost = 2;
    if (gameState.stats.treasury < cost) {
         toast({ title: "Insufficient Funds", description: "Cannot afford fortification costs.", variant: "destructive" });
         return;
    }
    setGameState(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        militaryReadiness: Math.min(100, prev.stats.militaryReadiness + 5),
        treasury: prev.stats.treasury - cost
      }
    }));
    toast({
      title: "Defenses Fortified",
      description: `Defensive positions strengthened. Cost: $${cost}B.`,
      className: "bg-blue-950 border-blue-800 text-blue-100",
    });
  };

  const handleFundXenoBiology = () => {
    const cost = 10;
    if (gameState.stats.treasury < cost) {
         toast({ title: "Insufficient Funds", description: "Cannot afford research costs.", variant: "destructive" });
         return;
    }
    if (gameState.alienThreat.researchProgress >= 100) {
        toast({ title: "Research Complete", description: "We have learned all we can for now.", variant: "default" });
        return;
    }
    setGameState(prev => ({
        ...prev,
        stats: {
            ...prev.stats,
            treasury: prev.stats.treasury - cost
        },
        alienThreat: {
            ...prev.alienThreat,
            researchProgress: Math.min(100, prev.alienThreat.researchProgress + 10)
        }
    }));
    toast({
        title: "Research Funded",
        description: `Scientists are analyzing the signal patterns. Cost: $${cost}B.`,
        className: "bg-purple-950 border-purple-800 text-purple-100",
    });
  };

  const handleInterceptComms = () => {
      toast({
          title: "Communications Intercepted",
          description: "Encrypted chatter from The Iron Syndicate suggests troop movements in the north.",
          className: "bg-green-950 border-green-800 text-green-100",
      });
  }

  const handleAction = (action: string, targetId: string) => {
    // Simulation Logic for Map Conquest
    if (action === 'conquer' && selectedSector) {
        const cost = 25; // High cost for invasion
        if (gameState.stats.treasury < cost) {
            toast({ title: "Insufficient Funds", description: `Invasion requires $${cost}B in war funding.`, variant: "destructive" });
            return;
        }

        // Harder Invasion Logic
        const successChance = (gameState.stats.militaryReadiness / 120); // Even at 100 readiness, only 83% chance
        const roll = Math.random();
        
        if (roll > successChance) {
             // FAILED INVASION
             setGameState(prev => ({
                ...prev,
                stats: {
                    ...prev.stats,
                    treasury: prev.stats.treasury - cost,
                    militaryReadiness: Math.max(0, prev.stats.militaryReadiness - 20), // Heavy losses
                    approval: Math.max(0, prev.stats.approval - 10) // Public anger
                }
            }));
            toast({
                title: "Invasion FAILED",
                description: `Our forces were repelled at ${selectedSector.name}. Heavy casualties sustained. Public approval dropping.`,
                className: "bg-red-600 text-white font-bold border-red-900",
            });
            return;
        }

        // SUCCESSFUL INVASION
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
                    militaryReadiness: Math.max(0, prev.stats.militaryReadiness - 15), // Cost to invade
                    treasury: prev.stats.treasury - cost,
                    approval: Math.min(100, prev.stats.approval + 5) // Victory boost
                }
            };
        });
        toast({
            title: "Sector Conquered",
            description: `Invasion of ${selectedSector.name} successful! Territory claimed for the Republic.`,
            className: "bg-green-950 border-green-800 text-green-100",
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
          case 'dwr': return 'bg-primary/40 border-primary/60 hover:bg-primary/60 shadow-[0_0_15px_rgba(220,38,38,0.3)]';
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
      <div className="min-h-screen bg-black/95 text-green-500 font-mono p-4 rounded-xl border border-green-900/30 overflow-hidden relative">
        {/* Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-0 opacity-20" />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)] z-0" />
        
        {/* Header */}
        <div className="relative z-10 mb-8 flex justify-between items-end border-b border-green-900/50 pb-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]" />
                <span className="text-xs font-bold tracking-[0.2em] text-red-500 uppercase">Live Feed // Secure Connection</span>
            </div>
            <h2 className="text-5xl font-display text-white tracking-tighter uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                War Room <span className="text-green-600 text-2xl align-top opacity-50">v.2.0.4</span>
            </h2>
          </div>
          <div className="flex gap-4 items-center">
            <div className="bg-black/40 border border-white/10 px-4 py-2 rounded text-right">
                <div className="text-[10px] text-gray-500 font-mono uppercase">War Chest</div>
                <div className={`text-xl font-mono font-bold ${gameState.stats.treasury < 0 ? 'text-red-500' : 'text-amber-500'}`}>
                    ${gameState.stats.treasury.toFixed(1)}B
                </div>
            </div>
            <div className="text-right">
                <div className="text-4xl font-mono font-bold text-white">{currentTime.toLocaleTimeString([], { hour12: false })}</div>
                <div className="text-xs text-green-600 uppercase tracking-widest">{currentTime.toLocaleDateString()} // SECTOR 7 TIME</div>
            </div>
             <Card className="bg-red-950/20 border-red-900/50 backdrop-blur-sm">
                 <CardContent className="p-4 flex items-center gap-4">
                     <div className="relative">
                        <Radar className="w-8 h-8 text-red-500 animate-[spin_4s_linear_infinite]" />
                        <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping" />
                     </div>
                     <div>
                         <div className="text-[10px] text-red-400 font-mono uppercase tracking-widest mb-1">Threat Level</div>
                         <div className="text-3xl font-bold text-red-500 uppercase font-display tracking-widest">{gameState.stats.threatLevel}</div>
                     </div>
                 </CardContent>
             </Card>
          </div>
        </div>

        {/* News Ticker - Styled as Terminal Output */}
        <div className="relative z-10 w-full bg-black/60 border border-green-900/50 mb-8 flex items-center h-12 overflow-hidden rounded-md">
            <div className="bg-green-900/20 h-full px-4 flex items-center justify-center border-r border-green-900/50 min-w-[120px]">
                <span className="font-bold text-xs text-green-400 uppercase tracking-widest flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    Intel Log
                </span>
            </div>
            <div className="flex-1 overflow-hidden relative">
                <div className="whitespace-nowrap animate-marquee text-sm font-mono text-green-300/90 flex items-center gap-12 px-4 h-full">
                    <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"/> IRON SYNDICATE MOBILIZES TROOPS NEAR SECTOR B4 [CONFIRMED]</span>
                    <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"/> AZURE TECHNOCRACY FUSION BREAKTHROUGH [ANALYSIS PENDING]</span>
                    <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"/> PIRATE RAIDS IN SOUTHERN SHIPPING LANES [ALERT]</span>
                    <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"/> DWR APPROVAL RATING: {gameState.stats.approval.toFixed(1)}% [STABLE]</span>
                    <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-[pulse_0.5s_infinite]"/> UNIDENTIFIED SIGNAL DETECTED [ORIGIN UNKNOWN]</span>
                </div>
            </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Map Section - Enhanced */}
          <div className="lg:col-span-2 space-y-6">
              <Card className="overflow-hidden bg-black border-green-900/50 shadow-[0_0_30px_rgba(0,0,0,0.5)] relative group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500/50 to-transparent z-30 opacity-50" />
                  <CardHeader className="bg-green-950/10 border-b border-green-900/30 p-4">
                      <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-green-400">
                              <Globe className="w-5 h-5" />
                              <span className="tracking-widest">GLOBAL STRATEGIC COMMAND</span>
                          </div>
                          <div className="flex gap-2">
                              <Badge variant="outline" className="border-green-800 text-green-600 bg-transparent font-mono text-[10px]">GRID: ON</Badge>
                              <Badge variant="outline" className="border-green-800 text-green-600 bg-transparent font-mono text-[10px]">SAT: ACTIVE</Badge>
                          </div>
                      </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 relative">
                       {/* Interactive Map Display */}
                      <div className="relative aspect-video bg-zinc-950 overflow-hidden select-none">
                          {/* Scan Line Animation */}
                          <div className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-hidden">
                              <div className="w-full h-[2px] bg-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-scanline" />
                          </div>

                          {!mapError ? (
                              <img 
                                  src={worldMap}
                                  alt="Strategic Map" 
                                  className="w-full h-full object-cover opacity-60 grayscale-[30%] contrast-125 hover:opacity-80 transition-opacity duration-500"
                                  onError={() => setMapError(true)}
                              />
                          ) : (
                              <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900 text-zinc-500 space-y-2">
                                  <AlertTriangle className="w-12 h-12 mb-2 opacity-50 text-red-500" />
                                  <p className="font-mono text-sm text-red-500/80">SATELLITE UPLINK OFFLINE</p>
                                  <p className="text-xs font-mono">RE-ROUTING TELEMETRY...</p>
                              </div>
                          )}
                          
                          {/* Interactive Grid Overlay */}
                          <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-[1px] p-[1px] bg-green-900/10">
                              {gameState.mapSectors.map((sector) => (
                                  <Tooltip key={sector.id}>
                                      <TooltipTrigger asChild>
                                          <div 
                                              className={cn(
                                                  "border transition-all duration-200 flex items-center justify-center cursor-pointer backdrop-blur-[0px] hover:backdrop-blur-[2px] relative overflow-hidden group/sector",
                                                  getSectorColor(sector.ownerId),
                                                  selectedSector?.id === sector.id ? "ring-2 ring-white bg-white/10 z-10 shadow-[0_0_20px_rgba(255,255,255,0.2)]" : "opacity-70 hover:opacity-100"
                                              )}
                                              onClick={() => setSelectedSector(sector)}
                                          >
                                              {/* Corner markers for tech feel */}
                                              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover/sector:border-white/60" />
                                              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20 group-hover/sector:border-white/60" />
                                              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20 group-hover/sector:border-white/60" />
                                              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover/sector:border-white/60" />

                                              <span className="text-[10px] font-mono text-white/50 bg-black/60 px-1 rounded group-hover/sector:text-white group-hover/sector:bg-black/80 transition-colors">
                                                  {sector.id}
                                              </span>
                                              {sector.ownerId === 'dwr' && (
                                                  <div className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_theme(colors.green.500)]" />
                                              )}
                                              {selectedSector?.id === sector.id && (
                                                  <div className="absolute inset-0 border-2 border-white/30 animate-pulse" />
                                              )}
                                          </div>
                                      </TooltipTrigger>
                                      <TooltipContent side="bottom" className="bg-black/90 border-green-500/30 text-green-400 font-mono text-xs">
                                          <div className="font-bold mb-1 border-b border-green-500/20 pb-1">{sector.name}</div>
                                          <div className="text-[10px] uppercase">Owner: {sector.ownerId}</div>
                                      </TooltipContent>
                                  </Tooltip>
                              ))}
                          </div>

                          {/* Map Controls / Selected Sector Info */}
                          {selectedSector && (
                              <div className="absolute bottom-4 right-4 bg-black/95 backdrop-blur-md p-4 rounded-sm border border-green-500/30 space-y-3 w-72 z-20 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                                  <div className="flex justify-between items-start border-b border-green-500/20 pb-2">
                                      <div>
                                          <h4 className="text-sm font-bold text-white tracking-widest uppercase">{selectedSector.name}</h4>
                                          <div className="text-[10px] text-green-500/70 font-mono">SECTOR_ID: {selectedSector.id}</div>
                                      </div>
                                      <Badge variant={selectedSector.ownerId === 'dwr' ? 'default' : 'outline'} className={selectedSector.ownerId === 'dwr' ? 'bg-green-600 hover:bg-green-700' : 'border-red-500 text-red-500'}>
                                          {selectedSector.ownerId === 'dwr' ? 'SECURE' : 'HOSTILE'}
                                      </Badge>
                                  </div>
                                  
                                  <div className="space-y-2 text-xs text-gray-400 font-mono">
                                      <div className="flex justify-between items-center bg-white/5 p-1 px-2 rounded">
                                          <span>TERRAIN CLASS</span>
                                          <span className="uppercase text-white">{selectedSector.type}</span>
                                      </div>
                                      <div className="flex justify-between items-center bg-white/5 p-1 px-2 rounded">
                                          <span>STRATEGIC VALUE</span>
                                          <span className="text-yellow-500 flex items-center gap-1">
                                              <Activity className="w-3 h-3" /> HIGH
                                          </span>
                                      </div>
                                  </div>

                                  {selectedSector.ownerId !== 'dwr' ? (
                                      <Button 
                                          className="w-full bg-red-900/20 hover:bg-red-900/40 text-red-500 border border-red-500/50 hover:border-red-500" 
                                          size="sm" 
                                          variant="outline"
                                          onClick={() => handleAction('conquer', selectedSector.id)}
                                      >
                                          <Crosshair className="w-4 h-4 mr-2" />
                                          INITIATE INVASION PROTOCOL
                                      </Button>
                                  ) : (
                                      <Button className="w-full bg-green-900/20 text-green-500 border border-green-500/30 cursor-not-allowed" size="sm" variant="outline" disabled>
                                          <Shield className="w-4 h-4 mr-2" />
                                          SECTOR SECURE
                                      </Button>
                                  )}
                              </div>
                          )}

                          {/* Territory Legend */}
                          <div className="absolute top-4 right-4 bg-black/80 backdrop-blur p-2 px-4 rounded border border-green-900/50 space-y-1 pointer-events-none z-10">
                              <h4 className="text-[10px] font-bold text-green-600/80 uppercase mb-1">Control</h4>
                              <div className="flex items-center gap-3 text-xs font-mono">
                                  <div className="flex items-center gap-2">
                                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_5px_red]"></div>
                                      <span className="text-white">D.W.R.</span>
                                  </div>
                                  <span className="text-green-400 border-l border-green-900 pl-3">{gameState.stats.territoryControl}%</span>
                              </div>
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

          {/* Sidebar Info - HUD Style */}
          <div className="space-y-6">
              <Card className="bg-black/40 border-green-500/20 backdrop-blur-sm">
                  <CardHeader className="border-b border-green-500/10 pb-3">
                      <CardTitle className="flex items-center gap-2 text-white font-mono text-sm tracking-widest uppercase">
                          <Shield className="w-4 h-4 text-green-500" />
                          Defense Readiness
                      </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-6">
                      <div className="text-center py-6 bg-green-950/10 rounded border border-green-500/10 relative overflow-hidden">
                          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(34,197,94,0.05)_50%,transparent_75%)] bg-[length:250%_250%] animate-[gradient_3s_infinite]" />
                          <div className="text-6xl font-display font-bold text-green-500 relative z-10 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">
                              {gameState.stats.militaryReadiness}%
                          </div>
                          <div className="text-[10px] text-green-600 uppercase tracking-[0.3em] mt-2 relative z-10">Status: {gameState.stats.militaryReadiness > 80 ? 'OPTIMAL' : gameState.stats.militaryReadiness > 50 ? 'STABLE' : 'CRITICAL'}</div>
                      </div>
                      
                      <div className="space-y-4">
                          <div className="space-y-1.5">
                              <div className="flex justify-between text-[10px] uppercase text-gray-400 tracking-wider">
                                  <span>Infantry Divisions</span>
                                  <span className="font-mono text-green-400">12 Active</span>
                              </div>
                              <Progress value={60} className="h-1 bg-green-950" indicatorClassName="bg-green-600" />
                          </div>
                          <div className="space-y-1.5">
                              <div className="flex justify-between text-[10px] uppercase text-gray-400 tracking-wider">
                                  <span>Naval Fleet</span>
                                  <span className="font-mono text-green-400">4 Groups</span>
                              </div>
                              <Progress value={30} className="h-1 bg-green-950" indicatorClassName="bg-green-600" />
                          </div>
                          <div className="space-y-1.5">
                              <div className="flex justify-between text-[10px] uppercase text-gray-400 tracking-wider">
                                  <span>Air Superiority</span>
                                  <span className="font-mono text-green-400">8 Squadrons</span>
                              </div>
                              <Progress value={45} className="h-1 bg-green-950" indicatorClassName="bg-green-600" />
                          </div>
                      </div>

                      <div className="pt-4 border-t border-green-500/10 grid grid-cols-2 gap-3">
                           <Button onClick={handleMobilize} className="w-full bg-green-600 hover:bg-green-500 text-black font-bold uppercase tracking-wider text-xs" size="sm">
                              <Crosshair className="w-3 h-3 mr-2" />
                              Mobilize
                           </Button>
                           <Button onClick={handleFortify} className="w-full bg-transparent border border-green-500/30 text-green-400 hover:bg-green-500/10 uppercase tracking-wider text-xs" size="sm">
                              <Shield className="w-3 h-3 mr-2" />
                              Fortify
                           </Button>
                      </div>
                  </CardContent>
              </Card>

               {/* Covert Ops Panel */}
               <Card className="bg-zinc-950/80 border-zinc-800">
                  <CardHeader className="py-3 border-b border-zinc-800">
                      <CardTitle className="flex items-center gap-2 text-zinc-400 text-sm font-mono uppercase tracking-widest">
                          <Eye className="w-4 h-4" />
                          Covert Operations
                      </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-4">
                      <div className="flex items-center gap-4 bg-black/40 p-3 rounded border border-zinc-800/50">
                          <img src={spyIcon} alt="Spy" className="w-12 h-12 rounded-sm bg-black border border-zinc-700 grayscale" />
                          <div className="flex-1">
                              <div className="text-[10px] font-mono text-zinc-500 uppercase mb-1">Active Agents</div>
                              <div className="text-xl font-bold text-zinc-200">3 <span className="text-zinc-600 text-sm font-normal">/ 5</span></div>
                          </div>
                      </div>
                      <Button onClick={handleInterceptComms} className="w-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-700 text-xs uppercase tracking-wider" size="sm">
                           <Radio className="w-3 h-3 mr-2" />
                           Intercept Comms
                      </Button>
                  </CardContent>
               </Card>

               {/* Trade Panel */}
               <Card className="bg-blue-950/20 border-blue-500/20">
                  <CardHeader className="py-3 border-b border-blue-500/10">
                      <CardTitle className="flex items-center gap-2 text-blue-400 text-sm font-mono uppercase tracking-widest">
                          <Truck className="w-4 h-4" />
                          Logistics Network
                      </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-4">
                       <div className="flex items-center gap-4 bg-black/40 p-3 rounded border border-blue-500/20">
                          <img src={tradeIcon} alt="Trade" className="w-12 h-12 rounded-sm bg-black border border-blue-500/30 grayscale contrast-125" />
                          <div className="flex-1">
                              <div className="text-[10px] font-mono text-blue-400 uppercase mb-1">Trade Balance</div>
                              <div className="text-xl font-bold text-white">+$2.4B</div>
                          </div>
                      </div>
                      <Button className="w-full bg-blue-900/20 hover:bg-blue-800/20 text-blue-300 border border-blue-500/30 text-xs uppercase tracking-wider" size="sm">
                           <Handshake className="w-3 h-3 mr-2" />
                           Manage Logistics
                      </Button>
                  </CardContent>
               </Card>

              <Card className="bg-purple-950/20 border-purple-500/30 overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-2 opacity-50">
                      <AlertTriangle className="w-4 h-4 text-purple-500 animate-pulse" />
                  </div>
                  <CardHeader className="py-3 border-b border-purple-500/20 bg-purple-950/10">
                      <CardTitle className="flex items-center gap-2 text-purple-400 text-sm font-mono uppercase tracking-widest">
                          <Skull className="w-4 h-4" />
                          Xeno-Threat
                      </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-4 relative z-10">
                      <div className="flex justify-center py-2">
                          <div className="relative">
                              <img src={alienIcon} alt="Alien" className="w-20 h-20 rounded-full border border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)] bg-black grayscale hover:grayscale-0 transition-all duration-500" />
                              <div className="absolute -inset-1 rounded-full border border-purple-500/20 animate-[ping_3s_linear_infinite]" />
                          </div>
                      </div>
                      <p className="text-[10px] text-purple-300/80 font-mono text-center border p-2 border-purple-500/20 bg-purple-950/30 rounded">
                          "Strange geometric vessels sighted. No response to hails."
                      </p>
                      <div className="space-y-1.5">
                          <div className="flex justify-between text-[10px] text-purple-400 uppercase tracking-wider">
                              <span>Analysis Progress</span>
                              <span className="font-mono">{gameState.alienThreat.researchProgress}%</span>
                          </div>
                          <Progress value={gameState.alienThreat.researchProgress} className="h-1 bg-purple-950" indicatorClassName="bg-purple-500" />
                      </div>
                      <Button onClick={handleFundXenoBiology} className="w-full bg-purple-900/30 hover:bg-purple-800/30 text-purple-300 border border-purple-500/30 text-xs uppercase tracking-wider">
                          <Zap className="w-3 h-3 mr-2" />
                          Accelerate Research
                      </Button>
                  </CardContent>
              </Card>
          </div>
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
            "transition-all duration-300 border h-full flex flex-col bg-black/60 backdrop-blur-sm group hover:border-opacity-100",
            isHostile ? "border-red-900/50 hover:border-red-500/50" : isAlly ? "border-blue-900/50 hover:border-blue-500/50" : "border-green-900/50 hover:border-green-500/50"
        )}>
            <CardHeader className="pb-3 border-b border-white/5 bg-white/5">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                             <img src={nation.flag} alt={nation.name} className="w-10 h-10 rounded-sm object-cover shadow-sm border border-white/10 bg-muted grayscale-[50%] group-hover:grayscale-0 transition-all" />
                             {isHostile && <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_5px_red]" />}
                        </div>
                        <div>
                            <CardTitle className="text-sm font-bold font-display tracking-wide text-white">{nation.name}</CardTitle>
                            <CardDescription className="text-[10px] uppercase tracking-wider font-mono text-gray-400 mt-0.5">{nation.ideology}</CardDescription>
                        </div>
                    </div>
                    <Badge variant="outline" className={cn(
                        "text-[10px] uppercase tracking-wider border bg-transparent",
                        isHostile ? "text-red-500 border-red-900" : isAlly ? "text-blue-500 border-blue-900" : "text-gray-500 border-gray-800"
                    )}>
                        {nation.relationship.replace('_', ' ')}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 flex-1 pt-4">
                <p className="text-xs text-gray-400 line-clamp-3 font-mono leading-relaxed">
                    {nation.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                        <div className="text-[10px] text-gray-500 uppercase tracking-wider">Military Power</div>
                        <Progress value={nation.militaryStrength} className="h-0.5 bg-gray-800" indicatorClassName={isHostile ? "bg-red-500" : "bg-blue-500"} />
                    </div>
                    <div className="space-y-1">
                        <div className="text-[10px] text-gray-500 uppercase tracking-wider">Territory Size</div>
                        <Progress value={nation.territory} className="h-0.5 bg-gray-800" indicatorClassName="bg-gray-500" />
                    </div>
                </div>
            </CardContent>
            <CardFooter className="gap-2 pt-3 border-t border-white/5 mt-auto bg-black/20">
                {isHostile ? (
                    <Button 
                        size="sm" 
                        variant="destructive" 
                        className="flex-1 h-8 text-xs uppercase tracking-wider font-bold bg-red-900/80 hover:bg-red-800 border border-red-700/50"
                        onClick={() => onAction('declare_war', nation.id)}
                    >
                        <Target className="w-3 h-3 mr-1.5" />
                        Engage
                    </Button>
                ) : (
                    <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 h-8 text-xs uppercase tracking-wider border-gray-800 hover:bg-red-900/10 hover:text-red-500 hover:border-red-900/50"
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
                            className="flex-1 h-8 text-xs uppercase tracking-wider bg-white/5 hover:bg-white/10 border border-white/5 text-gray-300"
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

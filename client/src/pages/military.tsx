import { useState } from "react";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { INITIAL_GAME_STATE, Nation, alienIcon } from "@/lib/game-data";
import { Sword, Shield, Flag, Globe, Skull, Radar, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Military() {
  const [gameState, setGameState] = useState(INITIAL_GAME_STATE);
  const [selectedNation, setSelectedNation] = useState<Nation | null>(null);

  const handleAction = (action: string, nationId: string) => {
    // In a real app, this would update state logic
    console.log(`Action: ${action} against ${nationId}`);
    // Simple mock update for UI feedback
    alert(`${action} initiated! Deployment in progress.`);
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Map Section */}
        <div className="lg:col-span-2 space-y-6">
            <Card className="overflow-hidden bg-black/40 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-blue-400" />
                        Global Territory Control
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0 relative group">
                     {/* Placeholder for interactive map - using the static image for now but treating it as a "War Room" display */}
                    <div className="relative aspect-video bg-blue-950/50">
                         <img 
                            src="/attached_assets/Screenshot_2025-12-06_6.59.28_PM_1765072234514.png" 
                            alt="Strategic Map" 
                            className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
                        />
                        
                        {/* Overlay UI for Map */}
                        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur p-4 rounded border border-white/10 space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                                <div className="w-3 h-3 rounded-full bg-primary"></div>
                                <span className="text-white font-mono">D.W.R. (You)</span>
                                <span className="text-xs text-gray-400 ml-auto">{gameState.stats.territoryControl}%</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <div className="w-3 h-3 rounded-full bg-zinc-600"></div>
                                <span className="text-white font-mono">Iron Syndicate</span>
                                <span className="text-xs text-gray-400 ml-auto">35%</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <div className="w-3 h-3 rounded-full bg-purple-600"></div>
                                <span className="text-white font-mono">Sacred Dominion</span>
                                <span className="text-xs text-gray-400 ml-auto">25%</span>
                            </div>
                             <div className="flex items-center gap-2 text-sm">
                                <div className="w-3 h-3 rounded-full bg-gray-800 border border-gray-600"></div>
                                <span className="text-white font-mono">Unclaimed/Wasteland</span>
                                <span className="text-xs text-gray-400 ml-auto">20%</span>
                            </div>
                        </div>

                        {/* Alien Threat Indicator (Hidden/Subtle initially) */}
                        <div className="absolute bottom-4 left-4 animate-pulse">
                             <Badge variant="outline" className="border-purple-500/50 text-purple-400 bg-purple-950/20 backdrop-blur">
                                <AlertTriangle className="w-3 h-3 mr-2" />
                                Unidentified Signals Detected in Sector 7
                             </Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    <div className="text-center py-4">
                        <div className="text-5xl font-display font-bold text-primary">{gameState.stats.militaryReadiness}%</div>
                        <div className="text-sm text-muted-foreground uppercase tracking-wider mt-1">Defense Capability</div>
                    </div>
                    
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Infantry Divisions</span>
                            <span className="font-mono">12</span>
                        </div>
                        <Progress value={60} className="h-1" />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Naval Fleet</span>
                            <span className="font-mono">4</span>
                        </div>
                        <Progress value={30} className="h-1" />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Air Superiority</span>
                            <span className="font-mono">8</span>
                        </div>
                        <Progress value={45} className="h-1" />
                    </div>

                    <div className="pt-4 border-t border-border">
                         <Button className="w-full" variant="outline">Mobilize Reserves</Button>
                    </div>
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
                        <img src={alienIcon} alt="Alien" className="w-24 h-24 rounded-full border-2 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
                    </div>
                    <p className="text-xs text-purple-300/80 italic text-center">
                        "Strange geometric vessels have been sighted near the atmospheric boundary. They do not respond to hails."
                    </p>
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs text-purple-400">
                            <span>Analysis Progress</span>
                            <span>{gameState.alienThreat.researchProgress}%</span>
                        </div>
                        <Progress value={gameState.alienThreat.researchProgress} className="h-1 bg-purple-950" indicatorClassName="bg-purple-500" />
                    </div>
                    <Button className="w-full bg-purple-900/50 hover:bg-purple-800/50 text-purple-300 border border-purple-500/30">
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

    return (
        <Card className={cn(
            "transition-all duration-300 border-l-4",
            isHostile ? "border-l-red-500" : "border-l-green-500"
        )}>
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <img src={nation.flag} alt={nation.name} className="w-10 h-10 rounded object-cover shadow-sm border border-border" />
                        <div>
                            <CardTitle className="text-lg">{nation.name}</CardTitle>
                            <CardDescription className="text-xs uppercase tracking-wide">{nation.ideology}</CardDescription>
                        </div>
                    </div>
                    <Badge variant={isHostile ? "destructive" : "default"}>
                        {nation.relationship.replace('_', ' ')}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
                    {nation.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                        <div className="text-xs text-muted-foreground">Military Power</div>
                        <Progress value={nation.militaryStrength} className="h-1.5" indicatorClassName={isHostile ? "bg-red-500" : "bg-blue-500"} />
                    </div>
                    <div className="space-y-1">
                        <div className="text-xs text-muted-foreground">Territory Size</div>
                        <Progress value={nation.territory} className="h-1.5" indicatorClassName="bg-gray-500" />
                    </div>
                </div>
            </CardContent>
            <CardFooter className="gap-2 pt-2">
                <Button 
                    size="sm" 
                    variant="destructive" 
                    className="flex-1"
                    onClick={() => onAction('declare_war', nation.id)}
                >
                    <Sword className="w-3 h-3 mr-2" />
                    War
                </Button>
                <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => onAction('diplomacy', nation.id)}
                >
                    <Flag className="w-3 h-3 mr-2" />
                    Talk
                </Button>
            </CardFooter>
        </Card>
    )
}

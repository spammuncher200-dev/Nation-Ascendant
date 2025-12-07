import { Layout } from "@/components/layout/layout";
import { useGame } from "@/context/game-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Atom, Microscope, Zap, Database, Dna, Lock } from "lucide-react";

export default function Research() {
  const { gameState } = useGame();

  const techCategories = [
    { id: 'energy', name: 'Energy Systems', icon: Zap, color: 'text-amber-500' },
    { id: 'materials', name: 'Adv. Materials', icon: Atom, color: 'text-blue-500' },
    { id: 'biotech', name: 'Biotechnology', icon: Dna, color: 'text-green-500' },
    { id: 'computing', name: 'Quantum Comp.', icon: Database, color: 'text-purple-500' },
  ];

  return (
    <Layout>
      <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-cyan-400 mb-1">
              <Microscope className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">R&D Division // Innovation Hub</span>
          </div>
          <h2 className="text-4xl font-display text-white tracking-tight uppercase">Research & Development</h2>
          <p className="text-gray-400 font-mono text-sm">
            Unlock advanced technologies to secure the future of the Republic.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         <div className="lg:col-span-3">
             <Tabs defaultValue="energy" className="w-full">
                <TabsList className="w-full bg-black/40 border border-white/10 p-1 h-12 mb-6">
                    {techCategories.map(cat => (
                        <TabsTrigger 
                            key={cat.id} 
                            value={cat.id}
                            className="flex-1 h-full data-[state=active]:bg-white/10 data-[state=active]:text-white uppercase font-mono tracking-wider text-xs"
                        >
                            <cat.icon className={`w-4 h-4 mr-2 ${cat.color}`} />
                            {cat.name}
                        </TabsTrigger>
                    ))}
                </TabsList>

                {techCategories.map(cat => (
                    <TabsContent key={cat.id} value={cat.id} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Tech Tree Nodes */}
                            {[1, 2, 3, 4].map((level) => (
                                <Card key={level} className={`border bg-black/40 backdrop-blur relative overflow-hidden group ${
                                    level === 1 ? 'border-cyan-500/30' : 'border-white/5 opacity-70'
                                }`}>
                                    {level > 1 && (
                                        <div className="absolute inset-0 bg-black/80 z-10 flex items-center justify-center backdrop-blur-sm">
                                            <div className="flex flex-col items-center gap-2 text-gray-400">
                                                <Lock className="w-8 h-8" />
                                                <span className="text-sm font-mono uppercase tracking-widest">Locked</span>
                                                <span className="text-xs text-gray-600">Requires previous tier</span>
                                            </div>
                                        </div>
                                    )}
                                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <cat.icon className="w-24 h-24" />
                                    </div>
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <Badge variant="outline" className="font-mono uppercase text-[10px] tracking-widest mb-2 border-white/10 text-gray-400">
                                                Tier {level}
                                            </Badge>
                                            {level === 1 && (
                                                <Badge className="bg-cyan-500/20 text-cyan-500 hover:bg-cyan-500/30 border-0 uppercase text-[10px]">
                                                    Researched
                                                </Badge>
                                            )}
                                        </div>
                                        <CardTitle className="text-xl font-display uppercase tracking-wide text-white">
                                            {cat.name} {level === 1 ? 'Fundamentals' : level === 2 ? 'Advanced' : level === 3 ? 'Experimental' : 'Singularity'}
                                        </CardTitle>
                                        <CardDescription className="font-mono text-xs text-gray-400">
                                            Unlocks new capabilities for national infrastructure.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            <div className="p-3 bg-white/5 rounded border border-white/5 text-sm text-gray-300">
                                                <span className="text-cyan-500 font-bold uppercase text-xs mr-2">Benefit:</span>
                                                Increases efficiency by {level * 15}%
                                            </div>
                                            {level === 2 && (
                                                <Button className="w-full bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500 text-gray-300 hover:text-white uppercase tracking-widest text-xs py-4">
                                                    Start Research (50B)
                                                </Button>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                ))}
             </Tabs>
         </div>

         {/* Research Stats Side Panel */}
         <div className="space-y-6">
             <Card className="bg-cyan-950/10 border-cyan-500/30">
                 <CardHeader className="border-b border-cyan-500/20 pb-4">
                     <CardTitle className="text-cyan-500 flex items-center gap-2 font-mono uppercase tracking-widest text-sm">
                         <Activity className="h-4 w-4" />
                         Research Velocity
                     </CardTitle>
                 </CardHeader>
                 <CardContent className="pt-6 space-y-6">
                     <div className="text-center">
                         <div className="text-4xl font-mono font-bold text-white mb-1">12.5%</div>
                         <div className="text-xs font-mono text-gray-400 uppercase tracking-widest">Annual Progress</div>
                     </div>
                     <div className="space-y-2">
                         <div className="flex justify-between text-xs font-mono text-gray-400 uppercase">
                             <span>Budget Allocation</span>
                             <span>15%</span>
                         </div>
                         <Progress value={15} className="h-2 bg-cyan-950" indicatorClassName="bg-cyan-500" />
                     </div>
                     <p className="text-sm text-gray-400 leading-relaxed border-l-2 border-cyan-500/20 pl-3">
                         Current research funding is adequate but could be increased to accelerate Tier 2 breakthroughs.
                     </p>
                 </CardContent>
             </Card>

             <Card className="bg-black/40 border-white/10">
                 <CardHeader>
                     <CardTitle className="text-white font-mono uppercase tracking-widest text-sm">
                         Scientists Employed
                     </CardTitle>
                 </CardHeader>
                 <CardContent>
                     <div className="flex items-center gap-4">
                         <Users className="w-8 h-8 text-gray-500" />
                         <div>
                             <div className="text-2xl font-bold text-white">42,500</div>
                             <div className="text-xs text-gray-500">Active Personnel</div>
                         </div>
                     </div>
                 </CardContent>
             </Card>
         </div>
      </div>
    </Layout>
  );
}

import { Activity, Users } from "lucide-react";

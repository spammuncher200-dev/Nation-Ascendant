import { Layout } from "@/components/layout/layout";
import { useGame } from "@/context/game-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Globe2, Shield, Sword, Handshake, Skull, Flag, AlertTriangle, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function Diplomacy() {
  const { gameState } = useGame();

  const getRelationColor = (status: string) => {
    switch (status) {
      case 'ally': return 'text-green-500 border-green-500/50 bg-green-500/10';
      case 'peace': return 'text-blue-500 border-blue-500/50 bg-blue-500/10';
      case 'cold_war': return 'text-amber-500 border-amber-500/50 bg-amber-500/10';
      case 'active_war': return 'text-red-500 border-red-500/50 bg-red-500/10 animate-pulse';
      default: return 'text-gray-500';
    }
  };

  const getRelationIcon = (status: string) => {
    switch (status) {
      case 'ally': return <Handshake className="w-4 h-4" />;
      case 'peace': return <Flag className="w-4 h-4" />;
      case 'cold_war': return <Shield className="w-4 h-4" />;
      case 'active_war': return <Sword className="w-4 h-4" />;
      default: return <Globe2 className="w-4 h-4" />;
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-400 mb-1">
              <Globe2 className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">Foreign Affairs // Global Intelligence</span>
          </div>
          <h2 className="text-4xl font-display text-white tracking-tight uppercase">Diplomatic Channels</h2>
          <p className="text-gray-400 font-mono text-sm">
            Manage international relations and monitor global threats.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Nation List */}
        <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 gap-4">
                {gameState.neighbors.map((nation) => (
                    <motion.div 
                        key={nation.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`relative border bg-black/40 backdrop-blur overflow-hidden group ${
                            nation.relationship === 'active_war' ? 'border-red-500/30' : 'border-white/10'
                        }`}
                    >
                        {/* Background Flag Blur */}
                        <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500">
                             <img src={nation.flag} alt="" className="w-full h-full object-cover grayscale" />
                        </div>

                        <div className="relative p-6 flex flex-col md:flex-row gap-6">
                            {/* Flag & Basic Info */}
                            <div className="flex-shrink-0 w-full md:w-48 space-y-4">
                                <div className="aspect-video w-full border border-white/10 relative overflow-hidden shadow-lg">
                                    <img src={nation.flag} alt={nation.name} className="w-full h-full object-cover" />
                                    {nation.relationship === 'active_war' && (
                                        <div className="absolute inset-0 bg-red-500/20 animate-pulse" />
                                    )}
                                </div>
                                <Badge variant="outline" className={`w-full justify-center font-mono uppercase tracking-widest ${getRelationColor(nation.relationship)}`}>
                                    <span className="mr-2">{getRelationIcon(nation.relationship)}</span>
                                    {nation.relationship.replace('_', ' ')}
                                </Badge>
                            </div>

                            {/* Details */}
                            <div className="flex-1 space-y-4">
                                <div>
                                    <h3 className="text-2xl font-display uppercase tracking-wide text-white mb-1">{nation.name}</h3>
                                    <p className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">{nation.ideology}</p>
                                    <p className="text-sm text-gray-300 leading-relaxed border-l-2 border-white/10 pl-4">
                                        {nation.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4 pt-2">
                                    <div className="bg-black/40 p-3 border border-white/5">
                                        <div className="text-xs text-gray-400 uppercase font-mono mb-1">Military Strength</div>
                                        <div className="flex items-end gap-2">
                                            <span className="text-lg font-bold text-white">{nation.militaryStrength}</span>
                                            <Progress value={nation.militaryStrength} className="h-2 mb-1.5 bg-white/5" />
                                        </div>
                                    </div>
                                    <div className="bg-black/40 p-3 border border-white/5">
                                        <div className="text-xs text-gray-400 uppercase font-mono mb-1">Territorial Control</div>
                                        <div className="flex items-end gap-2">
                                            <span className="text-lg font-bold text-white">{nation.territory}%</span>
                                            <Progress value={nation.territory} className="h-2 mb-1.5 bg-white/5" />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2 pt-2">
                                    <Button size="sm" variant="outline" className="border-white/10 hover:border-white/30 bg-white/5 text-xs uppercase tracking-wider py-4">
                                        <MessageSquare className="w-4 h-4 mr-2" /> Open Comms
                                    </Button>
                                    <Button size="sm" variant="outline" className="border-red-500/20 hover:border-red-500/50 hover:bg-red-500/10 text-red-500 text-xs uppercase tracking-wider py-4">
                                        <AlertTriangle className="w-4 h-4 mr-2" /> Espionage
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* Sidebar - Threat Assessment */}
        <div className="space-y-6">
            <Card className="bg-red-950/10 border-red-500/30">
                <CardHeader className="border-b border-red-500/20 pb-4">
                    <CardTitle className="text-red-500 flex items-center gap-2 font-mono uppercase tracking-widest text-sm">
                        <AlertTriangle className="h-4 w-4" />
                        Threat Assessment
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 text-center space-y-6">
                    <div className="relative inline-flex items-center justify-center">
                        <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center animate-pulse ${
                            gameState.stats.threatLevel === 'critical' ? 'border-red-500 bg-red-500/20' : 
                            gameState.stats.threatLevel === 'elevated' ? 'border-orange-500 bg-orange-500/20' : 
                            'border-green-500 bg-green-500/20'
                        }`}>
                            <Skull className={`w-16 h-16 ${
                                gameState.stats.threatLevel === 'critical' ? 'text-red-500' : 
                                gameState.stats.threatLevel === 'elevated' ? 'text-orange-500' : 
                                'text-green-500'
                            }`} />
                        </div>
                    </div>
                    
                    <div>
                        <div className="text-2xl font-display uppercase tracking-wide text-white mb-1">
                            {gameState.stats.threatLevel}
                        </div>
                        <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">Current DEFCON Status</p>
                    </div>

                    <div className="text-left space-y-4 pt-4 border-t border-red-500/20">
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs font-mono text-gray-400 uppercase">
                                <span>Military Readiness</span>
                                <span>{gameState.stats.militaryReadiness}%</span>
                            </div>
                            <Progress value={gameState.stats.militaryReadiness} className="h-2 bg-red-950" indicatorClassName="bg-red-500" />
                        </div>
                        <div className="p-3 bg-black/40 border border-red-500/20 rounded text-xs text-red-300 font-mono leading-relaxed">
                            intelligence suggests increased mobilization near the Iron Syndicate border. Recommend increasing readiness.
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-purple-950/10 border-purple-500/30">
                <CardHeader className="border-b border-purple-500/20 pb-4">
                    <CardTitle className="text-purple-500 flex items-center gap-2 font-mono uppercase tracking-widest text-sm">
                        <Globe2 className="h-4 w-4" />
                        Alien Threat Monitor
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                     <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-black/40 border border-purple-500/20 rounded">
                            <span className="text-xs font-mono text-gray-400 uppercase">Sightings</span>
                            <span className="text-xl font-bold text-purple-400">{gameState.alienThreat.sightings}</span>
                        </div>
                         <div className="space-y-1">
                            <div className="flex justify-between text-xs font-mono text-gray-400 uppercase">
                                <span>Xeno-Research</span>
                                <span>{gameState.alienThreat.researchProgress}%</span>
                            </div>
                            <Progress value={gameState.alienThreat.researchProgress} className="h-2 bg-purple-950" indicatorClassName="bg-purple-500" />
                        </div>
                        <p className="text-sm text-gray-400 italic text-center pt-2">
                            "We are not alone."
                        </p>
                     </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </Layout>
  );
}

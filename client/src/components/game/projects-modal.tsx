import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useGame } from "@/context/game-context";
import { Hammer, Pickaxe, Shield, Rocket, Clock, CheckCircle2, Lock, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function ProjectsModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { gameState, startProject } = useGame();

  const getIcon = (category: string) => {
    switch (category) {
      case 'infrastructure': return <Hammer className="w-4 h-4" />;
      case 'science': return <Zap className="w-4 h-4" />;
      case 'military': return <Shield className="w-4 h-4" />;
      case 'culture': return <Rocket className="w-4 h-4" />;
      default: return <Pickaxe className="w-4 h-4" />;
    }
  };

  const getColor = (category: string) => {
    switch (category) {
      case 'infrastructure': return 'text-amber-500 border-amber-500/20 bg-amber-500/10';
      case 'science': return 'text-cyan-500 border-cyan-500/20 bg-cyan-500/10';
      case 'military': return 'text-red-500 border-red-500/20 bg-red-500/10';
      case 'culture': return 'text-purple-500 border-purple-500/20 bg-purple-500/10';
      default: return 'text-gray-500 border-gray-500/20 bg-gray-500/10';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl bg-zinc-950 border border-white/10 p-0 overflow-hidden h-[80vh] flex flex-col">
        <DialogHeader className="p-6 border-b border-white/10 bg-black/40 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
                <DialogTitle className="text-2xl font-display uppercase tracking-wide flex items-center gap-3 text-white">
                    <Pickaxe className="w-6 h-6 text-primary" />
                    National Projects
                </DialogTitle>
                <DialogDescription className="font-mono text-xs uppercase tracking-wider text-gray-400">
                    Initiate large-scale undertakings to transform the nation.
                </DialogDescription>
            </div>
            <div className="text-right">
                <div className="text-xs uppercase text-gray-400 font-mono mb-1">Available Treasury</div>
                <div className={`text-2xl font-mono font-bold ${gameState.stats.treasury < 0 ? 'text-red-500' : 'text-amber-500'}`}>
                    ${gameState.stats.treasury.toFixed(1)}B
                </div>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {gameState.projects.map((project) => (
                    <div 
                        key={project.id} 
                        className={`relative border rounded-lg p-5 transition-all ${
                            project.status === 'locked' ? 'border-white/5 bg-white/5 opacity-50 grayscale' : 
                            project.status === 'active' ? 'border-primary/50 bg-primary/5 shadow-[0_0_15px_rgba(220,38,38,0.1)]' :
                            project.status === 'completed' ? 'border-green-500/30 bg-green-500/5' :
                            'border-white/10 bg-black/40 hover:border-white/20'
                        }`}
                    >
                        {project.status === 'active' && (
                             <div className="absolute top-0 right-0 p-2">
                                <span className="relative flex h-3 w-3">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                                </span>
                             </div>
                        )}

                        <div className="flex justify-between items-start mb-4">
                            <Badge variant="outline" className={`font-mono uppercase tracking-widest text-xs py-1 ${getColor(project.category)}`}>
                                <span className="mr-2">{getIcon(project.category)}</span>
                                {project.category}
                            </Badge>
                            
                            {project.status === 'completed' && (
                                <Badge variant="outline" className="border-green-500 text-green-500 bg-green-500/10 font-mono text-xs uppercase py-1">
                                    <CheckCircle2 className="w-3 h-3 mr-1" /> Completed
                                </Badge>
                            )}
                            {project.status === 'locked' && (
                                <Badge variant="outline" className="border-gray-500 text-gray-500 bg-gray-500/10 font-mono text-xs uppercase py-1">
                                    <Lock className="w-3 h-3 mr-1" /> Locked
                                </Badge>
                            )}
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2 font-display uppercase tracking-wide">{project.title}</h3>
                        <p className="text-sm text-gray-300 mb-4 h-10 line-clamp-2 leading-relaxed">{project.description}</p>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-2 text-sm font-mono text-gray-400">
                                <div className="flex items-center gap-2">
                                    <span className="text-amber-500">$</span> Cost: {project.cost}B
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" /> {project.duration} Years
                                </div>
                            </div>

                            <div className="bg-black/40 rounded p-3 text-sm text-gray-200 border border-white/10">
                                <span className="text-primary font-bold uppercase text-xs mr-2">Effect:</span>
                                {project.effectDescription}
                            </div>

                            {project.status === 'active' ? (
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-[10px] uppercase text-primary">
                                        <span>Construction in Progress</span>
                                        <span>{Math.round((project.progress / project.duration) * 100)}%</span>
                                    </div>
                                    <Progress value={(project.progress / project.duration) * 100} className="h-2 bg-black/60" indicatorClassName="bg-primary animate-pulse" />
                                </div>
                            ) : project.status === 'available' ? (
                                <Button 
                                    className="w-full bg-white/5 hover:bg-primary hover:text-white text-gray-300 border border-white/10 hover:border-primary transition-all uppercase tracking-widest font-bold text-xs"
                                    onClick={() => startProject(project.id)}
                                    disabled={gameState.stats.treasury < project.cost}
                                >
                                    {gameState.stats.treasury < project.cost ? "Insufficient Funds" : "Initiate Project"}
                                </Button>
                            ) : null}
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

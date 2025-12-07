import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useGame } from "@/context/game-context";
import { AlertTriangle, Newspaper, Radio, Scale } from "lucide-react";
import { motion } from "framer-motion";

export function EventModal() {
  const { gameState, resolveEvent } = useGame();
  const event = gameState.currentEvent;

  if (!event) return null;

  return (
    <Dialog open={!!event} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-xl bg-zinc-950 border-2 border-red-500/50 shadow-[0_0_50px_rgba(220,38,38,0.2)] p-0 gap-0 overflow-hidden">
        
        {/* Header Strip */}
        <div className="bg-red-500/10 border-b border-red-500/20 p-2 flex justify-between items-center">
            <div className="flex items-center gap-2 text-red-500 text-[10px] font-mono uppercase tracking-widest animate-pulse">
                <AlertTriangle className="h-3 w-3" />
                Urgent Transmission
            </div>
            <div className="text-red-500/50 text-[10px] font-mono">
                ID: {event.id.toUpperCase()}
            </div>
        </div>

        <div className="p-6 relative">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,0,0,0)_49.9%,rgba(255,0,0,0.05)_50%,rgba(0,0,0,0)_50.1%)] bg-[length:20px_20px] pointer-events-none" />

            <DialogHeader className="mb-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <DialogTitle className="text-2xl font-display uppercase tracking-wide text-white mb-2 flex items-center gap-3">
                        {event.title}
                    </DialogTitle>
                    <DialogDescription className="text-base font-mono text-gray-300 leading-relaxed border-l-2 border-red-500/30 pl-4 py-1">
                        {event.description}
                    </DialogDescription>
                </motion.div>
            </DialogHeader>

            <div className="space-y-4 relative z-10">
                {event.choices.map((choice, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + (index * 0.1) }}
                    >
                        <Button
                            onClick={() => resolveEvent(index)}
                            variant="outline"
                            className="w-full h-auto p-4 justify-start text-left border-white/10 hover:border-red-500/50 hover:bg-red-950/30 group transition-all duration-300 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/0 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="space-y-1">
                                <div className="font-bold text-white group-hover:text-red-400 transition-colors uppercase tracking-wide text-sm flex items-center gap-2">
                                    <span className="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center text-[10px] group-hover:border-red-500 group-hover:text-red-500">
                                        {index + 1}
                                    </span>
                                    {choice.text}
                                </div>
                                <div className="text-xs font-mono text-gray-500 group-hover:text-gray-400 pl-6">
                                    Effect: {choice.effectDescription}
                                </div>
                            </div>
                        </Button>
                    </motion.div>
                ))}
            </div>
        </div>
        
        {/* Footer Status */}
        <div className="bg-black border-t border-white/5 p-2 px-4 flex justify-between items-center text-[10px] font-mono text-gray-600 uppercase tracking-wider">
            <span>Awaiting Executive Decision...</span>
            <span>Auth: CMD-Override</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

import { useGame } from "@/context/game-context";
import { motion } from "framer-motion";
import { Radio } from "lucide-react";

export function NewsTicker() {
  const { gameState } = useGame();
  
  // Get the last 5 logs for the ticker
  const headlines = gameState.logs.slice(0, 5).map(log => {
      const yearPrefix = `[YEAR ${log.year}]`;
      return `${yearPrefix} ${log.message}`;
  });

  if (headlines.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-8 bg-zinc-950 border-t border-white/10 z-40 flex items-center overflow-hidden">
        <div className="bg-red-600 h-full px-3 flex items-center gap-2 text-white font-bold text-[10px] uppercase tracking-widest shrink-0 z-10 shadow-lg">
            <Radio className="h-3 w-3 animate-pulse" />
            Live Feed
        </div>
        <div className="flex-1 overflow-hidden relative h-full flex items-center">
            <motion.div 
                className="whitespace-nowrap flex gap-16 absolute"
                animate={{ x: [0, -1000] }}
                transition={{ 
                    repeat: Infinity, 
                    duration: 30, 
                    ease: "linear" 
                }}
            >
                {[...headlines, ...headlines, ...headlines].map((headline, i) => (
                    <span key={i} className="text-xs font-mono text-primary/80 uppercase tracking-wide">
                        {headline} <span className="text-red-500 mx-2">///</span>
                    </span>
                ))}
            </motion.div>
        </div>
    </div>
  );
}

import { Sidebar } from "./sidebar";
import { useGame } from "@/context/game-context";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NewsTicker } from "@/components/game/news-ticker";

export function Layout({ children }: { children: React.ReactNode }) {
  const { gameState } = useGame();

  return (
    <div className="min-h-screen bg-zinc-950 text-foreground font-sans selection:bg-primary/30 selection:text-primary pb-8">
      <Sidebar />
      <main className="pl-72 min-h-screen transition-all duration-300 relative">
        {/* Background Grid */}
        <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" 
             style={{ 
                 backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
                 backgroundSize: '40px 40px'
             }} 
        />
        
        <div className="container mx-auto p-8 max-w-[1600px] animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10">
          {children}
        </div>

        <NewsTicker />

        {/* Global Game Over Overlay */}
        {gameState.gameOver && (
          <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-8 backdrop-blur-md animate-in fade-in duration-1000">
              <div className="max-w-2xl w-full border-2 border-red-500 bg-zinc-950 p-12 shadow-[0_0_150px_rgba(220,38,38,0.4)] text-center relative overflow-hidden">
                  {/* Scanlines */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20" />
                  
                  <div className="absolute top-0 left-0 w-full h-1 bg-red-500 animate-pulse shadow-[0_0_20px_red]" />
                  <AlertTriangle className="w-32 h-32 text-red-500 mx-auto mb-8 animate-bounce" />
                  
                  <h2 className="text-7xl font-display text-red-500 mb-6 uppercase tracking-tighter drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">System Failure</h2>
                  <h3 className="text-2xl font-mono text-white mb-8 border-b border-red-900/50 pb-6">Regime Collapse Imminent</h3>
                  
                  <div className="bg-red-950/20 border border-red-900/50 p-6 mb-8 rounded">
                    <p className="text-xl text-red-200 font-mono leading-relaxed">{gameState.gameOverReason}</p>
                  </div>
                  
                  <div className="text-sm text-red-900/50 font-mono uppercase tracking-[0.5em] mb-8 animate-pulse">
                      Session Terminated // Reload Required
                  </div>
                  
                  <Button 
                      onClick={() => window.location.reload()}
                      className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-widest h-16 text-xl shadow-[0_0_30px_rgba(220,38,38,0.4)] transition-all hover:scale-[1.02]"
                  >
                      <RefreshCw className="mr-4 w-6 h-6" />
                      Reboot System
                  </Button>
              </div>
          </div>
        )}
      </main>
    </div>
  );
}

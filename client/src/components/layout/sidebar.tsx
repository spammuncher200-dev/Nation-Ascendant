import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Scale, Landmark, Zap, ScrollText, ShieldAlert, Terminal, Activity, Globe2, Microscope } from "lucide-react";
import { useGame } from "@/context/game-context";

export function Sidebar() {
  const [location] = useLocation();
  const { gameState } = useGame();

  const navItems = [
    { href: "/", icon: LayoutDashboard, label: "COMMAND_DECK" },
    { href: "/military", icon: ShieldAlert, label: "WAR_ROOM" },
    { href: "/diplomacy", icon: Globe2, label: "DIPLOMACY" },
    { href: "/research", icon: Microscope, label: "R&D_LABS" },
    { href: "/legislation", icon: Scale, label: "LEGISLATION" },
    { href: "/economy", icon: Landmark, label: "ECONOMY_CORE" },
    { href: "/energy", icon: Zap, label: "ENERGY_GRID" },
    { href: "/constitution", icon: ScrollText, label: "ARCHIVES" },
  ];

  return (
    <div className="w-72 h-screen bg-black border-r border-white/10 flex flex-col fixed left-0 top-0 z-50 font-mono shadow-[5px_0_30px_rgba(0,0,0,0.5)]">
      <div className="p-6 border-b border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-20">
            <Terminal className="w-16 h-16" />
        </div>
        <h1 className="text-3xl font-display text-primary tracking-widest relative z-10 drop-shadow-[0_0_10px_rgba(220,38,38,0.5)]">D.W.R.</h1>
        <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_#22c55e]"></div>
            <p className="text-[10px] text-green-500/80 uppercase tracking-[0.2em] font-bold">System Online</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-200 border-l-2 group relative overflow-hidden",
                  isActive
                    ? "bg-white/5 border-primary text-primary shadow-[inset_0_0_20px_rgba(220,38,38,0.1)]"
                    : "border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5 hover:border-white/20"
                )}
              >
                {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-50" />
                )}
                <item.icon size={18} className={cn("relative z-10", isActive ? "text-primary drop-shadow-[0_0_5px_rgba(220,38,38,0.5)]" : "group-hover:text-white transition-colors")} />
                <span className={cn("text-xs tracking-widest uppercase relative z-10", isActive ? "font-bold" : "font-medium")}>{item.label}</span>
                {isActive && <Activity className="w-3 h-3 ml-auto text-primary animate-pulse relative z-10" />}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/10 bg-zinc-950/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-sm bg-primary/20 border border-primary/50 flex items-center justify-center text-primary font-bold font-display shadow-[0_0_10px_rgba(220,38,38,0.2)]">
            PM
          </div>
          <div>
            <p className="text-xs font-bold text-gray-200 tracking-wider uppercase">Prime Minister</p>
            <div className="text-[10px] text-gray-500 font-mono mt-0.5 flex gap-2">
               <span>Y:{gameState.year}</span>
               <span className="text-gray-700">|</span>
               <span>P:{gameState.phase}</span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-2 text-[10px] text-gray-600 font-mono uppercase">
            <div>CPU: 12%</div>
            <div>MEM: 43%</div>
            <div>NET: SECURE</div>
            <div>UP: 99.9%</div>
        </div>
      </div>
    </div>
  );
}

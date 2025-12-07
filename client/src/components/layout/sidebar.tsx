import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Scale, Landmark, Zap, ScrollText, Map as MapIcon, ShieldAlert } from "lucide-react";
import { useGame } from "@/context/game-context";

export function Sidebar() {
  const [location] = useLocation();
  const { gameState } = useGame();

  const navItems = [
    { href: "/", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/military", icon: ShieldAlert, label: "War Room" },
    { href: "/legislation", icon: Scale, label: "Legislation" },
    { href: "/economy", icon: Landmark, label: "Economy" },
    { href: "/energy", icon: Zap, label: "Energy Grid" },
    { href: "/constitution", icon: ScrollText, label: "Constitution" },
  ];

  return (
    <div className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-display text-primary tracking-wider">D.W.R.</h1>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Control Center</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-md cursor-pointer transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                )}
              >
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className={cn("font-medium", isActive ? "font-bold" : "")}>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-sidebar-border bg-sidebar-accent/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold font-display">
            PM
          </div>
          <div>
            <p className="text-sm font-bold text-sidebar-foreground">Prime Minister</p>
            <p className="text-xs text-muted-foreground">
               Year {gameState.year} • Phase {gameState.phase}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Sidebar } from "./sidebar";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-foreground font-sans selection:bg-primary/30 selection:text-primary">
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
      </main>
    </div>
  );
}

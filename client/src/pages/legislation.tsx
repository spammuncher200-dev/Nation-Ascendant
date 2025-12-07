import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Law } from "@/lib/game-data";
import { useGame } from "@/context/game-context";
import { CheckCircle2, Lock, Clock, Gavel, Scale, FileText, ChevronRight, Fingerprint } from "lucide-react";

export default function Legislation() {
  const { gameState, setGameState } = useGame();
  const laws = gameState.laws;

  const toggleLawStatus = (id: string, cost: number, approvalEffect: number, stabilityEffect: number) => {
      if (gameState.stats.treasury < cost) {
          // Can't afford
          return; 
      }

      setGameState(prev => ({
          ...prev,
          stats: {
              ...prev.stats,
              treasury: prev.stats.treasury - cost,
              approval: Math.min(100, Math.max(0, prev.stats.approval + approvalEffect)),
          },
          laws: prev.laws.map(law => {
              if (law.id === id && law.status === 'pending') {
                  return { ...law, status: 'enacted' };
              }
              return law;
          })
      }));
  };

  return (
    <Layout>
      <div className="mb-8 border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
            <div className="flex items-center gap-2 text-primary mb-1">
                <Scale className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-widest">Judicial Archives // Law Database</span>
            </div>
            <h2 className="text-4xl font-display text-white tracking-tight uppercase">Legislation & Rights</h2>
            <p className="text-gray-400 font-mono text-sm">
            Active Constitution: <span className="text-white font-bold">DWR-2024-V2</span> // Amendments: <span className="text-primary">{laws.filter(l => l.status === 'enacted').length}</span>
            </p>
        </div>
        <div className="bg-black/40 border border-white/10 px-4 py-2 rounded text-right">
            <div className="text-[10px] text-gray-500 font-mono uppercase">Treasury Available</div>
            <div className={`text-xl font-mono font-bold ${gameState.stats.treasury < 0 ? 'text-red-500' : 'text-amber-500'}`}>
                ${gameState.stats.treasury.toFixed(1)}B
            </div>
        </div>
      </div>

      <div className="grid gap-8">
        {["Article 1", "Article 2", "Article 3", "Article 4", "Article 5", "Article 6", "Article 7"].map((article) => {
            const articleLaws = laws.filter(l => l.article === article);
            if (articleLaws.length === 0) return null;

            return (
                <div key={article} className="space-y-4">
                    <div className="flex items-center gap-3 border-b border-white/10 pb-2">
                        <FileText className="w-4 h-4 text-gray-500" />
                        <h3 className="text-lg font-mono font-bold text-white uppercase tracking-wider">{article}</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                        {articleLaws.map(law => (
                            <LawCard 
                                key={law.id} 
                                law={law} 
                                onEnact={() => toggleLawStatus(law.id, law.cost, law.approvalEffect, law.stabilityEffect)} 
                                affordable={gameState.stats.treasury >= law.cost}
                            />
                        ))}
                    </div>
                </div>
            )
        })}
      </div>
    </Layout>
  );
}

function LawCard({ law, onEnact, affordable }: { law: Law, onEnact: () => void, affordable: boolean }) {
    const isEnacted = law.status === 'enacted';
    const isLocked = law.status === 'locked';
    const isPending = law.status === 'pending';
    const isNegative = law.approvalEffect < 0;

    return (
        <Card className={`transition-all duration-300 border backdrop-blur-sm group relative overflow-hidden
            ${isEnacted ? 'bg-green-950/20 border-green-500/30' : ''} 
            ${isPending ? (isNegative ? 'bg-red-950/10 border-red-500/30 hover:bg-red-950/20' : 'bg-amber-950/10 border-amber-500/30 hover:bg-amber-950/20') : ''}
            ${isLocked ? 'opacity-60 bg-zinc-900/50 border-white/5 grayscale' : ''}
        `}>
            {isEnacted && <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />}
            
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-4 relative z-10">
                    <CardTitle className={`text-xl font-display uppercase tracking-wide leading-tight ${isEnacted ? 'text-green-100' : 'text-white'}`}>
                        {law.title}
                    </CardTitle>
                    <StatusBadge status={law.status} />
                </div>
                <CardDescription className="font-mono text-sm text-gray-300 mt-2 leading-relaxed border-l-2 border-white/10 pl-3">
                    {law.description}
                </CardDescription>
                
                {!isEnacted && !isLocked && (
                    <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-mono border-t border-white/5 pt-3">
                        <div className="flex flex-col">
                            <span className="text-gray-500 uppercase text-[10px]">Cost</span>
                            <span className={affordable ? "text-white font-bold" : "text-red-500 font-bold"}>
                                ${law.cost}B {law.upkeep !== 0 && <span className="text-gray-400 font-normal">(${law.upkeep}B/yr)</span>}
                            </span>
                        </div>
                        <div className="flex flex-col text-right">
                             <span className="text-gray-500 uppercase text-[10px]">Impact</span>
                             <span className={law.approvalEffect >= 0 ? "text-green-500 font-bold" : "text-red-500 font-bold"}>
                                {law.approvalEffect > 0 ? '+' : ''}{law.approvalEffect} Approval
                             </span>
                        </div>
                    </div>
                )}
            </CardHeader>
            <CardFooter className="pt-2 pb-4 relative z-10">
                {isPending && (
                    <Button 
                        onClick={onEnact} 
                        disabled={!affordable}
                        className={`w-full gap-2 font-bold uppercase text-xs tracking-wider shadow-[0_0_10px_rgba(0,0,0,0.3)] border-none h-10
                            ${isNegative ? 'bg-red-900 hover:bg-red-800 text-white' : 'bg-amber-600 hover:bg-amber-500 text-black'}
                            ${!affordable ? 'opacity-50 cursor-not-allowed' : ''}
                        `}
                    >
                        <Gavel className="w-4 h-4" />
                        {affordable ? 'Ratify Legislation' : 'Insufficient Funds'}
                        <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
                    </Button>
                )}
                {isEnacted && (
                    <div className="w-full flex items-center justify-between text-xs font-mono bg-green-950/30 p-2.5 rounded border border-green-500/20 text-green-400">
                        <span className="flex items-center gap-2 font-bold uppercase tracking-wider">
                            <CheckCircle2 className="w-4 h-4" />
                            Law In Effect
                        </span>
                        <Fingerprint className="w-4 h-4 opacity-50" />
                    </div>
                )}
                {isLocked && (
                    <div className="w-full flex items-center justify-between text-xs font-mono bg-black/40 p-2.5 rounded border border-white/5 text-gray-500">
                         <span className="flex items-center gap-2 uppercase tracking-wider">
                            <Lock className="w-4 h-4" />
                            Requires Phase {law.phaseRequired}
                        </span>
                    </div>
                )}
            </CardFooter>
        </Card>
    )
}

function StatusBadge({ status }: { status: Law['status'] }) {
    if (status === 'enacted') return (
        <Badge className="bg-green-500/20 text-green-400 border-green-500/50 uppercase tracking-wider text-[10px] font-mono hover:bg-green-500/30">
            Enacted
        </Badge>
    )
    if (status === 'pending') return (
        <Badge variant="secondary" className="bg-amber-500/20 text-amber-500 border-amber-500/50 uppercase tracking-wider text-[10px] font-mono hover:bg-amber-500/30">
            Pending Vote
        </Badge>
    )
    return (
        <Badge variant="outline" className="bg-zinc-800 text-zinc-500 border-zinc-700 uppercase tracking-wider text-[10px] font-mono">
            Locked
        </Badge>
    )
}

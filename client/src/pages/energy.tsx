import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Radiation, ThermometerSun, Wind, AlertTriangle, Terminal, Activity, Gauge } from "lucide-react";
import { useGame } from "@/context/game-context";
import { useToast } from "@/hooks/use-toast";

export default function Energy() {
  const { gameState, setGameState } = useGame();
  const { toast } = useToast();
  const mix = gameState.stats.energyMix;

  const handleAuthorizeReactor = () => {
    const cost = 5;
    
    if (gameState.stats.treasury < cost) {
      toast({
        title: "Insufficient Funds",
        description: "Cannot afford reactor construction costs ($5B).",
        variant: "destructive",
      });
      return;
    }

    if (mix.nuclear >= 60) {
      toast({
        title: "Maximum Capacity Reached",
        description: "Nuclear grid capacity is already at maximum safe levels.",
        variant: "destructive",
      });
      return;
    }

    setGameState(prev => {
      const newNuclear = Math.min(60, prev.stats.energyMix.nuclear + 5);
      const diff = newNuclear - prev.stats.energyMix.nuclear;
      const newFossil = Math.max(0, prev.stats.energyMix.fossil - diff);
      
      return {
        ...prev,
        stats: {
          ...prev.stats,
          treasury: prev.stats.treasury - cost,
          energyMix: {
            ...prev.stats.energyMix,
            nuclear: newNuclear,
            fossil: newFossil
          }
        }
      };
    });

    toast({
      title: "Construction Authorized",
      description: `New nuclear reactor construction has begun. Cost: $${cost}B.`,
      className: "bg-yellow-950 border-yellow-800 text-yellow-100"
    });
  };

  return (
    <Layout>
      <div className="mb-8 border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
            <div className="flex items-center gap-2 text-yellow-500 mb-1">
                <Terminal className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-widest">Grid Control // Main Power</span>
            </div>
            <h2 className="text-4xl font-display text-white tracking-tight uppercase">National Energy Grid</h2>
            <p className="text-gray-400 font-mono text-sm">
             Grid Load: <span className="text-yellow-500">94%</span> // Stability: <span className="text-green-500">Nominal</span>
            </p>
        </div>
        <div className="flex gap-4 items-center">
             <div className="bg-black/40 border border-white/10 px-4 py-2 rounded text-right">
                <div className="text-[10px] text-gray-500 font-mono uppercase">Treasury</div>
                <div className={`text-xl font-mono font-bold ${gameState.stats.treasury < 0 ? 'text-red-500' : 'text-amber-500'}`}>
                    ${gameState.stats.treasury.toFixed(1)}B
                </div>
            </div>
             <div className="bg-black/40 border border-white/10 px-4 py-2 rounded text-right">
                <div className="text-[10px] text-gray-500 font-mono uppercase">Total Output</div>
                <div className="text-xl font-mono font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-green-500 animate-pulse" />
                    1.21 GW
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <Card className="bg-zinc-900/80 border-white/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_50%,transparent_75%)] bg-[length:250%_250%] animate-[gradient_8s_infinite]" />
            <CardHeader className="border-b border-white/5 pb-4">
                <CardTitle className="flex items-center gap-2 text-gray-400 font-mono uppercase tracking-widest text-sm">
                    <Wind className="h-4 w-4" />
                    Fossil Fuels (Legacy)
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 relative z-10">
                <div className="flex justify-between items-baseline mb-2">
                    <div className="text-4xl font-display text-white">{mix.fossil.toFixed(0)}%</div>
                    <div className={`text-xs font-mono uppercase tracking-wider ${mix.fossil > 50 ? 'text-red-500' : 'text-green-500'}`}>
                        {mix.fossil > 50 ? 'CRITICAL LEVEL' : 'PHASING OUT'}
                    </div>
                </div>
                <Progress value={mix.fossil} className="h-2 mb-6 bg-white/5" indicatorClassName="bg-gray-600" />
                
                <div className="space-y-3 text-xs font-mono text-gray-500">
                    <div className="flex justify-between items-center bg-black/40 p-2 rounded border border-white/5">
                        <span>COAL PLANTS</span>
                        <Badge variant="outline" className={`${mix.fossil > 50 ? 'border-red-500/50 text-red-500' : 'border-gray-700 text-gray-500'} bg-transparent text-[10px]`}>
                            {mix.fossil > 50 ? "ACTIVE" : "OFFLINE"}
                        </Badge>
                    </div>
                    <div className="flex justify-between items-center bg-black/40 p-2 rounded border border-white/5">
                        <span>NATURAL GAS</span>
                        <Badge variant="outline" className="border-yellow-500/50 text-yellow-500 bg-transparent text-[10px]">RESERVE</Badge>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-yellow-950/10 border-yellow-500/30 relative overflow-hidden group shadow-[0_0_30px_rgba(234,179,8,0.1)]">
             <div className="absolute -right-10 -top-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl group-hover:bg-yellow-500/20 transition-all duration-1000"></div>
            <CardHeader className="border-b border-yellow-500/20 pb-4 bg-yellow-950/20">
                <CardTitle className="flex items-center gap-2 text-yellow-500 font-mono uppercase tracking-widest text-sm">
                    <Radiation className="h-4 w-4 animate-[spin_10s_linear_infinite]" />
                    Nuclear (Transition)
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 relative z-10">
                <div className="flex justify-between items-baseline mb-2">
                    <div className="text-4xl font-display text-white">{mix.nuclear.toFixed(0)}%</div>
                    <div className="text-xs font-mono uppercase tracking-wider text-yellow-500">
                        Primary Load
                    </div>
                </div>
                <Progress value={mix.nuclear} className="h-2 mb-6 bg-yellow-950/50" indicatorClassName="bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                
                <div className="space-y-3 text-xs font-mono text-yellow-200/60">
                    <div className="flex justify-between items-center bg-black/40 p-2 rounded border border-yellow-500/20">
                        <span>REACTOR CORE TEMP</span>
                        <span className="text-green-400">NOMINAL</span>
                    </div>
                    <div className="flex justify-between items-center bg-black/40 p-2 rounded border border-yellow-500/20">
                        <span>GRID SYNC</span>
                        <span className="text-green-400">100%</span>
                    </div>
                </div>
                
                <Button 
                  onClick={handleAuthorizeReactor}
                  className="w-full mt-6 bg-yellow-500 hover:bg-yellow-400 text-black font-bold uppercase tracking-widest text-xs h-10 border-none shadow-[0_0_15px_rgba(234,179,8,0.4)]"
                >
                  <Gauge className="w-4 h-4 mr-2" />
                  Authorize Reactor
                </Button>
            </CardContent>
        </Card>

        <Card className="bg-orange-950/10 border-orange-500/30 relative overflow-hidden">
            <CardHeader className="border-b border-orange-500/20 pb-4">
                <CardTitle className="flex items-center gap-2 text-orange-500 font-mono uppercase tracking-widest text-sm">
                    <ThermometerSun className="h-4 w-4" />
                    Geothermal (Future)
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <div className="flex justify-between items-baseline mb-2">
                    <div className="text-4xl font-display text-white">{mix.geothermal.toFixed(0)}%</div>
                    <div className="text-xs font-mono uppercase tracking-wider text-orange-500">
                        Target: 80%
                    </div>
                </div>
                <Progress value={mix.geothermal} className="h-2 mb-6 bg-orange-950/50" indicatorClassName="bg-orange-500" />
                
                 <div className="p-4 bg-orange-950/20 rounded border border-orange-500/20 mb-4 flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-orange-500 shrink-0" />
                    <div className="text-[10px] text-orange-200/80 font-mono leading-relaxed">
                        REQUIRES "GEOTHERMAL FUTURE INITIATIVE" LEGISLATION (PHASE 2)
                    </div>
                </div>
                <Button disabled className="w-full bg-transparent border border-orange-500/30 text-orange-500 font-mono uppercase text-xs tracking-wider opacity-50 cursor-not-allowed hover:bg-transparent">
                    Research Locked
                </Button>
            </CardContent>
        </Card>
      </div>

      <Card className="bg-black/40 border-white/10">
        <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-white font-mono uppercase tracking-widest text-sm">Projected Transition Timeline</CardTitle>
            <CardDescription className="text-xs font-mono text-gray-500">50-Year Strategic Energy Plan</CardDescription>
        </CardHeader>
        <CardContent className="pt-8 pb-8">
            <div className="relative">
                {/* Simple Visual Timeline */}
                <div className="h-px bg-white/10 w-full absolute top-1/2 -translate-y-1/2 z-0"></div>
                <div className="flex justify-between relative z-10 px-4">
                    <TimelinePoint year="Y01" label="Fossil Era" status="past" color="bg-gray-500" />
                    <TimelinePoint year="Y15" label="Nuclear Bridge" status="current" color="bg-yellow-500" />
                    <TimelinePoint year="Y30" label="Geothermal Rise" status="future" color="bg-orange-500" />
                    <TimelinePoint year="Y50" label="Renewable State" status="future" color="bg-green-500" />
                </div>
            </div>
        </CardContent>
      </Card>
    </Layout>
  );
}

function TimelinePoint({ year, label, status, color }: { year: string, label: string, status: 'current' | 'future' | 'past', color: string }) {
    const isPast = status === 'past';
    const isCurrent = status === 'current';
    
    return (
        <div className="flex flex-col items-center gap-3 group cursor-pointer">
            <div className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${isCurrent ? `${color} border-transparent scale-125 shadow-[0_0_10px_currentColor]` : isPast ? 'bg-zinc-800 border-zinc-600' : 'bg-black border-zinc-800'}`}></div>
            <div className="text-center space-y-1">
                <div className={`text-xs font-bold font-mono ${isCurrent ? 'text-white' : 'text-gray-600'}`}>{year}</div>
                <div className={`text-[10px] uppercase tracking-wider ${isCurrent ? 'text-white' : 'text-gray-600'}`}>{label}</div>
            </div>
        </div>
    )
}

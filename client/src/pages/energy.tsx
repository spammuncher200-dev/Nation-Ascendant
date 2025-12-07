import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Radiation, ThermometerSun, Wind, AlertTriangle } from "lucide-react";
import { useGame } from "@/context/game-context";
import { useToast } from "@/hooks/use-toast";

export default function Energy() {
  const { gameState, setGameState } = useGame();
  const { toast } = useToast();
  const mix = gameState.stats.energyMix;

  const handleAuthorizeReactor = () => {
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
      description: "New nuclear reactor construction has begun. Fossil fuel dependence will decrease.",
    });
  };

  return (
    <Layout>
      <div className="mb-8">
        <h2 className="text-4xl font-display text-primary mb-2">National Energy Grid</h2>
        <p className="text-muted-foreground">
          Manage the transition from Fossil Fuels to Nuclear to Geothermal.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white border-none">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Wind className="h-5 w-5 text-gray-400" />
                    Fossil Fuels
                </CardTitle>
                <CardDescription className="text-gray-400">Phase Out Status</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="text-4xl font-bold mb-4">{mix.fossil.toFixed(0)}% <span className="text-sm font-normal text-gray-400">of grid</span></div>
                <Progress value={mix.fossil} className="h-2 mb-4 bg-gray-700" indicatorClassName="bg-gray-500" />
                <div className="space-y-2 text-sm text-gray-300">
                    <div className="flex justify-between">
                        <span>Coal Plants</span>
                        <span className="text-red-400">{mix.fossil > 50 ? "Active" : "Decommissioning"}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Natural Gas</span>
                        <span className="text-yellow-400">Active</span>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-900 to-amber-900 text-white border-none relative overflow-hidden">
             <div className="absolute right-0 top-0 p-20 bg-yellow-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-yellow-400">
                    <Radiation className="h-5 w-5" />
                    Nuclear Transition
                </CardTitle>
                <CardDescription className="text-yellow-200/70">Primary Bridge Power</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="text-4xl font-bold mb-4">{mix.nuclear.toFixed(0)}% <span className="text-sm font-normal text-yellow-200/70">of grid</span></div>
                <Progress value={mix.nuclear} className="h-2 mb-4 bg-yellow-900/50" indicatorClassName="bg-yellow-500" />
                <div className="space-y-2 text-sm text-yellow-100/80">
                    <div className="flex justify-between">
                        <span>Reactor Safety</span>
                        <span className="text-green-400">100% Nominal</span>
                    </div>
                    <div className="flex justify-between">
                        <span>New Construction</span>
                        <span className="text-yellow-400">{mix.nuclear < 60 ? "In Progress" : "Completed"}</span>
                    </div>
                </div>
                <Button 
                  onClick={handleAuthorizeReactor}
                  className="w-full mt-4 bg-yellow-600 hover:bg-yellow-500 text-black border-none"
                >
                  Authorize New Reactor
                </Button>
            </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-900 to-red-900 text-white border-none">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-400">
                    <ThermometerSun className="h-5 w-5" />
                    Geothermal Future
                </CardTitle>
                <CardDescription className="text-orange-200/70">Target: 80% by Year 50</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="text-4xl font-bold mb-4">{mix.geothermal.toFixed(0)}% <span className="text-sm font-normal text-orange-200/70">of grid</span></div>
                <Progress value={mix.geothermal} className="h-2 mb-4 bg-orange-900/50" indicatorClassName="bg-orange-500" />
                 <div className="p-3 bg-black/20 rounded border border-orange-500/30 mb-4">
                    <div className="flex items-start gap-2 text-xs text-orange-200">
                        <AlertTriangle className="h-3 w-3 mt-0.5 text-orange-500" />
                        Requires "Geothermal Future Initiative" legislation (Phase 2)
                    </div>
                </div>
                <Button disabled className="w-full bg-orange-900/50 text-orange-500 border border-orange-500/30">Research Locked</Button>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>The Transition Plan</CardTitle>
            <CardDescription>Projected energy mix over 50 years</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="relative pt-8 pb-4">
                {/* Simple Visual Timeline */}
                <div className="h-1 bg-border w-full absolute top-1/2 -translate-y-1/2 z-0"></div>
                <div className="flex justify-between relative z-10">
                    <TimelinePoint year="Year 1" label="Foundation" status="current" />
                    <TimelinePoint year="Year 15" label="Nuclear Peak" status="future" />
                    <TimelinePoint year="Year 30" label="Geothermal Rise" status="future" />
                    <TimelinePoint year="Year 50" label="Full Realization" status="future" />
                </div>
            </div>
        </CardContent>
      </Card>
    </Layout>
  );
}

function TimelinePoint({ year, label, status }: { year: string, label: string, status: 'current' | 'future' | 'past' }) {
    return (
        <div className="flex flex-col items-center gap-2 bg-background p-2 rounded-lg border border-border shadow-sm">
            <div className={`w-4 h-4 rounded-full border-2 ${status === 'current' ? 'bg-primary border-primary' : 'bg-background border-muted-foreground'}`}></div>
            <div className="text-center">
                <div className="text-xs font-bold">{year}</div>
                <div className="text-[10px] text-muted-foreground uppercase">{label}</div>
            </div>
        </div>
    )
}

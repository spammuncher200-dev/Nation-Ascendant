import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { INITIAL_GAME_STATE, PHASE_DESCRIPTIONS, GameState } from "@/lib/game-data";
import { ArrowRight, Users, Factory, Leaf, TrendingUp, AlertTriangle, Map as MapIcon } from "lucide-react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import worldMap from '@assets/generated_images/strategic_world_map_with_distinct_territories.png';

export default function Dashboard() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [isAdvancing, setIsAdvancing] = useState(false);

  const currentPhaseInfo = PHASE_DESCRIPTIONS[gameState.phase];

  const advanceTurn = () => {
    setIsAdvancing(true);
    setTimeout(() => {
      setGameState(prev => {
        // Simulation Logic
        const newYear = prev.year + 1;
        let newPhase = prev.phase;
        
        // Phase progression logic
        if (newYear > 5 && prev.phase < 2) newPhase = 2;
        if (newYear > 15 && prev.phase < 3) newPhase = 3;
        if (newYear > 30 && prev.phase < 4) newPhase = 4;
        if (newYear > 50 && prev.phase < 5) newPhase = 5;

        // Stats simulation
        const stats = { ...prev.stats };
        
        // Nuclear ramps up in phase 1-2
        if (newPhase <= 2) {
            stats.energyMix.nuclear = Math.min(60, stats.energyMix.nuclear + 5);
            stats.energyMix.fossil = Math.max(0, stats.energyMix.fossil - 5);
        }
        
        // Geothermal ramps up in phase 3+
        if (newPhase >= 3) {
             stats.energyMix.geothermal = Math.min(80, stats.energyMix.geothermal + 3);
             stats.energyMix.nuclear = Math.max(0, stats.energyMix.nuclear - 2);
        }

        stats.workerOwnership = Math.min(100, stats.workerOwnership + (newPhase * 1.5));
        stats.carbonEmissions = Math.max(10, stats.carbonEmissions - 2);
        stats.approval = Math.min(100, Math.max(0, stats.approval + (Math.random() * 4 - 1)));

        return {
          ...prev,
          year: newYear,
          phase: newPhase,
          stats
        };
      });
      setIsAdvancing(false);
    }, 800);
  };

  // Mock data for charts
  const data = [
    { name: 'Jan', uv: 4000, pv: 2400, amt: 2400 },
    { name: 'Feb', uv: 3000, pv: 1398, amt: 2210 },
    { name: 'Mar', uv: 2000, pv: 9800, amt: 2290 },
    { name: 'Apr', uv: 2780, pv: 3908, amt: 2000 },
    { name: 'May', uv: 1890, pv: 4800, amt: 2181 },
    { name: 'Jun', uv: 2390, pv: 3800, amt: 2500 },
    { name: 'Jul', uv: 3490, pv: 4300, amt: 2100 },
  ];

  return (
    <Layout>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-4xl font-display text-primary mb-2">National Dashboard</h2>
          <p className="text-muted-foreground">
            Year {gameState.year} • Phase {gameState.phase}: {currentPhaseInfo.title}
          </p>
        </div>
        <Button 
          size="lg" 
          onClick={advanceTurn} 
          disabled={isAdvancing}
          className="bg-primary hover:bg-primary/90 text-white font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
        >
          {isAdvancing ? "Processing..." : "Advance Fiscal Year"} 
          {!isAdvancing && <ArrowRight className="ml-2 h-4 w-4" />}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
            title="Public Approval" 
            value={`${gameState.stats.approval.toFixed(1)}%`} 
            icon={Users} 
            trend={gameState.stats.approval > 60 ? "High" : "Moderate"}
            color="text-primary"
        />
        <StatCard 
            title="Worker Ownership" 
            value={`${gameState.stats.workerOwnership.toFixed(1)}%`} 
            icon={Factory} 
            trend="Rising"
            color="text-secondary"
        />
        <StatCard 
            title="Carbon Emissions" 
            value={gameState.stats.carbonEmissions.toFixed(0)} 
            icon={Leaf} 
            trend="Falling"
            color="text-accent"
            subtext="Index (100 = Start)"
        />
        <StatCard 
            title="GDP Growth" 
            value="+4.2%" 
            icon={TrendingUp} 
            trend="Stable"
            color="text-blue-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-md bg-card/50 backdrop-blur">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MapIcon className="h-5 w-5 text-primary" />
                        National Territory: The Democratic Workers Republic
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-border shadow-inner bg-blue-100/20 group">
                        <img 
                            src={worldMap}
                            alt="Map of DWR" 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-xs font-mono">
                            Capital: New Liberty
                        </div>
                        <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded text-xs font-mono">
                            Population: 24.5M
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Economic Output (Cooperative Sector)</CardTitle>
                    <CardDescription>Growth of worker-owned enterprises over time</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                                itemStyle={{ color: 'hsl(var(--foreground))' }}
                            />
                            <Area type="monotone" dataKey="uv" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorUv)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
             <Card className="bg-primary text-primary-foreground border-none shadow-lg relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <CardHeader>
                    <CardTitle className="text-xl">Current Mandate</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div>
                            <div className="text-sm opacity-80 mb-1">Phase {gameState.phase} Goal</div>
                            <div className="font-bold text-lg leading-tight">{currentPhaseInfo.goal}</div>
                        </div>
                        <Progress value={(gameState.year % 10) * 10} className="h-2 bg-black/20" indicatorClassName="bg-white" />
                        <div className="text-xs opacity-70 text-right">Progress to next phase</div>
                    </div>
                </CardContent>
             </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Energy Mix</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <EnergyBar label="Fossil Fuels" value={gameState.stats.energyMix.fossil} color="bg-gray-500" />
                    <EnergyBar label="Nuclear" value={gameState.stats.energyMix.nuclear} color="bg-yellow-500" />
                    <EnergyBar label="Renewables" value={gameState.stats.energyMix.renewables} color="bg-green-500" />
                    <EnergyBar label="Geothermal" value={gameState.stats.energyMix.geothermal} color="bg-orange-600" />
                </CardContent>
             </Card>

             <Card className="border-orange-200 bg-orange-50/50 dark:bg-orange-950/10">
                <CardHeader>
                    <CardTitle className="text-orange-700 dark:text-orange-400 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        Pending Legislation
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {gameState.laws.filter(l => l.status === 'pending').slice(0, 3).map(law => (
                            <li key={law.id} className="text-sm flex justify-between items-center p-2 bg-background rounded border border-border">
                                <span className="truncate flex-1 font-medium">{law.title}</span>
                                <Badge variant="outline" className="ml-2 text-[10px]">Vote Now</Badge>
                            </li>
                        ))}
                        {gameState.laws.filter(l => l.status === 'pending').length === 0 && (
                            <li className="text-sm text-muted-foreground italic">No pending legislation.</li>
                        )}
                    </ul>
                </CardContent>
             </Card>
        </div>
      </div>
    </Layout>
  );
}

function StatCard({ title, value, icon: Icon, trend, color, subtext }: any) {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">{title}</p>
                    <Icon className={`h-4 w-4 ${color}`} />
                </div>
                <div className="flex items-baseline gap-2">
                    <div className="text-2xl font-bold">{value}</div>
                    {subtext && <span className="text-xs text-muted-foreground">{subtext}</span>}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                    {trend} trend
                </p>
            </CardContent>
        </Card>
    )
}

function EnergyBar({ label, value, color }: any) {
    return (
        <div className="space-y-1">
            <div className="flex justify-between text-xs">
                <span>{label}</span>
                <span className="font-mono">{value.toFixed(0)}%</span>
            </div>
            <Progress value={value} className="h-2" indicatorClassName={color} />
        </div>
    )
}

import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PHASE_DESCRIPTIONS } from "@/lib/game-data";
import { useGame } from "@/context/game-context";
import { ArrowRight, Users, Factory, Leaf, TrendingUp, AlertTriangle, Map as MapIcon, Activity, Database, Server, Cpu, Clock, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import worldMap from '@assets/Screenshot_2025-12-06_6.59.28_PM_1765073079815.png';
import { EventModal } from "@/components/game/event-modal";
import { ProjectsModal } from "@/components/game/projects-modal";
import { useState } from "react";
import { Pickaxe } from "lucide-react";

export default function Dashboard() {
  const { gameState, isAdvancing, advanceTurn } = useGame();
  const [projectsOpen, setProjectsOpen] = useState(false);

  const currentPhaseInfo = PHASE_DESCRIPTIONS[gameState.phase];

  // Dynamic chart data based on year
  const chartStartYear = Math.max(1, gameState.year - 6);
  const data = Array.from({ length: 7 }, (_, i) => {
    const year = chartStartYear + i;
    // Simulate growth curve
    const growthFactor = year * 1.5;
    return {
        name: `Y${year}`,
        uv: Math.round(2000 + (growthFactor * 200) + (Math.random() * 500)),
        pv: 2400,
        amt: 2400
    };
  });

  return (
    <Layout>
      <EventModal />
      <ProjectsModal open={projectsOpen} onOpenChange={setProjectsOpen} />
      <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary mb-1">
              <Terminal className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">Command Deck // Executive Override</span>
          </div>
          <h2 className="text-4xl font-display text-white tracking-tight uppercase">National Dashboard</h2>
          <p className="text-gray-400 font-mono text-sm">
            <span className="text-primary">Year {gameState.year}</span> <span className="text-gray-600">|</span> Phase {gameState.phase}: {currentPhaseInfo.title}
          </p>
        </div>
        <div className="flex gap-4 items-center">
             <Button
                variant="outline"
                className="bg-black/40 border-amber-500/50 text-amber-500 hover:bg-amber-500/10 hover:text-amber-400 font-mono uppercase tracking-widest text-xs h-10"
                onClick={() => setProjectsOpen(true)}
            >
                <Pickaxe className="mr-2 h-4 w-4" />
                National Projects
            </Button>

            <div className="text-right hidden md:block">
                <div className="text-xs text-gray-500 font-mono uppercase">System Status</div>
                <div className="text-green-500 font-bold tracking-widest text-sm flex items-center justify-end gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    OPERATIONAL
                </div>
            </div>
            <div className="bg-black/40 border border-white/10 px-4 py-2 rounded text-right">
                <div className="text-[10px] text-gray-500 font-mono uppercase">Treasury</div>
                <div className={`text-xl font-mono font-bold ${gameState.stats.treasury < 0 ? 'text-red-500' : 'text-amber-500'}`}>
                    ${gameState.stats.treasury.toFixed(1)}B
                </div>
            </div>
            <Button 
              size="lg" 
              onClick={advanceTurn} 
              disabled={isAdvancing || gameState.gameOver}
              className="bg-primary hover:bg-primary/90 text-white font-bold shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] transition-all active:scale-95 border border-primary/50 uppercase tracking-widest"
            >
              {isAdvancing ? "Processing..." : "Advance Year"} 
              {!isAdvancing && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
        </div>
      </div>

      {gameState.gameOver && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-8 backdrop-blur-md">
            <div className="max-w-2xl w-full border-2 border-red-500 bg-zinc-950 p-8 shadow-[0_0_100px_rgba(220,38,38,0.5)] text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-red-500 animate-pulse" />
                <AlertTriangle className="w-24 h-24 text-red-500 mx-auto mb-6 animate-bounce" />
                <h2 className="text-6xl font-display text-red-500 mb-4 uppercase tracking-tighter">System Failure</h2>
                <h3 className="text-2xl font-mono text-white mb-6 border-b border-red-900 pb-4">Regime Collapse Imminent</h3>
                <p className="text-xl text-gray-400 mb-8 font-mono">{gameState.gameOverReason}</p>
                <div className="text-sm text-red-900/50 font-mono uppercase tracking-widest">
                    Session Terminated // Reload Required
                </div>
                <Button 
                    onClick={() => window.location.reload()}
                    className="mt-8 w-full bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-widest h-14 text-lg"
                >
                    Reboot System
                </Button>
            </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
            title="Public Approval" 
            value={`${gameState.stats.approval.toFixed(1)}%`} 
            icon={Users} 
            trend={gameState.stats.approval > 60 ? "High" : "Moderate"}
            color="text-primary"
            bg="bg-primary/10"
            border="border-primary/30"
        />
        <StatCard 
            title="Worker Ownership" 
            value={`${gameState.stats.workerOwnership.toFixed(1)}%`} 
            icon={Factory} 
            trend="Rising"
            color="text-amber-500"
            bg="bg-amber-500/10"
            border="border-amber-500/30"
        />
        <StatCard 
            title="Carbon Index" 
            value={gameState.stats.carbonEmissions.toFixed(0)} 
            icon={Leaf} 
            trend="Falling"
            color="text-green-500"
            bg="bg-green-500/10"
            border="border-green-500/30"
            subtext="Target: <50"
        />
        <StatCard 
            title="GDP Growth" 
            value="+4.2%" 
            icon={TrendingUp} 
            trend="Stable"
            color="text-blue-500"
            bg="bg-blue-500/10"
            border="border-blue-500/30"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card className="border-white/10 bg-black/40 backdrop-blur shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-50">
                    <MapIcon className="w-6 h-6 text-primary" />
                </div>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono uppercase tracking-widest text-sm">
                        <Activity className="h-4 w-4 text-primary" />
                        Territory Status: The Democratic Workers Republic
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="relative aspect-video overflow-hidden border-y border-white/10 bg-zinc-900/50">
                        <div className="absolute inset-0 z-10 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.4)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20" />
                        <img 
                            src={worldMap}
                            alt="Map of DWR" 
                            className="w-full h-full object-cover opacity-60 grayscale-[50%] contrast-125 transition-all duration-700 group-hover:opacity-80 group-hover:scale-[1.02]"
                        />
                        
                        {/* HUD Elements */}
                        <div className="absolute top-4 left-4 bg-black/80 backdrop-blur border border-white/10 text-white px-3 py-1.5 rounded-sm text-[10px] font-mono uppercase tracking-wider flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                            Capital: New Liberty
                        </div>
                        <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur border border-white/10 text-white px-3 py-1.5 rounded-sm text-[10px] font-mono uppercase tracking-wider flex items-center gap-2">
                            <Users className="w-3 h-3 text-gray-400" />
                            Pop: 24.5M
                        </div>
                        
                        {/* Grid Overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:50px_50px] pointer-events-none" />
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono uppercase tracking-widest text-sm">
                        <Database className="w-4 h-4 text-amber-500" />
                        Economic Output (Cooperative Sector)
                    </CardTitle>
                    <CardDescription className="text-xs font-mono text-gray-500">Growth of worker-owned enterprises over time</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="name" stroke="#666" fontSize={10} tickLine={false} axisLine={false} fontFamily="monospace" />
                            <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} fontFamily="monospace" />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#09090b', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: 'monospace', fontSize: '12px' }}
                                itemStyle={{ color: '#f59e0b' }}
                            />
                            <Area type="monotone" dataKey="uv" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorUv)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
             <Card className="bg-primary/10 border-primary/30 text-primary-foreground shadow-[0_0_20px_rgba(220,38,38,0.1)] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                    <Cpu className="w-16 h-16 animate-pulse" />
                </div>
                <CardHeader>
                    <CardTitle className="text-sm font-mono uppercase tracking-widest text-primary">Current Mandate</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6 relative z-10">
                        <div>
                            <div className="text-[10px] text-primary/60 font-mono uppercase mb-1">Phase {gameState.phase} Goal</div>
                            <div className="font-bold text-xl leading-tight font-display tracking-wide text-white">{currentPhaseInfo.goal}</div>
                        </div>
                        <div className="space-y-2">
                            <Progress value={(gameState.year % 10) * 10} className="h-1 bg-black/40" indicatorClassName="bg-primary shadow-[0_0_10px_red]" />
                            <div className="text-[10px] font-mono text-primary/60 text-right uppercase">Progress to next phase: {((gameState.year % 10) * 10)}%</div>
                        </div>
                    </div>
                </CardContent>
             </Card>

             <Card className="bg-black/40 border-white/10">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono uppercase tracking-widest text-sm">
                        <Server className="w-4 h-4 text-blue-500" />
                        Energy Mix
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <EnergyBar label="Fossil Fuels" value={gameState.stats.energyMix.fossil} color="bg-gray-600" />
                    <EnergyBar label="Nuclear" value={gameState.stats.energyMix.nuclear} color="bg-yellow-500" />
                    <EnergyBar label="Renewables" value={gameState.stats.energyMix.renewables} color="bg-green-500" />
                    <EnergyBar label="Geothermal" value={gameState.stats.energyMix.geothermal} color="bg-orange-600" />
                </CardContent>
             </Card>

             <Card className="border-orange-500/20 bg-orange-950/10">
                <CardHeader className="pb-3 border-b border-orange-500/10">
                    <CardTitle className="text-orange-500 flex items-center gap-2 text-sm font-mono uppercase tracking-widest">
                        <AlertTriangle className="h-4 w-4" />
                        Pending Legislation
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                    <ul className="space-y-2">
                        {gameState.laws.filter(l => l.status === 'pending').slice(0, 3).map(law => (
                            <li key={law.id} className="text-sm flex justify-between items-center p-3 bg-black/20 rounded border border-orange-500/10 group hover:border-orange-500/30 transition-colors cursor-pointer">
                                <span className="truncate flex-1 font-mono text-xs text-gray-300 group-hover:text-orange-400">{law.title}</span>
                                <Badge variant="outline" className="ml-2 text-[10px] border-orange-500/30 text-orange-500 bg-transparent group-hover:bg-orange-500/10">VOTE</Badge>
                            </li>
                        ))}
                        {gameState.laws.filter(l => l.status === 'pending').length === 0 && (
                            <li className="text-xs font-mono text-gray-500 italic p-2 text-center border border-dashed border-white/10 rounded">
                                No pending legislation in queue.
                            </li>
                        )}
                    </ul>
                </CardContent>
             </Card>
        </div>
      </div>
    </Layout>
  );
}

function StatCard({ title, value, icon: Icon, trend, color, subtext, bg, border }: any) {
    return (
        <Card className={`border ${border} ${bg} backdrop-blur-sm`}>
            <CardContent className="p-5">
                <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400">{title}</p>
                    <Icon className={`h-4 w-4 ${color} opacity-80`} />
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                    <div className="text-3xl font-bold font-display tracking-tight text-white">{value}</div>
                    {subtext && <span className="text-[10px] text-gray-500 font-mono">{subtext}</span>}
                </div>
                <div className="flex items-center gap-2 mt-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${trend === 'Rising' || trend === 'High' || trend === 'Falling' ? 'bg-green-500' : 'bg-yellow-500'} animate-pulse`}></div>
                    <p className={`text-[10px] font-mono uppercase tracking-wider ${color}`}>
                        {trend} Trend
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}

function EnergyBar({ label, value, color }: any) {
    return (
        <div className="space-y-1.5 group">
            <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-gray-400 group-hover:text-white transition-colors">
                <span>{label}</span>
                <span className={value > 0 ? "text-white" : "text-gray-600"}>{value.toFixed(0)}%</span>
            </div>
            <Progress value={value} className="h-1 bg-white/5" indicatorClassName={`${color} shadow-[0_0_10px_currentColor]`} />
        </div>
    )
}

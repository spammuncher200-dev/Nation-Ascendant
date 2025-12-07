import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useGame } from "@/context/game-context";
import { useToast } from "@/hooks/use-toast";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Users, Building2, Wallet, DollarSign, Briefcase, LineChart, ArrowUpRight, ArrowDownRight, Terminal } from "lucide-react";

export default function Economy() {
  const { gameState, setGameState } = useGame();
  const { toast } = useToast(); // Needs import

  const handleStimulus = () => {
    const cost = 10;
    if (gameState.stats.treasury < cost) {
         // Show error (would need toast import)
         return;
    }
    setGameState(prev => ({
        ...prev,
        stats: {
            ...prev.stats,
            treasury: prev.stats.treasury - cost,
            approval: Math.min(100, prev.stats.approval + 5),
            unemployment: Math.max(0, prev.stats.unemployment - 1)
        }
    }));
  };

  // Dynamic economy simulation based on game state
  const wealthData = [
    { name: 'Top 1%', value: Math.max(5, 15 - (gameState.stats.workerOwnership / 10)), fill: '#ef4444' },
    { name: 'Top 10%', value: Math.max(15, 25 - (gameState.stats.workerOwnership / 10)), fill: '#f59e0b' },
    { name: 'Middle 40%', value: Math.min(60, 40 + (gameState.stats.workerOwnership / 10)), fill: '#22c55e' },
    { name: 'Bottom 50%', value: Math.min(40, 20 + (gameState.stats.workerOwnership / 10)), fill: '#3b82f6' },
  ];

  const sectorData = [
    { name: 'Private', value: 100 - gameState.stats.workerOwnership, fill: '#3f3f46' },
    { name: 'Cooperative', value: gameState.stats.workerOwnership, fill: '#f59e0b' },
  ];

  const baseWage = 24.50;
  const wageGrowth = (gameState.year - 1) * 1.5;
  const currentMinWage = baseWage + wageGrowth;

  const wageData = [
    { year: `Y${gameState.year}`, min: currentMinWage, avg: currentMinWage * 1.5, exec: Math.max(100, 400 - (gameState.stats.workerOwnership * 2)) },
    { year: `Y${gameState.year + 1}`, min: currentMinWage + 1.5, avg: (currentMinWage + 1.5) * 1.5, exec: Math.max(90, 380 - (gameState.stats.workerOwnership * 2.1)) },
    { year: `Y${gameState.year + 2}`, min: currentMinWage + 3, avg: (currentMinWage + 3) * 1.5, exec: Math.max(80, 360 - (gameState.stats.workerOwnership * 2.2)) },
    { year: `Y${gameState.year + 3}`, min: currentMinWage + 4.5, avg: (currentMinWage + 4.5) * 1.5, exec: Math.max(70, 340 - (gameState.stats.workerOwnership * 2.3)) },
    { year: `Y${gameState.year + 4}`, min: currentMinWage + 6, avg: (currentMinWage + 6) * 1.5, exec: Math.max(60, 320 - (gameState.stats.workerOwnership * 2.4)) },
  ];

  const unionDensity = Math.min(98, 45 + (gameState.stats.workerOwnership / 2) + (gameState.stats.approval / 5));

  return (
    <Layout>
      <div className="mb-8 border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
            <div className="flex items-center gap-2 text-amber-500 mb-1">
                <Terminal className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-widest">Financial Core // Mainframe Access</span>
            </div>
            <h2 className="text-4xl font-display text-white tracking-tight uppercase">Economic Democracy</h2>
            <p className="text-gray-400 font-mono text-sm">
             Transition Monitor: <span className="text-amber-500">Active</span> // Market Status: <span className="text-green-500">Stable</span>
            </p>
        </div>
        <div className="flex gap-4 items-center">
             <Button 
                onClick={handleStimulus}
                disabled={gameState.stats.treasury < 10}
                className="bg-amber-600 hover:bg-amber-500 text-black font-bold uppercase tracking-wider h-12"
            >
                <DollarSign className="w-4 h-4 mr-2" />
                Stimulus ($10B)
            </Button>
            <div className="bg-black/40 border border-white/10 px-4 py-2 rounded text-right">
                <div className="text-[10px] text-gray-500 font-mono uppercase">Treasury</div>
                <div className={`text-xl font-mono font-bold ${gameState.stats.treasury < 0 ? 'text-red-500' : 'text-amber-500'}`}>
                    ${gameState.stats.treasury.toFixed(1)}B
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-green-950/10 border-green-500/30 backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
                <Wallet className="w-12 h-12 text-green-500" />
            </div>
            <CardContent className="p-6">
                <div className="text-[10px] font-mono uppercase tracking-wider text-green-400/70 mb-1">Minimum Wage Standard</div>
                <div className="text-3xl font-display text-white mb-2 flex items-baseline gap-2">
                    ${currentMinWage.toFixed(2)}<span className="text-sm font-mono text-gray-500">/hr</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-green-500 font-mono">
                    <ArrowUpRight className="w-3 h-3" />
                    <span>Adjusted for inflation</span>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-amber-950/10 border-amber-500/30 backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
                <Building2 className="w-12 h-12 text-amber-500" />
            </div>
            <CardContent className="p-6">
                <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400/70 mb-1">Cooperative Density</div>
                <div className="text-3xl font-display text-white mb-2">
                    {gameState.stats.workerOwnership.toFixed(1)}%
                </div>
                <div className="flex items-center gap-2 text-xs text-amber-500 font-mono">
                    <ArrowUpRight className="w-3 h-3" />
                    <span>Sector growing rapidly</span>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-blue-950/10 border-blue-500/30 backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
                <Users className="w-12 h-12 text-blue-500" />
            </div>
            <CardContent className="p-6">
                <div className="text-[10px] font-mono uppercase tracking-wider text-blue-400/70 mb-1">Union Membership</div>
                <div className="text-3xl font-display text-white mb-2">
                    {unionDensity.toFixed(1)}%
                </div>
                <div className="flex items-center gap-2 text-xs text-blue-500 font-mono">
                    <ArrowUpRight className="w-3 h-3" />
                    <span>Collective bargaining power</span>
                </div>
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-black/40 border-white/10 shadow-xl">
            <CardHeader className="border-b border-white/5 pb-4">
                <CardTitle className="flex items-center gap-2 text-white font-mono uppercase tracking-widest text-sm">
                    <LineChart className="w-4 h-4 text-green-500" />
                    Wage Gap Analysis
                </CardTitle>
                <CardDescription className="text-xs font-mono text-gray-500">Ratio projection: Lowest vs Highest Earners</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] pt-6">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={wageData} barGap={2}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="year" stroke="#666" fontSize={10} tickLine={false} axisLine={false} fontFamily="monospace" />
                        <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} fontFamily="monospace" tickFormatter={(val) => `$${val}`} />
                        <Tooltip 
                            cursor={{fill: 'rgba(255,255,255,0.05)'}} 
                            contentStyle={{ backgroundColor: '#09090b', borderColor: 'rgba(255,255,255,0.1)', color: '#fff', fontFamily: 'monospace' }} 
                        />
                        <Legend wrapperStyle={{ fontFamily: 'monospace', fontSize: '10px', paddingTop: '20px' }} />
                        <Bar dataKey="min" name="Min Wage" fill="#22c55e" radius={[2, 2, 0, 0]} barSize={20} />
                        <Bar dataKey="avg" name="Avg Wage" fill="#3b82f6" radius={[2, 2, 0, 0]} barSize={20} />
                        <Bar dataKey="exec" name="Exec Pay" fill="#ef4444" radius={[2, 2, 0, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        <Card className="bg-black/40 border-white/10 shadow-xl">
            <CardHeader className="border-b border-white/5 pb-4">
                <CardTitle className="flex items-center gap-2 text-white font-mono uppercase tracking-widest text-sm">
                    <Briefcase className="w-4 h-4 text-amber-500" />
                    Ownership Sector Distribution
                </CardTitle>
                <CardDescription className="text-xs font-mono text-gray-500">Private vs Cooperative Capital Control</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] pt-6 flex items-center justify-center relative">
                {/* Center Text Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-white font-display">{gameState.stats.workerOwnership.toFixed(0)}%</div>
                        <div className="text-[10px] text-amber-500 uppercase font-mono tracking-widest">Co-op</div>
                    </div>
                </div>
                
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={sectorData}
                            cx="50%"
                            cy="50%"
                            innerRadius={80}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {sectorData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: 'rgba(255,255,255,0.1)', fontFamily: 'monospace' }} />
                        <Legend verticalAlign="bottom" align="center" wrapperStyle={{ fontFamily: 'monospace', fontSize: '10px', paddingTop: '20px' }} />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useGame } from "@/context/game-context";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Users, Building2, Wallet } from "lucide-react";

export default function Economy() {
  const { gameState } = useGame();

  // Dynamic economy simulation based on game state
  const wealthData = [
    { name: 'Top 1%', value: Math.max(5, 15 - (gameState.stats.workerOwnership / 10)), fill: '#ef4444' },
    { name: 'Top 10%', value: Math.max(15, 25 - (gameState.stats.workerOwnership / 10)), fill: '#f59e0b' },
    { name: 'Middle 40%', value: Math.min(60, 40 + (gameState.stats.workerOwnership / 10)), fill: '#22c55e' },
    { name: 'Bottom 50%', value: Math.min(40, 20 + (gameState.stats.workerOwnership / 10)), fill: '#3b82f6' },
  ];

  const sectorData = [
    { name: 'Private', value: 100 - gameState.stats.workerOwnership, fill: '#6b7280' },
    { name: 'Cooperative', value: gameState.stats.workerOwnership, fill: '#f59e0b' },
  ];

  const baseWage = 24.50;
  const wageGrowth = (gameState.year - 1) * 1.5;
  const currentMinWage = baseWage + wageGrowth;

  const wageData = [
    { year: `Year ${gameState.year}`, min: currentMinWage, avg: currentMinWage * 1.5, exec: Math.max(100, 400 - (gameState.stats.workerOwnership * 2)) },
    { year: `Year ${gameState.year + 1}`, min: currentMinWage + 1.5, avg: (currentMinWage + 1.5) * 1.5, exec: Math.max(90, 380 - (gameState.stats.workerOwnership * 2.1)) },
    { year: `Year ${gameState.year + 2}`, min: currentMinWage + 3, avg: (currentMinWage + 3) * 1.5, exec: Math.max(80, 360 - (gameState.stats.workerOwnership * 2.2)) },
    { year: `Year ${gameState.year + 3}`, min: currentMinWage + 4.5, avg: (currentMinWage + 4.5) * 1.5, exec: Math.max(70, 340 - (gameState.stats.workerOwnership * 2.3)) },
    { year: `Year ${gameState.year + 4}`, min: currentMinWage + 6, avg: (currentMinWage + 6) * 1.5, exec: Math.max(60, 320 - (gameState.stats.workerOwnership * 2.4)) },
  ];

  const unionDensity = Math.min(98, 45 + (gameState.stats.workerOwnership / 2) + (gameState.stats.approval / 5));

  return (
    <Layout>
      <div className="mb-8">
        <h2 className="text-4xl font-display text-primary mb-2">Economic Democracy</h2>
        <p className="text-muted-foreground">
          Monitor the transition to a worker-owned economy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
            <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-green-100 text-green-700 rounded-full">
                    <Wallet className="w-6 h-6" />
                </div>
                <div>
                    <div className="text-sm text-muted-foreground">Minimum Wage</div>
                    <div className="text-2xl font-bold">${currentMinWage.toFixed(2)}/hr</div>
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-amber-100 text-amber-700 rounded-full">
                    <Building2 className="w-6 h-6" />
                </div>
                <div>
                    <div className="text-sm text-muted-foreground">Cooperative Density</div>
                    <div className="text-2xl font-bold">{gameState.stats.workerOwnership.toFixed(1)}%</div>
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-700 rounded-full">
                    <Users className="w-6 h-6" />
                </div>
                <div>
                    <div className="text-sm text-muted-foreground">Union Membership</div>
                    <div className="text-2xl font-bold">{unionDensity.toFixed(1)}%</div>
                </div>
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Wage Gap Reduction</CardTitle>
                <CardDescription>Tracking the ratio between lowest and highest paid workers (Projected)</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={wageData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip cursor={{fill: 'hsl(var(--muted)/0.2)'}} contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                        <Legend />
                        <Bar dataKey="min" name="Min Wage ($)" fill="#22c55e" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="avg" name="Avg Wage ($)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="exec" name="Exec Pay ($)" fill="#ef4444" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Ownership Sector Distribution</CardTitle>
                <CardDescription>Private vs Cooperative Business Ownership</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={sectorData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {sectorData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                        <Legend verticalAlign="middle" align="right" />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

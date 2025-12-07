import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { INITIAL_GAME_STATE } from "@/lib/game-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Users, Building2, Wallet } from "lucide-react";

export default function Economy() {
  // Mock data for economy simulation
  const wealthData = [
    { name: 'Top 1%', value: 15, fill: '#ef4444' },
    { name: 'Top 10%', value: 25, fill: '#f59e0b' },
    { name: 'Middle 40%', value: 40, fill: '#22c55e' },
    { name: 'Bottom 50%', value: 20, fill: '#3b82f6' },
  ];

  const sectorData = [
    { name: 'Private', value: 65, fill: '#6b7280' },
    { name: 'Cooperative', value: 35, fill: '#f59e0b' },
  ];

  const wageData = [
    { year: '2024', min: 20, avg: 35, exec: 400 },
    { year: '2025', min: 22, avg: 38, exec: 350 },
    { year: '2026', min: 24, avg: 42, exec: 280 },
    { year: '2027', min: 26, avg: 45, exec: 200 },
    { year: '2028', min: 28, avg: 48, exec: 150 },
  ];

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
                    <div className="text-2xl font-bold">$24.50/hr</div>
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
                    <div className="text-2xl font-bold">35%</div>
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
                    <div className="text-2xl font-bold">82%</div>
                </div>
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Wage Gap Reduction</CardTitle>
                <CardDescription>Tracking the ratio between lowest and highest paid workers</CardDescription>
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

import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Law } from "@/lib/game-data";
import { useGame } from "@/context/game-context";
import { CheckCircle2, Lock, Clock, Gavel } from "lucide-react";

export default function Legislation() {
  const { gameState, setGameState } = useGame();
  const laws = gameState.laws;

  const toggleLawStatus = (id: string) => {
      setGameState(prev => ({
          ...prev,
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
      <div className="mb-8">
        <h2 className="text-4xl font-display text-primary mb-2">Legislation & Rights</h2>
        <p className="text-muted-foreground">
          Manage the constitution and enact laws to transition the republic.
        </p>
      </div>

      <div className="grid gap-6">
        {["Article 1", "Article 2", "Article 3", "Article 4", "Article 5", "Article 7"].map((article) => {
            const articleLaws = laws.filter(l => l.article === article);
            if (articleLaws.length === 0) return null;

            return (
                <div key={article} className="space-y-4">
                    <h3 className="text-xl font-bold border-b border-border pb-2 text-foreground/80">{article}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {articleLaws.map(law => (
                            <LawCard key={law.id} law={law} onEnact={() => toggleLawStatus(law.id)} />
                        ))}
                    </div>
                </div>
            )
        })}
      </div>
    </Layout>
  );
}

function LawCard({ law, onEnact }: { law: Law, onEnact: () => void }) {
    const isEnacted = law.status === 'enacted';
    const isLocked = law.status === 'locked';
    const isPending = law.status === 'pending';

    return (
        <Card className={`transition-all duration-300 ${isEnacted ? 'bg-primary/5 border-primary/20' : ''} ${isLocked ? 'opacity-70 bg-muted/50' : ''}`}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start gap-4">
                    <CardTitle className="text-lg leading-tight">{law.title}</CardTitle>
                    <StatusBadge status={law.status} />
                </div>
                <CardDescription>{law.description}</CardDescription>
            </CardHeader>
            <CardFooter className="pt-2">
                {isPending && (
                    <Button onClick={onEnact} className="w-full gap-2" variant="default">
                        <Gavel className="w-4 h-4" />
                        Enact Legislation
                    </Button>
                )}
                {isEnacted && (
                    <div className="text-xs text-primary font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Active Law of the Republic
                    </div>
                )}
                {isLocked && (
                    <div className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Requires Phase {law.phaseRequired}
                    </div>
                )}
            </CardFooter>
        </Card>
    )
}

function StatusBadge({ status }: { status: Law['status'] }) {
    if (status === 'enacted') return <Badge className="bg-green-600 hover:bg-green-700"><CheckCircle2 className="w-3 h-3 mr-1" /> Enacted</Badge>
    if (status === 'pending') return <Badge variant="secondary" className="bg-amber-500/10 text-amber-700 border-amber-200"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>
    return <Badge variant="outline" className="bg-gray-100 text-gray-500"><Lock className="w-3 h-3 mr-1" /> Locked</Badge>
}

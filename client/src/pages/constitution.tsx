import { Layout } from "@/components/layout/layout";
import { useGame } from "@/context/game-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ScrollText, BookOpen, Star, Flag, History, FileText, Award, Scale } from "lucide-react";
import { motion } from "framer-motion";

export default function Constitution() {
  const { gameState } = useGame();

  const historyEvents = [
    { year: 2024, title: "The Great Awakening", desc: "The founding of the DWR following the collapse of the old regime." },
    { year: 2030, title: "The First Five-Year Plan", desc: "Rapid industrialization and establishment of the worker councils." },
    { year: 2045, title: "The Energy Crisis", desc: "Transition to nuclear and geothermal power begins." },
    { year: 2060, title: "The Contact Protocol", desc: "First signals received from deep space. The Alien Threat Monitor is established." },
  ];

  return (
    <Layout>
      <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-500 mb-1">
              <ScrollText className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">National Archives // Restricted Access</span>
          </div>
          <h2 className="text-4xl font-display text-white tracking-tight uppercase">Constitution & History</h2>
          <p className="text-gray-400 font-mono text-sm">
            The foundational documents and recorded history of the Republic.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Constitution */}
        <div className="lg:col-span-2 space-y-8">
            <Card className="bg-amber-950/10 border-amber-500/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <Scale className="w-64 h-64 text-amber-500" />
                </div>
                <CardHeader>
                    <CardTitle className="text-3xl font-display uppercase tracking-wide text-white mb-2 flex items-center gap-3">
                        <BookOpen className="w-8 h-8 text-amber-500" />
                        The Charter of Rights
                    </CardTitle>
                    <CardDescription className="text-gray-400 font-mono">
                        Ratified: January 1, 2025 // Status: <span className="text-green-500 font-bold">INVIOLABLE</span>
                    </CardDescription>
                </CardHeader>
                <CardContent className="prose prose-invert max-w-none">
                    <div className="space-y-6 text-gray-300 font-serif leading-relaxed text-lg">
                        <p>
                            <strong className="text-amber-500 font-sans uppercase text-sm tracking-widest block mb-2">Preamble</strong>
                            We, the workers of the Democratic Republic, in order to form a more perfect union, establish justice, insure domestic tranquility, provide for the common defense, promote the general welfare, and secure the blessings of liberty to ourselves and our posterity, do ordain and establish this Constitution.
                        </p>
                        <Separator className="bg-amber-500/20" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-black/40 p-4 rounded border border-white/5">
                                <h4 className="text-amber-500 font-sans uppercase text-xs tracking-widest mb-2">Article I</h4>
                                <p className="text-sm">All power belongs to the people, exercised through the Supreme Council of Workers.</p>
                            </div>
                            <div className="bg-black/40 p-4 rounded border border-white/5">
                                <h4 className="text-amber-500 font-sans uppercase text-xs tracking-widest mb-2">Article II</h4>
                                <p className="text-sm">The means of production shall be held in common for the benefit of all citizens.</p>
                            </div>
                            <div className="bg-black/40 p-4 rounded border border-white/5">
                                <h4 className="text-amber-500 font-sans uppercase text-xs tracking-widest mb-2">Article III</h4>
                                <p className="text-sm">Every citizen has the right to healthcare, education, and housing provided by the state.</p>
                            </div>
                            <div className="bg-black/40 p-4 rounded border border-white/5">
                                <h4 className="text-amber-500 font-sans uppercase text-xs tracking-widest mb-2">Article IV</h4>
                                <p className="text-sm">The defense of the Republic is the sacred duty of every able-bodied citizen.</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
                 <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2 border-white/10 hover:border-amber-500/50 hover:bg-amber-950/20 group">
                    <Award className="w-8 h-8 text-gray-500 group-hover:text-amber-500 transition-colors" />
                    <span className="font-mono uppercase tracking-widest text-xs">National Heroes</span>
                 </Button>
                 <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2 border-white/10 hover:border-amber-500/50 hover:bg-amber-950/20 group">
                    <Flag className="w-8 h-8 text-gray-500 group-hover:text-amber-500 transition-colors" />
                    <span className="font-mono uppercase tracking-widest text-xs">Territorial Claims</span>
                 </Button>
            </div>
        </div>

        {/* Sidebar - History Timeline */}
        <div className="space-y-6">
            <Card className="bg-black/40 border-white/10 h-full">
                <CardHeader className="border-b border-white/5 pb-4">
                    <CardTitle className="text-white flex items-center gap-2 font-mono uppercase tracking-widest text-sm">
                        <History className="h-4 w-4 text-gray-400" />
                        Historical Timeline
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="relative border-l border-white/10 ml-3 space-y-8 py-2">
                        {historyEvents.map((event, i) => (
                            <div key={i} className="relative pl-8">
                                <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-black border-2 border-amber-500" />
                                <div className="space-y-1">
                                    <span className="text-xs font-mono text-amber-500 font-bold">{event.year}</span>
                                    <h4 className="text-sm font-bold text-white uppercase tracking-wide">{event.title}</h4>
                                    <p className="text-xs text-gray-400 leading-relaxed">
                                        {event.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                        <div className="relative pl-8 opacity-50">
                            <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-black border-2 border-gray-700" />
                            <div className="space-y-1">
                                <span className="text-xs font-mono text-gray-500 font-bold">2075 (Current)</span>
                                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wide">The New Era</h4>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    History is being written today.
                                </p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </Layout>
  );
}

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GameProvider } from "@/context/game-context";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Legislation from "@/pages/legislation";
import Economy from "@/pages/economy";
import Energy from "@/pages/energy";
import Military from "@/pages/military";
import Diplomacy from "@/pages/diplomacy";
import Research from "@/pages/research";
import Constitution from "@/pages/constitution";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/military" component={Military} />
      <Route path="/legislation" component={Legislation} />
      <Route path="/economy" component={Economy} />
      <Route path="/energy" component={Energy} />
      <Route path="/diplomacy" component={Diplomacy} />
      <Route path="/research" component={Research} />
      <Route path="/constitution" component={Constitution} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <GameProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </GameProvider>
    </QueryClientProvider>
  );
}

export default App;

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import PitchLanding from "@/pages/PitchLanding";
import VaultHub from "@/pages/VaultHub";
import Apply from "@/pages/Apply";
import { AccessProvider } from "@/context/AccessContext";
import VaultJourneyPage from "@/pages/vault/VaultJourneyPage";
import TournamentExpansion from "@/pages/vault/TournamentExpansion";

function Router() {
  return (
    <Switch>
      <Route path="/" component={PitchLanding} />
      <Route path="/apply" component={Apply} />
      <Route path="/vault" component={VaultHub} />
      <Route path="/vault/tournament-expansion" component={TournamentExpansion} />
      <Route path="/vault/:journeyId" component={VaultJourneyPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AccessProvider>
        <Router />
        <Toaster />
      </AccessProvider>
    </QueryClientProvider>
  );
}

export default App;

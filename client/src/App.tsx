import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TopNav } from "@/components/TopNav";
import { AccessProvider, ProtectedRoute } from "@/context/AccessContext";
import NotFound from "@/pages/not-found";
import PitchLanding from "@/pages/PitchLanding";
import Terms from "@/pages/Terms";
import Apply from "@/pages/Apply";
import FAQ from "@/pages/FAQ";
import AccessGrant from "@/pages/AccessGrant";
import InternalHub from "@/pages/InternalHub";
import InternalEngine from "@/pages/InternalEngine";
import InternalOnboarding from "@/pages/InternalOnboarding";
import InternalSponsorship from "@/pages/InternalSponsorship";
import InternalROI from "@/pages/InternalROI";
import InternalTerms from "@/pages/InternalTerms";
import Vault from "@/pages/Vault";
import VaultAccess from "@/pages/VaultAccess";

function Router() {
  return (
    <Switch>
      <Route path="/" component={PitchLanding} />
      <Route path="/terms" component={Terms} />
      <Route path="/faq" component={FAQ} />
      <Route path="/apply" component={Apply} />
      <Route path="/access/:token" component={AccessGrant} />
      <Route path="/vault-access" component={VaultAccess} />
      <Route path="/vault" component={Vault} />
      
      <Route path="/internal">
        <ProtectedRoute><InternalHub /></ProtectedRoute>
      </Route>
      <Route path="/internal/engine">
        <ProtectedRoute><InternalEngine /></ProtectedRoute>
      </Route>
      <Route path="/internal/onboarding">
        <ProtectedRoute><InternalOnboarding /></ProtectedRoute>
      </Route>
      <Route path="/internal/sponsorship">
        <ProtectedRoute><InternalSponsorship /></ProtectedRoute>
      </Route>
      <Route path="/internal/roi">
        <ProtectedRoute><InternalROI /></ProtectedRoute>
      </Route>
      <Route path="/internal/terms">
        <ProtectedRoute><InternalTerms /></ProtectedRoute>
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AccessProvider>
          <TopNav />
          <Router />
          <Toaster />
        </AccessProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

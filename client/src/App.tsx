import { Switch, Route, useLocation } from "wouter";
import { useEffect, useState } from "react";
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
import VaultAccess from "@/pages/VaultAccess";
import { 
  VaultHome, 
  VaultEcosystem, 
  VaultOperations, 
  VaultEconomics, 
  VaultContent, 
  VaultSocial, 
  VaultTournament, 
  VaultCommunity, 
  VaultDealTerms,
  VaultJourney,
  VaultConversion,
  VaultRewards,
  VaultIdentity,
  VaultTech,
  VaultActivation,
  VaultFeatures,
  VaultComponents,
  VaultFAQ
} from "@/pages/vault";

function VaultGuard({ children }: { children: React.ReactNode }) {
  const [, navigate] = useLocation();
  
  const hasAccess = typeof window !== 'undefined' && localStorage.getItem('vaultAccess') === 'true';
  
  useEffect(() => {
    if (!hasAccess) {
      navigate('/vault-access');
    }
  }, [hasAccess, navigate]);

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white/60">Redirecting...</div>
      </div>
    );
  }

  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={PitchLanding} />
      <Route path="/terms" component={Terms} />
      <Route path="/faq" component={FAQ} />
      <Route path="/apply" component={Apply} />
      <Route path="/access/:token" component={AccessGrant} />
      <Route path="/vault-access" component={VaultAccess} />
      
      <Route path="/vault">
        <VaultGuard><VaultHome /></VaultGuard>
      </Route>
      <Route path="/vault/ecosystem">
        <VaultGuard><VaultEcosystem /></VaultGuard>
      </Route>
      <Route path="/vault/operations">
        <VaultGuard><VaultOperations /></VaultGuard>
      </Route>
      <Route path="/vault/economics">
        <VaultGuard><VaultEconomics /></VaultGuard>
      </Route>
      <Route path="/vault/content">
        <VaultGuard><VaultContent /></VaultGuard>
      </Route>
      <Route path="/vault/social">
        <VaultGuard><VaultSocial /></VaultGuard>
      </Route>
      <Route path="/vault/tournament">
        <VaultGuard><VaultTournament /></VaultGuard>
      </Route>
      <Route path="/vault/community">
        <VaultGuard><VaultCommunity /></VaultGuard>
      </Route>
      <Route path="/vault/deal-terms">
        <VaultGuard><VaultDealTerms /></VaultGuard>
      </Route>
      <Route path="/vault/journey">
        <VaultGuard><VaultJourney /></VaultGuard>
      </Route>
      <Route path="/vault/conversion">
        <VaultGuard><VaultConversion /></VaultGuard>
      </Route>
      <Route path="/vault/rewards">
        <VaultGuard><VaultRewards /></VaultGuard>
      </Route>
      <Route path="/vault/identity">
        <VaultGuard><VaultIdentity /></VaultGuard>
      </Route>
      <Route path="/vault/tech">
        <VaultGuard><VaultTech /></VaultGuard>
      </Route>
      <Route path="/vault/activation">
        <VaultGuard><VaultActivation /></VaultGuard>
      </Route>
      <Route path="/vault/features">
        <VaultGuard><VaultFeatures /></VaultGuard>
      </Route>
      <Route path="/vault/components">
        <VaultGuard><VaultComponents /></VaultGuard>
      </Route>
      <Route path="/vault/faq">
        <VaultGuard><VaultFAQ /></VaultGuard>
      </Route>
      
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

import { Switch, Route, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TopNav } from "@/components/TopNav";
import ScrollToTop from "@/components/ScrollToTop";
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
  VaultHome, // Force HMR
  VaultLayout,
  VaultOperations,
  VaultEconomics,
  VaultContent,
  VaultSocial,
  VaultTournament,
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
        <VaultGuard><VaultLayout currentSection="home"><VaultHome /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/journey">
        <VaultGuard><VaultLayout currentSection="journey" fullWidth={true}><VaultJourney /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/operations">
        <VaultGuard><VaultLayout currentSection="operations"><VaultOperations /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/content">
        <VaultGuard><VaultLayout currentSection="content"><VaultContent /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/social">
        <VaultGuard><VaultLayout currentSection="social"><VaultSocial /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/conversion">
        <VaultGuard><VaultLayout currentSection="conversion"><VaultConversion /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/tournament">
        <VaultGuard><VaultLayout currentSection="tournament"><VaultTournament /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/rewards">
        <VaultGuard><VaultLayout currentSection="rewards"><VaultRewards /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/identity">
        <VaultGuard><VaultLayout currentSection="identity"><VaultIdentity /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/economics">
        <VaultGuard><VaultLayout currentSection="economics"><VaultEconomics /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/tech">
        <VaultGuard><VaultLayout currentSection="tech"><VaultTech /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/activation">
        <VaultGuard><VaultLayout currentSection="activation"><VaultActivation /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/features">
        <VaultGuard><VaultLayout currentSection="features"><VaultFeatures /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/components">
        <VaultGuard><VaultLayout currentSection="components"><VaultComponents /></VaultLayout></VaultGuard>
      </Route>
      <Route path="/vault/faq">
        <VaultGuard><VaultLayout currentSection="faq"><VaultFAQ /></VaultLayout></VaultGuard>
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
          <ScrollToTop />
          <Router />
          <Toaster />
        </AccessProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

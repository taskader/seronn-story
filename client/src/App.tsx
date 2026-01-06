import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TopNav } from "@/components/TopNav";
import NotFound from "@/pages/not-found";
import Overview from "@/pages/Overview";
import Engine from "@/pages/Engine";
import Funnel from "@/pages/Funnel";
import League from "@/pages/League";
import ROI from "@/pages/ROI";
import Terms from "@/pages/Terms";
import Apply from "@/pages/Apply";
import Internal from "@/pages/Internal";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Overview} />
      <Route path="/engine" component={Engine} />
      <Route path="/funnel" component={Funnel} />
      <Route path="/league" component={League} />
      <Route path="/roi" component={ROI} />
      <Route path="/terms" component={Terms} />
      <Route path="/apply" component={Apply} />
      <Route path="/internal" component={Internal} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <TopNav />
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

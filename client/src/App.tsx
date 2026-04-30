import { Router, Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { RetroCursor } from "@/components/RetroCursor";
import Home from "@/pages/home";
import AutonomousRetailSaudiArabia from "@/pages/autonomous-retail-saudi-arabia";
import NotFound from "@/pages/not-found";

function AppRouter() {
  return (
    <Router base="/byond">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/autonomous-retail-saudi-arabia" component={AutonomousRetailSaudiArabia} />
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <RetroCursor />
          <Toaster />
          <AppRouter />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;

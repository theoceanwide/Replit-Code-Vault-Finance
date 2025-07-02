import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import HowItWorks from "@/pages/HowItWorks";
import ForBorrowers from "@/pages/ForBorrowers";
import ForLenders from "@/pages/ForLenders";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import BorrowerApplication from "@/pages/BorrowerApplication";
import LenderOnboarding from "@/pages/LenderOnboarding";
import Dashboard from "@/pages/Dashboard";
import Files from "@/pages/Files";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/how-it-works" component={HowItWorks} />
          <Route path="/for-borrowers" component={ForBorrowers} />
          <Route path="/for-lenders" component={ForLenders} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/how-it-works" component={HowItWorks} />
          <Route path="/for-borrowers" component={ForBorrowers} />
          <Route path="/for-lenders" component={ForLenders} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/apply" component={BorrowerApplication} />
          <Route path="/lender-onboarding" component={LenderOnboarding} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/files" component={Files} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

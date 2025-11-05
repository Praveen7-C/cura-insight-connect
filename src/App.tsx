import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ChatBot } from "@/components/ChatBot";
import Landing from "./pages/Landing";
import PatientAuth from "./pages/auth/PatientAuth";
import ResearcherAuth from "./pages/auth/ResearcherAuth";
import PatientOnboard from "./pages/onboard/PatientOnboard";
import ResearcherOnboard from "./pages/onboard/ResearcherOnboard";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth/patient" element={<PatientAuth />} />
          <Route path="/auth/researcher" element={<ResearcherAuth />} />
          <Route path="/onboard/patient" element={<PatientOnboard />} />
          <Route path="/onboard/researcher" element={<ResearcherOnboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ChatBot />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

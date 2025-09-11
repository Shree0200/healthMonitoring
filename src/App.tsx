import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import HealthReporting from "./pages/HealthReporting";
import WaterQuality from "./pages/WaterQuality";
import Alerts from "./pages/Alerts";
import Dashboard from "./pages/Dashboard";
import RiskMap from "./pages/RiskMap";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import AdminLogin from "./pages/AdminLogin";
import Community from "./pages/Community";
import Emergency from "./pages/Emergency";
import { LanguageProvider } from "./i18n.tsx";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SOSButton from "@/components/SOSButton";
import Chatbot from "@/components/Chatbot";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <LanguageSwitcher />
          <SOSButton />
          <Chatbot />
          <Routes>
            <Route path="/" element={<Index />} />
            {/* ASHA Worker / Villager Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/community" element={<Community />} />
            <Route path="/health-reporting" element={<HealthReporting />} />
            <Route path="/water-quality" element={<WaterQuality />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/emergency" element={<Emergency />} />
            {/* Health Officials Routes */}
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/risk-map" element={<RiskMap />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

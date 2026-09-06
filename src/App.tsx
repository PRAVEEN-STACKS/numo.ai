import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Index from "./features/landing/pages/Index";
import Dashboard from "./features/dashboard/pages/Dashboard";
import ClientLogin from "./pages/ClientLogin";
import SkillAssessment from "./features/profile/pages/SkillAssessment";
import Profile from "./features/profile/pages/Profile";
import JobBoard from "./features/jobs/pages/JobBoard";
import PostJob from "./features/jobs/pages/PostJob";
import AuthPage from "./features/auth/pages/AuthPage";
import SplashScreen from "./components/layout/SplashScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  // Experience: Show splash on first visit in the session
  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem("numo_splash_seen");
    if (hasSeenSplash) {
      setShowSplash(false);
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    sessionStorage.setItem("numo_splash_seen", "true");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/client-login" element={<ClientLogin />} />
            <Route path="/skill-assessment" element={<SkillAssessment />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/jobs" element={<JobBoard />} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

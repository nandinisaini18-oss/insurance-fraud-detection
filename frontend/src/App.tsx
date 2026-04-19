import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import DashboardFooter from "@/components/DashboardFooter";
import Index from "./pages/Index";
import PredictPage from "./pages/PredictPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import RegionRisk from "./pages/RegionRisk";
import { AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/protectedRoutes";
import PublicRoute from "./components/publicRoute";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>

        {/* 🌐 PUBLIC ROUTES */}
         <Route
          path="/login"
          element={
            <PublicRoute>
              <PageWrapper><Login /></PageWrapper>
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <PageWrapper><Register /></PageWrapper>
            </PublicRoute>
          }
        /> 

        {/* 🔒 PROTECTED ROUTES */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <PageWrapper><Index /></PageWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/predict"
          element={
            <ProtectedRoute>
              <PageWrapper><PredictPage /></PageWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/region-risk"
          element={
            <ProtectedRoute>
              <PageWrapper><RegionRisk /></PageWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <PageWrapper><AnalyticsPage /></PageWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <PageWrapper><AboutPage /></PageWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <PageWrapper><Settings /></PageWrapper>
            </ProtectedRoute>
          }
        />

        {/* ❌ 404 */}
        <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />

      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen bg-background flex flex-col selection:bg-primary/20">

            {/* ✅ Show ONLY if logged in */}
            {isLoggedIn && (
              <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            )}

            <main className="flex-1 w-full relative">
              <AnimatedRoutes />
            </main>

            {/* ✅ Footer only when logged in */}
            {isLoggedIn && <DashboardFooter />}

          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

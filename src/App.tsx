import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
const Lab = lazy(() => import("./pages/Lab"));
const AnthemDashboard = lazy(() => import("./pages/AnthemDashboard"));
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <MotionConfig reducedMotion="user">
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<div role="status" className="min-h-screen flex items-center justify-center bg-background text-muted-foreground">Loading page…</div>}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/anthem" element={<AnthemDashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </MotionConfig>
);

export default App;

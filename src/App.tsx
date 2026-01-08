import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useParams, useNavigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Profile } from "./pages/Profile";
import { ActivePlayers } from "./pages/ActivePlayers";
import { GymView } from "./pages/GymView";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Wrapper component for GymView to handle route params
function GymRoute() {
  const navigate = useNavigate();
  const { gym: gymParam } = useParams<{ gym: string }>();
  const gym = (gymParam?.toUpperCase() === 'PAC' || gymParam?.toUpperCase() === 'CIF') 
    ? gymParam.toUpperCase() as 'PAC' | 'CIF'
    : 'PAC';
  
  return (
    <GymView 
      gym={gym} 
      onBack={() => navigate('/')} 
    />
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Index />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/active-players"
              element={
                <ProtectedRoute>
                  <ActivePlayers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/gym/:gym"
              element={
                <ProtectedRoute>
                  <GymRoute />
                </ProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

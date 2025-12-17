import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Auth Pages
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import VerifyOtp from "./pages/Auth/VerifyOtp";
import ForgotPassword from "./pages/Auth/ForgotPassword";

// Onboarding Pages
import CreateHotel from "./pages/Onboarding/CreateHotel";
import OnboardingSuccess from "./pages/Onboarding/Success";

// Dashboard Pages
import DashboardHome from "./pages/Dashboard/Home";
import Rooms from "./pages/Dashboard/Rooms";
import Bookings from "./pages/Dashboard/Bookings";
import BookingEngine from "./pages/Dashboard/BookingEngine";
import Guests from "./pages/Dashboard/Guests";
import Staff from "./pages/Dashboard/Staff";
import Reports from "./pages/Dashboard/Reports";
import Settings from "./pages/Dashboard/Settings";

// Staff Panel Pages
import StaffPanel from "./pages/StaffPanel/Home";

// Super Admin Pages
import SuperAdmin from "./pages/SuperAdmin/Home";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Onboarding Routes */}
          <Route path="/onboarding/create-hotel" element={<CreateHotel />} />
          <Route path="/onboarding/success" element={<OnboardingSuccess />} />
          
          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardHome />} />
          <Route path="/dashboard/rooms" element={<Rooms />} />
          <Route path="/dashboard/bookings" element={<Bookings />} />
          <Route path="/dashboard/booking-engine" element={<BookingEngine />} />
          <Route path="/dashboard/guests" element={<Guests />} />
          <Route path="/dashboard/staff" element={<Staff />} />
          <Route path="/dashboard/reports" element={<Reports />} />
          <Route path="/dashboard/settings" element={<Settings />} />
          
          {/* Staff Panel Routes */}
          <Route path="/staff" element={<StaffPanel />} />
          
          {/* Super Admin Routes */}
          <Route path="/admin" element={<SuperAdmin />} />
          
          {/* Catch All */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);

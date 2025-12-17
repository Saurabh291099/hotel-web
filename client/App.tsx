import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Hotel Pages
import HotelHome from "./pages/hotel/Home";
import HotelRooms from "./pages/hotel/Rooms";
import RoomDetail from "./pages/hotel/RoomDetail";
import HotelOffers from "./pages/hotel/Offers";
import HotelAmenities from "./pages/hotel/Amenities";
import HotelDining from "./pages/hotel/Dining";
import HotelEvents from "./pages/hotel/Events";
import HotelLocalGuide from "./pages/hotel/LocalGuide";
import HotelAbout from "./pages/hotel/About";
import HotelContact from "./pages/hotel/Contact";
import BookingConfirmation from "./pages/hotel/BookingConfirmation";

// Legacy Pages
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
          {/* Hotel Routes - Primary */}
          <Route path="/" element={<HotelHome />} />
          <Route path="/rooms" element={<HotelRooms />} />
          <Route path="/rooms/:id" element={<RoomDetail />} />
          <Route path="/offers" element={<HotelOffers />} />
          <Route path="/amenities" element={<HotelAmenities />} />
          <Route path="/dining" element={<HotelDining />} />
          <Route path="/events" element={<HotelEvents />} />
          <Route path="/local-guide" element={<HotelLocalGuide />} />
          <Route path="/about" element={<HotelAbout />} />
          <Route path="/contact" element={<HotelContact />} />
          <Route path="/booking-confirmation" element={<BookingConfirmation />} />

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

          {/* Legacy Routes */}
          <Route path="/legacy-home" element={<Index />} />

          {/* Catch All */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

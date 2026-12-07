import { Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute, AdminRoute, SuperAdminRoute } from "./utils/ProtectedRoute";
 
// Layout
import Navbar  from "./components/layout/Navbar";
import Footer  from "./components/layout/Footer";
 
// Public pages
import Home     from "./pages/Home";
import Gallery  from "./pages/Gallery";
import Booking  from "./pages/Booking";
import About    from "./pages/About";
import Contact  from "./pages/Contact";
import Login    from "./pages/Login";
import Register from "./pages/Register";
import OTPLogin from "./pages/OTPLogin";
import Chatbot from "./components/chatbot/Chatbot";
 
// User
import UserDashboard from "./pages/UserDashboard";
 
// Admin
import AdminLayout       from "./pages/admin/AdminLayout";
import AdminHome         from "./pages/admin/AdminHome";
import ManageBookings    from "./pages/admin/ManageBookings";
import WalkInBooking from "./pages/admin/WalkInBooking";
import ManageGallery     from "./pages/admin/ManageGallery";
import ManageContent     from "./pages/admin/ManageContent";
import ManagePackages    from "./pages/admin/ManagePackages";
import ManageAnnouncements from "./pages/admin/ManageAnnouncements";
import ManageUsers       from "./pages/admin/ManageUsers";
import BookingDetails from "./pages/admin/BookingDetails";
import AnnouncementBanner from "./pages/AnnouncementBanner";
import ManageTestimonials from "./pages/admin/ManageTestimonials";
import WhatsAppButton from "./pages/WhatsAppButton";
import TrackBooking from "./pages/TrackBooking";
import PaymentPage from "./pages/PaymentPage";
 
 
 
const PublicLayout = ({ children }) => (
  <>
    {/* Header stays in normal document flow */}
    <header className="relative z-50 w-full">
      <Navbar />
      <AnnouncementBanner />
    </header>
 
    {/* Page content starts after the complete header */}
    <main className="relative z-0">
      {children}
    </main>
 
    <Footer />
  </>
);
 
 
export default function App() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");
  return (
    <AuthProvider>
      <Routes>
        {/* Public */}
        <Route path="/"         element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/gallery"  element={<PublicLayout><Gallery /></PublicLayout>} />
        <Route path="/booking"  element={<PublicLayout><Booking /></PublicLayout>} />
        <Route path="/about"    element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/contact"  element={<PublicLayout><Contact /></PublicLayout>} />
        <Route path="/track-booking" element={<PublicLayout><TrackBooking /></PublicLayout>} /> 
        <Route path="/pay/:bookingId" element={<PaymentPage />} />
        <Route path="/otp-login" element={<OTPLogin />} />
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
 
        {/* User protected */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<PublicLayout><UserDashboard /></PublicLayout>} />
        </Route>
 
        {/* Admin protected */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index                  element={<AdminHome />} />
            <Route path="bookings"        element={<ManageBookings />} />
            <Route path="bookings/:bookingId" element={<BookingDetails />} />
              {/* Walk-in Booking */}
            <Route path="walk-in-booking"     element={<WalkInBooking />} />
 
            {/* Super Admin only — home page, gallery, packages, users */}
            <Route element={<SuperAdminRoute />}>
              <Route path="gallery"       element={<ManageGallery />} />
              <Route path="packages"      element={<ManagePackages />} />
              <Route path="users"         element={<ManageUsers />} />
              <Route path="content"       element={<ManageContent />} />
              <Route path="testimonials"  element={<ManageTestimonials />} />
              <Route path="announcements" element={<ManageAnnouncements />} />
            </Route>
          </Route>
        </Route>
            </Routes>
 
      {!isAdminPage && (
        <>
          <WhatsAppButton />
          <Chatbot />
        </>
      )}
 
    </AuthProvider>
    
  );
}
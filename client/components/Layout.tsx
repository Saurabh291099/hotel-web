import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookingWidget } from "@/components/hotel/BookingWidget";
import { Menu, X } from "lucide-react";
import { useState } from "react";

interface LayoutProps {
  children: ReactNode;
  showNav?: boolean;
  showBookingBar?: boolean;
}

const hotelLinks = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Amenities", href: "/amenities" },
  { label: "Dining", href: "/dining" },
  { label: "Events", href: "/events" },
  { label: "Local Guide", href: "/local-guide" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export function Layout({ children, showNav = true, showBookingBar = false }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");
  const isStaff = location.pathname.startsWith("/staff");
  const isAdmin = location.pathname.startsWith("/admin");

  // Hide layout for admin sections
  if (isDashboard || isStaff || isAdmin) {
    return <>{children}</>;
  }

  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col">
      {showNav && (
        <>
          {/* Main Navigation */}
          <nav className="bg-white border-b border-border sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 flex-shrink-0">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">H</span>
                  </div>
                  <span className="font-bold text-lg text-slate-900 hidden sm:inline">Heritage</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-1">
                  {hotelLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        location.pathname === link.href
                          ? "bg-blue-50 text-blue-600"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="hidden md:flex items-center gap-4 flex-shrink-0">
                  <Link to="/offers">
                    <Button variant="outline" size="sm">
                      Offers
                    </Button>
                  </Link>
                  <a
                    href="tel:+15551234567"
                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                  className="lg:hidden p-2"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>

              {/* Mobile Navigation */}
              {mobileMenuOpen && (
                <div className="lg:hidden pb-4 space-y-2 border-t border-slate-200 pt-4">
                  {hotelLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        location.pathname === link.href
                          ? "bg-blue-50 text-blue-600"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link to="/offers" className="block">
                    <Button variant="outline" size="sm" className="w-full">
                      Special Offers
                    </Button>
                  </Link>
                  <a href="tel:+15551234567" className="block">
                    <Button className="w-full">
                      Call: +1 (555) 123-4567
                    </Button>
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* Booking Bar (sticky below nav on some pages) */}
          {showBookingBar && (
            <BookingWidget variant="compact" />
          )}
        </>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      {showNav && !isDashboard && (
        <footer className="bg-slate-900 text-white mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">H</span>
                  </div>
                  <span className="font-bold text-lg">Heritage Hotel</span>
                </div>
                <p className="text-slate-400 text-sm">
                  Luxury boutique hotel in the heart of the historic city.
                </p>
              </div>

              {/* Explore */}
              <div>
                <h4 className="font-semibold mb-4 text-white">Explore</h4>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li>
                    <Link to="/rooms" className="hover:text-white transition">
                      Rooms & Suites
                    </Link>
                  </li>
                  <li>
                    <Link to="/amenities" className="hover:text-white transition">
                      Amenities
                    </Link>
                  </li>
                  <li>
                    <Link to="/dining" className="hover:text-white transition">
                      Dining
                    </Link>
                  </li>
                  <li>
                    <Link to="/events" className="hover:text-white transition">
                      Events
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="font-semibold mb-4 text-white">Company</h4>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li>
                    <Link to="/about" className="hover:text-white transition">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/local-guide" className="hover:text-white transition">
                      Local Guide
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-white transition">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-semibold mb-4 text-white">Contact</h4>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li>
                    <a href="tel:+15551234567" className="hover:text-white transition">
                      +1 (555) 123-4567
                    </a>
                  </li>
                  <li>
                    <a href="mailto:reservations@heritagehotel.com" className="hover:text-white transition">
                      reservations@heritagehotel.com
                    </a>
                  </li>
                  <li>123 Historic Riverfront Lane</li>
                </ul>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="border-t border-slate-700 pt-8">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-slate-400 text-sm">
                  © 2024 Heritage Boutique Hotel. All rights reserved.
                </p>
                <div className="flex gap-6 text-slate-400 text-sm">
                  <a href="#" className="hover:text-white transition">
                    Twitter
                  </a>
                  <a href="#" className="hover:text-white transition">
                    Instagram
                  </a>
                  <a href="#" className="hover:text-white transition">
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

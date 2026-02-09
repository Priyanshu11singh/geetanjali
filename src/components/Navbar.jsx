import logo from "../assets/logo.png.jpeg";
import { Link, useLocation } from "react-router-dom";

export default function Nav() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-yellow-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        {/* Logo + Hotel Name */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Hotel Geetanjali"
            className="h-12 w-12 rounded-full object-cover"
          />
          <div>
            <h1 className="text-lg font-semibold tracking-wide text-gray-800">
              Hotel Geetanjali
            </h1>
            <p className="text-xs text-gray-500">
              Comfort Stay • Budget Friendly
            </p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">

          {/* Rooms (works only on home) */}
          {isHome ? (
            <a href="#rooms" className="hover:text-yellow-600 transition">
              Rooms
            </a>
          ) : (
            <Link to="/#rooms" className="hover:text-yellow-600 transition">
              Rooms
            </Link>
          )}

          {/* Gallery */}
          {isHome ? (
            <a href="#gallery" className="hover:text-yellow-600 transition">
              Gallery
            </a>
          ) : (
            <Link to="/#gallery" className="hover:text-yellow-600 transition">
              Gallery
            </Link>
          )}

          {/* Restaurant / Menu (GLOBAL) */}
          <Link
            to="/menu"
            className="hover:text-yellow-600 transition font-semibold"
          >
            Restaurant
          </Link>

          {/* Contact */}
          <Link
          to="/contact" className="hover:text-yellow-600 transition">
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/917073735257"
            className="hidden sm:inline-block bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-yellow-600 transition shadow"
          >
            Book Now
          </a>
        </div>

      </div>
    </header>
  );
}

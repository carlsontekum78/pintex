import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-green-800 text-white text-center text-sm py-2 px-4">
        🌍 We ship to 12+ countries across Africa and Europe &nbsp;|&nbsp; Certificate of Analysis included with every order &nbsp;|&nbsp;
        <a href="tel:+254 784963299" className="underline font-semibold">+254 784963299</a>
      </div>

      {/* Main navbar */}
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-white shadow-lg" : "bg-white border-b border-gray-200"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="w-10 h-10 bg-green-700 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div className="leading-tight">
                <div className="font-bold text-green-900 text-lg tracking-tight">PINTEX</div>
                <div className="text-xs text-gray-500 tracking-widest uppercase">Industrial Supply</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2 rounded text-sm font-medium transition-colors duration-150 ${
                      active
                        ? "text-green-700 bg-green-50"
                        : "text-gray-700 hover:text-green-700 hover:bg-green-50"
                    }`}
                  >
                    {link.label}
                    {active && <span className="block h-0.5 bg-green-600 mt-0.5 rounded-full" />}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel: +254 784963299" className="text-sm text-gray-600 hover:text-green-700 font-medium">
                📞  +254 784963299
              </a>
              <Link
                to="/contact"
                className="bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors duration-200"
              >
                Get a Quote
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded text-gray-700 hover:text-green-700"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              <div className={`w-6 h-0.5 bg-current mb-1.5 transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <div className={`w-6 h-0.5 bg-current mb-1.5 transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
              <div className={`w-6 h-0.5 bg-current transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96" : "max-h-0"}`}>
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-3 rounded text-sm font-medium ${active ? "bg-green-50 text-green-700" : "text-gray-700 hover:bg-gray-50"}`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="mt-2 bg-green-700 text-white text-sm font-semibold px-5 py-3 rounded text-center"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

import { Link } from "react-router-dom";
import { navLinks } from "../data";

export default function Footer() {
  return (
    <footer className="bg-green-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <div>
                <div className="font-bold text-white text-lg tracking-tight">PINTEX</div>
                <div className="text-xs text-gray-400 tracking-widest uppercase">Industrial Supply</div>
              </div>
            </Link>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed mb-4">
              Chemical and laboratory supply for industry — sourced, tested, and documented from our Nairobi facility in Kenya since 2008.
            </p>
            <div className="text-sm text-gray-400 space-y-1">
              <p>📍 ACK Garden House, Wing C, 4th Floor, 1st Ngong Avenue P.O Box 20131-00100, Nairobi Kenya</p>
              <p>📞 +254 784963299</p>
              <p>✉️ info@ssdsolutionchem.com</p>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-sm text-gray-400 hover:text-green-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Opening Hours</h4>
            <ul className="text-sm text-gray-400 space-y-2">
              <li className="flex justify-between"><span>Mon – Fri</span><span>08:00 – 18:00</span></li>
              <li className="flex justify-between"><span>Saturday</span><span>08:00 – 13:00</span></li>
              <li className="flex justify-between"><span>Sunday</span><span>Closed</span></li>
            </ul>
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Certifications</h4>
              <div className="flex flex-wrap gap-2">
                {["ISO 9001:2015", "GHS Labeling", "SGS Tested"].map((c) => (
                  <span key={c} className="text-xs border border-green-700 text-green-400 px-2 py-1 rounded">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-green-900 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Pintex Industrial Supply. All rights reserved.</p>
          <p>Certificates of analysis available for every batch on request.</p>
        </div>
      </div>
    </footer>
  );
}

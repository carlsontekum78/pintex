import { Link } from "react-router-dom";
import { products, testimonials, stats, services } from "../data";

const hazardColors = {
  Flammable: "bg-orange-100 text-orange-700 border-orange-300",
  Corrosive: "bg-red-100 text-red-700 border-red-300",
  Irritant: "bg-yellow-100 text-yellow-700 border-yellow-300",
  "Low Hazard": "bg-green-100 text-green-700 border-green-300",
};

export default function Home() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=1400&q=60')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="inline-block bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider mb-6">
                Trusted since 2008
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Laboratory Chemicals.<br />
                <span className="text-green-300">Documented.</span><br />
                Delivered.
              </h1>
              <p className="text-green-100 text-lg max-w-lg mb-8 leading-relaxed">
                Pintex sources, blends, and ships solvents, degreasers, and lab reagents to manufacturers and laboratories across Europe and Africa. Every batch is tested and certified before it leaves Nairobi.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="bg-white text-green-900 hover:bg-green-50 font-semibold px-7 py-3.5 rounded transition-colors duration-200">
                  View Products
                </Link>
                <Link to="/contact" className="border-2 border-white text-white hover:bg-white hover:text-green-900 font-semibold px-7 py-3.5 rounded transition-colors duration-200">
                  Get a Quote
                </Link>
              </div>
            </div>

            {/* Hero card */}
            <div className="bg-white text-gray-800 rounded-xl shadow-2xl overflow-hidden max-w-sm mx-auto lg:mx-0">
              <div className="bg-green-800 text-white px-5 py-3 flex justify-between items-center text-xs font-mono uppercase tracking-wider">
                <span>Technical Data Sheet</span>
                <span className="text-green-300">Batch HD-2026-014</span>
              </div>
              <img src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=400&q=80" alt="HD-12" className="w-full h-44 object-cover" />
              <div className="p-5">
                <h3 className="font-bold text-green-900 text-lg mb-1">HD-12 Heavy-Duty Degreaser</h3>
                <p className="text-sm text-gray-600 mb-3">Cuts grease, oil, and carbon deposits from engine and machine parts. Safe on steel and aluminium.</p>
                <div className="flex gap-2 flex-wrap mb-4">
                  <span className="text-xs border px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 border-orange-300">Flammable</span>
                  <span className="text-xs border px-2 py-0.5 rounded-full bg-green-100 text-green-700 border-green-300">ISO 9001</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div><span className="text-gray-400 uppercase">Grade</span><br /><span className="font-semibold">Industrial</span></div>
                  <div><span className="text-gray-400 uppercase">Pack sizes</span><br /><span className="font-semibold">5L · 25L · 200L</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-green-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-bold text-green-400 mb-1">{s.value}</div>
                <div className="text-green-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT STRIP ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">About Pintex</span>
              <h2 className="text-3xl md:text-4xl font-bold text-green-900 mt-2 mb-5">
                Started in a shed. Built for industrial audits.
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                pintex began in 2008 as a small drum-repackaging operation in Nairobi Kenya. Today we supply solvents, degreasers, surface treatments, and laboratory reagents to manufacturers, workshops, and labs across Kenya and beyond.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Every formulation leaving our facility is tested against its certificate of analysis, and every shipment travels with the documentation your safety officer or auditor will ask for — no exceptions.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["ISO 9001:2015 Certified", "GHS Labeling Compliant", "SGS Batch Testing"].map((badge) => (
                  <span key={badge} className="bg-green-50 border border-green-200 text-green-800 text-sm px-3 py-1.5 rounded-full font-medium">
                    ✓ {badge}
                  </span>
                ))}
              </div>
              <Link to="/about" className="bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded transition-colors inline-block">
                Learn More About Us
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400&q=80" alt="Lab" className="rounded-lg object-cover h-52 w-full" />
              <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80" alt="Warehouse" className="rounded-lg object-cover h-52 w-full mt-8" />
              <img src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&q=80" alt="Chemicals" className="rounded-lg object-cover h-52 w-full" />
              <img src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=400&q=80" alt="Products" className="rounded-lg object-cover h-52 w-full mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Our Catalog</span>
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mt-2 mb-3">Featured Products</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Stocked formulations for industrial, laboratory, and food-grade use — all shipped with full documentation.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {products.slice(0, 6).map((p) => (
              <div key={p.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
                <div className="relative">
                  <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
                  <span className="absolute top-3 left-3 bg-green-700 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {p.category}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-xs font-mono text-gray-400 mb-1">Batch: {p.batch}</div>
                  <h3 className="font-bold text-green-900 text-lg mb-2">{p.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-1">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.hazards.map((h) => (
                      <span key={h} className={`text-xs border px-2 py-0.5 rounded-full ${hazardColors[h] || "bg-gray-100 text-gray-600"}`}>{h}</span>
                    ))}
                    <span className="text-xs border px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border-blue-200">{p.grade}</span>
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <span className="flex-wrap text-xs text-gray-500">{p.packSizes.join(" · ")}</span>
                  </div>
                  <Link to={`/products`} className="mt-4 text-green-700 hover:text-green-900 text-sm font-semibold flex items-center gap-1">
                    View details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/products" className="border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white font-semibold px-8 py-3 rounded transition-colors inline-block">
              View Full Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">What We Do</span>
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mt-2 mb-3">Our Services</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Beyond supply — we consult, formulate, and test so your operations stay compliant and efficient.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.id} className="border border-gray-200 rounded-xl p-6 hover:border-green-400 hover:shadow-md transition-all duration-200 group">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="font-bold text-green-900 mb-2 group-hover:text-green-700 transition-colors">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.description}</p>
                <Link to="/services" className="inline-block mt-4 text-sm text-green-600 font-semibold hover:underline">Learn more →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-green-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">Client Feedback</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3">What our clients say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-green-900 rounded-xl p-6 border border-green-800">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-green-100 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-green-400 text-xs">{t.role}</div>
                    <div className="text-green-500 text-xs">{t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-16 bg-green-700">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to place an order?</h2>
          <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
            Get pricing, lead time, and documentation from our team within one business day.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="bg-white text-green-800 hover:bg-green-50 font-semibold px-8 py-3.5 rounded transition-colors">
              Request a Quote
            </Link>
            <a href="https://wa.me/+254 784963299" target="_blank" rel="noopener noreferrer"
              className="border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold px-8 py-3.5 rounded transition-colors">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

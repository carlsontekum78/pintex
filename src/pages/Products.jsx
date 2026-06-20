import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { products } from "../data";

const hazardColors = {
  Flammable: "bg-orange-100 text-orange-700 border-orange-300",
  Corrosive: "bg-red-100 text-red-700 border-red-300",
  Irritant: "bg-yellow-100 text-yellow-700 border-yellow-300",
  "Low Hazard": "bg-green-100 text-green-700 border-green-300",
};

const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

export default function Products() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);
  const [recentIds, setRecentIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("solvex_recent") || "[]"); }
    catch { return []; }
  });

  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  function openProduct(p) {
    setSelected(p);
    const updated = [p.id, ...recentIds.filter((id) => id !== p.id)].slice(0, 4);
    setRecentIds(updated);
    localStorage.setItem("solvex_recent", JSON.stringify(updated));
  }

  const recent = recentIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <div>
      {/* Page header */}
      <div className="bg-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-green-400 text-sm font-semibold uppercase tracking-wider">Our Catalog</span>
          <h1 className="text-4xl font-bold mt-2 mb-3">Products</h1>
          <p className="text-green-200 max-w-xl">
            Industrial solvents, degreasers, lab reagents, and surface treatments — each batch tested and documented before dispatch.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Recently viewed */}
        {recent.length > 0 && (
          <div className="mb-10">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Recently Viewed</h2>
            <div className="flex flex-wrap gap-3">
              {recent.map((p) => (
                <button key={p.id} onClick={() => openProduct(p)}
                  className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 hover:border-green-400 transition-colors text-sm">
                  <img src={p.image} alt={p.name} className="w-8 h-8 rounded object-cover" />
                  <span className="text-gray-700 font-medium">{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                active === cat
                  ? "bg-green-700 text-white border-green-700"
                  : "bg-white text-gray-600 border-gray-300 hover:border-green-500 hover:text-green-700"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group"
              onClick={() => openProduct(p)}>
              <div className="relative overflow-hidden">
                <img src={p.image} alt={p.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 bg-green-700 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                  {p.category}
                </span>
                <span className="absolute top-3 right-3 bg-white text-green-700 text-xs font-mono px-2 py-0.5 rounded shadow">
                  {p.batch}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-green-900 text-lg mb-2">{p.name}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.hazards.map((h) => (
                    <span key={h} className={`text-xs border px-2 py-0.5 rounded-full ${hazardColors[h] || ""}`}>{h}</span>
                  ))}
                  <span className="text-xs border px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border-blue-200">{p.grade}</span>
                </div>
                <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-400 font-mono">{p.packSizes.join(" · ")}</span>
                  <span className="text-green-700 text-sm font-semibold group-hover:underline">View details →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img src={selected.image} alt={selected.name} className="w-full h-56 object-cover rounded-t-2xl" />
              <button onClick={() => setSelected(null)}
                className="absolute top-4 right-4 bg-white rounded-full w-9 h-9 flex items-center justify-center shadow-md text-gray-700 hover:text-red-600 font-bold text-xl leading-none">
                ×
              </button>
              <span className="absolute top-4 left-4 bg-green-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {selected.category}
              </span>
            </div>
            <div className="p-7">
              <div className="text-xs font-mono text-gray-400 mb-1">Batch: {selected.batch}</div>
              <h2 className="text-2xl font-bold text-green-900 mb-3">{selected.name}</h2>
              <p className="text-gray-600 mb-5 leading-relaxed">{selected.details}</p>
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Grade</div>
                  <div className="font-semibold text-green-900">{selected.grade}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Pack Sizes</div>
                  <div className="font-semibold text-green-900">{selected.packSizes.join(", ")}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {selected.hazards.map((h) => (
                  <span key={h} className={`text-sm border px-3 py-1 rounded-full ${hazardColors[h] || ""}`}>{h}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <Link to="/contact"
                  onClick={() => setSelected(null)}
                  className="flex-1 bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded text-center transition-colors">
                  Request Quote
                </Link>
                <button onClick={() => setSelected(null)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 hover:border-green-500 font-semibold py-3 rounded transition-colors">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="bg-green-50 border-t border-green-200 py-14">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-2xl font-bold text-green-900 mb-3">Can't find what you need?</h2>
          <p className="text-gray-600 mb-6">Send us a specification or a sample — our chemistry team will match it or build something new.</p>
          <Link to="/contact" className="bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-3 rounded transition-colors inline-block">
            Request Custom Formulation
          </Link>
        </div>
      </div>
    </div>
  );
}

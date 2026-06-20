import { Link } from "react-router-dom";
import { services } from "../data";

const process = [
  { step: "01", title: "Submit your specification", desc: "Tell us the product, grade, volume, and delivery site. Attach a sample or datasheet if you have one." },
  { step: "02", title: "Formulation & sourcing", desc: "We match your spec from stock or blend a custom formulation at our Nairobi facility." },
  { step: "03", title: "Quality testing", desc: "Every batch is tested against its certificate of analysis before packaging." },
  { step: "04", title: "Delivery & documentation", desc: "Drums and containers ship with COA, MSDS, and customs paperwork included." },
];

export default function Services() {
  return (
    <div>
      {/* Header */}
      <div className="bg-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-green-400 text-sm font-semibold uppercase tracking-wider">What We Offer</span>
          <h1 className="text-4xl font-bold mt-2 mb-3">Our Services</h1>
          <p className="text-green-200 max-w-xl">
            Beyond supply — we consult, formulate, and test so your operations stay compliant, efficient, and audit-ready.
          </p>
        </div>
      </div>

      {/* Services grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {services.map((s, i) => (
              <div key={s.id} className={`flex gap-7 items-start p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow ${i % 2 === 0 ? "bg-white" : "bg-green-50"}`}>
                <div className="text-5xl flex-shrink-0">{s.icon}</div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-green-900 mb-2">{s.title}</h2>
                  <p className="text-gray-600 mb-5 leading-relaxed">{s.description}</p>
                  <ul className="space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="w-5 h-5 bg-green-100 text-green-700 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service images */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <div key={s.id} className="relative rounded-xl overflow-hidden group">
                <img src={s.image} alt={s.title} className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent flex items-end p-4">
                  <span className="text-white font-semibold text-sm">{s.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">How It Works</span>
            <h2 className="text-3xl font-bold text-green-900 mt-2 mb-3">From specification to your loading bay.</h2>
            <p className="text-gray-500 max-w-xl mx-auto">A fixed sequence for every order — so lead times stay predictable.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <div key={p.step} className="relative">
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-green-100 z-0" style={{ width: "calc(100% - 2rem)" }} />
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-green-700 text-white rounded-full flex items-center justify-center text-xl font-bold mb-5 shadow-md">
                    {p.step}
                  </div>
                  <h3 className="font-bold text-green-900 mb-2">{p.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 bg-green-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">Industries Served</span>
            <h2 className="text-3xl font-bold mt-2">Who we supply</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 text-center">
            {["Manufacturing", "Automotive", "Food Processing", "Healthcare & Labs", "Construction", "Mining & Resources"].map((ind) => (
              <div key={ind} className="bg-green-900 rounded-xl p-5 border border-green-800 hover:border-green-500 transition-colors">
                <p className="text-green-100 text-sm font-medium">{ind}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-green-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Need a service you don't see listed?</h2>
          <p className="text-green-100 mb-8">We handle more than what's on this page. Contact us and describe what you need.</p>
          <Link to="/contact" className="bg-white text-green-800 hover:bg-green-50 font-semibold px-8 py-3.5 rounded transition-colors inline-block">
            Talk to Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import { teamMembers, stats } from "../data";

const timeline = [
  { year: "2008", event: "Founded in Bonabéri industrial zone, Douala, as a drum-repackaging operation." },
  { year: "2012", event: "Opened in-house blending and formulation lab. Launched first proprietary degreaser range." },
  { year: "2015", event: "Achieved ISO 9001:2015 certification. Began exporting to Gabon and Côte d'Ivoire." },
  { year: "2019", event: "Expanded facility to 2,400 m². Launched lab reagent line for hospitals and research institutions." },
  { year: "2023", event: "Reached 12 countries served. Launched digital COA delivery system for international clients." },
  { year: "2026", event: "Ongoing R&D into low-hazard industrial formulations for environmentally sensitive applications." },
];

export default function About() {
  return (
    <div>
      {/* Page header */}
      <div className="bg-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-green-400 text-sm font-semibold uppercase tracking-wider">Who We Are</span>
          <h1 className="text-4xl font-bold mt-2 mb-3">About Pintex</h1>
          <p className="text-green-200 max-w-xl">
            18 years supplying laboratory chemicals across Europe and Africa — with the paperwork to prove it.
          </p>
        </div>
      </div>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-3xl font-bold text-green-900 mb-5">Built on documentation, not just chemistry.</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                SSD Solution Chemicals is a laboratory specialized in the design of SSD chemical solutions in several varieties, given the high demand for SSD cleaning solution observed in recent years. With several sectors of activity including the design of SSD chemical solutions to overcome the problems of cleaning. Our laboratories provide you with quality SSD solutions for a satisfactory result. Tell us your problems and we will do our best to satisfy you.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <span><h1 className="text-4xl font-bold mt-2 mb-3">IN THE INTEREST OF SATISFYING YOU</h1></span>
                We have set ourselves the objectives of designing SSD solutions in large quantities and in several varieties this to meet the high demand observed in the world today.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Every formulation leaving our facility is tested against its certificate of analysis, and every shipment travels with the documentation your safety officer or auditor will ask for — no exceptions, no negotiations.
              </p>
            </div>
            <div className="relative">
              <img src="testing.jpg"
                alt="Solvex lab" className="rounded-xl shadow-xl w-full h-80 object-cover" />
              <div className="absolute -bottom-6 -left-6 bg-green-700 text-white rounded-xl p-5 shadow-xl">
                <div className="text-3xl font-bold">18+</div>
                <div className="text-green-200 text-sm">Years of operation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-green-950 text-white">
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

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Our History</span>
            <h2 className="text-3xl font-bold text-green-900 mt-2">18 years, one commitment.</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-green-200" />
            <div className="space-y-10">
              {timeline.map((item) => (
                <div key={item.year} className="relative flex gap-8 items-start pl-20">
                  <div className="absolute left-0 w-16 text-right">
                    <span className="font-mono font-bold text-green-700 text-sm">{item.year}</span>
                  </div>
                  <div className="absolute left-[26px] top-1 w-4 h-4 rounded-full bg-green-600 border-4 border-white shadow" />
                  <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 flex-1">
                    <p className="text-gray-700 text-sm leading-relaxed">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Our People</span>
            <h2 className="text-3xl font-bold text-green-900 mt-2 mb-3">The team behind every batch.</h2>
            <p className="text-gray-500 max-w-lg mx-auto">Chemists, engineers, and sales leads who take documentation as seriously as formulation.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {teamMembers.map((m) => (
              <div key={m.id} className="text-center group">
                <div className="relative inline-block mb-5">
                  <img src={m.image} alt={m.name}
                    className="w-36 h-36 rounded-full object-cover mx-auto border-4 border-green-100 group-hover:border-green-400 transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-green-900 text-lg">{m.name}</h3>
                <div className="text-green-600 font-semibold text-sm mb-2">{m.role}</div>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">What We Stand For</span>
            <h2 className="text-3xl font-bold text-green-900 mt-2">Our values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {[
              { icon: "📄", title: "Documentation first", desc: "COA, SDS, and customs paperwork ship with every order — automatically, not on request." },
              { icon: "🔬", title: "Tested every batch", desc: "No batch leaves our facility without passing QC against its technical data sheet." },
              { icon: "🌍", title: "Built for Africa", desc: "Our supply chain, pricing, and logistics are designed for Central and West African industrial realities." },
              { icon: "⚗️", title: "Formulation depth", desc: "We don't just repackage — we blend, develop, and scale custom formulations for client specifications." },
              { icon: "🤝", title: "Long-term partnerships", desc: "Our repeat client rate is over 90%. We invest in understanding your process, not just filling orders." },
              { icon: "♻️", title: "Responsible chemistry", desc: "We actively invest in low-hazard alternatives and proper waste handling guidance for every product we supply." },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-green-900 mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-green-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to work with us?</h2>
          <p className="text-green-100 mb-8">Get a quote, request a sample, or just ask a technical question. Our team responds within one business day.</p>
          <Link to="/contact" className="bg-white text-green-800 hover:bg-green-50 font-semibold px-8 py-3.5 rounded transition-colors inline-block">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}

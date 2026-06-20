import { useState, useEffect } from "react";
import { faqs } from "../data";

const STORAGE_KEY = "solvex_contact_form";

const defaultForm = {
  name: "", company: "", email: "", phone: "", product: "", quantity: "", location: "", notes: "",
};

export default function Contact() {
  const [form, setForm] = useState(() => {
    try { return { ...defaultForm, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") }; }
    catch { return defaultForm; }
  });
  const [submitted, setSubmitted] = useState(false);
  const [ref] = useState(() => "SXQ-" + Math.floor(1000 + Math.random() * 9000));
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    if (!submitted) localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form, submitted]);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-green-400 text-sm font-semibold uppercase tracking-wider">Reach Out</span>
          <h1 className="text-4xl font-bold mt-2 mb-3">Contact Us</h1>
          <p className="text-green-200 max-w-xl">
            Request a quote, ask a technical question, or arrange a site visit. We reply within one business day.
          </p>
        </div>
      </div>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-2xl font-bold text-green-900 mb-2">Request a Quote</h2>
                <p className="text-gray-500 text-sm mb-8">We'll reply with pricing, lead time, and documentation.</p>

                {submitted ? (
                  <div className="bg-green-50 border-2 border-green-300 rounded-xl p-8 text-center">
                    <div className="text-5xl mb-4">✅</div>
                    <h3 className="text-xl font-bold text-green-900 mb-2">Request received!</h3>
                    <p className="text-gray-600 mb-4">
                      Reference: <span className="font-mono font-bold text-green-700">{ref}</span>
                    </p>
                    <p className="text-gray-500 text-sm">Our team will reply within one business day with pricing, lead time, and documentation.</p>
                    <button onClick={() => { setSubmitted(false); setForm(defaultForm); }}
                      className="mt-6 bg-green-700 text-white px-6 py-2.5 rounded font-semibold hover:bg-green-800 transition-colors">
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Full Name *</label>
                        <input type="text" name="name" required value={form.name} onChange={handleChange}
                          placeholder="Your name"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Company *</label>
                        <input type="text" name="company" required value={form.company} onChange={handleChange}
                          placeholder="Company name"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email *</label>
                        <input type="email" name="email" required value={form.email} onChange={handleChange}
                          placeholder="you@company.com"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Phone</label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                          placeholder="+237 6XX XXX XXX"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Product / Category</label>
                        <select name="product" value={form.product} onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white">
                          <option value="">Select a product</option>
                          <option>DX230I activation powder solution</option>
                          <option>SSD Solution Automatic A929 – SSD Chemical</option>
                          <option>SSD Solution Automatic DX-1 – SSD Chemical Solution</option>
                          <option>SSD Supreme Solution DX-1C</option>
                          <option>SSD Topix solution – SSD Chemical Solution</option>
                          <option>SSD Tourmaline solution – SSD Chemical Solution</option>
                          <option>SSD-volume 1 universal Solution</option>
                          <option>SSD-volume 1 universal Solution</option>
                          <option>Other / not sure</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Quantity & Unit</label>
                        <input type="text" name="quantity" value={form.quantity} onChange={handleChange}
                          placeholder="e.g. 200L, 5 drums"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Delivery Location</label>
                      <input type="text" name="location" value={form.location} onChange={handleChange}
                        placeholder="City, country"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Notes</label>
                      <textarea name="notes" value={form.notes} onChange={handleChange} rows={4}
                        placeholder="Application, current supplier, deadline, or anything else we should know..."
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none" />
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-400">Your progress is saved automatically.</p>
                      <button type="submit"
                        className="bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200">
                        Send Request →
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-green-900 mb-4">Contact Details</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-start gap-3">
                    <span className="text-green-600 mt-0.5">📍</span>
                    <div>ACK Garden House, Wing C, 4th Floor, 1st Ngong Avenue
                    P.O Box 20131-00100, Nairobi Kenya</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-green-600">📞</span>
                    <a href="tel:+254 784963299" className="hover:text-green-700">+254 784963299</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-green-600">✉️</span>
                    <a href="mailto:sales@solvexsupply.example" className="hover:text-green-700"> info@ssdsolutionchem.com</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-green-600">🕐</span>
                    <div>Mon–Fri: 08:00–18:00 WAT<br />Sat: 08:00–13:00 WAT</div>
                  </div>
                </div>
              </div>

              <div className="bg-green-700 text-white rounded-2xl p-6">
                <h3 className="font-bold mb-2">Prefer WhatsApp?</h3>
                <p className="text-green-100 text-sm mb-4">Chat directly with our sales team for fast responses.</p>
                <a href="https://wa.me/254 784963299?text=Hello%20Solvex%2C%20I%27d%20like%20to%20request%20a%20quote."
                  target="_blank" rel="noopener noreferrer"
                  className="bg-white text-green-800 font-semibold px-5 py-2.5 rounded-lg text-sm inline-flex items-center gap-2 hover:bg-green-50 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.126.554 4.122 1.523 5.858L.057 23.882l6.186-1.442A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.666-.52-5.184-1.427l-.371-.22-3.674.857.886-3.576-.242-.388A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-green-900 mb-3">What you'll receive</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  {["Pricing and lead time for your volume", "Sample Certificate of Analysis", "MSDS / SDS for your product", "Delivery and documentation overview"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-green-600 font-bold mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="h-72 bg-green-100 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-3">📍</div>
            <p className="text-green-800 font-semibold">ACK Garden House, Wing C, 4th Floor, 1st Ngong Avenue</p>
            <p className="text-green-600 text-sm mt-1">P.O Box 20131-00100, Nairobi Kenya</p>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=50"
          alt="Location" className="w-full h-full object-cover opacity-20" />
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl font-bold text-green-900 mt-2">Frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-green-900 text-sm">{faq.q}</span>
                  <span className={`text-green-600 text-xl font-bold flex-shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-48" : "max-h-0"}`}>
                  <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

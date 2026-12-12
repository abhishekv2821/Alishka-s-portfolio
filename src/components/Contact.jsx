import { useState } from 'react'
import { Mail, Instagram, Send, CheckCircle2, MapPin } from 'lucide-react'

export default function Contact({ isDark }) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brand: '',
    budget: '$500 - $1,000',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulated form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        brand: '',
        budget: '$500 - $1,000',
        message: ''
      })
    }, 4000)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-brand-pink/10 text-brand-pink mb-4">
              Get In Touch
            </span>
            <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Let\'s Create <span className="gradient-text">Together</span>
            </h2>
            <p className="text-lg text-brand-gray dark:text-brand-gray max-w-xl mx-auto">
              Interested in collaborating, sponsoring content, or sending PR packages?
              Fill out the form below or reach out directly.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8 items-start">
            <div className={`md:col-span-2 p-8 rounded-3xl ${
              isDark ? 'bg-brand-card border border-white/10' : 'bg-white border border-brand-gray/10 shadow-lg'
            }`}>
              <h3 className="font-space-grotesk text-2xl font-bold mb-6">Direct Connect</h3>

              <div className="space-y-6">
                <a
                  href="https://www.instagram.com/thealliishh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink group-hover:scale-110 transition-transform">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-gray dark:text-brand-gray">Instagram DM</p>
                    <p className="font-semibold text-brand-dark dark:text-brand-light group-hover:text-brand-pink transition-colors">
                      @thealliishh
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-gray dark:text-brand-gray">Business Inquiries</p>
                    <p className="font-semibold text-brand-dark dark:text-brand-light">
                      collabs.alishka@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-gray dark:text-brand-gray">Location</p>
                    <p className="font-semibold text-brand-dark dark:text-brand-light">
                      Prayagraj, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-brand-gray/10 dark:border-white/10">
                <p className="text-xs text-brand-gray dark:text-brand-gray leading-relaxed">
                  * Average response time for brand inquiries is within 24-48 business hours.
                </p>
              </div>
            </div>

            <div className={`md:col-span-3 p-8 rounded-3xl ${
              isDark ? 'bg-brand-card border border-white/10' : 'bg-white border border-brand-gray/10 shadow-lg'
            }`}>
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
                  <h3 className="font-space-grotesk text-2xl font-bold mb-2">Message Received!</h3>
                  <p className="text-brand-gray dark:text-brand-gray max-w-sm mx-auto">
                    Thank you for reaching out. I will review your proposal and get back to you shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray dark:text-brand-gray mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Sarah Jenkins"
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                          isDark
                            ? 'bg-brand-dark/50 border-white/10 focus:border-brand-pink'
                            : 'bg-brand-light/50 border-brand-gray/20 focus:border-brand-pink'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray dark:text-brand-gray mb-1">
                        Brand / Company
                      </label>
                      <input
                        type="text"
                        name="brand"
                        required
                        value={formData.brand}
                        onChange={handleChange}
                        placeholder="e.g. Gymshark"
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                          isDark
                            ? 'bg-brand-dark/50 border-white/10 focus:border-brand-pink'
                            : 'bg-brand-light/50 border-brand-gray/20 focus:border-brand-pink'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray dark:text-brand-gray mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="sarah@company.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                          isDark
                            ? 'bg-brand-dark/50 border-white/10 focus:border-brand-pink'
                            : 'bg-brand-light/50 border-brand-gray/20 focus:border-brand-pink'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray dark:text-brand-gray mb-1">
                        Estimated Budget
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                          isDark
                            ? 'bg-brand-dark/50 border-white/10 focus:border-brand-pink'
                            : 'bg-brand-light/50 border-brand-gray/20 focus:border-brand-pink'
                        }`}
                      >
                        <option value="Under $500">Under $500 (Gifting / PR)</option>
                        <option value="$500 - $1,000">$500 - $1,000</option>
                        <option value="$1,000 - $2,500">$1,000 - $2,500</option>
                        <option value="$2,500+">$2,500+ (Long-term / Campaign)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray dark:text-brand-gray mb-1">
                      Campaign Details / Goals
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me a bit about the product, timeline, and campaign objectives..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                        isDark
                          ? 'bg-brand-dark/50 border-white/10 focus:border-brand-pink'
                          : 'bg-brand-light/50 border-brand-gray/20 focus:border-brand-pink'
                      }`}
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full mt-2">
                    <Send className="w-4 h-4" />
                    Send Collaboration Proposal
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

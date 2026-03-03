import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, Building2, Phone, CheckCircle2 } from 'lucide-react';
import Background3D from '@/components/Background3D';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    interest: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen text-neutral-900 dark:text-zinc-100 selection:bg-neutral-800/20 dark:selection:bg-white/30 selection:text-neutral-900 dark:selection:text-white">
      <Background3D />
      <Navbar />

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-glow">
              Get in <span className="text-white">Touch</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Ready to transform your business with AI? Our team of experts is here to help you navigate the future.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="liquid-card p-8 border-white/20">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-glow">
                  <MessageSquare className="text-white w-5 h-5" />
                  Contact Information
                </h3>
                <div className="space-y-6">
                  <a href="mailto:info@aibizmodels.com" className="flex items-start gap-4 text-gray-400 hover:text-white transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-medium text-white mb-1">Email Us</div>
                      info@aibizmodels.com
                    </div>
                  </a>
                  <div className="flex items-start gap-4 text-gray-400">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-medium text-white mb-1">Global Headquarters</div>
                      San Francisco, CA<br />
                      United States
                    </div>
                  </div>
                </div>
              </div>

              <div className="liquid-card p-8 border-white/20 bg-white/5">
                <h3 className="text-xl font-bold mb-4 text-glow">Looking for Support?</h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  Existing customers can access our 24/7 dedicated support portal for immediate assistance.
                </p>
                <button className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  Go to Support Portal
                </button>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2"
            >
              <div className="liquid-card p-8 md:p-10 border-white/10 relative overflow-hidden">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4 text-glow">Message Sent!</h2>
                    <p className="text-gray-400 text-lg mb-8">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Full Name *</label>
                        <input
                          required
                          type="text"
                          className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Work Email *</label>
                        <input
                          required
                          type="email"
                          className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Company (Optional)</label>
                        <input
                          type="text"
                          className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Phone (Optional)</label>
                        <input
                          type="tel"
                          className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Area of Interest *</label>
                      <select
                        required
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors appearance-none"
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      >
                        <option value="">Select an option</option>
                        <option value="AI Business Models">AI Business Models</option>
                        <option value="AI Consulting">AI Consulting</option>
                        <option value="Custom Development">Custom Development</option>
                        <option value="Schedule a Demo">Schedule a Demo</option>
                        <option value="Pricing Information">Pricing Information</option>
                        <option value="Partnership Opportunities">Partnership Opportunities</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Message *</label>
                      <textarea
                        required
                        rows={5}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-white text-black rounded-lg font-bold text-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Building, Mail, CheckCircle2 } from 'lucide-react';
import Background3D from '@/components/Background3D';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function BookDemoPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    demoType: '',
    date: '',
    time: '',
    firstName: '',
    lastName: '',
    email: '',
    company: '',
  });

  const handleNext = () => setStep(step + 1);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(4); // Success step
  };

  return (
    <div className="min-h-screen text-neutral-900 dark:text-zinc-100 selection:bg-neutral-800/20 dark:selection:bg-white/20 selection:text-neutral-900 dark:selection:text-white">
      <Background3D />
      <Navbar />

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-glow">
              Book a <span className="text-white">Demo</span>
            </h1>
            <p className="text-gray-400 text-lg">
              See how AI BizModels can transform your business operations.
            </p>
          </motion.div>

          {/* Progress Steps */}
          {step < 4 && (
            <div className="flex items-center justify-center gap-4 mb-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border ${step >= i ? 'bg-white text-black border-white' : 'bg-transparent text-gray-500 border-white/10'}`}>
                    {i}
                  </div>
                  {i < 3 && <div className={`w-12 h-px ${step > i ? 'bg-white' : 'bg-white/10'}`} />}
                </div>
              ))}
            </div>
          )}

          <div className="liquid-card p-8 md:p-12">
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h2 className="text-2xl font-bold mb-6 text-glow">Select Demo Type</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['Product Overview', 'Technical Deep Dive', 'Team Presentation', 'Custom Solution'].map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setFormData({ ...formData, demoType: type });
                        handleNext();
                      }}
                      className="p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all text-left group"
                    >
                      <h3 className="font-semibold text-lg group-hover:text-glow transition-colors">{type}</h3>
                      <p className="text-sm text-gray-400 mt-2">Tailored presentation for your specific needs.</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <h2 className="text-2xl font-bold mb-6 text-glow">Select Date & Time</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-3">
                      <Calendar className="w-4 h-4" /> Preferred Date
                    </label>
                    <input
                      type="date"
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-3">
                      <Clock className="w-4 h-4" /> Preferred Time
                    </label>
                    <select
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors appearance-none"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    >
                      <option value="">Select a time</option>
                      <option value="09:00">09:00 AM EST</option>
                      <option value="11:00">11:00 AM EST</option>
                      <option value="13:00">01:00 PM EST</option>
                      <option value="15:00">03:00 PM EST</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-between pt-6 border-t border-white/10">
                  <button onClick={() => setStep(1)} className="px-6 py-2 text-gray-400 hover:text-white transition-colors">Back</button>
                  <button
                    onClick={handleNext}
                    disabled={!formData.date || !formData.time}
                    className="px-8 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-2xl font-bold mb-6 text-glow">Your Details</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-2">
                        <User className="w-4 h-4" /> First Name
                      </label>
                      <input
                        required
                        type="text"
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-2">
                        <User className="w-4 h-4" /> Last Name
                      </label>
                      <input
                        required
                        type="text"
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-2">
                      <Mail className="w-4 h-4" /> Work Email
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-2">
                      <Building className="w-4 h-4" /> Company Name
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>

                  <div className="flex justify-between pt-6 border-t border-white/10">
                    <button type="button" onClick={() => setStep(2)} className="px-6 py-2 text-gray-400 hover:text-white transition-colors">Back</button>
                    <button
                      type="submit"
                      className="px-8 py-3 bg-white text-black rounded-full font-semibold hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-4 text-glow">Booking Confirmed!</h2>
                <p className="text-gray-400 text-lg mb-8">
                  Thank you, {formData.firstName}. We've sent a calendar invitation to {formData.email}.
                </p>
                <button
                  onClick={() => window.location.href = '/'}
                  className="px-8 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                >
                  Return Home
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

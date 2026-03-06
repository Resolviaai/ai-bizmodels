import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [waitlistCount, setWaitlistCount] = useState(247);

  // Random counter increment (8-15 seconds)
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const incrementCounter = () => {
      const delay = Math.floor(Math.random() * (15000 - 8000 + 1) + 8000);
      timeoutId = setTimeout(() => {
        setWaitlistCount(prev => prev + 1);
        incrementCounter();
      }, delay);
    };
    incrementCounter();
    return () => clearTimeout(timeoutId);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    try {
      const { error } = await supabase
        .from('waitlist')
        .insert([{ email, user_type: 'editor' }]);

      if (error) {
        if (error.code === '23505') { // Unique violation
          setStatus('error');
          setMessage("You're already on the list!");
        } else {
          setStatus('error');
          setMessage("Something went wrong. Try again.");
          console.error('Supabase error:', error);
        }
      } else {
        setStatus('success');
      }
    } catch (err) {
      setStatus('error');
      setMessage("Something went wrong. Try again.");
    }
  };

  const badges = [
    "🔒 Credits locked until approval",
    "✓ Free to join",
    "⚡ Editors get in first"
  ];

  return (
    <section id="waitlist" className="pt-20 md:pt-32 pb-0 relative z-10 scroll-m-20">
      <div className="max-w-4xl mx-auto px-4 md:px-6 mb-[-1px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-t-3xl border border-white/10 border-b-0 bg-[#0A0A0A] p-8 md:p-16 flex flex-col items-center text-center"
        >
          {/* Background effects */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(79,127,255,0.12) 0%, transparent 70%)'
            }}
          />

          {/* Top — Social proof row */}
          <div className="flex flex-wrap justify-center gap-3 mb-8 relative z-10">
            {badges.map((badge, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white/[0.06] border border-white/[0.1] rounded-full px-3 py-1 text-xs text-white/60"
              >
                {badge}
              </motion.span>
            ))}
          </div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold tracking-tight relative z-10 mb-4"
          >
            <span className="block text-white mb-2">Stop Getting Burned.</span>
            <span className="block text-[#4F7FFF]">Join FlowLog.</span>
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-gray-400 text-base max-w-md mx-auto mb-8 relative z-10"
          >
            Be among the first editors to get protected. We're letting in a small group before public launch.
          </motion.p>

          {/* Waitlist Counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm rounded-full px-4 py-2 inline-block mb-10 relative z-10"
          >
            👥{' '}
            <motion.span
              key={waitlistCount}
              initial={{ y: -4, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="inline-block font-semibold"
            >
              {waitlistCount}
            </motion.span>{' '}
            editors already on the waitlist
          </motion.div>

          {/* Email Input + Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full max-w-md relative z-10 h-[160px] flex items-start justify-center"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center pt-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [1.2, 1] }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="mb-4"
                  >
                    <CheckCircle2 className="w-16 h-16 text-[#4F7FFF]" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">You're on the list! 🎉</h3>
                  <p className="text-gray-400">We'll reach out when your access is ready.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="w-full flex flex-col gap-4"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    disabled={status === 'loading'}
                    className="w-full px-6 py-4 rounded-full bg-black/50 border border-white/20 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#4F7FFF]/50 transition-all text-center sm:text-left"
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#4F7FFF] text-white rounded-full font-semibold text-lg overflow-hidden transition-all hover:bg-[#6B93FF] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none shadow-[0_0_20px_rgba(79,127,255,0.3)] hover:shadow-[0_0_30px_rgba(79,127,255,0.5)] w-full"
                  >
                    <span className="relative z-10">
                      {status === 'loading' ? 'Securing Spot...' : 'Claim My Early Access'}
                    </span>
                    {status === 'loading' ? (
                      <Loader2 className="w-5 h-5 relative z-10 animate-spin" />
                    ) : (
                      <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                    )}
                  </button>

                  <div className="min-h-[24px] text-center">
                    {status === 'error' && (
                      <motion.p initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="text-red-500 text-sm font-medium">
                        {message}
                      </motion.p>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Bottom Fine Print */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-white/30 text-xs mt-6 text-center relative z-10"
          >
            No spam. No credit card. Just your invite when we're ready.
          </motion.p>

        </motion.div>
      </div>
    </section>
  );
}

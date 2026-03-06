import { motion } from 'motion/react';
import { Lock, Eye, CheckCircle, Shield } from 'lucide-react';
import { TiltCard } from '@/components/ui/TiltCard';

export default function Hero() {
  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const waitlistElement = document.getElementById('waitlist');
    if (waitlistElement) {
      waitlistElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-32">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 dark:border-white/10 bg-neutral-200/50 dark:bg-white/5 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(0,0,0,0.05)] dark:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          <Shield className="w-4 h-4 text-neutral-900 dark:text-white" />
          <span className="text-sm font-medium text-neutral-700 dark:text-gray-300">
            For Freelance Video Editors
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-neutral-900 dark:text-white max-w-5xl leading-[1.1] dark:text-glow px-4"
        >
          Never Get Scammed <br className="md:hidden" /><span className="text-neutral-900 dark:text-white">By a Client Again.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 md:mt-8 text-base md:text-xl text-neutral-600 dark:text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed px-4"
        >
          FrameFlow makes it impossible — not just harder, impossible — for a client to take your work without paying.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 md:mt-12 flex flex-col items-center gap-4 relative z-20 w-full px-4"
        >
          <a
            href="#waitlist"
            onClick={handleScrollToWaitlist}
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-full font-semibold text-base md:text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,0,0,0.1)] hover:shadow-[0_0_30px_rgba(0,0,0,0.2)] dark:shadow-[0_0_20px_rgba(255,255,255,0.3)] dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] cursor-pointer w-full sm:w-auto"
          >
            <span className="relative z-10 pointer-events-none">Join the Waitlist</span>
          </a>
          <span className="text-xs md:text-sm text-neutral-500 dark:text-gray-400 font-medium">Free to join. Editors get early access first.</span>
        </motion.div>

        {/* Interactive 3D Cards */}
        <div className="mt-20 relative w-full max-w-5xl mx-auto h-[400px] flex justify-center items-center gap-8 perspective-1000 -z-10 md:z-auto">
          {/* Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotateY: 20 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="hidden md:block pointer-events-none"
          >
            <TiltCard className="w-[260px] h-[340px]" float={true} floatDelay={0}>
              <div className="liquid-card h-full p-6 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-white/40 transition-colors">
                <div className="w-12 h-12 rounded-full bg-neutral-200 dark:bg-white/10 border border-neutral-300 dark:border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                  <Lock className="w-6 h-6 text-neutral-900 dark:text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 dark:text-glow">Credit Lock</h3>
                  <p className="text-xs text-neutral-600 dark:text-gray-400">Funds secured upfront</p>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Center Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="pointer-events-none"
          >
            <TiltCard className="w-[300px] h-[400px]" float={true} floatDelay={1}>
              <div className="liquid-card h-full p-8 flex flex-col justify-between border-neutral-300 dark:border-white/30 shadow-[0_0_20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(255,255,255,0.15)] hover:border-neutral-400 dark:hover:border-white/50 transition-colors">
                <div className="w-16 h-16 rounded-full bg-neutral-200 dark:bg-white/10 border border-neutral-300 dark:border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_25px_rgba(255,255,255,0.3)]">
                  <Eye className="text-neutral-900 dark:text-white w-8 h-8 drop-shadow-[0_0_10px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-3 dark:text-glow">Protected Delivery</h3>
                  <p className="text-sm text-neutral-600 dark:text-gray-300">Watermarked previews that can't be stolen</p>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotateY: -20 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="hidden md:block pointer-events-none"
          >
            <TiltCard className="w-[260px] h-[340px]" float={true} floatDelay={2}>
              <div className="liquid-card h-full p-6 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-white/40 transition-colors">
                <div className="w-12 h-12 rounded-full bg-neutral-200 dark:bg-white/10 border border-neutral-300 dark:border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                  <CheckCircle className="w-6 h-6 text-neutral-900 dark:text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 dark:text-glow">Instant Payout</h3>
                  <p className="text-xs text-neutral-600 dark:text-gray-400">Approval triggers release</p>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

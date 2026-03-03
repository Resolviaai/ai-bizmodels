import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import aiCoreImg from '@/assets/hero_ai_core.png';

export default function CTA() {
  return (
    <section className="py-32 relative z-10">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="liquid-card p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-10 md:gap-4"
        >
          {/* Background effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-white/5 pointer-events-none" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="md:w-1/2 relative z-10 flex flex-col items-center md:items-start">
            <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight relative z-10 dark:text-glow">
              Ready to Transform <br />
              <span className="text-neutral-900 dark:text-white">Your Business?</span>
            </h2>
            <p className="text-neutral-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mb-10 relative z-10">
              Join industry leaders who are already leveraging AI BizModels to reduce costs, increase speed, and scale their operations.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10">
              <Link
                to="/book-demo"
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-full font-semibold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,0,0,0.1)] hover:shadow-[0_0_30px_rgba(0,0,0,0.2)] dark:shadow-[0_0_20px_rgba(255,255,255,0.3)] dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
              >
                <span className="relative z-10">Book a Demo</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="md:w-1/2 relative z-10 flex justify-center order-first md:order-last">
            <img src={aiCoreImg} alt="AI Core" className="w-[250px] md:w-[400px] object-contain drop-shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

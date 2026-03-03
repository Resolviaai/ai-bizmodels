import { motion } from 'motion/react';
import { ArrowRight, Brain, Briefcase, Users, Zap, Search, BarChart3, Calculator, LineChart, Presentation, Coins, TrendingUp, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TiltCard } from '@/components/ui/TiltCard';
import { GlowingEffectDemo } from '@/components/GlowingEffectDemo';
import { GlowingEffect } from '@/components/ui/glowing-effect';

const products = [
  { id: 'atlas', name: 'Atlas AI', desc: 'Financial Intelligence & Market Analysis', icon: LineChart },
  { id: 'athena', name: 'Athena AI', desc: 'Strategic Consulting & Research', icon: Brain },
  { id: 'apollo', name: 'Apollo AI', desc: 'HR & Talent Intelligence', icon: Users },
  { id: 'zenith', name: 'Zenith AI', desc: 'Customer Experience Excellence', icon: Zap },
  { id: 'nexus', name: 'Nexus AI', desc: 'Cross-Industry Intelligence Platform', icon: Search },
  { id: 'titan', name: 'Titan AI', desc: 'BPO Process Automation', icon: Briefcase },
  { id: 'reporting', name: 'Reporting AI', desc: 'Data Analysis & Dashboard Studio', icon: BarChart3 },
  { id: 'accrue', name: 'Accrue AI', desc: 'Accounting Automation', icon: Calculator },
  { id: 'apex', name: 'Apex AI', desc: 'CFO Intelligence', icon: Coins },
  { id: 'launchpad', name: 'Launchpad AI', desc: 'Pitch Deck Builder', icon: Presentation },
  { id: 'finmod', name: 'FinMod AI', desc: 'Financial Modelling & Valuation', icon: TrendingUp },
  { id: 'custom', name: 'Custom Models', desc: 'Tailored AI for Your Business', icon: Settings },
];

export default function Products() {
  return (
    <section className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight dark:text-glow">
            13 Ready-to-Deploy <br />
            <span className="text-neutral-900 dark:text-white">AI Business Models</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transform complex business processes into simple, intelligent, and efficient operations across every department.
          </p>
        </motion.div>

        {/* Slideable Products Container */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 mb-40 pb-12 pt-4 px-4 -mx-4 scrollbar-hide">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="shrink-0 w-[280px] md:w-[340px] snap-center h-full"
            >
              <TiltCard className="h-full">
                <div className="relative h-full rounded-[1.5rem] border-[0.75px] border-neutral-300 dark:border-white/10 p-2 md:p-3 group block transition-all duration-300 hover:-translate-y-2 cursor-pointer bg-neutral-100/50 dark:bg-zinc-900/50">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <Link
                    to={`/products/${product.id}`}
                    className="relative flex h-full flex-col p-6 rounded-xl border-[0.75px] border-neutral-200 dark:border-white/10 bg-white dark:bg-black overflow-hidden z-10"
                  >
                    <div className="w-12 h-12 rounded-xl bg-neutral-200/50 dark:bg-white/10 border border-neutral-300 dark:border-white/20 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(0,0,0,0.05)] dark:shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <product.icon className="w-6 h-6 text-neutral-900 dark:text-white dark:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-glow transition-all">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 line-clamp-2">
                      {product.desc}
                    </p>
                    <div className="mt-auto flex items-center text-sm font-medium text-neutral-600 dark:text-white/70 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                      Explore Model <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Glowing Effect Demo Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6 dark:text-glow">
              Why Choose <span className="text-neutral-900 dark:text-white">AI BizModels</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Experience the next generation of enterprise intelligence.
            </p>
          </motion.div>

          <GlowingEffectDemo />
        </div>
      </div>
    </section>
  );
}

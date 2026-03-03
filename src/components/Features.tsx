import { motion } from 'motion/react';
import { Eye, Target, CheckCircle, Shield } from 'lucide-react';
import { TiltCard } from '@/components/ui/TiltCard';
import abstractNeuralImg from '@/assets/abstract_ai_neural.png';

const values = [
  {
    icon: Eye,
    title: 'Big Picture Thinking',
    desc: 'Solutions that scale with client vision and adapt to future market demands.',
  },
  {
    icon: Target,
    title: 'Methodical Precision',
    desc: 'Rigorous testing, validation, and fine-tuning for enterprise-grade accuracy.',
  },
  {
    icon: CheckCircle,
    title: 'Flawless Execution',
    desc: 'Highest standards from concept to deployment, ensuring seamless integration.',
  },
  {
    icon: Shield,
    title: 'Responsible AI',
    desc: 'Ethical, transparent, and human-aligned technology you can trust.',
  },
];

const steps = [
  { num: '01', title: 'Discovery', desc: 'We analyze your business processes and identify high-impact AI opportunities.' },
  { num: '02', title: 'Configuration', desc: 'Our experts tailor the selected AI Business Models to your specific workflows.' },
  { num: '03', title: 'Deployment', desc: 'Seamless integration into your existing infrastructure with zero downtime.' },
  { num: '04', title: 'Optimization', desc: 'Continuous monitoring, learning, and refinement for maximum ROI.' },
];

export default function Features() {
  return (
    <section className="py-32 relative z-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Core Values */}
        <div className="mb-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6 dark:text-glow">
              Built on <span className="text-neutral-900 dark:text-white">Founding Principles</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, index) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
              >
                <TiltCard className="h-full">
                  <div className="liquid-card p-8 hover:bg-neutral-200/50 dark:hover:bg-white/10 transition-colors h-full">
                    <div className="w-12 h-12 rounded-full bg-neutral-200/50 dark:bg-white/10 flex items-center justify-center mb-6 border border-neutral-300 dark:border-white/20 shadow-[0_0_15px_rgba(0,0,0,0.05)] dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                      <val.icon className="w-6 h-6 text-neutral-900 dark:text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 dark:text-glow">{val.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{val.desc}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Visual Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-40 relative rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
          <img
            src={abstractNeuralImg}
            alt="AI Neural Network"
            className="w-full h-[300px] md:h-[400px] object-cover"
          />
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-20">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Enterprise-Grade Intelligence</h3>
            <p className="text-gray-300 max-w-lg text-sm md:text-base">Our models are powered by secure, high-performance neural networks designed specifically for complex business environments.</p>
          </div>
        </motion.div>

        {/* How It Works */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6 dark:text-glow">
              How It <span className="text-neutral-900 dark:text-white">Works</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A streamlined 4-step process to transform your operations.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-white/10 -translate-y-1/2" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {steps.map((step, index) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-20 h-20 rounded-full bg-neutral-100 dark:bg-black border border-neutral-300 dark:border-white/20 flex items-center justify-center text-2xl font-bold text-neutral-900 dark:text-white mb-6 shadow-[0_0_20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:border-neutral-400 dark:group-hover:border-white/50 group-hover:shadow-[0_0_30px_rgba(0,0,0,0.15)] dark:group-hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-500">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 dark:text-glow">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed px-4">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

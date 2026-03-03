import { motion } from 'motion/react';

const stats = [
  { value: '80%', label: 'Cost Reduction' },
  { value: '5x', label: 'Faster Processing' },
  { value: '99.9%', label: 'Uptime Guarantee' },
  { value: '24/7', label: 'AI Operation' },
];

export default function Stats() {
  return (
    <section className="py-24 relative z-10 bg-neutral-100/50 dark:bg-black/50 backdrop-blur-3xl border-y border-neutral-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center text-center group"
            >
              <div className="text-4xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-2 tracking-tighter group-hover:text-glow transition-all duration-500">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-gray-400 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

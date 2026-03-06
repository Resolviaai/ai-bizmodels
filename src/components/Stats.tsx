import { motion } from 'motion/react';
import { Ghost, MessageCircleOff, BanknoteIcon, ShieldOff } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import frustratedImg from '@/assets/frustrated_freelancer.png';

/* ─── Illustrated Icon (same style as Features) ─── */
function IllustratedIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="relative flex items-center justify-center flex-shrink-0 w-14 h-14 mb-5">
      <div className="absolute inset-0 rounded-2xl opacity-40" style={{ background: 'radial-gradient(circle at 70% 30%, rgba(79,127,255,0.2), transparent 60%)' }} />
      <svg className="absolute inset-0 opacity-20" width="56" height="56" viewBox="0 0 56 56">
        {[0.2, 0.4, 0.6, 0.8].map((x) =>
          [0.2, 0.4, 0.6, 0.8].map((y) => (
            <circle key={`${x}-${y}`} cx={x * 56} cy={y * 56} r="1" fill="#4F7FFF" />
          ))
        )}
      </svg>
      <div
        className="relative flex items-center justify-center rounded-2xl w-full h-full"
        style={{
          background: 'linear-gradient(135deg, rgba(79,127,255,0.15), rgba(79,127,255,0.05))',
          border: '1px solid rgba(79,127,255,0.25)',
          borderRadius: 16,
        }}
      >
        <Icon size={28} color="#4F7FFF" strokeWidth={1.8} />
      </div>
    </div>
  );
}

/* ─── Dot grid background ─── */
function DotGridBg() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }}
    />
  );
}

const stats = [
  { icon: Ghost, value: 'Ghosted', label: 'Spent a week on a project. Client took the video and blocked you.' },
  { icon: MessageCircleOff, value: 'No Reply', label: 'Did 3 rounds of revisions. Client disappeared.' },
  { icon: BanknoteIcon, value: 'No Money', label: 'Trusted "I\'ll pay after." Never saw the money.' },
  { icon: ShieldOff, value: 'No Proof', label: 'No protection. No way to fight back.' },
];

export default function Stats() {
  return (
    <section className="py-24 relative z-10 bg-neutral-100/50 dark:bg-black/50 backdrop-blur-3xl border-y border-neutral-200 dark:border-white/5 overflow-hidden">
      {/* Dot grid background */}
      <DotGridBg />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4 md:mb-6 dark:text-glow">
            Sound Familiar?
          </h2>
          <img src={frustratedImg} alt="Frustrated freelancer" loading="lazy" className="mx-auto w-[200px] md:w-[280px] lg:w-[400px] h-auto rounded-xl mt-2 md:mt-4" style={{ transition: 'opacity 0.5s ease' }} />
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12 pl-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <IllustratedIcon icon={stat.icon} />
              <div className="text-xl md:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white mb-2 md:mb-4 tracking-tighter group-hover:text-glow transition-all duration-500">
                {stat.value}
              </div>
              <div className="text-[11px] md:text-sm lg:text-base text-gray-500 dark:text-gray-400 font-medium tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

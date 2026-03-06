import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Eye, CheckCircle, Shield, ListTodo, History, CreditCard, LayoutDashboard, Lock } from 'lucide-react';
import { TiltCard } from '@/components/ui/TiltCard';
import type { LucideIcon } from 'lucide-react';
import featuresDecoImg from '@/assets/features_decoration.png';

/* ═══════════════════════════════════════
   PAIN STATS — 3 animated counters
   ═══════════════════════════════════════ */

function useCountOnView(target: number, duration = 1000, delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        obs.disconnect();
        setTimeout(() => {
          const start = performance.now();
          let raf: number;
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }, delay);
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration, delay]);

  return { ref, value };
}

function PainStats() {
  const stat1 = useCountOnView(72, 1000, 0);
  const stat2Val = useCountOnView(23, 800, 200);
  const stat3A = useCountOnView(1, 400, 400);
  const stat3B = useCountOnView(3, 600, 400);

  const stats = [
    {
      ref: stat1.ref,
      number: `${stat1.value}%`,
      label: 'of freelancers report being underpaid or not paid at all',
      color: '#4F7FFF',
    },
    {
      ref: stat2Val.ref,
      number: `₹${stat2Val.value === 0 ? '0' : stat2Val.value / 10 < 1 ? `0.${stat2Val.value}` : `${(stat2Val.value / 10).toFixed(1)}`}L`,
      label: 'average amount lost per freelancer annually to payment fraud',
      color: '#F59E0B',
      hideMobile: false,
    },
    {
      ref: stat3A.ref,
      number: `${stat3A.value} in ${stat3B.value}`,
      label: 'client relationships end in a payment dispute',
      color: '#EF4444',
    },
  ];

  return (
    <div className="py-6 md:py-12">
      <div className="grid grid-cols-3 gap-2 md:gap-0">
        {stats.map((s, i) => (
          <div
            key={i}
            ref={s.ref}
            className={`flex flex-col items-center text-center px-2 md:px-4 ${i > 0 ? 'md:border-l md:border-white/[0.08]' : ''}`}
          >
            <p className="text-2xl md:text-5xl font-bold" style={{ color: s.color }}>{s.number}</p>
            <p className="text-[10px] md:text-sm text-gray-400 mt-1 md:mt-2 max-w-[180px] leading-tight">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="text-center text-white/20 text-[10px] mt-4 md:mt-6">Based on freelancer surveys</p>
    </div>
  );
}

/* ═══════════════════════════════════════
   INCIDENT TICKER — scrolling feed
   ═══════════════════════════════════════ */

const INCIDENTS = [
  { text: 'Client downloaded the final cut and blocked me on WhatsApp', meta: 'Video Editor · Mumbai · 2 hours ago' },
  { text: 'Did 4 revision rounds. Client said "not what I wanted" and disappeared.', meta: 'Freelancer · Delhi · 5 hours ago' },
  { text: "Trusted a client's advance promise. Delivered. Never saw a rupee.", meta: 'Motion Designer · Bangalore · 1 day ago' },
  { text: 'Client disputed payment after using the video for 3 weeks', meta: 'Video Editor · Hyderabad · 1 day ago' },
  { text: 'No contract. No advance. I was new and naive. Lost ₹15,000.', meta: 'Content Creator · Pune · 2 days ago' },
  { text: 'Client kept asking for changes for 2 months then stopped replying', meta: 'Freelancer · Chennai · 2 days ago' },
  { text: 'Sent final video. Client said it was "below expectations" with zero feedback. Refused to pay.', meta: 'Video Editor · Kolkata · 3 days ago' },
  { text: 'Agency ghosted after delivery. Found my edit used in their campaign.', meta: 'Motion Designer · Mumbai · 3 days ago' },
];

const tickerStyle = `
@keyframes scrollUp {
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
}
.incident-scroll {
  animation: scrollUp 25s linear infinite;
}
`;

function IncidentTicker() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const handler = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', handler);
    return () => document.removeEventListener('visibilitychange', handler);
  }, []);

  const items = [...INCIDENTS, ...INCIDENTS]; // duplicate for seamless loop

  return (
    <>
      <style>{tickerStyle}</style>
      <div
        className="mx-auto w-full md:max-w-xl overflow-hidden"
        style={{
          height: 180,
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
        }}
      >
        <div
          className="incident-scroll"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {items.map((inc, i) => (
            <div
              key={i}
              className="rounded-xl px-3 py-3 md:px-5 md:py-4 mb-3"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className="text-white/80 text-xs md:text-sm font-medium">
                <span className="text-red-500 text-xs mr-2">🔴</span>
                {inc.text}
              </p>
              <p className="text-white/30 text-[10px] md:text-xs mt-1">{inc.meta}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ─── Illustrated Icon Wrapper ─── */
function IllustratedIcon({ icon: Icon, size = 56 }: { icon: LucideIcon; size?: number }) {
  const iconSize = Math.round(size * 0.5);
  return (
    <div
      className="relative flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}
    >
      {/* Decorative background ring */}
      <div
        className="absolute inset-0 rounded-2xl opacity-40"
        style={{
          background: 'radial-gradient(circle at 70% 30%, rgba(79,127,255,0.2), transparent 60%)',
        }}
      />
      {/* Dot grid decoration */}
      <svg className="absolute inset-0 opacity-20" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {[0.2, 0.4, 0.6, 0.8].map((x) =>
          [0.2, 0.4, 0.6, 0.8].map((y) => (
            <circle key={`${x}-${y}`} cx={x * size} cy={y * size} r="1" fill="#4F7FFF" />
          ))
        )}
      </svg>
      {/* Main container */}
      <div
        className="relative flex items-center justify-center rounded-2xl w-full h-full"
        style={{
          background: 'linear-gradient(135deg, rgba(79,127,255,0.15), rgba(79,127,255,0.05))',
          border: '1px solid rgba(79,127,255,0.25)',
          borderRadius: 16,
        }}
      >
        <Icon size={iconSize} color="#4F7FFF" strokeWidth={1.8} />
      </div>
    </div>
  );
}

const values = [
  {
    icon: ListTodo,
    title: 'Project Pipeline Tracking',
    desc: 'Every video tracked from briefing to approval. No more chasing clients for updates.',
  },
  {
    icon: History,
    title: 'Revision Logs',
    desc: "Every revision request logged with who asked and when. No more 'that's not what I said.'",
  },
  {
    icon: CreditCard,
    title: 'Payment Tracking',
    desc: 'Know exactly which payment covers which project. No more mental math.',
  },
  {
    icon: LayoutDashboard,
    title: 'Client Portal',
    desc: 'Your client gets a clean professional portal. You look organised. They stay informed.',
  },
];

const steps = [
  {
    icon: Lock,
    title: 'Client Pays First',
    desc: 'Before you touch a single frame, the client locks credits into FlowLog. The money is secured. You can start with confidence.'
  },
  {
    icon: Eye,
    title: 'You Deliver a Protected Preview',
    desc: 'Your work is delivered as a watermarked preview. They can review every detail, but they cannot download it, screenshot it, or steal it.'
  },
  {
    icon: CheckCircle,
    title: 'They Approve. You Get Paid.',
    desc: 'Client approves the video → credits release to you instantly. They ghost or disappear → credits stay locked. You never lose.'
  },
];

/* ─── Abstract circle arcs background ─── */
function AbstractCirclesBg() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-100" viewBox="0 0 1200 800" preserveAspectRatio="none">
      <circle cx="200" cy="400" r="300" fill="none" stroke="rgba(79,127,255,0.06)" strokeWidth="1" />
      <circle cx="200" cy="400" r="220" fill="none" stroke="rgba(79,127,255,0.04)" strokeWidth="1" />
      <circle cx="1000" cy="200" r="250" fill="none" stroke="rgba(79,127,255,0.05)" strokeWidth="1" />
      <circle cx="1000" cy="200" r="180" fill="none" stroke="rgba(79,127,255,0.04)" strokeWidth="1" />
      <circle cx="600" cy="700" r="350" fill="none" stroke="rgba(79,127,255,0.04)" strokeWidth="1" />
      <path d="M100,100 Q400,50 600,200 T1100,150" fill="none" stroke="rgba(79,127,255,0.05)" strokeWidth="1" />
    </svg>
  );
}

/* ─── Diagonal stripe pattern ─── */
function DiagonalStripesBg() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `repeating-linear-gradient(
          45deg,
          transparent,
          transparent 20px,
          rgba(255,255,255,0.02) 20px,
          rgba(255,255,255,0.02) 21px
        )`,
      }}
    />
  );
}

export default function Features() {
  return (
    <section className="py-12 md:py-32 relative z-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* How It Works */}
        <div className="mb-24 md:mb-40 relative">
          {/* Abstract circles for "How We Protect You" */}
          <AbstractCirclesBg />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-20"
          >
            <h2 className="text-2xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6 dark:text-glow">
              Here's How <br className="md:hidden" /><span className="text-neutral-900 dark:text-white">We Protect You</span>
            </h2>
          </motion.div>

          <div className="relative">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8 relative z-10">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative flex flex-col items-center text-center group border-b border-white/[0.06] last:border-b-0 md:border-b-0 pb-6 md:pb-0"
                >
                  <div className="mb-6">
                    <IllustratedIcon icon={step.icon} size={84} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white mb-3 dark:text-glow">{step.title}</h3>
                  <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed px-4">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Element — Pain Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 md:mb-40 relative rounded-2xl md:rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl mx-4 md:mx-0"
        >
          {/* SVG background */}
          <div className="absolute inset-0 bg-[#0a0a20] z-0">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
              {Array.from({ length: 20 }).map((_, i) => (
                <circle key={`n-${i}`} cx={60 + (i % 10) * 120} cy={50 + Math.floor(i / 10) * 300} r={4} fill="rgba(79,127,255,0.3)" />
              ))}
              {Array.from({ length: 15 }).map((_, i) => (
                <line key={`l-${i}`} x1={60 + (i % 10) * 120} y1={50 + Math.floor(i / 10) * 300} x2={60 + ((i + 1) % 10) * 120} y2={50 + Math.floor((i + 1) / 10) * 300} stroke="rgba(79,127,255,0.15)" strokeWidth="1" />
              ))}
              <circle cx="600" cy="400" r="280" fill="none" stroke="rgba(79,127,255,0.06)" strokeWidth="1" />
              <circle cx="600" cy="400" r="380" fill="none" stroke="rgba(79,127,255,0.04)" strokeWidth="1" />
              <circle cx="200" cy="600" r="200" fill="none" stroke="rgba(79,127,255,0.05)" strokeWidth="1" />
              <circle cx="1000" cy="200" r="150" fill="none" stroke="rgba(79,127,255,0.05)" strokeWidth="1" />
              <radialGradient id="centerGlow"><stop offset="0%" stopColor="rgba(79,127,255,0.15)" /><stop offset="100%" stopColor="transparent" /></radialGradient>
              <circle cx="600" cy="400" r="200" fill="url(#centerGlow)" />
            </svg>
          </div>
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-[1]" />

          {/* Content */}
          <div className="relative z-10 px-6 md:px-12">
            {/* PART 1 — Stats Row */}
            <PainStats />

            {/* Divider */}
            <div className="w-full h-px bg-white/[0.08]" />

            {/* PART 2 — Live Incident Ticker */}
            <div className="py-8 md:py-10">
              <div className="flex justify-center mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs text-red-400 font-semibold" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
                  <motion.span
                    className="inline-block w-1.5 h-1.5 rounded-full bg-red-500"
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  Live incidents
                </span>
              </div>
              <IncidentTicker />
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-white/[0.08]" />

            {/* Headline */}
            <div className="py-8 md:py-12">
              <h3 className="text-xl md:text-3xl font-bold text-white mb-2 leading-snug">We built FlowLog because this keeps happening.</h3>
              <p className="text-gray-300 max-w-lg text-sm md:text-base">And it needs to stop.</p>
            </div>
          </div>
        </motion.div>

        {/* Features / Core Values */}
        <div className="relative">
          {/* Diagonal stripes background */}
          <DiagonalStripesBg />
          {/* Features decoration image */}
          <img src={featuresDecoImg} alt="" loading="lazy" className="absolute right-0 top-0 w-[400px] h-auto opacity-30 pointer-events-none z-0 hidden lg:block" style={{ transition: 'opacity 0.5s ease' }} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-2xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6 dark:text-glow leading-tight">
              Everything You Need <br className="hidden md:block" />to Run <span className="text-neutral-900 dark:text-white">Your Freelance Business</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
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
                  <div className="liquid-card p-4 md:p-8 hover:bg-neutral-200/50 dark:hover:bg-white/10 transition-colors h-full">
                    <div className="mb-3 md:mb-6 flex justify-center md:justify-start">
                      <IllustratedIcon icon={val.icon} size={48} />
                    </div>
                    <h3 className="text-base md:text-xl font-bold text-neutral-900 dark:text-white mb-2 md:mb-3 dark:text-glow text-center md:text-left">{val.title}</h3>
                    <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed text-center md:text-left">{val.desc}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { User, Shield, Play, IndianRupee, RotateCcw } from 'lucide-react';
import creditFlowBgImg from '@/assets/credit_flow_bg.png';

/* ─── Animated dashed connector (CSS keyframe in style tag) ─── */
const dashAnimStyle = `
@keyframes dashFlow {
  to { stroke-dashoffset: -20; }
}
.dash-flow {
  stroke-dasharray: 8 6;
  animation: dashFlow 1.2s linear infinite;
}
`;

/* ─── Flow Node ─── */
function FlowNode({
    icon: Icon,
    label,
    sublabel,
    borderColor,
    bgColor,
    pulse,
    delay,
}: {
    icon: typeof User;
    label: string;
    sublabel: string;
    borderColor: string;
    bgColor: string;
    pulse?: boolean;
    delay: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="flex flex-col items-center text-center relative"
        >
            <div
                className={`relative w-[72px] h-[72px] md:w-[84px] md:h-[84px] rounded-full flex items-center justify-center border-[3px] ${pulse ? 'animate-pulse shadow-[0_0_20px_rgba(79,127,255,0.4)]' : 'shadow-md'}`}
                style={{ background: bgColor, borderColor }}
            >
                <Icon size={32} className="text-white" strokeWidth={1.75} />
            </div>
            <p className="text-white font-semibold text-sm md:text-base mt-4">{label}</p>
            <p className="text-gray-400 text-xs mt-1 max-w-[130px] leading-tight">{sublabel}</p>
        </motion.div>
    );
}

/* ─── Arrow with label (horizontal) ─── */
function ArrowConnector({ label, color = '#4F7FFF', delay }: { label: string; color?: string; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay }}
        >
            <span className="text-[11px] font-medium text-gray-300 mb-1.5 whitespace-nowrap">{label}</span>
            <svg width="80" height="16" viewBox="0 0 80 16" className="hidden md:block">
                <line x1="0" y1="8" x2="70" y2="8" stroke={color} strokeWidth="2.5" className="dash-flow" />
                <polygon points="70,3 80,8 70,13" fill={color} />
            </svg>
            {/* Mobile: vertical arrow */}
            <svg width="16" height="40" viewBox="0 0 16 40" className="md:hidden">
                <line x1="8" y1="0" x2="8" y2="30" stroke={color} strokeWidth="2" className="dash-flow" />
                <polygon points="3,30 8,40 13,30" fill={color} />
            </svg>
        </motion.div >
    );
}

export default function CreditLockFlow() {
    return (
        <section className="py-20 md:py-32 relative z-10">
            <style>{dashAnimStyle}</style>
            <div className="max-w-6xl mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12 md:mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">How The Protection Works</h2>
                    <p className="text-gray-400 text-base md:text-lg">A system where nobody can cheat. Ever.</p>
                </motion.div>

                <div className="bg-[#0A0A0A] rounded-3xl p-6 md:p-12 relative overflow-hidden" style={{ border: '1px solid rgba(255, 255, 255, 0.025)' }}>
                    {/* Generated background */}
                    <img src={creditFlowBgImg} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover z-0" style={{ opacity: 0.2, filter: 'blur(1px)', transition: 'opacity 0.5s ease' }} />
                    {/* Desktop: original horizontal flow */}
                    <div className="hidden md:flex items-center justify-center gap-4">
                        <FlowNode icon={User} label="Client" sublabel="Adds credits to FlowLog" borderColor="rgba(255,255,255,0.4)" bgColor="rgba(255,255,255,0.15)" delay={0.1} />
                        <ArrowConnector label="Credits Locked 🔒" delay={0.2} />
                        <FlowNode icon={Shield} label="Escrow" sublabel="Money held safely" borderColor="rgba(79,127,255,0.8)" bgColor="rgba(79,127,255,0.3)" pulse delay={0.3} />
                        <ArrowConnector label="Work Begins" delay={0.4} />
                        <FlowNode icon={Play} label="Editor" sublabel="Delivers watermarked preview" borderColor="rgba(255,255,255,0.4)" bgColor="rgba(255,255,255,0.15)" delay={0.5} />

                        {/* Fork area */}
                        <div className="flex flex-col items-center gap-6 ml-4">
                            <div className="flex items-center gap-3">
                                <ArrowConnector label="Client Approves ✓" color="#22C55E" delay={0.6} />
                                <FlowNode icon={IndianRupee} label="Editor Paid" sublabel="Credits released instantly" borderColor="rgba(34,197,94,0.6)" bgColor="rgba(34,197,94,0.2)" delay={0.7} />
                            </div>
                            <div className="flex items-center gap-3">
                                <ArrowConnector label="Client Rejects ✗" color="#EF4444" delay={0.8} />
                                <FlowNode icon={RotateCcw} label="Client Refunded" sublabel="Credits return to client" borderColor="rgba(239,68,68,0.5)" bgColor="rgba(239,68,68,0.2)" delay={0.9} />
                            </div>
                        </div>
                    </div>

                    {/* Mobile: vertical stepper timeline */}
                    <div className="block md:hidden relative z-10">
                        {[
                            { num: '1', title: 'Client', desc: 'Locks credits upfront', bg: 'rgba(79,127,255,0.3)', border: 'rgba(79,127,255,0.5)' },
                            { num: '2', title: 'Escrow', desc: 'Money held safely by FlowLog', bg: 'rgba(79,127,255,0.3)', border: 'rgba(79,127,255,0.5)' },
                            { num: '3', title: 'Editor', desc: 'Delivers watermarked preview', bg: 'rgba(255,255,255,0.1)', border: 'rgba(255,255,255,0.3)' },
                        ].map((step, i) => (
                            <div key={i}>
                                <div className="flex gap-4 items-start">
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: step.bg, border: `2px solid ${step.border}` }}>
                                        {step.num}
                                    </div>
                                    <div className="flex-1 pt-1.5">
                                        <p className="text-white font-semibold text-sm">{step.title}</p>
                                        <p className="text-gray-400 text-xs mt-0.5">{step.desc}</p>
                                    </div>
                                </div>
                                <div className="ml-5 w-px h-6 border-l-2 border-dashed border-white/20" />
                            </div>
                        ))}
                        {/* Fork */}
                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: 'rgba(34,197,94,0.3)', border: '2px solid rgba(34,197,94,0.5)' }}>
                                ✓
                            </div>
                            <div className="flex-1 pt-1.5">
                                <p className="text-green-400 font-semibold text-sm">Approved</p>
                                <p className="text-gray-400 text-xs mt-0.5">Credits released to editor instantly</p>
                            </div>
                        </div>
                        <div className="ml-5 w-px h-4 border-l-2 border-dashed border-white/10" />
                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: 'rgba(239,68,68,0.3)', border: '2px solid rgba(239,68,68,0.5)' }}>
                                ✗
                            </div>
                            <div className="flex-1 pt-1.5">
                                <p className="text-red-400 font-semibold text-sm">Rejected</p>
                                <p className="text-gray-400 text-xs mt-0.5">Credits return to client</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

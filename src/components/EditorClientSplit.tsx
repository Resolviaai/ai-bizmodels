import { motion, AnimatePresence, useAnimation } from 'motion/react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { Lock, DollarSign, ClipboardList, Eye, Shield, RotateCcw, BarChart3 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import editorImg from '@/assets/editor_protection.png';
import clientImg from '@/assets/client_approval.png';

/* ═══════════════════════════════════════
   PHASE STATE MACHINE
   ═══════════════════════════════════════ */

const PHASES = ['idle', 'reviewing', 'approving', 'transferring', 'paid', 'reset'] as const;
type Phase = (typeof PHASES)[number];

const PHASE_DURATIONS: Record<Phase, number> = {
    idle: 1000,
    reviewing: 1500,
    approving: 800,
    transferring: 1000,
    paid: 2000,
    reset: 500,
};

function usePhaseLoop() {
    const [phase, setPhase] = useState<Phase>('idle');
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const pausedRef = useRef(false);

    const advance = useCallback(() => {
        if (pausedRef.current) return;
        const idx = PHASES.indexOf(phase);
        const next = PHASES[(idx + 1) % PHASES.length];
        setPhase(next);
    }, [phase]);

    useEffect(() => {
        timerRef.current = setTimeout(advance, PHASE_DURATIONS[phase]);
        return () => { if (timerRef.current) clearTimeout(timerRef.current); };
    }, [phase, advance]);

    // Pause when tab hidden
    useEffect(() => {
        const handler = () => {
            pausedRef.current = document.hidden;
            if (!document.hidden) advance();
        };
        document.addEventListener('visibilitychange', handler);
        return () => document.removeEventListener('visibilitychange', handler);
    }, [advance]);

    return phase;
}

/* ═══════════════════════════════════════
   BENEFIT ITEM (static)
   ═══════════════════════════════════════ */

function BenefitItem({ icon: Icon, title, desc, color }: { icon: LucideIcon; title: string; desc: string; color: string }) {
    return (
        <div className="flex gap-2.5 items-start">
            <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                    background: `linear-gradient(135deg, ${color}22, ${color}0D)`,
                    border: `1px solid ${color}40`,
                }}
            >
                <Icon size={16} color={color} strokeWidth={1.8} />
            </div>
            <div>
                <p className="text-white font-semibold text-[13px]">{title}</p>
                <p className="text-gray-500 text-[11px] leading-relaxed">{desc}</p>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════
   COUNTING ANIMATION HOOK
   ═══════════════════════════════════════ */

function useCountUp(from: number, to: number, active: boolean, duration = 800) {
    const [value, setValue] = useState(from);
    const rafRef = useRef<number>(0);

    useEffect(() => {
        if (!active) { setValue(from); return; }
        const start = performance.now();
        const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(from + (to - from) * eased));
            if (progress < 1) rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafRef.current);
    }, [active, from, to, duration]);

    return value;
}

/* ═══════════════════════════════════════
   ANIMATED EDITOR MOCKUP
   ═══════════════════════════════════════ */

function AnimatedEditorMockup({ phase, earningsRef }: { phase: Phase; earningsRef: React.RefObject<HTMLParagraphElement | null> }) {
    const isPaid = phase === 'paid';
    const isReset = phase === 'reset';
    const earnings = useCountUp(48500, 56500, isPaid, 800);
    const showApproved = isPaid;

    // Card success glow
    const glowShadow = isPaid ? '0 0 30px rgba(34,197,94,0.15)' : 'none';

    return (
        <div
            data-navbar="light"
            className="bg-[#F9F9FA] rounded-xl p-4 mt-6 shadow-2xl text-gray-900 transition-shadow duration-400"
            style={{ fontFamily: "'Inter', sans-serif", boxShadow: glowShadow, willChange: 'transform' }}
        >
            <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold text-gray-700">Your Projects</p>
                {/* Credits Locked badge — pulses during idle, flashes green during paid */}
                <motion.span
                    className="text-[9px] px-2 py-0.5 rounded-full font-semibold"
                    animate={
                        isPaid
                            ? { scale: [1, 1.08, 1], backgroundColor: ['rgba(79,127,255,0.15)', 'rgba(34,197,94,0.25)', 'rgba(79,127,255,0.15)'] }
                            : phase === 'idle' || phase === 'reviewing'
                                ? { scale: [1, 1.04, 1] }
                                : { scale: 1 }
                    }
                    transition={isPaid ? { duration: 0.6 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ color: '#4F7FFF', backgroundColor: 'rgba(79,127,255,0.15)' }}
                >
                    Credits Locked 🔒
                </motion.span>
            </div>

            {/* YouTube Intro row */}
            <motion.div
                className="flex items-center gap-2 py-2 border-t border-gray-100"
                animate={{
                    backgroundColor: phase === 'reviewing' ? 'rgba(79,127,255,0.06)' : 'rgba(0,0,0,0)',
                }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-8 h-8 rounded bg-gray-200 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-semibold text-gray-800 truncate">YouTube Intro - Oct</p>
                    <AnimatePresence mode="wait">
                        {showApproved ? (
                            <motion.span
                                key="approved"
                                initial={{ y: 10, opacity: 0, scale: 0.8 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                exit={{ y: -10, opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.2 }}
                                className="text-[8px] font-semibold px-1.5 py-0.5 rounded-full bg-green-500/20 text-green-600 inline-block"
                            >
                                Approved
                            </motion.span>
                        ) : (
                            <motion.span
                                key="review"
                                initial={{ y: 10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -10, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="text-[8px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-600 inline-block"
                            >
                                In Review
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>
                <p className="text-[10px] font-bold text-gray-700">₹8,000</p>
            </motion.div>

            {/* Podcast row — always approved */}
            <div className="flex items-center gap-2 py-2 border-t border-gray-100">
                <div className="w-8 h-8 rounded bg-gray-200 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-semibold text-gray-800 truncate">Podcast Edit - Ep 14</p>
                    <span className="text-[8px] font-semibold px-1.5 py-0.5 rounded-full bg-green-500/20 text-green-600">Approved</span>
                </div>
                <p className="text-[10px] font-bold text-gray-700">₹12,000</p>
            </div>

            {/* Protected Earnings */}
            <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                <p className="text-[10px] text-gray-500">Protected Earnings</p>
                <motion.p
                    ref={earningsRef}
                    className="text-sm font-bold"
                    animate={{ color: isPaid ? ['#111827', '#22C55E', '#111827'] : '#111827' }}
                    transition={{ duration: 0.8 }}
                >
                    ₹{(isPaid ? earnings : isReset ? 48500 : 48500).toLocaleString('en-IN')}
                </motion.p>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════
   ANIMATED CLIENT MOCKUP
   ═══════════════════════════════════════ */

function AnimatedClientMockup({ phase, escrowRef }: { phase: Phase; escrowRef: React.RefObject<HTMLParagraphElement | null> }) {
    const isReviewing = phase === 'reviewing';
    const isApproving = phase === 'approving';
    const isTransferring = phase === 'transferring';
    const isPaid = phase === 'paid';
    const isReset = phase === 'reset';
    const showApproved = isApproving || isTransferring || isPaid;
    const escrowVisible = !isTransferring && !isPaid;

    return (
        <div data-navbar="light" className="bg-[#F9F9FA] rounded-xl p-4 mt-6 shadow-2xl text-gray-900" style={{ fontFamily: "'Inter', sans-serif", willChange: 'transform' }}>
            <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold text-gray-700">Review Delivery</p>
                {/* Ready for Review / Approved badge */}
                <AnimatePresence mode="wait">
                    {showApproved ? (
                        <motion.span
                            key="approved"
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -10, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-[9px] px-2 py-0.5 rounded-full bg-green-500/15 text-green-600 font-semibold"
                        >
                            Approved ✓
                        </motion.span>
                    ) : (
                        <motion.span
                            key="review"
                            initial={{ y: 10, opacity: 0 }}
                            animate={{
                                y: 0,
                                opacity: 1,
                                backgroundColor: isReviewing ? 'rgba(245,158,11,0.25)' : 'rgba(245,158,11,0.15)',
                            }}
                            exit={{ y: -10, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-[9px] px-2 py-0.5 rounded-full text-amber-600 font-semibold"
                            style={{ backgroundColor: 'rgba(245,158,11,0.15)' }}
                        >
                            Ready for Review
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            {/* Video preview area */}
            <motion.div
                className="w-full h-20 rounded-lg bg-gray-200 flex items-center justify-center mb-3 relative overflow-hidden"
                animate={{
                    boxShadow: isReviewing
                        ? ['0 0 0px rgba(79,127,255,0)', '0 0 12px rgba(79,127,255,0.4)', '0 0 0px rgba(79,127,255,0)']
                        : '0 0 0px rgba(79,127,255,0)',
                }}
                transition={isReviewing ? { duration: 0.8, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 }}
            >
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.svg
                        width="32" height="32" viewBox="0 0 24 24" fill="none"
                        animate={isReviewing ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                        transition={isReviewing ? { duration: 0.6, ease: 'easeInOut' } : {}}
                    >
                        <polygon points="5,3 19,12 5,21" fill="#4F7FFF" />
                    </motion.svg>
                </div>
                <p className="absolute text-gray-400/30 text-sm font-bold rotate-[-15deg] select-none">WATERMARKED PREVIEW</p>
            </motion.div>

            <p className="text-[10px] font-semibold text-gray-800 mb-1">YouTube Intro - Oct Batch</p>
            <p className="text-[9px] text-gray-500 mb-3">By Editor: Rohit M.</p>

            {/* Action buttons */}
            <div className="flex gap-2 mb-3">
                <div className="flex-1 relative overflow-hidden rounded-lg">
                    <motion.button
                        className="w-full text-[10px] font-semibold py-2 rounded-lg bg-green-500 text-white relative z-10"
                        animate={
                            isApproving
                                ? { scale: [1, 0.94, 1.04, 1], backgroundColor: ['#22C55E', '#4ADE80', '#22C55E'] }
                                : { scale: 1 }
                        }
                        transition={isApproving ? { duration: 0.3 } : {}}
                    >
                        Approve ✓
                    </motion.button>
                    {/* Ripple effect */}
                    <AnimatePresence>
                        {isApproving && (
                            <motion.div
                                className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
                                initial={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <motion.div
                                    className="w-8 h-8 rounded-full"
                                    style={{ backgroundColor: 'rgba(34,197,94,0.4)' }}
                                    initial={{ scale: 0, opacity: 0.6 }}
                                    animate={{ scale: 3, opacity: 0 }}
                                    transition={{ duration: 0.6, ease: 'easeOut' }}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                <button className="flex-1 text-[10px] font-semibold py-2 rounded-lg bg-gray-200 text-gray-600">Request Changes</button>
            </div>

            {/* In Escrow */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <p className="text-[10px] text-gray-500">In Escrow</p>
                <motion.p
                    ref={escrowRef}
                    className="text-[10px] font-bold text-[#4F7FFF]"
                    animate={{
                        opacity: escrowVisible ? 1 : 0,
                        x: escrowVisible ? 0 : -8,
                    }}
                    transition={{ duration: 0.3 }}
                >
                    ₹8,000 🔒
                </motion.p>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════
   FLYING TRANSFER TOKEN
   ═══════════════════════════════════════ */

function TransferToken({
    containerRef,
    escrowRef,
    earningsRef,
}: {
    containerRef: React.RefObject<HTMLDivElement | null>;
    escrowRef: React.RefObject<HTMLParagraphElement | null>;
    earningsRef: React.RefObject<HTMLParagraphElement | null>;
}) {
    const calculateTokenPath = useCallback(() => {
        if (!escrowRef.current || !earningsRef.current || !containerRef.current) return null;

        const containerRect = containerRef.current.getBoundingClientRect();
        const startRect = escrowRef.current.getBoundingClientRect();
        const endRect = earningsRef.current.getBoundingClientRect();

        // Positions relative to container, not viewport
        const startX = startRect.left - containerRect.left + startRect.width / 2;
        const startY = startRect.top - containerRect.top + startRect.height / 2;
        const endX = endRect.left - containerRect.left + endRect.width / 2;
        const endY = endRect.top - containerRect.top + endRect.height / 2;

        return { startX, startY, endX, endY };
    }, [escrowRef, earningsRef, containerRef]);

    const [coords, setCoords] = useState<{ startX: number; startY: number; endX: number; endY: number } | null>(null);

    useEffect(() => {
        setCoords(calculateTokenPath());

        const handleResize = () => {
            setCoords(calculateTokenPath());
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [calculateTokenPath]);

    if (!coords) return null;

    return (
        <motion.div
            className="absolute z-50 px-3 py-1 rounded-full bg-green-500 text-white text-xs font-bold shadow-lg pointer-events-none"
            style={{ left: 0, top: 0 }}
            initial={{
                x: coords.startX - 30,
                y: coords.startY - 12,
                opacity: 1,
                scale: 1,
            }}
            animate={{
                x: [coords.startX - 30, (coords.startX + coords.endX) / 2 - 30, coords.endX - 30],
                y: [coords.startY - 12, Math.min(coords.startY, coords.endY) - 50, coords.endY - 12],
                opacity: [1, 1, 0],
                scale: [1, 1, 0.8],
            }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
            ₹8,000 💸
        </motion.div>
    );
}

/* ═══════════════════════════════════════
   CONNECTOR LINE BETWEEN CARDS
   ═══════════════════════════════════════ */

function ConnectorLine({ phase }: { phase: Phase }) {
    const isTransferring = phase === 'transferring';
    return (
        <div className="hidden md:flex absolute inset-y-0 left-1/2 -translate-x-1/2 w-px items-center justify-center z-20 pointer-events-none">
            <svg width="2" height="120" className="overflow-visible">
                <motion.line
                    x1="1" y1="0" x2="1" y2="120"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    animate={{
                        stroke: isTransferring
                            ? ['rgba(255,255,255,0.1)', 'rgba(34,197,94,0.6)', 'rgba(255,255,255,0.1)']
                            : 'rgba(255,255,255,0.1)',
                    }}
                    transition={isTransferring ? { duration: 0.8, ease: 'easeInOut' } : { duration: 0.4 }}
                />
                <motion.line
                    x1="1" y1="0" x2="1" y2="120"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    strokeDashoffset={0}
                    stroke="transparent"
                    animate={{ strokeDashoffset: [0, -24] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
            </svg>
        </div>
    );
}

/* ═══════════════════════════════════════
   MOBILE CHECK
   ═══════════════════════════════════════ */

function useIsMobile() {
    const [mobile, setMobile] = useState(false);
    useEffect(() => {
        const check = () => setMobile(window.innerWidth < 768); // Matches Tailwind md
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);
    return mobile;
}

/* ═══════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════ */

export default function EditorClientSplit() {
    const phase = usePhaseLoop();
    const isMobile = useIsMobile();

    // Refs for transfer token positioning
    const containerRef = useRef<HTMLDivElement>(null);
    const escrowRef = useRef<HTMLParagraphElement>(null);
    const earningsRef = useRef<HTMLParagraphElement>(null);

    // Float controls — pause during active phases
    const leftFloat = useAnimation();
    const rightFloat = useAnimation();
    const shouldFloat = phase === 'idle' || phase === 'reviewing' || phase === 'reset';

    useEffect(() => {
        if (shouldFloat) {
            leftFloat.start({ y: [0, -6, 0], transition: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0 } });
            rightFloat.start({ y: [0, -6, 0], transition: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 } });
        } else {
            leftFloat.start({ y: 0, transition: { duration: 0.3 } });
            rightFloat.start({ y: 0, transition: { duration: 0.3 } });
        }
    }, [shouldFloat, leftFloat, rightFloat]);



    const showToken = phase === 'transferring' && !isMobile;

    return (
        <section className="py-16 md:py-20 relative z-10">
            <div className="max-w-5xl mx-auto px-4 md:px-6 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-10 md:mb-14"
                >
                    <h2 className="text-2xl md:text-4xl font-bold text-white mb-3">Built For Both Sides</h2>
                    <p className="text-gray-400 text-sm md:text-base">Finally a platform where editors and clients both win.</p>
                </motion.div>

                <div
                    ref={containerRef}
                    className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 relative w-full"
                >
                    {/* Connector line between cards */}
                    <div className="absolute hidden md:block left-1/2 top-0 bottom-0 -translate-x-1/2 w-px z-20 pointer-events-none">
                        <ConnectorLine phase={phase} />
                    </div>

                    {/* Flying transfer token */}
                    <AnimatePresence>
                        {showToken && (
                            <TransferToken
                                containerRef={containerRef}
                                escrowRef={escrowRef}
                                earningsRef={earningsRef}
                            />
                        )}
                    </AnimatePresence>

                    {/* ─── Editor Card ─── */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="rounded-3xl p-5 md:p-6 relative overflow-hidden flex flex-col"
                        style={{
                            background: 'linear-gradient(135deg, #0A0A1A, #0F1535)',
                            border: '1px solid rgba(79,127,255,0.3)',
                            width: '100%',
                            minWidth: 0,
                            overflow: 'hidden'
                        }}
                    >
                        <motion.div animate={leftFloat} style={{ willChange: 'transform' }}>
                            <span className="inline-flex items-center gap-1.5 text-[10px] md:text-xs font-semibold px-2.5 py-1 rounded-full bg-[#4F7FFF]/20 text-[#4F7FFF] mb-3">
                                ✏️ Editor View
                            </span>
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-1.5">You're Protected. Always.</h3>
                            <p className="text-gray-400 text-[13px] md:text-sm mb-4">No more hoping clients pay. Your work is locked until they do.</p>

                            <img src={editorImg} alt="Editor protection" loading="lazy" className="w-full h-32 md:h-40 object-cover rounded-xl mb-5" style={{ transition: 'opacity 0.5s ease' }} />

                            <div className="space-y-3">
                                <BenefitItem icon={Lock} title="Zero theft risk" desc="Client can't download until payment clears." color="#4F7FFF" />
                                <BenefitItem icon={DollarSign} title="Get paid on approval" desc="Credits release the moment they click approve." color="#4F7FFF" />
                                <BenefitItem icon={ClipboardList} title="Full project history" desc="Every revision, every message, all logged." color="#4F7FFF" />
                                <BenefitItem icon={Eye} title="Preview delivery" desc="Deliver watermarked previews. Safe always." color="#4F7FFF" />
                            </div>

                            <div className="mt-auto">
                                <AnimatedEditorMockup phase={phase} earningsRef={earningsRef} />
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* ─── Client Card ─── */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="rounded-3xl p-5 md:p-6 relative overflow-hidden flex flex-col"
                        style={{
                            background: 'linear-gradient(135deg, #0A1A0A, #0F3515)',
                            border: '1px solid rgba(34,197,94,0.3)',
                            width: '100%',
                            minWidth: 0,
                            overflow: 'hidden'
                        }}
                    >
                        <motion.div animate={rightFloat} style={{ willChange: 'transform' }}>
                            <span className="inline-flex items-center gap-1.5 text-[10px] md:text-xs font-semibold px-2.5 py-1 rounded-full bg-green-500/20 text-green-400 mb-3">
                                🎬 Client View
                            </span>
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-1.5">Pay With Confidence.</h3>
                            <p className="text-gray-400 text-[13px] md:text-sm mb-4">Your money stays locked until you approve. You're always in control.</p>

                            <img src={clientImg} alt="Client approval" loading="lazy" className="w-full h-32 md:h-40 object-cover rounded-xl mb-5" style={{ transition: 'opacity 0.5s ease' }} />

                            <div className="space-y-3">
                                <BenefitItem icon={Shield} title="Only pay for what you approve" desc="Credits locked. Released on your say." color="#22C55E" />
                                <BenefitItem icon={Eye} title="Review before releasing payment" desc="Watch the full preview before deciding." color="#22C55E" />
                                <BenefitItem icon={RotateCcw} title="Rejection? Get refunded" desc="Not happy? Credits return instantly." color="#22C55E" />
                                <BenefitItem icon={BarChart3} title="Clear payment history" desc="See exactly what each credit batch covers." color="#22C55E" />
                            </div>

                            <div className="mt-auto">
                                <AnimatedClientMockup phase={phase} escrowRef={escrowRef} />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

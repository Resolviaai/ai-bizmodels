import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import heroBackgroundImg from '@/assets/hero_background.png';

/* ─── Floating Particles ─── */
function Particles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animId: number;
        const particles: { x: number; y: number; r: number; vx: number; vy: number; o: number }[] = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.5 + 0.5,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                o: Math.random() * 0.25 + 0.05,
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${p.o})`;
                ctx.fill();
            }
            animId = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
}

/* ─── FlowLog Logo SVG ─── */
function FlowLogLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
    const h = size === 'sm' ? 20 : 28;
    return (
        <span className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 32 32" fill="none" style={{ height: h, width: h }}>
                <rect x="6" y="5" width="20" height="3" rx="1.5" fill="white" />
                <rect x="6" y="11" width="20" height="3" rx="1.5" fill="white" />
                <rect x="6" y="17" width="14" height="3" rx="1.5" fill="white" />
                <path d="M6 23.5C6 23.5 12 23.5 16 21C20 18.5 26 20 26 24" stroke="#4F7FFF" strokeWidth="3" strokeLinecap="round" fill="none" />
            </svg>
            <span className={`font-bold tracking-tight ${size === 'sm' ? 'text-base' : 'text-xl'}`}>
                <span className="text-white">Flow</span>
                <span className="text-[#4F7FFF]">Log</span>
            </span>
        </span>
    );
}

/* ─── Floating Navbar ─── */
function FloatingNavbar() {
    const [navbarDark, setNavbarDark] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        // Track how many light sections are currently intersecting navbar zone
        const lightSections = new Set<Element>();

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        lightSections.add(entry.target);
                    } else {
                        lightSections.delete(entry.target);
                    }
                });
                // Go dark if ANY light section is behind the navbar
                setNavbarDark(lightSections.size > 0);
            },
            {
                // rootMargin defines the detection zone (top 10% of viewport)
                rootMargin: '-64px 0px -90% 0px',
                threshold: 0,
            }
        );

        // Observe all light-background elements
        document
            .querySelectorAll('[data-navbar="light"]')
            .forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const links = ['Home', 'How it Works', 'Features', 'Pricing'];

    const scrollToWaitlist = (e: React.MouseEvent) => {
        e.preventDefault();
        setMobileOpen(false);
        document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.nav
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl"
        >
            <motion.div
                className="flex items-center justify-between px-4 py-2.5 lg:px-5 lg:py-3 rounded-full border"
                animate={{
                    backgroundColor: navbarDark ? 'rgba(10, 10, 10, 0.75)' : 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: navbarDark ? 'blur(24px)' : 'blur(12px)',
                    borderColor: navbarDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.08)',
                    boxShadow: navbarDark ? '0 4px 30px rgba(0,0,0,0.3)' : 'none'
                }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
                <FlowLogLogo size="md" />
                <div className="hidden lg:flex items-center gap-6">
                    {links.map((l) => (
                        <a
                            key={l}
                            href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                            className="text-sm text-white transition-colors font-medium"
                            style={{
                                fontFamily: "'Inter Tight', 'Inter', sans-serif",
                                color: '#FFFFFF',
                                textShadow: '0 1px 4px rgba(0,0,0,0.5)'
                            }}
                        >
                            {l}
                        </a>
                    ))}
                </div>
                <div className="hidden lg:flex items-center gap-3">
                    <button
                        className="text-sm text-white transition-colors font-medium px-4 py-2"
                        style={{ color: '#FFFFFF', textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
                    >
                        Log In
                    </button>
                    <a
                        href="#waitlist"
                        onClick={scrollToWaitlist}
                        className="text-sm font-semibold bg-[#4F7FFF] text-white px-5 py-2 rounded-full hover:bg-[#6B93FF] hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(79,127,255,0.4)]"
                        style={{ fontFamily: "'Cabin', sans-serif" }}
                    >
                        Join Waitlist
                    </a>
                </div>
                {/* Mobile: Join Waitlist + Hamburger */}
                <div className="flex lg:hidden items-center gap-2">
                    <a
                        href="#waitlist"
                        onClick={scrollToWaitlist}
                        className="text-sm font-semibold bg-[#4F7FFF] text-white px-4 py-2 rounded-full min-h-[44px] flex items-center"
                        style={{ fontFamily: "'Cabin', sans-serif" }}
                    >
                        Join Waitlist
                    </a>
                    <button
                        className="text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                        )}
                    </button>
                </div>
            </motion.div>
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 top-0 left-0 w-screen h-screen bg-black/95 backdrop-blur-xl z-[100] flex flex-col items-center justify-center gap-2 lg:hidden"
                    >
                        {/* Close button */}
                        <button
                            className="absolute top-6 right-6 text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                            onClick={() => setMobileOpen(false)}
                            aria-label="Close menu"
                        >
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
                        </button>
                        {links.map((l) => (
                            <a
                                key={l}
                                href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                                className="text-xl text-white/80 hover:text-white transition-colors font-semibold py-4 w-full text-center min-h-[48px] flex items-center justify-center"
                                onClick={() => setMobileOpen(false)}
                            >
                                {l}
                            </a>
                        ))}
                        <hr className="border-white/10 w-32 my-2" />
                        <button className="text-lg text-white/60 hover:text-white transition-colors font-medium py-4 min-h-[48px]">
                            Log In
                        </button>
                        <a
                            href="#waitlist"
                            onClick={scrollToWaitlist}
                            className="text-lg font-semibold bg-[#4F7FFF] text-white px-8 py-4 rounded-full text-center hover:bg-[#6B93FF] transition-all mt-4 min-h-[48px] flex items-center justify-center"
                            style={{ fontFamily: "'Cabin', sans-serif" }}
                        >
                            Join Waitlist
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}

/* ═══════════════════════════════════════
   ANIMATED DASHBOARD PREVIEW
   ═══════════════════════════════════════ */

function DashboardPreview() {
    const dashRef = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);
    const [entranceDone, setEntranceDone] = useState(false);
    const [activityTick, setActivityTick] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const pausedRef = useRef(false);

    /* — Activity loop state — */
    const [rowHighlight, setRowHighlight] = useState(-1);
    const [showRevBadge, setShowRevBadge] = useState(false);
    const [pendingPulse, setPendingPulse] = useState(false);
    const [showNotifDot, setShowNotifDot] = useState(false);
    const [earningsBump, setEarningsBump] = useState(false);
    const [shimmerRow, setShimmerRow] = useState(-1);
    const [creditsPulse, setCreditsPulse] = useState(false);
    const [badgePulse, setBadgePulse] = useState(false);
    const [searchTyping, setSearchTyping] = useState('');
    const [activeProjects, setActiveProjects] = useState(12);
    const [showPlusOne, setShowPlusOne] = useState(false);

    /* — Counting state for entrance — */
    const [countActive, setCountActive] = useState(0);
    const [countPending, setCountPending] = useState(0);
    const [countEarnings, setCountEarnings] = useState(0);
    const [bar1, setBar1] = useState(0);
    const [bar2, setBar2] = useState(0);
    const [bar3, setBar3] = useState(0);

    // Mobile check
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    // InView detection
    useEffect(() => {
        const el = dashRef.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
            { threshold: 0.15 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    // Entrance counting animations
    useEffect(() => {
        if (!inView) return;
        const dur = 1200;
        const start = performance.now();
        let raf: number;
        const tick = (now: number) => {
            const elapsed = now - start;
            const p = Math.min(elapsed / dur, 1);
            const ease = (v: number) => 1 - Math.pow(1 - v, 3);
            setCountActive(Math.round(12 * ease(Math.min(p / 0.83, 1))));
            setCountPending(Math.round(4 * ease(Math.min(p / 0.5, 1))));
            setCountEarnings(Math.round(48500 * ease(p)));
            const bp = Math.max(0, elapsed - 100) / 800;
            setBar1(Math.min(bp, 1) * 75);
            setBar2(Math.min(Math.max(0, bp - 0.12), 1) * 55);
            setBar3(Math.min(Math.max(0, bp - 0.25), 1) * 85);
            if (p < 1) raf = requestAnimationFrame(tick);
            else setTimeout(() => setEntranceDone(true), 300);
        };
        const delayId = setTimeout(() => { raf = requestAnimationFrame(tick); }, 600);
        return () => { clearTimeout(delayId); cancelAnimationFrame(raf); };
    }, [inView]);

    // Visibility API
    useEffect(() => {
        const handler = () => { pausedRef.current = document.hidden; };
        document.addEventListener('visibilitychange', handler);
        return () => document.removeEventListener('visibilitychange', handler);
    }, []);

    // Activity loop timer
    useEffect(() => {
        if (!entranceDone || isMobile) return;
        const id = setInterval(() => {
            if (!pausedRef.current) setActivityTick(t => t + 1);
        }, 500);
        return () => clearInterval(id);
    }, [entranceDone, isMobile]);

    // Activity event scheduler (8s = 16 ticks)
    useEffect(() => {
        if (!entranceDone || isMobile) return;
        const pos = activityTick % 16;
        if (pos === 2) { setRowHighlight(0); setTimeout(() => setRowHighlight(-1), 600); }
        if (pos === 4) { setShowRevBadge(true); setTimeout(() => setShowRevBadge(false), 600); }
        if (pos === 6) { setPendingPulse(true); setTimeout(() => setPendingPulse(false), 400); }
        if (pos === 7) { setShowNotifDot(true); setTimeout(() => setShowNotifDot(false), 1500); }
        if (pos === 8) { setEarningsBump(true); setTimeout(() => setEarningsBump(false), 1500); }
        if (pos === 9) { setShimmerRow(3); setTimeout(() => setShimmerRow(-1), 800); }
        if (pos === 11) { setCreditsPulse(true); setTimeout(() => setCreditsPulse(false), 1000); }
        if (pos === 12) { setBadgePulse(true); setTimeout(() => setBadgePulse(false), 600); }
        if (pos === 14) {
            const text = 'YouTube I...';
            let i = 0;
            const typeId = setInterval(() => {
                i++;
                if (i <= text.length) setSearchTyping(text.slice(0, i));
                else { clearInterval(typeId); setTimeout(() => setSearchTyping(''), 400); }
            }, 50);
        }
        if (pos === 15) {
            setActiveProjects(13); setShowPlusOne(true);
            setTimeout(() => { setActiveProjects(12); setShowPlusOne(false); }, 500);
        }
    }, [activityTick, entranceDone, isMobile]);

    const projects = [
        { name: 'YouTube I...', client: 'Arjun M.', status: 'In Review', statusColor: 'bg-amber-500/20 text-amber-400', rev: '2/3', amount: '₹8,000' },
        { name: 'Instagra...', client: 'Priya S.', status: 'Approved', statusColor: 'bg-green-500/20 text-green-400', rev: '3/3', amount: '₹5,500' },
        { name: 'Podcas...', client: 'Rohan K.', status: 'In Progress', statusColor: 'bg-[#4F7FFF]/20 text-[#4F7FFF]', rev: '1/2', amount: '₹12,000' },
        { name: 'Shorts Ba...', client: 'Meera D.', status: 'In Review', statusColor: 'bg-amber-500/20 text-amber-400', rev: '2/4', amount: '₹6,000' },
    ];
    const batches = [
        { name: 'October Batch', client: 'Arjun M.', amount: '₹24,000', status: 'Credits Locked 🔒', statusColor: 'bg-[#4F7FFF]/15 text-[#4F7FFF]', videos: '4 videos' },
        { name: 'November Batch', client: 'Priya S.', amount: '₹18,000', status: 'Released ✓', statusColor: 'bg-green-500/15 text-green-400', videos: '3 videos' },
    ];
    const sidebarIcons = [
        <path key="dash" d="M3 9h4V3H3v6zm0 8h4v-6H3v6zm6 0h4v-6H9v6zm6 0h4v-6h-4v6zm-6-8h4V3H9v6zm6-6v6h4V3h-4z" />,
        <path key="proj" d="M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z" />,
        <path key="cli" d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />,
        <path key="pay" d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />,
        <path key="rev" d="M7.11 8.53L5.7 7.11C4.8 8.27 4.24 9.61 4.07 11h2.02c.14-.87.49-1.72 1.02-2.47zM6.09 13H4.07c.17 1.39.72 2.73 1.62 3.89l1.41-1.42c-.52-.75-.87-1.59-1.01-2.47zm1.01 5.32c1.16.9 2.51 1.44 3.9 1.61V17.9c-.87-.15-1.71-.49-2.46-1.03L7.1 18.32zM13 4.07V1L8.45 5.55 13 10V6.09c2.84.48 5 2.94 5 5.91s-2.16 5.43-5 5.91v2.02c3.95-.49 7-3.85 7-7.93s-3.05-7.44-7-7.93z" />,
        <path key="set" d="M19.14 12.94a7.07 7.07 0 000-1.88l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96a7.04 7.04 0 00-1.62-.94l-.36-2.54a.48.48 0 00-.48-.41h-3.84a.48.48 0 00-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87a.48.48 0 00.12.61l2.03 1.58a7.07 7.07 0 000 1.88l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.36 1.03.7 1.62.94l.36 2.54c.05.24.26.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1115.6 12 3.61 3.61 0 0112 15.6z" />,
    ];

    /* Entrance helpers */
    const eY = (delayMs: number) => ({
        initial: { opacity: 0, y: 15 },
        animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 },
        transition: { duration: 0.5, delay: delayMs / 1000, ease: [0.16, 1, 0.3, 1] as number[] },
    });
    const eX = (delayMs: number, fromLeft = true) => ({
        initial: { opacity: 0, x: fromLeft ? -30 : 30 },
        animate: inView ? { opacity: 1, x: 0 } : { opacity: 0, x: fromLeft ? -30 : 30 },
        transition: { duration: 0.5, delay: delayMs / 1000, ease: [0.16, 1, 0.3, 1] as number[] },
    });

    const earningsDisplay = earningsBump ? '₹49,000' : `₹${countEarnings.toLocaleString('en-IN')}`;

    return (
        <motion.div
            ref={dashRef}
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.94 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 md:mt-24 w-full max-w-6xl mx-auto px-4"
            style={{ perspective: '1200px', willChange: 'transform' }}
        >
            <motion.div
                data-navbar="light"
                className="relative rounded-2xl overflow-hidden bg-[#F9F9FA]"
                animate={{
                    boxShadow: [
                        '0 0 0 1px rgba(79,127,255,0.2), 0 40px 80px rgba(0,0,0,0.6), 0 0 40px rgba(79,127,255,0.2)',
                        '0 0 0 1px rgba(79,127,255,0.2), 0 40px 80px rgba(0,0,0,0.6), 0 0 60px rgba(79,127,255,0.35)',
                        '0 0 0 1px rgba(79,127,255,0.2), 0 40px 80px rgba(0,0,0,0.6), 0 0 40px rgba(79,127,255,0.2)',
                    ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                    border: '1px solid rgba(255,255,255,0.12)',
                    transform: 'rotateX(6deg)',
                    transformOrigin: 'center bottom',
                }}
            >
                {/* Live Preview badge */}
                <motion.div
                    {...eY(1200)}
                    className="absolute top-3 right-3 z-30 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/20 border border-green-500/30"
                >
                    <motion.span
                        className="w-2 h-2 rounded-full bg-green-400"
                        animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="text-green-400 text-[10px] font-semibold">Live Preview</span>
                </motion.div>

                {/* Browser Chrome */}
                <div className="flex items-center gap-3 px-4 py-2.5 bg-[#E8E8E8] border-b border-gray-300">
                    <div className="flex gap-1.5">
                        <span className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
                        <span className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
                        <span className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
                    </div>
                    <div className="flex-1 flex justify-center">
                        <span className="bg-white rounded text-[10px] text-gray-400 px-3 py-0.5 font-medium">app.flowlog.io</span>
                    </div>
                    <div className="w-12" />
                </div>

                {/* Dashboard Shell */}
                <div className="bg-[#F9F9FA] text-gray-900 overflow-hidden" style={{ fontFamily: "'Inter Tight', 'Inter', sans-serif" }}>
                    {/* Top Bar */}
                    <div className="flex items-center justify-between px-4 md:px-6 py-3 bg-white border-b border-gray-200">
                        <div className="flex items-center gap-3">
                            <FlowLogLogo size="sm" />
                            <span className="text-xs text-gray-400 hidden sm:block">/ Dashboard</span>
                        </div>
                        <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-1.5 w-64 relative">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                            <span className="text-xs text-gray-400 ml-2">{searchTyping || 'Search projects...'}</span>
                            {searchTyping && (
                                <motion.span
                                    className="inline-block w-px h-3 bg-gray-600 ml-0.5"
                                    animate={{ opacity: [1, 0, 1] }}
                                    transition={{ duration: 0.8, repeat: Infinity }}
                                />
                            )}
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center relative">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" /></svg>
                                <AnimatePresence>
                                    {showNotifDot && (
                                        <motion.span
                                            className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 border border-white"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            exit={{ scale: 0 }}
                                            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                                        />
                                    )}
                                </AnimatePresence>
                            </div>
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4F7FFF] to-[#7B5FFF] text-white text-[10px] font-bold flex items-center justify-center">R</div>
                        </div>
                    </div>

                    <div className="flex">
                        {/* Sidebar */}
                        <div className="hidden md:flex flex-col items-center gap-1 py-4 px-2 bg-white border-r border-gray-200 w-14">
                            {sidebarIcons.map((icon, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${i === 0 ? 'bg-[#4F7FFF]/10' : 'hover:bg-gray-100'}`}
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill={i === 0 ? '#4F7FFF' : '#888'}>{icon}</svg>
                                </motion.div>
                            ))}
                        </div>

                        {/* Main Content */}
                        <div className="flex-1 p-3 md:p-5 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 min-h-[320px] md:min-h-[400px]">
                            {/* Column 1 – Stats */}
                            <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-visible scrollbar-hide">
                                {/* Active Projects */}
                                <motion.div {...eX(400)} whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(79,127,255,0.15)' }} className="min-w-[200px] md:min-w-0 bg-white rounded-xl p-4 border border-gray-100 shadow-sm transition-shadow">
                                    <p className="text-[11px] text-gray-400 font-medium mb-1">Active Projects</p>
                                    <div className="relative inline-block">
                                        <motion.p className="text-2xl font-bold text-gray-900" animate={showPlusOne ? { scale: [1, 1.1, 1] } : {}} transition={{ duration: 0.3 }}>
                                            {activeProjects === 12 ? countActive : activeProjects}
                                        </motion.p>
                                        <AnimatePresence>
                                            {showPlusOne && (
                                                <motion.span className="absolute -right-6 top-0 text-[10px] font-bold text-green-500" initial={{ y: 0, opacity: 1 }} animate={{ y: -20, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>+1</motion.span>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    <p className="text-[10px] text-green-500 font-medium mt-1">+3 this week</p>
                                    <div className="mt-3 space-y-1.5">
                                        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden"><div className="h-full bg-[#4F7FFF] rounded-full transition-all duration-700" style={{ width: `${bar1}%` }} /></div>
                                        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden"><div className="h-full bg-[#4F7FFF]/60 rounded-full transition-all duration-700" style={{ width: `${bar2}%` }} /></div>
                                        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden"><div className="h-full bg-green-400 rounded-full transition-all duration-700" style={{ width: `${bar3}%` }} /></div>
                                    </div>
                                </motion.div>

                                {/* Pending Approvals */}
                                <motion.div {...eX(550)} whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(79,127,255,0.15)' }} className="min-w-[200px] md:min-w-0 bg-white rounded-xl p-4 border border-gray-100 shadow-sm transition-shadow">
                                    <p className="text-[11px] text-gray-400 font-medium mb-1">Pending Approvals</p>
                                    <motion.p className="text-2xl font-bold text-gray-900" animate={pendingPulse ? { scale: [1, 1.2, 1], color: ['#111827', '#F59E0B', '#111827'] } : {}} transition={{ duration: 0.4 }}>{countPending}</motion.p>
                                    <motion.p className="text-[10px] text-amber-500 font-medium mt-1" animate={pendingPulse ? { scale: [1, 1.1, 1] } : {}} transition={{ duration: 0.4, delay: 0.1 }}>2 overdue</motion.p>
                                    <div className="flex -space-x-2 mt-3">
                                        {['#F87171', '#FBBF24', '#34D399', '#60A5FA'].map((c, i) => (
                                            <motion.div key={i} initial={{ scale: 0 }} animate={inView ? { scale: 1 } : { scale: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 1.1 + i * 0.06 }} className="w-6 h-6 rounded-full border-2 border-white text-[8px] font-bold text-white flex items-center justify-center" style={{ background: c }}>
                                                {String.fromCharCode(65 + i)}
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Protected Earnings */}
                                <motion.div {...eX(700)} whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(79,127,255,0.15)' }} className="min-w-[200px] md:min-w-0 bg-white rounded-xl p-4 border border-gray-100 shadow-sm transition-shadow">
                                    <p className="text-[11px] text-gray-400 font-medium mb-1">Protected Earnings</p>
                                    <motion.p className="text-2xl font-bold text-gray-900" animate={earningsBump ? { color: ['#111827', '#22C55E', '#111827'] } : {}} transition={{ duration: 0.8 }}>{earningsDisplay}</motion.p>
                                    <motion.p className="text-[10px] text-[#4F7FFF] font-medium mt-1" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2.5, repeat: Infinity }}>+₹12,000 in escrow</motion.p>
                                    <div className="flex items-end gap-1 mt-3 h-8">
                                        {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
                                            <div key={i} className="flex-1 bg-[#4F7FFF]/20 rounded-sm overflow-hidden flex flex-col justify-end">
                                                <div className="bg-[#4F7FFF] rounded-sm" style={{ height: `${h}%` }} />
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>

                            {/* Column 2 – Project Pipeline */}
                            <motion.div {...eY(300)} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hidden md:block overflow-hidden">
                                <div className="flex items-center justify-between mb-3">
                                    <p className="text-sm font-semibold text-gray-900">Active Projects</p>
                                    <div className="flex gap-1">
                                        {['All', 'In Progress', 'Review'].map((t, i) => (
                                            <span key={t} className={`text-[10px] px-2.5 py-1 rounded-full font-medium cursor-pointer transition-colors ${i === 0 ? 'bg-[#4F7FFF] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>{t}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    {projects.map((p, idx) => (
                                        <motion.div
                                            key={p.name}
                                            initial={{ opacity: 0, x: 30 }}
                                            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                                            transition={{ duration: 0.4, delay: 0.8 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                            whileHover={{ x: 3, backgroundColor: 'rgba(0,0,0,0.02)' }}
                                            className="flex items-center gap-3 p-2.5 rounded-lg transition-colors relative overflow-hidden"
                                            style={{ backgroundColor: rowHighlight === idx ? 'rgba(79,127,255,0.06)' : 'transparent', transition: 'background-color 0.3s' }}
                                        >
                                            {shimmerRow === idx && (
                                                <motion.div
                                                    className="absolute inset-0 z-10 pointer-events-none"
                                                    style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)', backgroundSize: '200% 100%' }}
                                                    initial={{ backgroundPosition: '-200% 0' }}
                                                    animate={{ backgroundPosition: '200% 0' }}
                                                    transition={{ duration: 0.8, ease: 'linear' }}
                                                />
                                            )}
                                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex-shrink-0" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-semibold text-gray-900 truncate">{p.name}</p>
                                                <p className="text-[10px] text-gray-400">{p.client}</p>
                                            </div>
                                            <motion.span
                                                className={`text-[9px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${p.statusColor}`}
                                                initial={{ scale: 0 }}
                                                animate={inView ? { scale: 1 } : { scale: 0 }}
                                                transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.95 + idx * 0.1 }}
                                            >{p.status}</motion.span>
                                            <div className="relative">
                                                <span className="text-[10px] text-gray-400 hidden lg:block">Rev {p.rev}</span>
                                                <AnimatePresence>
                                                    {showRevBadge && idx === 1 && (
                                                        <motion.span className="absolute -top-3 left-0 text-[9px] font-bold text-green-500 whitespace-nowrap" initial={{ y: 0, opacity: 1 }} animate={{ y: -16, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>+1 Rev</motion.span>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                            <span className="text-xs font-semibold text-gray-700 hidden lg:block">{p.amount}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Column 3 – Payment Tracker */}
                            <motion.div {...eY(300)} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hidden md:block overflow-hidden">
                                <p className="text-sm font-semibold text-gray-900 mb-3">Payment Batches</p>
                                <div className="space-y-2">
                                    {batches.map((b, idx) => (
                                        <motion.div
                                            key={b.name}
                                            initial={{ opacity: 0, x: 40 }}
                                            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
                                            transition={{ duration: 0.4, delay: 0.9 + idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                                            className="p-2.5 rounded-lg bg-gray-50 border border-gray-100"
                                        >
                                            <div className="flex items-center justify-between mb-1">
                                                <p className="text-xs font-semibold text-gray-900">{b.name}</p>
                                                <motion.span
                                                    className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${b.statusColor}`}
                                                    animate={
                                                        idx === 0
                                                            ? badgePulse
                                                                ? { scale: [1, 1.08, 1], boxShadow: ['0 0 0px rgba(79,127,255,0)', '0 0 12px rgba(79,127,255,0.4)', '0 0 0px rgba(79,127,255,0)'] }
                                                                : { scale: [1, 1.03, 1] }
                                                            : {}
                                                    }
                                                    transition={idx === 0 ? (badgePulse ? { duration: 0.6 } : { duration: 3, repeat: Infinity }) : {}}
                                                >{b.status}</motion.span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <p className="text-[10px] text-gray-400">{b.client} · {b.videos}</p>
                                                <p className="text-xs font-bold text-gray-700">{b.amount}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                                {/* Credits Balance */}
                                <div className="mt-3 p-3 rounded-lg bg-[#4F7FFF]/5 border border-[#4F7FFF]/10">
                                    <p className="text-[10px] text-[#4F7FFF] font-semibold mb-1">Credits Balance</p>
                                    <div className="flex items-center justify-between">
                                        <p className="text-[10px] text-gray-500">Arjun M.</p>
                                        <p className="text-sm font-bold text-gray-900">₹16,000</p>
                                    </div>
                                    <div className="mt-2 h-1.5 rounded-full bg-gray-200 overflow-hidden">
                                        <motion.div
                                            className="h-full bg-[#4F7FFF] rounded-full"
                                            initial={{ width: '0%' }}
                                            animate={inView ? { width: creditsPulse ? '55%' : '50%' } : { width: '0%' }}
                                            transition={creditsPulse ? { duration: 0.5 } : { duration: 0.6, delay: 1.0 }}
                                        />
                                    </div>
                                    <motion.p className="text-[9px] text-gray-400 mt-1" animate={creditsPulse ? { color: ['#9CA3AF', '#4F7FFF', '#9CA3AF'] } : {}} transition={{ duration: 1 }}>₹8,000 used · ₹16,000 remaining</motion.p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

/* ─── Floating Background Panel ─── */
function FloatingPanel({
    children,
    className,
    style,
    delay = 0,
    duration = 7,
}: {
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    delay?: number;
    duration?: number;
}) {
    return (
        <motion.div
            animate={{
                y: [0, -15, 0],
                opacity: [0.6, 0.8, 0.6],
            }}
            transition={{
                duration,
                delay,
                ease: 'easeInOut',
                repeat: Infinity,
            }}
            className={`absolute pointer-events-none ${className ?? ''}`}
            style={style}
        >
            {children}
        </motion.div>
    );
}

/* ─── SVG noise texture data URI ─── */
const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`;

/* ─── Main HeroSection ─── */
export default function HeroSection() {
    const scrollToWaitlist = (e: React.MouseEvent) => {
        e.preventDefault();
        document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            className="relative min-h-screen overflow-hidden"
            style={{
                background:
                    'radial-gradient(ellipse 120% 80% at 50% -10%, #1a3a8f 0%, #0d1f5c 30%, #050510 65%, #000000 100%)',
            }}
        >
            {/* ── LAYER 0: Generated background image ── */}
            <img
                src={heroBackgroundImg}
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-40 z-0"
                style={{ transition: 'opacity 0.5s ease' }}
            />

            {/* ── LAYER 2: Soft Side Glows ── */}
            <FloatingPanel delay={0} duration={7} style={{ width: 500, height: 600, background: 'radial-gradient(circle, rgba(79,127,255,0.15) 0%, transparent 70%)', top: -80, left: -150, zIndex: 0 }} />
            <FloatingPanel delay={1.5} duration={8} style={{ width: 450, height: 550, background: 'radial-gradient(circle, rgba(100,150,255,0.12) 0%, transparent 70%)', top: -20, right: -120, zIndex: 0 }} />
            <FloatingPanel delay={3} duration={6} style={{ width: 700, height: 400, background: 'radial-gradient(circle, rgba(79,127,255,0.1) 0%, transparent 70%)', bottom: -60, left: '50%', transform: 'translateX(-50%)', zIndex: 0 }} />

            {/* ── LAYER 3: Glow Orbs ── */}
            <div className="absolute pointer-events-none" style={{ width: 800, height: 500, background: 'radial-gradient(circle, rgba(79,127,255,0.35) 0%, transparent 70%)', top: -200, left: '50%', transform: 'translateX(-50%)', zIndex: 0 }} />
            <div className="absolute pointer-events-none" style={{ width: 500, height: 400, background: 'radial-gradient(circle, rgba(100,60,255,0.2) 0%, transparent 70%)', bottom: 0, left: -100, zIndex: 0 }} />

            {/* ── LAYER 4: Noise Texture ── */}
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: NOISE_SVG, opacity: 0.4, zIndex: 0 }} />

            {/* ── Particles ── */}
            <Particles />

            {/* ── Navbar ── */}
            <FloatingNavbar />

            {/* ── Hero content (z-10) ── */}
            <div className="relative z-10 flex flex-col items-center text-center pt-32 md:pt-40 px-4">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-white/10 border border-white/20 mb-8 max-w-[280px] md:max-w-none mx-auto"
                >
                    <span className="animate-pulse">🔥</span>
                    <span className="text-[10px] md:text-sm text-white/80 text-center" style={{ fontFamily: "'Manrope', sans-serif" }}>
                        Built for Freelance Video Editors. Expanding to All Freelancers
                    </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-bold text-white max-w-5xl"
                    style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: 'clamp(38px, 7vw, 88px)',
                        lineHeight: 1.05,
                        letterSpacing: '-0.03em',
                    }}
                >
                    Never Get{' '}
                    <br className="md:hidden" />
                    <span
                        className="text-[#4F7FFF]"
                        style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
                    >
                        Scammed
                    </span>{' '}
                    By a Client Again.
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-6 md:mt-8 text-base md:text-[18px] text-gray-300 max-w-2xl leading-relaxed px-4 md:px-0"
                    style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                    FlowLog makes it impossible, not just harder, impossible, for a client to take your work without paying. Built by someone who's watched it happen for 4 years.
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 w-full px-4 sm:px-0"
                >
                    <a
                        href="#waitlist"
                        onClick={scrollToWaitlist}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#4F7FFF] text-white rounded-full font-bold text-base hover:bg-[#6B93FF] hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(79,127,255,0.4)] hover:shadow-[0_0_40px_rgba(79,127,255,0.6)] min-h-[48px]"
                        style={{ fontFamily: "'Cabin', sans-serif" }}
                    >
                        Join the Waitlist <span>→</span>
                    </a>
                </motion.div>

                {/* Social proof / Trust badges */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-6 flex items-center justify-center gap-4 text-xs md:text-sm text-white/50 tracking-wide font-medium"
                    style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                    <span className="flex items-center gap-1.5"><span className="text-green-500">✓</span> No spam</span>
                    <span className="flex items-center gap-1.5"><span className="text-green-500">✓</span> Free to join</span>
                    <span className="flex items-center gap-1.5"><span className="text-green-500">✓</span> Cancel anytime</span>
                </motion.div>

                {/* Dashboard Preview — Full on desktop, simplified on mobile */}
                <div className="hidden md:block w-full">
                    <DashboardPreview />
                </div>
                {/* Mobile Simplified Dashboard */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="block md:hidden mt-12 w-full max-w-[320px] mx-auto"
                >
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl" style={{ boxShadow: '0 0 40px rgba(79,127,255,0.2)' }}>
                        {/* Browser chrome */}
                        <div className="flex items-center gap-2 px-3 py-2 bg-[#E8E8E8] border-b border-gray-300">
                            <div className="flex gap-1">
                                <span className="w-2 h-2 rounded-full" style={{ background: '#FF5F57' }} />
                                <span className="w-2 h-2 rounded-full" style={{ background: '#FEBC2E' }} />
                                <span className="w-2 h-2 rounded-full" style={{ background: '#28C840' }} />
                            </div>
                            <div className="flex-1 flex justify-center">
                                <span className="bg-white rounded text-[9px] text-gray-400 px-2 py-0.5 font-medium">app.flowlog.io</span>
                            </div>
                        </div>
                        {/* Simplified content */}
                        <div className="bg-[#F9F9FA] p-5">
                            <div className="flex items-center gap-2 mb-4">
                                <FlowLogLogo size="sm" />
                                <span className="text-[10px] text-gray-400">/ Dashboard</span>
                            </div>
                            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                                <p className="text-[11px] text-gray-400 font-medium mb-1">Protected Earnings</p>
                                <p className="text-3xl font-bold text-gray-900">₹48,500</p>
                                <p className="text-[10px] text-[#4F7FFF] font-medium mt-1">+₹12,000 in escrow</p>
                                <div className="flex items-end gap-1 mt-3 h-8">
                                    {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
                                        <div key={i} className="flex-1 bg-[#4F7FFF]/20 rounded-sm overflow-hidden flex flex-col justify-end">
                                            <div className="bg-[#4F7FFF] rounded-sm" style={{ height: `${h}%` }} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-3 flex items-center justify-between">
                                <span className="text-[10px] font-semibold text-[#4F7FFF] bg-[#4F7FFF]/10 px-2.5 py-1 rounded-full">Credits Locked 🔒</span>
                                <span className="text-[10px] text-gray-400">4 active projects</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* ── Bottom fade to black ── */}
            <div
                className="absolute bottom-0 left-0 right-0 pointer-events-none"
                style={{
                    height: 200,
                    background: 'linear-gradient(to bottom, transparent, #000000)',
                    zIndex: 5,
                }}
            />
        </section>
    );
}

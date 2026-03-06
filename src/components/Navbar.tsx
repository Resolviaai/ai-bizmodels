import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const waitlistElement = document.getElementById('waitlist');
    if (waitlistElement) {
      waitlistElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
        scrolled ? 'bg-white/70 dark:bg-black/40 backdrop-blur-xl border-neutral-200 dark:border-white/10 py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-neutral-200/50 dark:bg-white/10 border border-neutral-300 dark:border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:shadow-[0_0_25px_rgba(0,0,0,0.2)] dark:group-hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-all">
            <span className="w-4 h-4 text-neutral-900 dark:text-white font-bold text-[10px] leading-tight flex items-center justify-center">FF</span>
          </div>
          <span className="font-semibold text-xl tracking-tight text-neutral-900 dark:text-white dark:text-glow">
            FrameFlow
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#waitlist"
            onClick={handleScrollToWaitlist}
            className="text-sm font-medium bg-neutral-900 dark:bg-white text-white dark:text-black px-5 py-2.5 rounded-full hover:bg-neutral-800 dark:hover:bg-gray-200 transition-all hover:scale-105 active:scale-95"
          >
            Join Waitlist
          </a>
          <ThemeToggle />
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            className="text-neutral-900 dark:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white/95 dark:bg-black/95 backdrop-blur-xl border-b border-neutral-200 dark:border-white/10 p-6 flex flex-col gap-4 md:hidden"
        >
          <a
            href="#waitlist"
            onClick={handleScrollToWaitlist}
            className="text-center text-sm font-medium bg-neutral-900 dark:bg-white text-white dark:text-black px-5 py-3 rounded-full hover:bg-neutral-800 dark:hover:bg-gray-200 transition-all"
          >
            Join Waitlist
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}

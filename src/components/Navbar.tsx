import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Training', path: '/training' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Case Studies', path: '/case-studies' },
  ];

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
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-neutral-200/50 dark:bg-white/10 border border-neutral-300 dark:border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:shadow-[0_0_25px_rgba(0,0,0,0.2)] dark:group-hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-all">
            <Sparkles className="w-4 h-4 text-neutral-900 dark:text-white" />
          </div>
          <span className="font-semibold text-xl tracking-tight text-neutral-900 dark:text-white dark:text-glow">
            AI BizModels
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors",
                isActive(link.path)
                  ? "text-neutral-900 dark:text-white"
                  : "text-neutral-600 dark:text-gray-400 hover:text-neutral-900 dark:hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/contact"
            className="text-sm font-medium text-neutral-600 dark:text-gray-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            Contact
          </Link>
          <Link
            to="/book-demo"
            className="text-sm font-medium bg-neutral-900 dark:bg-white text-white dark:text-black px-5 py-2.5 rounded-full hover:bg-neutral-800 dark:hover:bg-gray-200 transition-all hover:scale-105 active:scale-95"
          >
            Book Demo
          </Link>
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
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "text-lg font-medium transition-colors",
                isActive(link.path)
                  ? "text-neutral-900 dark:text-white"
                  : "text-neutral-600 dark:text-gray-300 hover:text-neutral-900 dark:hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
          <hr className="border-neutral-200 dark:border-white/10 my-2" />
          <Link
            to="/book-demo"
            onClick={() => setMobileMenuOpen(false)}
            className="text-center text-sm font-medium bg-neutral-900 dark:bg-white text-white dark:text-black px-5 py-3 rounded-full hover:bg-neutral-800 dark:hover:bg-gray-200 transition-all"
          >
            Book Demo
          </Link>
        </motion.div>
      )}
    </motion.header>
  );
}

import { Link } from 'react-router-dom';
import { Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#050505] py-16 px-4 md:px-8 mt-[-1px]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12 md:gap-8">

        {/* COLUMN 1 — Brand */}
        <div className="flex flex-col items-start gap-4 flex-1">
          <Link to="/" className="inline-flex items-center gap-2 group">
            {/* FlowLog Logo */}
            <svg viewBox="0 0 32 32" fill="none" style={{ height: 28, width: 28 }}>
              <rect x="6" y="5" width="20" height="3" rx="1.5" fill="white" />
              <rect x="6" y="11" width="20" height="3" rx="1.5" fill="white" />
              <rect x="6" y="17" width="14" height="3" rx="1.5" fill="white" />
              <path d="M6 23.5C6 23.5 12 23.5 16 21C20 18.5 26 20 26 24" stroke="#4F7FFF" strokeWidth="3" strokeLinecap="round" fill="none" />
            </svg>
            <span className="font-bold text-2xl tracking-tight">
              <span className="text-white">Flow</span>
              <span className="text-[#4F7FFF]">Log</span>
            </span>
          </Link>
          <p className="text-gray-500 text-sm max-w-[220px] leading-relaxed">
            The project management and payment protection tool built for freelancers.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="#" className="text-white/30 hover:text-white/80 transition-colors duration-200">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-white/30 hover:text-white/80 transition-colors duration-200">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-white/30 hover:text-white/80 transition-colors duration-200">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="flex gap-16 md:gap-32 flex-wrap md:flex-nowrap">
          {/* COLUMN 2 — Product */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white/40 text-xs uppercase tracking-widest font-semibold">
              Product
            </h4>
            <a href="#how-it-works" className="text-gray-400 hover:text-white text-sm transition-colors">How it Works</a>
            <a href="#features" className="text-gray-400 hover:text-white text-sm transition-colors">Features</a>
            <a href="#pricing" className="text-gray-400 hover:text-white text-sm transition-colors">Pricing</a>
            <a href="#waitlist" className="text-gray-400 hover:text-white text-sm transition-colors">Join Waitlist</a>
          </div>

          {/* COLUMN 3 — Company */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white/40 text-xs uppercase tracking-widest font-semibold">
              Company
            </h4>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">About</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Contact</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="max-w-6xl mx-auto pt-8 mt-12 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/20 text-xs">
          © {new Date().getFullYear()} FlowLog. All rights reserved.
        </p>
        <p className="text-white/20 text-xs max-w-[280px] md:max-w-none text-center md:text-right leading-relaxed">
          Built for freelancers who are tired of getting burned. 🔒
        </p>
      </div>
    </footer>
  );
}

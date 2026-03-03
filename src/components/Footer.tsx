import { Link } from 'react-router-dom';
import { Sparkles, Mail, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-neutral-200 dark:border-white/10 bg-white/80 dark:bg-black/80 backdrop-blur-3xl pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-white/10 border border-neutral-300 dark:border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.05)] dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                <Sparkles className="w-4 h-4 text-neutral-900 dark:text-white" />
              </div>
              <span className="font-bold text-xl text-neutral-900 dark:text-white tracking-tight dark:text-glow">AI BizModels</span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Democratize AI by providing ready-to-deploy AI Business Models that transform complex business processes into simple, intelligent, and efficient operations.
            </p>
            <div className="flex items-center gap-4">
              <a href="mailto:info@aibizmodels.com" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/company/aibizmodels/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-neutral-900 dark:text-white font-semibold mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-gray-400 hover:text-amber-500 transition-colors">Products</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-amber-500 transition-colors">Services</Link></li>
              <li><Link to="/training" className="text-gray-400 hover:text-amber-500 transition-colors">Training</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-amber-500 transition-colors">Pricing</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-amber-500 transition-colors">Portfolio</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-neutral-900 dark:text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><Link to="/terms" className="text-gray-400 hover:text-amber-500 transition-colors">Terms of Use</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-amber-500 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/disclaimer" className="text-gray-400 hover:text-amber-500 transition-colors">Disclaimer</Link></li>
              <li><Link to="/refund" className="text-gray-400 hover:text-amber-500 transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} AI BizModels. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span>80% Cost Reduction</span>
            <span>•</span>
            <span>99.9% Uptime</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

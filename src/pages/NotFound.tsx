import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Background3D from '@/components/Background3D';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen text-neutral-900 dark:text-zinc-100 selection:bg-neutral-800/20 dark:selection:bg-white/20 selection:text-neutral-900 dark:selection:text-white flex flex-col">
      <Background3D />
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-8xl font-bold mb-6 text-glow">404</h1>
          <h2 className="text-3xl font-semibold mb-4 text-glow">Page Not Found</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            The page you are looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]"
          >
            Return Home
          </Link>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}

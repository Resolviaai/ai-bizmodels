import Background3D from '@/components/Background3D';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import Products from '@/components/Products';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen text-neutral-900 dark:text-zinc-100 selection:bg-neutral-800/20 dark:selection:bg-white/20 selection:text-neutral-900 dark:selection:text-white">
      <Background3D />
      <Navbar />

      <main className="divide-y divide-neutral-200/50 dark:divide-white/10 w-full overflow-x-hidden">
        <Hero />
        <Stats />
        <Features />
        <Products />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

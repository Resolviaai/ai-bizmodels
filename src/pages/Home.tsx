import HeroSection from '@/components/HeroSection';
import Features from '@/components/Features';
import CreditLockFlow from '@/components/CreditLockFlow';
import Stats from '@/components/Stats';
import EditorClientSplit from '@/components/EditorClientSplit';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="dark min-h-screen text-white selection:bg-white/20 selection:text-white relative overflow-x-hidden" style={{ background: '#050505' }}>
      <HeroSection />

      <main className="w-full" style={{ background: '#050505' }}>
        <Features />
        <CreditLockFlow />
        <Stats />
        <EditorClientSplit />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

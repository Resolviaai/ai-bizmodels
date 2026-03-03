import Background3D from '@/components/Background3D';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Products from '@/components/Products';

export default function ProductsPage() {
  return (
    <div className="min-h-screen text-neutral-900 dark:text-zinc-100 selection:bg-neutral-800/20 dark:selection:bg-white/20 selection:text-neutral-900 dark:selection:text-white">
      <Background3D />
      <Navbar />

      <main className="pt-20">
        <Products />
      </main>

      <Footer />
    </div>
  );
}

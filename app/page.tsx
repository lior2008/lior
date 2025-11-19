import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import BestWork from '@/components/BestWork';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <BestWork />
      <CTA />
    </main>
  );
}




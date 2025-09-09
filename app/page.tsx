import { HomeContent } from '@/components/HomeContent';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HomeContent />
      </main>
      <Footer />
    </div>
  );
}
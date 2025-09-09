import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-bold mb-6">About Us</h1>
        <div className="prose max-w-none">
          <p className="text-lg mb-4">
            Welcome to ModernStore, your premier destination for quality products and exceptional shopping experiences.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Our Story</h2>
          <p className="mb-4">
            Founded with a vision to revolutionize online shopping, ModernStore has grown to become a trusted marketplace
            for discerning customers who value quality, style, and convenience.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
          <p className="mb-4">
            We strive to provide our customers with carefully curated products that enhance their lifestyle while
            maintaining the highest standards of quality and customer service.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Our Values</h2>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Quality Excellence</li>
            <li>Customer Satisfaction</li>
            <li>Innovation</li>
            <li>Sustainability</li>
            <li>Integrity</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
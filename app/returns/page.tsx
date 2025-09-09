import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function ReturnsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-bold mb-6">Returns & Refunds</h1>
        <div className="prose max-w-none">
          <h2 className="text-2xl font-semibold mt-8 mb-4">Return Policy</h2>
          <p className="mb-4">
            We want you to be completely satisfied with your purchase. If you're not happy with your
            order, you can return it within 30 days of delivery for a full refund.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Return Process</h2>
          <ol className="list-decimal pl-6 mb-6 space-y-2">
            <li>Initiate your return through your account or contact customer service</li>
            <li>Print the provided return shipping label</li>
            <li>Pack the item(s) securely in their original packaging</li>
            <li>Drop off the package at any authorized shipping location</li>
          </ol>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Return Conditions</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Items must be unused and in original condition</li>
            <li>Original tags and packaging must be intact</li>
            <li>Proof of purchase is required</li>
            <li>Some items may not be eligible for return (see exceptions)</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Refund Process</h2>
          <p className="mb-4">
            Once we receive and inspect your return, we'll process your refund within 3-5 business
            days. The refund will be issued to your original payment method.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Exceptions</h2>
          <p className="mb-4">
            The following items cannot be returned:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Personal care items</li>
            <li>Customized products</li>
            <li>Downloadable software</li>
            <li>Gift cards</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Contact Us</h2>
          <p className="mb-4">
            If you have any questions about our return policy, please contact our customer service
            team at returns@modernstore.com or call us at 1-800-RETURNS.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
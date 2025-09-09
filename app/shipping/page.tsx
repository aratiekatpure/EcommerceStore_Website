import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function ShippingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-bold mb-6">Shipping Information</h1>
        <div className="prose max-w-none">
          <h2 className="text-2xl font-semibold mt-8 mb-4">Shipping Methods</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Standard Shipping (5-7 business days)</li>
            <li>Express Shipping (2-3 business days)</li>
            <li>Next Day Delivery (order before 2 PM)</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Shipping Rates</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-200 mb-6">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-200 p-3">Method</th>
                  <th className="border border-gray-200 p-3">Cost</th>
                  <th className="border border-gray-200 p-3">Delivery Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 p-3">Standard</td>
                  <td className="border border-gray-200 p-3">$5.99</td>
                  <td className="border border-gray-200 p-3">5-7 days</td>
                </tr>
                <tr>
                  <td className="border border-gray-200 p-3">Express</td>
                  <td className="border border-gray-200 p-3">$12.99</td>
                  <td className="border border-gray-200 p-3">2-3 days</td>
                </tr>
                <tr>
                  <td className="border border-gray-200 p-3">Next Day</td>
                  <td className="border border-gray-200 p-3">$24.99</td>
                  <td className="border border-gray-200 p-3">1 day</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Shipping Policy</h2>
          <p className="mb-4">
            We ship to all 50 US states and select international destinations. Orders are processed
            within 24 hours during business days. Tracking information will be provided via email
            once your order ships.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Free Shipping</h2>
          <p className="mb-4">
            Free standard shipping is available on orders over $50 within the continental United States.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">International Shipping</h2>
          <p className="mb-4">
            International shipping rates and delivery times vary by location. Please contact our
            customer service team for specific information about shipping to your country.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
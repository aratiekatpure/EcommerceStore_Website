import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
        <div className="prose max-w-none">
          <p className="text-lg mb-6">
            Last updated: April 15, 2024
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="mb-4">
            By accessing and using ModernStore, you agree to be bound by these Terms of Service
            and all applicable laws and regulations.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Use License</h2>
          <p className="mb-4">
            Permission is granted to temporarily access and use ModernStore for personal,
            non-commercial purposes. This license does not include:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Modifying or copying materials</li>
            <li>Using materials for commercial purposes</li>
            <li>Attempting to reverse engineer any software</li>
            <li>Removing any copyright or proprietary notations</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Account Responsibilities</h2>
          <p className="mb-4">
            You are responsible for:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Maintaining account confidentiality</li>
            <li>All activities under your account</li>
            <li>Providing accurate information</li>
            <li>Notifying us of unauthorized use</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Product Information</h2>
          <p className="mb-4">
            We strive to provide accurate product information but do not warrant that product
            descriptions or prices are accurate, complete, or current.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Modifications</h2>
          <p className="mb-4">
            We reserve the right to modify these terms at any time. Changes will be effective
            immediately upon posting to the website.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Contact</h2>
          <p className="mb-4">
            Questions about the Terms of Service should be sent to: legal@modernstore.com
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
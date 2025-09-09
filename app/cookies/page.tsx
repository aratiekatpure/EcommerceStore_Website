import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function CookiesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-bold mb-6">Cookie Policy</h1>
        <div className="prose max-w-none">
          <p className="text-lg mb-6">
            Last updated: April 15, 2024
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">What Are Cookies</h2>
          <p className="mb-4">
            Cookies are small text files that are placed on your computer or mobile device when
            you visit our website. They help us provide you with a better experience and allow
            certain features to work.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Types of Cookies We Use</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold mb-2">Essential Cookies</h3>
              <p>Required for the website to function properly. These cannot be disabled.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Performance Cookies</h3>
              <p>Help us understand how visitors interact with our website.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Functional Cookies</h3>
              <p>Enable enhanced functionality and personalization.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Targeting Cookies</h3>
              <p>Used to deliver relevant advertisements and track campaign performance.</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Managing Cookies</h2>
          <p className="mb-4">
            You can control and/or delete cookies as you wish. You can delete all cookies
            that are already on your computer and you can set most browsers to prevent them
            from being placed.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Your Choices</h2>
          <p className="mb-4">
            When you first visit our website, you will be presented with a cookie banner
            that allows you to:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Accept all cookies</li>
            <li>Manage cookie preferences</li>
            <li>Reject non-essential cookies</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Contact Us</h2>
          <p className="mb-4">
            If you have questions about our cookie policy, please contact us at:
            privacy@modernstore.com
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
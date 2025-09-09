import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function HelpPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-bold mb-6">Help Center</h1>
        <div className="prose max-w-none">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'How do I track my order?',
                    a: 'You can track your order by logging into your account and visiting the order history section. You will also receive tracking information via email once your order ships.',
                  },
                  {
                    q: 'What payment methods do you accept?',
                    a: 'We accept all major credit cards, PayPal, and Apple Pay.',
                  },
                  {
                    q: 'How can I change or cancel my order?',
                    a: 'Orders can be modified or cancelled within 1 hour of placement. Please contact customer service for assistance.',
                  },
                ].map((faq) => (
                  <div key={faq.q}>
                    <h3 className="font-semibold mb-2">{faq.q}</h3>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-4">Contact Support</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Email Support</h3>
                  <p>support@modernstore.com</p>
                  <p className="text-sm text-muted-foreground">Response time: 24-48 hours</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Phone Support</h3>
                  <p>1-800-HELP-NOW</p>
                  <p className="text-sm text-muted-foreground">Available Mon-Fri, 9AM-5PM EST</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Live Chat</h3>
                  <p>Available 24/7</p>
                  <button className="mt-2 text-primary hover:underline">Start Chat →</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
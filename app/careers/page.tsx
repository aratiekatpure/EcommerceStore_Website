import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-bold mb-6">Careers at ModernStore</h1>
        <div className="prose max-w-none">
          <p className="text-lg mb-6">
            Join our dynamic team and help shape the future of e-commerce. We're always looking for talented individuals who share our passion for innovation and customer service.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Current Openings</h2>
          <div className="grid gap-6">
            {[
              {
                title: 'Senior Software Engineer',
                department: 'Engineering',
                location: 'Remote',
                type: 'Full-time',
              },
              {
                title: 'Product Manager',
                department: 'Product',
                location: 'New York, NY',
                type: 'Full-time',
              },
              {
                title: 'Customer Support Specialist',
                department: 'Customer Service',
                location: 'Remote',
                type: 'Full-time',
              },
            ].map((job) => (
              <div key={job.title} className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-4">
                  <div>Department: {job.department}</div>
                  <div>Location: {job.location}</div>
                  <div>Type: {job.type}</div>
                </div>
                <button className="text-primary hover:underline">View Details →</button>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Benefits</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">Health & Wellness</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Comprehensive health insurance</li>
                <li>Dental and vision coverage</li>
                <li>Mental health support</li>
                <li>Fitness reimbursement</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Work-Life Balance</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Flexible working hours</li>
                <li>Remote work options</li>
                <li>Unlimited PTO</li>
                <li>Paid parental leave</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
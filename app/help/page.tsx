export default function HelpPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="section-badge mb-4">SUPPORT</div>
      <h1
        className="font-display font-extrabold text-5xl mb-6"
        style={{ color: "#f0ebff" }}
      >
        Help Center
      </h1>
      <div
        className="text-sm leading-relaxed space-y-4"
        style={{ color: "#9d8fc4" }}
      >
        <p>
          Find answers to common questions about orders, shipping, returns, and
          your account.
        </p>
        <p>
          Can&apos;t find what you&apos;re looking for? Email us at{" "}
          <a href="mailto:support@modernstore.com" style={{ color: "#a855f7" }}>
            support@modernstore.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}

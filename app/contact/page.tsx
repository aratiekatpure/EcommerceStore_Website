export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="section-badge mb-4">CONTACT</div>
      <h1
        className="font-display font-extrabold text-5xl mb-6"
        style={{ color: "#f0ebff" }}
      >
        Get in Touch
      </h1>
      <div
        className="text-sm leading-relaxed space-y-4"
        style={{ color: "#9d8fc4" }}
      >
        <p>
          We&apos;d love to hear from you. Reach out via email at{" "}
          <a href="mailto:support@modernstore.com" style={{ color: "#a855f7" }}>
            support@modernstore.com
          </a>{" "}
          or fill in the form below.
        </p>
        <p>Our team typically responds within 1–2 business days.</p>
      </div>
    </div>
  );
}

export default function CookiesPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="section-badge mb-4">LEGAL</div>
      <h1
        className="font-display font-extrabold text-5xl mb-6"
        style={{ color: "#f0ebff" }}
      >
        Cookie Policy
      </h1>
      <div
        className="text-sm leading-relaxed space-y-4"
        style={{ color: "#9d8fc4" }}
      >
        <p>
          We use cookies to personalise content, analyse traffic and improve
          your experience. You can control cookie preferences in your browser
          settings.
        </p>
        <p>Essential cookies required for checkout cannot be disabled.</p>
      </div>
    </div>
  );
}

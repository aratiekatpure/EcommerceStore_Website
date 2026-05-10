export default function DealsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="section-badge mb-4">LIMITED TIME</div>
      <h1
        className="font-display font-extrabold text-5xl mb-6"
        style={{
          background: "rgba(255,255,255,0.06)",
          color: "#9d8fc4",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        Flash Deals
      </h1>
      <div
        className="text-sm leading-relaxed space-y-4"
        style={{ color: "#9d8fc4" }}
      >
        <p>
          Up to 50% off on premium products. These deals are updated weekly —
          check back often!
        </p>
        <p>
          Sign in to unlock member-exclusive pricing and early access to sales.
        </p>
      </div>
    </div>
  );
}

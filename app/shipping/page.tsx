export default function ShippingPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="section-badge mb-4">SHIPPING</div>
      <h1
        className="font-display font-extrabold text-5xl mb-6"
        style={{ color: "#f0ebff" }}
      >
        Shipping Info
      </h1>
      <div
        className="text-sm leading-relaxed space-y-4"
        style={{ color: "#9d8fc4" }}
      >
        <p>
          We offer free standard shipping on all orders over $50. Express and
          overnight options are available at checkout.
        </p>
        <p>
          Most orders ship within 1–2 business days and arrive within 5–7
          business days.
        </p>
      </div>
    </div>
  );
}

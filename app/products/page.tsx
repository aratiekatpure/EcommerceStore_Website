import { ProductGrid } from "@/components/ProductGrid";

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-10">
        <div className="section-badge mb-3">CATALOG</div>
        <h1
          className="font-display font-extrabold text-4xl sm:text-5xl mb-3"
          style={{
            background: "rgba(255,255,255,0.06)",
            color: "#9d8fc4",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          All Products
        </h1>
        <p className="text-sm" style={{ color: "#9d8fc4" }}>
          Premium items, carefully curated for modern living
        </p>
      </div>
      <ProductGrid />
    </div>
  );
}

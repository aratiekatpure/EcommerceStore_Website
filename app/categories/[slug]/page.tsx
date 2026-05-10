import { ProductGrid } from "@/components/ProductGrid";

export default function CategorySlugPage({
  params,
}: {
  params: { slug: string };
}) {
  const name = params.slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-10">
        <div className="section-badge mb-3">CATEGORY</div>
        <h1
          className="font-display font-extrabold text-4xl sm:text-5xl mb-2"
          style={{ color: "#f0ebff" }}
        >
          {name}
        </h1>
        <p className="text-sm" style={{ color: "#9d8fc4" }}>
          Explore our {name} collection
        </p>
      </div>
      <ProductGrid />
    </div>
  );
}

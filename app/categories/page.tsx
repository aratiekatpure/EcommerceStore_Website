import Link from "next/link";

const CATEGORIES = [
  {
    name: "Electronics",
    sub: "Latest tech & gadgets",
    img: "https://images.unsplash.com/photo-1593344484962-796055d4a3a4?w=600",
    href: "/categories/electronics",
    count: 24,
  },
  {
    name: "Fashion",
    sub: "Style & accessories",
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600",
    href: "/categories/fashion",
    count: 36,
  },
  {
    name: "Home & Living",
    sub: "Curated for your space",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600",
    href: "/categories/home-living",
    count: 18,
  },
  {
    name: "Sports",
    sub: "Gear up for greatness",
    img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600",
    href: "/categories/sports",
    count: 12,
  },
  {
    name: "Beauty",
    sub: "Glow from within",
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
    href: "/categories/beauty",
    count: 28,
  },
  {
    name: "Books",
    sub: "Expand your world",
    img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600",
    href: "/categories/books",
    count: 45,
  },
];

export default function CategoriesPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-10">
        <div className="section-badge mb-3">BROWSE</div>
        <h1
          className="font-display font-extrabold text-4xl sm:text-5xl mb-3"
          style={{
            background: "rgba(255,255,255,0.06)",
            color: "#9d8fc4",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          All Categories
        </h1>
        <p className="text-sm" style={{ color: "#9d8fc4" }}>
          Find exactly what you&apos;re looking for
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.name}
            href={cat.href}
            className="group relative rounded-[20px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
            style={{ border: "1px solid rgba(124,58,237,0.25)" }}
          >
            <div className="aspect-[4/3] relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${cat.img})` }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,5,25,0.92) 0%, rgba(10,5,25,0.2) 60%, transparent 100%)",
                }}
              />
              {/* Hover border */}
              <div
                className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "inset 0 0 0 2px rgba(168,85,247,0.6)" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div
                  className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold mb-2 uppercase tracking-wider"
                  style={{
                    background: "rgba(124,58,237,0.4)",
                    border: "1px solid rgba(168,85,247,0.4)",
                    color: "#ddd6fe",
                  }}
                >
                  {cat.count} products
                </div>
                <div className="font-display font-bold text-xl text-white">
                  {cat.name}
                </div>
                <div
                  className="text-xs mt-1 transition-colors group-hover:text-[#a855f7]"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  {cat.sub} →
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

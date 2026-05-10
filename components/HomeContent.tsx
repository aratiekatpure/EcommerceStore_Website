"use client";

import Link from "next/link";
import {
  ArrowRight,
  ShoppingCart,
  Truck,
  Shield,
  RotateCcw,
  Star,
} from "lucide-react";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

const CATEGORIES = [
  {
    name: "Electronics",
    sub: "Latest tech & gadgets",
    img: "https://images.unsplash.com/photo-1593344484962-796055d4a3a4?w=600",
    href: "/categories/electronics",
  },
  {
    name: "Fashion",
    sub: "Style & accessories",
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600",
    href: "/categories/fashion",
  },
  {
    name: "Home & Living",
    sub: "Curated for your space",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600",
    href: "/categories/home-living",
  },
];

const FEATURED = [
  {
    id: 1,
    name: "Premium Headphones",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "Wireless noise-cancellation",
    cat: "electronics",
    rating: 4.9,
    reviews: 248,
  },
  {
    id: 2,
    name: "Elegant Watch",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
    description: "Swiss-inspired timepiece",
    cat: "fashion",
    rating: 4.8,
    reviews: 185,
  },
  {
    id: 3,
    name: "Designer Bag",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
    description: "Full-grain leather messenger",
    cat: "fashion",
    rating: 4.7,
    reviews: 312,
  },
  {
    id: 4,
    name: "Modern Lamp",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
    description: "Adjustable warm-tone LED",
    cat: "home",
    rating: 4.6,
    reviews: 94,
  },
];

const PERKS = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "On all orders over $50",
    color: "rgba(124,58,237,0.2)",
    border: "rgba(124,58,237,0.3)",
    iconColor: "#a855f7",
  },
  {
    icon: Shield,
    title: "Secure Checkout",
    desc: "256-bit SSL encryption",
    color: "rgba(249,115,22,0.15)",
    border: "rgba(249,115,22,0.25)",
    iconColor: "#f97316",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    desc: "30-day hassle-free policy",
    color: "rgba(13,148,136,0.15)",
    border: "rgba(13,148,136,0.25)",
    iconColor: "#0d9488",
  },
];

export function HomeContent() {
  const { addItem } = useCart();

  const handleAdd = (p: (typeof FEATURED)[0]) => {
    addItem({ id: p.id, name: p.name, price: p.price, image: p.image });
    toast.success(`${p.name} added to cart!`);
  };

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="relative min-h-[580px] flex items-center justify-center overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,0.35) 0%, transparent 70%)",
        }}
      >
        <div className="dot-grid absolute inset-0" />
        {/* Glow orb */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 520,
            height: 520,
            background:
              "radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)",
            top: -120,
            left: "50%",
            transform: "translateX(-50%)",
          }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center max-w-2xl py-20">
          {/* Pill badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-6 tracking-wider"
            style={{
              background: "rgba(124,58,237,0.2)",
              border: "1px solid rgba(124,58,237,0.4)",
              color: "#c4b5fd",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse-dot"
              style={{ background: "#a855f7" }}
            />
            NEW COLLECTION 2025
          </div>

          <h1
            className="font-display font-extrabold text-5xl sm:text-6xl leading-tight mb-6"
            style={{ color: "#9d8fc4" }}
          >
            Discover <span className="gradient-text">Premium</span>
            <br />
            Quality Products
          </h1>
          <p
            className="text-base sm:text-lg mb-8 max-w-xl mx-auto"
            style={{ color: "#9d8fc4" }}
          >
            Handpicked products designed for people who demand the best — from
            everyday essentials to luxury finds.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm transition-all btn-gradient"
              style={{
                background: "rgba(255,255,255,0.06)",
                color: "#9d8fc4",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              Shop Now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/categories"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm transition-all hover:bg-white/10"
              style={{
                background: "rgba(255,255,255,0.06)",
                color: "#9d8fc4",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              Browse Categories
            </Link>
          </div>

          {/* Stats */}
          <div
            className="flex justify-center gap-10 mt-12 pt-10"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            {[
              ["10K+", "HAPPY CUSTOMERS"],
              ["500+", "PRODUCTS"],
              ["4.9★", "AVG RATING"],
            ].map(([val, lbl], i) => (
              <div key={i} className="text-center">
                <div className="font-display font-extrabold text-2xl gradient-text">
                  {val}
                </div>
                <div
                  className="text-xs mt-1 font-semibold tracking-widest"
                  style={{ color: "#9d8fc4" }}
                >
                  {lbl}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-10">
          <div className="section-badge mb-3">COLLECTIONS</div>
          <h2
            className="font-display font-extrabold text-4xl"
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "#9d8fc4",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            Shop by Category
          </h2>
          <p className="mt-2 text-sm" style={{ color: "#9d8fc4" }}>
            Explore our curated collections
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group block relative rounded-[20px] overflow-hidden aspect-[4/3] transition-all duration-300 hover:-translate-y-1"
              style={{ border: "1px solid rgba(124,58,237,0.25)" }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${cat.img})` }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,5,25,0.9) 0%, rgba(10,5,25,0.2) 60%, transparent 100%)",
                }}
              />
              {/* hover border glow */}
              <div
                className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "inset 0 0 0 2px rgba(168,85,247,0.6)" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div
                  className="inline-block rounded-full px-3 py-1 text-[10px] font-bold mb-2 tracking-wider"
                  style={{
                    background: "rgba(124,58,237,0.4)",
                    border: "1px solid rgba(168,85,247,0.4)",
                    color: "#ddd6fe",
                  }}
                >
                  EXPLORE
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
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section style={{ background: "#160d2e", padding: "1px 0" }}>
        <div className="container mx-auto px-4 py-16 max-w-6xl">
          <div className="text-center mb-10">
            <div className="section-badge mb-3">HANDPICKED</div>
            <h2
              className="font-display font-extrabold text-4xl"
              style={{ color: "#f0ebff" }}
            >
              Featured Products
            </h2>
            <p className="mt-2 text-sm" style={{ color: "#9d8fc4" }}>
              Our most-loved items this season
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {FEATURED.map((p) => (
              <div
                key={p.id}
                className="group rounded-[18px] overflow-hidden transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "#1a0f38",
                  border: "1px solid rgba(124,58,237,0.25)",
                }}
              >
                {/* Image with quick-add overlay */}
                <div className="relative aspect-square overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${p.image})` }}
                  />
                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                    style={{ background: "rgba(10,5,25,0.5)" }}
                  >
                    <button
                      onClick={() => handleAdd(p)}
                      className="px-5 py-2.5 rounded-full text-white text-sm font-bold transition-all translate-y-2 group-hover:translate-y-0"
                      style={{
                        background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                      }}
                    >
                      Quick Add +
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <div
                    className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-2"
                    style={{
                      background: "rgba(249,115,22,0.12)",
                      border: "1px solid rgba(249,115,22,0.25)",
                      color: "#fb923c",
                    }}
                  >
                    {p.cat}
                  </div>
                  <div
                    className="font-semibold text-sm mb-1"
                    style={{ color: "#f0ebff" }}
                  >
                    {p.name}
                  </div>
                  <div className="text-xs mb-1" style={{ color: "#9d8fc4" }}>
                    {p.description}
                  </div>
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="h-3 w-3 fill-[#f97316] text-[#f97316]" />
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "#fb923c" }}
                    >
                      {p.rating}
                    </span>
                    <span className="text-xs" style={{ color: "#6b5fa0" }}>
                      ({p.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div
                      className="font-display font-extrabold text-lg"
                      style={{ color: "#f0ebff" }}
                    >
                      ${p.price}
                    </div>
                    <button
                      onClick={() => handleAdd(p)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white text-xs font-bold transition-all hover:scale-105"
                      style={{
                        background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                      }}
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-bold transition-all"
              style={{
                background: "transparent",
                color: "#c4b5fd",
                border: "1px solid rgba(124,58,237,0.4)",
              }}
            >
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Flash Sale Banner ── */}
      <section className="container mx-auto px-4 py-16 max-w-6xl">
        <div
          className="rounded-[24px] p-10 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(249,115,22,0.15))",
            border: "1px solid rgba(124,58,237,0.3)",
          }}
        >
          <div className="text-4xl mb-4">🔥</div>
          <h2
            className="font-display font-extrabold text-3xl sm:text-4xl mb-3"
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "#9d8fc4",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            Flash Sale — Up to <span className="gradient-text">50% Off</span>
          </h2>
          <p className="text-sm mb-6" style={{ color: "#9d8fc4" }}>
            Limited time deals on premium electronics and fashion. Don&rsquo;t
            miss out!
          </p>
          <Link
            href="/deals"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-bold text-sm transition-all btn-hot"
          >
            Grab the Deals <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Perks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {PERKS.map(
            ({ icon: Icon, title, desc, color, border, iconColor }) => (
              <div
                key={title}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{
                  background: "#1a0f38",
                  border: "1px solid rgba(124,58,237,0.25)",
                }}
              >
                <div
                  className="h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: color, border: `1px solid ${border}` }}
                >
                  <Icon className="h-5 w-5" style={{ color: iconColor }} />
                </div>
                <div>
                  <div
                    className="font-bold text-sm mb-1"
                    style={{ color: "#f0ebff" }}
                  >
                    {title}
                  </div>
                  <div
                    className="text-xs leading-relaxed"
                    style={{ color: "#9d8fc4" }}
                  >
                    {desc}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ background: "#160d2e", padding: "1px 0" }}>
        <div className="container mx-auto px-4 py-16 max-w-6xl">
          <div className="text-center mb-10">
            <div className="section-badge mb-3">TESTIMONIALS</div>
            <h2
              className="font-display font-extrabold text-4xl"
              style={{ color: "#f0ebff" }}
            >
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                name: "Sarah K.",
                role: "Fashion Blogger",
                text: "The quality is absolutely outstanding. ModernStore has become my go-to for premium products.",
                rating: 5,
              },
              {
                name: "Marcus T.",
                role: "Tech Enthusiast",
                text: "Fast shipping, great packaging, and the products exceeded my expectations. Highly recommended!",
                rating: 5,
              },
              {
                name: "Priya M.",
                role: "Interior Designer",
                text: "Beautiful curated selection. The home & living section is chef's kiss. Love every purchase.",
                rating: 5,
              },
            ].map((t) => (
              <div
                key={t.name}
                className="p-6 rounded-2xl"
                style={{
                  background: "#1a0f38",
                  border: "1px solid rgba(124,58,237,0.25)",
                }}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array(t.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#f97316] text-[#f97316]"
                      />
                    ))}
                </div>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "#c4b5fd" }}
                >
                  &rdquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="h-9 w-9 rounded-full flex items-center justify-center text-xs font-extrabold text-white"
                    style={{
                      background: "linear-gradient(135deg,#7c3aed,#f97316)",
                    }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div
                      className="text-sm font-bold"
                      style={{ color: "#f0ebff" }}
                    >
                      {t.name}
                    </div>
                    <div className="text-xs" style={{ color: "#9d8fc4" }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="container mx-auto px-4 py-16 max-w-6xl">
        <div
          className="rounded-[24px] p-10 text-center"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.3) 0%, rgba(15,10,30,0) 70%)",
            border: "1px solid rgba(124,58,237,0.25)",
          }}
        >
          <div className="section-badge mb-4">NEWSLETTER</div>
          <h2
            className="font-display font-extrabold text-3xl mb-3"
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "#9d8fc4",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            Stay in the Loop
          </h2>
          <p
            className="text-sm mb-8 max-w-sm mx-auto"
            style={{ color: "#9d8fc4" }}
          >
            Get exclusive deals, new arrivals and style tips delivered to your
            inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-full px-5 py-3 text-sm outline-none"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(124,58,237,0.3)",
                color: "#f0ebff",
              }}
            />
            <button className="px-6 py-3 rounded-full text-white text-sm font-bold transition-all btn-gradient whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

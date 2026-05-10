"use client";

import { useState } from "react";
import { ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { Navbar } from "./Navbar";

export const ALL_PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "Premium noise-cancellation with 30-hour battery life",
    category: "electronics",
    rating: 4.9,
    reviews: 248,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400",
    description: "Health tracking with AMOLED display & GPS",
    category: "electronics",
    rating: 4.8,
    reviews: 185,
    badge: "New",
  },
  {
    id: 3,
    name: "Classic Watch",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
    description: "Swiss-inspired timeless design with sapphire glass",
    category: "fashion",
    rating: 4.7,
    reviews: 312,
    badge: null,
  },
  {
    id: 4,
    name: "Leather Bag",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
    description: "Handcrafted full-grain leather messenger bag",
    category: "fashion",
    rating: 4.7,
    reviews: 201,
    badge: null,
  },
  {
    id: 5,
    name: "Table Lamp",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
    description: "Adjustable warm-tone LED with touch dimmer",
    category: "home-living",
    rating: 4.6,
    reviews: 94,
    badge: null,
  },
  {
    id: 6,
    name: "Throw Pillow",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400",
    description: "Boho-chic woven textile, ultra-soft fill",
    category: "home-living",
    rating: 4.5,
    reviews: 67,
    badge: null,
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    description: "360° surround sound, waterproof & portable",
    category: "electronics",
    rating: 4.8,
    reviews: 143,
    badge: "Hot",
  },
  {
    id: 8,
    name: "Sunglasses",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
    description: "UV400 polarized lens with titanium frame",
    category: "fashion",
    rating: 4.6,
    reviews: 178,
    badge: null,
  },
];

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Electronics", value: "electronics" },
  { label: "Fashion", value: "fashion" },
  { label: "Home & Living", value: "home-living" },
];

const BADGE_COLORS: Record<
  string,
  { bg: string; color: string; border: string }
> = {
  "Best Seller": {
    bg: "rgba(249,115,22,0.15)",
    color: "#fb923c",
    border: "rgba(249,115,22,0.3)",
  },
  New: {
    bg: "rgba(13,148,136,0.15)",
    color: "#0d9488",
    border: "rgba(13,148,136,0.3)",
  },
  Hot: {
    bg: "rgba(236,72,153,0.15)",
    color: "#ec4899",
    border: "rgba(236,72,153,0.3)",
  },
};

export function ProductGrid() {
  const [activeFilter, setActiveFilter] = useState("all");
  const { addItem } = useCart();

  const filtered =
    activeFilter === "all"
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((p) => p.category === activeFilter);

  const handleAdd = (p: (typeof ALL_PRODUCTS)[0]) => {
    addItem({ id: p.id, name: p.name, price: p.price, image: p.image });
    toast.success(`${p.name} added to cart!`);
  };

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
            style={
              activeFilter === f.value
                ? {
                    background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                    color: "#fff",
                    border: "1px solid transparent",
                  }
                : {
                    background: "rgba(255,255,255,0.04)",
                    color: "#9d8fc4",
                    border: "1px solid rgba(124,58,237,0.25)",
                  }
            }
          >
            {f.label}
            <span
              className="ml-2 text-xs"
              style={{
                color:
                  activeFilter === f.value
                    ? "rgba(255,255,255,0.7)"
                    : "#6b5fa0",
              }}
            >
              (
              {f.value === "all"
                ? ALL_PRODUCTS.length
                : ALL_PRODUCTS.filter((p) => p.category === f.value).length}
              )
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="group rounded-[18px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
            style={{
              background: "#1a0f38",
              border: "1px solid rgba(124,58,237,0.25)",
            }}
          >
            {/* Image */}
            <div className="relative aspect-square overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${p.image})` }}
              />
              {/* Quick add overlay */}
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ background: "rgba(10,5,25,0.5)" }}
              >
                <button
                  onClick={() => handleAdd(p)}
                  className="px-5 py-2.5 rounded-full text-white text-sm font-bold translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                  }}
                >
                  Quick Add +
                </button>
              </div>
              {/* Badge */}
              {p.badge && (
                <div
                  className="absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider uppercase"
                  style={BADGE_COLORS[p.badge] || BADGE_COLORS["Hot"]}
                >
                  {p.badge}
                </div>
              )}
            </div>

            {/* Body */}
            <div className="p-4">
              <div
                className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-2"
                style={{
                  background: "rgba(249,115,22,0.12)",
                  border: "1px solid rgba(249,115,22,0.25)",
                  color: "#fb923c",
                }}
              >
                {p.category.replace("-", " ")}
              </div>
              <div
                className="font-bold text-sm mb-1"
                style={{ color: "#f0ebff" }}
              >
                {p.name}
              </div>
              <div
                className="text-xs mb-2 leading-relaxed"
                style={{ color: "#9d8fc4" }}
              >
                {p.description}
              </div>
              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                <Star className="h-3 w-3 fill-[#f97316] text-[#f97316]" />
                <span
                  className="text-xs font-bold"
                  style={{ color: "#fb923c" }}
                >
                  {p.rating}
                </span>
                <span className="text-xs" style={{ color: "#6b5fa0" }}>
                  ({p.reviews} reviews)
                </span>
              </div>
              {/* Price + Add */}
              <div className="flex items-center justify-between">
                <div
                  className="font-display font-extrabold text-lg"
                  style={{ color: "#f0ebff" }}
                >
                  ${p.price}
                  <span
                    className="text-xs font-normal ml-1"
                    style={{ color: "#9d8fc4" }}
                  >
                    USD
                  </span>
                </div>
                <button
                  onClick={() => handleAdd(p)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-white text-xs font-bold transition-all hover:scale-105 active:scale-95"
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

      {filtered.length === 0 && (
        <div className="text-center py-20" style={{ color: "#9d8fc4" }}>
          No products found in this category.
        </div>
      )}
    </div>
  );
}

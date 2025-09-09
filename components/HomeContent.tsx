"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ShoppingCart } from "lucide-react";
import Link from "next/link";

export function HomeContent() {
  return (
    <div className="flex flex-col gap-12">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to ModernStore
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Discover our curated collection of premium products designed to
            enhance your lifestyle
          </p>
          <Button asChild size="lg">
            <Link href="/products">
              Shop Now <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Featured Categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Electronics",
              image:
                "https://images.unsplash.com/photo-1593344484962-796055d4a3a4",
              href: "/categories/electronics",
            },
            {
              title: "Fashion",
              image:
                "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
              href: "/categories/fashion",
            },
            {
              title: "Home & Living",
              image:
                "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
              href: "/categories/home-living",
            },
          ].map((category) => (
            <Card key={category.title} className="overflow-hidden">
              <CardContent className="p-0">
                <Link href={category.href} className="block relative group">
                  <div
                    className="aspect-[4/3] bg-cover bg-center"
                    style={{ backgroundImage: `url(${category.image})` }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-2xl font-bold text-white">
                      {category.title}
                    </h3>
                  </div>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container py-12 bg-muted">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              id: 1,
              name: "Premium Headphones",
              price: 199.99,
              image:
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
              description: "High-quality wireless headphones",
            },
            {
              id: 2,
              name: "Elegant Watch",
              price: 299.99,
              image:
                "https://images.unsplash.com/photo-1524592094714-0f0654e20314",
              description: "Classic timepiece for any occasion",
            },
            {
              id: 3,
              name: "Designer Bag",
              price: 149.99,
              image:
                "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
              description: "Stylish leather messenger bag",
            },
            {
              id: 4,
              name: "Modern Lamp",
              price: 79.99,
              image:
                "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
              description: "Contemporary lighting solution",
            },
          ].map((product) => (
            <Card key={product.id}>
              <CardContent className="p-4">
                <div
                  className="aspect-square rounded-lg bg-cover bg-center mb-4"
                  style={{
                    backgroundImage: `url(${product.image})`,
                  }}
                />
                <h3 className="font-semibold mb-2">{product.name}</h3>
                <p className="text-muted-foreground mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold">${product.price}</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

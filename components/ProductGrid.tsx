"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    description: "Premium wireless headphones with noise cancellation",
    category: "electronics",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
    description: "Feature-rich smartwatch with health tracking",
    category: "electronics",
  },
  {
    id: 3,
    name: "Classic Watch",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314",
    description: "Timeless classic watch design",
    category: "fashion",
  },
  {
    id: 4,
    name: "Leather Bag",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
    description: "Handcrafted leather messenger bag",
    category: "fashion",
  },
  {
    id: 5,
    name: "Table Lamp",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    description: "Modern table lamp with adjustable brightness",
    category: "home-living",
  },
  {
    id: 6,
    name: "Throw Pillow",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2",
    description: "Decorative throw pillow with unique design",
    category: "home-living",
  },
];

export function ProductGrid() {
  const addToCart = (productId: number) => {
    toast.success("Added to cart!");
  };

  return (
    <div className="ml-8">
      {" "}
      {/* 👈 thoda right side shift */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="flex flex-col">
            <CardContent className="p-4">
              <div
                className="aspect-square rounded-lg bg-cover bg-center mb-4"
                style={{ backgroundImage: `url(${product.image})` }}
              />
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">
                {product.description}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-lg font-bold">${product.price}</span>
                <Button
                  onClick={() => addToCart(product.id)}
                  variant="default"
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
    </div>
  );
}

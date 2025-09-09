'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';

const categories = {
  electronics: {
    title: 'Electronics',
    products: [
      {
        id: 1,
        name: 'Wireless Headphones',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
        description: 'Premium wireless headphones with noise cancellation',
      },
      {
        id: 2,
        name: 'Smart Watch',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12',
        description: 'Feature-rich smartwatch with health tracking',
      },
      {
        id: 7,
        name: 'Wireless Speaker',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1',
        description: 'Portable Bluetooth speaker with rich sound',
      },
      {
        id: 8,
        name: 'Digital Camera',
        price: 599.99,
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32',
        description: 'Professional-grade digital camera',
      },
    ],
  },
  fashion: {
    title: 'Fashion',
    products: [
      {
        id: 3,
        name: 'Classic Watch',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314',
        description: 'Timeless classic watch design',
      },
      {
        id: 4,
        name: 'Leather Bag',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa',
        description: 'Handcrafted leather messenger bag',
      },
      {
        id: 9,
        name: 'Designer Sunglasses',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083',
        description: 'Stylish UV protection sunglasses',
      },
      {
        id: 10,
        name: 'Premium Wallet',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93',
        description: 'Genuine leather bifold wallet',
      },
    ],
  },
  'home-living': {
    title: 'Home & Living',
    products: [
      {
        id: 5,
        name: 'Table Lamp',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c',
        description: 'Modern table lamp with adjustable brightness',
      },
      {
        id: 6,
        name: 'Throw Pillow',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2',
        description: 'Decorative throw pillow with unique design',
      },
      {
        id: 11,
        name: 'Wall Clock',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1525182008055-f88b95ff7980',
        description: 'Modern minimalist wall clock',
      },
      {
        id: 12,
        name: 'Ceramic Vase',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d',
        description: 'Handcrafted decorative vase',
      },
    ],
  },
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories[params.slug as keyof typeof categories];

  if (!category) {
    return <div>Category not found</div>;
  }

  const addToCart = (productId: number) => {
    toast.success('Added to cart!');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-bold mb-8">{category.title}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {category.products.map((product) => (
            <Card key={product.id} className="flex flex-col">
              <CardContent className="p-4">
                <div
                  className="aspect-square rounded-lg bg-cover bg-center mb-4"
                  style={{ backgroundImage: `url(${product.image})` }}
                />
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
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
      </main>
      <Footer />
    </div>
  );
}
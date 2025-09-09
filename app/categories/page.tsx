'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

const categories = [
  {
    title: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661',
    href: '/categories/electronics',
    description: 'Latest gadgets and electronic devices',
  },
  {
    title: 'Fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050',
    href: '/categories/fashion',
    description: 'Trendy clothing and accessories',
  },
  {
    title: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a',
    href: '/categories/home-living',
    description: 'Modern home decor and furnishings',
  },
];

export default function CategoriesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-bold mb-8">Shop by Category</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card key={category.title} className="overflow-hidden">
              <CardContent className="p-0">
                <Link href={category.href} className="block relative group">
                  <div
                    className="aspect-[4/3] bg-cover bg-center"
                    style={{ backgroundImage: `url(${category.image})` }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">{category.title}</h3>
                    <p className="text-white/90 text-sm">{category.description}</p>
                  </div>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
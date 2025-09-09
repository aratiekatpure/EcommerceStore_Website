/* eslint-disable @next/next/no-img-element */
// components/Deals.tsx
"use client";
import { useEffect, useState } from "react";

interface Deal {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
}

export default function Deals() {
  const [deals, setDeals] = useState<Deal[]>([]);

  useEffect(() => {
    fetch("/deals.json") // Fetch deals from static JSON file
      .then((res) => res.json())
      .then((data) => setDeals(data))
      .catch((error) => console.error("Error fetching deals:", error));
  }, []);

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Special Deals</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {deals.map((deal) => (
          <div key={deal.id} className="border rounded-lg p-4 shadow-lg">
            <img
              src={deal.image}
              alt={deal.title}
              className="w-full h-40 object-cover rounded"
            />
            <h2 className="text-xl font-semibold mt-2">{deal.title}</h2>
            <p className="text-gray-600">{deal.description}</p>
            <p className="text-lg font-bold mt-2">{deal.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

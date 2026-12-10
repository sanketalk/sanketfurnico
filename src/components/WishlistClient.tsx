"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Category, Product } from "@/types/furnico";
import { useFurnico } from "./FurnicoProvider";
import { ProductCard } from "./ProductCard";

export function WishlistClient({
  products,
  categories,
  whatsappNumber,
}: {
  products: Product[];
  categories: Category[];
  whatsappNumber: string;
}) {
  const { wishlist } = useFurnico();
  const saved = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];
  const catMap = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
            <Heart className="w-4 h-4" />
            Saved Items
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424] mt-2">
            Your Wishlist ({saved.length})
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {saved.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E0D8] bg-[#F7F5F0] p-12 text-center space-y-4">
            <h2 className="font-serif text-2xl text-[#242424]">Your wishlist is empty</h2>
            <p className="text-sm text-[#555555] max-w-md mx-auto">
              Tap the heart icon on any sofa, bed, wardrobe, or dining suite to save it here for
              your showroom visit.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-[#E87524] text-white text-xs font-semibold px-6 py-3 rounded-md"
            >
              Explore Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {saved.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                categoryName={catMap[p.categorySlug]}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

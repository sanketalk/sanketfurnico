"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Compass, RotateCcw } from "lucide-react";
import type { Category, Product } from "@/types/furnico";
import { ProductCard } from "./ProductCard";

export function FurnitureFinderClient({
  categories,
  products,
  whatsappNumber,
}: {
  categories: Category[];
  products: Product[];
  whatsappNumber: string;
}) {
  const [categorySlug, setCategorySlug] = useState("all");
  const [room, setRoom] = useState("all");
  const [budget, setBudget] = useState("all");
  const [style, setStyle] = useState("all");

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, c.name])),
    [categories]
  );

  const recommendations = useMemo(() => {
    return products.filter((p) => {
      if (categorySlug !== "all" && p.categorySlug !== categorySlug) return false;
      if (room !== "all" && p.room !== room) return false;
      if (style !== "all" && p.style !== style) return false;

      if (budget !== "all") {
        if (budget === "under25") {
          if (p.priceOnRequest || p.price === null || p.price > 25000) return false;
        } else if (budget === "25to50") {
          if (p.priceOnRequest || p.price === null || p.price < 25000 || p.price > 50000)
            return false;
        } else if (budget === "above50") {
          if (!p.priceOnRequest && (p.price === null || p.price < 50000)) return false;
        }
      }
      return true;
    });
  }, [products, categorySlug, room, budget, style]);

  const reset = () => {
    setCategorySlug("all");
    setRoom("all");
    setBudget("all");
    setStyle("all");
  };

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
            <Compass className="w-4 h-4" />
            Interactive Discovery
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424] mt-2">
            Guided Furniture Finder
          </h1>
          <p className="text-sm sm:text-base text-[#555555] max-w-2xl mt-3">
            Answer four quick prompts to surface matching pieces directly from our active Furnico
            catalogue.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="bg-[#F7F5F0] rounded-2xl border border-[#E5E0D8] p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#777777] mb-2">
                1. What furniture are you looking for?
              </label>
              <select
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className="w-full rounded-md border border-[#DED7CC] bg-white px-3.5 py-3 text-sm outline-none focus:border-[#E87524]"
              >
                <option value="all">Any Furniture Type</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#777777] mb-2">
                2. Which room?
              </label>
              <select
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full rounded-md border border-[#DED7CC] bg-white px-3.5 py-3 text-sm outline-none focus:border-[#E87524]"
              >
                <option value="all">Any Room</option>
                <option value="Living Room">Living Room</option>
                <option value="Bedroom">Bedroom</option>
                <option value="Dining Room">Dining Room</option>
                <option value="Office">Office</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Pooja / Study">Pooja / Study</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#777777] mb-2">
                3. Approximate budget?
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-md border border-[#DED7CC] bg-white px-3.5 py-3 text-sm outline-none focus:border-[#E87524]"
              >
                <option value="all">Any Budget</option>
                <option value="under25">Under ₹25,000</option>
                <option value="25to50">₹25,000 – ₹50,000</option>
                <option value="above50">₹50,000+ & Custom Quotes</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#777777] mb-2">
                4. Preferred style?
              </label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full rounded-md border border-[#DED7CC] bg-white px-3.5 py-3 text-sm outline-none focus:border-[#E87524]"
              >
                <option value="all">All Styles</option>
                <option value="Modern">Modern</option>
                <option value="Minimalist">Minimalist</option>
                <option value="Classic">Classic</option>
                <option value="Traditional">Traditional</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E0D8] text-xs">
            <span className="text-[#555555]">
              Found <strong className="text-[#242424]">{recommendations.length}</strong> matching
              showroom items
            </span>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 font-semibold text-[#E87524] hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Answers
            </button>
          </div>
        </div>

        {recommendations.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E0D8] bg-[#F7F5F0] p-12 text-center space-y-4">
            <h2 className="font-serif text-2xl text-[#242424]">
              No exact match across all 4 preferences
            </h2>
            <p className="text-sm text-[#555555] max-w-md mx-auto">
              Broaden one option above or commission a custom-made piece tailored to your room and
              budget.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="bg-[#242424] text-white text-xs font-semibold px-5 py-3 rounded-md"
              >
                Reset Preferences
              </button>
              <Link
                href="/custom-furniture"
                className="bg-[#E87524] text-white text-xs font-semibold px-5 py-3 rounded-md"
              >
                Request Custom Furniture
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recommendations.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                categoryName={categoryMap[p.categorySlug]}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

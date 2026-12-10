"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Share2 } from "lucide-react";
import type { Product, RoomInspirationItem } from "@/types/furnico";
import { formatINR } from "@/lib/whatsapp";

const SPACE_FILTERS = [
  "All Spaces",
  "Living Room",
  "Bedroom",
  "Dining Room",
  "Office",
  "Small Spaces",
  "Modern Interiors",
  "Traditional Interiors",
] as const;

export function RoomInspirationClient({
  items,
  products,
  initialSpace = "All Spaces",
}: {
  items: RoomInspirationItem[];
  products: Product[];
  initialSpace?: string;
}) {
  const [selectedSpace, setSelectedSpace] = useState(
    SPACE_FILTERS.includes(initialSpace as (typeof SPACE_FILTERS)[number])
      ? initialSpace
      : "All Spaces"
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const productBySlug = useMemo(
    () => Object.fromEntries(products.map((p) => [p.slug, p])),
    [products]
  );

  const filtered = useMemo(() => {
    if (selectedSpace === "All Spaces") return items;
    return items.filter((i) => i.category === selectedSpace);
  }, [items, selectedSpace]);

  const handleShare = async (item: RoomInspirationItem) => {
    const url = `${window.location.origin}/room-inspiration?space=${encodeURIComponent(
      item.category
    )}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: item.title, text: item.description, url });
        return;
      } catch {
        // fallback
      }
    }
    await navigator.clipboard.writeText(url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
              Editorial Interiors
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424] mt-2">
              Room Inspiration
            </h1>
            <p className="text-sm sm:text-base text-[#555555] max-w-2xl mt-3">
              Curated residential and office vignettes pairing Furnico pieces across living rooms,
              bedrooms, dining spaces, and compact homes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SPACE_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedSpace(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                  selectedSpace === cat
                    ? "bg-[#242424] text-white border-[#242424]"
                    : "bg-white text-[#555555] border-[#DED7CC] hover:border-[#242424]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {filtered.map((item) => {
          const linkedProducts = item.productSlugs
            .map((s) => productBySlug[s])
            .filter(Boolean) as Product[];

          return (
            <article
              key={item.id}
              className="rounded-2xl overflow-hidden border border-[#E5E0D8] bg-[#F7F5F0] grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto min-h-[280px] bg-[#EDE8DF]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#E87524] font-semibold">
                      {item.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleShare(item)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#777777] hover:text-[#242424]"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          Share
                        </>
                      )}
                    </button>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242424]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#555555] leading-relaxed">{item.description}</p>
                </div>

                {linkedProducts.length > 0 && (
                  <div className="space-y-2.5 pt-4 border-t border-[#F0ECE4]">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#A68B70] font-semibold">
                      Featured Furniture in This Look
                    </p>
                    <div className="space-y-2">
                      {linkedProducts.map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#F7F5F0] border border-transparent hover:border-[#E5E0D8] transition-colors"
                        >
                          <img
                            src={p.images[0] || "/images/hero-living-room.jpg"}
                            alt={p.name}
                            className="w-12 h-12 rounded object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-[#242424] truncate">{p.name}</p>
                            <p className="text-xs text-[#E87524] font-semibold">
                              {formatINR(p.price, p.priceOnRequest)}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#777777]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 bg-[#242424] hover:bg-[#E87524] text-white text-xs font-semibold px-5 py-3 rounded-md transition-colors"
                  >
                    View Products in Catalogue
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

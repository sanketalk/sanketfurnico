"use client";

import React from "react";
import Link from "next/link";
import { GitCompare, MessageCircle, X } from "lucide-react";
import type { Category, Product } from "@/types/furnico";
import { useFurnico } from "./FurnicoProvider";
import { buildProductWhatsAppMessage, buildWhatsAppHref, formatINR } from "@/lib/whatsapp";

export function CompareClient({
  products,
  categories,
  whatsappNumber,
}: {
  products: Product[];
  categories: Category[];
  whatsappNumber: string;
}) {
  const { compareIds, removeCompare, clearCompare } = useFurnico();
  const selected = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  const catMap = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
              <GitCompare className="w-4 h-4" />
              Side-by-Side Comparison
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424] mt-2">
              Compare Products ({selected.length}/3)
            </h1>
          </div>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="text-xs font-semibold text-[#E87524] hover:underline"
            >
              Clear Comparison
            </button>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {selected.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E0D8] bg-[#F7F5F0] p-12 text-center space-y-4">
            <h2 className="font-serif text-2xl text-[#242424]">
              No products selected for comparison
            </h2>
            <p className="text-sm text-[#555555] max-w-md mx-auto">
              Use the compare button on up to three furniture cards to compare dimensions,
              materials, finishes, and pricing side by side.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-[#E87524] text-white text-xs font-semibold px-6 py-3 rounded-md"
            >
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr>
                  <th className="w-44 text-left p-4 align-top text-xs uppercase tracking-[0.16em] text-[#777777] border-b border-[#E5E0D8]">
                    Specification
                  </th>
                  {selected.map((p) => (
                    <th
                      key={p.id}
                      className="p-4 align-top text-left border-b border-[#E5E0D8] min-w-[220px]"
                    >
                      <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#F7F5F0] border border-[#E5E0D8] mb-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeCompare(p.id)}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white text-[#242424] flex items-center justify-center shadow"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <Link
                        href={`/products/${p.slug}`}
                        className="font-serif text-lg font-medium text-[#242424] hover:text-[#E87524]"
                      >
                        {p.name}
                      </Link>
                      <p className="text-xs font-mono text-[#777777] mt-0.5">{p.sku}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4] text-sm">
                {[
                  {
                    label: "Category",
                    render: (p: Product) => catMap[p.categorySlug] || p.categorySlug,
                  },
                  {
                    label: "Price",
                    render: (p: Product) => (
                      <span className="font-semibold text-[#E87524]">
                        {formatINR(p.price, p.priceOnRequest)}
                      </span>
                    ),
                  },
                  { label: "Dimensions", render: (p: Product) => p.dimensions },
                  { label: "Material", render: (p: Product) => p.material },
                  { label: "Finish", render: (p: Product) => p.finish },
                  {
                    label: "Colours",
                    render: (p: Product) => p.colors.map((c) => c.name).join(", "),
                  },
                  { label: "Availability", render: (p: Product) => p.availability },
                  { label: "Style", render: (p: Product) => p.style },
                  {
                    label: "Specifications",
                    render: (p: Product) =>
                      Object.entries(p.specs)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(" · ") || "—",
                  },
                ].map((row) => (
                  <tr key={row.label}>
                    <td className="p-4 font-semibold text-xs uppercase tracking-[0.12em] text-[#777777] bg-[#F7F5F0]/60">
                      {row.label}
                    </td>
                    {selected.map((p) => (
                      <td key={p.id} className="p-4 text-[#242424]">
                        {row.render(p)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="p-4" />
                  {selected.map((p) => {
                    const url =
                      typeof window !== "undefined"
                        ? `${window.location.origin}/products/${p.slug}`
                        : `/products/${p.slug}`;
                    return (
                      <td key={p.id} className="p-4">
                        <a
                          href={buildWhatsAppHref(
                            whatsappNumber,
                            buildProductWhatsAppMessage({ name: p.name, sku: p.sku, url })
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 bg-[#E87524] text-white text-xs font-semibold px-4 py-2.5 rounded-md w-full"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Enquire on WhatsApp
                        </a>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

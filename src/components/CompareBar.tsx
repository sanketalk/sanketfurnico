"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitCompare, X } from "lucide-react";
import type { Product } from "@/types/furnico";
import { useFurnico } from "./FurnicoProvider";

export function CompareBar({ products }: { products: Product[] }) {
  const pathname = usePathname();
  const { compareIds, removeCompare, clearCompare } = useFurnico();

  if (
    compareIds.length === 0 ||
    pathname === "/compare" ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/qr/")
  ) {
    return null;
  }

  const selected = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  if (selected.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94vw] max-w-3xl bg-[#242424] text-white rounded-xl shadow-2xl border border-white/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
      <div className="flex items-center gap-3 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E87524]">
          <GitCompare className="w-4 h-4" />
          Compare ({selected.length}/3)
        </span>
        <div className="flex items-center gap-2">
          {selected.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-2 bg-white/10 rounded-lg px-2 py-1 text-xs"
            >
              <img
                src={p.images[0] || "/images/hero-living-room.jpg"}
                alt={p.name}
                className="w-6 h-6 rounded object-cover"
              />
              <span className="max-w-[110px] truncate">{p.name}</span>
              <button
                type="button"
                aria-label={`Remove ${p.name} from compare`}
                onClick={() => removeCompare(p.id)}
                className="text-white/70 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <button
          type="button"
          onClick={clearCompare}
          className="text-xs text-[#CFCAC2] hover:text-white px-2 py-1"
        >
          Clear
        </button>
        <Link
          href="/compare"
          className="bg-[#E87524] hover:bg-[#D46517] text-white text-xs font-semibold px-4 py-2 rounded-md transition-colors"
        >
          Compare Now
        </Link>
      </div>
    </div>
  );
}

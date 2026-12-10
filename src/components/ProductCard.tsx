"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, GitCompare, Heart, MessageCircle } from "lucide-react";
import type { Product } from "@/types/furnico";
import { useFurnico } from "./FurnicoProvider";
import { buildProductWhatsAppMessage, buildWhatsAppHref, formatINR } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
  categoryName?: string;
  whatsappNumber?: string;
}

export function ProductCard({
  product,
  categoryName,
  whatsappNumber = "",
}: ProductCardProps) {
  const { isWishlisted, toggleWishlist, compareIds, toggleCompare } = useFurnico();
  const wishlisted = isWishlisted(product.id);
  const compared = compareIds.includes(product.id);

  const productUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/products/${product.slug}`
      : `/products/${product.slug}`;

  const waHref = buildWhatsAppHref(
    whatsappNumber,
    buildProductWhatsAppMessage({
      name: product.name,
      sku: product.sku,
      url: productUrl,
    })
  );

  return (
    <article className="group bg-white rounded-xl border border-[#EAE5DC] overflow-hidden transition-all duration-300 hover:shadow-[0_16px_40px_rgba(36,36,36,0.08)] hover:border-[#D7CFC2] flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F5F0]">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0] || "/images/hero-living-room.jpg"}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Subtle status pill */}
        <span className="absolute top-3 left-3 bg-white/92 backdrop-blur-xs text-[#242424] text-[11px] font-medium px-2.5 py-1 rounded-full border border-[#E5E0D8]">
          {product.availability}
        </span>

        {/* Wishlist & Compare actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleWishlist(product.id)}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-xs border transition-colors ${
              wishlisted
                ? "bg-[#E87524] text-white border-[#E87524]"
                : "bg-white/92 text-[#242424] border-[#E5E0D8] hover:text-[#E87524]"
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            title={compared ? "Remove from comparison" : "Compare (up to 3)"}
            aria-label="Compare product"
            onClick={() => toggleCompare(product.id)}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-xs border transition-colors ${
              compared
                ? "bg-[#242424] text-white border-[#242424]"
                : "bg-white/92 text-[#242424] border-[#E5E0D8] hover:text-[#E87524]"
            }`}
          >
            <GitCompare className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#A68B70] font-semibold">
            {categoryName || product.categorySlug.replace("-", " ")}
          </p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="mt-1 font-serif text-lg font-medium text-[#242424] group-hover:text-[#E87524] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-xs text-[#777777] line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#F2EFE8] space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-base font-semibold text-[#242424]">
              {formatINR(product.price, product.priceOnRequest)}
            </span>
            <span className="text-[11px] text-[#777777]">{product.dimensions.split("(")[0].trim()}</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#242424] border border-[#DED7CC] hover:border-[#242424] rounded-md py-2.5 px-3 transition-colors"
            >
              View Details
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-[#E87524] hover:bg-[#D46517] rounded-md py-2.5 px-3 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

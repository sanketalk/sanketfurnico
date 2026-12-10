"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { ArrowLeft, Printer } from "lucide-react";
import type { Product } from "@/types/furnico";
import { formatINR } from "@/lib/whatsapp";

export function QRLabelClient({ product }: { product: Product }) {
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [targetUrl, setTargetUrl] = useState(`/products/${product.slug}`);

  useEffect(() => {
    const fullUrl = `${window.location.origin}/products/${product.slug}`;
    setTargetUrl(fullUrl);
    QRCode.toDataURL(fullUrl, {
      width: 320,
      margin: 2,
      color: { dark: "#242424", light: "#FFFFFF" },
    }).then(setQrDataUrl);
  }, [product.slug]);

  return (
    <div className="min-h-screen bg-[#F7F5F0] py-12 px-4">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="flex items-center justify-between no-print">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#242424] hover:text-[#E87524]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Product
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs font-semibold px-4 py-2.5 rounded-md"
          >
            <Printer className="w-4 h-4" />
            Print Showroom Label
          </button>
        </div>

        {/* Printable Tag */}
        <div className="bg-white border-2 border-[#242424] rounded-2xl p-8 shadow-lg text-center space-y-5">
          <div className="border-b border-[#E5E0D8] pb-4">
            <p className="font-serif text-2xl font-semibold tracking-[0.12em] text-[#242424]">
              FURNICO
            </p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#A68B70] mt-0.5">
              Showroom QR Catalogue · Est. 1987 · Midnapore
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-mono text-[#777777]">SKU: {product.sku}</p>
            <h1 className="font-serif text-2xl font-medium text-[#242424]">{product.name}</h1>
            <p className="text-lg font-semibold text-[#E87524] pt-1">
              {formatINR(product.price, product.priceOnRequest)}
            </p>
          </div>

          <div className="flex justify-center py-2">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code for ${product.name}`}
                className="w-52 h-52 border border-[#E5E0D8] rounded-xl p-2 bg-white"
              />
            ) : (
              <div className="w-52 h-52 bg-[#F7F5F0] rounded-xl animate-pulse" />
            )}
          </div>

          <div className="bg-[#F7F5F0] rounded-xl p-4 text-xs text-[#555555] space-y-1">
            <p>
              <strong className="text-[#242424]">Dimensions:</strong> {product.dimensions}
            </p>
            <p>
              <strong className="text-[#242424]">Material:</strong> {product.material}
            </p>
            <p className="text-[11px] text-[#777777] pt-1">
              Scan with your phone camera to view photos, variants, room fit & WhatsApp enquiry.
            </p>
            <p className="text-[10px] font-mono text-[#999999] break-all">{targetUrl}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

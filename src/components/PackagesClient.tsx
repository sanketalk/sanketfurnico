"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Package, X } from "lucide-react";
import type { Product, RoomPackage, SiteContent } from "@/types/furnico";
import { buildWhatsAppHref, formatINR } from "@/lib/whatsapp";

export function PackagesClient({
  packages,
  products,
  siteContent,
}: {
  packages: RoomPackage[];
  products: Product[];
  siteContent: SiteContent;
}) {
  const [activePackage, setActivePackage] = useState<RoomPackage | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const productBySlug = useMemo(
    () => Object.fromEntries(products.map((p) => [p.slug, p])),
    [products]
  );

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePackage || !name.trim() || !phone.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "package",
          customerName: name,
          phone,
          productName: activePackage.title,
          message:
            note.trim() ||
            `Enquiring about ${activePackage.title} (${activePackage.roomType}).`,
        }),
      });
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
            <Package className="w-4 h-4" />
            Curated Room Suites
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424] mt-2">
            Complete Room Packages
          </h1>
          <p className="text-sm sm:text-base text-[#555555] max-w-2xl mt-3 leading-relaxed">
            Furnish an entire room with coordinated finishes and proportions. Enquire on any suite
            to customize pieces, wood shades, and pricing for your home or office.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {packages.map((pkg) => {
          const items = pkg.productSlugs
            .map((s) => productBySlug[s])
            .filter(Boolean) as Product[];
          const waHref = buildWhatsAppHref(
            siteContent.contact.whatsappNumber,
            `Hello Furnico Midnapore, I would like a quote for the ${pkg.title} including: ${items
              .map((i) => `${i.name} (${i.sku})`)
              .join(", ")}.`
          );

          return (
            <div
              key={pkg.id}
              className="rounded-2xl overflow-hidden border border-[#E5E0D8] bg-white flex flex-col shadow-xs"
            >
              <div className="aspect-[16/10] bg-[#F7F5F0] overflow-hidden">
                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#A68B70] font-semibold">
                    {pkg.roomType} · {pkg.subtitle}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242424]">
                    {pkg.title}
                  </h2>
                  <p className="text-sm text-[#555555] leading-relaxed">{pkg.description}</p>
                  <p className="text-xs font-semibold text-[#E87524]">{pkg.priceLabel}</p>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#F0ECE4]">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                    Included Pieces ({items.length})
                  </p>
                  <div className="space-y-2">
                    {items.map((p) => (
                      <Link
                        key={p.id}
                        href={`/products/${p.slug}`}
                        className="flex items-center gap-3 p-2 rounded-lg bg-[#F7F5F0] hover:border-[#E87524] border border-transparent transition-colors"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-11 h-11 rounded object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm font-medium text-[#242424] truncate">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-[#777777]">
                            {p.sku} · {formatINR(p.price, p.priceOnRequest)}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#777777]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs font-semibold py-3.5 px-4 rounded-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enquire Package on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePackage(pkg);
                      setDone(false);
                    }}
                    className="border border-[#242424] hover:bg-[#242424] hover:text-white text-[#242424] text-xs font-semibold py-3.5 px-4 rounded-md transition-colors"
                  >
                    Request Package Quote
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {activePackage && (
        <div className="fixed inset-0 z-50 bg-[#242424]/55 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-[#E5E0D8] shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl text-[#242424]">{activePackage.title}</h3>
              <button
                type="button"
                onClick={() => setActivePackage(null)}
                className="p-1 text-[#777777]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {done ? (
              <div className="py-6 text-center space-y-3">
                <Check className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="font-serif text-xl text-[#242424]">Package Enquiry Sent</p>
                <p className="text-xs text-[#555555]">
                  Our Midnapore showroom team will contact you to confirm suite pricing and
                  finishes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEnquiry} className="space-y-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name *"
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number *"
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
                />
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Preferred finishes, room size, or customization notes..."
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#E87524] text-white font-semibold py-3 rounded-md text-sm"
                >
                  {submitting ? "Sending..." : "Submit Package Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

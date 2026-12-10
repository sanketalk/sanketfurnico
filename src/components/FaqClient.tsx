"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, MessageCircle } from "lucide-react";
import type { FAQItem } from "@/types/furnico";
import { buildWhatsAppHref } from "@/lib/whatsapp";

export function FaqClient({
  faqs,
  whatsappNumber,
}: {
  faqs: FAQItem[];
  whatsappNumber: string;
}) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(faqs.map((f) => f.category)))],
    [faqs]
  );
  const [activeCat, setActiveCat] = useState("All");
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const visible = activeCat === "All" ? faqs : faqs.filter((f) => f.category === activeCat);

  const waHref = buildWhatsAppHref(
    whatsappNumber,
    "Hello Furnico Midnapore, I have a question that wasn't covered in the FAQs."
  );

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
              Helpful Information
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424] mt-2">
              Frequently Asked Questions
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                  activeCat === cat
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

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-4">
        {visible.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="rounded-xl border border-[#E5E0D8] bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F7F5F0]/60 transition-colors"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#A68B70] font-semibold">
                    {faq.category}
                  </span>
                  <h2 className="font-serif text-lg font-medium text-[#242424] mt-0.5">
                    {faq.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#E87524] shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-1 text-sm text-[#555555] leading-relaxed border-t border-[#F2EFE8]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}

        <div className="mt-10 bg-[#F7F5F0] rounded-2xl p-6 sm:p-8 border border-[#E5E0D8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl text-[#242424]">Still have a question?</h3>
            <p className="text-xs sm:text-sm text-[#555555] mt-1">
              Message our Midnapore showroom team on WhatsApp or submit a contact note.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E87524] text-white text-xs font-semibold px-5 py-3 rounded-md"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="bg-white border border-[#DED7CC] text-[#242424] text-xs font-semibold px-5 py-3 rounded-md"
            >
              Contact Form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

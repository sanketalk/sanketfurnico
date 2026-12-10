import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | Furnico",
};

export default function TermsPage() {
  return (
    <div className="bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
          Policy Information
        </span>
        <h1 className="font-serif text-4xl font-medium text-[#242424]">Terms & Conditions</h1>
        <p className="text-sm text-[#555555] leading-relaxed">
          This website serves as Furnico&apos;s digital furniture catalogue and enquiry platform
          for our showroom in Midnapore, West Bengal. Product availability, timber grains, fabric
          shades, and bespoke dimensions are confirmed directly with our showroom team at the time
          of order.
        </p>
        <p className="text-sm text-[#555555] leading-relaxed">
          Room Size Calculator outputs are spatial estimates for guidance only; please verify wall,
          doorway, and staircase measurements prior to confirming custom or large-format orders.
        </p>
      </div>
    </div>
  );
}

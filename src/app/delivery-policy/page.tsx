import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delivery Policy | Furnico",
};

export default function DeliveryPolicyPage() {
  return (
    <div className="bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
          Policy Information
        </span>
        <h1 className="font-serif text-4xl font-medium text-[#242424]">Delivery & Fitting Policy</h1>
        <p className="text-sm text-[#555555] leading-relaxed">
          Delivery timelines, transportation charges (if applicable), and on-site installation for
          beds, wardrobes, and modular furniture across Medinipur and Paschim Medinipur are
          confirmed directly by our showroom team when your order is placed.
        </p>
        <p className="text-sm text-[#555555] leading-relaxed">
          In-stock items and made-to-order pieces carry different lead times depending on finish
          and customization requirements. Please contact our showroom on WhatsApp or visit Kanak De
          Guitarist Ln, Midnapore for exact scheduling.
        </p>
      </div>
    </div>
  );
}

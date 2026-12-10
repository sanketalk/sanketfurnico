import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Furnico",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
          Policy Information
        </span>
        <h1 className="font-serif text-4xl font-medium text-[#242424]">Privacy Policy</h1>
        <p className="text-sm text-[#555555] leading-relaxed">
          Furnico respects your privacy. Information submitted through our contact, callback, or
          custom furniture enquiry forms—such as your name, phone number, optional email, room
          dimensions, and reference images—is used solely to respond to your furniture enquiry and
          provide showroom assistance.
        </p>
        <p className="text-sm text-[#555555] leading-relaxed">
          Wishlist and comparison selections are stored locally in your browser so you can browse
          without creating an account. Furnico does not sell or rent customer enquiry information
          to third parties.
        </p>
      </div>
    </div>
  );
}

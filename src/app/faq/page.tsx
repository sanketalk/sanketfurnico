import React from "react";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/db";
import { FaqClient } from "@/components/FaqClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "FAQs | Furnico Midnapore",
  description:
    "Answers to common questions about Furnico's showroom location, product enquiries, delivery, installation, and custom furniture.",
};

export default function FaqPage() {
  const content = getSiteContent();
  return (
    <FaqClient
      faqs={content.faqs}
      whatsappNumber={content.contact.whatsappNumber}
    />
  );
}

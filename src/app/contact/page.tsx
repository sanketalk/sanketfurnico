import React from "react";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/db";
import { ContactClient } from "@/components/ContactClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Furnico | Furniture Showroom in Midnapore",
  description:
    "Contact Furnico at Kanak De Guitarist Ln, Midnapore for product enquiries, custom builds, and showroom visits.",
};

export default function ContactPage() {
  const siteContent = getSiteContent();
  return <ContactClient siteContent={siteContent} />;
}

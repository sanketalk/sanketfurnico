import React from "react";
import type { Metadata } from "next";
import { getProducts, getSiteContent } from "@/lib/db";
import { PackagesClient } from "@/components/PackagesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Complete Room Packages | Living, Bedroom, Dining & Office | Furnico",
  description:
    "Explore coordinated Living Room, Bedroom, Dining, and Office furniture packages at Furnico Medinipur.",
};

export default function PackagesPage() {
  const siteContent = getSiteContent();
  const products = getProducts();
  return (
    <PackagesClient
      packages={siteContent.packages}
      products={products}
      siteContent={siteContent}
    />
  );
}

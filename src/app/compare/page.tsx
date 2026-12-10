import React from "react";
import type { Metadata } from "next";
import { getCategories, getProducts, getSiteContent } from "@/lib/db";
import { CompareClient } from "@/components/CompareClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Compare Furniture | Furnico Medinipur",
  description: "Compare dimensions, materials, finishes, and prices of up to 3 Furnico pieces.",
};

export default function ComparePage() {
  const products = getProducts();
  const categories = getCategories();
  const content = getSiteContent();
  return (
    <CompareClient
      products={products}
      categories={categories}
      whatsappNumber={content.contact.whatsappNumber}
    />
  );
}

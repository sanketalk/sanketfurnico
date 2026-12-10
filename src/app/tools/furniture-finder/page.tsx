import React from "react";
import type { Metadata } from "next";
import { getCategories, getProducts, getSiteContent } from "@/lib/db";
import { FurnitureFinderClient } from "@/components/FurnitureFinderClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guided Furniture Finder | Furnico Medinipur",
  description:
    "Discover matching sofas, beds, wardrobes, dining tables, and office furniture based on your room, budget, and style.",
};

export default function FurnitureFinderPage() {
  const categories = getCategories();
  const products = getProducts();
  const content = getSiteContent();

  return (
    <FurnitureFinderClient
      categories={categories}
      products={products}
      whatsappNumber={content.contact.whatsappNumber}
    />
  );
}

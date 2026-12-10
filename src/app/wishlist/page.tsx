import React from "react";
import type { Metadata } from "next";
import { getCategories, getProducts, getSiteContent } from "@/lib/db";
import { WishlistClient } from "@/components/WishlistClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Saved Wishlist | Furnico Medinipur",
  description: "View your saved furniture pieces from Furnico Midnapore.",
};

export default function WishlistPage() {
  const products = getProducts();
  const categories = getCategories();
  const content = getSiteContent();
  return (
    <WishlistClient
      products={products}
      categories={categories}
      whatsappNumber={content.contact.whatsappNumber}
    />
  );
}

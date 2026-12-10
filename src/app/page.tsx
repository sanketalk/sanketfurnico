import React from "react";
import { getCategories, getProducts, getSiteContent } from "@/lib/db";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const categories = getCategories();
  const products = getProducts();
  const siteContent = getSiteContent();

  return (
    <HomeClient
      categories={categories}
      products={products}
      siteContent={siteContent}
    />
  );
}

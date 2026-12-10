import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCategories,
  getCategoryBySlug,
  getProductBySlug,
  getProducts,
  getSiteContent,
} from "@/lib/db";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found | Furnico" };
  return {
    title: product.seoTitle || `${product.name} (${product.sku}) | Furnico Medinipur`,
    description: product.seoDescription || product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const allProducts = getProducts();
  const categories = getCategories();
  const siteContent = getSiteContent();

  return (
    <ProductDetailClient
      product={product}
      category={category}
      allProducts={allProducts}
      categories={categories}
      siteContent={siteContent}
    />
  );
}

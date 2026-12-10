import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://furnicomedinipur.example";
  const staticRoutes = [
    "",
    "/shop",
    "/custom-furniture",
    "/room-inspiration",
    "/packages",
    "/about",
    "/showroom",
    "/contact",
    "/faq",
    "/tools/room-calculator",
    "/tools/furniture-finder",
    "/compare",
    "/wishlist",
  ];

  const categories = getCategories();
  const products = getProducts();

  return [
    ...staticRoutes.map((r) => ({
      url: `${baseUrl}${r}`,
      lastModified: new Date(),
    })),
    ...categories.map((c) => ({
      url: `${baseUrl}/collections/${c.slug}`,
      lastModified: new Date(),
    })),
    ...products.map((p) => ({
      url: `${baseUrl}/products/${p.slug}`,
      lastModified: new Date(p.updatedAt),
    })),
  ];
}

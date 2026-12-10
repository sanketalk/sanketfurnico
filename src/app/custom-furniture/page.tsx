import React from "react";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/db";
import { CustomFurnitureClient } from "@/components/CustomFurnitureClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = getSiteContent();
  const seo = content.seoPages.find((s) => s.route === "/custom-furniture");
  return {
    title: seo?.title || "Custom-made Furniture in Medinipur | Furnico",
    description:
      seo?.description ||
      "Request bespoke solid wood beds, wardrobes, sofas, and modular furniture built to your dimensions at Furnico Midnapore.",
  };
}

export default function CustomFurniturePage() {
  const siteContent = getSiteContent();
  return <CustomFurnitureClient siteContent={siteContent} />;
}

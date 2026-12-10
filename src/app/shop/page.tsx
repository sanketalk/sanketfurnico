import React from "react";
import type { Metadata } from "next";
import { getCategories, getProducts, getSiteContent } from "@/lib/db";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = getSiteContent();
  const seo = content.seoPages.find((s) => s.route === "/shop");
  return {
    title: seo?.title || "Shop All Furniture | Furnico Medinipur",
    description:
      seo?.description ||
      "Browse sofas, beds, wardrobes, dining tables, office furniture, steel almirahs, modular kitchens, mattresses, and custom furniture at Furnico Midnapore.",
  };
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; collection?: string }>;
}) {
  const sp = await searchParams;
  const categories = getCategories();
  const products = getProducts();
  const siteContent = getSiteContent();

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
            Furnico Digital Catalogue · Medinipur
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#242424] mt-2">
            Explore Our Furniture Collection
          </h1>
          <p className="text-sm sm:text-base text-[#555555] max-w-2xl mt-3 leading-relaxed">
            Browse residential and commercial furniture across {categories.length} departments.
            Filter by specifications, dimensions, finish, or availability, and enquire directly on
            WhatsApp.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CatalogueBrowser
          products={products}
          categories={categories}
          initialQuery={sp.q || ""}
          initialCollection={sp.collection || ""}
          whatsappNumber={siteContent.contact.whatsappNumber}
        />
      </section>
    </div>
  );
}

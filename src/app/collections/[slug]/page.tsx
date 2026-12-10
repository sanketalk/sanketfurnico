import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import {
  getCategories,
  getCategoryBySlug,
  getProducts,
  getSiteContent,
} from "@/lib/db";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { buildWhatsAppHref } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found | Furnico" };
  return {
    title: category.seoTitle || `${category.name} in Medinipur | Furnico`,
    description: category.seoDescription || category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categories = getCategories();
  const products = getProducts();
  const siteContent = getSiteContent();

  const relatedCategories = categories.filter((c) =>
    category.relatedSlugs.includes(c.slug)
  );

  const waCategoryHref = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    `Hello Furnico Midnapore, I would like to enquire about your ${category.name} collection.`
  );

  return (
    <div className="bg-white">
      {/* Category Banner */}
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <nav className="text-xs text-[#777777] flex items-center gap-2">
              <Link href="/" className="hover:text-[#E87524]">
                Home
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-[#E87524]">
                Collections
              </Link>
              <span>/</span>
              <span className="text-[#242424] font-medium">{category.name}</span>
            </nav>

            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424]">
              {category.name}
            </h1>
            <p className="text-sm sm:text-base text-[#A68B70] font-medium">
              {category.tagline}
            </p>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed max-w-2xl">
              {category.description}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={waCategoryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire About {category.name}
              </a>
              <Link
                href="/custom-furniture"
                className="inline-flex items-center gap-2 bg-white border border-[#DED7CC] hover:border-[#242424] text-[#242424] text-xs sm:text-sm font-semibold px-5 py-3 rounded-md transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#E87524]" />
                Request Custom Size
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-[#E5E0D8] aspect-[16/10] shadow-md">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Listing + Category-Specific Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CatalogueBrowser
          products={products}
          categories={categories}
          lockedCategory={category}
          whatsappNumber={siteContent.contact.whatsappNumber}
        />
      </section>

      {/* Category FAQs */}
      {category.faqs.length > 0 && (
        <section className="bg-[#F7F5F0] border-t border-[#E5E0D8] py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
              Common Questions
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242424] mt-1 mb-6">
              {category.name} FAQs
            </h2>
            <div className="space-y-4">
              {category.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-5 border border-[#E5E0D8]"
                >
                  <h3 className="font-serif text-lg font-medium text-[#242424]">{faq.q}</h3>
                  <p className="text-sm text-[#555555] mt-2 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Categories */}
      {relatedCategories.length > 0 && (
        <section className="py-14 bg-white border-t border-[#EAE5DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-medium text-[#242424] mb-6">
              Related Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedCategories.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/collections/${rel.slug}`}
                  className="group rounded-xl overflow-hidden border border-[#E5E0D8] bg-[#F7F5F0] flex items-center gap-4 p-4 hover:border-[#E87524] transition-colors"
                >
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="w-20 h-20 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg font-medium text-[#242424] group-hover:text-[#E87524]">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-[#777777] line-clamp-2 mt-0.5">{rel.tagline}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#777777] group-hover:text-[#E87524] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

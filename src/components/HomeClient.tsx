"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  HeartHandshake,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
} from "lucide-react";
import type { Category, CollectionTag, Product, SiteContent } from "@/types/furnico";
import { ProductCard } from "./ProductCard";
import { buildWhatsAppHref } from "@/lib/whatsapp";

interface HomeClientProps {
  categories: Category[];
  products: Product[];
  siteContent: SiteContent;
}

const COLLECTION_CARDS: {
  tag: CollectionTag;
  subtitle: string;
  description: string;
  image: string;
}[] = [
  {
    tag: "New Arrivals",
    subtitle: "Latest Showroom Additions",
    description: "Fresh silhouettes in fluted timber, performance linen, and modular cabinetry.",
    image: "/images/cat-wardrobes.jpg",
  },
  {
    tag: "Bestsellers",
    subtitle: "Most Loved in Medinipur",
    description: "Enduring family favorites chosen across living, dining, and bedroom spaces.",
    image: "/images/cat-dining-tables.jpg",
  },
  {
    tag: "Premium Living",
    subtitle: "Architectural Signatures",
    description: "Refined finishes and generous proportions crafted for standout interiors.",
    image: "/images/hero-living-room.jpg",
  },
  {
    tag: "Everyday Comfort",
    subtitle: "Thoughtful Value",
    description: "Dependable daily-use furniture balancing lasting construction with accessible pricing.",
    image: "/images/cat-sofas.jpg",
  },
];

export function HomeClient({ categories, products, siteContent }: HomeClientProps) {
  const { hero, brandStory, showroom, contact, testimonials, roomInspiration } = siteContent;
  const [activeTab, setActiveTab] = useState<"Featured" | CollectionTag>("Featured");

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, c.name])),
    [categories]
  );

  const displayedProducts = useMemo(() => {
    if (activeTab === "Featured") {
      const feat = products.filter((p) => p.featured);
      return (feat.length >= 4 ? feat : products).slice(0, 8);
    }
    return products
      .filter((p) => p.collectionTags.includes(activeTab))
      .slice(0, 8);
  }, [activeTab, products]);

  const waGeneralHref = buildWhatsAppHref(
    contact.whatsappNumber,
    "Hello Furnico Midnapore, I would like to enquire about your showroom collection."
  );

  return (
    <div className="bg-white">
      {/* SECTION 1: HERO */}
      <section className="relative bg-[#F7F5F0] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E87524] bg-white px-3.5 py-1.5 rounded-full border border-[#E5E0D8] shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E87524]" />
                {hero.badge}
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.1] text-[#242424]">
                {hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-xl">
                {hero.supportingText}
              </p>

              <p className="text-xs uppercase tracking-[0.2em] text-[#A68B70] font-semibold">
                39 Years of Trust. A Lifetime of Comfort. · Medinipur, West Bengal
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white font-semibold text-xs sm:text-sm tracking-wider px-7 py-4 rounded-md shadow-sm transition-colors"
                >
                  {hero.primaryCta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/showroom"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#242424] hover:text-white text-[#242424] border border-[#242424]/20 font-semibold text-xs sm:text-sm tracking-wider px-7 py-4 rounded-md transition-colors"
                >
                  {hero.secondaryCta}
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-[0_28px_60px_rgba(36,36,36,0.14)] border border-[#E5E0D8] aspect-[4/3] bg-[#EDE8DF]">
                <img
                  src={hero.image || "/images/hero-living-room.jpg"}
                  alt="Furnico modern living room collection in Medinipur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-white/95 backdrop-blur-sm rounded-xl p-4 border border-[#E5E0D8] shadow-lg">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#A68B70] font-semibold">
                    Midnapore Showroom
                  </p>
                  <p className="font-serif text-sm text-[#242424] mt-0.5">
                    {showroom.address}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-[#555555]">
                    <Star className="w-3.5 h-3.5 text-[#E87524] fill-[#E87524]" />
                    <span>
                      {showroom.rating} rating ({showroom.reviewCount} Google reviews)
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST INDICATORS */}
      <section className="border-b border-[#EAE5DC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Established 1987",
                desc: "Serving Medinipur households and businesses for generations.",
              },
              {
                icon: Award,
                title: "39 Years of Experience",
                desc: "Deep expertise across solid wood, steel, and modular craft.",
              },
              {
                icon: Layers,
                title: "Furniture for Every Space",
                desc: "Residential and commercial collections for varied budgets.",
              },
              {
                icon: HeartHandshake,
                title: "Personal Customer Assistance",
                desc: "Hands-on guidance in our Midnapore showroom before you decide.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#F7F5F0] border border-[#E5E0D8] flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-[#E87524]" />
                </div>
                <div>
                  <h2 className="font-serif text-base font-medium text-[#242424]">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#777777] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SHOP BY CATEGORY */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
                Curated Departments
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424] mt-2">
                Shop by Category
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#242424] hover:text-[#E87524] transition-colors"
            >
              Browse Full Catalogue <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/collections/${cat.slug}`}
                className="group relative rounded-xl overflow-hidden bg-[#F7F5F0] border border-[#EAE5DC] aspect-[4/3] block shadow-2xs hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242424]/85 via-[#242424]/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <h3 className="font-serif text-xl font-medium group-hover:text-[#F6B484] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-white/80 mt-1 line-clamp-1">{cat.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED COLLECTIONS */}
      <section className="py-16 lg:py-20 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#A68B70] font-semibold">
              Thoughtfully Grouped
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424] mt-2">
              Featured Collections
            </h2>
            <p className="text-sm sm:text-base text-[#555555] mt-2">
              Whether furnishing a new home or refreshing a single room, explore collections suited
              to your style and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COLLECTION_CARDS.map((col) => (
              <Link
                key={col.tag}
                href={`/shop?collection=${encodeURIComponent(col.tag)}`}
                className="group bg-white rounded-xl overflow-hidden border border-[#E5E0D8] hover:shadow-lg transition-all flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EDE8DF]">
                  <img
                    src={col.image}
                    alt={col.tag}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#E87524] font-semibold">
                      {col.subtitle}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[#242424] mt-1">
                      {col.tag}
                    </h3>
                    <p className="text-xs text-[#777777] mt-2 leading-relaxed">
                      {col.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#242424] group-hover:text-[#E87524]">
                    Explore {col.tag} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED PRODUCTS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
                Showroom Selection
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424] mt-2">
                Featured Furniture
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  "Featured",
                  "New Arrivals",
                  "Bestsellers",
                  "Premium Living",
                  "Everyday Comfort",
                ] as const
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors border ${
                    activeTab === tab
                      ? "bg-[#242424] text-white border-[#242424]"
                      : "bg-[#F7F5F0] text-[#555555] border-[#E5E0D8] hover:border-[#242424]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={categoryMap[product.categorySlug]}
                whatsappNumber={contact.whatsappNumber}
              />
            ))}
          </div>

          <div className="mt-12 text-center flex flex-wrap justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#242424] hover:bg-[#E87524] text-white text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-md transition-colors"
            >
              View All {products.length} Pieces
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tools/furniture-finder"
              className="inline-flex items-center gap-2 border border-[#E5E0D8] hover:border-[#E87524] text-[#242424] text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-md transition-colors"
            >
              <Compass className="w-4 h-4 text-[#E87524]" />
              Try Guided Furniture Finder
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: BRAND STORY */}
      <section className="py-16 lg:py-24 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-[#E5E0D8] aspect-[4/3] shadow-lg">
                <img
                  src={brandStory.image || "/images/brand-story.jpg"}
                  alt="Furnico heritage craftsmanship since 1987"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
                {brandStory.subheadline}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424] leading-tight">
                {brandStory.headline}
              </h2>
              {brandStory.paragraphs.slice(0, 2).map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#555555] leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-md transition-colors"
                >
                  Read Our Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/custom-furniture"
                  className="inline-flex items-center gap-2 border border-[#242424]/20 bg-white hover:border-[#242424] text-[#242424] text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-md transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[#E87524]" />
                  Request Custom Build
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE FURNICO */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#EAE5DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
                The Furnico Standard
              </span>
              <h2 className="font-serif text-3xl font-medium text-[#242424]">
                Why Families in Medinipur Choose Furnico
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed">
                Buying furniture is a long-term home investment. We pair honest guidance with
                tangible showroom inspection.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: "39 Years of Business Experience",
                  desc: "Serving Midnapore continuously since 1987 across residential homes and commercial spaces.",
                },
                {
                  title: "Wide Furniture Selection",
                  desc: "Wooden, steel, upholstered, modular, and custom furniture under one roof—plus repair support.",
                },
                {
                  title: "Products for Different Budgets",
                  desc: "Thoughtful options spanning everyday essentials to statement solid-wood living suites.",
                },
                {
                  title: "Personal Assistance & Showroom Experience",
                  desc: "Test sofa comfort, mattress firmness, and wood polishes in person before finalizing.",
                },
              ].map((reason) => (
                <div
                  key={reason.title}
                  className="p-6 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] space-y-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#E87524]" />
                  <h3 className="font-serif text-lg font-medium text-[#242424]">
                    {reason.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                    {reason.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Planning Tools Strip */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              href="/tools/room-calculator"
              className="group p-6 rounded-xl border border-[#E5E0D8] hover:border-[#E87524] bg-white flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#F7F5F0] flex items-center justify-center">
                  <Ruler className="w-5 h-5 text-[#E87524]" />
                </div>
                <div>
                  <p className="font-serif text-base font-medium text-[#242424] group-hover:text-[#E87524]">
                    Room Size Calculator
                  </p>
                  <p className="text-xs text-[#777777]">Check clearance before buying</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#777777] group-hover:text-[#E87524]" />
            </Link>

            <Link
              href="/packages"
              className="group p-6 rounded-xl border border-[#E5E0D8] hover:border-[#E87524] bg-white flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#F7F5F0] flex items-center justify-center">
                  <Store className="w-5 h-5 text-[#E87524]" />
                </div>
                <div>
                  <p className="font-serif text-base font-medium text-[#242424] group-hover:text-[#E87524]">
                    Complete Room Packages
                  </p>
                  <p className="text-xs text-[#777777]">Living, bedroom, dining & office</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#777777] group-hover:text-[#E87524]" />
            </Link>

            <Link
              href="/tools/furniture-finder"
              className="group p-6 rounded-xl border border-[#E5E0D8] hover:border-[#E87524] bg-white flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#F7F5F0] flex items-center justify-center">
                  <Compass className="w-5 h-5 text-[#E87524]" />
                </div>
                <div>
                  <p className="font-serif text-base font-medium text-[#242424] group-hover:text-[#E87524]">
                    Guided Furniture Finder
                  </p>
                  <p className="text-xs text-[#777777]">Match pieces to room & budget</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#777777] group-hover:text-[#E87524]" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: ROOM INSPIRATION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
                Editorial Lookbook
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424] mt-2">
                Room Inspiration
              </h2>
            </div>
            <Link
              href="/room-inspiration"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#242424] hover:text-[#E87524]"
            >
              Explore All Spaces <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roomInspiration.slice(0, 5).map((item, index) => (
              <div
                key={item.id}
                className={`group rounded-xl overflow-hidden border border-[#EAE5DC] bg-[#F7F5F0] flex flex-col ${
                  index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`overflow-hidden bg-[#EDE8DF] ${
                    index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#A68B70] font-semibold">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[#242424] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555555] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#F2EFE8] flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/room-inspiration?space=${encodeURIComponent(item.category)}`}
                      className="text-xs font-semibold text-[#E87524] hover:underline inline-flex items-center gap-1"
                    >
                      View Featured Pieces <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <span className="text-[11px] text-[#777777]">
                      {item.productSlugs.length} linked pieces
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER TESTIMONIALS (GENUINE GOOGLE REVIEWS) */}
      <section className="py-16 lg:py-20 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
                Verified Local Voices
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424] mt-2">
                What Midnapore Customers Say
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#E5E0D8] text-xs font-medium text-[#242424]">
              <Star className="w-4 h-4 text-[#E87524] fill-[#E87524]" />
              <span>
                <strong>{showroom.rating} / 5</strong> · {showroom.reviewCount} Google Reviews
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="bg-white rounded-xl p-6 border border-[#E5E0D8] flex flex-col justify-between gap-4 shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < t.rating
                            ? "text-[#E87524] fill-[#E87524]"
                            : "text-[#DDD6C8]"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#242424] leading-relaxed">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>
                <footer className="pt-3 border-t border-[#F2EFE8]">
                  <p className="text-sm font-semibold text-[#242424]">{t.author}</p>
                  <p className="text-[11px] text-[#777777]">{t.badge}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: SHOWROOM PROMOTION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-[#242424] text-white grid grid-cols-1 lg:grid-cols-12 shadow-xl">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
                Visit Our Medinipur Showroom
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white">
                Experience Furnico in Person.
              </h2>
              <p className="text-sm sm:text-base text-[#CFCAC2] leading-relaxed">
                See timber grains, test upholstery comfort, and discuss custom dimensions face to
                face with our experienced Midnapore showroom team.
              </p>

              <div className="space-y-3 text-sm text-[#EAE5DC]">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E87524] shrink-0 mt-1" />
                  <span>
                    {showroom.address}
                    <span className="block text-xs text-[#A68B70] mt-0.5">
                      Plus Code: {showroom.plusCode}
                    </span>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#E87524] shrink-0 mt-1" />
                  <span>
                    Monday–Wednesday, Friday–Sunday: 9:30 AM – 9:00 PM
                    <span className="block text-xs text-[#E87524] mt-0.5">
                      Thursday: Closed
                    </span>
                  </span>
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={showroom.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-md transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </a>
                <a
                  href={waGeneralHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-[#E87524] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[300px] lg:min-h-[440px]">
              <img
                src={showroom.image || "/images/showroom-interior.jpg"}
                alt="Furnico furniture showroom in Midnapore"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = getSiteContent();
  const seo = content.seoPages.find((s) => s.route === "/about");
  return {
    title: seo?.title || "Our Story Since 1987 | Furnico Medinipur",
    description:
      seo?.description ||
      "Furnico was established in 1987 in Midnapore. Discover our 39-year legacy of quality furniture and personal customer service.",
  };
}

export default function AboutPage() {
  const { brandStory, showroom, testimonials } = getSiteContent();

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
              Established 1987 · 39 Years of Trust
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424] leading-tight">
              Built on Trust. Growing with Generations.
            </h1>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
              39 Years of Trust. A Lifetime of Comfort. For nearly four decades in Midnapore,
              Furnico has helped families and workplaces choose furniture built for everyday
              living.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-md"
              >
                Explore Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/showroom"
                className="inline-flex items-center gap-2 bg-white border border-[#DED7CC] hover:border-[#242424] text-[#242424] text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-md"
              >
                Visit Showroom
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E5E0D8] aspect-[4/3] shadow-lg">
              <img
                src={brandStory.image || "/images/brand-story.jpg"}
                alt="Furnico craftsmanship and heritage"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story Prose */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#A68B70] font-semibold">
          {brandStory.subheadline}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424]">
          {brandStory.headline}
        </h2>
        <div className="space-y-4 text-base text-[#555555] leading-relaxed">
          {brandStory.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#F7F5F0] border-y border-[#E5E0D8] py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
              Our Journey
            </span>
            <h2 className="font-serif text-3xl font-medium text-[#242424] mt-1">
              Timeline Since 1987
            </h2>
          </div>

          <div className="space-y-6 border-l-2 border-[#A68B70]/40 pl-6 sm:pl-8">
            {brandStory.milestones.map((m, idx) => (
              <div
                key={idx}
                className="relative bg-white rounded-xl p-6 border border-[#E5E0D8] shadow-2xs"
              >
                <span className="absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full bg-[#E87524] border-4 border-[#F7F5F0]" />
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-serif text-xl font-semibold text-[#E87524]">
                    {m.year}
                  </span>
                  {m.isPlaceholder && (
                    <span className="text-[10px] uppercase tracking-wider bg-[#F7F5F0] text-[#777777] px-2 py-0.5 rounded border border-[#E5E0D8]">
                      Editable in Admin
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-xl font-medium text-[#242424] mt-1">{m.title}</h3>
                <p className="text-sm text-[#555555] mt-2 leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy & Showroom */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-serif text-3xl font-medium text-[#242424]">
            Our Philosophy & Customer Approach
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "Honest Material Guidance",
                desc: "We help you weigh solid timber, plywood, engineered wood, and steel options transparently for your room climate and budget.",
              },
              {
                title: "Respecting Tradition and Modern Style",
                desc: "From classic wooden almirahs and pooja cabinets to sleek contemporary sectionals and modular kitchens.",
              },
              {
                title: "Sales, Custom Crafting, and Repair Support",
                desc: "As Midnapore customers recognize, Furnico stands behind furniture through crafting, fitting, and long-term care.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#E87524] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-lg font-medium text-[#242424]">{item.title}</h3>
                  <p className="text-sm text-[#555555] mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden border border-[#E5E0D8] aspect-[4/3] shadow-md">
            <img
              src={showroom.image || "/images/showroom-interior.jpg"}
              alt="Furnico Midnapore showroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Verified Testimonials */}
      <section className="bg-[#F7F5F0] border-t border-[#E5E0D8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-medium text-[#242424] mb-8">
            Verified Customer Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.id} className="bg-white rounded-xl p-6 border border-[#E5E0D8] space-y-3">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < t.rating ? "text-[#E87524] fill-[#E87524]" : "text-[#DDD6C8]"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-[#242424]">&ldquo;{t.text}&rdquo;</p>
                <p className="text-xs font-semibold text-[#777777]">
                  {t.author} · {t.badge}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

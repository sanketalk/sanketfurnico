import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import { getSiteContent } from "@/lib/db";
import { buildWhatsAppHref } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = getSiteContent();
  const seo = content.seoPages.find((s) => s.route === "/showroom");
  return {
    title: seo?.title || "Visit Furnico Showroom | Midnapore, West Bengal",
    description:
      seo?.description ||
      "Find Furnico's furniture showroom at Kanak De Guitarist Ln, Midnapore, West Bengal 721101. View hours, map, and directions.",
  };
}

export default function ShowroomPage() {
  const { showroom, contact } = getSiteContent();
  const waHref = buildWhatsAppHref(
    contact.whatsappNumber,
    "Hello Furnico Midnapore, I am planning to visit your showroom and would like directions or assistance."
  );

  const mapEmbedSrc = `https://maps.google.com/maps?q=${showroom.coordinates.lat},${showroom.coordinates.lng}&z=16&output=embed`;

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
            {showroom.businessName} ({showroom.bengaliName}) · Medinipur
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424] mt-2">
            Experience Furnico in Person.
          </h1>
          <p className="text-sm sm:text-base text-[#555555] max-w-2xl mt-3">
            Visit our Midnapore showroom to feel upholstery fabrics, examine timber finishes, and
            plan custom dimensions with our team.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#F7F5F0] rounded-2xl border border-[#E5E0D8] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-4">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#242424]">
                  {showroom.businessName} Showroom
                </h2>
                <p className="text-xs text-[#777777]">{showroom.bengaliName} · Furniture Store</p>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-[#E5E0D8] text-xs font-semibold">
                <Star className="w-3.5 h-3.5 text-[#E87524] fill-[#E87524]" />
                {showroom.rating} ({showroom.reviewCount})
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E87524] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#242424]">Address</p>
                  <p className="text-[#555555]">{showroom.address}</p>
                  <p className="text-xs text-[#A68B70] mt-0.5">Plus Code: {showroom.plusCode}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#E87524] shrink-0 mt-0.5" />
                <div className="w-full">
                  <p className="font-semibold text-[#242424] mb-1.5">Opening Hours</p>
                  <div className="space-y-1 text-xs">
                    {showroom.hours.map((h) => (
                      <div key={h.day} className="flex justify-between">
                        <span className="text-[#555555]">{h.day}</span>
                        <span
                          className={
                            h.time.toLowerCase() === "closed"
                              ? "text-[#E87524] font-semibold"
                              : "text-[#242424] font-medium"
                          }
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#E87524] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#242424]">Phone</p>
                  {contact.phone ? (
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-[#E87524] font-semibold hover:underline"
                    >
                      {contact.phone}
                    </a>
                  ) : (
                    <p className="text-xs text-[#777777]">
                      Configurable via Admin Dashboard · Use WhatsApp or Contact Form below.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={showroom.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs font-semibold py-3.5 px-4 rounded-md"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              {contact.phone ? (
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#242424] text-[#242424] hover:bg-[#242424] hover:text-white text-xs font-semibold py-3.5 px-4 rounded-md transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Click to Call
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 border border-[#242424] text-[#242424] hover:bg-[#242424] hover:text-white text-xs font-semibold py-3.5 px-4 rounded-md transition-colors"
                >
                  Request Callback
                </Link>
              )}
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#242424] hover:bg-[#E87524] text-white text-xs font-semibold py-3.5 px-4 rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Message Showroom on WhatsApp
            </a>
          </div>
        </div>

        {/* Map & Showroom Photos */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-[#E5E0D8] aspect-[16/10] bg-[#F7F5F0] shadow-xs">
            <iframe
              title="Furnico Showroom Location Map"
              src={mapEmbedSrc}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden border border-[#E5E0D8] aspect-[4/3]">
              <img
                src={showroom.image || "/images/showroom-interior.jpg"}
                alt="Furnico showroom gallery"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[#E5E0D8] aspect-[4/3]">
              <img
                src="/images/hero-living-room.jpg"
                alt="Furnico living room display"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

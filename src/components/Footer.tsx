"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from "lucide-react";
import type { Category, SiteContent } from "@/types/furnico";
import { buildWhatsAppHref } from "@/lib/whatsapp";

interface FooterProps {
  categories: Category[];
  siteContent: SiteContent;
}

export function Footer({ categories, siteContent }: FooterProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/qr/")) return null;

  const { showroom, contact } = siteContent;
  const waHref = buildWhatsAppHref(
    contact.whatsappNumber,
    "Hello Furnico Midnapore, I would like to connect with your showroom team."
  );

  return (
    <footer className="bg-[#242424] text-[#F7F5F0] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="font-serif text-3xl tracking-[0.08em] font-semibold text-white">
                FURNICO
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-[#A68B70] mt-1">
                Established 1987 · Midnapore
              </p>
            </div>
            <p className="text-sm text-[#CFCAC2] leading-relaxed max-w-sm">
              39 Years of Trust. A Lifetime of Comfort. Your established Medinipur showroom for
              modern, traditional, steel, modular, and custom-made furniture.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs font-semibold px-4 py-2.5 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Showroom
              </a>
              {contact.facebookUrl && (
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/20 hover:border-[#E87524] text-xs font-medium px-4 py-2.5 rounded-md text-white transition-colors"
                >
                  Facebook
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Nav */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-[#A68B70] font-semibold">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#CFCAC2]">
              <li><Link href="/shop" className="hover:text-[#E87524] transition-colors">Shop All</Link></li>
              <li><Link href="/packages" className="hover:text-[#E87524] transition-colors">Room Packages</Link></li>
              <li><Link href="/room-inspiration" className="hover:text-[#E87524] transition-colors">Room Inspiration</Link></li>
              <li><Link href="/custom-furniture" className="hover:text-[#E87524] transition-colors">Custom Furniture</Link></li>
              <li><Link href="/tools/room-calculator" className="hover:text-[#E87524] transition-colors">Room Size Calculator</Link></li>
              <li><Link href="/tools/furniture-finder" className="hover:text-[#E87524] transition-colors">Furniture Finder</Link></li>
              <li><Link href="/about" className="hover:text-[#E87524] transition-colors">Our Story</Link></li>
              <li><Link href="/faq" className="hover:text-[#E87524] transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-[#A68B70] font-semibold">
              Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-[#CFCAC2]">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/collections/${cat.slug}`}
                    className="hover:text-[#E87524] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-[#A68B70] font-semibold">
              Midnapore Showroom
            </h3>
            <div className="space-y-2.5 text-sm text-[#CFCAC2]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E87524] shrink-0 mt-0.5" />
                <span>{showroom.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E87524] shrink-0 mt-0.5" />
                <span>Mon–Wed, Fri–Sun: 9:30 AM – 9:00 PM · Thu: Closed</span>
              </p>
              {contact.phone ? (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-2.5 hover:text-[#E87524]"
                >
                  <Phone className="w-4 h-4 text-[#E87524] shrink-0" />
                  <span>{contact.phone}</span>
                </a>
              ) : (
                <p className="flex items-center gap-2.5 text-xs text-[#9E988E]">
                  <Phone className="w-4 h-4 text-[#A68B70] shrink-0" />
                  <span>Phone configurable via Admin Dashboard</span>
                </p>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2.5 hover:text-[#E87524]"
                >
                  <Mail className="w-4 h-4 text-[#E87524] shrink-0" />
                  <span>{contact.email}</span>
                </a>
              )}
              <Link
                href="/showroom"
                className="inline-block text-xs font-semibold text-[#E87524] hover:underline pt-1"
              >
                Get Directions & Map →
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E988E]">
          <p>© {new Date().getFullYear()} Furnico, Medinipur. Serving homes since 1987.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/delivery-policy" className="hover:text-white transition-colors">
              Delivery Policy
            </Link>
            <Link href="/admin" className="hover:text-[#E87524] transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

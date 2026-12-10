"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  MessageCircle,
  Search,
  Sparkles,
  X,
  ArrowRight,
  Compass,
  Ruler,
  Package,
} from "lucide-react";
import type { Category, Product } from "@/types/furnico";
import { useFurnico } from "./FurnicoProvider";
import { buildWhatsAppHref, formatINR } from "@/lib/whatsapp";

interface NavbarProps {
  categories: Category[];
  products: Product[];
  whatsappNumber: string;
}

export function Navbar({ categories, products, whatsappNumber }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { wishlist } = useFurnico();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [searchQuery, products]);

  const generalWaHref = buildWhatsAppHref(
    whatsappNumber,
    "Hello Furnico Midnapore, I would like to enquire about your furniture collection."
  );

  const isAdmin = pathname?.startsWith("/admin");
  if (isAdmin) return null;

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 no-print ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#E5E0D8] shadow-[0_4px_24px_rgba(36,36,36,0.05)]"
            : "bg-[#F7F5F0]/90 backdrop-blur-sm border-b border-[#E5E0D8]/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Left: Mobile Menu + Brand Wordmark */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 -ml-2 text-[#242424] hover:text-[#E87524] transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>

              <Link href="/" className="flex flex-col leading-none group">
                <span className="font-serif text-2xl lg:text-[26px] font-semibold tracking-[0.08em] text-[#242424] group-hover:text-[#E87524] transition-colors">
                  FURNICO
                </span>
                <span className="text-[9px] uppercase tracking-[0.24em] text-[#A68B70] mt-1 font-medium">
                  Est. 1987 · Medinipur
                </span>
              </Link>
            </div>

            {/* Center: Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#242424]">
              <Link
                href="/"
                className={`transition-colors hover:text-[#E87524] ${
                  pathname === "/" ? "text-[#E87524] font-semibold" : ""
                }`}
              >
                Home
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  href="/shop"
                  className={`inline-flex items-center gap-1 py-2 transition-colors hover:text-[#E87524] ${
                    pathname === "/shop" || pathname?.startsWith("/collections")
                      ? "text-[#E87524] font-semibold"
                      : ""
                  }`}
                >
                  Shop
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      megaOpen ? "rotate-180 text-[#E87524]" : ""
                    }`}
                  />
                </Link>

                {megaOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1 w-[860px] max-w-[92vw]">
                    <div className="bg-white border border-[#E5E0D8] rounded-xl shadow-[0_24px_48px_rgba(36,36,36,0.12)] p-6 grid grid-cols-12 gap-6">
                      <div className="col-span-8">
                        <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#F0ECE4]">
                          <span className="text-xs uppercase tracking-[0.18em] text-[#777777] font-semibold">
                            Furniture Categories
                          </span>
                          <Link
                            href="/shop"
                            className="text-xs font-semibold text-[#E87524] hover:underline inline-flex items-center gap-1"
                          >
                            Shop All Catalogue <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                          {categories.map((cat) => (
                            <Link
                              key={cat.id}
                              href={`/collections/${cat.slug}`}
                              className="group flex items-center gap-3 p-1.5 rounded-lg hover:bg-[#F7F5F0] transition-colors"
                            >
                              <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-10 h-10 rounded-md object-cover shrink-0 border border-[#E5E0D8]"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#242424] group-hover:text-[#E87524] truncate">
                                  {cat.name}
                                </p>
                                <p className="text-[11px] text-[#777777] truncate">
                                  {cat.tagline}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="col-span-4 bg-[#F7F5F0] rounded-lg p-4 flex flex-col justify-between">
                        <div>
                          <span className="text-[11px] uppercase tracking-[0.18em] text-[#A68B70] font-semibold">
                            Planning & Bespoke
                          </span>
                          <div className="mt-3 space-y-2.5">
                            <Link
                              href="/custom-furniture"
                              className="flex items-center gap-2.5 text-sm font-medium text-[#242424] hover:text-[#E87524]"
                            >
                              <Sparkles className="w-4 h-4 text-[#E87524]" />
                              Custom-made Studio
                            </Link>
                            <Link
                              href="/packages"
                              className="flex items-center gap-2.5 text-sm font-medium text-[#242424] hover:text-[#E87524]"
                            >
                              <Package className="w-4 h-4 text-[#E87524]" />
                              Complete Room Packages
                            </Link>
                            <Link
                              href="/tools/room-calculator"
                              className="flex items-center gap-2.5 text-sm font-medium text-[#242424] hover:text-[#E87524]"
                            >
                              <Ruler className="w-4 h-4 text-[#E87524]" />
                              Room Size Calculator
                            </Link>
                            <Link
                              href="/tools/furniture-finder"
                              className="flex items-center gap-2.5 text-sm font-medium text-[#242424] hover:text-[#E87524]"
                            >
                              <Compass className="w-4 h-4 text-[#E87524]" />
                              Guided Furniture Finder
                            </Link>
                          </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-[#E5E0D8]">
                          <p className="text-xs text-[#777777]">
                            Visit our Midnapore showroom to inspect finishes in person.
                          </p>
                          <Link
                            href="/showroom"
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#E87524] hover:underline"
                          >
                            Showroom & Hours <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/shop?collection=Premium+Living"
                className="transition-colors hover:text-[#E87524]"
              >
                Collections
              </Link>
              <Link
                href="/room-inspiration"
                className={`transition-colors hover:text-[#E87524] ${
                  pathname === "/room-inspiration" ? "text-[#E87524] font-semibold" : ""
                }`}
              >
                Room Inspiration
              </Link>
              <Link
                href="/about"
                className={`transition-colors hover:text-[#E87524] ${
                  pathname === "/about" ? "text-[#E87524] font-semibold" : ""
                }`}
              >
                Our Story
              </Link>
              <Link
                href="/contact"
                className={`transition-colors hover:text-[#E87524] ${
                  pathname === "/contact" ? "text-[#E87524] font-semibold" : ""
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right: Search, Wishlist, WhatsApp */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                aria-label="Search catalogue"
                onClick={() => setSearchOpen(true)}
                className="p-2 text-[#242424] hover:text-[#E87524] transition-colors rounded-full hover:bg-[#EDE8DF]/60"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative p-2 text-[#242424] hover:text-[#E87524] transition-colors rounded-full hover:bg-[#EDE8DF]/60"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#E87524] text-white text-[10px] font-semibold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <a
                href={generalWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs sm:text-[13px] font-semibold px-4 py-2.5 rounded-md transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={generalWaHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Enquiry"
                className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E87524] text-white"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#242424]/45 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E0D8] bg-[#F7F5F0]">
              <div>
                <p className="font-serif text-xl font-semibold tracking-wider text-[#242424]">
                  FURNICO
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A68B70]">
                  Est. 1987 · Medinipur
                </p>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-[#242424]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 flex-1">
              <div className="space-y-2.5 text-base font-medium">
                <Link href="/" className="block py-1.5 text-[#242424]">
                  Home
                </Link>
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileShopOpen((v) => !v)}
                    className="w-full flex items-center justify-between py-1.5 text-[#242424]"
                  >
                    <span>Shop Categories</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileShopOpen ? "rotate-180 text-[#E87524]" : ""
                      }`}
                    />
                  </button>
                  {mobileShopOpen && (
                    <div className="pl-3 mt-1 space-y-1.5 border-l border-[#E5E0D8]">
                      <Link
                        href="/shop"
                        className="block py-1 text-sm font-semibold text-[#E87524]"
                      >
                        All Furniture
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/collections/${cat.slug}`}
                          className="block py-1 text-sm text-[#555555] hover:text-[#E87524]"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <Link href="/packages" className="block py-1.5 text-[#242424]">
                  Complete Room Packages
                </Link>
                <Link href="/room-inspiration" className="block py-1.5 text-[#242424]">
                  Room Inspiration
                </Link>
                <Link href="/custom-furniture" className="block py-1.5 text-[#242424]">
                  Custom Furniture
                </Link>
                <Link href="/tools/room-calculator" className="block py-1.5 text-[#242424]">
                  Room Size Calculator
                </Link>
                <Link href="/tools/furniture-finder" className="block py-1.5 text-[#242424]">
                  Guided Furniture Finder
                </Link>
                <Link href="/showroom" className="block py-1.5 text-[#242424]">
                  Visit Showroom
                </Link>
                <Link href="/about" className="block py-1.5 text-[#242424]">
                  Our Story (Since 1987)
                </Link>
                <Link href="/faq" className="block py-1.5 text-[#242424]">
                  FAQs
                </Link>
                <Link href="/contact" className="block py-1.5 text-[#242424]">
                  Contact
                </Link>
              </div>
            </div>

            <div className="p-5 border-t border-[#E5E0D8] bg-[#F7F5F0]">
              <a
                href={generalWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E87524] text-white font-semibold py-3 rounded-md text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[#242424]/50 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4">
          <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl border border-[#E5E0D8] overflow-hidden">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                  setSearchOpen(false);
                }
              }}
              className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E5E0D8]"
            >
              <Search className="w-5 h-5 text-[#E87524] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofas, teak beds, SKU (e.g. FRN-SF-101), or materials..."
                className="flex-1 text-sm sm:text-base outline-none text-[#242424] placeholder:text-[#777777]"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-[#777777] hover:text-[#242424]"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#F0ECE4]">
              {searchResults.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#777777]">
                  No catalogue pieces matched &ldquo;{searchQuery}&rdquo;. Try browsing all{" "}
                  <Link href="/shop" className="text-[#E87524] font-semibold underline">
                    furniture collections
                  </Link>
                  .
                </div>
              ) : (
                searchResults.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-[#F7F5F0] transition-colors"
                  >
                    <img
                      src={p.images[0] || "/images/hero-living-room.jpg"}
                      alt={p.name}
                      className="w-14 h-14 rounded-md object-cover border border-[#E5E0D8]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-[#242424] truncate">{p.name}</p>
                      <p className="text-xs text-[#777777]">
                        SKU: {p.sku} · {p.material}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#E87524] shrink-0">
                      {formatINR(p.price, p.priceOnRequest)}
                    </span>
                  </Link>
                ))
              )}
            </div>

            {searchQuery.trim() && (
              <div className="px-4 py-3 bg-[#F7F5F0] border-t border-[#E5E0D8] flex justify-between items-center text-xs">
                <span className="text-[#777777]">Press Enter to view all matches</span>
                <Link
                  href={`/shop?q=${encodeURIComponent(searchQuery.trim())}`}
                  className="font-semibold text-[#E87524] hover:underline"
                >
                  View all results →
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

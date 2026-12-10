"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  GitCompare,
  Heart,
  Maximize2,
  MessageCircle,
  Phone,
  PhoneCall,
  QrCode,
  Ruler,
  Share2,
  X,
} from "lucide-react";
import type { Category, Product, SiteContent } from "@/types/furnico";
import { useFurnico } from "./FurnicoProvider";
import { ProductCard } from "./ProductCard";
import {
  buildProductWhatsAppMessage,
  buildWhatsAppHref,
  formatINR,
} from "@/lib/whatsapp";

interface ProductDetailClientProps {
  product: Product;
  category: Category | null;
  allProducts: Product[];
  categories: Category[];
  siteContent: SiteContent;
}

export function ProductDetailClient({
  product,
  category,
  allProducts,
  categories,
  siteContent,
}: ProductDetailClientProps) {
  const {
    isWishlisted,
    toggleWishlist,
    compareIds,
    toggleCompare,
    recentIds,
    recordView,
  } = useFurnico();

  const [activeImage, setActiveImage] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);

  const [callbackOpen, setCallbackOpen] = useState(false);
  const [cbName, setCbName] = useState("");
  const [cbPhone, setCbPhone] = useState("");
  const [cbNote, setCbNote] = useState("");
  const [cbSubmitting, setCbSubmitting] = useState(false);
  const [cbDone, setCbDone] = useState(false);
  const [cbError, setCbError] = useState("");

  useEffect(() => {
    recordView(product.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  const wishlisted = isWishlisted(product.id);
  const compared = compareIds.includes(product.id);

  const selectedVariant = product.variants[selectedVariantIdx];
  const effectivePrice =
    product.priceOnRequest || product.price === null
      ? null
      : product.price + (selectedVariant?.priceDelta || 0);

  const productUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/products/${product.slug}`
      : `/products/${product.slug}`;

  const waHref = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    buildProductWhatsAppMessage({
      name: product.name,
      sku: product.sku,
      url: productUrl,
    })
  );

  const relatedProducts = useMemo(
    () =>
      allProducts
        .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
        .slice(0, 4),
    [allProducts, product]
  );

  const recentlyViewed = useMemo(
    () =>
      recentIds
        .filter((id) => id !== product.id)
        .map((id) => allProducts.find((p) => p.id === id))
        .filter(Boolean)
        .slice(0, 4) as Product[],
    [recentIds, allProducts, product.id]
  );

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, c.name])),
    [categories]
  );

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | Furnico`,
          text: product.shortDescription,
          url: shareUrl,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    await navigator.clipboard.writeText(shareUrl);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbError("");
    if (!cbName.trim() || !cbPhone.trim()) {
      setCbError("Please enter your name and phone number.");
      return;
    }
    setCbSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "callback",
          customerName: cbName,
          phone: cbPhone,
          productId: product.id,
          productName: product.name,
          productSku: product.sku,
          message:
            cbNote.trim() ||
            `Callback requested for ${product.name} (${product.sku})${
              selectedColor ? ` · Colour: ${selectedColor}` : ""
            }${selectedVariant ? ` · Variant: ${selectedVariant.label}` : ""}`,
        }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Failed to send request");
      }
      setCbDone(true);
    } catch (err) {
      setCbError(err instanceof Error ? err.message : "Failed to submit");
    } finally {
      setCbSubmitting(false);
    }
  };

  const phoneNumber = siteContent.contact.phone;

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-[#F7F5F0] border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 text-xs text-[#777777] flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#E87524]">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#E87524]">
            Shop
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link href={`/collections/${category.slug}`} className="hover:text-[#E87524]">
                {category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-[#242424] font-medium truncate">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F7F5F0] border border-[#E5E0D8] group">
              <img
                src={product.images[activeImage] || product.images[0] || "/images/hero-living-room.jpg"}
                alt={`${product.name} — view ${activeImage + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-zoom-in"
                onClick={() => setZoomOpen(true)}
              />
              <button
                type="button"
                aria-label="Zoom image"
                onClick={() => setZoomOpen(true)}
                className="absolute bottom-4 right-4 bg-white/95 hover:bg-[#242424] hover:text-white text-[#242424] text-xs font-semibold px-3.5 py-2 rounded-full border border-[#E5E0D8] shadow-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Zoom
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                      activeImage === i
                        ? "border-[#E87524] shadow-sm"
                        : "border-[#E5E0D8] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Specifications & CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`/collections/${product.categorySlug}`}
                  className="text-xs uppercase tracking-[0.2em] text-[#E87524] font-semibold hover:underline"
                >
                  {category?.name || product.categorySlug}
                </Link>
                <span className="text-xs font-mono text-[#777777]">SKU: {product.sku}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#242424] mt-2 leading-tight">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="text-2xl sm:text-3xl font-semibold text-[#242424]">
                  {formatINR(effectivePrice, product.priceOnRequest)}
                </span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#F7F5F0] border border-[#E5E0D8] text-[#242424]">
                  {product.availability}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
              {product.description || product.shortDescription}
            </p>

            {/* Variants */}
            {product.variants.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                  Configuration / Option
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-3.5 py-2 rounded-md text-xs font-medium border transition-colors ${
                        selectedVariantIdx === idx
                          ? "bg-[#242424] text-white border-[#242424]"
                          : "bg-white text-[#242424] border-[#DED7CC] hover:border-[#242424]"
                      }`}
                    >
                      {v.label}
                      {v.priceDelta ? ` (${v.priceDelta > 0 ? "+" : ""}₹${v.priceDelta.toLocaleString("en-IN")})` : ""}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Available Colours */}
            {product.colors.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                  Available Colour: <span className="text-[#242424]">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition-all ${
                        selectedColor === c.name
                          ? "border-[#E87524] bg-[#F7F5F0] font-semibold"
                          : "border-[#DED7CC] bg-white"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications Table */}
            <div className="bg-[#F7F5F0] rounded-xl p-5 border border-[#E5E0D8] space-y-2.5 text-sm">
              <div className="flex justify-between gap-4 py-1 border-b border-[#E5E0D8]">
                <span className="text-[#777777]">Dimensions</span>
                <span className="font-medium text-[#242424] text-right">{product.dimensions}</span>
              </div>
              <div className="flex justify-between gap-4 py-1 border-b border-[#E5E0D8]">
                <span className="text-[#777777]">Material</span>
                <span className="font-medium text-[#242424] text-right">{product.material}</span>
              </div>
              <div className="flex justify-between gap-4 py-1 border-b border-[#E5E0D8]">
                <span className="text-[#777777]">Finish</span>
                <span className="font-medium text-[#242424] text-right">{product.finish}</span>
              </div>
              {Object.entries(product.specs).map(([k, val]) => (
                <div
                  key={k}
                  className="flex justify-between gap-4 py-1 border-b border-[#E5E0D8] last:border-none"
                >
                  <span className="text-[#777777] capitalize">
                    {k.replace(/([A-Z])/g, " $1").trim()}
                  </span>
                  <span className="font-medium text-[#242424] text-right">{val}</span>
                </div>
              ))}
              {product.warrantyInfo && (
                <div className="flex justify-between gap-4 py-1 border-t border-[#E5E0D8]">
                  <span className="text-[#777777]">Warranty</span>
                  <span className="font-medium text-[#242424] text-right">
                    {product.warrantyInfo}
                  </span>
                </div>
              )}
              {product.deliveryInfo && (
                <div className="flex justify-between gap-4 py-1 border-t border-[#E5E0D8]">
                  <span className="text-[#777777]">Delivery</span>
                  <span className="font-medium text-[#242424] text-right">
                    {product.deliveryInfo}
                  </span>
                </div>
              )}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="space-y-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white font-semibold text-sm tracking-wide py-4 px-6 rounded-md shadow-sm transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                ENQUIRE ON WHATSAPP
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {phoneNumber ? (
                  <a
                    href={`tel:${phoneNumber}`}
                    className="inline-flex items-center justify-center gap-2 border border-[#242424] hover:bg-[#242424] hover:text-white text-[#242424] font-semibold text-xs tracking-wider py-3.5 px-4 rounded-md transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    CALL SHOWROOM
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCallbackOpen(true)}
                    className="inline-flex items-center justify-center gap-2 border border-[#242424] hover:bg-[#242424] hover:text-white text-[#242424] font-semibold text-xs tracking-wider py-3.5 px-4 rounded-md transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    CALL SHOWROOM / CALLBACK
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setCallbackOpen(true)}
                  className="inline-flex items-center justify-center gap-2 bg-[#F7F5F0] hover:bg-[#EDE8DF] text-[#242424] font-semibold text-xs tracking-wider py-3.5 px-4 rounded-md border border-[#E5E0D8] transition-colors"
                >
                  REQUEST CALLBACK
                </button>
              </div>
            </div>

            {/* Utility Actions: Wishlist, Share, Compare, Room Fit, QR Label */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EAE5DC]">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border transition-colors ${
                  wishlisted
                    ? "bg-[#E87524]/10 border-[#E87524] text-[#E87524]"
                    : "border-[#E5E0D8] text-[#555555] hover:border-[#242424]"
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${wishlisted ? "fill-current" : ""}`} />
                {wishlisted ? "Saved" : "Save to Wishlist"}
              </button>

              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border transition-colors ${
                  compared
                    ? "bg-[#242424] border-[#242424] text-white"
                    : "border-[#E5E0D8] text-[#555555] hover:border-[#242424]"
                }`}
              >
                <GitCompare className="w-3.5 h-3.5" />
                {compared ? "In Comparison" : "Compare"}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border border-[#E5E0D8] text-[#555555] hover:border-[#242424] transition-colors"
              >
                {copiedShare ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    Share
                  </>
                )}
              </button>

              <Link
                href={`/tools/room-calculator?l=${product.lengthCm}&w=${product.widthCm}&name=${encodeURIComponent(product.name)}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border border-[#E5E0D8] text-[#555555] hover:border-[#E87524] hover:text-[#E87524] transition-colors"
              >
                <Ruler className="w-3.5 h-3.5" />
                Check Room Fit
              </Link>

              <Link
                href={`/qr/${product.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border border-[#E5E0D8] text-[#555555] hover:border-[#E87524] hover:text-[#E87524] transition-colors"
              >
                <QrCode className="w-3.5 h-3.5" />
                Showroom QR Label
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#F7F5F0] border-t border-[#E5E0D8] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242424] mb-8">
              More in {category?.name || "This Collection"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  categoryName={categoryMap[p.categorySlug]}
                  whatsappNumber={siteContent.contact.whatsappNumber}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="bg-white border-t border-[#EAE5DC] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-medium text-[#242424] mb-8">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  categoryName={categoryMap[p.categorySlug]}
                  whatsappNumber={siteContent.contact.whatsappNumber}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Zoom Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#242424]/90 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            aria-label="Close zoom"
            onClick={() => setZoomOpen(false)}
            className="absolute top-6 right-6 p-2 bg-white rounded-full text-[#242424]"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={product.images[activeImage] || product.images[0]}
            alt={product.name}
            className="max-h-[88vh] max-w-[92vw] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Callback Modal */}
      {callbackOpen && (
        <div className="fixed inset-0 z-50 bg-[#242424]/55 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-[#E5E0D8] shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#E87524] font-semibold">
                  Showroom Assistance
                </p>
                <h3 className="font-serif text-xl font-medium text-[#242424]">
                  Request a Callback
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCallbackOpen(false);
                  setCbDone(false);
                }}
                className="p-1.5 text-[#777777] hover:text-[#242424]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cbDone ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <p className="font-serif text-xl text-[#242424]">Request Received</p>
                <p className="text-sm text-[#555555]">
                  Our Midnapore showroom team has received your callback request for{" "}
                  <strong>{product.name}</strong> ({product.sku}).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCallbackOpen(false);
                    setCbDone(false);
                  }}
                  className="mt-2 bg-[#242424] text-white text-xs font-semibold px-6 py-2.5 rounded-md"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-4">
                <div className="bg-[#F7F5F0] rounded-lg p-3 text-xs text-[#555555]">
                  Enquiring about: <strong className="text-[#242424]">{product.name}</strong> (
                  {product.sku})
                </div>

                {cbError && (
                  <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-md">{cbError}</p>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={cbName}
                    onChange={(e) => setCbName(e.target.value)}
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={cbPhone}
                    onChange={(e) => setCbPhone(e.target.value)}
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
                    placeholder="10-digit mobile number"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1">
                    Questions (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={cbNote}
                    onChange={(e) => setCbNote(e.target.value)}
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
                    placeholder="Preferred finish, dimensions, or showroom visit timing..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={cbSubmitting}
                  className="w-full bg-[#E87524] hover:bg-[#D46517] disabled:opacity-60 text-white font-semibold py-3 rounded-md text-sm transition-colors"
                >
                  {cbSubmitting ? "Sending..." : "Submit Callback Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

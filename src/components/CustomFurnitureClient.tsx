"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle, Sparkles, UploadCloud, X } from "lucide-react";
import type { SiteContent } from "@/types/furnico";
import { buildWhatsAppHref } from "@/lib/whatsapp";

export function CustomFurnitureClient({ siteContent }: { siteContent: SiteContent }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [furnitureType, setFurnitureType] = useState("Custom Wardrobe");
  const [roomType, setRoomType] = useState("Bedroom");
  const [dimensions, setDimensions] = useState("");
  const [preferredMaterial, setPreferredMaterial] = useState("Solid Teakwood");
  const [preferredFinish, setPreferredFinish] = useState("Natural Matte");
  const [budgetRange, setBudgetRange] = useState("₹30,000 – ₹60,000");
  const [requirements, setRequirements] = useState("");
  const [referenceImage, setReferenceImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("scope", "custom");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setReferenceImage(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload reference image");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!fullName.trim() || phone.trim().length < 8 || !dimensions.trim()) {
      setError("Please fill in your full name, a valid phone number, and approximate dimensions.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/custom-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          furnitureType,
          roomType,
          dimensions,
          preferredMaterial,
          preferredFinish,
          budgetRange,
          referenceImage,
          requirements,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setSubmittedId(data.request.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit request");
    } finally {
      setSubmitting(false);
    }
  };

  const waFollowUp = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    `Hello Furnico Midnapore, I submitted a Custom Furniture request (${
      submittedId || "New"
    }).\nType: ${furnitureType}\nRoom: ${roomType}\nDimensions: ${dimensions}\nMaterial: ${preferredMaterial}\nBudget: ${budgetRange}`
  );

  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
              <Sparkles className="w-4 h-4" />
              Bespoke Craftsmanship Since 1987
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424] leading-tight">
              Your Space. Your Vision. Made for You.
            </h1>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed max-w-2xl">
              Every room has unique alcoves, ceiling heights, and storage needs. Share your
              dimensions, preferred wood or laminate finish, and an optional reference photo—our
              Medinipur craftsmen and showroom team will guide you from sketch to installation.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E5E0D8] aspect-[4/3] shadow-md">
              <img
                src="/images/cat-custom-furniture.jpg"
                alt="Custom wooden furniture crafted by Furnico"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process + Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-6">
          <h2 className="font-serif text-2xl font-medium text-[#242424]">
            How Custom Orders Work
          </h2>
          <div className="space-y-4">
            {[
              {
                step: "01",
                title: "Share Your Brief",
                desc: "Tell us the furniture type, room, approximate dimensions, and upload a sketch or photo if you have one.",
              },
              {
                step: "02",
                title: "Material & Finish Review",
                desc: "Our Midnapore showroom team reviews timber, plywood, laminate, and fabric options suited to your budget.",
              },
              {
                step: "03",
                title: "Confirmation & Build",
                desc: "Once dimensions and estimate are finalized with you, crafting begins with updates along the way.",
              },
            ].map((s) => (
              <div key={s.step} className="bg-[#F7F5F0] rounded-xl p-5 border border-[#E5E0D8]">
                <span className="text-xs font-mono font-semibold text-[#E87524]">{s.step}</span>
                <h3 className="font-serif text-lg font-medium text-[#242424] mt-1">{s.title}</h3>
                <p className="text-xs sm:text-sm text-[#555555] mt-1 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8">
          {submittedId ? (
            <div className="bg-[#F7F5F0] border border-[#E5E0D8] rounded-2xl p-8 sm:p-12 text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="font-serif text-3xl font-medium text-[#242424]">
                Custom Furniture Enquiry Submitted
              </h2>
              <p className="text-sm sm:text-base text-[#555555] max-w-lg mx-auto">
                Thank you, <strong>{fullName}</strong>. Your custom request (Reference:{" "}
                <span className="font-mono text-[#242424]">{submittedId}</span>) has been saved for
                our Midnapore design & craftsmanship team.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <a
                  href={waFollowUp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedId(null);
                    setDimensions("");
                    setRequirements("");
                    setReferenceImage("");
                  }}
                  className="bg-white border border-[#DED7CC] text-[#242424] text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-md"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
            >
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#242424]">
                  Custom Furniture Request Form
                </h2>
                <p className="text-xs text-[#777777] mt-1">
                  Fields marked with * are required.
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Anirban Ghosh"
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Furniture Type *
                  </label>
                  <select
                    value={furnitureType}
                    onChange={(e) => setFurnitureType(e.target.value)}
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#E87524]"
                  >
                    <option>Custom Sofa</option>
                    <option>Custom Bed</option>
                    <option>Custom Wardrobe</option>
                    <option>Custom Dining Table</option>
                    <option>Modular Kitchen</option>
                    <option>TV / Wall Unit</option>
                    <option>Pooja / Mandir Unit</option>
                    <option>Office / Commercial Setup</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Room Type
                  </label>
                  <select
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#E87524]"
                  >
                    <option>Living Room</option>
                    <option>Bedroom</option>
                    <option>Dining Room</option>
                    <option>Kitchen</option>
                    <option>Office / Study</option>
                    <option>Pooja Room</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Approximate Dimensions *
                  </label>
                  <input
                    type="text"
                    required
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="e.g. 7 ft wide × 2 ft deep × 8 ft tall"
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Preferred Material
                  </label>
                  <select
                    value={preferredMaterial}
                    onChange={(e) => setPreferredMaterial(e.target.value)}
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#E87524]"
                  >
                    <option>Solid Teakwood</option>
                    <option>Sheesham / Hardwood</option>
                    <option>BWR / Marine Plywood</option>
                    <option>Engineered Wood</option>
                    <option>Heavy-Gauge Steel</option>
                    <option>Upholstered Fabric / Leatherette</option>
                    <option>Need Showroom Advice</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Preferred Finish
                  </label>
                  <select
                    value={preferredFinish}
                    onChange={(e) => setPreferredFinish(e.target.value)}
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#E87524]"
                  >
                    <option>Natural Matte</option>
                    <option>Warm Honey Teak</option>
                    <option>Smoked Walnut</option>
                    <option>Matte Cream / Ivory Laminate</option>
                    <option>Fluted Wood & Matte</option>
                    <option>Powder-Coated Matte</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Budget Range
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#E87524]"
                  >
                    <option>Under ₹25,000</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>Above ₹1,00,000</option>
                    <option>Flexible / Quote Needed</option>
                  </select>
                </div>
              </div>

              {/* Reference Image Upload */}
              <div>
                <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                  Reference Image or Sketch (Optional, JPG/PNG/WebP up to 8MB)
                </label>
                {referenceImage ? (
                  <div className="flex items-center gap-4 bg-[#F7F5F0] p-3 rounded-lg border border-[#E5E0D8]">
                    <img
                      src={referenceImage}
                      alt="Uploaded reference"
                      className="w-16 h-16 rounded object-cover border border-[#E5E0D8]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#242424]">Reference uploaded</p>
                      <p className="text-[11px] text-[#777777] truncate">{referenceImage}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReferenceImage("")}
                      className="p-1.5 text-[#777777] hover:text-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#DED7CC] hover:border-[#E87524] rounded-xl p-6 cursor-pointer bg-[#F7F5F0]/60 transition-colors">
                    <UploadCloud className="w-6 h-6 text-[#E87524]" />
                    <span className="text-xs font-medium text-[#242424]">
                      {uploading ? "Uploading image..." : "Click to upload a reference image"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                  Additional Requirements
                </label>
                <textarea
                  rows={4}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Describe storage compartments, seating style, loft height, or special instructions..."
                  className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || uploading}
                className="w-full bg-[#E87524] hover:bg-[#D46517] disabled:opacity-60 text-white font-semibold py-4 rounded-md text-sm tracking-wide transition-colors"
              >
                {submitting ? "Submitting Request..." : "SUBMIT CUSTOM FURNITURE ENQUIRY"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

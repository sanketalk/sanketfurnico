"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Info, Ruler } from "lucide-react";
import type { Product } from "@/types/furnico";

export function RoomCalculatorClient({
  products,
  initialLengthCm = 210,
  initialWidthCm = 95,
  initialName = "",
}: {
  products: Product[];
  initialLengthCm?: number;
  initialWidthCm?: number;
  initialName?: string;
}) {
  const [unit, setUnit] = useState<"ft" | "cm">("ft");
  const [roomLength, setRoomLength] = useState("14");
  const [roomWidth, setRoomWidth] = useState("12");
  const [furnLengthCm, setFurnLengthCm] = useState(String(initialLengthCm));
  const [furnWidthCm, setFurnWidthCm] = useState(String(initialWidthCm));
  const [selectedProductId, setSelectedProductId] = useState("");
  const [clearanceCm, setClearanceCm] = useState(75);

  const roomLengthCm = useMemo(() => {
    const val = parseFloat(roomLength) || 0;
    return unit === "ft" ? Math.round(val * 30.48) : val;
  }, [roomLength, unit]);

  const roomWidthCm = useMemo(() => {
    const val = parseFloat(roomWidth) || 0;
    return unit === "ft" ? Math.round(val * 30.48) : val;
  }, [roomWidth, unit]);

  const fLen = parseFloat(furnLengthCm) || 0;
  const fWid = parseFloat(furnWidthCm) || 0;

  const remainingLength = roomLengthCm - fLen;
  const remainingWidth = roomWidthCm - fWid;
  const fitsPhysically = remainingLength >= 0 && remainingWidth >= 0;
  const fitsWithClearance =
    remainingLength >= clearanceCm && remainingWidth >= clearanceCm;

  const handleSelectProduct = (id: string) => {
    setSelectedProductId(id);
    const found = products.find((p) => p.id === id);
    if (found) {
      setFurnLengthCm(String(found.lengthCm));
      setFurnWidthCm(String(found.widthCm));
    }
  };

  const widthPct = roomLengthCm > 0 ? Math.min(100, (fLen / roomLengthCm) * 100) : 0;
  const heightPct = roomWidthCm > 0 ? Math.min(100, (fWid / roomWidthCm) * 100) : 0;

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
            <Ruler className="w-4 h-4" />
            Spatial Planning Estimate
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424] mt-2">
            Room Size & Clearance Calculator
          </h1>
          <p className="text-sm sm:text-base text-[#555555] max-w-2xl mt-3">
            Visualize how a sofa, bed, wardrobe, or dining table fits inside your room footprint
            along with recommended walking clearance.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Controls */}
        <div className="lg:col-span-5 bg-[#F7F5F0] rounded-2xl border border-[#E5E0D8] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-medium text-[#242424]">Room Measurements</h2>
            <div className="inline-flex rounded-md border border-[#DED7CC] bg-white p-0.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  if (unit !== "ft") {
                    setUnit("ft");
                    setRoomLength("14");
                    setRoomWidth("12");
                  }
                }}
                className={`px-3 py-1 rounded ${
                  unit === "ft" ? "bg-[#242424] text-white font-semibold" : "text-[#555555]"
                }`}
              >
                Feet
              </button>
              <button
                type="button"
                onClick={() => {
                  if (unit !== "cm") {
                    setUnit("cm");
                    setRoomLength("425");
                    setRoomWidth("365");
                  }
                }}
                className={`px-3 py-1 rounded ${
                  unit === "cm" ? "bg-[#242424] text-white font-semibold" : "text-[#555555]"
                }`}
              >
                cm
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#242424] mb-1">
                Room Length ({unit})
              </label>
              <input
                type="number"
                min="1"
                step="0.5"
                value={roomLength}
                onChange={(e) => setRoomLength(e.target.value)}
                className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#242424] mb-1">
                Room Width ({unit})
              </label>
              <input
                type="number"
                min="1"
                step="0.5"
                value={roomWidth}
                onChange={(e) => setRoomWidth(e.target.value)}
                className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E0D8] space-y-4">
            <h2 className="font-serif text-xl font-medium text-[#242424]">
              Furniture Dimensions
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#242424] mb-1">
                Load from Furnico Catalogue (Optional)
              </label>
              <select
                value={selectedProductId}
                onChange={(e) => handleSelectProduct(e.target.value)}
                className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
              >
                <option value="">
                  {initialName ? `Preset: ${initialName}` : "Custom dimensions..."}
                </option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.lengthCm} × {p.widthCm} cm)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#242424] mb-1">
                  Furniture Length (cm)
                </label>
                <input
                  type="number"
                  min="10"
                  value={furnLengthCm}
                  onChange={(e) => setFurnLengthCm(e.target.value)}
                  className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#242424] mb-1">
                  Furniture Depth / Width (cm)
                </label>
                <input
                  type="number"
                  min="10"
                  value={furnWidthCm}
                  onChange={(e) => setFurnWidthCm(e.target.value)}
                  className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#242424] mb-1">
                Walkway Clearance Guideline
              </label>
              <select
                value={clearanceCm}
                onChange={(e) => setClearanceCm(Number(e.target.value))}
                className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#E87524]"
              >
                <option value={60}>Compact Walkway (60 cm / ~2 ft)</option>
                <option value={75}>Recommended Comfort Clearance (75 cm / ~2.5 ft)</option>
                <option value={90}>Dining Chair / Door Swing Clearance (90 cm / ~3 ft)</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-[#E5E0D8] text-xs text-[#555555] space-y-1.5">
            <p className="font-semibold text-[#242424] inline-flex items-center gap-1.5">
              <Info className="w-4 h-4 text-[#E87524]" />
              Measurement Guidance (Estimate Only)
            </p>
            <p>
              Leave 75–90 cm for main walkways and dining chair pull-out, and confirm doorway,
              stairwell, and elevator widths before ordering large sofas or wardrobes.
            </p>
          </div>
        </div>

        {/* Visual Representation */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Banner */}
          <div
            className={`rounded-xl p-5 border flex items-start gap-3.5 ${
              !fitsPhysically
                ? "bg-red-50 border-red-200 text-red-900"
                : fitsWithClearance
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-amber-50 border-amber-200 text-amber-900"
            }`}
          >
            {fitsWithClearance ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div>
              <h3 className="font-serif text-lg font-medium">
                {!fitsPhysically
                  ? "Estimate: Exceeds Room Footprint"
                  : fitsWithClearance
                  ? "Estimate: Comfortable Fit with Recommended Clearance"
                  : "Estimate: Fits Physically, Tight Walkway Clearance"}
              </h3>
              <p className="text-xs sm:text-sm mt-1 opacity-90">
                Room: {roomLengthCm} × {roomWidthCm} cm · Furniture: {fLen} × {fWid} cm · Remaining
                span: {Math.max(0, remainingLength)} cm (L) × {Math.max(0, remainingWidth)} cm (W).
              </p>
            </div>
          </div>

          {/* Proportional 2D Floorplan Box */}
          <div className="bg-[#F7F5F0] rounded-2xl border border-[#E5E0D8] p-6 sm:p-8">
            <div className="flex items-center justify-between text-xs text-[#777777] mb-3">
              <span>2D Top-Down Floor Estimate (Not to Exact Architectural Scale)</span>
              <span>
                {roomLengthCm} × {roomWidthCm} cm
              </span>
            </div>

            <div className="relative w-full aspect-[4/3] bg-white border-2 border-[#242424] rounded-lg p-4 overflow-hidden flex items-center justify-center">
              <div
                className="relative rounded-md border-2 border-[#E87524] bg-[#E87524]/15 flex flex-col items-center justify-center text-center p-2 transition-all duration-300"
                style={{
                  width: `${Math.max(12, widthPct)}%`,
                  height: `${Math.max(12, heightPct)}%`,
                }}
              >
                <span className="text-xs font-semibold text-[#242424]">Furniture Footprint</span>
                <span className="text-[11px] text-[#555555]">
                  {fLen} × {fWid} cm
                </span>
              </div>

              <span className="absolute bottom-2 right-3 text-[10px] font-mono text-[#777777]">
                Room Span: {roomLengthCm} × {roomWidthCm} cm
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#555555]">
                Need dimensions adjusted to fit a wall niche?
              </p>
              <Link
                href="/custom-furniture"
                className="text-xs font-semibold text-[#E87524] hover:underline"
              >
                Request Custom Dimensions →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

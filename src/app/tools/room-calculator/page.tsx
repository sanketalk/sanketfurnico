import React from "react";
import type { Metadata } from "next";
import { getProducts } from "@/lib/db";
import { RoomCalculatorClient } from "@/components/RoomCalculatorClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Room Size Calculator | Furniture Fit Estimate | Furnico",
  description:
    "Check how sofas, beds, wardrobes, and dining tables fit your room dimensions with walking clearance estimates.",
};

export default async function RoomCalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ l?: string; w?: string; name?: string }>;
}) {
  const sp = await searchParams;
  const products = getProducts();

  return (
    <RoomCalculatorClient
      products={products}
      initialLengthCm={sp.l ? Number(sp.l) : 210}
      initialWidthCm={sp.w ? Number(sp.w) : 95}
      initialName={sp.name || ""}
    />
  );
}

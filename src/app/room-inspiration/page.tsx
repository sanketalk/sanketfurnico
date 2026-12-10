import React from "react";
import type { Metadata } from "next";
import { getProducts, getSiteContent } from "@/lib/db";
import { RoomInspirationClient } from "@/components/RoomInspirationClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Room Inspiration | Living, Bedroom, Dining & Office Ideas | Furnico",
  description:
    "Explore editorial living room, bedroom, dining space, and office interior inspiration featuring Furnico's Midnapore furniture collection.",
};

export default async function RoomInspirationPage({
  searchParams,
}: {
  searchParams: Promise<{ space?: string }>;
}) {
  const sp = await searchParams;
  const content = getSiteContent();
  const products = getProducts();

  return (
    <RoomInspirationClient
      items={content.roomInspiration}
      products={products}
      initialSpace={sp.space || "All Spaces"}
    />
  );
}

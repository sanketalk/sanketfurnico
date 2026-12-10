import React from "react";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/db";
import { QRLabelClient } from "@/components/QRLabelClient";

export const dynamic = "force-dynamic";

export default async function QRPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug, true);
  if (!product) notFound();
  return <QRLabelClient product={product} />;
}

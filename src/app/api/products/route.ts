import { NextRequest, NextResponse } from "next/server";
import { getProducts, saveProduct } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const includeAll = searchParams.get("all") === "1" && (await isAdminAuthenticated());
  const products = getProducts({ includeAllStatuses: includeAll });
  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const saved = saveProduct(body);
    return NextResponse.json({ product: saved }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save product" },
      { status: 400 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getCategories, upsertCategory } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({ categories: getCategories() });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const category = upsertCategory(body);
    return NextResponse.json({ category });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save category" },
      { status: 400 }
    );
  }
}

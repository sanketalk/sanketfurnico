import { NextRequest, NextResponse } from "next/server";
import { getSiteContent, updateSiteContentSection } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";
import type { SiteContent } from "@/types/furnico";

export async function GET() {
  return NextResponse.json({ content: getSiteContent() });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const key = body.key as keyof SiteContent;
    if (!key) {
      return NextResponse.json({ error: "Missing content key" }, { status: 400 });
    }
    const updated = updateSiteContentSection(key, body.value);
    return NextResponse.json({ content: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update content" },
      { status: 400 }
    );
  }
}

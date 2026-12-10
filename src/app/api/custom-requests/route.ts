import { NextRequest, NextResponse } from "next/server";
import { createCustomRequest, getCustomRequests } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ requests: getCustomRequests() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.fullName?.trim() || !body.phone?.trim() || !body.furnitureType?.trim()) {
      return NextResponse.json(
        { error: "Full name, phone number, and furniture type are required." },
        { status: 400 }
      );
    }
    const created = createCustomRequest({
      fullName: String(body.fullName).trim(),
      phone: String(body.phone).trim(),
      email: body.email ? String(body.email).trim() : "",
      furnitureType: String(body.furnitureType).trim(),
      roomType: String(body.roomType || "Living Room").trim(),
      dimensions: String(body.dimensions || "To be measured").trim(),
      preferredMaterial: String(body.preferredMaterial || "Solid Teakwood").trim(),
      preferredFinish: String(body.preferredFinish || "Natural Matte").trim(),
      budgetRange: String(body.budgetRange || "Flexible").trim(),
      referenceImage: body.referenceImage ? String(body.referenceImage) : "",
      requirements: String(body.requirements || "").trim(),
    });
    return NextResponse.json({ request: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save custom request" },
      { status: 400 }
    );
  }
}

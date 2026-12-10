import { NextRequest, NextResponse } from "next/server";
import { createEnquiry, getEnquiries } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ enquiries: getEnquiries() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.customerName?.trim() || !body.phone?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Name, phone number, and message are required." },
        { status: 400 }
      );
    }
    const enquiry = createEnquiry({
      type: body.type || "general",
      customerName: String(body.customerName).trim(),
      phone: String(body.phone).trim(),
      email: body.email ? String(body.email).trim() : "",
      productId: body.productId ? String(body.productId) : "",
      productName: body.productName ? String(body.productName) : "",
      productSku: body.productSku ? String(body.productSku) : "",
      message: String(body.message).trim(),
    });
    return NextResponse.json({ enquiry }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to submit enquiry" },
      { status: 400 }
    );
  }
}

import { NextResponse } from "next/server";
import { updatePaymentStatus, isPaymentProvider } from "@/lib/payments";

export async function POST(req: Request) {
  const body = await req.json();
  const { reference, provider, status } = body;
  if (!reference || !provider || !status) {
    return new NextResponse(JSON.stringify({ error: "Missing webhook data" }), { status: 400 });
  }

  if (!isPaymentProvider(provider)) {
    return new NextResponse(JSON.stringify({ error: "Invalid provider" }), { status: 400 });
  }

  if (!["pending", "completed", "failed"].includes(status)) {
    return new NextResponse(JSON.stringify({ error: "Invalid status" }), { status: 400 });
  }

  const record = await updatePaymentStatus(reference, status);
  if (!record) {
    return new NextResponse(JSON.stringify({ error: "Payment record not found" }), { status: 404 });
  }

  return NextResponse.json({ ok: true, record });
}

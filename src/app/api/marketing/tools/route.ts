import { NextResponse } from "next/server";
import { db } from "@/db";
import { paidFeatures } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { getActiveFeatureAccess, grantFeatureToUser } from "@/lib/subscriptions";
import { createPaymentRecord, getFeatureExpiry, generatePaymentReference, isPaymentProvider } from "@/lib/payments";

export async function GET() {
  const session = await getSession();
  const features = await db.select().from(paidFeatures).limit(100);
  const result = [] as any[];

  for (const feature of features) {
    const access = session ? await getActiveFeatureAccess(session.userId, feature.id) : null;
    result.push({
      ...feature,
      has: Boolean(access),
      expiresAt: access?.expiresAt ?? null,
    });
  }

  return NextResponse.json({ tools: result });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return new NextResponse("Unauthorized", { status: 401 });

  const body = await req.json();
  const { key, provider = "mpesa" } = body;
  if (!isPaymentProvider(provider)) {
    return new NextResponse("Invalid provider", { status: 400 });
  }

  const [feature] = await db.select().from(paidFeatures).where(eq(paidFeatures.key, key)).limit(1);
  if (!feature) return new NextResponse("Not found", { status: 404 });

  const expiresAt = getFeatureExpiry(feature.key);
  const reference = generatePaymentReference("tool");

  const paymentRecord = await createPaymentRecord({
    userId: session.userId,
    provider,
    amount: feature.price.toString(),
    currency: feature.currency ?? "USD",
    reference,
    featureId: feature.id,
    status: "completed",
    metadata: JSON.stringify({ featureKey: feature.key, featureName: feature.name }),
  });

  await grantFeatureToUser(session.userId, feature.id, expiresAt);

  return NextResponse.json({
    ok: true,
    paymentRecord,
    expiresAt,
    message: `Feature ${feature.name} activated for ${expiresAt ? Math.ceil((expiresAt.getTime() - Date.now()) / 86400000) : "unlimited"} days`,
  });
}

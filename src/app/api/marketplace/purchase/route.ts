import { NextResponse } from "next/server";
import { db } from "@/db";
import { marketplaceItems, paidFeatures } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { grantFeatureToUser } from "@/lib/subscriptions";
import { createPaymentRecord, getFeatureExpiry, generatePaymentReference, isPaymentProvider } from "@/lib/payments";
import { logAdminAction } from "@/lib/audit";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return new NextResponse("Unauthorized", { status: 401 });

  const body = await req.json();
  const { itemId, provider = "mpesa" } = body;
  if (!isPaymentProvider(provider)) {
    return new NextResponse("Invalid provider", { status: 400 });
  }

  const [item] = await db.select().from(marketplaceItems).where(eq(marketplaceItems.id, itemId)).limit(1);
  if (!item) return new NextResponse("Not found", { status: 404 });

  const [feature] = await db.select().from(paidFeatures).where(eq(paidFeatures.key, item.slug)).limit(1);
  if (!feature) return new NextResponse("Feature not available", { status: 400 });

  const expiresAt = getFeatureExpiry(feature.key);
  const reference = generatePaymentReference("purchase");

  const paymentRecord = await createPaymentRecord({
    userId: session.userId,
    provider,
    amount: item.price.toString(),
    currency: item.currency ?? "USD",
    reference,
    itemId: item.id,
    featureId: feature.id,
    status: "completed",
    metadata: JSON.stringify({ itemTitle: item.title, featureKey: feature.key }),
  });

  await grantFeatureToUser(session.userId, feature.id, expiresAt);
  await logAdminAction(session.userId, session.userId, "purchase_feature", `Purchased ${feature.key} via ${provider}`);

  return NextResponse.json({
    ok: true,
    paymentRecord,
    expiresAt,
    message: `Compra efetuada com sucesso. ${feature.name} ativado${expiresAt ? ` até ${expiresAt.toLocaleDateString()}` : ""}`,
  });
}

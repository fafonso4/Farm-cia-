import { NextResponse } from "next/server";
import { db } from "@/db";
import { paymentRecords, marketplaceItems, paidFeatures } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  const session = await getSession();
  if (!session) return new NextResponse("Unauthorized", { status: 401 });

  const history = await db
    .select({
      id: paymentRecords.id,
      provider: paymentRecords.provider,
      amount: paymentRecords.amount,
      currency: paymentRecords.currency,
      status: paymentRecords.status,
      reference: paymentRecords.reference,
      createdAt: paymentRecords.createdAt,
      itemTitle: marketplaceItems.title,
      featureName: paidFeatures.name,
    })
    .from(paymentRecords)
    .leftJoin(marketplaceItems, eq(paymentRecords.itemId, marketplaceItems.id))
    .leftJoin(paidFeatures, eq(paymentRecords.featureId, paidFeatures.id))
    .where(eq(paymentRecords.userId, session.userId))
    .orderBy(desc(paymentRecords.createdAt))
    .limit(100);

  return NextResponse.json({ history });
}

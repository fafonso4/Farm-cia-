import { db } from "@/db";
import { paymentRecords } from "@/db/schema";
import { eq } from "drizzle-orm";

const PROVIDERS = ["mpesa", "emola", "mKesh", "bank"] as const;
export type PaymentProvider = (typeof PROVIDERS)[number];

export const isPaymentProvider = (value: string): value is PaymentProvider => {
  return PROVIDERS.includes(value as PaymentProvider);
};

export function generatePaymentReference(prefix: string) {
  return `${prefix.toUpperCase()}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getFeatureExpiry(featureKey: string) {
  const now = new Date();
  switch (featureKey) {
    case "priority_promotion":
      return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    case "advanced_stats":
      return new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    default:
      return null;
  }
}

export type CreatePaymentRecordProps = {
  userId: number;
  provider: PaymentProvider;
  amount: string;
  currency: string;
  reference: string;
  status: "pending" | "completed" | "failed";
  metadata?: string | null;
  itemId?: number | null;
  featureId?: number | null;
};

export async function createPaymentRecord(args: CreatePaymentRecordProps) {
  const [record] = await db
    .insert(paymentRecords)
    .values({
      userId: args.userId,
      provider: args.provider,
      amount: args.amount,
      currency: args.currency,
      reference: args.reference,
      status: args.status,
      metadata: args.metadata ?? null,
      itemId: args.itemId ?? null,
      featureId: args.featureId ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .returning();

  return record;
}

export async function updatePaymentStatus(reference: string, status: "pending" | "completed" | "failed") {
  const [record] = await db
    .update(paymentRecords)
    .set({ status, updatedAt: new Date() })
    .where(eq(paymentRecords.reference, reference))
    .returning();

  return record;
}

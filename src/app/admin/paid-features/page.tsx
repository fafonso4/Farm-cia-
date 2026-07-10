import { db } from "@/db";
import { paidFeatures } from "@/db/schema";
import { desc } from "drizzle-orm";
import PaidFeaturesClient from "./PaidFeaturesClient";

export default async function AdminPaidFeaturesPage() {
  const features = await db.select({
    id: paidFeatures.id,
    key: paidFeatures.key,
    name: paidFeatures.name,
    description: paidFeatures.description,
    price: paidFeatures.price,
    currency: paidFeatures.currency,
    createdAt: paidFeatures.createdAt,
  }).from(paidFeatures).orderBy(desc(paidFeatures.createdAt));

  return <PaidFeaturesClient features={features} />;
}

import { db } from "@/db";
import { marketplaceItems } from "@/db/schema";
import { desc } from "drizzle-orm";
import MarketplaceItemsClient from "./MarketplaceItemsClient";

export default async function AdminMarketplaceItemsPage() {
  const items = await db.select({
    id: marketplaceItems.id,
    title: marketplaceItems.title,
    slug: marketplaceItems.slug,
    description: marketplaceItems.description,
    price: marketplaceItems.price,
    currency: marketplaceItems.currency,
    metadata: marketplaceItems.metadata,
    isActive: marketplaceItems.isActive,
    createdAt: marketplaceItems.createdAt,
  }).from(marketplaceItems).orderBy(desc(marketplaceItems.createdAt));

  return <MarketplaceItemsClient items={items} />;
}

import { NextResponse } from "next/server";
import { db } from "@/db";
import { marketplaceItems } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { eq } from "drizzle-orm";

export async function GET() {
  const items = await db.select().from(marketplaceItems).where(eq(marketplaceItems.isActive, true)).limit(100);
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getSession();
  const ok = await isAdminOrManager(session);
  if (!ok) return new NextResponse('Forbidden', { status: 403 });
  const body = await req.json();
  const { title, slug, description, price, currency } = body;
  await db.insert(marketplaceItems).values({ title, slug, description, price: price.toString(), currency: currency ?? "USD" });
  return NextResponse.json({ ok: true });
}

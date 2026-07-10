import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { marketplaceItems } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  const items = await db.select().from(marketplaceItems).orderBy(desc(marketplaceItems.createdAt));
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const allowed = await isAdminOrManager(session);
    if (!allowed) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const body = await req.json();
    const { title, slug, description, price, currency, metadata, isActive } = body;

    if (!title || !slug || price == null) {
      return NextResponse.json({ error: "title, slug e price são obrigatórios" }, { status: 400 });
    }

    const [existing] = await db.select().from(marketplaceItems).where(eq(marketplaceItems.slug, slug)).limit(1);
    if (existing) {
      return NextResponse.json({ error: "Slug já existe" }, { status: 409 });
    }

    const [item] = await db.insert(marketplaceItems).values({
      title,
      slug,
      description: description ?? null,
      price: price.toString(),
      currency: currency ?? "USD",
      metadata: metadata ?? null,
      isActive: isActive === false ? false : true,
    }).returning();

    return NextResponse.json({ item });
  } catch (error) {
    console.error("Admin marketplace item create error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { paidFeatures } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  const features = await db.select().from(paidFeatures).orderBy(desc(paidFeatures.createdAt));
  return NextResponse.json({ features });
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const allowed = await isAdminOrManager(session);
    if (!allowed) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const body = await req.json();
    const { key, name, description, price, currency } = body;

    if (!key || !name || price == null) {
      return NextResponse.json({ error: "key, name e price são obrigatórios" }, { status: 400 });
    }

    const [existing] = await db.select().from(paidFeatures).where(eq(paidFeatures.key, key)).limit(1);
    if (existing) {
      return NextResponse.json({ error: "Feature key já existe" }, { status: 409 });
    }

    const [feature] = await db.insert(paidFeatures).values({
      key,
      name,
      description: description ?? null,
      price: price.toString(),
      currency: currency ?? "USD",
    }).returning();

    return NextResponse.json({ feature });
  } catch (error) {
    console.error("Admin paid feature create error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

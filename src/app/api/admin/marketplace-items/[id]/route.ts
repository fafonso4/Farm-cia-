import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { marketplaceItems } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { eq } from "drizzle-orm";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const allowed = await isAdminOrManager(session);
    if (!allowed) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const { id } = await params;
    const body = await req.json();
    const itemId = parseInt(id, 10);
    const updates: Record<string, unknown> = {};

    for (const key of ["title", "slug", "description", "price", "currency", "metadata", "isActive"]) {
      if (body[key] !== undefined) {
        updates[key] = key === "price" ? body[key].toString() : body[key];
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "Nenhuma alteração fornecida" }, { status: 400 });
    }

    const [item] = await db.update(marketplaceItems).set(updates).where(eq(marketplaceItems.id, itemId)).returning();
    if (!item) return NextResponse.json({ error: "Item não encontrado" }, { status: 404 });

    return NextResponse.json({ item });
  } catch (error) {
    console.error("Admin marketplace item patch error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const allowed = await isAdminOrManager(session);
    if (!allowed) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const { id } = await params;
    const itemId = parseInt(id, 10);

    await db.delete(marketplaceItems).where(eq(marketplaceItems.id, itemId));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin marketplace item delete error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

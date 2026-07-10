import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { paidFeatures } from "@/db/schema";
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
    const featureId = parseInt(id, 10);
    const updates: Record<string, unknown> = {};

    for (const key of ["name", "description", "price", "currency"]) {
      if (body[key] !== undefined) {
        updates[key] = key === "price" ? body[key].toString() : body[key];
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "Nenhuma alteração fornecida" }, { status: 400 });
    }

    const [feature] = await db.update(paidFeatures).set(updates).where(eq(paidFeatures.id, featureId)).returning();
    if (!feature) return NextResponse.json({ error: "Feature não encontrada" }, { status: 404 });

    return NextResponse.json({ feature });
  } catch (error) {
    console.error("Admin paid feature patch error:", error);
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
    const featureId = parseInt(id, 10);

    await db.delete(paidFeatures).where(eq(paidFeatures.id, featureId));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin paid feature delete error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

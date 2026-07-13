import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { requireAdminOrManager } from "@/lib/permissions";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { ok } = await requireAdminOrManager();
    if (!ok) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const body = await req.json();
    const { postId, amount } = body as any;
    const id = Number(postId);
    const value = amount?.toString() || "0";
    const prizeValue = Number(value);
    if (!id) return NextResponse.json({ error: "postId obrigatório" }, { status: 400 });
    if (prizeValue <= 0) return NextResponse.json({ error: "Valor inválido" }, { status: 400 });

    await db.update(posts).set({ monthlyPrize: value }).where(eq(posts.id, id));
    return NextResponse.json({ ok: true, monthlyPrize: value });
  } catch (error) {
    console.error("Admin Insano prize error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

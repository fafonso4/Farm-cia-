import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { requireAdminOrManager } from "@/lib/permissions";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { ok } = await requireAdminOrManager();
    if (!ok) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const body = await req.json();
    const { postId, featured } = body as any;
    const id = Number(postId);
    if (!id) return NextResponse.json({ error: "postId obrigatório" }, { status: 400 });

    const updatedFeatured = Boolean(featured);
    await db.update(posts).set({ featured: updatedFeatured }).where(eq(posts.id, id));
    return NextResponse.json({ ok: true, featured: updatedFeatured });
  } catch (error) {
    console.error("Admin Insano feature error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

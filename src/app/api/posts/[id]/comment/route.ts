import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { posts, comments as commentsTable } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest, context: { params: { id: string } | Promise<{ id: string }> }) {
  try {
    const params = await context.params;
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const { id } = params;
    const postId = parseInt(id, 10);
    const body = await req.json().catch(() => ({}));
    const text = (body.text || "").toString().trim();
    if (!text) return NextResponse.json({ error: "Comentário vazio" }, { status: 400 });

    const [postRow] = await db.select({ comments: posts.commentsCount }).from(posts).where(eq(posts.id, postId)).limit(1);
    if (!postRow) return NextResponse.json({ error: "Post não encontrado" }, { status: 404 });

    const [created] = await db.insert(commentsTable).values({ postId, userId: session.userId, content: text }).returning();

    const next = Number(postRow.comments || 0) + 1;
    await db.update(posts).set({ commentsCount: next }).where(eq(posts.id, postId));

    return NextResponse.json({ ok: true, comment: created, comments: next });
  } catch (err) {
    console.error("Comment error:", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

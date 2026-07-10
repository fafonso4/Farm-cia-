import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { posts, postLikes } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq, and } from "drizzle-orm";

export async function POST(req: NextRequest, context: { params: { id: string } | Promise<{ id: string }> }) {
  try {
    const params = await context.params;
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const { id } = params;
    const postId = parseInt(id, 10);

    const [postRow] = await db.select({ likes: posts.likesCount }).from(posts).where(eq(posts.id, postId)).limit(1);
    if (!postRow) return NextResponse.json({ error: "Post não encontrado" }, { status: 404 });

    const [existing] = await db.select({ id: postLikes.id }).from(postLikes)
      .where(and(eq(postLikes.postId, postId), eq(postLikes.userId, session.userId))).limit(1);

    if (existing) {
      await db.delete(postLikes).where(eq(postLikes.id, existing.id));
      const next = Math.max(0, Number(postRow.likes || 0) - 1);
      await db.update(posts).set({ likesCount: next }).where(eq(posts.id, postId));
      return NextResponse.json({ ok: true, liked: false, likes: next });
    } else {
      await db.insert(postLikes).values({ postId, userId: session.userId }).returning();
      const next = Number(postRow.likes || 0) + 1;
      await db.update(posts).set({ likesCount: next }).where(eq(posts.id, postId));
      return NextResponse.json({ ok: true, liked: true, likes: next });
    }
  } catch (err) {
    console.error("Like error:", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

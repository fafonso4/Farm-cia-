import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { posts, users, comments as commentsTable } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq, desc, sql } from "drizzle-orm";

export async function GET() {
  try {
    const results = await db
      .select({
        id: posts.id,
        title: posts.content,
        authorId: users.id,
        authorName: users.name,
        authorUsername: users.username,
        authorAvatar: users.avatar,
        nhoxs: posts.likesCount,
        votes: posts.votesCount,
        donations: posts.donationsTotal,
        featured: posts.featured,
        monthlyPrize: posts.monthlyPrize,
        createdAt: posts.createdAt,
        commentsCount: posts.commentsCount,
      })
      .from(posts)
      .innerJoin(users, eq(posts.userId, users.id))
      .where(eq(posts.isInsano, true))
      .orderBy(desc(posts.createdAt))
      .limit(20);

    const session = await getSession();
    const mapped = results.map((row: any) => ({
      id: row.id,
      title: row.title,
      author: {
        id: row.authorId,
        name: row.authorName,
        username: row.authorUsername,
        avatar: row.authorAvatar,
      },
      nhoxs: Number(row.nhoxs || 0),
      votes: Number(row.votes || 0),
      donations: Number(row.donations || 0),
      featured: row.featured,
      monthlyPrize: Number(row.monthlyPrize || 0),
      commentsCount: Number(row.commentsCount || 0),
      reacted: false,
    }));

    return NextResponse.json({ posts: mapped });
  } catch (error) {
    console.error("Insano GET error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const body = await req.json();
    const { action, postId, text, amount, delta } = body as any;
    const id = Number(postId);

    switch (action) {
      case "comment": {
        if (!text || !text.trim()) return NextResponse.json({ error: "Comentário vazio" }, { status: 400 });
        await db.insert(commentsTable).values({ postId: id, userId: session.userId, content: text.trim() });
        await db.update(posts).set({ commentsCount: sql`comments_count + 1` }).where(eq(posts.id, id));
        return NextResponse.json({ ok: true });
      }
      case "donate": {
        const value = Number(amount || 0);
        if (value <= 0) return NextResponse.json({ error: "Valor inválido" }, { status: 400 });
        await db.update(posts).set({ donationsTotal: sql`donations_total + ${value}` }).where(eq(posts.id, id));
        return NextResponse.json({ ok: true });
      }
      case "nhox": {
        await db.update(posts).set({ likesCount: sql`likes_count + 1` }).where(eq(posts.id, id));
        return NextResponse.json({ ok: true });
      }
      case "vote": {
        const deltaValue = Number(delta || 0);
        if (deltaValue === 0) return NextResponse.json({ error: "delta inválido" }, { status: 400 });
        await db.update(posts).set({ votesCount: sql`votes_count + ${deltaValue}` }).where(eq(posts.id, id));
        return NextResponse.json({ ok: true });
      }
      default:
        return NextResponse.json({ error: "Ação inválida" }, { status: 400 });
    }
  } catch (error) {
    console.error("Insano POST error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

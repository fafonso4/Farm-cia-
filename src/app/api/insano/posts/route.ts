import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { posts, users, comments as commentsTable, postLikes } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { and, eq, desc, sql } from "drizzle-orm";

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
    let likedSet = new Set<number>();
    if (session) {
      const likedRows = await db
        .select({ postId: postLikes.postId })
        .from(postLikes)
        .where(eq(postLikes.userId, session.userId));
      likedSet = new Set(likedRows.map((row: any) => Number(row.postId)));
    }

    const mapped = results.map((row: any) => ({
      id: row.id,
      title: row.title,
      author: row.authorName,
      avatar: row.authorAvatar,
      nhoxs: Number(row.nhoxs || 0),
      votes: Number(row.votes || 0),
      donations: Number(row.donations || 0),
      featured: row.featured,
      monthlyPrize: Number(row.monthlyPrize || 0),
      commentsCount: Number(row.commentsCount || 0),
      reacted: likedSet.has(Number(row.id)),
      comments: [],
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
    if (!id) return NextResponse.json({ error: "postId obrigatório" }, { status: 400 });

    switch (action) {
      case "comment": {
        if (!text || !text.trim()) return NextResponse.json({ error: "Comentário vazio" }, { status: 400 });
        await db.insert(commentsTable).values({ postId: id, userId: session.userId, content: text.trim() });
        await db.update(posts).set({ commentsCount: sql`comments_count + 1` }).where(eq(posts.id, id));
        const rows = await db
          .select({
            id: commentsTable.id,
            content: commentsTable.content,
            createdAt: commentsTable.createdAt,
            userId: commentsTable.userId,
            userName: users.name,
            userUsername: users.username,
            userAvatar: users.avatar,
          })
          .from(commentsTable)
          .innerJoin(users, eq(commentsTable.userId, users.id))
          .where(eq(commentsTable.postId, id))
          .orderBy(desc(commentsTable.createdAt))
          .limit(50);
        const comments = rows.map((row: any) => ({
          id: row.id,
          text: row.content,
          createdAt: row.createdAt,
          user: { id: row.userId, name: row.userName, username: row.userUsername, avatar: row.userAvatar },
        }));
        return NextResponse.json({ ok: true, comments });
      }
      case "donate": {
        const value = Number(amount || 0);
        if (value <= 0) return NextResponse.json({ error: "Valor inválido" }, { status: 400 });
        await db.update(posts).set({ donationsTotal: sql`donations_total + ${value}` }).where(eq(posts.id, id));
        const [updated] = await db.select({ donationsTotal: posts.donationsTotal }).from(posts).where(eq(posts.id, id)).limit(1);
        return NextResponse.json({ ok: true, donations: Number(updated?.donationsTotal || 0) });
      }
      case "nhox": {
        // keep post_likes for user state
        const [existing] = await db
          .select({ id: postLikes.id })
          .from(postLikes)
          .where(and(eq(postLikes.postId, id), eq(postLikes.userId, session.userId)))
          .limit(1);
        if (existing) {
          await db.delete(postLikes).where(eq(postLikes.id, existing.id));
          await db.update(posts).set({ likesCount: sql`likes_count - 1` }).where(eq(posts.id, id));
          return NextResponse.json({ ok: true, liked: false });
        }
        await db.insert(postLikes).values({ postId: id, userId: session.userId });
        await db.update(posts).set({ likesCount: sql`likes_count + 1` }).where(eq(posts.id, id));
        return NextResponse.json({ ok: true, liked: true });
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

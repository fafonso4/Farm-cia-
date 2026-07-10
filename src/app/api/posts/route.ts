import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { posts, users, postLikes } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const results = await db
      .select({
        id: posts.id,
        content: posts.content,
        mediaUrl: posts.mediaUrl,
        type: posts.type,
        likesCount: posts.likesCount,
        commentsCount: posts.commentsCount,
        sharesCount: posts.sharesCount,
        createdAt: posts.createdAt,
        user: {
          id: users.id,
          name: users.name,
          username: users.username,
          avatar: users.avatar,
          isVerified: users.isVerified,
        },
      })
      .from(posts)
      .innerJoin(users, eq(posts.userId, users.id))
      .where(eq(posts.isPublic, true))
      .orderBy(desc(posts.createdAt))
      .limit(20);

    // attach `liked` flag for current user
    const session = await getSession();
    if (session) {
      const postIds = results.map((r: any) => r.id);
      const likedRows = await db.select({ postId: postLikes.postId }).from(postLikes).where(eq(postLikes.userId, session.userId));
      const likedSet = new Set(likedRows.map((r: any) => Number(r.postId)));
      const mapped = results.map((r: any) => ({ ...r, liked: likedSet.has(Number(r.id)) }));
      return NextResponse.json({ posts: mapped });
    }

    return NextResponse.json({ posts: results });
  } catch (error) {
    console.error("Posts GET error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const body = await req.json();
    const { content, mediaUrl, type } = body;

    if (!content && !mediaUrl) {
      return NextResponse.json({ error: "Conteúdo é obrigatório" }, { status: 400 });
    }

    const [post] = await db.insert(posts).values({
      userId: session.userId,
      content,
      mediaUrl,
      type: type || "text",
      isPublic: true,
    }).returning();

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    console.error("Posts POST error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

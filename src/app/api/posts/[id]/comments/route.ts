import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { comments as commentsTable, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET(req: NextRequest, context: { params: { id: string } | Promise<{ id: string }> }) {
  try {
    const params = await context.params;
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10) || 1;
    const limit = Math.min(50, parseInt(searchParams.get("limit") || "10", 10) || 10);
    const offset = (page - 1) * limit;
    let postId = parseInt(params.id, 10);
    if (Number.isNaN(postId)) {
      // fallback: extract from pathname `/api/posts/:id/comments`
      try {
        const pathname = new URL(req.url).pathname;
        const parts = pathname.split('/').filter(Boolean);
        // parts example: ["api","posts","5","comments"]
        const idx = parts.indexOf('posts');
        if (idx !== -1 && parts.length > idx + 1) {
          postId = parseInt(parts[idx + 1], 10);
        }
      } catch (e) {
        // ignore
      }
    }

    // Use an explicit flat selection to avoid potential nested-mapping issues
    const rows = await db
      .select({
        id: commentsTable.id,
        content: commentsTable.content,
        createdAt: commentsTable.createdAt,
        user_id: users.id,
        user_name: users.name,
        user_username: users.username,
        user_avatar: users.avatar,
      })
      .from(commentsTable)
      .innerJoin(users, eq(commentsTable.userId, users.id))
      .where(eq(commentsTable.postId, postId))
      .orderBy(desc(commentsTable.createdAt))
      .limit(limit)
      .offset(offset);

    const all = await db.select({ count: commentsTable.id }).from(commentsTable).where(eq(commentsTable.postId, postId));
    const total = Array.isArray(all) ? (all[0] && all[0].count ? Number(all[0].count) : 0) : 0;

    // map to original shape
    const mapped = rows.map((r: any) => ({
      id: r.id,
      content: r.content,
      createdAt: r.createdAt,
      user: {
        id: r.user_id,
        name: r.user_name,
        username: r.user_username,
        avatar: r.user_avatar,
      },
    }));

    return NextResponse.json({ comments: mapped, page, limit, total });
  } catch (err) {
    console.error('Comments GET error:', err);
    return NextResponse.json({ error: 'Erro interno', details: String(err) }, { status: 500 });
  }
}

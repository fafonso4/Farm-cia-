import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { comments as commentsTable, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const postId = Number(searchParams.get("postId") || 0);
    if (!postId) return NextResponse.json({ error: "PostId obrigatório" }, { status: 400 });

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
      .where(eq(commentsTable.postId, postId))
      .orderBy(desc(commentsTable.createdAt))
      .limit(50);

    const mapped = rows.map((row: any) => ({
      id: row.id,
      text: row.content,
      createdAt: row.createdAt,
      user: { id: row.userId, name: row.userName, username: row.userUsername, avatar: row.userAvatar },
    }));
    return NextResponse.json({ comments: mapped });
  } catch (error) {
    console.error("Insano comments GET error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

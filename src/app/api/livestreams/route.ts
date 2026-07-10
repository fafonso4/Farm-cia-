import { NextResponse } from "next/server";
import { db } from "@/db";
import { livestreams, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const results = await db
      .select({
        id: livestreams.id,
        title: livestreams.title,
        category: livestreams.category,
        language: livestreams.language,
        status: livestreams.status,
        viewersCount: livestreams.viewersCount,
        likesCount: livestreams.likesCount,
        thumbnailUrl: livestreams.thumbnailUrl,
        startedAt: livestreams.startedAt,
        user: {
          id: users.id,
          name: users.name,
          username: users.username,
          avatar: users.avatar,
          isVerified: users.isVerified,
        },
      })
      .from(livestreams)
      .innerJoin(users, eq(livestreams.userId, users.id))
      .orderBy(desc(livestreams.viewersCount))
      .limit(10);

    return NextResponse.json({ livestreams: results });
  } catch (error) {
    console.error("Livestreams GET error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

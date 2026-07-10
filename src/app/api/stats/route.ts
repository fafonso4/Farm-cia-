import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, posts, livestreams, transactions } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { count, sum, eq } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getSession();
    const allowed = await isAdminOrManager(session);
    if (!allowed) {
      return NextResponse.json({ error: "Sem permissão" }, { status: 403 });
    }

    const [totalUsers] = await db.select({ count: count() }).from(users);
    const [totalPosts] = await db.select({ count: count() }).from(posts);
    const [totalLives] = await db.select({ count: count() }).from(livestreams);
    const [activeLives] = await db.select({ count: count() }).from(livestreams).where(eq(livestreams.status, "live"));
    const [creators] = await db.select({ count: count() }).from(users).where(eq(users.isCreator, true));

    return NextResponse.json({
      stats: {
        totalUsers: totalUsers.count,
        totalPosts: totalPosts.count,
        totalLives: totalLives.count,
        activeLives: activeLives.count,
        totalCreators: creators.count,
      },
    });
  } catch (error) {
    console.error("Stats GET error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

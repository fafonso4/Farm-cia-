import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { eq, ilike, or, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    const allowed = await isAdminOrManager(session);
    if (!allowed) {
      return NextResponse.json({ error: "Sem permissão" }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";

    let query = db.select({
      id: users.id,
      name: users.name,
      username: users.username,
      email: users.email,
      role: users.role,
      status: users.status,
      isCreator: users.isCreator,
      isVerified: users.isVerified,
      followersCount: users.followersCount,
      createdAt: users.createdAt,
      avatar: users.avatar,
    }).from(users).orderBy(desc(users.createdAt));

    const results = search
      ? await db.select({
          id: users.id,
          name: users.name,
          username: users.username,
          email: users.email,
          role: users.role,
          status: users.status,
          isCreator: users.isCreator,
          isVerified: users.isVerified,
          followersCount: users.followersCount,
          createdAt: users.createdAt,
          avatar: users.avatar,
        }).from(users)
          .where(or(ilike(users.name, `%${search}%`), ilike(users.email, `%${search}%`), ilike(users.username, `%${search}%`)))
          .orderBy(desc(users.createdAt))
      : await query;

    return NextResponse.json({ users: results });
  } catch (error) {
    console.error("Users GET error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

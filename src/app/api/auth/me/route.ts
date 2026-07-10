import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    }

    const [user] = await db
      .select({
        id: users.id,
        name: users.name,
        username: users.username,
        email: users.email,
        avatar: users.avatar,
        bio: users.bio,
        location: users.location,
        role: users.role,
        isCreator: users.isCreator,
        isVerified: users.isVerified,
        creatorType: users.creatorType,
        creatorLevel: users.creatorLevel,
        followersCount: users.followersCount,
        followingCount: users.followingCount,
        totalEarnings: users.totalEarnings,
        birthDate: users.birthDate,
        status: users.status,
      })
      .from(users)
      .where(eq(users.id, session.userId))
      .limit(1);

    if (!user) {
      return NextResponse.json({ error: "Utilizador não encontrado" }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error("Me error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

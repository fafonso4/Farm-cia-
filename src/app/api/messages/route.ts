import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { messages, users } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq, or, and, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const otherId = searchParams.get("userId");

    if (otherId) {
      const otherUserId = parseInt(otherId);
      const msgs = await db
        .select()
        .from(messages)
        .where(
          or(
            and(eq(messages.senderId, session.userId), eq(messages.receiverId, otherUserId)),
            and(eq(messages.senderId, otherUserId), eq(messages.receiverId, session.userId))
          )
        )
        .orderBy(desc(messages.createdAt))
        .limit(50);

      return NextResponse.json({ messages: msgs.reverse() });
    }

    // Get conversation list
    const sent = await db
      .select({ userId: messages.receiverId })
      .from(messages)
      .where(eq(messages.senderId, session.userId));

    const received = await db
      .select({ userId: messages.senderId })
      .from(messages)
      .where(eq(messages.receiverId, session.userId));

    const userIds = [...new Set([...sent.map((s) => s.userId), ...received.map((r) => r.userId)])];

    const conversationUsers = userIds.length > 0
      ? await db.select({
          id: users.id,
          name: users.name,
          username: users.username,
          avatar: users.avatar,
        }).from(users).where(or(...userIds.map((id) => eq(users.id, id))))
      : [];

    return NextResponse.json({ conversations: conversationUsers });
  } catch (error) {
    console.error("Messages GET error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const body = await req.json();
    const { receiverId, content } = body;

    if (!receiverId || !content) {
      return NextResponse.json({ error: "Dados incompletos" }, { status: 400 });
    }

    const [msg] = await db.insert(messages).values({
      senderId: session.userId,
      receiverId,
      content,
    }).returning();

    return NextResponse.json({ message: msg }, { status: 201 });
  } catch (error) {
    console.error("Messages POST error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

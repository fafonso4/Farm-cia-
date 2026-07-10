import { NextRequest, NextResponse } from "next/server";
import { getSession, signToken } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { isAdminOrManager } from "@/lib/permissions";
import { logAdminAction } from "@/lib/audit";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    const allowed = await isAdminOrManager(session);
    if (!allowed) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const body = await req.json();
    const { targetId } = body;
    const tid = parseInt(targetId);
    const [target] = await db.select().from(users).where(eq(users.id, tid)).limit(1);
    if (!target) return NextResponse.json({ error: "Utilizador não encontrado" }, { status: 404 });

    // Create token for the target user and set cookie
    const token = signToken({ userId: target.id, email: target.email, role: target.role, username: target.username });
    const res = NextResponse.json({ success: true });
    res.cookies.set("nhovax_token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 60 * 60 * 24 * 7, path: "/" });
    await logAdminAction(session.userId, target.id, "impersonate", `Impersonated user ${target.id}`);
    return res;
  } catch (err) {
    console.error("Impersonate error:", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getSession, hashPassword } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { logAdminAction } from "@/lib/audit";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    const allowed = await isAdminOrManager(session);
    if (!allowed) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const body = await req.json();
    const { targetId, newPassword } = body;
    if (!newPassword) return NextResponse.json({ error: "newPassword required" }, { status: 400 });
    const tid = parseInt(targetId);
    const [target] = await db.select().from(users).where(eq(users.id, tid)).limit(1);
    if (!target) return NextResponse.json({ error: "Utilizador não encontrado" }, { status: 404 });

    if (target.role === "admin" && session.role !== "admin") return NextResponse.json({ error: "Sem permissão para alterar admin" }, { status: 403 });

    const hashed = await hashPassword(newPassword);
    await db.update(users).set({ password: hashed }).where(eq(users.id, tid));
    await logAdminAction(session.userId, tid, "resetPassword", "Password reset by admin/manager");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Reset password error:", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

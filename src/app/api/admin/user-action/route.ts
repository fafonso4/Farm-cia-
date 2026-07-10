import { NextRequest, NextResponse } from "next/server";
import { getSession, hashPassword, signToken } from "@/lib/auth";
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
    const { action, targetId, role, newPassword } = body;
    const targetUserId = parseInt(targetId);

    const [target] = await db.select().from(users).where(eq(users.id, targetUserId)).limit(1);
    if (!target) return NextResponse.json({ error: "Utilizador não encontrado" }, { status: 404 });

    // Prevent actions against admins (unless performed by another admin)
    if (target.role === "admin" && session.role !== "admin") {
      return NextResponse.json({ error: "Sem permissão para agir sobre um administrador" }, { status: 403 });
    }

    switch (action) {
      case "ban":
        await db.update(users).set({ status: "banned" }).where(eq(users.id, targetUserId));
        await logAdminAction(session.userId, targetUserId, "ban", `Banned user ${targetUserId}`);
        return NextResponse.json({ success: true });
      case "activate":
        await db.update(users).set({ status: "active" }).where(eq(users.id, targetUserId));
        await logAdminAction(session.userId, targetUserId, "activate", `Activated user ${targetUserId}`);
        return NextResponse.json({ success: true });
      case "changeRole":
        if (!role) return NextResponse.json({ error: "Role required" }, { status: 400 });
        if (target.role === "admin" && role !== "admin") return NextResponse.json({ error: "Não é permitido alterar o papel de um administrador" }, { status: 403 });
        if (role === "admin" && session.role !== "admin") return NextResponse.json({ error: "Somente administradores podem atribuir papel admin" }, { status: 403 });
        await db.update(users).set({ role }).where(eq(users.id, targetUserId));
        await logAdminAction(session.userId, targetUserId, "changeRole", `Changed role to ${role}`);
        return NextResponse.json({ success: true });
      case "resetPassword":
        if (!newPassword) return NextResponse.json({ error: "newPassword required" }, { status: 400 });
        const hashed = await hashPassword(newPassword);
        await db.update(users).set({ password: hashed }).where(eq(users.id, targetUserId));
        await logAdminAction(session.userId, targetUserId, "resetPassword", `Reset password`);
        return NextResponse.json({ success: true });
      default:
        return NextResponse.json({ error: "Ação desconhecida" }, { status: 400 });
    }
  } catch (error) {
    console.error("User action error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

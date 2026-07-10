import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { db } from "@/db";
import { adminAuditLogs, users } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    const allowed = await isAdminOrManager(session);
    if (!allowed) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const rows = await db.select({ id: adminAuditLogs.id, adminId: adminAuditLogs.adminId, targetUserId: adminAuditLogs.targetUserId, action: adminAuditLogs.action, details: adminAuditLogs.details, createdAt: adminAuditLogs.createdAt }).from(adminAuditLogs).orderBy(desc(adminAuditLogs.createdAt)).limit(200);

    return NextResponse.json({ logs: rows });
  } catch (err) {
    console.error("Logs GET error:", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

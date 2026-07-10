import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { livestreams } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { logAdminAction } from "@/lib/audit";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    const allowed = await isAdminOrManager(session);
    if (!allowed) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const body = await req.json();
    const { action, liveId } = body;
    const id = parseInt(liveId);
    const [live] = await db.select().from(livestreams).where(eq(livestreams.id, id)).limit(1);
    if (!live) return NextResponse.json({ error: "Live não encontrada" }, { status: 404 });

    if (action === "suspend") {
      await db.update(livestreams).set({ status: "offline" }).where(eq(livestreams.id, id));
      await logAdminAction(session.userId, null, "suspend_live", `Suspended live ${id}`);
      return NextResponse.json({ success: true });
    }

    if (action === "terminate") {
      await db.update(livestreams).set({ status: "offline", endedAt: new Date() }).where(eq(livestreams.id, id));
      await logAdminAction(session.userId, null, "terminate_live", `Terminated live ${id}`);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Ação inválida" }, { status: 400 });
  } catch (err) {
    console.error("Lives admin error:", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

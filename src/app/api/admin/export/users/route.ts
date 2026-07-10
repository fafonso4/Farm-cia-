import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { db } from "@/db";
import { users } from "@/db/schema";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    const allowed = await isAdminOrManager(session);
    if (!allowed) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const rows = await db.select({ id: users.id, name: users.name, email: users.email, username: users.username, role: users.role, status: users.status, createdAt: users.createdAt }).from(users);

    const headers = ["id","name","email","username","role","status","createdAt"];
    const csv = [headers.join(",")];
    for (const r of rows) {
      csv.push([r.id, r.name, r.email, r.username, r.role, r.status, r.createdAt?.toISOString()].join(","));
    }

    return new NextResponse(csv.join("\n"), { status: 200, headers: { "Content-Type": "text/csv", "Content-Disposition": "attachment; filename=users.csv" } });
  } catch (err) {
    console.error("Export users error:", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isAdminOrManager, getUserFromSession } from "@/lib/permissions";
import { eq } from "drizzle-orm";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const { id } = await params;
    const userId = parseInt(id);
    const body = await req.json();

    // Admins or managers can update anything, users can only update themselves
    const isAllowed = await isAdminOrManager(session);
    if (!isAllowed && session.userId !== userId) {
      return NextResponse.json({ error: "Sem permissão" }, { status: 403 });
    }

    const allowedFields: Record<string, unknown> = {};
    const allowedKeys = ["name", "bio", "location", "birthDate", "avatar"];
    
    if (session.role === "admin") {
      allowedKeys.push("role", "status", "isVerified", "isCreator");
    }

    for (const key of allowedKeys) {
      if (body[key] !== undefined) {
        allowedFields[key] = body[key];
      }
    }

    allowedFields["updatedAt"] = new Date();

    // Prevent demoting an existing admin via PATCH
    if (body.role !== undefined) {
      const [target] = await db.select({ id: users.id, role: users.role }).from(users).where(eq(users.id, userId)).limit(1);
      if (target && target.role === "admin" && body.role !== "admin") {
        return NextResponse.json({ error: "Não é permitido alterar o papel de um administrador" }, { status: 403 });
      }
    }

    const [updated] = await db.update(users).set(allowedFields).where(eq(users.id, userId)).returning();
    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("User PATCH error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    const session2 = await getSession();
    if (!session2) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

    const allowed2 = await isAdminOrManager(session2);
    if (!allowed2) return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

    const { id } = await params;
    const userId = parseInt(id);

    // Prevent deletion of users who are admins
    const [target] = await db.select({ id: users.id, role: users.role }).from(users).where(eq(users.id, userId)).limit(1);
    if (target && target.role === "admin") {
      return NextResponse.json({ error: "Não é possível eliminar um utilizador com privilégio de administrador" }, { status: 403 });
    }

    await db.delete(users).where(eq(users.id, userId));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("User DELETE error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

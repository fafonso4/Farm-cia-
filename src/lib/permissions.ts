import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession, JWTPayload } from "./auth";

export async function getUserFromSession(session?: JWTPayload | null) {
  const s = session ?? (await getSession());
  if (!s) return null;
  const [user] = await db.select().from(users).where(eq(users.id, s.userId)).limit(1);
  return user ?? null;
}

export async function isAdminOrManager(session?: JWTPayload | null) {
  const user = await getUserFromSession(session);
  if (!user) return false;
  return user.role === "admin" || Boolean(user.canManageSEO);
}

export async function requireAdminOrManager() {
  const session = await getSession();
  const ok = await isAdminOrManager(session);
  return { session, ok };
}

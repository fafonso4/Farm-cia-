import { db } from "@/db";
import { userFeatureAccess, paidFeatures } from "@/db/schema";
import { eq, and, lt } from "drizzle-orm";
import { getSession, JWTPayload } from "./auth";

export async function getActiveFeatureAccess(userId: number, featureId: number) {
  const [access] = await db
    .select()
    .from(userFeatureAccess)
    .where(and(eq(userFeatureAccess.userId, userId), eq(userFeatureAccess.featureId, featureId)))
    .limit(1);

  if (!access) return null;

  const now = new Date();
  if (access.expiresAt && new Date(access.expiresAt) < now) {
    await db.update(userFeatureAccess).set({ active: false }).where(eq(userFeatureAccess.id, access.id));
    return null;
  }

  return access.active ? access : null;
}

export async function userHasFeatureByKey(userId: number, featureKey: string) {
  const feature = await db.select().from(paidFeatures).where(eq(paidFeatures.key, featureKey)).limit(1).then((r) => r[0]);
  if (!feature) return false;
  const access = await getActiveFeatureAccess(userId, feature.id);
  return Boolean(access);
}

export async function requireFeature(featureKey: string) {
  const session: JWTPayload | null = await getSession();
  if (!session) return { ok: false, reason: "no_session" };
  const ok = await userHasFeatureByKey(session.userId, featureKey);
  return { ok, session };
}

export async function grantFeatureToUser(userId: number, featureId: number, expiresAt?: Date | null) {
  const [existing] = await db
    .select()
    .from(userFeatureAccess)
    .where(and(eq(userFeatureAccess.userId, userId), eq(userFeatureAccess.featureId, featureId)))
    .limit(1);

  if (existing) {
    await db
      .update(userFeatureAccess)
      .set({ active: true, startedAt: new Date(), expiresAt })
      .where(eq(userFeatureAccess.id, existing.id));
    return;
  }

  await db.insert(userFeatureAccess).values({ userId, featureId, active: true, startedAt: new Date(), expiresAt });
}

export async function revokeExpiredFeatureAccess() {
  await db
    .update(userFeatureAccess)
    .set({ active: false })
    .where(and(eq(userFeatureAccess.active, true), lt(userFeatureAccess.expiresAt, new Date())));
}

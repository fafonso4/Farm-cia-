import { db } from "@/db";
import { adminAuditLogs } from "@/db/schema";

export async function logAdminAction(adminId: number, targetUserId: number | null, action: string, details?: string) {
  try {
    await db.insert(adminAuditLogs).values({ adminId, targetUserId, action, details });
  } catch (err) {
    console.error("Failed to log admin action:", err);
  }
}

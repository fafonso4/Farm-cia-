import { db } from "@/db";
import { users, posts, livestreams } from "@/db/schema";
import { count, eq } from "drizzle-orm";
import AdminDashboardClient from "./AdminDashboardClient";

export default async function AdminDashboard() {
  const [totalUsers] = await db.select({ count: count() }).from(users);
  const [totalPosts] = await db.select({ count: count() }).from(posts);
  const [totalLives] = await db.select({ count: count() }).from(livestreams);
  const [activeLives] = await db.select({ count: count() }).from(livestreams).where(eq(livestreams.status, "live"));
  const [creators] = await db.select({ count: count() }).from(users).where(eq(users.isCreator, true));
  const [admins] = await db.select({ count: count() }).from(users).where(eq(users.role, "admin"));

  const recentUsers = await db.select({
    id: users.id,
    name: users.name,
    username: users.username,
    email: users.email,
    role: users.role,
    isCreator: users.isCreator,
    isVerified: users.isVerified,
    createdAt: users.createdAt,
    avatar: users.avatar,
    status: users.status,
  }).from(users).orderBy(users.createdAt).limit(5);

  return (
    <AdminDashboardClient
      stats={{
        totalUsers: Number(totalUsers.count),
        totalPosts: Number(totalPosts.count),
        totalLives: Number(totalLives.count),
        activeLives: Number(activeLives.count),
        totalCreators: Number(creators.count),
        totalAdmins: Number(admins.count),
      }}
      recentUsers={recentUsers}
    />
  );
}

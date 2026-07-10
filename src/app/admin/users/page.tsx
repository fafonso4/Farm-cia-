import { db } from "@/db";
import { users } from "@/db/schema";
import { desc } from "drizzle-orm";
import UsersClient from "./UsersClient";

export default async function AdminUsersPage() {
  const allUsers = await db.select({
    id: users.id,
    name: users.name,
    username: users.username,
    email: users.email,
    role: users.role,
    status: users.status,
    isCreator: users.isCreator,
    isVerified: users.isVerified,
    followersCount: users.followersCount,
    createdAt: users.createdAt,
    avatar: users.avatar,
  }).from(users).orderBy(desc(users.createdAt));

  return <UsersClient users={allUsers} />;
}

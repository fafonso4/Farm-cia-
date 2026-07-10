import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { users, posts } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { redirect } from "next/navigation";
import ProfileClient from "./ProfileClient";

export default async function ProfilePage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const [user] = await db.select().from(users).where(eq(users.id, session.userId)).limit(1);
  const userPosts = await db.select({
    id: posts.id,
    content: posts.content,
    likesCount: posts.likesCount,
    commentsCount: posts.commentsCount,
    createdAt: posts.createdAt,
    type: posts.type,
  }).from(posts).where(eq(posts.userId, session.userId))
    .orderBy(desc(posts.createdAt)).limit(10);

  return <ProfileClient user={user} posts={userPosts} />;
}

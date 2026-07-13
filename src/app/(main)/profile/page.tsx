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

  const [user] = await db.select({
    id: users.id,
    name: users.name,
    username: users.username,
    email: users.email,
    avatar: users.avatar,
    bio: users.bio,
    location: users.location,
    website: users.website,
    role: users.role,
    isCreator: users.isCreator,
    isVerified: users.isVerified,
    followersCount: users.followersCount,
    followingCount: users.followingCount,
    totalEarnings: users.totalEarnings,
    birthDate: users.birthDate,
    creatorLevel: users.creatorLevel,
    coverUrl: users.coverUrl,
  }).from(users).where(eq(users.id, session.userId)).limit(1);
  const userPosts = await db.select({
    id: posts.id,
    content: posts.content,
    mediaUrl: posts.mediaUrl,
    likesCount: posts.likesCount,
    commentsCount: posts.commentsCount,
    createdAt: posts.createdAt,
    type: posts.type,
  }).from(posts).where(eq(posts.userId, session.userId))
    .orderBy(desc(posts.createdAt)).limit(10);

  return <ProfileClient user={user} posts={userPosts} />;
}

import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { users, posts, livestreams, stories } from "@/db/schema";
import { eq, desc, ne } from "drizzle-orm";
import HomeClient from "./HomeClient";

export default async function HomePage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const feedPosts = await db.select({
    id: posts.id,
    content: posts.content,
    mediaUrl: posts.mediaUrl,
    type: posts.type,
    likesCount: posts.likesCount,
    commentsCount: posts.commentsCount,
    sharesCount: posts.sharesCount,
    createdAt: posts.createdAt,
    user: {
      id: users.id,
      name: users.name,
      username: users.username,
      avatar: users.avatar,
      isVerified: users.isVerified,
    },
  }).from(posts).innerJoin(users, eq(posts.userId, users.id))
    .where(eq(posts.isPublic, true))
    .orderBy(desc(posts.createdAt))
    .limit(10);

  const liveNow = await db.select({
    id: livestreams.id,
    title: livestreams.title,
    viewersCount: livestreams.viewersCount,
    category: livestreams.category,
    user: {
      id: users.id,
      name: users.name,
      username: users.username,
      avatar: users.avatar,
    },
  }).from(livestreams).innerJoin(users, eq(livestreams.userId, users.id))
    .where(eq(livestreams.status, "live"))
    .orderBy(desc(livestreams.viewersCount))
    .limit(4);

  const onlineFriends = await db.select({
    id: users.id,
    name: users.name,
    username: users.username,
    avatar: users.avatar,
  }).from(users).where(ne(users.id, session.userId))
    .limit(6);

  const storiesData = await db.select({
    id: stories.id,
    mediaUrl: stories.mediaUrl,
    isLive: stories.isLive,
    viewsCount: stories.viewsCount,
    user: {
      id: users.id,
      name: users.name,
      username: users.username,
      avatar: users.avatar,
    },
  }).from(stories).innerJoin(users, eq(stories.userId, users.id)).limit(6);

  const [currentUser] = await db.select().from(users).where(eq(users.id, session.userId)).limit(1);

  return (
    <HomeClient
      posts={feedPosts}
      liveNow={liveNow}
      onlineFriends={onlineFriends}
      stories={storiesData}
      currentUser={currentUser}
    />
  );
}

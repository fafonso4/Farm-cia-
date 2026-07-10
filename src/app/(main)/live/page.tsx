import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { users, livestreams, stories } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import LiveClient from "./LiveClient";

export default async function LivePage() {
  const session = await getSession();

  const liveStreams = await db.select({
    id: livestreams.id,
    title: livestreams.title,
    status: livestreams.status,
    viewersCount: livestreams.viewersCount,
    likesCount: livestreams.likesCount,
    category: livestreams.category,
    language: livestreams.language,
    startedAt: livestreams.startedAt,
    user: {
      id: users.id,
      name: users.name,
      username: users.username,
      avatar: users.avatar,
      isVerified: users.isVerified,
    },
  }).from(livestreams).innerJoin(users, eq(livestreams.userId, users.id))
    .orderBy(desc(livestreams.viewersCount)).limit(10);

  const storiesData = await db.select({
    id: stories.id,
    isLive: stories.isLive,
    user: {
      id: users.id,
      name: users.name,
      username: users.username,
      avatar: users.avatar,
    },
  }).from(stories).innerJoin(users, eq(stories.userId, users.id)).limit(6);

  const currentUser = session ? (await db.select().from(users).where(eq(users.id, session.userId)).limit(1))[0] : null;

  return <LiveClient liveStreams={liveStreams} stories={storiesData} currentUser={currentUser} />;
}

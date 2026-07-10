import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  const [user] = await db.select({
    id: users.id,
    name: users.name,
    username: users.username,
    email: users.email,
    avatar: users.avatar,
    role: users.role,
    isCreator: users.isCreator,
    isVerified: users.isVerified,
  }).from(users).where(eq(users.id, session.userId)).limit(1);

  if (!user) redirect("/login");

  return (
    <div className="min-h-screen" style={{ background: "#0f0f13" }}>
      <Sidebar user={user} />
      <TopBar user={user} />
      <main className="lg:ml-72 pt-16 min-h-screen pb-20 lg:pb-0">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}

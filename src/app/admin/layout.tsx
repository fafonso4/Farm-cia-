import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getUserFromSession } from "@/lib/permissions";
import AdminSidebar from "./AdminSidebar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  const user = await getUserFromSession(session);
  if (!user) redirect("/login");

  // Allow access to admins or users flagged as managers (canManageSEO)
  if (user.role !== "admin" && !user.canManageSEO) redirect("/home");

  return (
    <div className="min-h-screen flex" style={{ background: "#0f0f13" }}>
      <AdminSidebar username={session.username} />
      <main className="flex-1 lg:ml-64 min-h-screen">
        {children}
      </main>
    </div>
  );
}

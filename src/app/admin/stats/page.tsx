import { db } from "@/db";
import { users, posts, livestreams, transactions } from "@/db/schema";
import { count, eq } from "drizzle-orm";

export default async function AdminStatsPage() {
  const [totalUsers] = await db.select({ count: count() }).from(users);
  const [totalPosts] = await db.select({ count: count() }).from(posts);
  const [totalLives] = await db.select({ count: count() }).from(livestreams);
  const [creators] = await db.select({ count: count() }).from(users).where(eq(users.isCreator, true));
  const [verified] = await db.select({ count: count() }).from(users).where(eq(users.isVerified, true));

  const stats = {
    users: Number(totalUsers.count),
    posts: Number(totalPosts.count),
    lives: Number(totalLives.count),
    creators: Number(creators.count),
    verified: Number(verified.count),
  };

  const MOCK_REVENUE = [
    { month: "Jan", revenue: 12500 },
    { month: "Fev", revenue: 18200 },
    { month: "Mar", revenue: 15800 },
    { month: "Abr", revenue: 22100 },
    { month: "Mai", revenue: 28400 },
    { month: "Jun", revenue: 31200 },
  ];

  const maxRevenue = Math.max(...MOCK_REVENUE.map(r => r.revenue));

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-white text-2xl font-bold mb-1">Estatísticas</h1>
        <p className="text-gray-400 text-sm">Visão geral da plataforma NhovaX</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {[
          { label: "Utilizadores", value: stats.users, icon: "👥", color: "#2563eb" },
          { label: "Posts", value: stats.posts, icon: "📝", color: "#22c55e" },
          { label: "Lives", value: stats.lives, icon: "📡", color: "#ef4444" },
          { label: "Criadores", value: stats.creators, icon: "⭐", color: "#7c3aed" },
          { label: "Verificados", value: stats.verified, icon: "✓", color: "#f59e0b" },
        ].map((s) => (
          <div key={s.label} className="card p-4 text-center">
            <div className="text-3xl mb-2">{s.icon}</div>
            <p className="text-2xl font-bold text-white">{s.value.toLocaleString()}</p>
            <p className="text-gray-400 text-sm">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Revenue chart */}
      <div className="card p-6 mb-6">
        <h3 className="text-white font-semibold mb-6">Receitas Mensais (MZN)</h3>
        <div className="flex items-end gap-4 h-48">
          {MOCK_REVENUE.map((r) => (
            <div key={r.month} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-gray-400 text-xs">{(r.revenue / 1000).toFixed(0)}K</span>
              <div className="w-full rounded-t-lg transition-all"
                style={{
                  height: `${(r.revenue / maxRevenue) * 180}px`,
                  background: "linear-gradient(180deg, #7c3aed, #2563eb)",
                }} />
              <span className="text-gray-500 text-xs">{r.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Platform health */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Taxa de retenção", value: "78%", color: "#22c55e", desc: "Utilizadores que voltam" },
          { label: "Engajamento médio", value: "4.2/5", color: "#2563eb", desc: "Avaliação média da plataforma" },
          { label: "Uptime do servidor", value: "99.9%", color: "#7c3aed", desc: "Disponibilidade do serviço" },
        ].map((m) => (
          <div key={m.label} className="card p-5 text-center">
            <p className="text-4xl font-bold mb-2" style={{ color: m.color }}>{m.value}</p>
            <p className="text-white font-semibold text-sm mb-1">{m.label}</p>
            <p className="text-gray-500 text-xs">{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

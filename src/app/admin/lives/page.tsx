import { db } from "@/db";
import Image from 'next/image';
import { livestreams, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export default async function AdminLivesPage() {
  const lives = await db.select({
    id: livestreams.id,
    title: livestreams.title,
    status: livestreams.status,
    viewersCount: livestreams.viewersCount,
    category: livestreams.category,
    startedAt: livestreams.startedAt,
    user: {
      id: users.id,
      name: users.name,
      username: users.username,
      avatar: users.avatar,
    },
  }).from(livestreams)
    .innerJoin(users, eq(livestreams.userId, users.id))
    .orderBy(desc(livestreams.viewersCount));

  const formatNum = (n: number | null) => {
    if (!n) return "0";
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toString();
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-white text-2xl font-bold mb-1">Lives</h1>
        <p className="text-gray-400 text-sm">{lives.length} transmissões registadas · {lives.filter(l => l.status === "live").length} ao vivo</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {lives.map((live) => (
          <div key={live.id} className="card p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Image src={live.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(live.user.name)}&background=7c3aed&color=fff`}
                  alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover" unoptimized />
                <div>
                  <p className="text-white font-semibold text-sm">{live.user.name}</p>
                  <p className="text-gray-500 text-xs">@{live.user.username}</p>
                </div>
              </div>
              {live.status === "live" ? (
                <span className="text-xs px-2 py-0.5 rounded font-bold text-white" style={{ background: "#ef4444" }}>LIVE</span>
              ) : (
                <span className="text-xs px-2 py-0.5 rounded font-medium text-gray-400" style={{ background: "#2a2a33" }}>Offline</span>
              )}
            </div>
            <h3 className="text-white font-medium text-sm mb-2 line-clamp-2">{live.title}</h3>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{live.category || "Sem categoria"}</span>
              <span className="flex items-center gap-1">
                <span>👁</span>
                <span>{formatNum(live.viewersCount)}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

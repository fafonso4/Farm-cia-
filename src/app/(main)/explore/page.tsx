import { db } from "@/db";
import Image from 'next/image';
import { users, livestreams, groups } from "@/db/schema";
import { eq, desc, ne } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export default async function ExplorePage() {
  const session = await getSession();

  const creators = await db.select({
    id: users.id,
    name: users.name,
    username: users.username,
    avatar: users.avatar,
    bio: users.bio,
    followersCount: users.followersCount,
    isVerified: users.isVerified,
    creatorLevel: users.creatorLevel,
  }).from(users)
    .where(eq(users.isCreator, true))
    .orderBy(desc(users.followersCount))
    .limit(12);

  const liveStreams = await db.select({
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
  }).from(livestreams)
    .innerJoin(users, eq(livestreams.userId, users.id))
    .where(eq(livestreams.status, "live"))
    .limit(6);

  const allGroups = await db.select().from(groups).limit(8);

  const formatNum = (n: number | null) => {
    if (!n) return "0";
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toString();
  };

  const levelColors: Record<string, string> = {
    bronze: "#cd7f32",
    silver: "#c0c0c0",
    gold: "#ffd700",
    diamond: "#b9f2ff",
  };

  const categories = ["Todos", "Gaming", "Música", "Talk Show", "Educação", "Arte", "Tecnologia", "Lifestyle"];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-white text-2xl font-bold mb-6">Explorar</h1>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {categories.map((cat) => (
          <button key={cat}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              cat === "Todos" ? "text-white" : "text-gray-400 hover:text-white"
            }`}
            style={cat === "Todos" ? { background: "linear-gradient(135deg, #2563eb, #7c3aed)" } : { background: "#1e1e26" }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Lives ao vivo */}
      {liveStreams.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold text-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#ef4444" }} />
              Lives Agora
            </h2>
            <a href="/live" className="text-sm hover:underline" style={{ color: "#2563eb" }}>Ver todas</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveStreams.map((live) => (
              <div key={live.id} className="card overflow-hidden hover:border-gray-600 transition-all cursor-pointer">
                <div className="h-32 relative flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0a0a1e 100%)" }}>
                    <Image src={live.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(live.user.name)}&background=7c3aed&color=fff`}
                      alt="" width={64} height={64} className="w-16 h-16 rounded-full border-4 border-red-500 object-cover" unoptimized />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded font-bold text-white" style={{ background: "#ef4444" }}>LIVE</span>
                    <span className="text-white text-xs flex items-center gap-1">👁 {formatNum(live.viewersCount)}</span>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-white font-medium text-sm truncate">{live.title}</p>
                  <p className="text-gray-500 text-xs">{live.user.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top Criadores */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold text-lg">Top Criadores</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {creators.map((creator) => (
            <div key={creator.id} className="card p-4 flex flex-col items-center text-center hover:border-gray-600 transition-all cursor-pointer">
              <div className="relative mb-3">
                <Image src={creator.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(creator.name)}&background=7c3aed&color=fff`}
                  alt="" width={64} height={64} className="w-16 h-16 rounded-full object-cover" unoptimized />
                {creator.isVerified && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                    style={{ background: "#2563eb" }}>✓</div>
                )}
              </div>
              <p className="text-white font-semibold text-sm mb-0.5">{creator.name}</p>
              <p className="text-gray-500 text-xs mb-1">@{creator.username}</p>
              {creator.creatorLevel && (
                <span className="text-xs px-2 py-0.5 rounded-full mb-2 capitalize"
                  style={{ background: (levelColors[creator.creatorLevel] || "#2563eb") + "33", color: levelColors[creator.creatorLevel] || "#2563eb" }}>
                  {creator.creatorLevel}
                </span>
              )}
              <p className="text-gray-400 text-xs mb-3">{formatNum(creator.followersCount)} seguidores</p>
              <button className="w-full py-1.5 rounded-lg text-sm font-medium text-white transition-all"
                style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}>
                Seguir
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Grupos */}
      {allGroups.length > 0 && (
        <div className="mb-8">
          <h2 className="text-white font-semibold text-lg mb-4">Comunidades em Destaque</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {allGroups.map((group) => (
              <div key={group.id} className="card p-4 hover:border-gray-600 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
                  style={{ background: "#2a2a33" }}>
                  {group.name.includes("Design") ? "🎨" : group.name.includes("Tech") ? "💻" : group.name.includes("Music") ? "🎵" : "🚀"}
                </div>
                <p className="text-white font-semibold text-sm mb-1">{group.name}</p>
                <p className="text-gray-500 text-xs mb-3">{formatNum(group.membersCount)} membros</p>
                <button className="w-full py-1.5 rounded-lg text-sm font-medium text-white transition-all"
                  style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.4)" }}>
                  Entrar
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import { db } from "@/db";
import Image from 'next/image';
import { posts, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export default async function AdminContentPage() {
  const allPosts = await db.select({
    id: posts.id,
    content: posts.content,
    type: posts.type,
    likesCount: posts.likesCount,
    commentsCount: posts.commentsCount,
    isPublic: posts.isPublic,
    createdAt: posts.createdAt,
    user: {
      id: users.id,
      name: users.name,
      username: users.username,
      avatar: users.avatar,
    },
  }).from(posts)
    .innerJoin(users, eq(posts.userId, users.id))
    .orderBy(desc(posts.createdAt))
    .limit(20);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-white text-2xl font-bold mb-1">Conteúdo</h1>
        <p className="text-gray-400 text-sm">Gestão de posts e conteúdo publicado</p>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#0f0f13" }}>
                {["Autor", "Conteúdo", "Tipo", "Nhoxs", "Comentários", "Estado", "Data"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-gray-500 text-xs font-semibold uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allPosts.map((post, i) => (
                <tr key={post.id} className="border-t hover:bg-white/2 transition-all" style={{ borderColor: "#2a2a33" }}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Image src={post.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.user.name)}&background=2563eb&color=fff&size=64`}
                        alt="" width={32} height={32} className="w-8 h-8 rounded-full object-cover" unoptimized />
                      <div>
                        <p className="text-white text-xs font-medium">{post.user.name}</p>
                        <p className="text-gray-500 text-xs">@{post.user.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <p className="text-gray-300 text-xs truncate">{post.content || "(sem texto)"}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-0.5 rounded-full capitalize" style={{ background: "#2a2a33", color: "#a0a0b0" }}>
                      {post.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-sm">{post.likesCount || 0}</td>
                  <td className="px-4 py-3 text-gray-400 text-sm">{post.commentsCount || 0}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium ${post.isPublic ? "text-green-400" : "text-gray-500"}`}>
                      {post.isPublic ? "Público" : "Privado"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {post.createdAt ? new Date(post.createdAt).toLocaleDateString("pt") : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

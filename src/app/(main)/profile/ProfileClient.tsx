"use client";
import { useState } from "react";
import { Camera, Edit3, MapPin, Globe, Calendar, Grid, Film, Image as LucideImage, Users, MoreHorizontal } from "lucide-react";
import NextImage from 'next/image';
import Link from "next/link";
import MediaViewer, { MediaSource } from "@/components/MediaViewer";

interface UserType {
  coverUrl: string | null;
  id: number;
  name: string;
  username: string;
  email: string;
  avatar: string | null;
  bio: string | null;
  location: string | null;
  website: string | null;
  role: string;
  isCreator: boolean | null;
  isVerified: boolean | null;
  followersCount: number | null;
  followingCount: number | null;
  totalEarnings: string | null;
  birthDate: string | null;
  creatorLevel: string | null;
}

interface Post {
  id: number;
  content: string | null;
  mediaUrl: string | null;
  likesCount: number | null;
  commentsCount: number | null;
  createdAt: Date | null;
  type: string;
}

export default function ProfileClient({ user, posts }: { user: UserType; posts: Post[] }) {
  const [activeTab, setActiveTab] = useState("Posts");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerMedia, setViewerMedia] = useState<MediaSource | null>(null);

  const openViewer = (media: MediaSource) => {
    setViewerMedia(media);
    setViewerOpen(true);
  };
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name: user.name,
    bio: user.bio || "",
    location: user.location || "",
    birthDate: user.birthDate || "",
  });
  const [saving, setSaving] = useState(false);

  const tabs = ["Posts", "Sobre", "Live Vídeos", "Fotos", "Grupos", "Mais"];

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch(`/api/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditMode(false);
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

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

  return (
    <div className="max-w-4xl mx-auto">
      {/* Cover */}
      <div className="relative h-48 sm:h-64 rounded-b-2xl overflow-hidden">
        {user.coverUrl ? (
          <button type="button" className="absolute inset-0" onClick={() => openViewer({ url: user.coverUrl!, title: `${user.name} - Capa` })}>
            <div className="absolute inset-0 bg-black/20" />
            <NextImage src={user.coverUrl} alt="Cover" fill className="object-cover" unoptimized />
          </button>
        ) : (
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0a0a1e 100%)" }} />
        )}
        <div className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at top, rgba(124,58,237,0.4) 0%, transparent 70%)" }} />
        <button className="absolute top-4 right-4 p-2 rounded-xl text-white hover:bg-white/10"
          style={{ background: "rgba(0,0,0,0.5)" }}>
          <Camera size={18} />
        </button>
      </div>

      {/* Profile info */}
      <div className="px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-16 mb-4">
            <div className="relative">
              <div
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openViewer({ url: user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff`, title: `${user.name} - Avatar` }); } }}
                onClick={() => openViewer({ url: user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff`, title: `${user.name} - Avatar` })}
                className="relative"
                aria-label={`Ver avatar de ${user.name}`}
              >
                <NextImage
                  src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff`}
                  alt={user.name}
                  width={128}
                  height={128}
                  className="w-32 h-32 rounded-2xl border-4 object-cover"
                  style={{ borderColor: "#1a1a20", height: 'auto' }}
                  unoptimized
                />
                <div className="absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-white"
                  style={{ background: "#2563eb" }}>
                  <Camera size={14} />
                </div>
              </div>
            </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-white text-2xl font-bold">{user.name}</h1>
              {user.isVerified && (
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "#2563eb" }}>✓</span>
              )}
              {user.creatorLevel && (
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold capitalize"
                  style={{ background: levelColors[user.creatorLevel] + "33", color: levelColors[user.creatorLevel] }}>
                  {user.creatorLevel}
                </span>
              )}
            </div>
            <p className="text-gray-400 text-sm">@{user.username}</p>
            <div className="flex gap-4 mt-2 text-sm">
              <span className="text-white font-semibold">{formatNum(user.followersCount)} <span className="text-gray-400 font-normal">seguidores</span></span>
              <span className="text-white font-semibold">{formatNum(user.followingCount)} <span className="text-gray-400 font-normal">a seguir</span></span>
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={() => setEditMode(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium transition-all"
              style={{ background: "#2a2a33" }}>
              <Edit3 size={16} />
              Editar perfil
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium transition-all"
              style={{ background: "#2a2a33" }}>
              Mensagem
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b mb-4 overflow-x-auto" style={{ borderColor: "#2a2a33" }}>
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                activeTab === tab
                  ? "text-white border-blue-500"
                  : "text-gray-400 border-transparent hover:text-white"
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex gap-4">
          {/* Left */}
          <div className="w-64 flex-shrink-0 hidden md:block">
            <div className="card p-4 mb-4">
              <h3 className="text-white font-semibold mb-3">Sobre</h3>
              {user.bio && <p className="text-gray-400 text-sm mb-3">{user.bio}</p>}
              {user.location && (
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                  <MapPin size={14} />
                  <span>{user.location}</span>
                </div>
              )}
              {user.website && (
                <div className="flex items-center gap-2 text-blue-400 text-sm mb-2">
                  <Globe size={14} />
                  <a href={user.website} target="_blank" rel="noopener noreferrer" className="hover:underline">{user.website}</a>
                </div>
              )}
              {user.email && (
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <span>✉️</span>
                  <span>{user.email}</span>
                </div>
              )}
            </div>

            {/* Photographer/role */}
            <div className="card p-4">
              <h3 className="text-white font-semibold mb-3">Detalhes</h3>
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <span>📸</span>
                <span className="capitalize">{user.role === "demo" ? "Fotógrafo" : user.role}</span>
              </div>
              {user.isCreator && (
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                  <span>🎬</span>
                  <span>Criador de Conteúdo</span>
                </div>
              )}
              {user.totalEarnings && parseFloat(user.totalEarnings) > 0 && (
                <div className="flex items-center gap-2 text-green-400 text-sm">
                  <span>💰</span>
                  <span>{parseFloat(user.totalEarnings).toLocaleString("pt", { style: "currency", currency: "MZN" })} ganhos</span>
                </div>
              )}
            </div>
          </div>

          {/* Right - Posts */}
          <div className="flex-1">
            {/* Create post */}
            <div className="card p-4 mb-4">
              <div className="flex gap-3 items-center mb-3">
                  <NextImage src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff`}
                    alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
                <div className="flex-1 px-4 py-2.5 rounded-xl text-gray-500 text-sm cursor-pointer"
                  style={{ background: "#0f0f13", border: "1px solid #2a2a33" }}>
                  O que pensas?
                </div>
              </div>
              <div className="flex gap-2 border-t pt-3" style={{ borderColor: "#2a2a33" }}>
                {[
                  { icon: "📷", label: "Foto/Vídeo", color: "#22c55e" },
                  { icon: "📡", label: "Live", color: "#ef4444" },
                  { icon: "😊", label: "Atividade", color: "#f59e0b" },
                ].map((btn) => (
                  <button key={btn.label} className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-xl text-sm text-gray-400 hover:bg-white/5 transition-all">
                    <span>{btn.icon}</span>
                    <span>{btn.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Posts */}
            {posts.map((post) => (
              <div key={post.id} className="card p-4 mb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                        <button type="button" onClick={() => post.mediaUrl && openViewer({ url: post.mediaUrl, title: `${user.name} - Post` })}>
                          <NextImage src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff`}
                            alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
                        </button>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="text-white font-semibold text-sm">{user.name}</span>
                        {user.isVerified && <span className="text-blue-400 text-xs">✓</span>}
                      </div>
                      <span className="text-gray-500 text-xs">
                        {post.createdAt ? new Date(post.createdAt).toLocaleDateString("pt") : ""}
                      </span>
                    </div>
                  </div>
                  <button className="text-gray-500 hover:text-gray-300 p-1"><MoreHorizontal size={18} /></button>
                </div>
                {post.content && <p className="text-white text-sm">{post.content}</p>}
                {post.mediaUrl && (
                  <button type="button" onClick={() => post.mediaUrl && openViewer({ url: post.mediaUrl, title: `${user.name} - Post` })} className="mt-3 block w-full overflow-hidden rounded-3xl border border-white/10 bg-[#111117] text-left focus:outline-none">
                    {post.type === "video" || post.type === "reel" ? (
                      <video src={post.mediaUrl} className="w-full max-h-96 object-cover" muted loop playsInline />
                    ) : post.type === "audio" ? (
                      <div className="p-6 text-center text-gray-300">Reproduzir áudio</div>
                    ) : (
                      <img src={post.mediaUrl} alt={post.type || "media"} className="w-full max-h-96 object-cover" />
                    )}
                  </button>
                )}
                <div className="flex items-center gap-6 mt-3 pt-3 border-t" style={{ borderColor: "#2a2a33" }}>
                  {(() => {
                    const n = post.likesCount || 0;
                    const label = n === 1 ? 'Nhox' : 'Nhoxs';
                    return <span className="text-gray-400 text-sm">👍 {n} {label}</span>;
                  })()}
                  <span className="text-gray-400 text-sm">💬 {post.commentsCount || 0}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.8)" }}>
          <div className="w-full max-w-md rounded-2xl p-6" style={{ background: "#1e1e26", border: "1px solid #2a2a33" }}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <button onClick={() => setEditMode(false)} className="text-gray-400 hover:text-white">←</button>
                <h3 className="text-white font-bold">Informações da conta</h3>
              </div>
            </div>

            <div className="flex flex-col items-center mb-6">
                <NextImage src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff`}
                  alt="" width={80} height={80} className="w-20 h-20 rounded-full object-cover mb-2" style={{ height: 'auto' }} unoptimized />
              <button className="text-sm text-blue-400 hover:underline">Editar foto</button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-1 block">Nome completo</label>
                <input type="text" className="input-field" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1 block">E-mail</label>
                <input type="email" className="input-field" value={user.email} disabled
                  style={{ opacity: 0.6, cursor: "not-allowed" }} />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1 block">Nome de utilizador</label>
                <input type="text" className="input-field" value={"@" + user.username} disabled
                  style={{ opacity: 0.6, cursor: "not-allowed" }} />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1 block">Bio</label>
                <textarea className="input-field resize-none" rows={3} value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })} />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1 block">Data de nascimento</label>
                <input type="date" className="input-field" value={form.birthDate}
                  onChange={(e) => setForm({ ...form, birthDate: e.target.value })} />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1 block">Localização</label>
                <input type="text" className="input-field" placeholder="Cidade, País" value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
            </div>

            <button onClick={handleSave} disabled={saving}
              className="w-full mt-6 py-3 rounded-xl text-white font-bold transition-all disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
              {saving ? "A guardar..." : "Guardar alterações"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

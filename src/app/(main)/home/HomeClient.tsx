"use client";
import { useState } from "react";
import { ThumbsUp, MessageCircle, Share2, MoreHorizontal, Image as LucideImage, Video, Smile, Heart, Users } from "lucide-react";
import NextImage from 'next/image';
import Link from "next/link";
import MediaViewer, { MediaSource } from "@/components/MediaViewer";

interface Post {
  id: number;
  content: string | null;
  mediaUrl: string | null;
  type: string;
  likesCount: number | null;
  commentsCount: number | null;
  sharesCount: number | null;
  createdAt: Date | null;
  user: {
    id: number;
    name: string;
    username: string;
    avatar: string | null;
    isVerified: boolean | null;
  };
}

interface Story {
  id: number;
  mediaUrl: string | null;
  isLive: boolean | null;
  viewsCount: number | null;
  user: { id: number; name: string; username: string; avatar: string | null };
}

interface LiveStream {
  id: number;
  title: string;
  viewersCount: number | null;
  category: string | null;
  user: { id: number; name: string; username: string; avatar: string | null };
}

interface Friend {
  id: number;
  name: string;
  username: string;
  avatar: string | null;
}

interface CurrentUser {
  id: number;
  name: string;
  username: string;
  avatar: string | null;
}

export default function HomeClient({
  posts,
  liveNow,
  onlineFriends,
  stories,
  currentUser,
}: {
  posts: Post[];
  liveNow: LiveStream[];
  onlineFriends: Friend[];
  stories: Story[];
  currentUser: CurrentUser;
}) {
  const [newPost, setNewPost] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [localPosts, setLocalPosts] = useState(posts);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerMedia, setViewerMedia] = useState<MediaSource | null>(null);

  const openViewer = (media: MediaSource) => {
    setViewerMedia(media);
    setViewerOpen(true);
  };

  const handlePost = async () => {
    if (!newPost.trim() && !selectedFile) return;
    setSubmitting(true);
    try {
      let mediaUrl = null;
      let type = 'text';
      if (selectedFile) {
        // read file as base64 and upload
        const reader = await new Promise<string | ArrayBuffer | null>((res, rej) => {
          const r = new FileReader();
          r.onload = () => res(r.result);
          r.onerror = () => rej(new Error('read error'));
          r.readAsDataURL(selectedFile);
        });
        const filename = selectedFile.name;
        const uploadRes = await fetch('/api/upload', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename, data: reader })
        });
        if (uploadRes.ok) {
          const data = await uploadRes.json();
          mediaUrl = data.url;
          type = selectedFile.type.startsWith('video') ? 'video' : 'photo';
        }
      }

      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newPost || null, mediaUrl, type }),
      });
      if (res.ok) {
        setNewPost("");
        setSelectedFile(null);
        setPreviewUrl(null);
        window.location.reload();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (date: Date | null) => {
    if (!date) return "";
    const d = new Date(date);
    const now = new Date();
    const diff = Math.floor((now.getTime() - d.getTime()) / 1000 / 60);
    if (diff < 60) return `${diff}min`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h`;
    return `${Math.floor(diff / 1440)}d`;
  };

  const formatNum = (n: number | null) => {
    if (!n) return "0";
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toString();
  };

  const formatVaxLabel = (n: number | null) => {
    const count = n || 0;
    return count === 1 ? "Nhox" : "Nhoxs";
  };

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-6">
      <div className="flex gap-6">
        {/* Main feed */}
        <div className="flex-1 min-w-0 max-w-2xl">
          {/* Stories */}
          <div className="card p-4 mb-4">
            <div className="flex gap-3 overflow-x-auto pb-2">
              {/* Create story */}
              <div className="flex-shrink-0 flex flex-col items-center gap-2">
                <div className="w-16 h-24 rounded-xl overflow-hidden relative cursor-pointer"
                  style={{ background: "#2a2a33" }}>
                  <button type="button" className="w-full h-full" onClick={() => currentUser.avatar && openViewer({ url: currentUser.avatar!, title: currentUser.name })}>
                    <NextImage src={currentUser.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=2563eb&color=fff`}
                      alt="" width={64} height={96} className="w-full h-16 object-cover" style={{ height: 'auto' }} unoptimized />
                  </button>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: "#2563eb" }}>
                    <span className="text-white text-lg leading-none">+</span>
                  </div>
                </div>
                <span className="text-gray-400 text-xs text-center w-16 truncate">Criar Vax</span>
              </div>

              {/* User stories */}
              {stories.map((story) => {
                const storyPreviewUrl = story.mediaUrl || story.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(story.user.name)}&background=7c3aed&color=fff`;
                return (
                  <button key={story.id} type="button" onClick={() => openViewer({ url: storyPreviewUrl, title: story.user.name })}
                    className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer focus:outline-none">
                    <div className={`w-16 h-24 rounded-xl overflow-hidden relative ${story.isLive ? "ring-2 ring-red-500" : "ring-2 ring-blue-500"}`}>
                      <img src={storyPreviewUrl}
                        alt="story" className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2">
                        <NextImage src={story.user.avatar || ""} alt="" width={24} height={24} className="w-6 h-6 rounded-full border-2 border-blue-500 object-cover" style={{ height: 'auto' }} unoptimized />
                      </div>
                      {story.isLive && (
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-white text-xs font-bold"
                          style={{ background: "#ef4444", fontSize: "10px" }}>LIVE</div>
                      )}
                    </div>
                    <span className="text-gray-400 text-xs text-center w-16 truncate">{story.user.name.split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Create post */}
          <div className="card p-4 mb-4">
            <div className="flex gap-3">
              <NextImage src={currentUser.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=2563eb&color=fff`}
                alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover flex-shrink-0" style={{ height: 'auto' }} unoptimized />
              <div className="flex-1">
                <textarea
                  className="w-full rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none resize-none"
                  style={{ background: "#0f0f13", border: "1px solid #2a2a33", minHeight: "80px" }}
                  placeholder="O que tens em mente?"
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                />
                <div className="flex items-center justify-between mt-3">
                  <div className="flex gap-2">
                    <input id="post-file" type="file" accept="image/*,video/*" className="hidden" onChange={async (e) => {
                      const f = e.target.files?.[0] ?? null;
                      setSelectedFile(f);
                      if (!f) { setPreviewUrl(null); return; }
                      const reader = new FileReader();
                      reader.onload = () => {
                        const result = reader.result as string;
                        setPreviewUrl(result);
                      };
                      reader.readAsDataURL(f);
                    }} />
                    <label htmlFor="post-file" className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm text-gray-400 hover:bg-white/5 transition-all cursor-pointer">
                      <LucideImage size={16} style={{ color: "#22c55e" }} />
                      <span className="hidden sm:inline">Foto/Vídeo</span>
                    </label>
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm text-gray-400 hover:bg-white/5 transition-all">
                      <Video size={16} style={{ color: "#ef4444" }} />
                      <span className="hidden sm:inline">Live</span>
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm text-gray-400 hover:bg-white/5 transition-all">
                      <Smile size={16} style={{ color: "#f59e0b" }} />
                      <span className="hidden sm:inline">Atividade</span>
                    </button>
                  </div>
                  <button onClick={handlePost} disabled={(!newPost.trim() && !selectedFile) || submitting}
                    className="px-4 py-1.5 rounded-xl text-sm font-semibold text-white disabled:opacity-50 transition-all"
                    style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
                    {submitting ? "..." : "Publicar"}
                  </button>
                </div>
              </div>
              {previewUrl && (
                <div className="mt-3">
                  {selectedFile?.type.startsWith('video') ? (
                    <video src={previewUrl} className="w-full max-h-80 object-cover" controls />
                  ) : (
                    <img src={previewUrl} alt="preview" className="w-full max-h-80 object-cover" />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Posts feed */}
          <div className="space-y-4">
            {localPosts.map((post) => (
              <div key={post.id} className="card p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => openViewer({ url: post.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.user.name)}&background=2563eb&color=fff`, title: post.user.name })}>
                      <NextImage src={post.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.user.name)}&background=2563eb&color=fff`}
                        alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
                    </button>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="text-white font-semibold text-sm">{post.user.name}</span>
                        {post.user.isVerified && <span className="text-blue-400 text-xs">✓</span>}
                      </div>
                      <span className="text-gray-500 text-xs">{formatTime(post.createdAt)} · 🌍</span>
                    </div>
                  </div>
                  <button className="text-gray-500 hover:text-gray-300 p-1">
                    <MoreHorizontal size={18} />
                  </button>
                </div>

                {post.content && (
                  <p className="text-white text-sm mb-3 leading-relaxed">{post.content}</p>
                )}

                {post.mediaUrl && (
                  <button type="button" onClick={() => post.mediaUrl && openViewer({ url: post.mediaUrl, title: post.type })}
                    className="mb-3 block w-full overflow-hidden rounded-3xl border border-white/10 bg-[#111117] text-left focus:outline-none">
                    {post.type === "video" || post.type === "reel" ? (
                      <video src={post.mediaUrl} className="w-full max-h-96 object-cover" muted loop playsInline />
                    ) : post.type === "audio" ? (
                      <div className="p-6 text-center text-gray-300">Reproduzir áudio</div>
                    ) : (
                      <img src={post.mediaUrl} alt={post.type || "media"} className="w-full max-h-96 object-cover" />
                    )}
                  </button>
                )}

                {/* Reactions */}
                <div className="flex items-center justify-between py-2 border-y mb-3" style={{ borderColor: "#2a2a33" }}>
                  <div className="flex items-center gap-1">
                    <span className="text-lg">❤️🔥😊</span>
                    <span className="text-gray-400 text-sm">{formatNum(post.likesCount)} {formatVaxLabel(post.likesCount)}</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 text-xs">
                    <span>{formatNum(post.commentsCount)} comentários</span>
                    <span>{formatNum(post.sharesCount)} partilhas</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-1">
                  <button
                    onClick={async () => {
                      const liked = likedPosts.includes(post.id);
                      // optimistic update
                      setLikedPosts(prev => liked ? prev.filter(i => i !== post.id) : [...prev, post.id]);
                      setLocalPosts(prev => prev.map(p => p.id === post.id ? { ...p, likesCount: (p.likesCount || 0) + (liked ? -1 : 1) } : p));
                      try {
                        await fetch(`/api/posts/${post.id}/like`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ like: !liked }),
                        });
                      } catch (e) { /* ignore */ }
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm ${likedPosts.includes(post.id) ? 'text-red-400' : 'text-gray-400'} hover:text-white hover:bg-white/5 transition-all`}>
                    <ThumbsUp size={18} />
<span className="hidden sm:inline">Nhox</span>
                  </button>

                  <button
                    onClick={async () => {
                      const text = prompt('Escreve um comentário:');
                      if (!text) return;
                      // optimistic
                      setLocalPosts(prev => prev.map(p => p.id === post.id ? { ...p, commentsCount: (p.commentsCount || 0) + 1 } : p));
                      try {
                        await fetch(`/api/posts/${post.id}/comment`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ text }),
                        });
                      } catch (e) { /* ignore */ }
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                    <MessageCircle size={18} />
                    <span className="hidden sm:inline">Comentar</span>
                  </button>

                  <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                    <Share2 size={18} />
                    <span className="hidden sm:inline">Partilhar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="hidden xl:block w-80 flex-shrink-0">
          {/* Live Now */}
          {liveNow.length > 0 && (
            <div className="card p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-semibold text-sm">Live Agora</h3>
                <Link href="/live" className="text-xs hover:underline" style={{ color: "#2563eb" }}>Ver todos</Link>
              </div>
              <div className="space-y-3">
                {liveNow.map((live) => (
                  <Link key={live.id} href="/live" className="flex items-center gap-3 hover:bg-white/5 rounded-xl p-2 transition-all">
                    <div className="relative">
                      <NextImage src={live.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(live.user.name)}&background=7c3aed&color=fff`}
                        alt="" width={48} height={48} className="w-12 h-12 rounded-xl object-cover" style={{ height: 'auto' }} unoptimized />
                      <span className="absolute -top-1 -left-1 text-xs px-1.5 py-0.5 rounded font-bold text-white"
                        style={{ background: "#ef4444", fontSize: "10px" }}>LIVE</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold truncate">{live.user.name}</p>
                      <p className="text-gray-400 text-xs truncate">{live.title}</p>
                      <div className="flex items-center gap-1 text-gray-500 text-xs">
                        <span>👁</span>
                        <span>{formatNum(live.viewersCount)}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Online Friends */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white font-semibold text-sm">Amigos Online</h3>
              <button className="text-xs hover:underline" style={{ color: "#2563eb" }}>Ver mais</button>
            </div>
            <div className="space-y-2">
              {onlineFriends.map((friend) => (
                <div key={friend.id} className="flex items-center gap-3 hover:bg-white/5 rounded-xl p-2 transition-all cursor-pointer">
                  <div className="relative">
                    <NextImage src={friend.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(friend.name)}&background=2563eb&color=fff`}
                      alt="" width={32} height={32} className="w-8 h-8 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                      style={{ background: "#22c55e", borderColor: "#1e1e26" }} />
                  </div>
                  <span className="text-white text-sm">{friend.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <MediaViewer open={viewerOpen} media={viewerMedia} onClose={() => setViewerOpen(false)} />
    </div>
  );
}

'use client';

import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';

type ApiPost = {
  id: number;
  content: string | null;
  user: { id: number; name: string; username: string; avatar: string | null };
  likesCount: number | null;
  commentsCount: number | null;
  sharesCount: number | null;
  liked?: boolean;
};

type Comment = { id: number; content: string; createdAt: string; user: { id: number; name: string; username: string; avatar: string | null } };

export default function PostFeed() {
  const [posts, setPosts] = useState<ApiPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [openComments, setOpenComments] = useState<Record<number, Comment[]>>({});
  const [commentsMeta, setCommentsMeta] = useState<Record<number, { page: number; limit: number; total: number }>>({});
  const [reactionsMap, setReactionsMap] = useState<Record<number, Record<string, number>>>({});
  const now = useRef(Date.now()).current;

  useEffect(() => {
    fetch("/api/posts")
        .then(r => r.json())
        .then(data => {
            setPosts(data.posts ?? []);
        })
        .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    // fetch reactions for visible posts
    posts.forEach(p => {
      fetch(`/api/posts/${p.id}/react`).then(r => r.json()).then(d => {
        if (d && d.reactions) setReactionsMap(prev => ({ ...prev, [p.id]: d.reactions }));
      }).catch(() => {});
    });
  }, [posts]);

  const toggleLike = async (postId: number) => {
    try {
      const res = await fetch(`/api/posts/${postId}/like`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, likesCount: data.likes, liked: data.liked } : p));
      }
    } catch (e) { /* ignore */ }
  };

  const showComments = async (postId: number, page = 1) => {
    // toggle close when already open and requesting page 1
    if (openComments[postId] && page === 1) {
      setOpenComments(prev => { const c = { ...prev }; delete c[postId]; return c; });
      setCommentsMeta(prev => { const m = { ...prev }; delete m[postId]; return m; });
      return;
    }
    try {
      const res = await fetch(`/api/posts/${postId}/comments?page=${page}&limit=5`);
      if (res.ok) {
        const data = await res.json();
        setOpenComments(prev => ({ ...prev, [postId]: page === 1 ? (data.comments || []) : ([...(prev[postId] || []), ...(data.comments || [])]) }));
        setCommentsMeta(prev => ({ ...prev, [postId]: { page: data.page || page, limit: data.limit || 5, total: data.total || 0 } }));
      }
    } catch (e) { /* ignore */ }
  };

  const addComment = async (postId: number) => {
    const text = prompt('Escreve um comentário:');
    if (!text) return;
    try {
      const res = await fetch(`/api/posts/${postId}/comment`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text })
      });
      if (res.ok) {
        const data = await res.json();
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, commentsCount: data.comments } : p));
        // refresh comments list to page 1 so the new comment appears
        await showComments(postId, 1);
      }
    } catch (e) { /* ignore */ }
  };

  const formatTime = (iso?: string) => {
    if (!iso) return '';
    const d = new Date(iso);
    const diff = Math.floor((now - d.getTime()) / 1000 / 60);
    if (diff < 60) return `${diff}min`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h`;
    return `${Math.floor(diff / 1440)}d`;
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post.id} className="bg-[#1e1e26] rounded-lg overflow-hidden">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src={post.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.user.name)}&background=2563eb&color=fff`} alt={post.user.name} width={40} height={40} className="w-10 h-10 rounded-full" unoptimized />
              <div>
                <div className="font-semibold">{post.user.name}</div>
                <div className="text-xs text-gray-400">@{post.user.username}</div>
              </div>
            </div>
            <button className="text-gray-400 hover:text-blue-500">•••</button>
          </div>

          {post.content && (
            <div className="px-4 pb-3">
              <p className="text-sm text-gray-200">{post.content}</p>
            </div>
          )}

          {/** media: render edge-to-edge without rounded borders */}
          {post.mediaUrl && (
            <div className="w-full">
              {post.type === 'video' ? (
                <video src={post.mediaUrl} className="w-full max-h-96 object-cover" controls />
              ) : (
                <img src={post.mediaUrl} alt="post media" className="w-full max-h-96 object-cover" />
              )}
            </div>
          )}

          <div className="px-4 py-2 text-xs text-gray-400 border-b border-gray-700">
            {(() => {
              const n = post.likesCount || 0;
              const label = n === 1 ? 'Nhox' : 'Nhoxs';
              const reactions = reactionsMap[post.id] || {};
              const totalReacts = Object.values(reactions).reduce((s: number, v: any) => s + Number(v || 0), 0) + n;
              return <span>{totalReacts} reações · {post.commentsCount || 0} comentários · {post.sharesCount || 0} partilhas</span>;
            })()}
          </div>

          <div className="px-4 py-2 flex justify-between text-gray-400">
            <div className="flex items-center gap-2">
              <button onClick={() => toggleLike(post.id)} className={`flex items-center gap-2 px-3 py-2 rounded-full hover:bg-red-500/10 transition ${post.liked ? 'text-red-500' : ''}`}>
                <Heart size={18} />
                <span className="text-xs">{post.likesCount || 0}</span>
              </button>
              {/* reaction quick bar */}
              <div className="flex items-center gap-1">
                {['❤️','🔥','😂','😮','😢','👏'].map(r => (
                  <button key={r} onClick={async () => {
                    try {
                      await fetch(`/api/posts/${post.id}/react`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reaction: r }) });
                    } catch (e) { }
                  }} className="text-sm px-2 py-1 rounded-full hover:bg-white/5">{r}</button>
                ))}
              </div>
            </div>

            <button onClick={() => showComments(post.id)} className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-blue-500/10 transition">
              <MessageCircle size={18} />
              <span className="text-xs">{post.commentsCount || 0}</span>
            </button>

            <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-green-500/10 transition">
              <Share2 size={18} />
              <span className="text-xs">{post.sharesCount || 0}</span>
            </button>

            <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-yellow-500/10 transition">
              <Bookmark size={18} />
            </button>
          </div>

          {/* Comments */}
          {openComments[post.id] && (
            <div className="px-4 py-3 border-t" style={{ borderColor: '#2a2a33' }}>
              <div className="space-y-3">
                {openComments[post.id].map(c => (
                  <div key={c.id} className="flex items-start gap-3">
                    <Image src={c.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(c.user.name)}&background=2563eb&color=fff`} alt={c.user.name} width={32} height={32} className="w-8 h-8 rounded-full" unoptimized />
                    <div>
                      <div className="text-sm text-white font-semibold">{c.user.name} <span className="text-gray-500 text-xs">· {formatTime(c.createdAt)}</span></div>
                      <div className="text-gray-400 text-sm">{c.content}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <button onClick={() => addComment(post.id)} className="px-3 py-2 rounded-xl text-sm text-white" style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)' }}>Adicionar comentário</button>
                {(() => {
                  const meta = commentsMeta[post.id];
                  if (meta && meta.page * meta.limit < meta.total) {
                    return (
                      <button onClick={() => showComments(post.id, (meta.page || 1) + 1)} className="px-3 py-2 rounded-xl text-sm text-white" style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}>Carregar mais comentários</button>
                    );
                  }
                  return null;
                })()}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

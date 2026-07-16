"use client";
import { useState, useEffect } from "react";
import NextImage from "next/image";

type Comment = {
  id: string;
  user: { id: number; name: string; username: string; avatar?: string | null };
  text: string;
  createdAt: string;
};
type Post = {
  id: string;
  author: string;
  avatar?: string | null;
  title: string;
  videoUrl?: string;
  nhoxs: number;
  reacted: boolean;
  votes: number;
  donations: number;
  comments: Comment[];
  featured?: boolean;
};

export default function InsanoClient() {
  const [posts, setPosts] = useState<Post[]>([]);

  // fetch posts and comments from API on mount
  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const res = await fetch('/api/insano/posts');
        const data = await res.json();
        const postsData: Post[] = (data.posts || []).map((p: any) => ({ ...p, reacted: false, comments: [] }));

        const loaded = await Promise.all(postsData.map(async (post: Post) => {
          const commentsRes = await fetch(`/api/insano/comments?postId=${post.id}`);
          const commentsData = await commentsRes.json();
          return {
            ...post,
            comments: commentsData.comments || [],
          };
        }));

        if (!mounted) return;
        setPosts(loaded);
      } catch (err) {
        console.error('Insano load error', err);
      }
    }

    load();
    return () => { mounted = false; };
  }, []);

  const toggleNhox = async (id: string) => {
    // optimistic
    setPosts(ps => ps.map(p => p.id === id ? { ...p, nhoxs: (p.nhoxs||0) + (p.reacted ? -1 : 1), reacted: !p.reacted } : p));
    try {
      await fetch('/api/insano/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'nhox', postId: id }) });
    } catch (err) { }
  };

  const addComment = async (id: string, text: string) => {
    if (!text.trim()) return;
    try {
      const res = await fetch('/api/insano/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'comment', postId: id, text, author: 'Você' }) });
      const json = await res.json();
      if (json.ok) {
        setPosts(ps => ps.map(p => p.id === id ? { ...p, comments: json.comments } : p));
      }
    } catch (err) { }
  };

  const addDonation = async (id: string) => {
    const amount = Number(prompt('Valor da doação (BRL):', '5')) || 0;
    if (amount <= 0) return;
    try {
      const res = await fetch('/api/insano/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'donate', postId: id, amount }) });
      const json = await res.json();
      if (json.ok) {
        setPosts(ps => ps.map(p => p.id === id ? { ...p, donations: json.donations } : p));
        alert('Obrigado pela doação!');
      }
    } catch (err) { }
  };

  const vote = async (id: string, delta: number) => {
    // optimistic
    setPosts(ps => ps.map(p => p.id === id ? { ...p, votes: (p.votes||0) + delta } : p));
    try {
      await fetch('/api/insano/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'vote', postId: id, delta }) });
    } catch (err) { }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Insano — Criação de Conteúdo Viral</h1>
      <p className="text-sm text-gray-400 mb-6">Página dedicada a vídeos virais, reações (Nhox/Nhoxs), Vax/Vaxs (comentários), doações e premiações mensais pela NhovaX.</p>

      <div className="space-y-6">
        {posts.map(post => (
          <article key={post.id} className={`bg-[#111117] p-4 rounded-lg border border-[#2a2a33]`}> 
            <header className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-700 flex items-center justify-center">
                <NextImage src={post.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.author)}&background=2563eb&color=fff&size=64`} alt={post.author} width={40} height={40} unoptimized />
              </div>
              <div>
                <div className="text-sm font-semibold">{post.author} {post.featured && <span className="text-xs bg-yellow-600 text-black px-2 rounded ml-2">Destaque</span>}</div>
                <div className="text-xs text-gray-400">Agora</div>
              </div>
            </header>

            <div className="mb-3">
              <h2 className="font-semibold mb-2">{post.title}</h2>
              <div className="bg-black rounded-md h-44 flex items-center justify-center text-gray-500">[Vídeo/Player placeholder]</div>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <button onClick={() => toggleNhox(post.id)} className="px-3 py-1 rounded-lg bg-white/5 text-sm">
                {post.reacted ? 'Nhox' : 'Nhox'} • {post.nhoxs}
              </button>
              <button onClick={() => addDonation(post.id)} className="px-3 py-1 rounded-lg bg-white/5 text-sm">Doar</button>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <button onClick={() => vote(post.id, 1)} className="px-2 py-1 bg-white/5 rounded">Votar +</button>
                <span>{post.votes} votos</span>
                <button onClick={() => vote(post.id, -1)} className="px-2 py-1 bg-white/5 rounded">Votar -</button>
              </div>
              <div className="ml-auto text-sm text-gray-400">Doações: BRL {post.donations}</div>
            </div>

            <section>
              <div className="mb-2 text-sm font-medium">Vaxs ({post.comments.length})</div>
              <div className="space-y-2 mb-2">
                {post.comments.map(c => (
                  <div key={c.id} className="text-sm bg-white/3 p-2 rounded">
                    <div className="text-xs text-gray-300 font-semibold">{c.user.name} <span className="text-gray-500 text-xs ml-2">{new Date(c.createdAt).toLocaleString()}</span></div>
                    <div className="text-sm">{c.text}</div>
                  </div>
                ))}
              </div>

              <CommentBox onAdd={(text) => addComment(post.id, text)} />
            </section>
          </article>
        ))}
      </div>
    </div>
  );
}

function CommentBox({ onAdd }: { onAdd: (text: string) => void }){
  const [text, setText] = useState('');
  return (
    <div className="flex gap-2">
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Escreva um Vax..." className="flex-1 px-3 py-2 rounded bg-white/5 text-sm" />
      <button onClick={() => { onAdd(text); setText(''); }} className="px-3 py-2 bg-blue-600 rounded text-sm">Vax</button>
    </div>
  );
}

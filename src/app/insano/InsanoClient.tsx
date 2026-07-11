"use client";
import { useState } from "react";
import NextImage from "next/image";

type Comment = { id: string; author: string; text: string; createdAt: string };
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
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 'p1',
      author: 'João Viral',
      avatar: null,
      title: 'Dica Insana pro algoritmo',
      videoUrl: undefined,
      nhoxs: 42,
      reacted: false,
      votes: 12,
      donations: 0,
      comments: [
        { id: 'c1', author: 'Ana', text: 'Top! Vax', createdAt: new Date().toISOString() },
      ],
    },
    {
      id: 'p2',
      author: 'CriadorX',
      avatar: null,
      title: 'Teste de viralização',
      videoUrl: undefined,
      nhoxs: 7,
      reacted: false,
      votes: 3,
      donations: 5,
      comments: [],
      featured: true,
    }
  ]);

  const toggleNhox = (id: string) => {
    setPosts((ps) => ps.map(p => p.id === id ? { ...p, nhoxs: p.reacted ? p.nhoxs - 1 : p.nhoxs + 1, reacted: !p.reacted } : p));
  };

  const addComment = (id: string, text: string) => {
    if (!text.trim()) return;
    setPosts(ps => ps.map(p => p.id === id ? { ...p, comments: [{ id: Math.random().toString(36).slice(2), author: 'Você', text, createdAt: new Date().toISOString() }, ...p.comments] } : p));
  };

  const addDonation = (id: string) => {
    const amount = Number(prompt('Valor da doação (BRL):', '5')) || 0;
    if (amount <= 0) return;
    setPosts(ps => ps.map(p => p.id === id ? { ...p, donations: p.donations + amount } : p));
    alert('Obrigado pela doação!');
  };

  const vote = (id: string, delta: number) => {
    setPosts(ps => ps.map(p => p.id === id ? { ...p, votes: p.votes + delta } : p));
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
                    <div className="text-xs text-gray-300 font-semibold">{c.author} <span className="text-gray-500 text-xs ml-2">{new Date(c.createdAt).toLocaleString()}</span></div>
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

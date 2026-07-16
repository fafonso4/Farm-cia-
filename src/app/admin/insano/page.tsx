"use client";
import { useState, useEffect } from 'react';

type ManagedPost = { id: string; title: string; author: string; featured?: boolean; monthlyPrize?: number };

export default function AdminInsano() {
  const [posts, setPosts] = useState<ManagedPost[]>([]);

  useEffect(() => {
    let mounted = true;
    fetch('/api/insano/posts')
      .then(r => r.json())
      .then(data => {
        if (!mounted) return;
        const mapped = (data.posts || []).map((p: any) => ({ id: p.id, title: p.title, author: p.author, featured: p.featured, monthlyPrize: p.monthlyPrize }));
        setPosts(mapped);
      }).catch(() => {});
    return () => { mounted = false; };
  }, []);

  const toggleFeatured = async (id: string) => {
    try {
      const res = await fetch('/api/admin/insano/feature', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ postId: id, featured: !posts.find(p => p.id === id)?.featured }) });
      const json = await res.json();
      if (json.ok) setPosts(ps => ps.map(p => p.id === id ? { ...p, featured: json.featured } : p));
    } catch (err) { }
  };

  const awardPrize = async (id: string) => {
    const val = Number(prompt('Valor da premiação mensal (BRL):', '100')) || 0;
    if (val <= 0) return;
    try {
      const res = await fetch('/api/admin/insano/prize', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ postId: id, amount: val }) });
      const json = await res.json();
      if (json.ok) setPosts(ps => ps.map(p => p.id === id ? { ...p, monthlyPrize: json.monthlyPrize } : p));
      alert('Prémio atribuído.');
    } catch (err) { }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin — Manager_Gestor Insano</h1>
      <p className="text-sm text-gray-400 mb-6">Gerencie conteúdo viral, premie criadores, destaque posts e modere comentários.</p>

      <div className="space-y-4">
        {posts.map(p => (
          <div key={p.id} className="p-4 bg-[#0f0f12] border border-[#2a2a33] rounded">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{p.title}</div>
                <div className="text-xs text-gray-400">{p.author}</div>
                {p.monthlyPrize && <div className="text-xs text-yellow-400">Prémio: BRL {p.monthlyPrize}</div>}
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleFeatured(p.id)} className="px-3 py-1 bg-white/5 rounded">{p.featured ? 'Remover destaque' : 'Destacar'}</button>
                <button onClick={() => awardPrize(p.id)} className="px-3 py-1 bg-green-600 rounded">Atribuir prémio</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

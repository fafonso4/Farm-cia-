"use client";
import { useState } from 'react';

type ManagedPost = { id: string; title: string; author: string; featured?: boolean; monthlyPrize?: number };

export default function AdminInsano() {
  const [posts, setPosts] = useState<ManagedPost[]>([
    { id: 'p1', title: 'Dica Insana pro algoritmo', author: 'João Viral' },
    { id: 'p2', title: 'Teste de viralização', author: 'CriadorX', featured: true },
  ]);

  const toggleFeatured = (id: string) => setPosts(ps => ps.map(p => p.id === id ? { ...p, featured: !p.featured } : p));
  const awardPrize = (id: string) => {
    const val = Number(prompt('Valor da premiação mensal (BRL):', '100')) || 0;
    if (val <= 0) return;
    setPosts(ps => ps.map(p => p.id === id ? { ...p, monthlyPrize: val } : p));
    alert('Prémio atribuído.');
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

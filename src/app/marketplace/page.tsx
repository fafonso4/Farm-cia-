"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function MarketplacePage() {
  const [items, setItems] = useState<any[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/marketplace/items').then((r) => r.json()).then((data) => setItems(data.items || []));
  }, []);

  const handleBuy = async (id: number) => {
    setMessage(null);
    const res = await fetch('/api/marketplace/purchase', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId: id }),
    });
    const data = await res.json();

    if (res.ok) {
      setMessage(data.message || 'Compra efetuada com sucesso');
    } else {
      setMessage(data.error || 'Falha na compra');
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-white text-2xl font-bold mb-1">Marketplace</h1>
          <p className="text-gray-400 text-sm">Adquira recursos e promoções pagas para impulsionar o seu conteúdo.</p>
        </div>
        <Link href="/marketplace/history" className="text-sm text-blue-400 hover:text-white underline">
          Ver histórico de compras
        </Link>
      </div>

      {message && (
        <div className="mb-4 rounded-xl px-4 py-3 text-sm text-white" style={{ background: '#1b2438' }}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((i) => (
          <div key={i.id} className="p-4 rounded-xl" style={{ background: '#1e1e26', border: '1px solid #2a2a33' }}>
            <h3 className="text-white font-semibold">{i.title}</h3>
            <p className="text-gray-400 text-sm">{i.description}</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-white font-bold">{i.price} {i.currency}</span>
              <button onClick={() => handleBuy(i.id)} className="px-3 py-2 rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)' }}>
                Comprar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

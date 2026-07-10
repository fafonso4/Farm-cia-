"use client";
import { useEffect, useState } from "react";

export default function MarketingToolsPage() {
  const [tools, setTools] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/marketing/tools').then(r => r.json()).then(data => setTools(data.tools || []));
  }, []);

  const handleActivate = async (key: string) => {
    const res = await fetch('/api/marketing/tools', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key }) });
    if (res.ok) alert('Feature activada'); else alert('Falha');
    window.location.reload();
  };

  return (
    <div className="p-6">
      <h1 className="text-white text-2xl font-bold mb-4">Ferramentas de Marketing</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map(t => (
          <div key={t.id} className="p-4 rounded-xl" style={{ background: '#1e1e26', border: '1px solid #2a2a33' }}>
            <h3 className="text-white font-semibold">{t.name}</h3>
            <p className="text-gray-400 text-sm">{t.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-white font-bold">{t.price} {t.currency}</span>
              {t.has ? (
                <span className="text-green-400">Activada</span>
              ) : (
                <button onClick={() => handleActivate(t.key)} className="px-3 py-2 rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>Comprar</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

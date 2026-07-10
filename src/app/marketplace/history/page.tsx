"use client";
import { useEffect, useState } from "react";

export default function MarketplaceHistoryPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/marketplace/history')
      .then((res) => res.json())
      .then((data) => {
        if (data.history) {
          setHistory(data.history);
        } else {
          setError(data.error || 'Não foi possível carregar o histórico.');
        }
      })
      .catch(() => setError('Erro ao carregar o histórico.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-white text-2xl font-bold mb-1">Histórico de Compras</h1>
          <p className="text-gray-400 text-sm">Revise as transações feitas no marketplace e nas ferramentas pagas.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-gray-400">A carregar histórico...</div>
      ) : error ? (
        <div className="text-red-400">{error}</div>
      ) : history.length === 0 ? (
        <div className="rounded-xl p-6 bg-[#14141b] text-gray-400">Nenhuma compra encontrada.</div>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <div key={item.id} className="rounded-xl p-4" style={{ background: '#1e1e26', border: '1px solid #2a2a33' }}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-white font-semibold">{item.itemTitle || item.featureName || 'Compra'}</p>
                  <p className="text-gray-400 text-sm">{item.featureName ? `Recurso: ${item.featureName}` : item.itemTitle ? `Item: ${item.itemTitle}` : 'Pagamento'}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">{item.amount} {item.currency}</p>
                  <p className="text-gray-400 text-xs">{new Date(item.createdAt).toLocaleString('pt-PT')}</p>
                </div>
              </div>

              <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-gray-400">
                <span>Provedor: {item.provider}</span>
                <span>Status: <span className={item.status === 'completed' ? 'text-green-400' : item.status === 'failed' ? 'text-red-400' : 'text-yellow-300'}>{item.status}</span></span>
                <span>Ref: {item.reference}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

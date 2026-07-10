"use client";
import { useEffect, useState } from "react";

interface LogRow { id: number; adminId: number; targetUserId?: number; action: string; details?: string; createdAt?: string }

export default function LogsClient() {
  const [logs, setLogs] = useState<LogRow[]>([]);

  useEffect(() => {
    fetch('/api/admin/logs').then(r => r.json()).then(data => setLogs(data.logs || []));
  }, []);

  return (
    <div className="card p-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-400 text-xs"><th className="px-3 py-2">Quando</th><th className="px-3 py-2">Admin</th><th className="px-3 py-2">Acção</th><th className="px-3 py-2">Target</th><th className="px-3 py-2">Detalhes</th></tr>
        </thead>
        <tbody>
          {logs.map(l => (
            <tr key={l.id} className="border-t" style={{ borderColor: '#2a2a33' }}>
              <td className="px-3 py-2 text-gray-400">{new Date(l.createdAt || '').toLocaleString()}</td>
              <td className="px-3 py-2 text-white">{l.adminId}</td>
              <td className="px-3 py-2 text-gray-200">{l.action}</td>
              <td className="px-3 py-2 text-gray-200">{l.targetUserId ?? '-'}</td>
              <td className="px-3 py-2 text-gray-400">{l.details}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

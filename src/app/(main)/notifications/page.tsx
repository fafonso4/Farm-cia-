export default function NotificationsPage() {
  const notifications = [
    { id: 1, type: "like", text: "Ana Clara gostou do teu post", time: "2min", avatar: null, name: "Ana Clara" },
    { id: 2, type: "follow", text: "Bruno Martins começou a seguir-te", time: "15min", avatar: null, name: "Bruno Martins" },
    { id: 3, type: "comment", text: "João Silva comentou: 'Incrível! 🔥'", time: "1h", avatar: null, name: "João Silva" },
    { id: 4, type: "live", text: "Ana Clara está em live!", time: "2h", avatar: null, name: "Ana Clara" },
    { id: 5, type: "support", text: "Recebeste 50 MZN de apoio de Mariana", time: "3h", avatar: null, name: "Mariana Costa" },
    { id: 6, type: "gift", text: "Lucas Lima enviou-te um presente 🎁", time: "5h", avatar: null, name: "Lucas Lima" },
  ];

  const icons: Record<string, string> = {
    like: "❤️",
    follow: "👤",
    comment: "💬",
    live: "📡",
    support: "💰",
    gift: "🎁",
  };

  const colors: Record<string, string> = {
    like: "#ef4444",
    follow: "#2563eb",
    comment: "#22c55e",
    live: "#ef4444",
    support: "#f59e0b",
    gift: "#7c3aed",
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-white text-2xl font-bold">Notificações</h1>
        <button className="text-sm hover:underline" style={{ color: "#2563eb" }}>Marcar todas como lidas</button>
      </div>

      <div className="space-y-2">
        {notifications.map((notif) => (
          <div key={notif.id} className="card p-4 flex items-center gap-4 hover:border-gray-600 transition-all cursor-pointer">
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white"
                style={{ background: `${colors[notif.type]}33` }}>
                {notif.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-sm"
                style={{ background: colors[notif.type] }}>
                {icons[notif.type]}
              </div>
            </div>
            <div className="flex-1">
              <p className="text-white text-sm">{notif.text}</p>
              <p className="text-gray-500 text-xs mt-0.5">{notif.time} atrás</p>
            </div>
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#2563eb" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

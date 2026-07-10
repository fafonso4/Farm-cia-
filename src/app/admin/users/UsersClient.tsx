"use client";
import { useState } from "react";
import { Search, Filter, MoreHorizontal, Check, X, Shield, User, Radio, Edit2, Trash2, Plus } from "lucide-react";
import NextImage from 'next/image';

interface UserRow {
  id: number;
  name: string;
  username: string;
  email: string;
  role: string;
  status: string;
  isCreator: boolean | null;
  isVerified: boolean | null;
  followersCount: number | null;
  createdAt: Date | null;
  avatar: string | null;
}

const ROLE_COLORS: Record<string, string> = {
  admin: "#2563eb",
  creator: "#7c3aed",
  user: "#22c55e",
  demo: "#f59e0b",
};

const STATUS_COLORS: Record<string, string> = {
  active: "#22c55e",
  inactive: "#f59e0b",
  banned: "#ef4444",
  pending: "#6b7280",
};

export default function UsersClient({ users }: { users: UserRow[] }) {
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [selectedUser, setSelectedUser] = useState<UserRow | null>(null);
  const [editingUser, setEditingUser] = useState<UserRow | null>(null);
  const [saving, setSaving] = useState(false);

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === "all" || u.role === filterRole;
    return matchSearch && matchRole;
  });

  const handleUpdate = async (userId: number, updates: Partial<UserRow>) => {
    setSaving(true);
    try {
      await fetch(`/api/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (userId: number) => {
    if (!confirm("Tens a certeza que queres eliminar este utilizador?")) return;
    await fetch(`/api/users/${userId}`, { method: "DELETE" });
    window.location.reload();
  };

  const handleBanToggle = async (userId: number, currentStatus: string) => {
    const action = currentStatus === "banned" ? "activate" : "ban";
    await fetch(`/api/admin/user-action`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, targetId: userId }),
    });
    window.location.reload();
  };

  const handleImpersonate = async (userId: number) => {
    if (!confirm("Impersonate este utilizador? Irá substituir a sua sessão actual.")) return;
    await fetch(`/api/admin/impersonate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetId: userId }),
    });
    window.location.reload();
  };

  const handleResetPassword = async (userId: number) => {
    const np = prompt("Nova password:");
    if (!np) return;
    await fetch(`/api/admin/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetId: userId, newPassword: np }),
    });
    alert("Password alterada com sucesso.");
  };

  const formatNum = (n: number | null) => {
    if (!n) return "0";
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toString();
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-bold mb-1">Utilizadores</h1>
          <p className="text-gray-400 text-sm">{users.length} utilizadores registados</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white font-medium transition-all text-sm"
          style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
          <Plus size={16} />
          Novo utilizador
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input type="text" placeholder="Pesquisar utilizadores..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
            style={{ background: "#1e1e26", border: "1px solid #2a2a33" }} />
        </div>
        <div className="flex gap-2">
          {["all", "admin", "creator", "user", "demo"].map((role) => (
            <button key={role} onClick={() => setFilterRole(role)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all capitalize ${
                filterRole === role ? "text-white" : "text-gray-400 hover:text-white"
              }`}
              style={filterRole === role ? { background: (ROLE_COLORS[role] || "#2563eb") + "33", color: ROLE_COLORS[role] || "#2563eb" } : { background: "#1e1e26" }}>
              {role === "all" ? "Todos" : role}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#0f0f13" }}>
                {["Utilizador", "Email", "Função", "Estado", "Seguidores", "Criador", "Data", "Ações"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-gray-500 text-xs font-semibold uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, i) => (
                <tr key={user.id} className={`border-t hover:bg-white/2 transition-all ${i % 2 === 0 ? "" : ""}`}
                  style={{ borderColor: "#2a2a33" }}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <NextImage src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff&size=64`}
                        alt="" width={32} height={32} className="w-8 h-8 rounded-full object-cover flex-shrink-0" style={{ height: 'auto' }} unoptimized />
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-white text-sm font-medium">{user.name}</span>
                          {user.isVerified && <span className="text-blue-400 text-xs">✓</span>}
                        </div>
                        <span className="text-gray-500 text-xs">@{user.username}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-sm">{user.email}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-1 rounded-full font-medium capitalize"
                      style={{ background: (ROLE_COLORS[user.role] || "#2563eb") + "22", color: ROLE_COLORS[user.role] || "#2563eb" }}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: STATUS_COLORS[user.status] || "#6b7280" }} />
                      <span className="text-xs text-gray-400 capitalize">{user.status}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-sm">{formatNum(user.followersCount)}</td>
                  <td className="px-4 py-3">
                    {user.isCreator
                      ? <span className="text-xs text-green-400">✓ Criador</span>
                      : <span className="text-xs text-gray-600">-</span>
                    }
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString("pt") : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setEditingUser(user)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(user.id)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all">
                        <Trash2 size={14} />
                      </button>
                      <button onClick={() => handleBanToggle(user.id, user.status)}
                        title={user.status === "banned" ? "Ativar" : "Banir"}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-yellow-300 hover:bg-white/5 transition-all">
                        {user.status === "banned" ? <Check size={14} /> : <Shield size={14} />}
                      </button>
                      <button onClick={() => handleImpersonate(user.id)}
                        title="Impersonate" className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-green-300 hover:bg-white/5 transition-all">
                        <User size={14} />
                      </button>
                      <button onClick={() => handleResetPassword(user.id)}
                        title="Reset Password" className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-300 hover:bg-white/5 transition-all">
                        <Radio size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <User size={40} className="mx-auto mb-3 text-gray-600" />
            <p className="text-gray-400 font-medium">Nenhum utilizador encontrado</p>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.8)" }}>
          <div className="w-full max-w-md rounded-2xl p-6" style={{ background: "#1e1e26", border: "1px solid #2a2a33" }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-bold text-lg">Editar Utilizador</h3>
              <button onClick={() => setEditingUser(null)} className="text-gray-400 hover:text-white">✕</button>
            </div>

            <div className="flex items-center gap-3 mb-6 p-3 rounded-xl" style={{ background: "#0f0f13" }}>
              <NextImage src={editingUser.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(editingUser.name)}&background=2563eb&color=fff&size=64`}
                alt="" width={48} height={48} className="w-12 h-12 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
              <div>
                <p className="text-white font-semibold">{editingUser.name}</p>
                <p className="text-gray-400 text-sm">{editingUser.email}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Função</label>
                <select className="input-field" defaultValue={editingUser.role}
                  onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}>
                  <option value="user">Utilizador</option>
                  <option value="creator">Criador</option>
                  <option value="admin">Administrador</option>
                  <option value="demo">Demo</option>
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Estado</label>
                <select className="input-field" defaultValue={editingUser.status}
                  onChange={(e) => setEditingUser({ ...editingUser, status: e.target.value })}>
                  <option value="active">Ativo</option>
                  <option value="inactive">Inativo</option>
                  <option value="banned">Banido</option>
                  <option value="pending">Pendente</option>
                </select>
              </div>
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-white text-sm">Verificado</p>
                  <p className="text-gray-500 text-xs">Adicionar selo de verificação</p>
                </div>
                <button onClick={() => setEditingUser({ ...editingUser, isVerified: !editingUser.isVerified })}
                  className="w-10 h-5 rounded-full transition-all relative"
                  style={{ background: editingUser.isVerified ? "#2563eb" : "#2a2a33" }}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${editingUser.isVerified ? "left-5" : "left-0.5"}`} />
                </button>
              </div>
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-white text-sm">É Criador</p>
                  <p className="text-gray-500 text-xs">Permissões de criador de conteúdo</p>
                </div>
                <button onClick={() => setEditingUser({ ...editingUser, isCreator: !editingUser.isCreator })}
                  className="w-10 h-5 rounded-full transition-all relative"
                  style={{ background: editingUser.isCreator ? "#7c3aed" : "#2a2a33" }}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${editingUser.isCreator ? "left-5" : "left-0.5"}`} />
                </button>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setEditingUser(null)}
                className="flex-1 py-3 rounded-xl text-gray-400 font-medium transition-all"
                style={{ background: "#2a2a33" }}>
                Cancelar
              </button>
              <button onClick={() => {
                handleUpdate(editingUser.id, {
                  role: editingUser.role,
                  status: editingUser.status,
                  isVerified: editingUser.isVerified,
                  isCreator: editingUser.isCreator,
                });
                setEditingUser(null);
              }} disabled={saving}
                className="flex-1 py-3 rounded-xl text-white font-bold transition-all disabled:opacity-50"
                style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
                {saving ? "A guardar..." : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

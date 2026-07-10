"use client";
import { Users, FileText, Radio, TrendingUp, Shield, Activity, Eye, BarChart3, ShoppingBag, Sparkles } from "lucide-react";
import Image from 'next/image';

interface Stats {
  totalUsers: number;
  totalPosts: number;
  totalLives: number;
  activeLives: number;
  totalCreators: number;
  totalAdmins: number;
}

interface RecentUser {
  id: number;
  name: string;
  username: string;
  email: string;
  role: string;
  isCreator: boolean | null;
  isVerified: boolean | null;
  createdAt: Date | null;
  avatar: string | null;
  status: string;
}

const STAT_CARDS = (stats: Stats) => [
  { label: "Total de Utilizadores", value: stats.totalUsers, icon: Users, color: "#2563eb", change: "+12%", bg: "rgba(37,99,235,0.1)" },
  { label: "Posts Publicados", value: stats.totalPosts, icon: FileText, color: "#22c55e", change: "+8%", bg: "rgba(34,197,94,0.1)" },
  { label: "Total de Lives", value: stats.totalLives, icon: Radio, color: "#ef4444", change: "+23%", bg: "rgba(239,68,68,0.1)" },
  { label: "Lives Ativas", value: stats.activeLives, icon: Activity, color: "#7c3aed", change: "Agora", bg: "rgba(124,58,237,0.1)" },
  { label: "Criadores", value: stats.totalCreators, icon: TrendingUp, color: "#f59e0b", change: "+5%", bg: "rgba(245,158,11,0.1)" },
  { label: "Administradores", value: stats.totalAdmins, icon: Shield, color: "#06b6d4", change: "Estável", bg: "rgba(6,182,212,0.1)" },
];

const WEEKLY_DATA = [
  { day: "Seg", users: 45, posts: 120, lives: 8 },
  { day: "Ter", users: 67, posts: 145, lives: 12 },
  { day: "Qua", users: 34, posts: 98, lives: 6 },
  { day: "Qui", users: 89, posts: 234, lives: 15 },
  { day: "Sex", users: 120, posts: 312, lives: 22 },
  { day: "Sáb", users: 156, posts: 445, lives: 34 },
  { day: "Dom", users: 98, posts: 267, lives: 18 },
];

const maxVal = Math.max(...WEEKLY_DATA.map(d => d.users));

export default function AdminDashboardClient({ stats, recentUsers }: { stats: Stats; recentUsers: RecentUser[] }) {
  const roleColors: Record<string, string> = {
    admin: "#2563eb",
    creator: "#7c3aed",
    user: "#22c55e",
    demo: "#f59e0b",
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white text-2xl font-bold mb-1">Dashboard</h1>
        <p className="text-gray-400 text-sm">Bem-vindo ao painel de administração da NhovaX</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {STAT_CARDS(stats).map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: card.bg }}>
                  <Icon size={22} style={{ color: card.color }} />
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full"
                  style={{ background: card.bg, color: card.color }}>{card.change}</span>
              </div>
              <p className="text-3xl font-bold text-white mb-1">{card.value.toLocaleString()}</p>
              <p className="text-gray-400 text-sm">{card.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">Atividade Semanal</h3>
            <div className="flex gap-3 text-xs">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: "#2563eb" }} /><span className="text-gray-400">Utilizadores</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: "#22c55e" }} /><span className="text-gray-400">Posts</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: "#ef4444" }} /><span className="text-gray-400">Lives</span></div>
            </div>
          </div>
          <div className="flex items-end gap-3 h-40">
            {WEEKLY_DATA.map((d, i) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-0.5 items-end h-32">
                  <div className="flex-1 rounded-t" style={{ background: "#2563eb", height: `${(d.users / maxVal) * 100}%`, opacity: 0.8 }} />
                  <div className="flex-1 rounded-t" style={{ background: "#22c55e", height: `${(d.posts / 445) * 100}%`, opacity: 0.7 }} />
                  <div className="flex-1 rounded-t" style={{ background: "#ef4444", height: `${(d.lives / 34) * 100}%`, opacity: 0.7 }} />
                </div>
                <span className="text-gray-500 text-xs">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent users */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Utilizadores Recentes</h3>
            <a href="/admin/users" className="text-xs hover:underline" style={{ color: "#2563eb" }}>Ver todos</a>
          </div>
          <div className="space-y-3">
            {recentUsers.map((user) => (
              <div key={user.id} className="flex items-center gap-3">
                <Image src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff&size=64`}
                  alt="" width={32} height={32} className="w-8 h-8 rounded-full object-cover" unoptimized />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-medium truncate">{user.name}</p>
                  <p className="text-gray-500 text-xs truncate">@{user.username}</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium capitalize"
                  style={{ background: (roleColors[user.role] || "#2563eb") + "22", color: roleColors[user.role] || "#2563eb" }}>
                  {user.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Gerir Utilizadores", href: "/admin/users", icon: Users, color: "#2563eb" },
          { label: "Marketplace", href: "/admin/marketplace", icon: ShoppingBag, color: "#22c55e" },
          { label: "Funcionalidades", href: "/admin/paid-features", icon: Sparkles, color: "#7c3aed" },
          { label: "Ver Lives", href: "/admin/lives", icon: Radio, color: "#ef4444" },
          { label: "Gerir SEO", href: "/admin/seo", icon: BarChart3, color: "#7c3aed" },
          { label: "Estatísticas", href: "/admin/stats", icon: TrendingUp, color: "#22c55e" },
        ].map((action) => {
          const Icon = action.icon;
          return (
            <a key={action.label} href={action.href}
              className="card p-4 flex flex-col items-center gap-3 hover:border-opacity-50 transition-all text-center cursor-pointer hover:bg-white/5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: action.color + "22" }}>
                <Icon size={22} style={{ color: action.color }} />
              </div>
              <span className="text-white text-sm font-medium">{action.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

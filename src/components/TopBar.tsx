"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { Search, MessageCircle, Bell, ChevronDown, X, Gamepad2, Music, MessageSquare, GraduationCap } from "lucide-react";
import NextImage from 'next/image';
import Link from "next/link";

interface TopBarProps {
  user?: {
    id: number;
    name: string;
    username: string;
    avatar?: string | null;
    role: string;
  } | null;
  showLiveTabs?: boolean;
}

export default function TopBar({ user, showLiveTabs }: TopBarProps) {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Para Ti");

  const liveTabs = ["Para Ti", "Gaming", "Música", "Talk", "Educação"];

  const router = useRouter();

  const openMobileSidebar = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('toggle-mobile-sidebar'));
    }
  };

  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 z-30 flex items-center px-4 gap-4"
      style={{ background: "#1a1a20", borderBottom: "1px solid #2a2a33" }}>
      {/* Mobile toggle */}
      <Link href="/" className="mr-2 flex items-center">
        <NextImage src="/logo-40.png" alt="NhovaX" width={36} height={36} className="w-9 h-9 object-contain" />
      </Link>
      <button onClick={openMobileSidebar} className="lg:hidden mr-2 icon-button text-gray-400 hover:text-white hover:bg-white/5">
        <Menu size={18} />
      </button>
      {/* Search */}
      <div className="flex-1 max-w-xs relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Pesquisar no NhovaX"
          className="w-full pl-9 pr-4 py-2 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
          style={{ background: "#0f0f13", border: "1px solid #2a2a33" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Live tabs */}
      {showLiveTabs && (
        <div className="hidden md:flex items-center gap-1">
          {liveTabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === tab ? "text-white" : "text-gray-400 hover:text-white"
              }`}
              style={activeTab === tab ? { background: "rgba(37,99,235,0.2)", color: "#2563eb" } : {}}>
              {tab}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1" />

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button onClick={() => router.push('/messages')} className="relative w-9 h-9 flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-all">
          <MessageCircle size={20} />
          <span className="absolute top-0 right-0 w-4 h-4 rounded-full text-xs font-bold text-white flex items-center justify-center"
            style={{ background: "#ef4444", fontSize: "10px" }}>3</span>
        </button>

        <button onClick={() => router.push('/notifications')} className="relative w-9 h-9 flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-all">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-4 h-4 rounded-full text-xs font-bold text-white flex items-center justify-center"
            style={{ background: "#ef4444", fontSize: "10px" }}>8</span>
        </button>

        {user ? (
          <Link href="/profile" className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-white/5 transition-all">
            <NextImage src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff&size=64`}
              alt={user.name} width={32} height={32} className="w-8 h-8 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
            <span className="text-white text-sm font-medium hidden md:block">{user.name.split(" ")[0]}</span>
            <ChevronDown size={14} className="text-gray-400 hidden md:block" />
          </Link>
        ) : (
          <div className="flex items-center gap-2">
            <Link href="/login" className="text-sm font-medium px-3 py-1 rounded-xl bg-white text-black">Entrar</Link>
            <Link href="/register" className="text-sm font-medium px-3 py-1 rounded-xl border border-white text-white">Registar</Link>
          </div>
        )}
      </div>
    </header>
  );
}

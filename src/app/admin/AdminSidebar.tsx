"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import NextImage from "next/image";
import {
  LayoutDashboard, Users, Radio, Search, BarChart3, Settings, LogOut, ChevronRight, FileText, Globe, Menu, X
} from "lucide-react";

export default function AdminSidebar({ username }: { username: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/users", icon: Users, label: "Utilizadores" },
    { href: "/admin/lives", icon: Radio, label: "Lives" },
    { href: "/admin/marketplace", icon: Globe, label: "Marketplace" },
    { href: "/admin/paid-features", icon: FileText, label: "Funcionalidades" },
    { href: "/admin/seo", icon: Search, label: "SEO Manager" },
    { href: "/admin/stats", icon: BarChart3, label: "Estatísticas" },
    { href: "/admin/content", icon: FileText, label: "Conteúdo" },
    { href: "/admin/settings", icon: Settings, label: "Configurações" },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 lg:hidden"
        style={{ background: "#0f0f13", borderBottom: "1px solid #2a2a33" }}>
        <Link href="/admin" className="flex items-center gap-2">
          <NextImage src="/logo-40.png" alt="NhovaX" width={28} height={28} className="rounded-lg" />
          <span className="text-lg font-bold">
            <span style={{ color: "#2563eb" }}>N</span>
            <span className="text-white">hovaX</span>
          </span>
        </Link>
        <button onClick={() => setOpen(!open)} className="icon-button text-gray-400 hover:text-white hover:bg-white/5">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside className={`fixed left-0 top-0 h-screen w-64 flex flex-col z-40 transform transition-transform duration-300 ease-out ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:translate-x-0`}
        style={{ background: "#1a1a20", borderRight: "1px solid #2a2a33" }}>
        {/* Logo */}
        <div className="px-6 py-5 border-b flex items-center justify-between lg:justify-start" style={{ borderColor: "#2a2a33" }}>
          <div>
          <Link href="/admin" className="flex items-center gap-3 mb-1">
            <NextImage src="/logo-40.png" alt="NhovaX" width={32} height={32} className="rounded-xl" />
            <span className="text-2xl font-bold">
              <span style={{ color: "#2563eb" }}>N</span>
              <span className="text-white">hovaX</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: "#22c55e" }} />
            <span className="text-xs text-gray-400">Admin Panel</span>
          </div>
        </div>
        <button onClick={() => setOpen(!open)} className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link key={link.href} href={link.href}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active ? "text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
              style={active ? { background: "rgba(37,99,235,0.15)", color: "#fff" } : {}}>
              <div className="flex items-center gap-3">
                <Icon size={18} style={active ? { color: "#2563eb" } : {}} />
                <span>{link.label}</span>
              </div>
              {active && <ChevronRight size={14} style={{ color: "#2563eb" }} />}
            </Link>
          );
        })}
      </nav>

      {/* Go to site */}
      <div className="px-3 pb-2">
        <Link href="/home"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
          <Globe size={18} />
          <span>Ver plataforma</span>
        </Link>
      </div>

      {/* Footer */}
      <div className="p-4 border-t" style={{ borderColor: "#2a2a33" }}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white"
            style={{ background: "linear-gradient(135deg, #2563eb, #7c3aed)" }}>
            A
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Admin NhovaX</p>
            <p className="text-gray-500 text-xs">@{username}</p>
          </div>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all">
          <LogOut size={16} />
          <span>Terminar sessão</span>
        </button>
      </div>
    </aside>
    </>
  );
}

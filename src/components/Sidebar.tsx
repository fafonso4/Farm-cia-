"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home, Compass, Radio, Users, MessageCircle, Bell, User, MoreHorizontal,
  Bookmark, ShoppingBag, Calendar, Flag, Plus, Settings, LogOut, Crown, TrendingUp, Gift, BarChart3
} from "lucide-react";
import { useState, useEffect } from "react";
import NextImage from 'next/image';

interface SidebarProps {
  user?: {
    id: number;
    name: string;
    username: string;
    avatar?: string | null;
    role: string;
    isCreator?: boolean | null;
    isVerified?: boolean | null;
  } | null;
}

export default function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const ANIM_DURATION = 320; // ms
  const ANIM_EASING = 'cubic-bezier(0.22,1,0.36,1)'; // nice ease-out curve

  const [showMore, setShowMore] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [panelVisible, setPanelVisible] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  // Toggle from other components (TopBar) by dispatching a CustomEvent 'toggle-mobile-sidebar'
  useEffect(() => {
    const handler = () => setMobileOpen((v) => !v);
    window.addEventListener('toggle-mobile-sidebar', handler as EventListener);
    return () => window.removeEventListener('toggle-mobile-sidebar', handler as EventListener);
  }, []);

  // Drive panelVisible for mount/unmount animation
  useEffect(() => {
    if (mobileOpen) {
      setPanelVisible(true);
    } else {
      // when closing, wait for animation then unmount
      const t = setTimeout(() => setPanelVisible(false), ANIM_DURATION + 20);
      return () => clearTimeout(t);
    }
  }, [mobileOpen]);

  const mainLinks = [
    { href: '/home', icon: Home, label: 'Início' },
    { href: '/explore', icon: Compass, label: 'Explorar' },
    { href: '/live', icon: Radio, label: 'Lives', badge: true },
    { href: '/messages', icon: MessageCircle, label: 'Mensagens' },
    { href: '/notifications', icon: Bell, label: 'Notificações' },
  ];

  const creatorLinks = user?.isCreator ? [
    { href: '/creator/studio', icon: Crown, label: 'Estúdio' },
  ] : [];

  const moreLinks = [
    { href: '/bookmarks', icon: Bookmark, label: 'Bookmarks' },
  ];

  const shortcuts = [
    { name: 'Marketplace', icon: <ShoppingBag size={14} />, color: '#2563eb' },
    { name: 'Eventos', icon: <Calendar size={14} />, color: '#7c3aed' },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 flex items-center justify-between">
          <Link href="/home" className="flex items-center gap-2">
          <NextImage src="/logo-40.png" alt="NhovaX" width={36} height={36} className="rounded-xl" />
          <span className="text-2xl font-bold">
            <span style={{ color: "#2563eb" }}>N</span>
            <span className="text-white">hovaX</span>
          </span>
        </Link>
        {user?.role === "admin" && (
          <Link href="/admin" className="text-xs px-2 py-1 rounded-full font-medium"
            style={{ background: "rgba(37,99,235,0.2)", color: "#2563eb", border: "1px solid rgba(37,99,235,0.3)" }}>
            Admin
          </Link>
        )}
      </div>

      <div className="flex-1 px-3 pb-4 overflow-y-auto">
        <nav className="space-y-1">
          {mainLinks.map((link) => {
            const Icon = link.icon as any;
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active ? "text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
                style={active ? { background: "rgba(37,99,235,0.15)", color: "#fff" } : {}}>
                <div className="flex items-center gap-3">
                  <Icon size={20} style={active ? { color: "#2563eb" } : {}} />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold text-white"
                    style={{ background: "#ef4444" }}>LIVE</span>
                )}
              </Link>
            );
          })}
        </nav>

        {user?.isCreator && (
          <div className="mt-6">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">CRIADOR</p>
            <nav className="space-y-1">
              {creatorLinks.map((link) => {
                const Icon = link.icon as any;
                const active = pathname === link.href;
                return (
                  <Link key={link.href} href={link.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      active ? "text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                    style={active ? { background: "rgba(124,58,237,0.15)" } : {}}>
                    <Icon size={20} style={active ? { color: "#7c3aed" } : {}} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}

        <div className="mt-4">
          <button onClick={() => setShowMore(!showMore)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all w-full">
            <MoreHorizontal size={20} />
            <span>Ver mais</span>
          </button>
          {showMore && (
            <nav className="space-y-1 mt-1">
              {moreLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                  <link.icon size={18} />
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>
          )}
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">Atalhos</p>
          <nav className="space-y-1">
            {shortcuts.map((s) => (
              <button key={s.name}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all w-full">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm"
                  style={{ background: s.color + "33" }}>
                  {s.icon}
                </div>
                <span>{s.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {!user?.isCreator && (
          <div className="mt-6 p-4 rounded-xl" style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" }}>
            <p className="text-white text-sm font-semibold mb-1">Seja um criador no NhovaX</p>
            <p className="text-gray-400 text-xs mb-3">Crie, conecte e monetize.</p>
            <Link href="/become-creator"
              className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-sm font-semibold text-white transition-all"
              style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}>
              <Plus size={16} />
              Começar agora
            </Link>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t" style={{ borderColor: "#2a2a33" }}>
        {user ? (
          <>
            <div className="flex items-center gap-3 mb-3">
              <NextImage src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff&size=64`}
                alt={user.name} width={40} height={40} className="w-10 h-10 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <p className="text-white text-sm font-semibold truncate">{user.name}</p>
                  {user.isVerified && <span className="text-blue-400 text-xs">✓</span>}
                </div>
                <p className="text-gray-500 text-xs truncate">@{user.username}</p>
              </div>
            </div>
            <button onClick={handleLogout}
              className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all">
              <LogOut size={16} />
              <span>Terminar sessão</span>
            </button>
          </>
        ) : (
          <div className="flex flex-col gap-2">
            <Link href="/login" className="w-full text-center py-2 rounded-xl bg-white text-black font-semibold">Iniciar sessão</Link>
            <Link href="/register" className="w-full text-center py-2 rounded-xl border border-white text-white">Registar</Link>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-72 flex-col overflow-y-auto z-40"
        style={{ background: "#1a1a20", borderRight: "1px solid #2a2a33" }}>
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden pointer-events-auto">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div
            className="absolute left-0 top-0 h-full w-72"
            style={{
              background: '#1a1a20',
              borderRight: '1px solid #2a2a33',
              transform: panelVisible ? 'translateX(0%)' : 'translateX(-100%)',
              transition: `transform ${ANIM_DURATION}ms ${ANIM_EASING}`,
              willChange: 'transform'
            }}
          >
            {/** Keep mounted until panelVisible is false after animation when closing */}
            {panelVisible && sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}

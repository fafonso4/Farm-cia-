"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Radio, Plus, MessageCircle, User } from "lucide-react";

export default function MobileNav() {
  const pathname = usePathname();

  const links = [
    { href: "/home", icon: Home, label: "Início" },
    { href: "/live", icon: Radio, label: "Live" },
    { href: "/create-post", icon: Plus, label: "", isCreate: true },
    { href: "/messages", icon: MessageCircle, label: "Chat" },
    { href: "/profile", icon: User, label: "Perfil" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-4 py-2 lg:hidden"
      style={{ background: "#1a1a20", borderTop: "1px solid #2a2a33" }}>
      {links.map((link) => {
        const Icon = link.icon;
        const active = pathname === link.href;
        if (link.isCreate) {
          return (
            <Link key={link.href} href={link.href}
              className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
              style={{ background: "linear-gradient(135deg, #2563eb, #7c3aed)" }}>
              <Icon size={22} className="text-white" />
            </Link>
          );
        }
        return (
          <Link key={link.href} href={link.href}
            className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all ${
              active ? "text-white" : "text-gray-500"
            }`}>
            <Icon size={22} style={active ? { color: "#2563eb" } : {}} />
            {link.label && <span className="text-xs">{link.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

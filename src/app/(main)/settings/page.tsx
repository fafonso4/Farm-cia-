"use client";
import { useState } from "react";
import { ChevronRight, User, Shield, Eye, Bell, Settings, HelpCircle, AlertTriangle, LogOut, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const SECTIONS = [
  {
    title: "Conta",
    items: [
      { icon: User, label: "Informações da conta", desc: "Edita o teu perfil e informações pessoais", href: "/profile" },
      { icon: Shield, label: "Segurança", desc: "Palavra-passe, 2FA e sessões ativas" },
      { icon: Eye, label: "Privacidade", desc: "Controla quem vê o teu conteúdo" },
      { icon: Bell, label: "Notificações", desc: "Gerencia as tuas preferências" },
      { icon: Settings, label: "Preferências", desc: "Idioma, tema e outras opções" },
    ],
  },
  {
    title: "Suporte",
    items: [
      { icon: HelpCircle, label: "Centro de Ajuda", desc: "Encontra respostas e ajuda" },
      { icon: AlertTriangle, label: "Reportar um problema", desc: "Reporta bugs ou comportamentos" },
    ],
  },
];

export default function SettingsPage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [twoFactor, setTwoFactor] = useState(false);
  const [notifications, setNotifications] = useState({
    likes: true,
    comments: true,
    follows: true,
    messages: true,
    lives: false,
  });
  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    showOnline: true,
    allowMessages: true,
  });

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => router.back()} className="text-gray-400 hover:text-white">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-white font-bold text-xl">Definições</h1>
      </div>

      {SECTIONS.map((section) => (
        <div key={section.title} className="mb-4">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider px-1 mb-2">{section.title}</p>
          <div className="card overflow-hidden">
            {section.items.map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={item.label}
                  onClick={() => setActiveSection(activeSection === item.label ? null : item.label)}
                  className={`w-full flex items-center gap-4 px-4 py-4 hover:bg-white/5 transition-all text-left ${
                    i < section.items.length - 1 ? "border-b" : ""
                  }`}
                  style={{ borderColor: "#2a2a33" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "#2a2a33" }}>
                    <Icon size={18} className="text-gray-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{item.label}</p>
                    <p className="text-gray-500 text-xs">{item.desc}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-500" />
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Security expanded */}
      <div className="card p-4 mb-4">
        <h3 className="text-white font-semibold mb-4">Verificação em duas etapas</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white text-sm">Autenticação 2FA</p>
            <p className="text-gray-400 text-xs">Protege a tua conta com uma camada extra</p>
          </div>
          <button onClick={() => setTwoFactor(!twoFactor)}
            className="w-12 h-6 rounded-full transition-all relative"
            style={{ background: twoFactor ? "#2563eb" : "#2a2a33" }}>
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${twoFactor ? "left-6" : "left-0.5"}`} />
          </button>
        </div>
      </div>

      {/* Notifications settings */}
      <div className="card p-4 mb-4">
        <h3 className="text-white font-semibold mb-4">Notificações</h3>
        <div className="space-y-3">
          {Object.entries(notifications).map(([key, val]) => {
            const labels: Record<string, string> = {
              likes: "Nhoxs nos posts",
              comments: "Comentários",
              follows: "Novos seguidores",
              messages: "Mensagens",
              lives: "Lives dos que sigo",
            };
            return (
              <div key={key} className="flex items-center justify-between py-2 border-b last:border-0"
                style={{ borderColor: "#2a2a33" }}>
                <span className="text-gray-300 text-sm">{labels[key]}</span>
                <button onClick={() => setNotifications({ ...notifications, [key]: !val })}
                  className="w-10 h-5 rounded-full transition-all relative"
                  style={{ background: val ? "#2563eb" : "#2a2a33" }}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${val ? "left-5" : "left-0.5"}`} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Privacy */}
      <div className="card p-4 mb-4">
        <h3 className="text-white font-semibold mb-4">Privacidade</h3>
        <div className="space-y-3">
          {Object.entries(privacy).map(([key, val]) => {
            const labels: Record<string, string> = {
              profilePublic: "Perfil público",
              showOnline: "Mostrar estado online",
              allowMessages: "Permitir mensagens de todos",
            };
            return (
              <div key={key} className="flex items-center justify-between py-2 border-b last:border-0"
                style={{ borderColor: "#2a2a33" }}>
                <span className="text-gray-300 text-sm">{labels[key]}</span>
                <button onClick={() => setPrivacy({ ...privacy, [key]: !val })}
                  className="w-10 h-5 rounded-full transition-all relative"
                  style={{ background: val ? "#2563eb" : "#2a2a33" }}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${val ? "left-5" : "left-0.5"}`} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Logout */}
      <button onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all"
        style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.2)" }}>
        <LogOut size={18} />
        Terminar sessão
      </button>
    </div>
  );
}

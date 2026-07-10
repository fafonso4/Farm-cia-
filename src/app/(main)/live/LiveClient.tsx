"use client";
import { useState } from "react";
import { Heart, Share2, MoreVertical, ThumbsUp, MessageCircle, Users, Radio, Clipboard } from "lucide-react";
import NextImage from 'next/image';
import Link from "next/link";

interface LiveStream {
  id: number;
  title: string;
  status: string | null;
  viewersCount: number | null;
  likesCount: number | null;
  category: string | null;
  language: string | null;
  startedAt: Date | null;
  user: { id: number; name: string; username: string; avatar: string | null; isVerified: boolean | null };
}

interface Story {
  id: number;
  isLive: boolean | null;
  user: { id: number; name: string; username: string; avatar: string | null };
}

interface CurrentUser {
  id: number;
  name: string;
  username: string;
  avatar: string | null;
}

const CHAT_MESSAGES = [
  { user: "Patrícia Alves", msg: "manda salvee! 👋", color: "#7c3aed" },
  { user: "João Silva", msg: "Essa live tá demais! 🔥", color: "#2563eb" },
  { user: "Lucas Lima", msg: "Muito bom conteúdo! 👏", color: "#22c55e" },
  { user: "Mariana Costa", msg: "❤️ Enviou R$ 50,00", color: "#ef4444", isGift: true },
  { user: "Gabriel Torres", msg: "😂😂😂😂", color: "#f59e0b" },
  { user: "Fernanda Souza", msg: "Que energia boa! ✨", color: "#7c3aed" },
];

export default function LiveClient({ liveStreams, stories, currentUser }: {
  liveStreams: LiveStream[];
  stories: Story[];
  currentUser?: CurrentUser | null;
}) {
  const [selectedLive, setSelectedLive] = useState(liveStreams.find(l => l.status === "live") || liveStreams[0]);
  const [chatMsg, setChatMsg] = useState("");
  const [isFollowing, setIsFollowing] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showGifts, setShowGifts] = useState(false);
  const [activeTab, setActiveTab] = useState("Para Ti");

  const tabs = ["Para Ti", "Gaming", "Música", "Talk", "Educação"];

  const formatNum = (n: number | null) => {
    if (!n) return "0";
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toString();
  };

  const gifts = [
    { name: "Coração", emoji: "❤️", price: 10 },
    { name: "Rosa", emoji: "🌹", price: 25 },
    { name: "Fogo", emoji: "🔥", price: 50 },
    { name: "Café", emoji: "☕", price: 75 },
    { name: "Microfone", emoji: "🎤", price: 100 },
    { name: "Rocket", emoji: "🚀", price: 250 },
    { name: "Carro Esportivo", emoji: "🚗", price: 500 },
    { name: "Diamante", emoji: "💎", price: 1000 },
    { name: "Castelo", emoji: "🏰", price: 2000 },
  ];

  if (!selectedLive) return (
    <div className="flex items-center justify-center h-96">
      <p className="text-gray-400">Nenhuma live disponível</p>
    </div>
  );

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Live tabs */}
      <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "#2a2a33" }}>
        {tabs.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeTab === tab ? "text-white" : "text-gray-400 hover:text-white"
            }`}
            style={activeTab === tab ? { background: "rgba(37,99,235,0.2)", color: "#2563eb" } : {}}>
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 flex gap-0 overflow-hidden">
        {/* Left - Lives list */}
        <div className="hidden lg:flex flex-col w-64 border-r overflow-y-auto" style={{ borderColor: "#2a2a33" }}>
          {/* Stories */}
          <div className="p-3 border-b" style={{ borderColor: "#2a2a33" }}>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {stories.map((story) => (
                <div key={story.id} className="flex-shrink-0 flex flex-col items-center gap-1 cursor-pointer">
                    <div className={`w-12 h-12 rounded-full border-2 overflow-hidden ${story.isLive ? "border-red-500" : "border-blue-500"}`}>
                    <NextImage src={story.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(story.user.name)}&background=7c3aed&color=fff`}
                      alt="" width={48} height={48} className="w-full h-full object-cover" style={{ height: 'auto' }} unoptimized />
                  </div>
                  <span className="text-gray-400 text-xs truncate w-12 text-center">{story.user.name.split(" ")[0]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Post input */}
          <div className="p-3 border-b" style={{ borderColor: "#2a2a33" }}>
            <div className="flex gap-2 items-center px-3 py-2 rounded-xl text-gray-500 text-sm cursor-pointer hover:bg-white/5"
              style={{ background: "#0f0f13", border: "1px solid #2a2a33" }}>
              <NextImage src={currentUser?.avatar || `https://ui-avatars.com/api/?name=U&background=2563eb&color=fff`}
                alt="" width={24} height={24} className="w-6 h-6 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
              <span>O que pensas?</span>
            </div>
            <div className="flex gap-2 mt-2">
              {[
                { label: "Live", color: "#ef4444", icon: "📡" },
                { label: "Foto", color: "#22c55e", icon: "📷" },
                { label: "Sala", color: "#7c3aed", icon: "🏠" },
              ].map((btn) => (
                <button key={btn.label} className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:bg-white/5 transition-all">
                  <span>{btn.icon}</span>
                  <span>{btn.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Live list */}
          <div className="flex-1 overflow-y-auto">
            {liveStreams.filter(l => l.status === "live").map((live) => (
              <button key={live.id} onClick={() => setSelectedLive(live)}
                className={`w-full p-3 flex items-start gap-3 hover:bg-white/5 transition-all ${selectedLive.id === live.id ? "bg-white/5" : ""}`}>
                <div className="relative flex-shrink-0">
                  <NextImage src={live.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(live.user.name)}&background=7c3aed&color=fff`}
                    alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full" style={{ background: "#ef4444" }} />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{live.user.name}</p>
                  <p className="text-gray-400 text-xs truncate">{live.title}</p>
                  <div className="flex items-center gap-1 text-gray-500 text-xs mt-0.5">
                    <span>👁</span>
                    <span>{formatNum(live.viewersCount)}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Center - Main live */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Video */}
          <div className="relative flex-1 max-h-96 lg:max-h-none" style={{ background: "#000" }}>
            <div className="absolute inset-0 flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0a0a1e 100%)" }}>
              <div className="text-center">
                <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden border-4"
                    style={{ borderColor: "#ef4444" }}>
                    <NextImage src={selectedLive.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedLive.user.name)}&background=7c3aed&color=fff`}
                      alt="" width={128} height={128} className="w-full h-full object-cover" style={{ height: 'auto' }} unoptimized />
                </div>
                <p className="text-white font-bold text-xl">{selectedLive.user.name}</p>
                {selectedLive.status === "live" && (
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <span className="text-xs px-2 py-0.5 rounded font-bold text-white" style={{ background: "#ef4444" }}>LIVE</span>
                    <span className="text-gray-300 text-sm">👁 {formatNum(selectedLive.viewersCount)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Top controls */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              {selectedLive.status === "live" && (
                <>
                  <span className="text-xs px-2 py-1 rounded font-bold text-white" style={{ background: "#ef4444" }}>LIVE</span>
                  <span className="text-white text-sm flex items-center gap-1">
                    <span>👁</span> {formatNum(selectedLive.viewersCount)}
                  </span>
                </>
              )}
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-xl text-white text-sm font-medium flex items-center gap-2"
                style={{ background: "rgba(0,0,0,0.5)" }}>
                <Share2 size={14} />
                Partilhar
              </button>
              <button className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "rgba(0,0,0,0.5)" }}>
                <MoreVertical size={16} className="text-white" />
              </button>
            </div>

            {/* Right sidebar emojis */}
            <div className="absolute right-4 bottom-20 flex flex-col gap-2">
              <button onClick={() => setShowGifts(true)} className="flex flex-col items-center gap-0.5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: "rgba(0,0,0,0.5)" }}>
                  🎁
                </div>
              </button>
              <button className="flex flex-col items-center gap-0.5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: "rgba(0,0,0,0.5)" }}>
                  ❤️
                </div>
              </button>
            </div>
          </div>

          {/* Stream info */}
          <div className="p-4" style={{ background: "#1a1a20", borderTop: "1px solid #2a2a33" }}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                  <NextImage src={selectedLive.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedLive.user.name)}&background=7c3aed&color=fff`}
                    alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-white font-semibold">{selectedLive.user.name}</span>
                    {selectedLive.user.isVerified && <span className="text-blue-400 text-sm">✓</span>}
                  </div>
                  <p className="text-gray-400 text-sm">{selectedLive.title}</p>
                  <div className="flex gap-2 mt-1">
                    {selectedLive.category && (
                      <span className="text-xs px-2 py-0.5 rounded-full text-gray-400" style={{ background: "#2a2a33" }}>{selectedLive.category}</span>
                    )}
                    {selectedLive.language && (
                      <span className="text-xs px-2 py-0.5 rounded-full text-gray-400" style={{ background: "#2a2a33" }}>{selectedLive.language}</span>
                    )}
                  </div>
                </div>
              </div>
              <button onClick={() => setIsFollowing(!isFollowing)}
                className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                style={isFollowing ? { background: "#2a2a33", color: "#fff" } : { background: "#7c3aed", color: "#fff" }}>
                {isFollowing ? "A Seguir" : "+ Seguir"}
              </button>
            </div>

            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1 text-gray-400 text-sm">
                <span>👥</span> <span>{formatNum(selectedLive.viewersCount)}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-400 text-sm">
                <Heart size={14} /> <span>{formatNum(selectedLive.likesCount)}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-400 text-sm">
                <MessageCircle size={14} /> <span>128</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 mt-3">
              {[
                { label: "Curtir", icon: "👍" },
                { label: "Reagir", icon: "😊" },
                { label: "Inscrever-se", icon: "🔔" },
                { label: "Clipes", icon: "✂️" },
                { label: "Apoiar", icon: "❤️", isMain: true, action: () => setShowSupport(true) },
              ].map((btn) => (
                <button key={btn.label}
                  onClick={btn.action}
                  className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-xl text-xs transition-all ${
                    btn.isMain ? "text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                  style={btn.isMain ? { background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.4)" } : {}}>
                  <span>{btn.icon}</span>
                  <span>{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right - Chat */}
        <div className="hidden xl:flex flex-col w-72 border-l" style={{ borderColor: "#2a2a33" }}>
          <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: "#2a2a33" }}>
            <h3 className="text-white font-semibold text-sm">Chat ao vivo</h3>
            <button className="text-gray-500 hover:text-gray-300">✕</button>
          </div>

          {/* Top chatters */}
          <div className="p-3 border-b" style={{ borderColor: "#2a2a33" }}>
            <div className="flex gap-3 justify-center">
              {[
                { name: "Lucas", emoji: "🥇", amount: 500, pos: 1 },
                { name: "Mariana", emoji: "🥈", amount: 250, pos: 2 },
                { name: "João", emoji: "🥉", amount: 150, pos: 3 },
              ].map((chatter) => (
                <div key={chatter.name} className={`flex flex-col items-center gap-1 ${chatter.pos === 1 ? "order-2" : chatter.pos === 2 ? "order-1" : "order-3"}`}>
                  <div className={`w-10 h-10 rounded-full border-2 overflow-hidden ${chatter.pos === 1 ? "border-yellow-400 w-12 h-12" : "border-gray-400"}`}
                    style={{ background: "#7c3aed" }}>
                    <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">
                      {chatter.name[0]}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">{chatter.name}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400 text-xs">❤️</span>
                    <span className="text-xs text-gray-400">{chatter.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {CHAT_MESSAGES.map((msg, i) => (
              <div key={i} className={`${msg.isGift ? "rounded-xl p-2" : ""}`}
                style={msg.isGift ? { background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" } : {}}>
                <span className="text-sm font-semibold" style={{ color: msg.color }}>{msg.user} </span>
                <span className="text-gray-300 text-sm">{msg.msg}</span>
              </div>
            ))}
          </div>

          {/* Chat input */}
          <div className="p-3 border-t" style={{ borderColor: "#2a2a33" }}>
            <div className="flex gap-2">
              <input
                type="text"
                value={chatMsg}
                onChange={(e) => setChatMsg(e.target.value)}
                placeholder="Digite uma mensagem..."
                className="flex-1 px-3 py-2 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
                style={{ background: "#0f0f13", border: "1px solid #2a2a33" }}
              />
              <button className="p-2 rounded-xl text-gray-400 hover:text-white transition-all">😊</button>
              <button className="p-2 rounded-xl text-gray-400 hover:text-white transition-all">❤️</button>
            </div>
          </div>
        </div>
      </div>

      {/* Support Modal */}
      {showSupport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.8)" }}>
          <div className="w-full max-w-md rounded-2xl p-6" style={{ background: "#1e1e26", border: "1px solid #2a2a33" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold text-lg">Apoiar criador</h3>
              <button onClick={() => setShowSupport(false)} className="text-gray-400 hover:text-white">✕</button>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <NextImage src={selectedLive.user.avatar || ""} alt="" width={48} height={48} className="w-12 h-12 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
              <div>
                <div className="flex items-center gap-1">
                  <p className="text-white font-semibold">{selectedLive.user.name}</p>
                  {selectedLive.user.isVerified && <span className="text-blue-400 text-xs">✓</span>}
                </div>
                <p className="text-gray-400 text-xs">Criadora de conteúdo</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">Apoie o meu trabalho e me ajude a continuar fazendo lives cada vez melhores! 💜</p>
            <p className="text-white font-semibold mb-3">Enviar apoio</p>
            <div className="flex gap-2 flex-wrap mb-4">
              {["R$ 5", "R$ 10", "R$ 20", "R$ 50", "Outro"].map((amount) => (
                <button key={amount} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  amount === "R$ 20" ? "text-white border-blue-500" : "text-gray-400 border-gray-600 hover:border-gray-400"
                }`}
                  style={amount === "R$ 20" ? { background: "rgba(37,99,235,0.2)" } : {}}>
                  {amount}
                </button>
              ))}
            </div>
            <textarea placeholder="Mensagem (opcional)" rows={3}
              className="input-field mb-4 resize-none" />
            <button onClick={() => setShowSupport(false)}
              className="w-full py-3 rounded-xl text-white font-bold transition-all"
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
              Enviar R$ 20,00
            </button>
          </div>
        </div>
      )}

      {/* Gifts Modal */}
      {showGifts && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.8)" }}>
          <div className="w-full max-w-md rounded-2xl p-6" style={{ background: "#1e1e26", border: "1px solid #2a2a33" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold text-lg">Presentes</h3>
              <div className="flex items-center gap-2">
                <span className="text-yellow-400">🪙 1.250</span>
                <button onClick={() => setShowGifts(false)} className="text-gray-400 hover:text-white ml-2">✕</button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {gifts.map((gift) => (
                <button key={gift.name} className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white/5 transition-all">
                  <span className="text-3xl">{gift.emoji}</span>
                  <span className="text-white text-xs font-medium">{gift.name}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-purple-400 text-xs">💜 {gift.price}</span>
                  </div>
                </button>
              ))}
            </div>
            <button className="w-full py-3 rounded-xl text-white font-bold"
              style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}
              onClick={() => setShowGifts(false)}>
              Enviar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

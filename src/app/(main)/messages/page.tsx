"use client";
import { useState, useEffect } from "react";
import { Search, Edit2, Send, Smile, Image as LucideImage, Phone, Video, MoreVertical } from "lucide-react";
import NextImage from 'next/image';

const MOCK_CONVERSATIONS = [
  { id: 1, name: "Mariana Costa", username: "marianacosta", avatar: null, lastMsg: "Typing...", time: "10:30", unread: 0, online: true, isTyping: true },
  { id: 2, name: "João Silva", username: "joaosilva", avatar: null, lastMsg: "E ai, tudo certo?", time: "10:28", unread: 2, online: true, isTyping: false },
  { id: 3, name: "Lucas Lima", username: "lucaslima", avatar: null, lastMsg: "Enviou uma foto", time: "10:15", unread: 0, online: true, isTyping: false },
  { id: 4, name: "Patrícia Alves", username: "patriciaalves", avatar: null, lastMsg: "Vamos nessa! 🎉", time: "09:50", unread: 0, online: false, isTyping: false },
  { id: 5, name: "Gabriela Torres", username: "gabrielatorres", avatar: null, lastMsg: "Até mais!", time: "09:32", unread: 0, online: false, isTyping: false },
];

const MOCK_MESSAGES = [
  { id: 1, senderId: 2, text: "Olá! Tudo bem?", time: "10:20" },
  { id: 2, senderId: 1, text: "Tudo ótimo! E contigo?", time: "10:21" },
  { id: 3, senderId: 2, text: "Também! Conseguiste ver a live da Ana Clara?", time: "10:25" },
  { id: 4, senderId: 1, text: "Sim! Foi incrível 🔥", time: "10:27" },
  { id: 5, senderId: 2, text: "E ai, tudo certo?", time: "10:28" },
];

export default function MessagesPage() {
  const [selected, setSelected] = useState<typeof MOCK_CONVERSATIONS[0] | null>(null);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("Primary");
  const [search, setSearch] = useState("");

  const tabs = ["Primary", "Groups", "Requests"];

  const avatarUrl = (name: string, color?: string) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${color || "2563eb"}&color=fff&size=64`;

  const colors = ["7c3aed", "2563eb", "22c55e", "ef4444", "f59e0b"];

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Conversations list */}
      <div className={`${selected ? "hidden lg:flex" : "flex"} flex-col w-full lg:w-80 border-r`}
        style={{ borderColor: "#2a2a33", background: "#1a1a20" }}>
        <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: "#2a2a33" }}>
          <h2 className="text-white font-bold text-lg">Mensagens</h2>
          <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-all">
            <Edit2 size={18} />
          </button>
        </div>

        <div className="px-4 py-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="text" placeholder="Pesquisar mensagens" value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-4 py-2 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
              style={{ background: "#0f0f13", border: "1px solid #2a2a33" }} />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 px-4 mb-3">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === tab ? "text-white" : "text-gray-400 hover:text-white"
              }`}
              style={activeTab === tab ? { background: "rgba(37,99,235,0.2)", color: "#2563eb" } : {}}>
              {tab}
              {tab === "Primary" && <span className="ml-1 text-xs px-1.5 rounded-full text-white" style={{ background: "#2563eb" }}>12</span>}
            </button>
          ))}
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {MOCK_CONVERSATIONS.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).map((conv, i) => (
            <button key={conv.id} onClick={() => setSelected(conv)}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-all text-left ${
                selected?.id === conv.id ? "bg-white/5" : ""
              }`}>
                <div className="relative flex-shrink-0">
                <NextImage src={avatarUrl(conv.name, colors[i % colors.length])} alt=""
                  width={48} height={48} className="w-12 h-12 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
                {conv.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2"
                    style={{ background: "#22c55e", borderColor: "#1a1a20" }} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm font-semibold truncate">{conv.name}</span>
                  <span className="text-gray-500 text-xs flex-shrink-0 ml-2">{conv.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs truncate ${conv.isTyping ? "italic" : "text-gray-400"}`}
                    style={conv.isTyping ? { color: "#22c55e" } : {}}>
                    {conv.lastMsg}
                  </span>
                  {conv.unread > 0 && (
                    <span className="text-xs px-1.5 py-0.5 rounded-full text-white flex-shrink-0 ml-2"
                      style={{ background: "#2563eb" }}>{conv.unread}</span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat window */}
      {selected ? (
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "#2a2a33" }}>
            <div className="flex items-center gap-3">
              <button onClick={() => setSelected(null)} className="lg:hidden text-gray-400 hover:text-white mr-2">←</button>
              <div className="relative">
                <NextImage src={avatarUrl(selected.name)} alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover" style={{ height: 'auto' }} unoptimized />
                {selected.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                    style={{ background: "#22c55e", borderColor: "#1a1a20" }} />
                )}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{selected.name}</p>
                <p className="text-green-400 text-xs">{selected.isTyping ? "A escrever..." : selected.online ? "Online" : "Offline"}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-all">
                <Phone size={16} />
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-all">
                <Video size={16} />
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-all">
                <MoreVertical size={16} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {MOCK_MESSAGES.map((msg) => {
              const isOwn = msg.senderId === 1;
              return (
                <div key={msg.id} className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-xs lg:max-w-sm xl:max-w-md px-4 py-2.5 rounded-2xl text-sm ${
                    isOwn ? "text-white rounded-br-md" : "text-white rounded-bl-md"
                  }`}
                    style={{ background: isOwn ? "#2563eb" : "#2a2a33" }}>
                    <p>{msg.text}</p>
                    <p className={`text-xs mt-1 ${isOwn ? "text-blue-200" : "text-gray-500"}`}>{msg.time}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input */}
          <div className="p-4 border-t" style={{ borderColor: "#2a2a33" }}>
            <div className="flex items-center gap-3">
              <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-2xl"
                style={{ background: "#2a2a33" }}>
                <input type="text" placeholder="Escreve uma mensagem..." value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 bg-transparent text-white placeholder-gray-500 text-sm outline-none" />
                <button className="text-gray-400 hover:text-white transition-all"><Smile size={18} /></button>
                <button className="text-gray-400 hover:text-white transition-all"><LucideImage size={18} /></button>
              </div>
              <button className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all"
                style={{ background: "linear-gradient(135deg, #2563eb, #7c3aed)" }}>
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden lg:flex flex-1 items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">💬</div>
            <h3 className="text-white font-semibold text-xl mb-2">As tuas mensagens</h3>
            <p className="text-gray-400 text-sm">Seleciona uma conversa para começar</p>
          </div>
        </div>
      )}
    </div>
  );
}

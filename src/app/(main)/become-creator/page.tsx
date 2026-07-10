"use client";
import { useState } from "react";
import { Check, ArrowLeft, ArrowRight, X } from "lucide-react";
import Link from "next/link";

const CREATOR_TYPES = [
  {
    id: "live_creator",
    icon: "📡",
    title: "Criador de Lives",
    desc: "Transmita ao vivo, interaja e recebe doações.",
    color: "#ef4444",
    badge: "LIVE",
  },
  {
    id: "content_creator",
    icon: "▶️",
    title: "Criador de Conteúdo",
    desc: "Publique vídeos, fotos, reels e muito mais.",
    color: "#2563eb",
    badge: null,
  },
  {
    id: "brand",
    icon: "🛍️",
    title: "Empresa / Marca",
    desc: "Promova a sua marca e produtos.",
    color: "#f59e0b",
    badge: null,
  },
];

const BENEFITS = [
  { icon: "🎬", label: "Fazer Lives" },
  { icon: "💰", label: "Receber Doações" },
  { icon: "🎁", label: "Presentes Virtuais" },
  { icon: "📊", label: "Estatísticas Avançadas" },
  { icon: "💳", label: "Monetização" },
  { icon: "✅", label: "Selo de Criador" },
];

const CREATOR_LEVELS = [
  { level: "Bronze", icon: "🥉", price: "200 MZN", desc: "Acesso básico para criadores", color: "#cd7f32" },
  { level: "Prata", icon: "🥈", price: "1.000 seguidores", desc: "Mais visibilidade e ferramentas", color: "#c0c0c0" },
  { level: "Ouro", icon: "🥇", price: "10.000 seguidores", desc: "Recursos avançados e mais ganhos", color: "#ffd700" },
  { level: "Diamante", icon: "💎", price: "100.000 seguidores", desc: "Máximo de benefícios e suporte VIP", color: "#b9f2ff" },
];

export default function BecomeCreatorPage() {
  const [step, setStep] = useState(1); // 1=choose type, 2=payment method, 3=mpesa, 4=success
  const [selectedType, setSelectedType] = useState("");
  const [payMethod, setPayMethod] = useState("");
  const [phone, setPhone] = useState("84 123 4567");
  const [showLevels, setShowLevels] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [timer, setTimer] = useState(295);

  const handlePay = () => {
    if (payMethod === "mpesa") {
      setStep(3);
      // countdown
      const interval = setInterval(() => {
        setTimer((t) => {
          if (t <= 0) { clearInterval(interval); return 0; }
          return t - 1;
        });
      }, 1000);
    }
  };

  const handleConfirm = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep(4);
    }, 2000);
  };

  const formatTimer = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  if (step === 4) {
    return (
      <div className="max-w-md mx-auto px-4 py-12 text-center">
        <div className="card p-8">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: "rgba(34,197,94,0.2)", border: "2px solid #22c55e" }}>
            <Check size={40} style={{ color: "#22c55e" }} />
          </div>
          <h2 className="text-white text-2xl font-bold mb-2">Pagamento de 200 MZN</h2>
          <p className="text-white text-lg mb-1">realizado com sucesso!</p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-green-400 text-sm">✓ Conta de Criador ativada!</span>
          </div>
          <p className="text-gray-300 text-lg font-semibold mb-2">Agora você é um</p>
          <p className="text-2xl font-bold mb-4" style={{ color: "#7c3aed" }}>Criador Verificado</p>
          <div className="text-left space-y-2 mb-6 p-4 rounded-xl" style={{ background: "#0f0f13" }}>
            <p className="text-white font-semibold mb-2">Recursos desbloqueados:</p>
            {["Fazer lives ilimitadas", "Receber doações e presentes", "Estatísticas avançadas", "Monetização habilitada"].map((r) => (
              <div key={r} className="flex items-center gap-2 text-gray-300 text-sm">
                <Check size={14} style={{ color: "#22c55e" }} />
                <span>{r}</span>
              </div>
            ))}
          </div>
          <Link href="/home"
            className="block w-full py-3 rounded-xl text-white font-bold text-center transition-all"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}>
            Ir para o Creator Hub
          </Link>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="max-w-md mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => setStep(2)} className="text-gray-400 hover:text-white">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-white font-bold text-lg">Pagar com M-Pesa</h1>
        </div>

        <div className="card p-6 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ background: "#ef4444" }}>📡</div>
            <div>
              <p className="text-white font-bold text-lg">M-PESA</p>
              <p className="text-gray-400 text-sm">Vodacom</p>
            </div>
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Número</span>
              <div className="flex items-center gap-2">
                <span className="text-white">{phone}</span>
                <button className="text-blue-400 hover:underline text-xs">✏️</button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Nome</span>
              <span className="text-white">Carlos Oliveira</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Valor</span>
              <span className="text-white font-bold">200 MZN</span>
            </div>
          </div>

          <div className="p-4 rounded-xl text-center mb-4" style={{ background: "#0f0f13" }}>
            <p className="text-gray-400 text-sm mb-2">Confirme o pagamento no seu telemóvel M-Pesa</p>
            <div className="text-4xl mb-2">📱</div>
          </div>

          <div className="text-center mb-4">
            <span className="text-gray-400 text-sm">Tempo restante: </span>
            <span className="text-white font-bold">{formatTimer(timer)}</span>
          </div>

          <button onClick={handleConfirm} disabled={processing}
            className="w-full py-3 rounded-xl text-white font-bold transition-all disabled:opacity-50"
            style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
            {processing ? "A processar..." : "Confirmar pagamento"}
          </button>
          <button onClick={() => setStep(2)} className="w-full py-2 rounded-xl text-gray-400 text-sm mt-2 hover:text-white transition-all">
            Cancelar pagamento
          </button>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="max-w-md mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => setStep(1)} className="text-gray-400 hover:text-white">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-white font-bold text-lg">Pagamento da taxa</h1>
        </div>

        <div className="card p-6 mb-4">
          <div className="flex items-center gap-4 p-4 rounded-xl mb-4"
            style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.3)" }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: "rgba(37,99,235,0.2)" }}>
              <Check size={24} style={{ color: "#2563eb" }} />
            </div>
            <div>
              <p className="text-white font-bold">Taxa única de adesão</p>
              <p className="text-2xl font-bold" style={{ color: "#2563eb" }}>200 MZN</p>
              <p className="text-gray-400 text-xs">Acesso vitalício aos recursos de criador.</p>
            </div>
          </div>

          <h3 className="text-white font-semibold mb-3">Escolha a forma de pagamento</h3>
          <div className="space-y-2 mb-4">
            {[
              { id: "mpesa", label: "M-Pesa", sub: "Vodacom", icon: "📱" },
              { id: "emola", label: "e-Mola", sub: "Movitel", icon: "💳" },
              { id: "bank", label: "Transferência Bancária", sub: "Qualquer banco", icon: "🏦" },
            ].map((method) => (
              <button key={method.id} onClick={() => setPayMethod(method.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all text-left ${
                  payMethod === method.id ? "border-blue-500" : "border-gray-700"
                }`}
                style={{ background: "#0f0f13", border: `1px solid ${payMethod === method.id ? "#2563eb" : "#2a2a33"}` }}>
                <span className="text-2xl">{method.icon}</span>
                <div>
                  <p className="text-white font-medium">{method.label}</p>
                  <p className="text-gray-400 text-xs">{method.sub}</p>
                </div>
                {payMethod === method.id && (
                  <Check size={16} className="ml-auto" style={{ color: "#2563eb" }} />
                )}
              </button>
            ))}
          </div>

          <div className="text-center text-gray-500 text-xs mb-3">
            ✅ Pagamento 100% seguro · Processamento instantâneo.
          </div>

          <button onClick={handlePay} disabled={!payMethod}
            className="w-full py-3 rounded-xl text-white font-bold transition-all disabled:opacity-50"
            style={{ background: payMethod ? "linear-gradient(135deg, #2563eb, #1d4ed8)" : "#2a2a33" }}>
            Continuar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <button className="text-gray-400 hover:text-white">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-white font-bold text-xl">Tornar-me Criador</h1>
        <button className="ml-auto text-blue-400 text-sm hover:underline">Saiba mais</button>
      </div>

      {/* Hero */}
      <div className="card p-6 mb-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0a0a1e 100%)" }}>
        <div className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at right, rgba(124,58,237,0.3) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-lg">
          <h2 className="text-white text-2xl font-bold mb-2">
            Transforma a tua paixão em{" "}
            <span style={{ color: "#2563eb" }}>impacto</span> e{" "}
            <span style={{ color: "#7c3aed" }}>rendimento!</span>
          </h2>
          <p className="text-gray-300 text-sm mb-4">
            Pague a taxa única de 200 MZN e desbloqueie recursos exclusivos para criadores de conteúdo e lives.
          </p>
          <button onClick={() => setStep(2)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold transition-all"
            style={{ background: "linear-gradient(135deg, #2563eb, #7c3aed)" }}>
            Começar agora <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Creator types */}
      <h3 className="text-white font-semibold text-lg mb-4">Escolho o tipo de conta de criador</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {CREATOR_TYPES.map((type) => (
          <button key={type.id} onClick={() => setSelectedType(type.id)}
            className={`card p-5 text-left transition-all ${selectedType === type.id ? "ring-2 ring-blue-500" : "hover:border-gray-600"}`}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
              style={{ background: type.color + "33" }}>
              {type.icon}
            </div>
            {type.badge && (
              <span className="text-xs px-2 py-0.5 rounded font-bold text-white mb-2 inline-block"
                style={{ background: type.color }}>{type.badge}</span>
            )}
            <h4 className="text-white font-semibold mb-1">{type.title}</h4>
            <p className="text-gray-400 text-xs">{type.desc}</p>
          </button>
        ))}
      </div>

      {/* Benefits */}
      <div className="card p-6 mb-6">
        <h3 className="text-white font-semibold mb-4">Benefícios de ser criador NhovaX</h3>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {BENEFITS.map((b) => (
            <div key={b.label} className="flex flex-col items-center gap-2 text-center">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: "#2a2a33" }}>
                {b.icon}
              </div>
              <span className="text-gray-400 text-xs">{b.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Levels */}
      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Níveis de Criador</h3>
        </div>
        <div className="space-y-3">
          {CREATOR_LEVELS.map((level) => (
            <div key={level.level} className="flex items-center gap-4 p-4 rounded-xl"
              style={{ background: "#0f0f13", border: `1px solid ${level.color}33` }}>
              <span className="text-3xl">{level.icon}</span>
              <div>
                <p className="font-bold" style={{ color: level.color }}>{level.level}</p>
                <p className="text-gray-400 text-xs">{level.price}</p>
                <p className="text-gray-500 text-xs">{level.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => setStep(2)}
        className="w-full py-4 rounded-xl text-white font-bold text-lg transition-all"
        style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}>
        Começar agora →
      </button>
    </div>
  );
}

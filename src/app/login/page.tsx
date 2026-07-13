"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao iniciar sessão");
      } else {
        if (data.user.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/home");
        }
      }
    } catch {
      setError("Erro de ligação. Tenta novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#0f0f13" }}>
      {/* Left - Hero */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0f0f13 0%, #1a0a2e 50%, #0f0f13 100%)" }}>
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at center, rgba(124,58,237,0.3) 0%, transparent 70%)"
        }} />
        <div className="relative z-10 text-center px-8">
          <div className="mb-8 inline-flex items-center gap-2">
            <span className="text-5xl font-bold">
              <span style={{ color: "#2563eb" }}>N</span>
              <span className="text-white">hovaX</span>
            </span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Bem-vindo de volta! 👋</h2>
          <p className="text-gray-400 text-lg max-w-sm mx-auto">Conecta-te, transmite ao vivo e monetiza o teu conteúdo.</p>
          <div className="mt-10 grid grid-cols-2 gap-4 text-left max-w-sm mx-auto">
            {[
              { icon: "📡", title: "Lives em Tempo Real", desc: "Transmite e interage" },
              { icon: "💰", title: "Monetização", desc: "Ganha com o teu conteúdo" },
              { icon: "👥", title: "Comunidades", desc: "Cria ou junta-te a grupos" },
              { icon: "💬", title: "Mensagens", desc: "Conversa em tempo real" },
            ].map((f) => (
              <div key={f.title} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.05)" }}>
                <div className="text-2xl mb-2">{f.icon}</div>
                <div className="text-white text-sm font-semibold">{f.title}</div>
                <div className="text-gray-500 text-xs">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden text-center mb-8">
            <span className="text-4xl font-bold">
              <span style={{ color: "#2563eb" }}>N</span>
              <span className="text-white">hovaX</span>
            </span>
          </div>

          <div className="rounded-2xl p-8" style={{ background: "#1e1e26", border: "1px solid #2a2a33" }}>
            <h1 className="text-2xl font-bold text-white mb-2">Iniciar sessão</h1>
            <p className="text-gray-400 text-sm mb-8">Entra na tua conta e continua a tua experiência.</p>

            {error && (
              <div className="mb-4 p-3 rounded-xl text-sm text-red-400" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">E-mail ou nome de utilizador</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="exemplo@livehub.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Palavra-passe</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="input-field pr-12"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                    className="absolute right-2 top-1/2 -translate-y-1/2 icon-button text-gray-500 hover:text-gray-300">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)}
                    className="rounded" style={{ accentColor: "#2563eb" }} />
                  <span className="text-sm text-gray-400">Lembrar-me</span>
                </label>
                <Link href="/forgot-password" className="text-sm hover:underline" style={{ color: "#2563eb" }}>
                  Esqueci-me da palavra-passe
                </Link>
              </div>

              <button type="submit" disabled={loading}
                className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50"
                style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
                {loading ? "A entrar..." : "Iniciar sessão"}
              </button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="flex-1 h-px" style={{ background: "#2a2a33" }} />
              <span className="text-gray-500 text-sm">ou continua com</span>
              <div className="flex-1 h-px" style={{ background: "#2a2a33" }} />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "Google", icon: "G", color: "#ea4335" },
                { name: "Facebook", icon: "f", color: "#1877f2" },
                { name: "Apple", icon: "🍎", color: "#ffffff" },
              ].map((p) => (
                <button key={p.name}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white transition-all hover:opacity-80"
                  style={{ background: "#0f0f13", border: "1px solid #2a2a33" }}>
                  <span style={{ color: p.color }}>{p.icon}</span>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>

            <p className="text-center text-gray-500 text-sm mt-6">
              Não tens conta?{" "}
              <Link href="/register" className="font-semibold hover:underline" style={{ color: "#2563eb" }}>
                Regista-te
              </Link>
            </p>

            {/* Demo credentials */}
            <div className="mt-4 p-3 rounded-xl text-xs" style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.2)" }}>
              <p className="text-blue-400 font-semibold mb-1">Credenciais Demo:</p>
              <p className="text-gray-400">Admin: admin@nhovax.com / Admin@NhovaX2024</p>
              <p className="text-gray-400">Demo: demo@nhovax.com / Demo@NhovaX2024</p>
            </div>
          </div>

          <p className="text-center text-gray-600 text-xs mt-6">© 2024 NhovaX. Todos os direitos reservados.</p>
        </div>
      </div>
    </div>
  );
}

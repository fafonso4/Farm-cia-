"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, User, Heart, Lock, ThumbsUp } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", username: "", password: "", confirmPassword: "" });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("As palavras-passe não coincidem");
      return;
    }
    if (!agree) {
      setError("Deves aceitar os Termos de Utilização");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, username: form.username, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao criar conta");
      } else {
        router.push("/home");
      }
    } catch {
      setError("Erro de ligação. Tenta novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#0f0f13" }}>
      {/* Left decorative */}
      <div className="hidden lg:flex flex-col items-center justify-center w-72 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #1a0a2e 0%, #0a0a1e 100%)" }}>
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at center, rgba(124,58,237,0.4) 0%, transparent 70%)"
        }} />
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.3)" }}>
            <User size={28} style={{ color: "#2563eb" }} />
          </div>
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.3)" }}>
            <Heart size={28} style={{ color: "#ef4444" }} />
          </div>
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.3)" }}>
            <Lock size={28} style={{ color: "#2563eb" }} />
          </div>
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.3)" }}>
            <ThumbsUp size={28} style={{ color: "#ef4444" }} />
          </div>
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.3)" }}>
            <Heart size={28} style={{ color: "#ef4444" }} />
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <span className="text-3xl font-bold">
              <span style={{ color: "#2563eb" }}>N</span>
              <span className="text-white">hovaX</span>
            </span>
          </div>

          <div className="rounded-2xl p-8" style={{ background: "#1e1e26", border: "1px solid #2a2a33" }}>
            <h1 className="text-2xl font-bold text-white mb-1">Criar conta ✨</h1>
            <p className="text-gray-400 text-sm mb-6">Preenche os dados abaixo para começares.</p>

            {error && (
              <div className="mb-4 p-3 rounded-xl text-sm text-red-400" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Nome completo</label>
                <input type="text" className="input-field" placeholder="O teu nome completo"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">E-mail</label>
                <input type="email" className="input-field" placeholder="exemplo@nhovax.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Nome de utilizador</label>
                <input type="text" className="input-field" placeholder="@teuusuario"
                  value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Palavra-passe</label>
                <div className="relative">
                  <input type={showPass ? "text" : "password"} className="input-field pr-12" placeholder="••••••••"
                    value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Confirmar palavra-passe</label>
                <div className="relative">
                  <input type={showConfirm ? "text" : "password"} className="input-field pr-12" placeholder="••••••••"
                    value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)}
                  className="mt-0.5" style={{ accentColor: "#2563eb" }} />
                <span className="text-sm text-gray-400">
                  Concordo com os{" "}
                  <Link href="/terms" className="hover:underline" style={{ color: "#2563eb" }}>Termos de Utilização</Link>
                  {" "}e a{" "}
                  <Link href="/privacy" className="hover:underline" style={{ color: "#2563eb" }}>Política de Privacidade</Link>
                </span>
              </label>

              <button type="submit" disabled={loading}
                className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50"
                style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}>
                {loading ? "A criar conta..." : "Registar"}
              </button>
            </form>

            <p className="text-center text-gray-500 text-sm mt-4">
              Já tens conta?{" "}
              <Link href="/login" className="font-semibold hover:underline" style={{ color: "#2563eb" }}>
                Inicia sessão
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

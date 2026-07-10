"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Key } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#0f0f13" }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <span className="text-3xl font-bold">
            <span style={{ color: "#2563eb" }}>N</span>
            <span className="text-white">hovaX</span>
          </span>
        </div>

        <div className="card p-8">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/login" className="text-gray-400 hover:text-white"><ArrowLeft size={20} /></Link>
          </div>

          {!sent ? (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.3)" }}>
                  <Key size={28} style={{ color: "#2563eb" }} />
                </div>
                <h1 className="text-white text-2xl font-bold mb-2">Esqueci-me da palavra-passe</h1>
                <p className="text-gray-400 text-sm">Insere o teu e-mail e enviaremos instruções para redefinires a tua palavra-passe.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">E-mail</label>
                  <input type="email" className="input-field" placeholder="exemplo@nhovax.com"
                    value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <button type="submit"
                  className="w-full py-3 rounded-xl font-semibold text-white transition-all"
                  style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
                  Enviar instruções
                </button>
              </form>
              <p className="text-center text-gray-500 text-sm mt-4">
                Lembraste da palavra-passe?{" "}
                <Link href="/login" className="hover:underline" style={{ color: "#2563eb" }}>Inicia sessão</Link>
              </p>
            </>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)" }}>
                <span className="text-3xl">✉️</span>
              </div>
              <h2 className="text-white text-xl font-bold mb-2">E-mail enviado!</h2>
              <p className="text-gray-400 text-sm mb-6">Verifica a tua caixa de entrada em <strong className="text-white">{email}</strong></p>
              <Link href="/login"
                className="block w-full py-3 rounded-xl font-semibold text-white text-center transition-all"
                style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
                Voltar ao início de sessão
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

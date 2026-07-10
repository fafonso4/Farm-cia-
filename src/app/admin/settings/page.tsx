"use client";
import { useState } from "react";
import { Save, Globe, Shield, Bell, Palette } from "lucide-react";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    siteName: "NhovaX",
    siteUrl: "https://nhovax.com",
    maintenanceMode: false,
    registrationOpen: true,
    requireEmailVerification: false,
    maxFileSizeMB: 50,
    allowedVideoFormats: "mp4, avi, mov, mkv",
    creatorFee: 200,
    currency: "MZN",
    supportEmail: "suporte@nhovax.com",
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-bold mb-1">Configurações</h1>
          <p className="text-gray-400 text-sm">Configurações gerais da plataforma NhovaX</p>
        </div>
        <button onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all"
          style={{ background: saved ? "#22c55e" : "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
          <Save size={14} />
          {saved ? "Guardado!" : "Guardar"}
        </button>
      </div>

      {/* General */}
      <div className="card p-6 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <Globe size={18} style={{ color: "#2563eb" }} />
          <h3 className="text-white font-semibold">Geral</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-gray-400 text-sm mb-1.5 block">Nome da Plataforma</label>
            <input type="text" className="input-field" value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} />
          </div>
          <div>
            <label className="text-gray-400 text-sm mb-1.5 block">URL da Plataforma</label>
            <input type="text" className="input-field" value={settings.siteUrl}
              onChange={(e) => setSettings({ ...settings, siteUrl: e.target.value })} />
          </div>
          <div>
            <label className="text-gray-400 text-sm mb-1.5 block">Email de Suporte</label>
            <input type="email" className="input-field" value={settings.supportEmail}
              onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })} />
          </div>
          <div>
            <label className="text-gray-400 text-sm mb-1.5 block">Moeda</label>
            <select className="input-field" value={settings.currency}
              onChange={(e) => setSettings({ ...settings, currency: e.target.value })}>
              <option value="MZN">MZN - Metical Moçambicano</option>
              <option value="BRL">BRL - Real Brasileiro</option>
              <option value="EUR">EUR - Euro</option>
              <option value="USD">USD - Dólar Americano</option>
            </select>
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="card p-6 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={18} style={{ color: "#7c3aed" }} />
          <h3 className="text-white font-semibold">Segurança & Acesso</h3>
        </div>
        <div className="space-y-4">
          {[
            { key: "maintenanceMode", label: "Modo de manutenção", desc: "Bloqueia o acesso ao site" },
            { key: "registrationOpen", label: "Registo aberto", desc: "Permite novos registos" },
            { key: "requireEmailVerification", label: "Verificação de email", desc: "Requer verificação no registo" },
          ].map((setting) => (
            <div key={setting.key} className="flex items-center justify-between py-2 border-b last:border-0"
              style={{ borderColor: "#2a2a33" }}>
              <div>
                <p className="text-white text-sm">{setting.label}</p>
                <p className="text-gray-500 text-xs">{setting.desc}</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, [setting.key]: !settings[setting.key as keyof typeof settings] })}
                className="w-10 h-5 rounded-full transition-all relative"
                style={{ background: settings[setting.key as keyof typeof settings] ? "#2563eb" : "#2a2a33" }}>
                <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${settings[setting.key as keyof typeof settings] ? "left-5" : "left-0.5"}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Creator settings */}
      <div className="card p-6 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <Palette size={18} style={{ color: "#f59e0b" }} />
          <h3 className="text-white font-semibold">Configurações de Criadores</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-gray-400 text-sm mb-1.5 block">Taxa de adesão ({settings.currency})</label>
            <input type="number" className="input-field" value={settings.creatorFee}
              onChange={(e) => setSettings({ ...settings, creatorFee: parseInt(e.target.value) })} />
          </div>
          <div>
            <label className="text-gray-400 text-sm mb-1.5 block">Tamanho máximo de ficheiro (MB)</label>
            <input type="number" className="input-field" value={settings.maxFileSizeMB}
              onChange={(e) => setSettings({ ...settings, maxFileSizeMB: parseInt(e.target.value) })} />
          </div>
          <div>
            <label className="text-gray-400 text-sm mb-1.5 block">Formatos de vídeo permitidos</label>
            <input type="text" className="input-field" value={settings.allowedVideoFormats}
              onChange={(e) => setSettings({ ...settings, allowedVideoFormats: e.target.value })} />
          </div>
        </div>
      </div>
    </div>
  );
}

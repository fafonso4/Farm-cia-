"use client";
import { useState } from "react";
import { Search, Plus, Save, Eye, Globe, Tag, FileText, Share2, ChevronDown, ChevronUp, RefreshCw, Check, X } from "lucide-react";

interface SEOSetting {
  id: number;
  page: string;
  title: string;
  description: string | null;
  keywords: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  canonicalUrl: string | null;
  robots: string | null;
  structuredData: string | null;
  updatedAt: Date | null;
}

const SCORE_COLORS = (score: number) => {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#f59e0b";
  return "#ef4444";
};

const calcScore = (s: SEOSetting) => {
  let score = 0;
  if (s.title && s.title.length >= 30 && s.title.length <= 60) score += 25;
  else if (s.title) score += 10;
  if (s.description && s.description.length >= 120 && s.description.length <= 160) score += 25;
  else if (s.description) score += 10;
  if (s.keywords) score += 15;
  if (s.ogTitle) score += 15;
  if (s.ogDescription) score += 10;
  if (s.canonicalUrl) score += 5;
  if (s.robots) score += 5;
  return score;
};

const PAGE_LABELS: Record<string, string> = {
  home: "Página Inicial",
  live: "Lives",
  explore: "Explorar",
  creators: "Criadores",
  login: "Iniciar Sessão",
  register: "Criar Conta",
};

export default function SEOManagerClient({ settings }: { settings: SEOSetting[] }) {
  const [selected, setSelected] = useState<SEOSetting | null>(settings[0] || null);
  const [form, setForm] = useState<Partial<SEOSetting>>(settings[0] || {});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [search, setSearch] = useState("");
  const [showNewPage, setShowNewPage] = useState(false);
  const [newPageName, setNewPageName] = useState("");
  const [expandedSection, setExpandedSection] = useState<string>("basic");

  const handleSelect = (s: SEOSetting) => {
    setSelected(s);
    setForm({ ...s });
    setSaved(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
        window.location.reload();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleAddPage = async () => {
    if (!newPageName.trim()) return;
    const res = await fetch("/api/seo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        page: newPageName.toLowerCase().replace(/\s+/g, "-"),
        title: `NhovaX - ${newPageName}`,
        robots: "index, follow",
      }),
    });
    if (res.ok) {
      setShowNewPage(false);
      setNewPageName("");
      window.location.reload();
    }
  };

  const titleLen = form.title?.length || 0;
  const descLen = form.description?.length || 0;
  const score = selected ? calcScore({ ...selected, ...form } as SEOSetting) : 0;

  const filteredSettings = settings.filter(s =>
    s.page.toLowerCase().includes(search.toLowerCase()) ||
    (s.title || "").toLowerCase().includes(search.toLowerCase())
  );

  const sections = [
    { id: "basic", label: "Informações Básicas", icon: FileText },
    { id: "og", label: "Open Graph / Social", icon: Share2 },
    { id: "technical", label: "Técnico", icon: Globe },
    { id: "structured", label: "Dados Estruturados", icon: Tag },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left - Pages list */}
      <div className="w-64 flex-shrink-0 border-r flex flex-col" style={{ borderColor: "#2a2a33", background: "#1a1a20" }}>
        <div className="p-4 border-b" style={{ borderColor: "#2a2a33" }}>
          <h2 className="text-white font-bold text-lg mb-3">SEO Manager</h2>
          <div className="relative mb-3">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="text" placeholder="Pesquisar página..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
              style={{ background: "#0f0f13", border: "1px solid #2a2a33" }} />
          </div>
          <button onClick={() => setShowNewPage(true)}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium text-white transition-all"
            style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
            <Plus size={14} />
            Nova Página
          </button>
        </div>

        {showNewPage && (
          <div className="p-3 border-b" style={{ borderColor: "#2a2a33" }}>
            <input type="text" placeholder="Nome da página (ex: blog)" value={newPageName}
              onChange={(e) => setNewPageName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-sm text-white placeholder-gray-500 outline-none mb-2"
              style={{ background: "#0f0f13", border: "1px solid #2a2a33" }} />
            <div className="flex gap-2">
              <button onClick={handleAddPage} className="flex-1 py-1.5 rounded-xl text-xs text-white font-medium"
                style={{ background: "#22c55e" }}>Adicionar</button>
              <button onClick={() => setShowNewPage(false)} className="flex-1 py-1.5 rounded-xl text-xs text-gray-400"
                style={{ background: "#2a2a33" }}>Cancelar</button>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          {filteredSettings.map((s) => {
            const score = calcScore(s);
            const color = SCORE_COLORS(score);
            return (
              <button key={s.id} onClick={() => handleSelect(s)}
                className={`w-full p-3 text-left hover:bg-white/5 transition-all border-b ${
                  selected?.id === s.id ? "bg-white/5" : ""
                }`}
                style={{ borderColor: "#2a2a33" }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white text-sm font-medium">
                    {PAGE_LABELS[s.page] || s.page}
                  </span>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                    <span className="text-xs font-bold" style={{ color }}>{score}</span>
                  </div>
                </div>
                <p className="text-gray-500 text-xs truncate">{s.title}</p>
                <p className="text-gray-600 text-xs">/{ s.page}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main - Editor */}
      {selected && form ? (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b flex items-center justify-between"
            style={{ borderColor: "#2a2a33", background: "#1a1a20" }}>
            <div>
              <h2 className="text-white font-bold">
                Editar SEO: <span style={{ color: "#2563eb" }}>{PAGE_LABELS[selected.page] || selected.page}</span>
              </h2>
              <p className="text-gray-500 text-xs">/{selected.page} · Última atualização: {selected.updatedAt ? new Date(selected.updatedAt).toLocaleDateString("pt") : "N/A"}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
                style={{ background: SCORE_COLORS(score) + "22" }}>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: SCORE_COLORS(score) }}>{score}</div>
                <span className="text-sm font-medium" style={{ color: SCORE_COLORS(score) }}>
                  {score >= 80 ? "Excelente" : score >= 60 ? "Bom" : "A melhorar"}
                </span>
              </div>
              <button onClick={handleSave} disabled={saving}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-50"
                style={{ background: saved ? "#22c55e" : "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
                {saving ? <RefreshCw size={14} className="animate-spin" /> : saved ? <Check size={14} /> : <Save size={14} />}
                {saving ? "A guardar..." : saved ? "Guardado!" : "Guardar"}
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-4xl mx-auto">
              {/* Preview */}
              <div className="card p-5 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Eye size={16} style={{ color: "#2563eb" }} />
                  <h3 className="text-white font-semibold text-sm">Pré-visualização no Google</h3>
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#fff" }}>
                  <p className="text-xs text-green-700 mb-1">nhovax.com › {selected.page}</p>
                  <p className="text-blue-600 text-lg font-medium mb-1 leading-tight">
                    {form.title || "Título da página"}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {form.description || "Descrição da página..."}
                  </p>
                </div>
              </div>

              {/* Accordion sections */}
              {sections.map((section) => {
                const Icon = section.icon;
                const isExpanded = expandedSection === section.id;
                return (
                  <div key={section.id} className="card mb-4 overflow-hidden">
                    <button onClick={() => setExpandedSection(isExpanded ? "" : section.id)}
                      className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/5 transition-all">
                      <div className="flex items-center gap-3">
                        <Icon size={18} style={{ color: "#2563eb" }} />
                        <span className="text-white font-semibold">{section.label}</span>
                      </div>
                      {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-5 space-y-4 border-t" style={{ borderColor: "#2a2a33" }}>
                        <div className="h-4" />
                        {section.id === "basic" && (
                          <>
                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <label className="text-gray-400 text-sm font-medium">Título da Página *</label>
                                <span className={`text-xs ${titleLen > 60 ? "text-red-400" : titleLen >= 30 ? "text-green-400" : "text-yellow-400"}`}>
                                  {titleLen}/60
                                </span>
                              </div>
                              <input type="text" className="input-field" value={form.title || ""}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                placeholder="Título otimizado para SEO (30-60 caracteres)" />
                              {titleLen > 0 && titleLen < 30 && <p className="text-yellow-400 text-xs mt-1">⚠️ Título muito curto. Recomendado: 30-60 caracteres</p>}
                              {titleLen > 60 && <p className="text-red-400 text-xs mt-1">❌ Título muito longo. Máximo: 60 caracteres</p>}
                              {titleLen >= 30 && titleLen <= 60 && <p className="text-green-400 text-xs mt-1">✅ Comprimento ideal</p>}
                            </div>

                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <label className="text-gray-400 text-sm font-medium">Meta Descrição</label>
                                <span className={`text-xs ${descLen > 160 ? "text-red-400" : descLen >= 120 ? "text-green-400" : "text-yellow-400"}`}>
                                  {descLen}/160
                                </span>
                              </div>
                              <textarea className="input-field resize-none" rows={3}
                                value={form.description || ""}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                placeholder="Descrição clara e atrativa (120-160 caracteres)" />
                              {descLen >= 120 && descLen <= 160 && <p className="text-green-400 text-xs mt-1">✅ Comprimento ideal</p>}
                              {descLen > 160 && <p className="text-red-400 text-xs mt-1">❌ Muito longa. Máximo: 160 caracteres</p>}
                            </div>

                            <div>
                              <label className="text-gray-400 text-sm font-medium mb-1.5 block">Palavras-chave</label>
                              <input type="text" className="input-field"
                                value={form.keywords || ""}
                                onChange={(e) => setForm({ ...form, keywords: e.target.value })}
                                placeholder="palavra1, palavra2, palavra3 (separadas por vírgula)" />
                              <p className="text-gray-500 text-xs mt-1">Separe as palavras-chave com vírgulas</p>
                            </div>

                            <div>
                              <label className="text-gray-400 text-sm font-medium mb-1.5 block">Robots</label>
                              <select className="input-field"
                                value={form.robots || "index, follow"}
                                onChange={(e) => setForm({ ...form, robots: e.target.value })}>
                                <option value="index, follow">index, follow (padrão)</option>
                                <option value="noindex, nofollow">noindex, nofollow</option>
                                <option value="index, nofollow">index, nofollow</option>
                                <option value="noindex, follow">noindex, follow</option>
                              </select>
                            </div>
                          </>
                        )}

                        {section.id === "og" && (
                          <>
                            <div>
                              <label className="text-gray-400 text-sm font-medium mb-1.5 block">OG Título</label>
                              <input type="text" className="input-field"
                                value={form.ogTitle || ""}
                                onChange={(e) => setForm({ ...form, ogTitle: e.target.value })}
                                placeholder="Título para partilha nas redes sociais" />
                            </div>
                            <div>
                              <label className="text-gray-400 text-sm font-medium mb-1.5 block">OG Descrição</label>
                              <textarea className="input-field resize-none" rows={3}
                                value={form.ogDescription || ""}
                                onChange={(e) => setForm({ ...form, ogDescription: e.target.value })}
                                placeholder="Descrição para partilha nas redes sociais" />
                            </div>
                            <div>
                              <label className="text-gray-400 text-sm font-medium mb-1.5 block">OG Imagem (URL)</label>
                              <input type="text" className="input-field"
                                value={form.ogImage || ""}
                                onChange={(e) => setForm({ ...form, ogImage: e.target.value })}
                                placeholder="https://nhovax.com/og-image.jpg (1200x630px)" />
                              <p className="text-gray-500 text-xs mt-1">Dimensão recomendada: 1200x630 pixels</p>
                            </div>
                          </>
                        )}

                        {section.id === "technical" && (
                          <>
                            <div>
                              <label className="text-gray-400 text-sm font-medium mb-1.5 block">URL Canónico</label>
                              <input type="text" className="input-field"
                                value={form.canonicalUrl || ""}
                                onChange={(e) => setForm({ ...form, canonicalUrl: e.target.value })}
                                placeholder="https://nhovax.com/pagina" />
                            </div>
                          </>
                        )}

                        {section.id === "structured" && (
                          <div>
                            <label className="text-gray-400 text-sm font-medium mb-1.5 block">JSON-LD (Dados Estruturados)</label>
                            <textarea className="input-field font-mono text-xs resize-none" rows={8}
                              value={form.structuredData || ""}
                              onChange={(e) => setForm({ ...form, structuredData: e.target.value })}
                              placeholder={'{\n  "@context": "https://schema.org",\n  "@type": "WebSite",\n  "name": "NhovaX"\n}'} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* SEO Checklist */}
              <div className="card p-5">
                <h3 className="text-white font-semibold mb-4">Checklist SEO</h3>
                <div className="space-y-2">
                  {[
                    { check: !!form.title && (form.title.length >= 30 && form.title.length <= 60), label: "Título com 30-60 caracteres" },
                    { check: !!form.description && (form.description.length >= 120 && form.description.length <= 160), label: "Meta descrição com 120-160 caracteres" },
                    { check: !!form.keywords && form.keywords.split(",").length >= 3, label: "Pelo menos 3 palavras-chave" },
                    { check: !!form.ogTitle, label: "Título Open Graph definido" },
                    { check: !!form.ogDescription, label: "Descrição Open Graph definida" },
                    { check: !!form.ogImage, label: "Imagem Open Graph definida" },
                    { check: !!form.canonicalUrl, label: "URL canónico definido" },
                    { check: !!form.robots, label: "Directiva robots definida" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${item.check ? "" : ""}`}
                        style={{ background: item.check ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)" }}>
                        {item.check
                          ? <Check size={12} style={{ color: "#22c55e" }} />
                          : <X size={12} style={{ color: "#ef4444" }} />
                        }
                      </div>
                      <span className={`text-sm ${item.check ? "text-gray-300" : "text-gray-500"}`}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Globe size={48} className="mx-auto mb-4 text-gray-600" />
            <h3 className="text-white font-semibold text-lg mb-2">Seleciona uma página</h3>
            <p className="text-gray-400 text-sm">Escolhe uma página da lista para editar o seu SEO</p>
          </div>
        </div>
      )}
    </div>
  );
}

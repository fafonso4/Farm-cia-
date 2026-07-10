"use client";
import { useMemo, useState } from "react";
import { Plus, Edit2, Trash2, Check, X, Search } from "lucide-react";

interface PaidFeatureRow {
  id: number;
  key: string;
  name: string;
  description: string | null;
  price: string | null;
  currency: string | null;
  createdAt: Date | null;
}

interface FormState {
  key: string;
  name: string;
  description: string;
  price: string;
  currency: string;
}

const DEFAULT_FORM: FormState = {
  key: "",
  name: "",
  description: "",
  price: "",
  currency: "USD",
};

export default function PaidFeaturesClient({ features }: { features: PaidFeatureRow[] }) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingFeatureId, setEditingFeatureId] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);

  const filteredFeatures = useMemo(
    () => features.filter((feature) => {
      const query = search.toLowerCase();
      return (
        feature.name.toLowerCase().includes(query) ||
        feature.key.toLowerCase().includes(query) ||
        (feature.description || "").toLowerCase().includes(query)
      );
    }),
    [features, search],
  );

  const openCreate = () => {
    setEditingFeatureId(null);
    setForm(DEFAULT_FORM);
    setShowForm(true);
  };

  const openEdit = (feature: PaidFeatureRow) => {
    setEditingFeatureId(feature.id);
    setForm({
      key: feature.key,
      name: feature.name,
      description: feature.description || "",
      price: feature.price || "",
      currency: feature.currency || "USD",
    });
    setShowForm(true);
  };

  const handleSubmit = async () => {
    if (!form.key.trim() || !form.name.trim() || !form.price.trim()) {
      alert("Chave, nome e preço são obrigatórios.");
      return;
    }

    setIsSaving(true);
    try {
      const url = editingFeatureId ? `/api/admin/paid-features/${editingFeatureId}` : "/api/admin/paid-features";
      const method = editingFeatureId ? "PATCH" : "POST";
      const body = {
        ...form,
        price: form.price.toString(),
        currency: form.currency || "USD",
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        alert(data?.error || "Erro ao guardar funcionalidade.");
        return;
      }

      window.location.reload();
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Tens a certeza que queres eliminar esta funcionalidade?")) return;
    await fetch(`/api/admin/paid-features/${id}`, { method: "DELETE" });
    window.location.reload();
  };

  return (
    <div className="p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-bold mb-1">Funcionalidades Pagas</h1>
          <p className="text-gray-400 text-sm">Gerir recursos premium e chave de acesso por assinaturas</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Pesquisar funcionalidades..."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
              style={{ background: "#0f0f13", border: "1px solid #2a2a33" }}
            />
          </div>
          <button
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}
          >
            <Plus size={16} />
            Nova funcionalidade
          </button>
        </div>
      </div>

      <div className="card overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr style={{ background: "#0f0f13" }}>
                {[
                  "Chave",
                  "Nome",
                  "Preço",
                  "Criado em",
                  "Ações",
                ].map((heading) => (
                  <th key={heading} className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredFeatures.map((feature) => (
                <tr key={feature.id} className="border-t hover:bg-white/5 transition-all" style={{ borderColor: "#2a2a33" }}>
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{feature.key}</div>
                    <p className="text-gray-500 text-xs">{feature.description || "Sem descrição"}</p>
                  </td>
                  <td className="px-4 py-3 text-white text-sm">{feature.name}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{feature.price ? `${feature.currency || "USD"} ${feature.price}` : "-"}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {feature.createdAt ? new Date(feature.createdAt).toLocaleDateString("pt") : "—"}
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <button
                      onClick={() => openEdit(feature)}
                      className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(feature.id)}
                      className="inline-flex items-center justify-center p-2 rounded-lg text-red-400 hover:text-white hover:bg-red-500/10 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredFeatures.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-gray-500">
                    Nenhuma funcionalidade encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="card p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h2 className="text-white text-lg font-semibold">
                {editingFeatureId ? "Editar funcionalidade" : "Nova funcionalidade paga"}
              </h2>
              <p className="text-gray-400 text-sm">Configure a chave, preço e descrição desta funcionalidade.</p>
            </div>
            <button
              onClick={() => setShowForm(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <X size={16} /> Fechar
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Chave</label>
              <input
                value={form.key}
                onChange={(event) => setForm({ ...form, key: event.target.value })}
                className="input-field"
                placeholder="promo_code"
                disabled={Boolean(editingFeatureId)}
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Nome</label>
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="input-field"
                placeholder="Nome da funcionalidade"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Preço</label>
              <input
                type="number"
                value={form.price}
                onChange={(event) => setForm({ ...form, price: event.target.value })}
                className="input-field"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Moeda</label>
              <select
                value={form.currency}
                onChange={(event) => setForm({ ...form, currency: event.target.value })}
                className="input-field"
              >
                <option value="USD">USD</option>
                <option value="MZN">MZN</option>
                <option value="EUR">EUR</option>
                <option value="BRL">BRL</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="text-gray-400 text-sm mb-2 block">Descrição</label>
            <textarea
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              className="input-field resize-none"
              rows={4}
              placeholder="Descrição opcional da funcionalidade"
            />
          </div>

          <div className="flex gap-3 flex-wrap sm:flex-nowrap">
            <button
              onClick={handleSubmit}
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-60"
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}
            >
              <Check size={16} />
              {isSaving ? "A guardar..." : editingFeatureId ? "Guardar alterações" : "Criar funcionalidade"}
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-gray-300"
              style={{ background: "#16161d" }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

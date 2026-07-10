"use client";
import { useMemo, useState } from "react";
import { Plus, Edit2, Trash2, Check, X, Search } from "lucide-react";

interface MarketplaceItemRow {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  price: string | null;
  currency: string | null;
  metadata: string | null;
  isActive: boolean | null;
  createdAt: Date | null;
}

interface FormState {
  title: string;
  slug: string;
  description: string;
  price: string;
  currency: string;
  metadata: string;
  isActive: boolean;
}

const DEFAULT_FORM: FormState = {
  title: "",
  slug: "",
  description: "",
  price: "",
  currency: "USD",
  metadata: "",
  isActive: true,
};

export default function MarketplaceItemsClient({ items }: { items: MarketplaceItemRow[] }) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingItemId, setEditingItemId] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);

  const filteredItems = useMemo(
    () => items.filter((item) => {
      const query = search.toLowerCase();
      return (
        item.title.toLowerCase().includes(query) ||
        item.slug.toLowerCase().includes(query) ||
        (item.description || "").toLowerCase().includes(query)
      );
    }),
    [items, search],
  );

  const openCreate = () => {
    setEditingItemId(null);
    setForm(DEFAULT_FORM);
    setShowForm(true);
  };

  const openEdit = (item: MarketplaceItemRow) => {
    setEditingItemId(item.id);
    setForm({
      title: item.title,
      slug: item.slug,
      description: item.description || "",
      price: item.price || "",
      currency: item.currency || "USD",
      metadata: item.metadata || "",
      isActive: item.isActive ?? true,
    });
    setShowForm(true);
  };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.slug.trim() || !form.price.trim()) {
      alert("Título, slug e preço são obrigatórios.");
      return;
    }

    setIsSaving(true);
    try {
      const url = editingItemId ? `/api/admin/marketplace-items/${editingItemId}` : "/api/admin/marketplace-items";
      const method = editingItemId ? "PATCH" : "POST";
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
        alert(data?.error || "Erro ao guardar item.");
        return;
      }

      window.location.reload();
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Tens a certeza que queres eliminar este item do marketplace?")) return;
    await fetch(`/api/admin/marketplace-items/${id}`, { method: "DELETE" });
    window.location.reload();
  };

  return (
    <div className="p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-bold mb-1">Marketplace</h1>
          <p className="text-gray-400 text-sm">Gerir produtos e recursos disponíveis para compra</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Pesquisar itens..."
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
            Novo item
          </button>
        </div>
      </div>

      <div className="card overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr style={{ background: "#0f0f13" }}>
                {[
                  "Título",
                  "Slug",
                  "Preço",
                  "Estado",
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
              {filteredItems.map((item) => (
                <tr key={item.id} className="border-t hover:bg-white/5 transition-all" style={{ borderColor: "#2a2a33" }}>
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{item.title}</div>
                    <p className="text-gray-500 text-xs">{item.description || "Sem descrição"}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{item.slug}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{item.price ? `${item.currency || "USD"} ${item.price}` : "-"}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium ${item.isActive ? "text-green-400" : "text-gray-500"}`}>
                      {item.isActive ? "Ativo" : "Inativo"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString("pt") : "—"}
                  </td>
                  <td className="px-4 py-3 flex flex-wrap gap-2">
                    <button
                      onClick={() => openEdit(item)}
                      className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center justify-center p-2 rounded-lg text-red-400 hover:text-white hover:bg-red-500/10 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                    Nenhum item encontrado.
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
                {editingItemId ? "Editar item" : "Novo item do marketplace"}
              </h2>
              <p className="text-gray-400 text-sm">Preencha os dados abaixo e guarde as alterações.</p>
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
              <label className="text-gray-400 text-sm mb-2 block">Título</label>
              <input
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                className="input-field"
                placeholder="Título do item"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Slug</label>
              <input
                value={form.slug}
                onChange={(event) => setForm({ ...form, slug: event.target.value })}
                className="input-field"
                placeholder="slug-do-item"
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

          <div className="grid grid-cols-1 gap-4 mb-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Descrição</label>
              <textarea
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
                className="input-field resize-none"
                rows={4}
                placeholder="Descrição do item (opcional)"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Metadata</label>
              <textarea
                value={form.metadata}
                onChange={(event) => setForm({ ...form, metadata: event.target.value })}
                className="input-field resize-none"
                rows={3}
                placeholder="Dados extras JSON ou metadados"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row items-center justify-between">
            <button
              onClick={handleSubmit}
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-60"
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}
            >
              <Check size={16} />
              {isSaving ? "A guardar..." : editingItemId ? "Guardar alterações" : "Criar item"}
            </button>
            <label className="flex items-center gap-3 text-sm text-gray-300">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) => setForm({ ...form, isActive: event.target.checked })}
                className="accent-blue-500"
              />
              Ativo
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import ImageUploader from "./ImageUploader";
import { generateSlug } from "@/lib/ruangan-validation";

export default function RuanganFormModal({
  open,
  initialData = null,
  kategoris = [],
  fasilitasList = [],
  onClose,
  onSaved,
}) {
  const isEdit = Boolean(initialData?.id);
  const [form, setForm] = useState({
    nama: "",
    slug: "",
    lokasi: "",
    kapasitas: 30,
    deskripsi: "",
    kategoriId: "",
    gambarUrl: "",
    tersedia: true,
    fasilitasIds: [],
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setError("");
    if (initialData) {
      setForm({
        nama: initialData.nama || "",
        slug: initialData.slug || "",
        lokasi: initialData.lokasi || "",
        kapasitas: initialData.kapasitas || 30,
        deskripsi: initialData.deskripsi || "",
        kategoriId: String(initialData.kategoriId || ""),
        gambarUrl: initialData.gambarUrl || "",
        tersedia: initialData.tersedia ?? true,
        fasilitasIds: Array.isArray(initialData.fasilitas) ? initialData.fasilitas.map((f) => f.id) : [],
      });
    } else {
      setForm({
        nama: "",
        slug: "",
        lokasi: "",
        kapasitas: 30,
        deskripsi: "",
        kategoriId: kategoris[0]?.id ? String(kategoris[0].id) : "",
        gambarUrl: "",
        tersedia: true,
        fasilitasIds: [],
      });
    }
  }, [open, initialData, kategoris]);

  if (!open) return null;

  function toggleFasilitas(id) {
    setForm((prev) => ({
      ...prev,
      fasilitasIds: prev.fasilitasIds.includes(id)
        ? prev.fasilitasIds.filter((item) => item !== id)
        : [...prev.fasilitasIds, id],
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        slug: form.slug.trim() || generateSlug(form.nama),
        kapasitas: Number(form.kapasitas),
        kategoriId: Number(form.kategoriId),
      };
      const url = isEdit ? `/api/ruangan/${initialData.id}` : "/api/ruangan";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menyimpan ruangan.");
      onSaved?.(json.data || json);
      onClose?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl border border-slate-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 sticky top-0 bg-white">
          <h2 className="text-base font-bold text-slate-900">
            {isEdit ? "Edit Data Ruangan" : "Tambah Ruangan Baru"}
          </h2>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Nama Ruangan</label>
              <input
                type="text"
                required
                value={form.nama}
                onChange={(e) => {
                  const nama = e.target.value;
                  setForm((p) => ({ ...p, nama, slug: isEdit ? p.slug : generateSlug(nama) }));
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Slug URL</label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Lokasi</label>
              <input
                type="text"
                required
                value={form.lokasi}
                onChange={(e) => setForm((p) => ({ ...p, lokasi: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Kapasitas</label>
              <input
                type="number"
                min="1"
                required
                value={form.kapasitas}
                onChange={(e) => setForm((p) => ({ ...p, kapasitas: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Kategori</label>
              <select
                required
                value={form.kategoriId}
                onChange={(e) => setForm((p) => ({ ...p, kategoriId: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white"
              >
                <option value="">Pilih kategori</option>
                {kategoris.map((k) => (
                  <option key={k.id} value={String(k.id)}>{k.nama}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Deskripsi</label>
            <textarea
              rows={3}
              required
              value={form.deskripsi}
              onChange={(e) => setForm((p) => ({ ...p, deskripsi: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Foto Ruangan</label>
            <ImageUploader value={form.gambarUrl} onChange={(url) => setForm((p) => ({ ...p, gambarUrl: url }))} />
          </div>

          {fasilitasList.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700">Fasilitas (Many-to-Many)</label>
              <div className="flex flex-wrap gap-2">
                {fasilitasList.map((f) => {
                  const checked = form.fasilitasIds.includes(f.id);
                  return (
                    <button
                      type="button"
                      key={f.id}
                      onClick={() => toggleFasilitas(f.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                        checked
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {f.nama}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <label className="inline-flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.tersedia}
              onChange={(e) => setForm((p) => ({ ...p, tersedia: e.target.checked }))}
              className="rounded border-slate-300"
            />
            Ruangan tersedia untuk dipinjam
          </label>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium text-slate-700">
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isEdit ? "Simpan Perubahan" : "Tambah Ruangan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import RatingDistribution from "./RatingDistribution";
import UlasanForm from "./UlasanForm";
import UlasanList from "./UlasanList";

export default function UlasanPublikClient({ currentUserId = null, isAdmin = false }) {
  const [ruanganId, setRuanganId] = useState("");
  const [minRating, setMinRating] = useState("");
  const [items, setItems] = useState([]);
  const [ruangans, setRuangans] = useState([]);
  const [summary, setSummary] = useState({ total: 0, average: 0, distribution: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUlasan = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const sp = new URLSearchParams();
      if (ruanganId) sp.set("ruanganId", ruanganId);
      if (minRating) sp.set("minRating", minRating);
      const res = await fetch(`/api/ulasan?${sp.toString()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal memuat ulasan.");
      setItems(json.data || []);
      setSummary(json.summary || { total: 0, average: 0, distribution: [] });
      if (json.ruangans) setRuangans(json.ruangans);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [ruanganId, minRating]);

  useEffect(() => {
    loadUlasan();
  }, [loadUlasan]);

  async function handleDelete(id) {
    try {
      const res = await fetch(`/api/ulasan/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menghapus ulasan.");
      await loadUlasan();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <RatingDistribution summary={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
            <select
              value={ruanganId}
              onChange={(e) => setRuanganId(e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white"
            >
              <option value="">Semua Ruangan</option>
              {ruangans.map((r) => (
                <option key={r.id} value={String(r.id)}>{r.nama}</option>
              ))}
            </select>
            <select
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white"
            >
              <option value="">Semua Bintang</option>
              <option value="5">5 Bintang</option>
              <option value="4">≥ 4 Bintang</option>
              <option value="3">≥ 3 Bintang</option>
            </select>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">{error}</div>
          )}

          {loading ? (
            <p className="text-sm text-slate-500 text-center py-8">Memuat daftar ulasan...</p>
          ) : (
            <UlasanList
              items={items}
              currentUserId={currentUserId}
              isAdmin={isAdmin}
              onDelete={handleDelete}
            />
          )}
        </div>

        <aside>
          {currentUserId ? (
            <UlasanForm ruangans={ruangans} onSubmitted={loadUlasan} />
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center space-y-2">
              <p className="text-sm font-bold text-slate-900">Ingin memberi ulasan?</p>
              <p className="text-xs text-slate-600">Masuk ke akun RuangKampus Anda terlebih dahulu untuk mengirimkan rating dan komentar ruangan.</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

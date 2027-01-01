"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import RatingStars from "./RatingStars";

export default function UlasanForm({ ruangans = [], defaultRuanganId = "", onSubmitted }) {
  const [ruanganId, setRuanganId] = useState(defaultRuanganId || (ruangans[0]?.id ? String(ruangans[0].id) : ""));
  const [rating, setRating] = useState(5);
  const [komentar, setKomentar] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/ulasan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ruanganId: Number(ruanganId), rating, komentar }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal mengirim ulasan.");
      setKomentar("");
      setRating(5);
      setMessage({ type: "success", text: json.message || "Terima kasih atas ulasan Anda!" });
      onSubmitted?.(json.data);
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
      <h2 className="text-base font-bold text-slate-900">Tulis Ulasan Ruangan</h2>

      {message && (
        <div
          className={`px-4 py-2.5 rounded-xl text-xs border ${
            message.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-700">Pilih Ruangan</label>
        <select
          required
          value={ruanganId}
          onChange={(e) => setRuanganId(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white"
        >
          <option value="">-- Pilih ruangan --</option>
          {ruangans.map((r) => (
            <option key={r.id} value={String(r.id)}>{r.nama}</option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-700">Penilaian Bintang</label>
        <div className="flex items-center gap-3">
          <RatingStars value={rating} onChange={setRating} size="lg" />
          <span className="text-xs font-semibold text-slate-600">{rating} / 5</span>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-700">Komentar</label>
        <textarea
          rows={3}
          required
          minLength={5}
          maxLength={600}
          value={komentar}
          onChange={(e) => setKomentar(e.target.value)}
          placeholder="Bagikan pengalaman tentang kenyamanan, kebersihan, atau fasilitas ruangan..."
          className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
      >
        {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        Kirim Ulasan
      </button>
    </form>
  );
}

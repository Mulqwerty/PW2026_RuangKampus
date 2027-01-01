"use client";

import Link from "next/link";
import { Trash2, MessageSquare } from "lucide-react";
import RatingStars from "./RatingStars";

export default function UlasanList({ items = [], currentUserId = null, isAdmin = false, onDelete }) {
  if (!items.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-2">
        <MessageSquare className="w-9 h-9 mx-auto text-slate-400" />
        <p className="text-sm font-semibold text-slate-700">Belum ada ulasan sesuai filter.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((u) => {
        const canDelete = isAdmin || (currentUserId && u.userId === currentUserId);
        return (
          <article key={u.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-slate-900">{u.user?.name || "Pengguna"}</p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                  {u.ruangan && (
                    <Link href={`/ruangan/${u.ruangan.slug}`} className="text-indigo-600 font-medium hover:underline">
                      {u.ruangan.nama}
                    </Link>
                  )}
                  <span>·</span>
                  <span>
                    {new Date(u.createdAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <RatingStars value={u.rating} />
                {canDelete && onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(u.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                    title="Hapus ulasan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{u.komentar}</p>
          </article>
        );
      })}
    </div>
  );
}

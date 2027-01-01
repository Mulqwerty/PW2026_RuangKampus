"use client";

import { Star } from "lucide-react";

export default function RatingStars({ value = 0, onChange = null, size = "sm" }) {
  const interactive = typeof onChange === "function";
  const iconSize = size === "lg" ? "w-6 h-6" : size === "md" ? "w-5 h-5" : "w-4 h-4";

  return (
    <div className="inline-flex items-center gap-0.5" role={interactive ? "radiogroup" : undefined}>
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= Math.round(Number(value) || 0);
        if (interactive) {
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              className="p-0.5 rounded hover:scale-110 transition"
              aria-label={`Beri ${star} bintang`}
            >
              <Star className={`${iconSize} ${active ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} />
            </button>
          );
        }
        return (
          <Star
            key={star}
            className={`${iconSize} ${active ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
          />
        );
      })}
    </div>
  );
}

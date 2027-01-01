import { Star } from "lucide-react";
import RatingStars from "./RatingStars";

export default function RatingDistribution({ summary }) {
  const average = Number(summary?.average || 0);
  const total = Number(summary?.total || 0);
  const distribution = summary?.distribution || [];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row gap-6 items-center">
      <div className="text-center sm:w-40 shrink-0 space-y-1.5">
        <p className="text-4xl font-bold text-slate-900">{total > 0 ? average.toFixed(1) : "0.0"}</p>
        <RatingStars value={average} size="md" />
        <p className="text-xs text-slate-500">{total} ulasan tercatat</p>
      </div>

      <div className="flex-1 w-full space-y-2">
        {distribution.map((row) => (
          <div key={row.star} className="flex items-center gap-3 text-xs">
            <span className="w-10 inline-flex items-center gap-1 font-medium text-slate-700">
              {row.star} <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            </span>
            <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-400 transition-all"
                style={{ width: `${row.percent}%` }}
              />
            </div>
            <span className="w-12 text-right text-slate-500">{row.count} ({row.percent}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}

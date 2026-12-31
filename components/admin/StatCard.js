export default function StatCard({ label, value, hint, icon: Icon, tone = "slate" }) {
  const toneMap = {
    slate: "bg-slate-100 text-slate-700",
    indigo: "bg-indigo-50 text-indigo-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    sky: "bg-sky-50 text-sky-700",
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start justify-between gap-3 shadow-sm">
      <div className="space-y-1">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        {hint && <p className="text-[11px] text-slate-500">{hint}</p>}
      </div>
      {Icon && (
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${toneMap[tone] || toneMap.slate}`}>
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}

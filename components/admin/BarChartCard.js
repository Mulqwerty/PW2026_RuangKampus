export default function BarChartCard({ title, subtitle, items = [] }) {
  const maxVal = Math.max(1, ...items.map((item) => Number(item.value) || 0));
  const total = items.reduce((acc, item) => acc + (Number(item.value) || 0), 0);

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div>
        <h2 className="text-sm font-bold text-slate-900">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-slate-500 py-6 text-center">Belum ada data untuk ditampilkan.</p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const val = Number(item.value) || 0;
            const widthPct = Math.round((val / maxVal) * 100);
            const sharePct = total > 0 ? Math.round((val / total) * 100) : 0;
            return (
              <div key={item.key || item.id || item.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">{item.label}</span>
                  <span className="text-slate-600 font-semibold">
                    {val} <span className="font-normal text-slate-400">({sharePct}%)</span>
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${item.color || "bg-indigo-500"}`}
                    style={{ width: `${val > 0 ? Math.max(4, widthPct) : 0}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

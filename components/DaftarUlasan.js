export default function DaftarUlasan({ ulasans = [] }) {
  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-slate-900">
        Ulasan Pengguna ({ulasans.length})
      </h2>
      {ulasans.length === 0 ? (
        <p className="text-sm text-slate-500">
          Belum ada ulasan untuk ruangan ini. Jadilah yang pertama memberikan penilaian!
        </p>
      ) : (
        <div className="space-y-3">
          {ulasans.map((u) => (
            <div key={u.id} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">{u.user?.name || 'Mahasiswa'}</p>
                <span className="text-xs font-bold text-amber-600">Rating: {u.rating} / 5</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{u.komentar}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

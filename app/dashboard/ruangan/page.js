import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function KelolaRuanganPage() {
  const daftarRuangan = await prisma.ruangan.findMany({
    include: { kategori: true, fasilitas: true },
    orderBy: { id: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kelola Data Ruangan</h1>
          <p className="text-sm text-slate-600">Daftar seluruh ruangan kampus beserta kategori dan fasilitasnya.</p>
        </div>
        <Link href="/dashboard" className="text-sm font-medium text-blue-600 hover:underline">
          &larr; Kembali ke Dashboard
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Nama Ruangan</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Kapasitas</th>
              <th className="px-4 py-3">Fasilitas (Many-to-Many)</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {daftarRuangan.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold text-slate-900">
                  {r.nama}
                  <div className="text-xs font-normal text-slate-500">{r.lokasi}</div>
                </td>
                <td className="px-4 py-3">{r.kategori.nama}</td>
                <td className="px-4 py-3">{r.kapasitas} Orang</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {r.fasilitas.map((f) => (
                      <span key={f.id} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
                        {f.nama}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.tersedia ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                    {r.tersedia ? 'Tersedia' : 'Dipakai'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

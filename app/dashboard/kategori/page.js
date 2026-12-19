import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function KelolaKategoriFasilitasPage() {
  const [daftarKategori, daftarFasilitas] = await Promise.all([
    prisma.kategori.findMany({
      include: { _count: { select: { ruangans: true } } },
      orderBy: { id: 'asc' },
    }),
    prisma.fasilitas.findMany({
      orderBy: { id: 'asc' },
    }),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Master Kategori &amp; Fasilitas</h1>
          <p className="text-sm text-slate-600">Data referensi kategori ruangan dan fasilitas pendukung.</p>
        </div>
        <Link href="/dashboard" className="text-sm font-medium text-blue-600 hover:underline">
          &larr; Kembali ke Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Daftar Kategori ({daftarKategori.length})</h2>
          <ul className="mt-4 divide-y divide-slate-200">
            {daftarKategori.map((k) => (
              <li key={k.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-semibold text-slate-900">{k.nama}</p>
                  <p className="text-xs text-slate-500">{k.deskripsi}</p>
                </div>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                  {k._count.ruangans} Ruangan
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Daftar Fasilitas ({daftarFasilitas.length})</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {daftarFasilitas.map((f) => (
              <span key={f.id} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700">
                {f.nama}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

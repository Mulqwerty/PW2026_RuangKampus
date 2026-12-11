import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Users, MapPin, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [totalRuangan, totalKategori, ruanganUnggulan] = await Promise.all([
    prisma.ruangan.count(),
    prisma.kategori.count(),
    prisma.ruangan.findMany({
      take: 3,
      include: { kategori: true, fasilitas: true },
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-gradient-to-br from-blue-700 to-slate-900 px-6 py-14 text-white sm:px-12">
        <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
          Portal Sarana &amp; Prasarana Kampus
        </span>
        <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
          Pinjam Ruangan Kampus Jadi Lebih Cepat &amp; Terjadwal.
        </h1>
        <p className="mt-4 max-w-xl text-base text-blue-100 sm:text-lg">
          Cek ketersediaan laboratorium komputer, aula seminar, hingga ruang diskusi organisasi secara real-time dalam satu platform.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/ruangan"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow hover:bg-blue-50"
          >
            Jelajahi Daftar Ruangan <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/tentang"
            className="rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Pelajari Alur Peminjaman
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-500">Total Ruangan Terdaftar</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalRuangan} Ruangan</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-500">Kategori Fasilitas</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalKategori} Kategori</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-500">Status Layanan</p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">Aktif 24/7</p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Ruangan Terbaru</h2>
            <p className="text-sm text-slate-600">Beberapa ruangan populer yang dapat langsung Anda ajukan peminjamannya.</p>
          </div>
          <Link href="/ruangan" className="text-sm font-semibold text-blue-600 hover:underline">
            Lihat Semua &rarr;
          </Link>
        </div>

        {ruanganUnggulan.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            Belum ada data ruangan. Jalankan seed database terlebih dahulu.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ruanganUnggulan.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <img
                  src={item.gambarUrl || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'}
                  alt={item.nama}
                  className="h-44 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                      {item.kategori.nama}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        item.tersedia
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {item.tersedia ? 'Tersedia' : 'Sedang Dipakai'}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{item.nama}</h3>
                  <div className="mt-2 space-y-1 text-xs text-slate-500">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" /> {item.lokasi}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" /> Kapasitas {item.kapasitas} Orang
                    </p>
                  </div>
                  <div className="mt-auto pt-4">
                    <Link
                      href={`/ruangan/${item.slug}`}
                      className="block w-full rounded-lg bg-slate-900 py-2 text-center text-sm font-semibold text-white hover:bg-slate-800"
                    >
                      Detail Ruangan
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

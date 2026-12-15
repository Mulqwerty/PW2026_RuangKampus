import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Dashboard Admin',
};

export default async function DashboardPage() {
  const [totalRuangan, totalKategori, totalFasilitas, totalBooking] = await Promise.all([
    prisma.ruangan.count(),
    prisma.kategori.count(),
    prisma.fasilitas.count(),
    prisma.booking.count(),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Admin RuangKampus</h1>
          <p className="text-sm text-slate-600">Ringkasan data sarana ruangan, fasilitas, dan pengajuan peminjaman.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard/ruangan" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            Kelola Ruangan
          </Link>
          <Link href="/dashboard/kategori" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Kategori &amp; Fasilitas
          </Link>
          <Link href="/dashboard/booking" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Persetujuan Booking
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Ruangan</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalRuangan}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Kategori</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalKategori}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Jenis Fasilitas</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalFasilitas}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Pengajuan Booking</p>
          <p className="mt-2 text-3xl font-bold text-blue-600">{totalBooking}</p>
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Booking Saya',
};

export default async function BookingSayaPage() {
  const daftarBooking = await prisma.booking.findMany({
    include: { ruangan: true, user: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Riwayat Pengajuan Booking</h1>
        <p className="text-sm text-slate-600">Pantau status persetujuan peminjaman ruangan yang telah diajukan.</p>
      </div>

      {daftarBooking.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-medium text-slate-700">Belum ada pengajuan peminjaman ruangan.</p>
          <p className="mt-1 text-sm text-slate-500">Pilih ruangan yang tersedia untuk mulai mengajukan jadwal.</p>
          <Link href="/ruangan" className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
            Lihat Daftar Ruangan
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {daftarBooking.map((b) => (
            <div key={b.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <div>
                <h2 className="font-bold text-slate-900">{b.ruangan.nama}</h2>
                <p className="text-xs text-slate-500">
                  {new Date(b.tanggalPinjam).toLocaleDateString('id-ID')} &bull; {b.jamMulai} - {b.jamSelesai}
                </p>
                <p className="mt-1 text-sm text-slate-600">Keperluan: {b.keperluan}</p>
              </div>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                {b.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

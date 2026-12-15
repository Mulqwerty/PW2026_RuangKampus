import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function KelolaBookingAdminPage() {
  const daftarBooking = await prisma.booking.findMany({
    include: {
      user: { select: { name: true, email: true } },
      ruangan: { select: { nama: true, lokasi: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Persetujuan Peminjaman Ruangan</h1>
          <p className="text-sm text-slate-600">Verifikasi pengajuan booking mahasiswa dan organisasi kampus.</p>
        </div>
        <Link href="/dashboard" className="text-sm font-medium text-blue-600 hover:underline">
          &larr; Kembali ke Dashboard
        </Link>
      </div>

      {daftarBooking.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Belum ada data pengajuan booking masuk.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3">Peminjam</th>
                <th className="px-4 py-3">Ruangan</th>
                <th className="px-4 py-3">Jadwal</th>
                <th className="px-4 py-3">Keperluan</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {daftarBooking.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-3 font-medium text-slate-900">{b.user.name}</td>
                  <td className="px-4 py-3">{b.ruangan.nama}</td>
                  <td className="px-4 py-3 text-xs">
                    {new Date(b.tanggalPinjam).toLocaleDateString('id-ID')} ({b.jamMulai}-{b.jamSelesai})
                  </td>
                  <td className="px-4 py-3">{b.keperluan}</td>
                  <td className="px-4 py-3 font-semibold">{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
        404 Not Found
      </span>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 max-w-md text-slate-600">
        Maaf, halaman atau data ruangan yang Anda cari tidak tersedia di sistem RuangKampus.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}

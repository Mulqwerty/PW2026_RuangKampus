export const metadata = {
  title: 'Tentang RuangKampus',
  description: 'Informasi sistem peminjaman ruangan dan fasilitas laboratorium kampus.',
};

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-8">
      <h1 className="text-3xl font-bold text-slate-900">Tentang RuangKampus</h1>
      <p className="leading-relaxed text-slate-600">
        <strong>RuangKampus</strong> adalah aplikasi web fullstack yang dikembangkan untuk mempermudah mahasiswa, organisasi kemahasiswaan (UKM/Himpunan), serta dosen dalam melihat ketersediaan dan mengajukan peminjaman ruangan di lingkungan kampus.
      </p>

      <div className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Alur Peminjaman Ruangan</h2>
        <ol className="list-decimal space-y-2 pl-5 text-slate-600">
          <li>Pengunjung dapat menelusuri daftar ruangan, melakukan pencarian langsung, dan melihat kelengkapan fasilitas setiap ruangan.</li>
          <li>Mahasiswa/pengguna melakukan registrasi dan login ke dalam sistem.</li>
          <li>Pengguna memilih ruangan yang tersedia, mengecek prakiraan cuaca kampus pada tanggal kegiatan, dan mengirim formulir pengajuan booking.</li>
          <li>Admin sarana prasarana memverifikasi jadwal dan menyetujui atau menolak pengajuan melalui Dashboard Admin.</li>
        </ol>
      </div>
    </div>
  );
}

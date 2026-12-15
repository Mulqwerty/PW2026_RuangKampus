const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Memulai seeding database RuangKampus...');

  const katLab = await prisma.kategori.upsert({
    where: { slug: 'laboratorium' },
    update: {},
    create: {
      nama: 'Laboratorium Komputer',
      slug: 'laboratorium',
      deskripsi: 'Ruang praktikum dilengkapi PC spesifikasi tinggi dan jaringan kampus.',
    },
  });

  const katAula = await prisma.kategori.upsert({
    where: { slug: 'aula-seminar' },
    update: {},
    create: {
      nama: 'Aula & Ruang Seminar',
      slug: 'aula-seminar',
      deskripsi: 'Ruangan kapasitas besar untuk kuliah umum, workshop, dan seminar.',
    },
  });

  const katRapat = await prisma.kategori.upsert({
    where: { slug: 'ruang-rapat' },
    update: {},
    create: {
      nama: 'Ruang Rapat & Diskusi',
      slug: 'ruang-rapat',
      deskripsi: 'Ruang kondusif untuk rapat organisasi, UKM, dan bimbingan kelompok.',
    },
  });

  const daftarFasilitas = [
    { nama: 'Proyektor LCD', ikon: 'Projector' },
    { nama: 'AC Sentral', ikon: 'Wind' },
    { nama: 'Wi-Fi Kampus 1Gbps', ikon: 'Wifi' },
    { nama: 'Whiteboard Kaca', ikon: 'SquarePen' },
    { nama: 'Sound System & Mic', ikon: 'Volume2' },
    { nama: 'Smart TV 65 Inch', ikon: 'Tv' },
  ];

  const fasilitasMap = {};
  for (const f of daftarFasilitas) {
    const created = await prisma.fasilitas.upsert({
      where: { nama: f.nama },
      update: {},
      create: f,
    });
    fasilitasMap[f.nama] = created.id;
  }

  const dataRuangan = [
    {
      nama: 'Lab Rekayasa Perangkat Lunak',
      slug: 'lab-rekayasa-perangkat-lunak',
      lokasi: 'Gedung Teknik Informatika Lt. 2',
      kapasitas: 40,
      deskripsi: 'Laboratorium utama praktikum pemrograman web, basis data, dan pengembangan aplikasi.',
      gambarUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
      tersedia: true,
      kategoriId: katLab.id,
      fasilitasIds: [fasilitasMap['Proyektor LCD'], fasilitasMap['AC Sentral'], fasilitasMap['Wi-Fi Kampus 1Gbps'], fasilitasMap['Whiteboard Kaca']],
    },
    {
      nama: 'Lab Jaringan & Keamanan Siber',
      slug: 'lab-jaringan-keamanan-siber',
      lokasi: 'Gedung Teknik Informatika Lt. 3',
      kapasitas: 35,
      deskripsi: 'Dilengkapi perangkat router Cisco, server rack, dan simulasi topologi jaringan.',
      gambarUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
      tersedia: true,
      kategoriId: katLab.id,
      fasilitasIds: [fasilitasMap['AC Sentral'], fasilitasMap['Wi-Fi Kampus 1Gbps'], fasilitasMap['Whiteboard Kaca']],
    },
    {
      nama: 'Lab Multimedia & Desain UI/UX',
      slug: 'lab-multimedia-desain-uiux',
      lokasi: 'Gedung Teknik Informatika Lt. 2',
      kapasitas: 30,
      deskripsi: 'Studio komputer iMac dan workstation grafis untuk desain antarmuka dan animasi.',
      gambarUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
      tersedia: true,
      kategoriId: katLab.id,
      fasilitasIds: [fasilitasMap['Smart TV 65 Inch'], fasilitasMap['AC Sentral'], fasilitasMap['Wi-Fi Kampus 1Gbps']],
    },
    {
      nama: 'Aula Utama Mandala Fakultas Teknik',
      slug: 'aula-utama-mandala',
      lokasi: 'Gedung Rektorat & Aula Lt. 1',
      kapasitas: 250,
      deskripsi: 'Aula besar berstandar konferensi untuk seminar nasional, wisuda lokal, dan kuliah tamu.',
      gambarUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80',
      tersedia: true,
      kategoriId: katAula.id,
      fasilitasIds: [fasilitasMap['Proyektor LCD'], fasilitasMap['AC Sentral'], fasilitasMap['Sound System & Mic'], fasilitasMap['Wi-Fi Kampus 1Gbps']],
    },
    {
      nama: 'Mini Theater & Ruang Seminar B',
      slug: 'mini-theater-ruang-seminar-b',
      lokasi: 'Gedung B Lt. 1',
      kapasitas: 80,
      deskripsi: 'Ruang presentasi bertingkat dengan akustik optimal untuk bedah buku dan workshop.',
      gambarUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80',
      tersedia: true,
      kategoriId: katAula.id,
      fasilitasIds: [fasilitasMap['Proyektor LCD'], fasilitasMap['AC Sentral'], fasilitasMap['Sound System & Mic']],
    },
    {
      nama: 'Ruang Rapat Himpunan Mahasiswa (HMTIF)',
      slug: 'ruang-rapat-hmtif',
      lokasi: 'Gedung Student Center Lt. 1',
      kapasitas: 20,
      deskripsi: 'Ruang koordinasi pengurus himpunan mahasiswa dan panitia kegiatan kampus.',
      gambarUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
      tersedia: true,
      kategoriId: katRapat.id,
      fasilitasIds: [fasilitasMap['Smart TV 65 Inch'], fasilitasMap['Whiteboard Kaca'], fasilitasMap['Wi-Fi Kampus 1Gbps']],
    },
    {
      nama: 'Ruang Diskusi Kelompok Cendekia 1',
      slug: 'ruang-diskusi-cendekia-1',
      lokasi: 'Gedung Perpustakaan Lt. 2',
      kapasitas: 12,
      deskripsi: 'Ruang diskusi kedap suara untuk kerja kelompok tugas besar dan persiapan lomba.',
      gambarUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
      tersedia: true,
      kategoriId: katRapat.id,
      fasilitasIds: [fasilitasMap['AC Sentral'], fasilitasMap['Whiteboard Kaca'], fasilitasMap['Wi-Fi Kampus 1Gbps']],
    },
    {
      nama: 'Ruang Diskusi Kelompok Cendekia 2',
      slug: 'ruang-diskusi-cendekia-2',
      lokasi: 'Gedung Perpustakaan Lt. 2',
      kapasitas: 12,
      deskripsi: 'Ruang kolaborasi tim dilengkapi layar presentasi nirkabel dan papan tulis.',
      gambarUrl: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=900&q=80',
      tersedia: false,
      kategoriId: katRapat.id,
      fasilitasIds: [fasilitasMap['Smart TV 65 Inch'], fasilitasMap['AC Sentral'], fasilitasMap['Wi-Fi Kampus 1Gbps']],
    },
    {
      nama: 'Lab Kecerdasan Buatan & Data Science',
      slug: 'lab-kecerdasan-buatan-data-science',
      lokasi: 'Gedung Teknik Informatika Lt. 4',
      kapasitas: 32,
      deskripsi: 'Laboratorium riset machine learning dengan server GPU lokal untuk pelatihan model AI.',
      gambarUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
      tersedia: true,
      kategoriId: katLab.id,
      fasilitasIds: [fasilitasMap['Proyektor LCD'], fasilitasMap['AC Sentral'], fasilitasMap['Wi-Fi Kampus 1Gbps'], fasilitasMap['Whiteboard Kaca']],
    },
    {
      nama: 'Ruang Sidang Tugas Akhir & Rapat Dosen',
      slug: 'ruang-sidang-tugas-akhir',
      lokasi: 'Gedung Dekanat Lt. 2',
      kapasitas: 25,
      deskripsi: 'Ruang formal untuk pelaksanaan sidang skripsi, seminar proposal, dan rapat jurusan.',
      gambarUrl: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=900&q=80',
      tersedia: true,
      kategoriId: katRapat.id,
      fasilitasIds: [fasilitasMap['Smart TV 65 Inch'], fasilitasMap['AC Sentral'], fasilitasMap['Sound System & Mic'], fasilitasMap['Wi-Fi Kampus 1Gbps']],
    },
  ];

  for (const r of dataRuangan) {
    const { fasilitasIds, ...ruanganData } = r;
    await prisma.ruangan.upsert({
      where: { slug: ruanganData.slug },
      update: {},
      create: {
        ...ruanganData,
        fasilitas: {
          connect: fasilitasIds.map((id) => ({ id })),
        },
      },
    });
  }

  console.log('Seeding selesai: 3 Kategori, 6 Fasilitas, dan 10 Ruangan berhasil dibuat.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

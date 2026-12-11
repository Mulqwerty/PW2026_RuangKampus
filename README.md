# RuangKampus

Aplikasi web fullstack sistem peminjaman ruangan dan fasilitas kampus (Laboratorium, Aula Seminar, dan Ruang Rapat) berbasis Next.js 16 App Router, Prisma ORM, Supabase PostgreSQL, dan Better Auth.

- **Tim** : [Isi Nama Tim Kalian, misal: Tim ByteForge]
- **Live** : https://pw2026-ruangkampus.vercel.app
- **Mentor** : [Isi Nama Mentor Praktikum]

## Anggota & Pembagian Fitur

| Nama | NPM | Peran | Fitur yang Dipegang (UI sampai Database) |
| :--- | :--- | :--- | :--- |
| Azriel | [NPM Azriel] | Ketua | Autentikasi & Role (Better Auth), Setup Database, Proteksi Dashboard Admin, Deploy Vercel |
| Farid | [NPM Farid] | Anggota 1 | Katalog Publik (Beranda, Daftar Ruangan Live Search & Filter, Detail `[slug]` + API Cuaca Open-Meteo, Tentang, 404) & `GET /api/ruangan` |
| Ardhi | [NPM Ardhi] | Anggota 2 | Dashboard Statistik, CRUD Ruangan & Relasi Many-to-Many Fasilitas, `POST/PATCH/DELETE /api/ruangan`, Upload Gambar Supabase Storage |
| Marsya | [NPM Marsya] | Anggota 3 | Fitur Transaksi Booking User (`/booking-saya`), Approval Booking Admin (`/dashboard/booking`), & Export Laporan PDF |
| Erik | [NPM Erik] | Anggota 4 | CRUD Master Kategori & Fasilitas (`/dashboard/kategori`) serta Fitur Ulasan & Rating Ruangan |

## Akun Demo

- **Admin** : `admin@demo.id` / `Admin12345!`
- **User** : `user@demo.id` / `User12345!`

## Entity Relationship Diagram (ERD)

![ERD](docs/erd.png)

## Tech Stack & API Publik

- **Framework**: Next.js 16 (App Router, JavaScript)
- **Styling**: Tailwind CSS v4 & Lucide React
- **Database & ORM**: PostgreSQL (Supabase) + Prisma ORM
- **Autentikasi**: Better Auth (Email & Password + Role-based Access Control)
- **API Publik**: [Open-Meteo Weather Forecast API](https://open-meteo.com/)
- **Deployment**: Vercel

## AI Log

| Tanggal | Anggota | Fitur / File | Prompt / Tujuan Penggunaan AI | Bagian yang Dimodifikasi / Dipahami |
| :--- | :--- | :--- | :--- | :--- |
| Minggu 1 | Azriel | Setup & Prisma | Merancang skema 5 model Prisma dengan relasi many-to-many | Menyesuaikan atribut tabel & relasi |
| Minggu 1 | Farid | Katalog Publik | Membuat layout, navbar, beranda, dan GET /api/ruangan | Menyesuaikan query Prisma & desain Tailwind |
| Minggu 1 | Ardhi | Seed & Dashboard | Membuat 10 data seed ruangan & ringkasan statistik | Mengisi data ruangan kampus & fasilitas |
| Minggu 1 | Marsya | Modul Booking | Membuat halaman booking-saya & GET /api/booking | Menyesuaikan relasi user dan ruangan |
| Minggu 1 | Erik | Kategori & Ulasan | Membuat master kategori/fasilitas & komponen ulasan | Menyesuaikan tampilan kartu ulasan |

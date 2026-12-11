import './globals.css';

export const metadata = {
  title: 'RuangKampus — Sistem Peminjaman Ruangan Kampus',
  description: 'Platform peminjaman ruangan dan fasilitas kampus.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: {
    default: 'RuangKampus — Sistem Peminjaman Ruangan Kampus',
    template: '%s | RuangKampus',
  },
  description:
    'Platform peminjaman ruang laboratorium, aula seminar, dan ruang diskusi kampus secara online dan transparan.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

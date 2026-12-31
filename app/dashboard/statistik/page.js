import { headers } from "next/headers";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import * as prismaMod from "@/lib/prisma";
import * as authMod from "@/lib/auth";
import StatistikDashboardClient from "@/components/admin/StatistikDashboardClient";

export const metadata = {
  title: "Statistik Dashboard — RuangKampus",
};

const getPrisma = () => prismaMod["prisma"] ?? prismaMod["default"];
const getAuth = () => authMod["auth"] ?? authMod["default"];

export default async function DashboardStatistikPage() {
  const auth = getAuth();
  const hdrs = await headers();
  const session = await auth?.api?.getSession({ headers: hdrs }).catch(() => null);

  let isAdmin = false;
  if (session?.user?.id) {
    const prisma = getPrisma();
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true },
    });
    isAdmin = user?.role === "admin";
  }

  if (!isAdmin) {
    return (
      <main className="max-w-lg mx-auto my-20 px-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm space-y-3">
          <ShieldAlert className="w-10 h-10 mx-auto text-rose-600" />
          <h1 className="text-xl font-bold text-slate-900">Akses Khusus Administrator</h1>
          <p className="text-sm text-slate-600">Masuk sebagai admin untuk melihat analitik dan statistik peminjaman ruangan.</p>
          <Link href="/dashboard" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium">
            Kembali ke Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 mb-2">
          <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Statistik & Analitik Ruangan</h1>
        <p className="text-sm text-slate-600">Ringkasan utilisasi ruangan, distribusi status peminjaman, dan performa kategori.</p>
      </div>
      <StatistikDashboardClient />
    </main>
  );
}

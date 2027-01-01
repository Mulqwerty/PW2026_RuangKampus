import { headers } from "next/headers";
import * as prismaMod from "@/lib/prisma";
import * as authMod from "@/lib/auth";
import UlasanPublikClient from "@/components/ulasan/UlasanPublikClient";

export const metadata = {
  title: "Ulasan & Rating Ruangan — RuangKampus",
  description: "Rekap penilaian kepuasan dan ulasan pengguna terhadap seluruh ruangan kampus.",
};

const getPrisma = () => prismaMod["prisma"] ?? prismaMod["default"];
const getAuth = () => authMod["auth"] ?? authMod["default"];

export default async function UlasanPage() {
  const auth = getAuth();
  const hdrs = await headers();
  const session = await auth?.api?.getSession({ headers: hdrs }).catch(() => null);

  let currentUserId = null;
  let isAdmin = false;
  if (session?.user?.id) {
    currentUserId = session.user.id;
    const prisma = getPrisma();
    const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
    isAdmin = user?.role === "admin";
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Ulasan & Rating Ruangan</h1>
        <p className="text-sm text-slate-600 mt-1">
          Lihat pengalaman mahasiswa dan berikan penilaian jujur mengenai fasilitas serta kenyamanan ruangan kampus.
        </p>
      </div>
      <UlasanPublikClient currentUserId={currentUserId} isAdmin={isAdmin} />
    </main>
  );
}

import { headers } from "next/headers";
import { NextResponse } from "next/server";
import * as prismaMod from "@/lib/prisma";
import * as authMod from "@/lib/auth";
import {
  buildBookingStatusBreakdown,
  buildKategoriDistribution,
  rankTopRuangan,
} from "@/lib/statistik-utils";

const getPrisma = () => prismaMod["prisma"] ?? prismaMod["default"];
const getAuth = () => authMod["auth"] ?? authMod["default"];

export async function GET() {
  try {
    const auth = getAuth();
    const hdrs = await headers();
    const session = await auth?.api?.getSession({ headers: hdrs });
    if (!session?.user) {
      return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
    }
    const prisma = getPrisma();
    const me = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
    if (me?.role !== "admin") {
      return NextResponse.json({ error: "Akses khusus administrator." }, { status: 403 });
    }

    const [
      totalRuangan,
      ruanganTersedia,
      totalKategori,
      totalFasilitas,
      totalUser,
      bookings,
      kategoris,
      ruangans,
    ] = await Promise.all([
      prisma.ruangan.count(),
      prisma.ruangan.count({ where: { tersedia: true } }),
      prisma.kategori.count(),
      prisma.fasilitas.count(),
      prisma.user.count(),
      prisma.booking.findMany({ select: { status: true } }),
      prisma.kategori.findMany({ include: { _count: { select: { ruangans: true } } } }),
      prisma.ruangan.findMany({
        include: {
          kategori: { select: { nama: true } },
          ulasans: { select: { rating: true } },
          _count: { select: { bookings: true } },
        },
      }),
    ]);

    return NextResponse.json({
      kpi: {
        totalRuangan,
        ruanganTersedia,
        totalKategori,
        totalFasilitas,
        totalUser,
        totalBooking: bookings.length,
        bookingPending: bookings.filter((b) => b.status === "PENDING").length,
      },
      bookingStatus: buildBookingStatusBreakdown(bookings),
      kategoriDistribution: buildKategoriDistribution(kategoris),
      topRuangan: rankTopRuangan(ruangans, 5),
    });
  } catch (err) {
    console.error("[GET /api/statistik]", err);
    return NextResponse.json({ error: "Gagal mengambil statistik dashboard." }, { status: 500 });
  }
}

import { headers } from "next/headers";
import { NextResponse } from "next/server";
import * as prismaMod from "@/lib/prisma";
import * as authMod from "@/lib/auth";
import { calculateRatingSummary, validateUlasanPayload } from "@/lib/ulasan-utils";

const getPrisma = () => prismaMod["prisma"] ?? prismaMod["default"];
const getAuth = () => authMod["auth"] ?? authMod["default"];

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const ruanganIdParam = searchParams.get("ruanganId");
    const minRatingParam = searchParams.get("minRating");

    const where = {};
    if (ruanganIdParam) {
      const rid = Number(ruanganIdParam);
      if (Number.isInteger(rid) && rid > 0) where.ruanganId = rid;
    }
    if (minRatingParam) {
      const mr = Number(minRatingParam);
      if (Number.isInteger(mr) && mr >= 1 && mr <= 5) {
        where.rating = { gte: mr };
      }
    }

    const prisma = getPrisma();
    const [ulasans, ruangans] = await Promise.all([
      prisma.ulasan.findMany({
        where,
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { id: true, name: true } },
          ruangan: { select: { id: true, nama: true, slug: true } },
        },
      }),
      prisma.ruangan.findMany({ orderBy: { nama: "asc" }, select: { id: true, nama: true, slug: true } }),
    ]);

    return NextResponse.json({
      data: ulasans,
      summary: calculateRatingSummary(ulasans),
      ruangans,
    });
  } catch (err) {
    console.error("[GET /api/ulasan]", err);
    return NextResponse.json({ error: "Gagal mengambil daftar ulasan." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const auth = getAuth();
    const hdrs = await headers();
    const session = await auth?.api?.getSession({ headers: hdrs }).catch(() => null);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Silakan login terlebih dahulu untuk memberi ulasan." }, { status: 401 });
    }

    const body = await request.json();
    const check = validateUlasanPayload(body, { requireRuanganId: true });
    if (!check.valid) {
      return NextResponse.json({ error: check.errors[0], details: check.errors }, { status: 400 });
    }

    const prisma = getPrisma();
    const ruangan = await prisma.ruangan.findUnique({ where: { id: check.data.ruanganId }, select: { id: true } });
    if (!ruangan) {
      return NextResponse.json({ error: "Ruangan tidak ditemukan." }, { status: 404 });
    }

    const duplicate = await prisma.ulasan.findFirst({
      where: { userId: session.user.id, ruanganId: check.data.ruanganId },
      select: { id: true },
    });
    if (duplicate) {
      return NextResponse.json(
        { error: "Anda sudah pernah mengirim ulasan untuk ruangan ini. Silakan edit ulasan Anda." },
        { status: 409 }
      );
    }

    const created = await prisma.ulasan.create({
      data: {
        ...check.data,
        userId: session.user.id,
      },
      include: {
        user: { select: { id: true, name: true } },
        ruangan: { select: { id: true, nama: true, slug: true } },
      },
    });

    return NextResponse.json({ message: "Ulasan berhasil ditambahkan.", data: created }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/ulasan]", err);
    return NextResponse.json({ error: "Gagal mengirim ulasan." }, { status: 500 });
  }
}

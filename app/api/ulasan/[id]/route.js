import { headers } from "next/headers";
import { NextResponse } from "next/server";
import * as prismaMod from "@/lib/prisma";
import * as authMod from "@/lib/auth";
import { validateUlasanPayload } from "@/lib/ulasan-utils";

const getPrisma = () => prismaMod["prisma"] ?? prismaMod["default"];
const getAuth = () => authMod["auth"] ?? authMod["default"];

async function getCurrentUser() {
  const auth = getAuth();
  const hdrs = await headers();
  const session = await auth?.api?.getSession({ headers: hdrs }).catch(() => null);
  if (!session?.user?.id) return null;
  const prisma = getPrisma();
  return prisma.user.findUnique({ where: { id: session.user.id }, select: { id: true, role: true } });
}

export async function PATCH(request, context) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });

  try {
    const { id } = await context.params;
    const ulasanId = Number(id);
    if (!Number.isInteger(ulasanId) || ulasanId <= 0) {
      return NextResponse.json({ error: "ID ulasan tidak valid." }, { status: 400 });
    }

    const prisma = getPrisma();
    const existing = await prisma.ulasan.findUnique({ where: { id: ulasanId } });
    if (!existing) return NextResponse.json({ error: "Ulasan tidak ditemukan." }, { status: 404 });

    if (user.role !== "admin" && existing.userId !== user.id) {
      return NextResponse.json({ error: "Anda tidak berhak mengubah ulasan ini." }, { status: 403 });
    }

    const body = await request.json();
    const check = validateUlasanPayload(body, { requireRuanganId: false });
    if (!check.valid) {
      return NextResponse.json({ error: check.errors[0], details: check.errors }, { status: 400 });
    }

    const updated = await prisma.ulasan.update({
      where: { id: ulasanId },
      data: { rating: check.data.rating, komentar: check.data.komentar },
      include: {
        user: { select: { id: true, name: true } },
        ruangan: { select: { id: true, nama: true, slug: true } },
      },
    });
    return NextResponse.json({ message: "Ulasan berhasil diperbarui.", data: updated });
  } catch (err) {
    console.error("[PATCH /api/ulasan/[id]]", err);
    return NextResponse.json({ error: "Gagal memperbarui ulasan." }, { status: 500 });
  }
}

export async function DELETE(_request, context) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });

  try {
    const { id } = await context.params;
    const ulasanId = Number(id);
    if (!Number.isInteger(ulasanId) || ulasanId <= 0) {
      return NextResponse.json({ error: "ID ulasan tidak valid." }, { status: 400 });
    }

    const prisma = getPrisma();
    const existing = await prisma.ulasan.findUnique({ where: { id: ulasanId } });
    if (!existing) return NextResponse.json({ error: "Ulasan tidak ditemukan." }, { status: 404 });

    if (user.role !== "admin" && existing.userId !== user.id) {
      return NextResponse.json({ error: "Anda tidak berhak menghapus ulasan ini." }, { status: 403 });
    }

    await prisma.ulasan.delete({ where: { id: ulasanId } });
    return NextResponse.json({ message: "Ulasan berhasil dihapus." });
  } catch (err) {
    console.error("[DELETE /api/ulasan/[id]]", err);
    return NextResponse.json({ error: "Gagal menghapus ulasan." }, { status: 500 });
  }
}

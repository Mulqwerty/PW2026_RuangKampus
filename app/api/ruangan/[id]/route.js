import { headers } from "next/headers";
import { NextResponse } from "next/server";
import * as prismaMod from "@/lib/prisma";
import * as authMod from "@/lib/auth";
import { validateRuanganPayload } from "@/lib/ruangan-validation";

const getPrisma = () => prismaMod["prisma"] ?? prismaMod["default"];
const getAuth = () => authMod["auth"] ?? authMod["default"];

async function verifyAdmin() {
  const auth = getAuth();
  if (!auth?.api?.getSession) {
    return NextResponse.json({ error: "Autentikasi tidak tersedia." }, { status: 500 });
  }
  const hdrs = await headers();
  const session = await auth.api.getSession({ headers: hdrs });
  if (!session?.user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
  if (user?.role !== "admin") {
    return NextResponse.json({ error: "Khusus administrator." }, { status: 403 });
  }
  return null;
}

export async function GET(_request, context) {
  try {
    const { id } = await context.params;
    const roomId = Number(id);
    if (!Number.isInteger(roomId) || roomId <= 0) {
      return NextResponse.json({ error: "ID ruangan tidak valid." }, { status: 400 });
    }

    const prisma = getPrisma();
    const ruangan = await prisma.ruangan.findUnique({
      where: { id: roomId },
      include: {
        kategori: true,
        fasilitas: { orderBy: { nama: "asc" } },
        _count: { select: { bookings: true, ulasans: true } },
      },
    });
    if (!ruangan) {
      return NextResponse.json({ error: "Ruangan tidak ditemukan." }, { status: 404 });
    }
    return NextResponse.json({ data: ruangan });
  } catch (err) {
    console.error("[GET /api/ruangan/[id]]", err);
    return NextResponse.json({ error: "Gagal memuat data ruangan." }, { status: 500 });
  }
}

export async function PATCH(request, context) {
  const denied = await verifyAdmin();
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const roomId = Number(id);
    if (!Number.isInteger(roomId) || roomId <= 0) {
      return NextResponse.json({ error: "ID ruangan tidak valid." }, { status: 400 });
    }

    const body = await request.json();
    const check = validateRuanganPayload(body, { partial: true });
    if (!check.valid) {
      return NextResponse.json({ error: check.errors[0], details: check.errors }, { status: 400 });
    }

    const updateData = { ...check.data };
    if (check.fasilitasIds !== undefined) {
      updateData.fasilitas = {
        set: check.fasilitasIds.map((fid) => ({ id: fid })),
      };
    }

    const prisma = getPrisma();
    const updated = await prisma.ruangan.update({
      where: { id: roomId },
      data: updateData,
      include: { kategori: true, fasilitas: true },
    });

    return NextResponse.json({ message: "Ruangan berhasil diperbarui.", data: updated });
  } catch (err) {
    if (err?.code === "P2025") {
      return NextResponse.json({ error: "Ruangan tidak ditemukan." }, { status: 404 });
    }
    if (err?.code === "P2002") {
      return NextResponse.json({ error: "Slug ruangan sudah digunakan." }, { status: 409 });
    }
    console.error("[PATCH /api/ruangan/[id]]", err);
    return NextResponse.json({ error: "Gagal memperbarui ruangan." }, { status: 500 });
  }
}

export async function DELETE(_request, context) {
  const denied = await verifyAdmin();
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const roomId = Number(id);
    if (!Number.isInteger(roomId) || roomId <= 0) {
      return NextResponse.json({ error: "ID ruangan tidak valid." }, { status: 400 });
    }

    const prisma = getPrisma();
    await prisma.ruangan.delete({ where: { id: roomId } });
    return NextResponse.json({ message: "Ruangan berhasil dihapus." });
  } catch (err) {
    if (err?.code === "P2025") {
      return NextResponse.json({ error: "Ruangan tidak ditemukan." }, { status: 404 });
    }
    console.error("[DELETE /api/ruangan/[id]]", err);
    return NextResponse.json({ error: "Gagal menghapus ruangan." }, { status: 500 });
  }
}

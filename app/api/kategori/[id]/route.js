import { headers } from "next/headers";
import { NextResponse } from "next/server";
import * as prismaMod from "@/lib/prisma";
import * as authMod from "@/lib/auth";
import { validateKategoriPayload } from "@/lib/master-validation";

const getPrisma = () => prismaMod["prisma"] ?? prismaMod["default"];
const getAuth = () => authMod["auth"] ?? authMod["default"];

async function verifyAdmin() {
  const auth = getAuth();
  const hdrs = await headers();
  const session = await auth?.api?.getSession({ headers: hdrs }).catch(() => null);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
  if (user?.role !== "admin") {
    return NextResponse.json({ error: "Akses khusus administrator." }, { status: 403 });
  }
  return null;
}

export async function GET(_request, context) {
  try {
    const { id } = await context.params;
    const catId = Number(id);
    if (!Number.isInteger(catId) || catId <= 0) {
      return NextResponse.json({ error: "ID kategori tidak valid." }, { status: 400 });
    }
    const prisma = getPrisma();
    const kategori = await prisma.kategori.findUnique({
      where: { id: catId },
      include: { _count: { select: { ruangans: true } } },
    });
    if (!kategori) {
      return NextResponse.json({ error: "Kategori tidak ditemukan." }, { status: 404 });
    }
    return NextResponse.json({ data: kategori });
  } catch (err) {
    console.error("[GET /api/kategori/[id]]", err);
    return NextResponse.json({ error: "Gagal memuat kategori." }, { status: 500 });
  }
}

export async function PATCH(request, context) {
  const denied = await verifyAdmin();
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const catId = Number(id);
    if (!Number.isInteger(catId) || catId <= 0) {
      return NextResponse.json({ error: "ID kategori tidak valid." }, { status: 400 });
    }

    const body = await request.json();
    const check = validateKategoriPayload(body, { partial: true });
    if (!check.valid) {
      return NextResponse.json({ error: check.errors[0], details: check.errors }, { status: 400 });
    }

    const prisma = getPrisma();
    const updated = await prisma.kategori.update({
      where: { id: catId },
      data: check.data,
    });
    return NextResponse.json({ message: "Kategori berhasil diperbarui.", data: updated });
  } catch (err) {
    if (err?.code === "P2025") return NextResponse.json({ error: "Kategori tidak ditemukan." }, { status: 404 });
    if (err?.code === "P2002") return NextResponse.json({ error: "Nama atau slug kategori sudah digunakan." }, { status: 409 });
    console.error("[PATCH /api/kategori/[id]]", err);
    return NextResponse.json({ error: "Gagal memperbarui kategori." }, { status: 500 });
  }
}

export async function DELETE(_request, context) {
  const denied = await verifyAdmin();
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const catId = Number(id);
    if (!Number.isInteger(catId) || catId <= 0) {
      return NextResponse.json({ error: "ID kategori tidak valid." }, { status: 400 });
    }

    const prisma = getPrisma();
    const usedCount = await prisma.ruangan.count({ where: { kategoriId: catId } });
    if (usedCount > 0) {
      return NextResponse.json(
        { error: `Kategori tidak dapat dihapus karena masih digunakan oleh ${usedCount} ruangan.` },
        { status: 409 }
      );
    }

    await prisma.kategori.delete({ where: { id: catId } });
    return NextResponse.json({ message: "Kategori berhasil dihapus." });
  } catch (err) {
    if (err?.code === "P2025") return NextResponse.json({ error: "Kategori tidak ditemukan." }, { status: 404 });
    console.error("[DELETE /api/kategori/[id]]", err);
    return NextResponse.json({ error: "Gagal menghapus kategori." }, { status: 500 });
  }
}

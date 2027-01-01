import { headers } from "next/headers";
import { NextResponse } from "next/server";
import * as prismaMod from "@/lib/prisma";
import * as authMod from "@/lib/auth";
import { validateFasilitasPayload } from "@/lib/master-validation";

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
    const fid = Number(id);
    if (!Number.isInteger(fid) || fid <= 0) {
      return NextResponse.json({ error: "ID fasilitas tidak valid." }, { status: 400 });
    }
    const prisma = getPrisma();
    const item = await prisma.fasilitas.findUnique({
      where: { id: fid },
      include: { _count: { select: { ruangans: true } } },
    });
    if (!item) return NextResponse.json({ error: "Fasilitas tidak ditemukan." }, { status: 404 });
    return NextResponse.json({ data: item });
  } catch (err) {
    console.error("[GET /api/fasilitas/[id]]", err);
    return NextResponse.json({ error: "Gagal memuat fasilitas." }, { status: 500 });
  }
}

export async function PATCH(request, context) {
  const denied = await verifyAdmin();
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const fid = Number(id);
    if (!Number.isInteger(fid) || fid <= 0) {
      return NextResponse.json({ error: "ID fasilitas tidak valid." }, { status: 400 });
    }

    const body = await request.json();
    const check = validateFasilitasPayload(body, { partial: true });
    if (!check.valid) {
      return NextResponse.json({ error: check.errors[0], details: check.errors }, { status: 400 });
    }

    const prisma = getPrisma();
    const updated = await prisma.fasilitas.update({ where: { id: fid }, data: check.data });
    return NextResponse.json({ message: "Fasilitas berhasil diperbarui.", data: updated });
  } catch (err) {
    if (err?.code === "P2025") return NextResponse.json({ error: "Fasilitas tidak ditemukan." }, { status: 404 });
    if (err?.code === "P2002") return NextResponse.json({ error: "Nama fasilitas sudah terdaftar." }, { status: 409 });
    console.error("[PATCH /api/fasilitas/[id]]", err);
    return NextResponse.json({ error: "Gagal memperbarui fasilitas." }, { status: 500 });
  }
}

export async function DELETE(_request, context) {
  const denied = await verifyAdmin();
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const fid = Number(id);
    if (!Number.isInteger(fid) || fid <= 0) {
      return NextResponse.json({ error: "ID fasilitas tidak valid." }, { status: 400 });
    }

    const prisma = getPrisma();
    await prisma.fasilitas.delete({ where: { id: fid } });
    return NextResponse.json({ message: "Fasilitas berhasil dihapus." });
  } catch (err) {
    if (err?.code === "P2025") return NextResponse.json({ error: "Fasilitas tidak ditemukan." }, { status: 404 });
    console.error("[DELETE /api/fasilitas/[id]]", err);
    return NextResponse.json({ error: "Gagal menghapus fasilitas." }, { status: 500 });
  }
}

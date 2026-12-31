import { headers } from "next/headers";
import { NextResponse } from "next/server";
import * as prismaMod from "@/lib/prisma";
import * as authMod from "@/lib/auth";
import { uploadToSupabaseStorage, validateImageFile } from "@/lib/supabase-storage";

const getPrisma = () => prismaMod["prisma"] ?? prismaMod["default"];
const getAuth = () => authMod["auth"] ?? authMod["default"];

export async function POST(request) {
  try {
    const auth = getAuth();
    const hdrs = await headers();
    const session = await auth?.api?.getSession({ headers: hdrs });
    if (!session?.user) {
      return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
    }

    const prisma = getPrisma();
    const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
    if (user?.role !== "admin") {
      return NextResponse.json({ error: "Hanya administrator yang dapat mengunggah gambar." }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const validation = validateImageFile(file);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const uploaded = await uploadToSupabaseStorage(file);
    if (!uploaded.ok) {
      return NextResponse.json({ error: uploaded.error }, { status: uploaded.status });
    }

    return NextResponse.json(
      {
        message: "Gambar berhasil diunggah.",
        url: uploaded.publicUrl,
        path: uploaded.path,
        bucket: uploaded.bucket,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/upload]", err);
    return NextResponse.json({ error: "Terjadi kesalahan saat mengunggah gambar." }, { status: 500 });
  }
}

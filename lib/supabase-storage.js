export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

export function validateImageFile(file) {
  if (!file || typeof file.arrayBuffer !== "function") {
    return { valid: false, error: "File gambar tidak ditemukan." };
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return { valid: false, error: "Format file harus JPEG, PNG, atau WebP." };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { valid: false, error: "Ukuran gambar maksimal 2 MB." };
  }
  return { valid: true, error: null };
}

export function buildStorageFileName(originalName = "ruangan.jpg") {
  const safeBase = originalName
    .toLowerCase()
    .replace(/[^a-z0-9.]/g, "-")
    .replace(/-+/g, "-")
    .slice(-60);
  const stamp = Date.now();
  const rand = Math.random().toString(36).slice(2, 8);
  return `ruangan/${stamp}-${rand}-${safeBase}`;
}

export async function uploadToSupabaseStorage(file) {
  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "ruangkampus";

  if (!supabaseUrl || !serviceKey) {
    return {
      ok: false,
      status: 503,
      error: "Supabase Storage belum dikonfigurasi (isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env). Anda masih dapat menempel URL gambar secara manual.",
    };
  }

  const filePath = buildStorageFileName(file.name);
  const buffer = await file.arrayBuffer();
  const uploadUrl = `${supabaseUrl}/storage/v1/object/${bucket}/${filePath}`;

  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      apikey: serviceKey,
      "Content-Type": file.type,
      "x-upsert": "true",
    },
    body: buffer,
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    return {
      ok: false,
      status: 502,
      error: `Gagal mengunggah ke Supabase Storage (HTTP ${res.status}). ${detail.slice(0, 160)}`,
    };
  }

  const publicUrl = `${supabaseUrl}/storage/v1/object/public/${bucket}/${filePath}`;
  return {
    ok: true,
    status: 201,
    path: filePath,
    bucket,
    publicUrl,
  };
}

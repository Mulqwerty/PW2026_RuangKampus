/**
 * Validasi input CRUD Ruangan (selaras dengan model Prisma `Ruangan`).
 */
export function generateSlug(text) {
  if (typeof text !== "string") return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function isValidImageUrl(url) {
  if (!url || typeof url !== "string") return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateRuanganPayload(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body?.nama !== undefined) {
    const nama = typeof body?.nama === "string" ? body.nama.trim() : "";
    if (nama.length < 3 || nama.length > 100) {
      errors.push("Nama ruangan harus 3–100 karakter.");
    } else {
      data.nama = nama;
    }
  }

  if (!partial || body?.slug !== undefined) {
    const rawSlug = typeof body?.slug === "string" && body.slug.trim()
      ? body.slug
      : (data.nama || "");
    const slug = generateSlug(rawSlug);
    if (!slug || slug.length < 3) {
      if (!partial || body?.slug !== undefined) {
        errors.push("Slug ruangan tidak valid (minimal 3 karakter huruf/angka).");
      }
    } else {
      data.slug = slug;
    }
  }

  if (!partial || body?.lokasi !== undefined) {
    const lokasi = typeof body?.lokasi === "string" ? body.lokasi.trim() : "";
    if (lokasi.length < 2 || lokasi.length > 120) {
      errors.push("Lokasi ruangan harus 2–120 karakter.");
    } else {
      data.lokasi = lokasi;
    }
  }

  if (!partial || body?.kapasitas !== undefined) {
    const kapasitas = Number(body?.kapasitas);
    if (!Number.isInteger(kapasitas) || kapasitas < 1 || kapasitas > 5000) {
      errors.push("Kapasitas harus berupa bilangan bulat antara 1 dan 5000.");
    } else {
      data.kapasitas = kapasitas;
    }
  }

  if (!partial || body?.deskripsi !== undefined) {
    const deskripsi = typeof body?.deskripsi === "string" ? body.deskripsi.trim() : "";
    if (deskripsi.length < 10 || deskripsi.length > 2000) {
      errors.push("Deskripsi ruangan harus 10–2000 karakter.");
    } else {
      data.deskripsi = deskripsi;
    }
  }

  if (!partial || body?.kategoriId !== undefined) {
    const kategoriId = Number(body?.kategoriId);
    if (!Number.isInteger(kategoriId) || kategoriId <= 0) {
      errors.push("Kategori ruangan wajib dipilih.");
    } else {
      data.kategoriId = kategoriId;
    }
  }

  if (body?.gambarUrl !== undefined) {
    const url = typeof body.gambarUrl === "string" ? body.gambarUrl.trim() : "";
    if (!isValidImageUrl(url)) {
      errors.push("URL gambar tidak valid (gunakan http/https atau path lokal).");
    } else {
      data.gambarUrl = url || null;
    }
  }

  if (body?.tersedia !== undefined) {
    data.tersedia = Boolean(body.tersedia);
  }

  let fasilitasIds = undefined;
  if (body?.fasilitasIds !== undefined) {
    if (!Array.isArray(body.fasilitasIds)) {
      errors.push("Daftar fasilitas harus berupa array ID.");
    } else {
      fasilitasIds = [...new Set(body.fasilitasIds.map((id) => Number(id)).filter((id) => Number.isInteger(id) && id > 0))];
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    data,
    fasilitasIds,
  };
}

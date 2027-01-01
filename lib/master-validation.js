export const ALLOWED_FACILITY_ICONS = [
  "CheckCircle",
  "Wifi",
  "Tv",
  "Mic",
  "Monitor",
  "Projector",
  "Snowflake",
  "Speaker",
  "Zap",
  "Coffee",
  "Users",
  "Shield",
];

export function slugifyMaster(text) {
  if (typeof text !== "string") return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function validateKategoriPayload(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body?.nama !== undefined) {
    const nama = typeof body?.nama === "string" ? body.nama.trim() : "";
    if (nama.length < 2 || nama.length > 60) {
      errors.push("Nama kategori harus 2–60 karakter.");
    } else {
      data.nama = nama;
    }
  }

  if (!partial || body?.slug !== undefined) {
    const raw = typeof body?.slug === "string" && body.slug.trim() ? body.slug : (data.nama || "");
    const slug = slugifyMaster(raw);
    if (!slug || slug.length < 2) {
      if (!partial || body?.slug !== undefined) {
        errors.push("Slug kategori tidak valid.");
      }
    } else {
      data.slug = slug;
    }
  }

  if (body?.deskripsi !== undefined) {
    const deskripsi = typeof body.deskripsi === "string" ? body.deskripsi.trim() : "";
    if (deskripsi.length > 300) {
      errors.push("Deskripsi kategori maksimal 300 karakter.");
    } else {
      data.deskripsi = deskripsi || null;
    }
  }

  return { valid: errors.length === 0, errors, data };
}

export function validateFasilitasPayload(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body?.nama !== undefined) {
    const nama = typeof body?.nama === "string" ? body.nama.trim() : "";
    if (nama.length < 2 || nama.length > 50) {
      errors.push("Nama fasilitas harus 2–50 karakter.");
    } else {
      data.nama = nama;
    }
  }

  if (body?.ikon !== undefined) {
    const ikon = typeof body.ikon === "string" ? body.ikon.trim() : "CheckCircle";
    if (!ALLOWED_FACILITY_ICONS.includes(ikon)) {
      errors.push(`Ikon tidak didukung. Pilihan: ${ALLOWED_FACILITY_ICONS.join(", ")}.`);
    } else {
      data.ikon = ikon;
    }
  } else if (!partial) {
    data.ikon = "CheckCircle";
  }

  return { valid: errors.length === 0, errors, data };
}

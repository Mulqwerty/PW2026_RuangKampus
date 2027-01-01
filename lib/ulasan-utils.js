export function validateUlasanPayload(body, { requireRuanganId = true } = {}) {
  const errors = [];
  const data = {};

  if (requireRuanganId) {
    const ruanganId = Number(body?.ruanganId);
    if (!Number.isInteger(ruanganId) || ruanganId <= 0) {
      errors.push("Ruangan wajib dipilih.");
    } else {
      data.ruanganId = ruanganId;
    }
  }

  const rating = Number(body?.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.push("Rating harus berupa angka bulat antara 1 sampai 5.");
  } else {
    data.rating = rating;
  }

  const komentar = typeof body?.komentar === "string" ? body.komentar.trim() : "";
  if (komentar.length < 5 || komentar.length > 600) {
    errors.push("Komentar ulasan harus 5–600 karakter.");
  } else {
    data.komentar = komentar;
  }

  return { valid: errors.length === 0, errors, data };
}

export function calculateRatingSummary(ulasans = []) {
  const total = ulasans.length;
  const buckets = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;

  for (const item of ulasans) {
    const r = Math.min(5, Math.max(1, Math.round(Number(item.rating) || 0)));
    buckets[r] += 1;
    sum += r;
  }

  const average = total > 0 ? Math.round((sum / total) * 10) / 10 : 0;
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: buckets[star],
    percent: total > 0 ? Math.round((buckets[star] / total) * 100) : 0,
  }));

  return { total, average, distribution };
}

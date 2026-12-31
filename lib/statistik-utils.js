export function buildBookingStatusBreakdown(bookings = []) {
  const counts = { PENDING: 0, DISETUJUI: 0, DITOLAK: 0 };
  for (const b of bookings) {
    if (counts[b.status] !== undefined) counts[b.status] += 1;
  }
  return [
    { key: "DISETUJUI", label: "Disetujui", value: counts.DISETUJUI, color: "bg-emerald-500" },
    { key: "PENDING", label: "Menunggu", value: counts.PENDING, color: "bg-amber-500" },
    { key: "DITOLAK", label: "Ditolak", value: counts.DITOLAK, color: "bg-rose-500" },
  ];
}

export function buildKategoriDistribution(kategoris = []) {
  return kategoris
    .map((k) => ({
      id: k.id,
      label: k.nama,
      value: k._count?.ruangans || 0,
      color: "bg-indigo-500",
    }))
    .sort((a, b) => b.value - a.value);
}

export function rankTopRuangan(ruangans = [], limit = 5) {
  return ruangans
    .map((r) => {
      const ratings = (r.ulasans || []).map((u) => Number(u.rating) || 0);
      const avgRating = ratings.length
        ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10
        : 0;
      return {
        id: r.id,
        nama: r.nama,
        slug: r.slug,
        kategori: r.kategori?.nama || "-",
        kapasitas: r.kapasitas,
        tersedia: r.tersedia,
        totalBooking: r._count?.bookings || 0,
        totalUlasan: ratings.length,
        avgRating,
      };
    })
    .sort((a, b) => b.totalBooking - a.totalBooking || b.avgRating - a.avgRating)
    .slice(0, limit);
}

export function calcPercentage(part, total) {
  if (!total || total <= 0) return 0;
  return Math.round((part / total) * 100);
}

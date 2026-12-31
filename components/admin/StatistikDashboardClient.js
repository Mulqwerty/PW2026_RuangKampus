"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, Calendar, CheckCircle, Clock, Layers, Users, Star, RefreshCw } from "lucide-react";
import StatCard from "./StatCard";
import BarChartCard from "./BarChartCard";

export default function StatistikDashboardClient() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadStats() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/statistik");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal memuat statistik.");
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) {
    return <p className="text-sm text-slate-500 py-12 text-center">Memuat statistik dashboard...</p>;
  }

  if (error) {
    return (
      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
        {error}
      </div>
    );
  }

  const kpi = data?.kpi || {};

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={loadStats}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Segarkan Data
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Total Ruangan" value={kpi.totalRuangan ?? 0} hint={`${kpi.ruanganTersedia ?? 0} ruangan aktif tersedia`} icon={Building2} tone="indigo" />
        <StatCard label="Total Booking" value={kpi.totalBooking ?? 0} hint="Seluruh pengajuan peminjaman" icon={Calendar} tone="sky" />
        <StatCard label="Menunggu Approval" value={kpi.bookingPending ?? 0} hint="Perlu tinjauan admin" icon={Clock} tone="amber" />
        <StatCard label="Kategori Ruangan" value={kpi.totalKategori ?? 0} icon={Layers} tone="slate" />
        <StatCard label="Master Fasilitas" value={kpi.totalFasilitas ?? 0} icon={CheckCircle} tone="emerald" />
        <StatCard label="Pengguna Terdaftar" value={kpi.totalUser ?? 0} icon={Users} tone="indigo" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <BarChartCard
          title="Distribusi Status Booking"
          subtitle="Proporsi pengajuan disetujui, menunggu, dan ditolak."
          items={data?.bookingStatus || []}
        />
        <BarChartCard
          title="Jumlah Ruangan per Kategori"
          subtitle="Persebaran unit ruangan di setiap kategori kampus."
          items={data?.kategoriDistribution || []}
        />
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-900">Top 5 Ruangan Paling Sering Dipinjam</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-2.5 pr-4">Ruangan</th>
                <th className="py-2.5 pr-4">Kategori</th>
                <th className="py-2.5 pr-4">Kapasitas</th>
                <th className="py-2.5 pr-4">Total Booking</th>
                <th className="py-2.5">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(data?.topRuangan || []).map((r) => (
                <tr key={r.id}>
                  <td className="py-2.5 pr-4 font-semibold text-slate-900">
                    <Link href={`/ruangan/${r.slug}`} className="hover:text-indigo-600">{r.nama}</Link>
                  </td>
                  <td className="py-2.5 pr-4 text-slate-600">{r.kategori}</td>
                  <td className="py-2.5 pr-4 text-slate-600">{r.kapasitas} orang</td>
                  <td className="py-2.5 pr-4 font-bold text-indigo-700">{r.totalBooking}</td>
                  <td className="py-2.5 inline-flex items-center gap-1 text-amber-600 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {r.totalUlasan > 0 ? `${r.avgRating} (${r.totalUlasan})` : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

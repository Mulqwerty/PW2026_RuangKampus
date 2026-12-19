import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const kategori = await prisma.kategori.findMany({
      include: { _count: { select: { ruangans: true } } },
      orderBy: { nama: 'asc' },
    });
    return NextResponse.json({ total: kategori.length, data: kategori }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ pesan: 'Gagal mengambil data kategori.' }, { status: 500 });
  }
}

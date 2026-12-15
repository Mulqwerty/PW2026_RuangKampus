import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const fasilitas = await prisma.fasilitas.findMany({
      orderBy: { nama: 'asc' },
    });
    return NextResponse.json({ total: fasilitas.length, data: fasilitas }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ pesan: 'Gagal mengambil data fasilitas.' }, { status: 500 });
  }
}

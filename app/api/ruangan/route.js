import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const cari = (searchParams.get('cari') || '').trim();
    const kategori = (searchParams.get('kategori') || '').trim();

    const ruangan = await prisma.ruangan.findMany({
      where: {
        AND: [
          cari
            ? {
                OR: [
                  { nama: { contains: cari, mode: 'insensitive' } },
                  { lokasi: { contains: cari, mode: 'insensitive' } },
                ],
              }
            : {},
          kategori && kategori !== 'semua'
            ? { kategori: { slug: kategori } }
            : {},
        ],
      },
      include: {
        kategori: true,
        fasilitas: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(
      { total: ruangan.length, data: ruangan },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { pesan: 'Gagal mengambil data ruangan.' },
      { status: 500 }
    );
  }
}

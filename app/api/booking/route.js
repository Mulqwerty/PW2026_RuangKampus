import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        ruangan: { select: { id: true, nama: true, lokasi: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ total: bookings.length, data: bookings }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ pesan: 'Gagal mengambil data booking.' }, { status: 500 });
  }
}

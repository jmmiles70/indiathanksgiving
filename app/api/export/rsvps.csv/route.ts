import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

function checkAdminAuth(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization')
  const adminCode = process.env.ADMIN_CODE || 'thanksgiving2025'
  return authHeader === `Bearer ${adminCode}`
}

export async function GET(request: NextRequest) {
  try {
    if (!checkAdminAuth(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const rsvps = await prisma.rsvp.findMany({
      orderBy: { createdAt: 'desc' },
    })

    // Create CSV
    const headers = [
      'Family Name',
      'Guests',
      'Dish Category',
      'Dish Name',
      'Contact Email',
      'Notes',
      'Created At',
    ]

    const rows = rsvps.map((rsvp) => [
      rsvp.familyName,
      rsvp.guests.toString(),
      rsvp.dishCategory,
      rsvp.dishName || '',
      rsvp.contactEmail,
      rsvp.notes || '',
      rsvp.createdAt.toISOString(),
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map((row) =>
        row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')
      ),
    ].join('\n')

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="rsvps.csv"',
      },
    })
  } catch (error) {
    console.error('Error exporting RSVPs:', error)
    return NextResponse.json(
      { error: 'Failed to export RSVPs' },
      { status: 500 }
    )
  }
}

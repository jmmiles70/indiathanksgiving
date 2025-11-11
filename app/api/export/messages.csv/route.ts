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

    const messages = await prisma.message.findMany({
      orderBy: { createdAt: 'desc' },
    })

    // Create CSV
    const headers = ['Name', 'Message', 'Created At']

    const rows = messages.map((msg) => [
      msg.name,
      msg.body,
      msg.createdAt.toISOString(),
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
        'Content-Disposition': 'attachment; filename="messages.csv"',
      },
    })
  } catch (error) {
    console.error('Error exporting messages:', error)
    return NextResponse.json(
      { error: 'Failed to export messages' },
      { status: 500 }
    )
  }
}

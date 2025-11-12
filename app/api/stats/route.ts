import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
  try {
    const [rsvps, totalGuests, appetizers, mains, sides, desserts] = await Promise.all([
      prisma.rsvp.count(),
      prisma.rsvp.aggregate({ _sum: { guests: true } }),
      prisma.dish.count({ where: { category: 'APPETIZER' } }),
      prisma.dish.count({ where: { category: 'MAIN' } }),
      prisma.dish.count({ where: { category: 'SIDE' } }),
      prisma.dish.count({ where: { category: 'DESSERT' } }),
    ])

    return NextResponse.json({
      families: rsvps,
      guests: totalGuests._sum.guests || 0,
      categories: {
        APPETIZER: appetizers,
        MAIN: mains,
        SIDE: sides,
        DESSERT: desserts,
      },
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}

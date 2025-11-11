import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const [rsvps, totalGuests, appetizers, mains, sides, desserts] = await Promise.all([
      prisma.rsvp.count(),
      prisma.rsvp.aggregate({ _sum: { guests: true } }),
      prisma.rsvp.count({ where: { dishCategory: 'APPETIZER' } }),
      prisma.rsvp.count({ where: { dishCategory: 'MAIN' } }),
      prisma.rsvp.count({ where: { dishCategory: 'SIDE' } }),
      prisma.rsvp.count({ where: { dishCategory: 'DESSERT' } }),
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

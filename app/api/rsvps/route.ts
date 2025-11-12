import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { RsvpSchema } from '@/lib/validation'

export async function GET(request: NextRequest) {
  try {
    const rsvps = await prisma.rsvp.findMany({
      include: {
        dishes: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(rsvps)
  } catch (error) {
    console.error('Error fetching RSVPs:', error)
    return NextResponse.json(
      { error: 'Failed to fetch RSVPs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validationResult = RsvpSchema.safeParse(body)
    if (!validationResult.success) {
      const firstError = validationResult.error.errors[0]
      return NextResponse.json(
        { error: firstError.message, field: firstError.path[0] },
        { status: 400 }
      )
    }

    const data = validationResult.data
    
    console.log('Creating RSVP with data:', JSON.stringify(data, null, 2))

    // Check for duplicate family name (case-insensitive for SQLite)
    const allRsvps = await prisma.rsvp.findMany()
    const existing = allRsvps.find(
      (rsvp) => rsvp.familyName.toLowerCase() === data.familyName.toLowerCase()
    )

    if (existing) {
      return NextResponse.json(
        {
          error: `The family name "${data.familyName}" is already registered. Try adding a last initial (e.g., "${data.familyName} M.").`,
          field: 'familyName',
        },
        { status: 409 }
      )
    }

    // Create RSVP with dishes
    console.log('Creating dishes:', data.dishes)
    const rsvp = await prisma.rsvp.create({
      data: {
        familyName: data.familyName,
        guests: data.guests,
        notes: data.notes || null,
        dishes: {
          create: data.dishes.map((dish: any) => ({
            category: dish.category,
            name: dish.name,
          })),
        },
      },
      include: {
        dishes: true,
      },
    })
    
    console.log('Created RSVP:', JSON.stringify(rsvp, null, 2))

    return NextResponse.json(rsvp, { status: 201 })
  } catch (error) {
    console.error('Error creating RSVP:', error)
    return NextResponse.json(
      { error: 'Failed to create RSVP' },
      { status: 500 }
    )
  }
}

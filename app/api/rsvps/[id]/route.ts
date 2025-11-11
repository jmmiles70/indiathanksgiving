import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { RsvpSchema } from '@/lib/validation'

function checkAdminAuth(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization')
  const adminCode = process.env.ADMIN_CODE || 'thanksgiving2025'
  return authHeader === `Bearer ${adminCode}`
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (!checkAdminAuth(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validationResult = RsvpSchema.safeParse(body)

    if (!validationResult.success) {
      const firstError = validationResult.error.errors[0]
      return NextResponse.json(
        { error: firstError.message, field: firstError.path[0] },
        { status: 400 }
      )
    }

    const data = validationResult.data

    // Check if updating to a duplicate family name (case-insensitive for SQLite)
    const allRsvps = await prisma.rsvp.findMany({
      where: {
        NOT: { id: params.id },
      },
    })
    const existing = allRsvps.find(
      (rsvp) => rsvp.familyName.toLowerCase() === data.familyName.toLowerCase()
    )

    if (existing) {
      return NextResponse.json(
        { error: 'Family name already exists', field: 'familyName' },
        { status: 409 }
      )
    }

    const rsvp = await prisma.rsvp.update({
      where: { id: params.id },
      data: {
        familyName: data.familyName,
        contactEmail: data.contactEmail,
        guests: data.guests,
        dishCategory: data.dishCategory,
        dishName: data.dishName || null,
        notes: data.notes || null,
      },
    })

    return NextResponse.json(rsvp)
  } catch (error) {
    console.error('Error updating RSVP:', error)
    return NextResponse.json(
      { error: 'Failed to update RSVP' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (!checkAdminAuth(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await prisma.rsvp.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting RSVP:', error)
    return NextResponse.json(
      { error: 'Failed to delete RSVP' },
      { status: 500 }
    )
  }
}

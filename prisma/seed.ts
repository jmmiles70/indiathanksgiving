import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clear existing data
  await prisma.message.deleteMany()
  await prisma.rsvp.deleteMany()

  // Seed RSVPs
  const rsvps = [
    {
      familyName: 'Miles',
      contactEmail: 'john@example.com',
      guests: 2,
      dishCategory: 'SIDE' as const,
      dishName: 'Mashed Potatoes',
      notes: 'Looking forward to it!',
    },
    {
      familyName: 'Pominville',
      contactEmail: 'pominville@example.com',
      guests: 4,
      dishCategory: 'APPETIZER' as const,
      dishName: 'Cheese Platter',
      notes: null,
    },
    {
      familyName: 'Calabro',
      contactEmail: 'calabro@example.com',
      guests: 3,
      dishCategory: 'DESSERT' as const,
      dishName: 'Pumpkin Pie',
      notes: 'Homemade!',
    },
    {
      familyName: 'Taylor',
      contactEmail: 'taylor@example.com',
      guests: 6,
      dishCategory: 'SIDE' as const,
      dishName: 'Green Bean Casserole',
      notes: null,
    },
  ]

  for (const rsvp of rsvps) {
    await prisma.rsvp.create({ data: rsvp })
  }

  console.log(`✅ Created ${rsvps.length} RSVPs`)

  // Seed Messages
  const messages = [
    {
      name: 'Sarah',
      body: 'So excited for Thanksgiving! Can\'t wait to see everyone!',
    },
    {
      name: 'Mike',
      body: 'Should we bring anything else besides the green beans?',
    },
    {
      name: 'Jennifer',
      body: 'Looking forward to hosting everyone this year. It\'s going to be wonderful!',
    },
  ]

  for (const message of messages) {
    await prisma.message.create({ data: message })
  }

  console.log(`✅ Created ${messages.length} messages`)
  console.log('🎉 Seeding complete!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

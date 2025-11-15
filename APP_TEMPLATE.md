# Thanksgiving RSVP App - Template Documentation

## Overview
A full-stack Next.js application for managing Thanksgiving RSVPs with multiple dish tracking, real-time stats, and admin management capabilities.

## Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** SWR (for data fetching and caching)
- **Form Validation:** Zod

### Backend
- **API Routes:** Next.js API Routes (serverless)
- **Database:** PostgreSQL (Neon)
- **ORM:** Prisma
- **Authentication:** Simple token-based admin auth

### Deployment
- **Platform:** Vercel
- **Database Hosting:** Neon (PostgreSQL)

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── messages/          # Message CRUD endpoints
│   │   ├── rsvps/             # RSVP CRUD endpoints
│   │   └── stats/             # Statistics endpoint
│   ├── admin/                 # Admin dashboard page
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
├── components/
│   ├── AdminTable.tsx         # Admin management interface
│   ├── MessageForm.tsx        # Guest message form
│   ├── RsvpForm.tsx           # RSVP submission form
│   ├── RsvpTable.tsx          # Public guest list display
│   └── StatsCards.tsx         # Real-time statistics display
├── lib/
│   ├── db.ts                  # Prisma client singleton
│   └── validation.ts          # Zod schemas
├── prisma/
│   └── schema.prisma          # Database schema
└── public/                    # Static assets
```

## Key Features

### 1. RSVP Management
- Family name registration (unique constraint)
- Guest count tracking
- Multiple dishes per family
- Optional notes field
- Real-time validation

### 2. Dish Tracking
- Four categories: Appetizer, Main, Side, Dessert
- Multiple dishes per RSVP
- Separate dish model with cascade delete
- Category-based statistics

### 3. Real-time Statistics
- Family count
- Total guest count
- Dish breakdown by category
- Auto-refresh every 2 seconds
- No caching for accuracy

### 4. Admin Panel
- Password-protected access
- Delete RSVPs (cascades to dishes)
- Delete messages
- View all submissions with details

### 5. Guest Messaging
- Public message board
- Name and message fields
- Admin moderation

## Database Schema

### Rsvp Model
```prisma
model Rsvp {
  id         String   @id @default(cuid())
  familyName String   @unique
  guests     Int
  notes      String?
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
  dishes     Dish[]
}
```

### Dish Model
```prisma
model Dish {
  id       String @id @default(cuid())
  rsvpId   String
  rsvp     Rsvp   @relation(fields: [rsvpId], references: [id], onDelete: Cascade)
  category String // APPETIZER, MAIN, SIDE, or DESSERT
  name     String

  @@index([rsvpId])
  @@index([category])
}
```

### Message Model
```prisma
model Message {
  id        String   @id @default(cuid())
  name      String
  body      String
  createdAt DateTime @default(now())
}
```

## Environment Variables

### Required for Development
```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
ADMIN_CODE="your-admin-password"
NEXT_PUBLIC_ADMIN_CODE="your-admin-password"
```

### Vercel Production
All four variables must be set in Vercel project settings for Production, Preview, and Development environments.

## API Endpoints

### GET /api/rsvps
- Returns all RSVPs with dishes
- Includes: id, familyName, guests, notes, dishes[]
- Auto-refreshes every 5 seconds on frontend

### POST /api/rsvps
- Creates new RSVP with dishes
- Validates: familyName (unique), guests (1-40), dishes array
- Returns: created RSVP with dishes

### DELETE /api/rsvps/[id]
- Requires admin authentication
- Cascades to delete associated dishes
- Returns: 200 on success

### GET /api/stats
- Returns aggregated statistics
- No caching (force-dynamic)
- Format:
```json
{
  "families": 5,
  "guests": 23,
  "categories": {
    "APPETIZER": 3,
    "MAIN": 4,
    "SIDE": 6,
    "DESSERT": 2
  }
}
```

### GET /api/messages
- Returns all messages
- Ordered by creation date

### POST /api/messages
- Creates new message
- Validates: name, body

### DELETE /api/messages/[id]
- Requires admin authentication

## Key Implementation Details

### 1. Multiple Dishes Support
The app uses a separate `Dish` table with a one-to-many relationship to `Rsvp`. This allows:
- Unlimited dishes per family
- Easy category-based filtering
- Clean data structure
- Cascade deletion

**Form Implementation:**
```typescript
const [dishes, setDishes] = useState<Dish[]>([{ category: '', name: '' }])

const addDish = () => {
  setDishes([...dishes, { category: '', name: '' }])
}

const removeDish = (index: number) => {
  if (dishes.length > 1) {
    setDishes(dishes.filter((_, i) => i !== index))
  }
}
```

### 2. Real-time Updates
Uses SWR with aggressive caching settings:
```typescript
const { data } = useSWR('/api/stats', fetcher, {
  refreshInterval: 2000,
  revalidateOnFocus: true,
  revalidateOnReconnect: true,
  dedupingInterval: 0,
})
```

### 3. Admin Authentication
Simple token-based auth using environment variables:
```typescript
function checkAdminAuth(request: NextRequest) {
  const authHeader = request.headers.get('Authorization')
  const token = authHeader?.replace('Bearer ', '')
  return token === process.env.ADMIN_CODE
}
```

### 4. Form Validation
Zod schemas for type-safe validation:
```typescript
export const DishSchema = z.object({
  category: z.enum(['APPETIZER', 'MAIN', 'SIDE', 'DESSERT']),
  name: z.string().min(1).max(100),
})

export const RsvpSchema = z.object({
  familyName: z.string().min(2).max(60),
  guests: z.number().int().min(1).max(40),
  dishes: z.array(DishSchema).min(1),
  notes: z.string().optional(),
})
```

## Deployment Checklist

### 1. Database Setup (Neon)
- [ ] Create PostgreSQL database
- [ ] Get pooled connection URL (DATABASE_URL)
- [ ] Get direct connection URL (DIRECT_URL)
- [ ] Run `npx prisma db push` to create tables

### 2. Vercel Setup
- [ ] Import GitHub repository
- [ ] Set framework to Next.js
- [ ] Add all 4 environment variables
- [ ] Deploy

### 3. Post-Deployment
- [ ] Test RSVP submission
- [ ] Verify stats update
- [ ] Test admin panel access
- [ ] Check message board

## Common Issues & Solutions

### Issue: Stats not updating
**Solution:** Ensure `dynamic = 'force-dynamic'` and `revalidate = 0` are set in stats API route

### Issue: Dishes not displaying
**Solution:** 
1. Verify `include: { dishes: true }` in Prisma queries
2. Check browser cache (hard refresh)
3. Verify database has dishes (not just RSVPs)

### Issue: Vercel caching old code
**Solution:**
1. Delete and reimport project
2. Uncheck "Use existing Build Cache" when redeploying
3. Remove `.next` from `.vercelignore`

### Issue: Database connection errors
**Solution:**
1. Verify all environment variables are set
2. Check Neon database is active
3. Ensure SSL mode is enabled (`?sslmode=require`)

## Customization Guide

### Change Theme Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  accent: '#D2691E',      // Primary color
  'accent-2': '#8B4513',  // Secondary color
  leaf: '#228B22',        // Accent 1
  sage: '#9DC183',        // Accent 2
}
```

### Add New Dish Category
1. Update Prisma schema (add to enum if using)
2. Update `DishSchema` in `lib/validation.ts`
3. Update `categoryLabels` in components
4. Update stats API to count new category

### Modify Guest Limit
Change in `lib/validation.ts`:
```typescript
guests: z.number().int().min(1).max(YOUR_LIMIT)
```

### Add Email Notifications
1. Install email service (e.g., Resend, SendGrid)
2. Add API call in RSVP POST endpoint
3. Send confirmation email after successful submission

## Performance Optimizations

1. **Database Indexes:** Added on `rsvpId` and `category` for faster queries
2. **SWR Caching:** Reduces API calls with smart revalidation
3. **Serverless Functions:** Auto-scaling with Vercel
4. **Connection Pooling:** Using Neon's pooled URL for better performance

## Security Considerations

1. **Admin Auth:** Simple token-based (consider upgrading for production)
2. **Input Validation:** Zod schemas prevent malicious input
3. **SQL Injection:** Prisma ORM prevents SQL injection
4. **Rate Limiting:** Consider adding for production use
5. **CORS:** Configured by Next.js defaults

## Future Enhancements

- [ ] Email confirmations
- [ ] Edit RSVP functionality
- [ ] Dietary restrictions field
- [ ] Photo uploads for dishes
- [ ] Calendar integration
- [ ] SMS reminders
- [ ] Export guest list to CSV
- [ ] Multi-event support
- [ ] Custom themes per event

## Resources

- **Next.js Docs:** https://nextjs.org/docs
- **Prisma Docs:** https://www.prisma.io/docs
- **SWR Docs:** https://swr.vercel.app
- **Tailwind CSS:** https://tailwindcss.com
- **Neon Docs:** https://neon.tech/docs
- **Vercel Docs:** https://vercel.com/docs

## License

This template is free to use and modify for personal or commercial projects.

---

**Created:** November 2025  
**Last Updated:** November 2025  
**Version:** 2.0 (Multiple Dishes Support)

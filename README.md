# India's Thanksgiving Extravaganza 2025 🦃

A beautiful, production-ready web application for planning and tracking Thanksgiving dinner. Built with Next.js, TypeScript, Tailwind CSS, and Prisma.

## Features

- **Event Overview**: Hero section with event details, date, time, and location
- **Live RSVP System**: Real-time guest tracking with duplicate prevention
- **Dish Coordination**: Track appetizers, sides, and desserts with visual breakdown
- **Message Board**: Event chatter with bad-word filtering
- **Admin Panel**: Password-protected management interface for RSVPs and messages
- **CSV Export**: Download RSVPs and messages for offline use
- **Responsive Design**: Beautiful autumn-themed UI that works on all devices
- **Accessibility**: WCAG-compliant with proper ARIA labels and keyboard navigation

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom CSS variables
- **Database**: SQLite via Prisma ORM
- **State Management**: React Server Components + SWR for client-side data fetching
- **Validation**: Zod schemas

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set your admin passcode:
   ```
   DATABASE_URL="file:./prisma/dev.db"
   ADMIN_CODE="your-secret-passcode"
   ```

3. **Initialize the database**:
   ```bash
   npm run db:push
   ```

4. **Seed sample data** (optional, dev only):
   ```bash
   npm run seed
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser** to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run db:push` - Push Prisma schema to database
- `npm run seed` - Seed database with sample data

## Project Structure

```
/app
  /api              # API routes
    /rsvps          # RSVP endpoints
    /messages       # Message endpoints
    /stats          # Statistics endpoint
    /export         # CSV export endpoints
  /admin            # Admin panel page
  /chatter          # Message board page
  page.tsx          # Landing page
  layout.tsx        # Root layout
  globals.css       # Global styles

/components         # React components
  RsvpForm.tsx      # RSVP submission form
  RsvpTable.tsx     # Guest list table
  StatsCards.tsx    # Statistics cards
  DishBar.tsx       # Dish category breakdown
  MessageBoard.tsx  # Message board
  AdminGate.tsx     # Admin authentication
  AdminTable.tsx    # Admin management interface

/lib                # Utilities
  db.ts             # Prisma client
  validation.ts     # Zod schemas
  badWords.ts       # Content filtering

/prisma
  schema.prisma     # Database schema
  seed.ts           # Seed script
```

## API Endpoints

### RSVPs
- `GET /api/rsvps` - List all RSVPs (optional `?category=APPETIZER|SIDE|DESSERT`)
- `POST /api/rsvps` - Create new RSVP
- `PUT /api/rsvps/:id` - Update RSVP (admin only)
- `DELETE /api/rsvps/:id` - Delete RSVP (admin only)

### Messages
- `GET /api/messages` - List all messages
- `POST /api/messages` - Create new message
- `DELETE /api/messages/:id` - Delete message (admin only)

### Stats
- `GET /api/stats` - Get totals (families, guests, category counts)

### Export
- `GET /api/export/rsvps.csv` - Export RSVPs as CSV (admin only)
- `GET /api/export/messages.csv` - Export messages as CSV (admin only)

## Admin Panel

Access the admin panel at `/admin`. You'll be prompted for the passcode set in your `.env` file.

**Admin Features**:
- View quick stats
- Edit and delete RSVPs
- Delete messages
- Export data as CSV

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Set environment variables:
   - `DATABASE_URL="file:./prisma/dev.db"`
   - `ADMIN_CODE="your-secret-passcode"`
4. Deploy!

**Note**: For production, consider using a PostgreSQL database instead of SQLite.

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

## Customization

### Theme Colors

Edit `/app/globals.css` to customize the autumn color palette:

```css
:root {
  --bg: #fffaf3;        /* Warm cream background */
  --accent: #b45309;    /* Burnt orange */
  --accent-2: #8b5e34;  /* Pecan brown */
  --leaf: #f59e0b;      /* Gold */
  --sage: #a3b18a;      /* Sage green */
}
```

### Event Details

Update event information in `/app/page.tsx`:
- Host names
- Date and time
- Location

## Validation Rules

- **Family Name**: 2-60 characters, unique (case-insensitive)
- **Email**: Valid email format
- **Guests**: 1-40 people
- **Dish Category**: Required (APPETIZER, SIDE, or DESSERT)
- **Messages**: 1-500 characters with basic profanity filtering

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.

---

**Happy Thanksgiving! 🍂🦃🥧**

# Setup Guide

## Quick Start (Automated)

Run the setup script:

```bash
./setup.sh
```

This will:
1. Create your `.env` file from the template
2. Install all dependencies
3. Initialize the database
4. Optionally seed sample data

Then start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Manual Setup

If you prefer to set up manually:

### 1. Create Environment File

```bash
cp .env.example .env
```

Edit `.env` and customize:
```
DATABASE_URL="file:./prisma/dev.db"
ADMIN_CODE="your-secret-passcode-here"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Initialize Database

```bash
npm run db:push
```

### 4. (Optional) Seed Sample Data

```bash
npm run seed
```

This adds 4 sample RSVPs and 3 sample messages for testing.

### 5. Start Development Server

```bash
npm run dev
```

---

## Accessing the App

- **Main Site**: http://localhost:3000
- **Message Board**: http://localhost:3000/chatter
- **Admin Panel**: http://localhost:3000/admin

### Default Admin Credentials

- **Passcode**: `thanksgiving2025` (or whatever you set in `.env`)

---

## Troubleshooting

### Port 3000 Already in Use

If port 3000 is already in use, Next.js will automatically try port 3001, 3002, etc.

Or specify a different port:
```bash
PORT=3001 npm run dev
```

### Database Issues

If you encounter database errors, try:

```bash
# Delete the database and start fresh
rm -f prisma/dev.db prisma/dev.db-journal
npm run db:push
npm run seed
```

### TypeScript Errors

Make sure all dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Prisma Client Not Generated

```bash
npx prisma generate
```

---

## Production Build

To test the production build locally:

```bash
npm run build
npm start
```

---

## Environment Variables

### Required

- `DATABASE_URL` - Database connection string
- `ADMIN_CODE` - Admin panel passcode

### Optional

You can add `NEXT_PUBLIC_` prefixed variables to expose them to the client:

```
NEXT_PUBLIC_ADMIN_CODE="thanksgiving2025"
```

Note: The admin authentication in this app uses `NEXT_PUBLIC_ADMIN_CODE` for simplicity. For production, implement proper server-side authentication.

---

## Next Steps

1. ✅ Complete setup
2. 📝 Customize event details in `/app/page.tsx`
3. 🎨 Adjust theme colors in `/app/globals.css`
4. 🚀 Deploy to Vercel or your preferred platform

---

## Need Help?

Check the main [README.md](./README.md) for full documentation.

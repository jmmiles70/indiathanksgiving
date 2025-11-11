# 🦃 Quick Start Guide

## Prerequisites

Make sure you have Node.js 18+ installed:
```bash
node --version  # Should be v18.0.0 or higher
```

If not installed, download from [nodejs.org](https://nodejs.org/)

---

## Option 1: Automated Setup (Recommended)

Run the setup script:

```bash
./setup.sh
```

This will:
- ✅ Create `.env` file
- ✅ Install dependencies  
- ✅ Initialize database
- ✅ Optionally seed sample data

Then start the app:
```bash
npm run dev
```

---

## Option 2: Manual Setup

### Step 1: Create Environment File

```bash
cp .env.example .env
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Initialize Database

```bash
npm run db:push
```

### Step 4: (Optional) Add Sample Data

```bash
npm run seed
```

### Step 5: Start Development Server

```bash
npm run dev
```

---

## Access the App

Open your browser to:

- **Main Site**: http://localhost:3000
- **Message Board**: http://localhost:3000/chatter  
- **Admin Panel**: http://localhost:3000/admin

### Admin Access

Default passcode: `thanksgiving2025`

(Change this in `.env` file)

---

## What's Included

✅ **Landing Page** - Beautiful hero with event details  
✅ **RSVP System** - Real-time guest tracking  
✅ **Dish Coordination** - Track appetizers, sides, desserts  
✅ **Message Board** - Event chatter with filtering  
✅ **Admin Panel** - Manage RSVPs and messages  
✅ **CSV Export** - Download data for offline use  
✅ **Mobile Responsive** - Works on all devices  
✅ **Accessible** - WCAG compliant

---

## Customization

### Update Event Details

Edit `/app/page.tsx`:
- Host names (line 28-29)
- Date and time (line 21)
- Location (line 34)

### Change Theme Colors

Edit `/app/globals.css`:
```css
:root {
  --bg: #fffaf3;        /* Background */
  --accent: #b45309;    /* Primary color */
  --accent-2: #8b5e34;  /* Secondary color */
  --leaf: #f59e0b;      /* Accent 1 */
  --sage: #a3b18a;      /* Accent 2 */
}
```

---

## Troubleshooting

### Port Already in Use

Next.js will automatically try the next available port (3001, 3002, etc.)

Or specify a port:
```bash
PORT=3001 npm run dev
```

### Database Errors

Reset the database:
```bash
rm -f prisma/dev.db prisma/dev.db-journal
npm run db:push
npm run seed
```

### TypeScript Errors

Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## Next Steps

1. ✅ Complete setup
2. 🎨 Customize event details and colors
3. 📧 Share the URL with your family
4. 🚀 Deploy to production (see DEPLOYMENT.md)

---

## Need Help?

- Full documentation: [README.md](./README.md)
- Deployment guide: [DEPLOYMENT.md](./DEPLOYMENT.md)
- Setup details: [SETUP.md](./SETUP.md)

---

**Happy Thanksgiving! 🍂🦃🥧**

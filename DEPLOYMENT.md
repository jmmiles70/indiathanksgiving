# Deployment Guide

## Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**
   
   In Vercel dashboard, add:
   ```
   DATABASE_URL=file:./prisma/dev.db
   ADMIN_CODE=your-secure-passcode-here
   NEXT_PUBLIC_ADMIN_CODE=your-secure-passcode-here
   ```

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy automatically

### Important Notes for Vercel

⚠️ **SQLite Limitation**: Vercel's serverless functions are read-only. For production, you should:

**Option A: Use Vercel Postgres** (Recommended)
```bash
# Install Vercel Postgres
npm install @vercel/postgres

# Update DATABASE_URL
DATABASE_URL="postgres://..."
```

**Option B: Use PlanetScale** (MySQL)
```bash
# Update DATABASE_URL
DATABASE_URL="mysql://..."
```

**Option C: Use Supabase** (PostgreSQL)
```bash
# Update DATABASE_URL
DATABASE_URL="postgresql://..."
```

Then update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"  // or "mysql"
  url      = env("DATABASE_URL")
}
```

---

## Netlify

### Steps

1. **Create `netlify.toml`** (already included)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

4. **Add Environment Variables**
   ```
   DATABASE_URL=file:./prisma/dev.db
   ADMIN_CODE=your-secure-passcode
   NEXT_PUBLIC_ADMIN_CODE=your-secure-passcode
   ```

5. **Deploy**

⚠️ Same SQLite limitation applies. Use a cloud database for production.

---

## Railway

Railway supports SQLite with persistent storage.

### Steps

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login and Initialize**
   ```bash
   railway login
   railway init
   ```

3. **Add Environment Variables**
   ```bash
   railway variables set ADMIN_CODE=your-passcode
   railway variables set NEXT_PUBLIC_ADMIN_CODE=your-passcode
   railway variables set DATABASE_URL=file:./prisma/dev.db
   ```

4. **Deploy**
   ```bash
   railway up
   ```

Railway provides persistent volumes, so SQLite will work!

---

## Render

### Steps

1. **Create `render.yaml`** (already included)

2. **Connect to Render**
   - Go to [render.com](https://render.com)
   - Click "New" → "Web Service"
   - Connect your repository

3. **Configure**
   - Environment: Node
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`

4. **Add Environment Variables**
   ```
   DATABASE_URL=file:./prisma/dev.db
   ADMIN_CODE=your-passcode
   NEXT_PUBLIC_ADMIN_CODE=your-passcode
   ```

5. **Deploy**

---

## Docker

### Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npx prisma generate
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Build and Run

```bash
docker build -t thanksgiving-app .
docker run -p 3000:3000 \
  -e ADMIN_CODE=your-passcode \
  -e NEXT_PUBLIC_ADMIN_CODE=your-passcode \
  thanksgiving-app
```

---

## Database Migration for Production

When switching from SQLite to PostgreSQL/MySQL:

1. **Update schema**
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. **Create migration**
   ```bash
   npx prisma migrate dev --name init
   ```

3. **Deploy migration**
   ```bash
   npx prisma migrate deploy
   ```

---

## Post-Deployment Checklist

- [ ] Test RSVP submission
- [ ] Test message posting
- [ ] Verify admin panel access
- [ ] Test CSV exports
- [ ] Check mobile responsiveness
- [ ] Verify all links work
- [ ] Test with multiple users simultaneously
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS (usually automatic)
- [ ] Set up monitoring/analytics (optional)

---

## Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Follow DNS configuration steps

---

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Database connection string |
| `ADMIN_CODE` | Yes | Server-side admin passcode |
| `NEXT_PUBLIC_ADMIN_CODE` | Yes | Client-side admin passcode |

---

## Troubleshooting

### Build Fails on Vercel

Check build logs. Common issues:
- Missing environment variables
- Prisma client not generated: Add `prisma generate` to build command
- TypeScript errors: Fix locally first

### Database Connection Issues

- Verify `DATABASE_URL` is correct
- For cloud databases, check firewall/IP whitelist
- Ensure database exists and is accessible

### Admin Panel Not Working

- Verify `NEXT_PUBLIC_ADMIN_CODE` is set
- Check browser console for errors
- Clear browser cache

---

## Security Recommendations

1. **Use Strong Admin Passcode**
   - At least 16 characters
   - Mix of letters, numbers, symbols

2. **Enable HTTPS**
   - Most platforms do this automatically

3. **Regular Backups**
   - Export RSVPs regularly
   - Back up database

4. **Monitor Access**
   - Check admin panel access logs
   - Review submitted content

---

## Scaling Considerations

For large events (100+ families):

1. **Use PostgreSQL** instead of SQLite
2. **Add caching** with Redis
3. **Enable rate limiting** on API routes
4. **Add CDN** for static assets
5. **Monitor performance** with Vercel Analytics

---

## Support

For deployment issues:
- Vercel: [vercel.com/docs](https://vercel.com/docs)
- Netlify: [docs.netlify.com](https://docs.netlify.com)
- Railway: [docs.railway.app](https://docs.railway.app)

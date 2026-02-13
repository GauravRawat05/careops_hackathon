# CareOps Platform - Quick Setup Guide

## 🚀 Getting Started (5 Minutes)

### Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in / Create account
3. Click "New Project"
4. Fill in:
   - **Name:** careops-platform
   - **Database Password:** (generate strong password - save it!)
   - **Region:** Choose closest to you
   - **Pricing Plan:** Free tier is perfect
5. Click "Create new project" (takes ~2 minutes)

### Step 2: Get Supabase Credentials

Once project is created:

1. Go to **Project Settings** (gear icon in sidebar)
2. Click **API** tab
3. Copy these values:

```
Project URL: https://xxxxxxxxxxxxx.supabase.co
anon public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (click "Reveal" first)
```

4. Go to **Database** tab in settings
5. Scroll to **Connection string** section
6. Copy the **URI** (it looks like: `postgresql://postgres.xxxxx:[YOUR-PASSWORD]@...`)
7. Replace `[YOUR-PASSWORD]` with the database password you created

### Step 3: Update Environment Variables

Open `.env.local` in the project and paste your credentials:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Database
DATABASE_URL=postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres

# Resend (leave empty for now - we'll set up later)
RESEND_API_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 4: Run Database Migrations

Open terminal in project directory and run:

```bash
npx prisma migrate dev --name init
```

This will:
- Create all 14 tables in your Supabase database
- Generate Prisma Client
- Set up relationships and indexes

### Step 5: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔧 Optional: Get Resend API Key (For Email)

1. Go to [https://resend.com](https://resend.com)
2. Sign up (free tier: 100 emails/day)
3. Verify your email
4. Go to **API Keys** in dashboard
5. Click "Create API Key"
6. Copy the key (starts with `re_...`)
7. Add to `.env.local`:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxx
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Supabase project created
- [ ] Environment variables updated in `.env.local`
- [ ] Prisma migrations ran successfully
- [ ] Dev server starts without errors
- [ ] Can access http://localhost:3000

---

## 🆘 Troubleshooting

### "Environment variables not found"
- Make sure `.env.local` exists in project root
- Restart dev server after updating env vars

### "Prisma migration failed"
- Check DATABASE_URL is correct
- Make sure you replaced `[YOUR-PASSWORD]` with actual password
- Verify Supabase project is running (not paused)

### "Module not found" errors
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then `npm install`

---

## 📞 Next Steps

Once setup is complete, tell me and I'll continue building:
1. Authentication pages (sign in/up)
2. Dashboard layout
3. Onboarding flow
4. Form builder
5. Booking system

**Ready to continue? Just say "Setup complete" or "Continue building"**

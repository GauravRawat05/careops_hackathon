# CareOps Platform

> **Unified Operations Platform for Service Businesses**  
> Built for the CareOps Hackathon 2026

A single, unified dashboard that replaces the chaos of disconnected tools used by service-based businesses. Manage leads, bookings, forms, inbox, and inventory all in one place.

---

## 🎯 Project Overview

CareOps Platform solves the operational chaos faced by service businesses by providing:

- **📋 Lead Management** - Capture and track customer inquiries
- **📅 Booking System** - Schedule appointments with availability management
- **📝 Form Builder** - Create custom contact and intake forms (drag-drop)
- **📨 Unified Inbox** - Email integration for all customer communication
- **🤖 Automation** - Welcome emails, confirmations, reminders
- **👥 Staff Management** - Role-based permissions for team members
- **📊 Business Dashboard** - Real-time overview of operations
- **📦 Inventory Tracking** - Monitor resources and get low-stock alerts

---

## 🛠️ Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, Shadcn/ui components
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL (Supabase)
- **ORM:** Prisma
- **Auth:** Supabase Auth
- **Email:** Resend
- **Deployment:** Vercel

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier)
- Resend account (optional, for email)

### Installation

1. **Clone and install dependencies:**

```bash
cd careops_hackathon
npm install
```

2. **Setup Supabase and environment variables:**

Follow the detailed guide in [SETUP.md](./SETUP.md)

3. **Run database migrations:**

```bash
npx prisma migrate dev
```

4. **Start development server:**

```bash
npm run dev
```

5. **Open in browser:**

```
http://localhost:3000
```

---

## 📁 Project Structure

```
careops_hackathon/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Protected dashboard pages
│   ├── public/            # Public booking/form pages
│   ├── api/               # API routes
│   ├── globals.css        # Design system
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form builder components
│   ├── booking/          # Booking system components
│   └── dashboard/        # Dashboard components
├── lib/                  # Utilities
│   ├── prisma.ts         # Prisma client
│   ├── supabase.ts       # Supabase client
│   └── utils.ts          # Helper functions
├── prisma/
│   └── schema.prisma     # Database schema (14 tables)
├── docs/
│   ├── PLAN-careops-platform.md    # Implementation plan
│   └── PROGRESS.md                  # Build progress tracker
├── .env.local            # Environment variables (create this)
└── SETUP.md              # Setup guide
```

---

## 🎨 Design System

### Color Palette

- **Primary:** Professional Blue (#3b82f6)
- **Accent:** Emerald Green (#10b981)
- **Neutral:** Slate (#334155)
- **Status:** Success, Warning, Error, Info

**Note:** No purple/violet colors used (design principle)

### Typography

- **Font:** System UI sans-serif stack
- **Scales:** h1 (2.5rem) → body (1rem) → small (0.875rem)

### Components

Built with Shadcn/ui and Radix UI:
- Buttons, Inputs, Cards, Dialogs
- Tables, Tabs, Dropdowns
- Calendar, Date Picker
- Toast notifications

---

## 🔑 Key Features

### 1. Business Onboarding (8 Steps)

Guided setup process:
1. Create account
2. Setup workspace
3. Connect email
4. Create contact form
5. Setup booking types
6. Configure intake forms
7. Add inventory (optional)
8. Invite staff (optional)

### 2. Form Builder

Drag-and-drop form creator:
- Text, email, phone, textarea, select fields
- Required field toggle
- Public form URLs
- Automatic contact creation

### 3. Booking System

- Define service types (duration, location)
- Set availability (days + time slots)
- Public booking page
- Automatic confirmations
- Intake form delivery

### 4. Unified Inbox

- Email integration (Resend)
- Conversation threading
- Manual + automated messages
- Staff replies pause automation

### 5. Automation

Event-based triggers:
- New contact → Welcome email
- Booking created → Confirmation
- Before booking → Reminder
- Pending form → Reminder
- Low inventory → Alert

### 6. Staff Management

- Invite team members
- Set permissions (inbox, bookings, forms)
- Owner vs Staff roles

---

## 📊 Database Schema

14 tables with proper relationships:

- `businesses` - Workspace configuration
- `users` - Business owners + staff
- `contacts` - Customer leads
- `booking_types` - Service definitions
- `availability_slots` - Scheduling rules
- `bookings` - Appointments
- `contact_forms` - Form configurations
- `intake_forms` - Post-booking forms
- `form_submissions` - Form responses
- `conversations` - Inbox threads
- `messages` - Communication history
- `inventory_items` - Resource tracking
- `automation_rules` - Workflow automation

---

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npx prisma studio    # Open Prisma Studio (DB GUI)
npx prisma migrate dev  # Create new migration
```

### Environment Variables

See `.env.example` for required variables.

---

## 📝 Documentation

- **[SETUP.md](./SETUP.md)** - Detailed setup instructions
- **[PLAN-careops-platform.md](./docs/PLAN-careops-platform.md)** - Full implementation plan
- **[PROGRESS.md](./docs/PROGRESS.md)** - Build progress tracker

---

## 🎯 Hackathon Submission

**Deadline:** Saturday, Feb 15, 2026 (11:59 PM)

### Deliverables

- ✅ Working deployment (Vercel)
- ✅ Demo video (3-5 minutes with voiceover)
- ✅ Telegram submission

### Demo Video Outline

1. Introduction (30s)
2. Business onboarding (60s)
3. Customer flow (contact form → booking) (60s)
4. Business dashboard (60s)
5. Staff management (30s)
6. Closing (30s)

---

## 🏗️ Build Status

**Current Phase:** Day 1 - Foundation ✅ 40% Complete

- [x] Project initialized
- [x] Database schema created
- [x] Design system configured
- [ ] Supabase connected (needs user setup)
- [ ] Authentication implemented
- [ ] Dashboard layout
- [ ] Onboarding flow
- [ ] Form builder
- [ ] Booking system
- [ ] Inbox
- [ ] Automation

See [PROGRESS.md](./docs/PROGRESS.md) for detailed status.

---

## 🤝 Contributing

This is a hackathon project. For questions or issues, refer to the documentation or contact the development team.

---

## 📄 License

Built for CareOps Hackathon 2026

---

**Built with ❤️ using AI-assisted development (Cursor, Claude, Gemini)**

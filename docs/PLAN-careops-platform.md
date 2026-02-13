# CareOps Platform - Implementation Plan

**Project:** Unified Operations Platform for Service Businesses  
**Deadline:** Saturday, Feb 15, 2026 (4 days)  
**Mode:** Hackathon MVP - Focus on functionality + premium UI  
**Agent:** @project-planner

---

## 📋 Project Specification

```yaml
APP_NAME: CareOps Platform
GOAL: Single unified dashboard for service businesses to manage leads, bookings, forms, inbox, and inventory
USERS: 
  - Business Owner (Admin)
  - Staff User (Limited permissions)
  - End Customers (No login - interact via forms/emails/booking links)
CORE FEATURES:
  - Business onboarding (8-step setup)
  - Contact form builder (drag-drop)
  - Booking system with availability management
  - Unified inbox (email integration)
  - Automated form sending post-booking
  - Staff management with permissions
  - Business dashboard with alerts
  - Inventory tracking (optional)
STACK:
  - Frontend: Next.js 15 (App Router + API Routes)
  - Database: PostgreSQL (Supabase)
  - Auth: Supabase Auth
  - ORM: Prisma
  - UI: Shadcn/ui + Tailwind CSS
  - Email: Resend
  - Deployment: Vercel
AUTH: Supabase Auth (email/password)
DEPLOY_TARGET: Vercel (frontend + API routes) + Supabase (DB + Auth)
NON_FUNCTIONAL: 
  - Premium UI (no purple/violet - follow frontend-design rules)
  - Mobile responsive
  - Fast page loads
  - Error boundaries
  - Loading states
STYLE: Clean, modern, professional, mobile-first, accessible
```

---

## 🎯 MVP Scope & Priorities

### ✅ MUST HAVE (Core Demo Requirements)

| Priority | Feature | Why Critical |
|----------|---------|--------------|
| P0 | Business onboarding flow (Steps 1-8) | Foundation of entire system |
| P0 | Business dashboard with real-time stats | Main evaluation criteria |
| P0 | Contact form builder (drag-drop) | Differentiator - shows technical depth |
| P0 | Booking system with calendar UI | Core business value |
| P0 | Email integration (Resend) | Automation proof |
| P0 | Unified inbox | Communication hub |
| P0 | Staff user with permissions | Role-based access demo |
| P0 | Automated welcome messages | Shows automation works |
| P0 | Form auto-send after booking | End-to-end flow proof |

### ⚠️ NICE TO HAVE (If Time Permits)

| Priority | Feature | Effort | Impact |
|----------|---------|--------|--------|
| P1 | Inventory alerts | Medium | Completes feature set |
| P1 | SMS mock/simulation | Low | Shows understanding |
| P1 | Google Calendar integration | High | Production-ready feel |
| P2 | AI onboarding assistant | High | Skipped per user choice |

### ❌ OUT OF SCOPE

- AI features (user confirmed skip)
- SMS actual integration (Twilio restrictions)
- Payment processing
- Multi-language support
- Advanced analytics

---

## 🏗️ System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     VERCEL DEPLOYMENT                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Next.js 15 App (App Router)                  │  │
│  │                                                       │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │  │
│  │  │   Public    │  │   Auth      │  │   Dashboard │ │  │
│  │  │   Pages     │  │   Pages     │  │   (Protected)│ │  │
│  │  │             │  │             │  │             │ │  │
│  │  │ - Landing   │  │ - Sign In   │  │ - Overview  │ │  │
│  │  │ - Contact   │  │ - Sign Up   │  │ - Inbox     │ │  │
│  │  │   Form      │  │             │  │ - Bookings  │ │  │
│  │  │ - Booking   │  │             │  │ - Forms     │ │  │
│  │  │   Page      │  │             │  │ - Settings  │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘ │  │
│  │                                                       │  │
│  │  ┌──────────────────────────────────────────────┐   │  │
│  │  │         API Routes (/app/api/*)              │   │  │
│  │  │                                               │   │  │
│  │  │  - /api/contacts                             │   │  │
│  │  │  - /api/bookings                             │   │  │
│  │  │  - /api/forms                                │   │  │
│  │  │  - /api/inbox                                │   │  │
│  │  │  - /api/staff                                │   │  │
│  │  │  - /api/onboarding                           │   │  │
│  │  │  - /api/webhooks/resend (email events)      │   │  │
│  │  └──────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ Prisma Client
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    SUPABASE (Backend)                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────┐         ┌──────────────────────────┐  │
│  │  PostgreSQL DB   │         │   Supabase Auth          │  │
│  │                  │         │                          │  │
│  │  - businesses    │         │  - User management       │  │
│  │  - users         │         │  - Session handling      │  │
│  │  - contacts      │         │  - Email verification    │  │
│  │  - bookings      │         │                          │  │
│  │  - forms         │         │                          │  │
│  │  - conversations │         │                          │  │
│  │  - messages      │         │                          │  │
│  │  - inventory     │         │                          │  │
│  └──────────────────┘         └──────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ API Calls
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    RESEND (Email Service)                    │
├─────────────────────────────────────────────────────────────┤
│  - Welcome emails                                            │
│  - Booking confirmations                                     │
│  - Form reminders                                            │
│  - Inventory alerts                                          │
│  - Webhook → /api/webhooks/resend (track delivery)          │
└─────────────────────────────────────────────────────────────┘
```

---

## 🗄️ Database Schema

### Core Tables

```sql
-- Business workspace
CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  address TEXT,
  timezone VARCHAR(50) DEFAULT 'UTC',
  contact_email VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT false,
  onboarding_step INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Users (business owners + staff)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('owner', 'staff')),
  permissions JSONB DEFAULT '{}',
  supabase_user_id UUID UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contact form configurations
CREATE TABLE contact_forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  fields JSONB NOT NULL, -- [{type, label, required, options}]
  is_active BOOLEAN DEFAULT true,
  public_url VARCHAR(255) UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contacts (leads)
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  source VARCHAR(50), -- 'contact_form', 'booking'
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Booking types (services)
CREATE TABLE booking_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  duration_minutes INTEGER NOT NULL,
  location TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Availability rules
CREATE TABLE availability_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bookings
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES contacts(id) ON DELETE CASCADE,
  booking_type_id UUID REFERENCES booking_types(id) ON DELETE CASCADE,
  scheduled_at TIMESTAMPTZ NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'no_show', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Intake forms (post-booking)
CREATE TABLE intake_forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  booking_type_id UUID REFERENCES booking_types(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  fields JSONB NOT NULL,
  is_required BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Form submissions
CREATE TABLE form_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  intake_form_id UUID REFERENCES intake_forms(id) ON DELETE CASCADE,
  responses JSONB NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'overdue')),
  submitted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Conversations (inbox)
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES contacts(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'archived')),
  last_message_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Messages
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  sender_type VARCHAR(20) NOT NULL CHECK (sender_type IN ('contact', 'staff', 'system')),
  sender_id UUID, -- user_id if staff, null if contact/system
  channel VARCHAR(20) NOT NULL CHECK (channel IN ('email', 'sms')),
  content TEXT NOT NULL,
  is_automated BOOLEAN DEFAULT false,
  sent_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Inventory items
CREATE TABLE inventory_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  quantity INTEGER DEFAULT 0,
  low_stock_threshold INTEGER DEFAULT 10,
  unit VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Automation rules
CREATE TABLE automation_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  trigger_event VARCHAR(50) NOT NULL, -- 'new_contact', 'booking_created', 'form_pending'
  action_type VARCHAR(50) NOT NULL, -- 'send_email', 'send_sms'
  template TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_users_business ON users(business_id);
CREATE INDEX idx_contacts_business ON contacts(business_id);
CREATE INDEX idx_bookings_business ON bookings(business_id);
CREATE INDEX idx_bookings_scheduled ON bookings(scheduled_at);
CREATE INDEX idx_conversations_business ON conversations(business_id);
CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_inventory_business ON inventory_items(business_id);
```

---

## 🛣️ User Flows

### Flow 1: Business Onboarding (Critical Path)

```
┌─────────────────────────────────────────────────────────────┐
│ Step 1: Create Account                                      │
│ - Sign up with Supabase Auth                                │
│ - Email verification                                         │
│ - Redirect to onboarding                                     │
└─────────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 2: Create Workspace                                    │
│ - Business name, address, timezone, contact email           │
│ - Create business record                                     │
│ - Link user as owner                                         │
└─────────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 3: Setup Email                                         │
│ - Connect Resend API key (or use platform default)          │
│ - Send test email                                            │
│ - Verify delivery                                            │
└─────────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 4: Create Contact Form                                 │
│ - Drag-drop form builder                                    │
│ - Add fields (name, email, phone, message)                  │
│ - Generate public URL                                        │
│ - Set welcome message template                              │
└─────────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 5: Setup Booking Types                                 │
│ - Define service (name, duration, location)                 │
│ - Set availability (days + time slots)                      │
│ - Generate booking page URL                                 │
└─────────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 6: Setup Intake Forms                                  │
│ - Create post-booking forms                                 │
│ - Link to booking types                                     │
│ - Set reminder schedule                                     │
└─────────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 7: Setup Inventory (Optional)                          │
│ - Add items, quantities, thresholds                         │
│ - Set alert recipients                                      │
└─────────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 8: Add Staff (Optional)                                │
│ - Invite staff via email                                    │
│ - Set permissions (inbox, bookings, forms)                  │
└─────────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 9: Activate Workspace                                  │
│ - Verify: email connected, booking type exists, availability│
│ - Set is_active = true                                      │
│ - Redirect to dashboard                                     │
└─────────────────────────────────────────────────────────────┘
```

### Flow 2: Customer → Contact Form → Booking

```
Customer fills contact form
         ▼
System creates contact record
         ▼
System creates conversation
         ▼
System sends welcome email (automated)
         ▼
Staff replies with booking link
         ▼
Customer books appointment
         ▼
System sends confirmation email
         ▼
System sends intake form link
         ▼
Customer fills intake form
         ▼
Staff sees completed form in dashboard
```

### Flow 3: Customer → Direct Booking

```
Customer opens booking page
         ▼
Selects date/time from available slots
         ▼
Enters contact details
         ▼
System creates contact + booking
         ▼
System sends confirmation email
         ▼
System sends intake form link
         ▼
System schedules reminder (1 day before)
         ▼
Booking appears on dashboard
```

---

## 🎨 UI/UX Design System

### Color Palette (No Purple/Violet Rule)

```css
/* Primary - Professional Blue */
--primary-50: #eff6ff;
--primary-500: #3b82f6;
--primary-600: #2563eb;
--primary-700: #1d4ed8;

/* Accent - Emerald Green */
--accent-500: #10b981;
--accent-600: #059669;

/* Neutral - Slate */
--neutral-50: #f8fafc;
--neutral-100: #f1f5f9;
--neutral-200: #e2e8f0;
--neutral-700: #334155;
--neutral-900: #0f172a;

/* Status Colors */
--success: #10b981;
--warning: #f59e0b;
--error: #ef4444;
--info: #3b82f6;
```

### Typography

```css
/* Headings */
font-family: 'Inter', system-ui, sans-serif;
--h1: 2.5rem / 700;
--h2: 2rem / 600;
--h3: 1.5rem / 600;

/* Body */
--body-lg: 1.125rem / 400;
--body: 1rem / 400;
--body-sm: 0.875rem / 400;
```

### Component Library (Shadcn/ui)

- Button (primary, secondary, ghost, destructive)
- Input, Textarea, Select
- Card, Dialog, Sheet
- Table, DataTable
- Calendar, DatePicker
- Badge, Alert, Toast
- Tabs, Accordion
- Form (React Hook Form + Zod)

---

## 📦 Tech Stack Details

### Frontend Dependencies

```json
{
  "dependencies": {
    "next": "^15.1.0",
    "@supabase/supabase-js": "^2.39.0",
    "@supabase/auth-helpers-nextjs": "^0.10.0",
    "prisma": "^5.9.0",
    "@prisma/client": "^5.9.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-hook-form": "^7.50.0",
    "zod": "^3.22.0",
    "@hookform/resolvers": "^3.3.0",
    "resend": "^3.2.0",
    "@radix-ui/react-*": "latest",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0",
    "lucide-react": "^0.323.0",
    "date-fns": "^3.3.0",
    "@tanstack/react-query": "^5.20.0",
    "@dnd-kit/core": "^6.1.0",
    "@dnd-kit/sortable": "^8.0.0"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "tailwindcss": "^3.4.0",
    "eslint": "^8.56.0",
    "prettier": "^3.2.0"
  }
}
```

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=

# Resend
RESEND_API_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🚀 Implementation Phases (4 Days)

### Day 1 (Wednesday) - Foundation

**Goal:** Project setup + Auth + Database + Basic UI

| Task | Estimated Time | Agent | Status |
|------|----------------|-------|--------|
| 1. Initialize Next.js + Supabase project | 30 min | @backend-specialist | ⏳ |
| 2. Setup Prisma schema + migrations | 1 hour | @backend-specialist | ⏳ |
| 3. Configure Supabase Auth | 45 min | @backend-specialist | ⏳ |
| 4. Create auth pages (sign in/up) | 1 hour | @frontend-specialist | ⏳ |
| 5. Setup Shadcn/ui + design tokens | 1 hour | @frontend-specialist | ⏳ |
| 6. Create protected layout + middleware | 45 min | @backend-specialist | ⏳ |
| 7. Build onboarding shell (Steps 1-2) | 1.5 hours | @frontend-specialist | ⏳ |
| 8. API: Create business endpoint | 45 min | @backend-specialist | ⏳ |

**Deliverables:**
- ✅ Auth working (sign up/in/out)
- ✅ Database connected
- ✅ Basic dashboard layout
- ✅ Onboarding flow started

---

### Day 2 (Thursday) - Onboarding + Form Builder

**Goal:** Complete onboarding flow + Contact form builder

| Task | Estimated Time | Agent | Status |
|------|----------------|-------|--------|
| 9. Email setup UI (Step 3) | 1 hour | @frontend-specialist | ⏳ |
| 10. Resend integration + test email | 1 hour | @backend-specialist | ⏳ |
| 11. Form builder UI (drag-drop) | 3 hours | @frontend-specialist | ⏳ |
| 12. Form builder backend (save/load) | 1 hour | @backend-specialist | ⏳ |
| 13. Public form rendering page | 1.5 hours | @frontend-specialist | ⏳ |
| 14. Form submission → create contact | 1 hour | @backend-specialist | ⏳ |
| 15. Welcome email automation | 45 min | @backend-specialist | ⏳ |

**Deliverables:**
- ✅ Email integration working
- ✅ Form builder functional
- ✅ Public form page live
- ✅ Contact creation + welcome email

---

### Day 3 (Friday) - Booking System + Inbox

**Goal:** Booking calendar + Inbox + Automation

| Task | Estimated Time | Agent | Status |
|------|----------------|-------|--------|
| 16. Booking type setup UI (Step 5) | 1 hour | @frontend-specialist | ⏳ |
| 17. Availability slots UI | 1.5 hours | @frontend-specialist | ⏳ |
| 18. Public booking page (calendar) | 2.5 hours | @frontend-specialist | ⏳ |
| 19. Booking creation API | 1 hour | @backend-specialist | ⏳ |
| 20. Booking confirmation email | 30 min | @backend-specialist | ⏳ |
| 21. Intake form setup UI (Step 6) | 1.5 hours | @frontend-specialist | ⏳ |
| 22. Auto-send intake form after booking | 1 hour | @backend-specialist | ⏳ |
| 23. Inbox UI (conversation list) | 1.5 hours | @frontend-specialist | ⏳ |
| 24. Message thread UI | 1 hour | @frontend-specialist | ⏳ |
| 25. Send message API | 45 min | @backend-specialist | ⏳ |

**Deliverables:**
- ✅ Booking system functional
- ✅ Intake forms auto-send
- ✅ Inbox working
- ✅ Email automation complete

---

### Day 4 (Saturday) - Dashboard + Staff + Polish

**Goal:** Business dashboard + Staff management + Final polish

| Task | Estimated Time | Agent | Status |
|------|----------------|-------|--------|
| 26. Dashboard overview page | 2 hours | @frontend-specialist | ⏳ |
| 27. Booking overview page | 1 hour | @frontend-specialist | ⏳ |
| 28. Leads/conversations page | 1 hour | @frontend-specialist | ⏳ |
| 29. Forms status page | 1 hour | @frontend-specialist | ⏳ |
| 30. Staff invite UI | 1 hour | @frontend-specialist | ⏳ |
| 31. Staff permissions API | 1 hour | @backend-specialist | ⏳ |
| 32. Inventory UI (if time) | 1.5 hours | @frontend-specialist | ⏳ |
| 33. Error boundaries + loading states | 1 hour | @frontend-specialist | ⏳ |
| 34. Mobile responsive fixes | 1.5 hours | @frontend-specialist | ⏳ |
| 35. Demo data seeding | 30 min | @backend-specialist | ⏳ |
| 36. Deploy to Vercel | 30 min | @backend-specialist | ⏳ |
| 37. Record demo video | 1 hour | - | ⏳ |

**Deliverables:**
- ✅ Complete dashboard
- ✅ Staff management
- ✅ Mobile responsive
- ✅ Deployed + demo video

---

## 🔌 API Contract

### Authentication

```typescript
// Handled by Supabase Auth
POST /auth/v1/signup
POST /auth/v1/login
POST /auth/v1/logout
GET  /auth/v1/user
```

### Businesses

```typescript
POST   /api/businesses
GET    /api/businesses/:id
PATCH  /api/businesses/:id
POST   /api/businesses/:id/activate
```

### Contacts

```typescript
POST   /api/contacts              // Create from form submission
GET    /api/contacts              // List with pagination
GET    /api/contacts/:id
PATCH  /api/contacts/:id
```

### Booking Types

```typescript
POST   /api/booking-types
GET    /api/booking-types
PATCH  /api/booking-types/:id
DELETE /api/booking-types/:id
```

### Availability

```typescript
POST   /api/availability
GET    /api/availability          // Get all slots
DELETE /api/availability/:id
GET    /api/availability/check    // Check if time slot available
```

### Bookings

```typescript
POST   /api/bookings              // Create booking
GET    /api/bookings              // List with filters
GET    /api/bookings/:id
PATCH  /api/bookings/:id          // Update status
GET    /api/bookings/public/:businessId  // Public booking page data
```

### Forms

```typescript
POST   /api/forms/contact         // Create contact form
GET    /api/forms/contact/:id
PATCH  /api/forms/contact/:id

POST   /api/forms/intake          // Create intake form
GET    /api/forms/intake
PATCH  /api/forms/intake/:id

POST   /api/forms/submit/:formId  // Public form submission
GET    /api/forms/submissions     // List submissions
```

### Inbox

```typescript
GET    /api/conversations
GET    /api/conversations/:id/messages
POST   /api/conversations/:id/messages
```

### Staff

```typescript
POST   /api/staff/invite
GET    /api/staff
PATCH  /api/staff/:id/permissions
DELETE /api/staff/:id
```

### Inventory

```typescript
POST   /api/inventory
GET    /api/inventory
PATCH  /api/inventory/:id
```

### Webhooks

```typescript
POST   /api/webhooks/resend       // Email delivery events
```

---

## ✅ Verification Checklist

### Pre-Demo Checklist

- [ ] **Auth Flow**
  - [ ] Sign up works
  - [ ] Sign in works
  - [ ] Protected routes redirect
  - [ ] Sign out works

- [ ] **Onboarding Flow**
  - [ ] All 8 steps functional
  - [ ] Progress saved between steps
  - [ ] Validation on each step
  - [ ] Activation check works

- [ ] **Form Builder**
  - [ ] Drag-drop fields
  - [ ] Field types: text, email, phone, textarea, select
  - [ ] Required field toggle
  - [ ] Public form renders correctly
  - [ ] Form submission creates contact

- [ ] **Booking System**
  - [ ] Booking type creation
  - [ ] Availability slots setup
  - [ ] Public booking page shows available times
  - [ ] Booking creation works
  - [ ] Confirmation email sent

- [ ] **Automation**
  - [ ] Welcome email on contact form submit
  - [ ] Confirmation email on booking
  - [ ] Intake form sent after booking
  - [ ] Reminder emails (if implemented)

- [ ] **Inbox**
  - [ ] Conversations list
  - [ ] Message thread display
  - [ ] Send message works
  - [ ] Email integration shows messages

- [ ] **Dashboard**
  - [ ] Today's bookings count
  - [ ] New leads count
  - [ ] Pending forms count
  - [ ] Alerts display correctly

- [ ] **Staff Management**
  - [ ] Invite staff
  - [ ] Set permissions
  - [ ] Staff can access permitted sections only

- [ ] **UI/UX**
  - [ ] Mobile responsive
  - [ ] Loading states on all actions
  - [ ] Error messages clear
  - [ ] No purple/violet colors
  - [ ] Professional design

- [ ] **Deployment**
  - [ ] Deployed to Vercel
  - [ ] Database connected
  - [ ] Environment variables set
  - [ ] Public URLs work
  - [ ] No console errors

---

## 🎬 Demo Video Script (3-5 minutes)

### Segment 1: Introduction (30 sec)
- "Hi, I'm [name], and this is CareOps Platform"
- "A unified operations system for service businesses"
- "Built in 4 days for the CareOps Hackathon"

### Segment 2: Business Onboarding (60 sec)
- Show sign up
- Walk through onboarding steps 1-8
- Highlight form builder (drag-drop)
- Show workspace activation

### Segment 3: Customer Flow (60 sec)
- Open public contact form
- Submit form
- Show contact created in dashboard
- Show welcome email sent
- Open public booking page
- Make a booking
- Show confirmation email + intake form

### Segment 4: Business Dashboard (60 sec)
- Show dashboard overview
- Show inbox with conversation
- Reply to customer
- Show booking calendar
- Show form submissions
- Show alerts

### Segment 5: Staff Management (30 sec)
- Invite staff member
- Set permissions
- Show staff view (limited access)

### Segment 6: Closing (30 sec)
- Recap key features
- Mention tech stack
- Thank reviewers

---

## 🎯 Success Criteria

### Technical Excellence
- ✅ Full-stack application deployed and functional
- ✅ Database schema normalized and indexed
- ✅ API endpoints RESTful and consistent
- ✅ Authentication secure (Supabase)
- ✅ Email integration working (Resend)
- ✅ No critical bugs in demo

### Feature Completeness
- ✅ All 8 onboarding steps functional
- ✅ Form builder working (drag-drop)
- ✅ Booking system with calendar
- ✅ Inbox with email integration
- ✅ Automation (welcome, confirmation, intake form)
- ✅ Staff management with permissions
- ✅ Business dashboard with real-time data

### UI/UX Quality
- ✅ Premium, professional design
- ✅ Mobile responsive
- ✅ No purple/violet colors (design rule)
- ✅ Loading states and error handling
- ✅ Accessible (labels, focus states)

### Demo Quality
- ✅ Clear voiceover
- ✅ Shows complete user flows
- ✅ 3-5 minutes length
- ✅ Highlights differentiators (form builder)

---

## 🚨 Risk Mitigation

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Form builder too complex | Medium | High | Use @dnd-kit library, start simple |
| Email delivery fails | Low | High | Test early, use Resend test mode |
| Time overrun | High | High | Cut inventory feature if needed |
| Deployment issues | Medium | Critical | Deploy early on Day 3, test thoroughly |
| Mobile responsiveness | Medium | Medium | Use Tailwind mobile-first, test daily |
| Demo video unclear | Low | High | Script in advance, practice once |

---

## 📚 Resources & References

### Documentation
- [Next.js 15 Docs](https://nextjs.org/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Prisma](https://www.prisma.io/docs)
- [Resend](https://resend.com/docs)
- [Shadcn/ui](https://ui.shadcn.com)
- [dnd-kit](https://docs.dndkit.com)

### Design
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)
- [Frontend Design Skill](.agent/skills/frontend-design/SKILL.md)

### Code Quality
- [Clean Code Skill](.agent/skills/clean-code/SKILL.md)
- [React Best Practices](.agent/skills/react-best-practices/SKILL.md)

---

## 🎯 Next Steps

1. **Review this plan** - Confirm approach and priorities
2. **Setup project** - Run Day 1 tasks
3. **Daily standups** - Check progress against timeline
4. **Deploy early** - Day 3 evening
5. **Record demo** - Saturday morning
6. **Submit** - Saturday before 11:59 PM

---

**Plan created:** 2026-02-11  
**Deadline:** 2026-02-15 23:59  
**Status:** Ready to implement  
**Agent:** @project-planner

---

## 📞 Support

For questions during implementation:
- Check this plan first
- Review skills: @clean-code, @frontend-design, @brainstorming
- Use `/debug` for systematic troubleshooting
- Ask specific, focused questions

**Let's build something amazing! 🚀**

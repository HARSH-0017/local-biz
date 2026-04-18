# Smart Local Business Website

A **single modular website system** that morphs between 3 business types via a live category switcher — all from one shared codebase.

## Business Categories
| Category | Brand | Booking Label | Team Label |
|---|---|---|---|
| 🏥 Clinic / Dental / Physio | HealthCare Plus | Book Appointment | Doctors |
| 🎓 Coaching / IELTS / Skill | EduEdge Academy | Book Demo Class | Faculty |
| 💄 Salon / Spa / Bridal | Lumière Studio | Book Session | Stylists |

## Tech Stack
- **Next.js 14** — App Router
- **TypeScript** — strict mode
- **Tailwind CSS** — custom design tokens
- **Lucide React** — icons
- **Google Fonts** — Playfair Display + DM Sans

## Quick Start

```bash
cd smart-local-biz
npm install
npm run dev
# Open http://localhost:3000
```

## Project Structure

```
src/
├── app/                     # Next.js App Router pages
│   ├── page.tsx             # Home (all sections)
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── team/page.tsx
│   ├── gallery/page.tsx
│   ├── testimonials/page.tsx
│   ├── faq/page.tsx
│   ├── contact/page.tsx
│   └── admin/               # Admin panel
│       ├── layout.tsx       # Sidebar layout
│       ├── page.tsx         # Dashboard
│       ├── services/
│       ├── team/
│       ├── testimonials/
│       ├── gallery/
│       ├── inquiries/
│       └── bookings/
├── components/
│   ├── home/                # Homepage sections
│   ├── layout/              # Navbar, Footer, FloatingWhatsApp
│   ├── shared/              # CategorySwitcher, PageWrapper, Forms
│   └── ui/                  # StarRating, SectionHeader, Badge
├── config/
│   ├── clinic.ts            # All clinic labels, copy, form fields
│   ├── coaching.ts          # All coaching labels, copy, form fields
│   ├── salon.ts             # All salon labels, copy, form fields
│   └── index.ts             # Aggregator + helper
├── data/
│   └── index.ts             # Mock services, team, testimonials, gallery, bookings, inquiries
├── hooks/
│   └── useCategory.ts       # Category context + state hook
├── lib/
│   └── utils.ts             # cn(), formatDate(), getWhatsAppUrl()
└── types/
    └── index.ts             # All TypeScript interfaces
```

## Key Design Decisions

### Config-Driven Architecture
Every piece of UI text, form field, and label lives in `src/config/`. Components never hardcode business-type strings — they read from context.

### Category Context
`useCategory` hook + `CategoryContext` propagate the active category to all components. The switcher on the homepage (and the bar on inner pages) updates everything live.

### Form Fields by Category
The `BookingForm` renders different fields (date picker vs time slot vs datetime) based on `config.booking.tertiaryType` — no if/else in JSX, just config lookup.

### Ready for Backend
All form state uses local React state with clear `InquiryFormData` and `BookingFormData` types. Drop in a `fetch('/api/...')` call in the `handleSubmit` functions to wire up FastAPI + PostgreSQL.

## Admin Panel
Visit `/admin` for:
- Dashboard with live stats
- Manage Services (CRUD per category)
- Manage Team (CRUD per category)
- Manage Testimonials (verify/delete)
- Manage Gallery (add/delete with preview)
- View Inquiries (filter + status update)
- View Bookings (filter + status update)

## Colour Tokens
| Token | Value | Usage |
|---|---|---|
| `primary` | `#0F766E` | CTAs, links, highlights |
| `secondary` | `#1D4ED8` | Coaching accent |
| `accent` | `#F59E0B` | Badges, salon accent |
| `surface` | `#F8FAFC` | Section backgrounds |
| `border` | `#E5E7EB` | Card/input borders |
| `whatsapp` | `#25D366` | WhatsApp button |

# MicroRental — Landing Page Spec

## 1. Concept & Vision

MicroRental is a booking and management tool built for solo rental operators — people who rent out bounce houses, kayaks, cameras, party tents, DJ equipment, or folding tables. They currently run everything through WhatsApp and mental calendars, which works until it doesn't. MicroRental gives them an availability calendar, an online booking page, deposit collection, and inventory tracking — all at $15-29/month, a fraction of EZRentOut's $89/month aimed at construction fleets.

The landing page should feel friendly, warm, and practical — like a helpful neighbor, not a enterprise SaaS pitch. It speaks directly to someone who is probably doing this solo, possibly on the side, and doesn't want to spend hours managing rentals.

## 2. Design Language

### Aesthetic Direction
Warm, approachable, practical — like a farmers market stall with good signage. Light cream background, amber accents, clean whites. Nothing corporate, nothing cold.

### Color Palette
- Background: `#fffbeb` (warm cream)
- Surface: `#ffffff` (white cards)
- Border: `#fde68a` (soft amber border)
- Primary: `#d97706` (amber/rust — buttons, highlights)
- Success: `#059669` (green — available indicators, checkmarks)
- Text: `#1c1917` (near-black)
- Muted: `#78716c` (gray for secondary text)
- Surface Alt: `#fffbeb` / `#fef3c7` (alternating warmth)

### Typography
- Font: Inter (Google Fonts)
- Heading scale: 3xl–6xl, font-weight 700–800
- Body: base–lg, font-weight 400, line-height relaxed

### Motion
- Subtle hover transitions on buttons (scale 1.02, shadow lift)
- Staggered fade-in on scroll for sections (CSS animation, no JS library)
- No aggressive animations — calm and inviting

### Visual Assets
- Lucide React icons throughout
- Placeholder/abstract decorative elements (CSS shapes, not images)
- No stock photos — clean illustration-style mockups via CSS

## 3. Layout & Structure

### Page Sections (top to bottom)
1. **NavBar** — sticky, logo left, links center (Features, Pricing), CTA buttons right (Login, Start Free)
2. **Hero** — centered, large headline, sub-headline, two CTAs, warm illustration area
3. **Problem** — left-right split: what's broken on left, consequence on right
4. **Features Grid** — 2x3 grid of feature cards
5. **How It Works** — 4 steps horizontal with icons/numbers
6. **Inventory Preview** — mock UI showing 3 rental items with availability status
7. **Testimonials** — 3 cards in a row, real-operator voices
8. **Pricing** — 2-column cards (Solo $15, Growth $29), feature comparison
9. **CTA Banner** — full-width call to action
10. **Footer** — links, tagline, copyright

### Responsive Strategy
- Desktop: full layouts
- Tablet: 2-column grids collapse to 1
- Mobile: single column, hamburger nav

## 4. Features & Interactions

### NavBar
- Sticky on scroll
- "Start Free" button: amber background, white text, hover lift
- "Login" button: ghost/outline style
- Mobile: hamburger menu (CSS toggle, no JS library)

### Hero
- Primary CTA: "Start Free Trial" → amber button
- Secondary CTA: "See How It Works" → ghost button, scrolls to How It Works
- Decorative: abstract warm CSS shapes

### Problem Section
- 3 pain points with icons
- Text: WhatsApp chaos, double-bookings, forgotten pickups

### Features Grid (6 cards)
1. Availability Calendar — Calendar icon
2. Online Booking Page — Globe icon
3. Damage Waiver Option — Shield icon
4. Deposit Collection — CreditCard icon
5. Inventory Tracker — Package icon
6. SMS Confirmations — MessageSquare icon

### How It Works (4 steps)
1. List Items → icon: PlusCircle
2. Set Availability → icon: Calendar
3. Customer Books → icon: ShoppingCart
4. Get Paid → icon: Banknote

### Inventory Preview
- 3 mock items: "Bounce House (Princess Castle)", "Kayak (2-person)", "Party Tent (20x30)"
- Status badge: "Available" (green) or "Booked" (amber)
- Shows price per day

### Testimonials
3 fictional but realistic testimonials from solo operators:
- Maria, bounce house operator in Texas
- Dave, camera gear operator in Oregon
- Chen, kayak rental operator in Florida

### Pricing Cards
**Solo — $15/mo**
- Up to 20 rental items
- Online booking page
- Deposit collection
- Email support

**Growth — $29/mo**
- Unlimited rental items
- Online booking page
- Deposit collection
- SMS reminders
- Priority support

### CTA Banner
- Large centered text with "Start Free Trial" button

### Footer
- MicroRental logo + tagline: "Rent smart. Sleep better."
- Links: About, Features, Pricing, Privacy, Terms

## 5. Component Inventory

### NavBar
- Logo (text-based)
- Nav links (hover: text-amber-600)
- Login button (border, hover: bg-amber-50)
- Start Free button (bg-amber-600, hover: bg-amber-700, scale-sm shadow)

### SectionHeading
- Large bold text, centered or left-aligned
- Optional muted subtitle

### FeatureCard
- White surface, amber border
- Icon (amber), title (bold), description (muted)
- Hover: subtle shadow lift

### StepCard
- Number badge, icon, title, description
- Horizontal on desktop, vertical on mobile

### InventoryItem
- Image placeholder (CSS gradient), name, price, status badge

### TestimonialCard
- Quote text, name, role, star rating

### PricingCard
- Title, price, feature list with checkmarks, CTA button
- Growth card: slightly elevated with shadow, "Most Popular" badge

### Button
- Primary: bg-amber-600, text-white, rounded-lg, hover scale
- Ghost: border, hover bg-amber-50

## 6. Technical Approach

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with `@import "tailwindcss"` and `@theme {}` block
- **Icons**: Lucide React
- **Font**: Inter via Google Fonts (next/font/google)
- **Build target**: Vercel
- **Deployment**: `npx vercel --yes --token <token>`
- **No external backend** — static marketing page

### File Structure
```
micro-rental/
├── SPEC.md
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.js
├── .gitignore
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── NavBar.tsx
    ├── Hero.tsx
    ├── Problem.tsx
    ├── Features.tsx
    ├── HowItWorks.tsx
    ├── InventoryPreview.tsx
    ├── Testimonials.tsx
    ├── Pricing.tsx
    ├── CTA.tsx
    └── Footer.tsx
```

### Tailwind v4 Theme (in @theme {})
```
colors:
  cream: #fffbeb
  surface: #ffffff
  amber-border: #fde68a
  primary: #d97706
  success: #059669
  text-dark: #1c1917
  muted: #78716c
  amber-light: #fef3c7
  amber-50: #fffbeb
```
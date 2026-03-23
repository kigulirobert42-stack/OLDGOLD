# OldGold Marketplace

Modern full-stack second-hand marketplace built with Next.js App Router, Tailwind CSS, Framer Motion, and Supabase.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS (strict black + dark gold theme)
- Framer Motion animations
- Supabase (Auth, Postgres, Storage)
- Vercel-ready deployment setup

## Setup

1. Copy env values:

```bash
cp .env.example .env.local
```

2. Fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`

3. Install and run:

```bash
npm install
npm run dev
```

4. Run `supabase/schema.sql` in your Supabase SQL editor.
5. Create a public storage bucket named `products`.

## Key feature notes

- **Auth + profile fields**: `app/auth/page.tsx` stores `full_name`, `phone`, `location` in Supabase user metadata with email verification.
- **Listing fee logic (2%)**: `app/post/page.tsx` computes fee before publishing and gates listing behind a simulated payment modal.
- **WhatsApp redirect after checkout**: `app/checkout/page.tsx` builds a pre-filled message and redirects to `wa.me` using a fixed number.
- **Route protection**: `middleware.ts` guards posting, checkout, and dashboard routes.
- **Persistent cart**: `components/providers/cart-provider.tsx` saves cart in localStorage.

## Deployment (Vercel)

- Import repo/project into Vercel.
- Add environment variables from `.env.local`.
- Build command: `npm run build`
- Output: Next.js default.

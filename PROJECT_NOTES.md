# Gyan Deep Public School — Project Notes & Handoff

## Live Setup
- **Domain:** `https://gyandeepschoolghallour.in` (registered on Hostinger, DNS pointed to Vercel)
- **Hosting:** Vercel (`gyandeep-school-website`, auto-deploys on every `git push` to `main`)
- **Database & Storage:** Supabase (Postgres `notices` & `gallery_photos` tables + public `gallery` storage bucket)
- **GitHub Repo:** `https://github.com/d3vLs/gyandeep-school-website`

## Tech Stack
- **Next.js 16 (App Router)** + **TypeScript** + **Tailwind CSS v4**
- **Supabase (`@supabase/supabase-js`)** for `/admin` authentication, Notice Board CRUD, and Gallery photo uploads
- **Zero external animation libraries:** Pure CSS micro-interactions in `src/app/globals.css` + `src/components/Reveal.tsx` (`IntersectionObserver`)

## Key Files
- `src/data/school.ts` — Single source of truth for school info, contact details, timings, holidays, staff list, and fallback notices/photos.
- `src/lib/supabase.ts` — Supabase browser/admin clients and server-side readers (`getPublicNotices`, `getPublicGalleryPhotos`).
- `src/app/admin/page.tsx` — Protected `/admin` dashboard (Notice Board & multi-photo Gallery uploader).
- `src/app/api/admin/notices/route.ts` & `src/app/api/admin/gallery/route.ts` — Authenticated API routes that update Supabase and revalidate `/`, `/academics`, and `/gallery`.
- `src/components/EnquiryForm.tsx` — Admission & Contact forms (mobile redirects directly to WhatsApp `+91-9805961954`; desktop opens pre-filled Gmail Compose to `deepgyan876@gmail.com`).
- `src/components/ContactPhone.tsx` — Phone link opens WhatsApp on mobile and renders plain text on desktop.
- `supabase/schema.sql` — Idempotent SQL schema, grants, RLS policies, and seed data.

## Home Laptop Setup
1. `git clone https://github.com/d3vLs/gyandeep-school-website.git`
2. `cd gyandeep-school-website && npm install`
3. Copy `.env.example` to `.env.local` and paste the 3 keys from **Vercel → Settings → Environment Variables** (or **Supabase → Project Settings → API Keys**).
4. `npm run dev`

## Pending / Optional Future Updates
- Review `[UPDATE NEEDED]` items in `src/data/school.ts` (e.g., `established` year, exact `board`, `stats` student-teacher ratio, and MD `Manishu Kumari`'s personal message).
- Update `mapEmbedUrl` in `src/data/school.ts` if you want the `/contact` embedded `<iframe>` map updated to match the exact new Google Maps pin.
- Optional: Replace `Slider_4.jpg` in the hero carousel (`src/data/school.ts`) with a wider campus photo when available.
- Optional: If you want desktop enquiry forms to send emails silently without opening Gmail, configure **Resend** or **Nodemailer** in `src/app/api/enquiry/route.ts`.

# Pratik Chaudhary Academy

Next.js 16 + Prisma academy platform: AI Masterclass (recorded courses), Weekly Cohorts (live, Saturdays),
Skills shop (स्किल पसल), student dashboard and a super-admin panel.

## Run locally

```bash
npm install
npm run setup      # creates the database and seeds the catalogue + super admin
npm run dev        # http://localhost:3000
```

Super admin: the email and password are `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env`
(generated locally, not committed). Log in at `/login`, then change the password in **Profile**.

## Where things are

| Area | URL | Code |
|---|---|---|
| Home | `/` | `app/(site)/page.tsx` |
| AI Masterclass list / course page | `/ai-masterclass`, `/courses/[slug]` | `components/ProductDetail.tsx` |
| Weekly Cohort | `/cohorts`, `/cohorts/[slug]` | |
| Skills shop | `/skills`, `/skills/[slug]` | |
| Checkout | `/checkout/[slug]` | `app/actions/orders.ts`, `lib/payments.ts` |
| Student dashboard & course player | `/dashboard`, `/learn/[slug]` | `app/(app)/` |
| Super admin | `/admin` | `app/(admin)/admin/`, `app/actions/admin.ts` |
| Media | external → media.digititup.com | `lib/site.ts` |

Nepali headings use the **Aakriti** font (`app/fonts/Aakriti-Bold.ttf`). Aakriti is a legacy Preeti-layout font,
so `<Np>` (`components/Np.tsx`) converts Unicode text with `lib/preeti.ts` for display and keeps the real
Unicode text for screen readers and Google. Body Nepali text uses Mukta.

## Payments

Today: student pays by QR / transfer → enters the transaction ID → order is **PENDING** →
admin approves in `/admin/orders` → access unlocks instantly.

To show a QR on checkout, put the image in `public/img/payment-qr.png` and set
`NEXT_PUBLIC_PAYMENT_QR="/img/payment-qr.png"`.

The online gateway (PhonePe / Fonepay) plugs in at `lib/payments.ts`: create the gateway order,
then add a callback route that verifies the signature and calls `markOrderPaid()` from `lib/enroll.ts`.

## Lesson videos

In `/admin/products/<course>` paste a video URL per lesson: an **unlisted** YouTube link works today.
For real piracy protection, use Bunny Stream or Vimeo (private + domain-locked); MP4/HLS URLs play in the built-in player.

## Deploying

SQLite is for local development. For production (e.g. Vercel), create a Postgres database
(Neon / Supabase), change `provider` in `prisma/schema.prisma` to `"postgresql"`, set `DATABASE_URL`,
`SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`, then run `npm run setup` once.

The old static site is kept in `legacy/` for reference; its `.html` URLs redirect to the new pages.

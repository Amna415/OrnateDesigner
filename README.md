<<<<<<< HEAD
# ORNATE DESIGNS — Studio Website & Content Platform

A complete, working business website for **Ornate Designs** (interior architecture, interior/exterior
design and 3D visualisation), with a public marketing site and a private admin dashboard that
controls every word, project and inquiry.

Official channels: [Instagram](https://www.instagram.com/ornatedesigns.pk/) ·
[TikTok](https://www.tiktok.com/@ornatedesigns.pk) ·
[Facebook](https://www.facebook.com/ornatedesignspk)

---

## 1. What is included

### Public website
| Route | Purpose |
| --- | --- |
| `/` | Cinematic hero, studio introduction, practice index with hover previews, featured work, why-us, process, testimonials/philosophy, social showcase, CTA |
| `/about` | Story, vision & mission, philosophy, approach, practice areas, team (admin-controlled) |
| `/services` | Full service overview, alternate editorial layouts |
| `/services/[slug]` | Detail page: overview, benefits, process, related work, enquiry sidebar |
| `/projects` | Portfolio with category filters + live search, status labels, empty state |
| `/projects/[slug]` | Project hero, metadata, description, lightbox gallery, related work |
| `/contact` | Validated enquiry form saving to the database, studio details, socials |
| `/quote` | Five-step project planner with review step and tracking reference |
| `/admin/login`, `/admin/*` | Private dashboard (JWT, http-only cookie, middleware-guarded) |

### Admin dashboard
Overview metrics & pipeline · project CRUD with gallery manager, publish/feature/concept flags ·
service CRUD with benefits and process editor · inquiry inbox with status workflow and internal notes ·
testimonials · studio messages · media library (Cloudinary upload + external URL register + safe
delete) · website content settings (hero, story, vision/mission, contact, socials, studio facts,
team, SEO).

### Backend REST API
```
POST   /api/auth/login            POST /api/auth/logout       GET  /api/auth/session
GET    /api/projects              POST /api/projects          GET/PATCH/DELETE /api/projects/[id]
GET    /api/services              POST /api/services          GET/PATCH/DELETE /api/services/[id]
GET    /api/inquiries (admin)     POST /api/inquiries (public) GET/PATCH/DELETE /api/inquiries/[id]
GET    /api/testimonials          POST /api/testimonials      PATCH/DELETE /api/testimonials/[id]
GET    /api/settings              PUT  /api/settings (admin)
GET    /api/contact-messages      POST /api/contact-messages  PATCH/DELETE /api/contact-messages/[id]
GET    /api/media (admin)         POST /api/media             DELETE /api/media/[id]
GET    /api/upload (config)       POST /api/upload (Cloudinary, admin)
GET    /api/health
```
Consistent envelopes `{ success, data }` / `{ success, error, details }`, correct HTTP status codes,
Zod validation on every write, 401 guards on admin routes, and rate limiting on login, inquiry and
upload endpoints.

---

## 2. Important implementation notes (read before deploying)

* **Database engine.** This build runs on the sandbox's managed **PostgreSQL** instance through
  **Drizzle ORM**, not MongoDB/Mongoose. The prompt requested MongoDB; the execution environment
  only provides PostgreSQL, and a non-working MongoDB layer would have broken every form and CRUD
  screen. All data access is isolated in `src/db` + `src/lib/data.ts` behind typed models that mirror
  the requested collections (admins, projects, services, inquiries, testimonials, website settings,
  contact messages, media). Moving to MongoDB means re-implementing those modules only; route
  handlers, validation and UI stay unchanged. Do not run two databases in production.
* **Stack.** Next.js App Router (React 19) + TypeScript, Tailwind CSS v4, Framer Motion, Lucide.
  The backend is implemented as Next.js Route Handlers (the platform's production runtime) rather
  than a separate Express process; the REST contract is identical and is documented above. TypeScript
  was retained instead of plain JavaScript so `tsc --noEmit` and Next type generation can verify the
  whole application.
* **Honesty of content.** No company history, awards, client names or completed projects were
  invented. Seeded portfolio entries are clearly marked **Concept** / *Internal study* and the public
  UI prints that status. Testimonials ship empty — the homepage shows the studio's design philosophy
  instead of fabricated reviews. Team profiles ship empty and render an honest studio statement.
  Phone/email values are editable placeholders: replace them in **Admin → Website content**.
* **Instagram / TikTok live feeds** require platform API credentials and review; the site links to
  the official profiles and shows studio imagery instead of faking a feed. `INSTAGRAM_ACCESS_TOKEN`
  and `INSTAGRAM_BUSINESS_ACCOUNT_ID` are reserved for that integration.
* **Cloudinary** uploads are implemented server-side (`/api/upload`). Without credentials the media
  panel reports the missing configuration and accepts external URLs; it never pretends an upload
  succeeded.

---

## 3. Local setup

```bash
cp .env.example .env          # fill in the values
npm install
npx drizzle-kit push          # create the tables
npm run dev                   # http://localhost:3000
```

The first request (or `/api/health`) seeds the admin account, the singleton website settings row,
eight services and six *concept study* projects. Re-running is safe and idempotent.

### Admin access

`ADMIN_EMAIL` / `ADMIN_PASSWORD` from the environment create the first admin (bcrypt hashed, cost 10).
Default sandbox credentials:

```
email:    admin@ornatedesigns.pk
password: OrnateAdmin2026!
```

Change `ADMIN_PASSWORD` before production and rotate `ADMIN_JWT_SECRET`. There is no public admin
registration. Sign out via the dashboard; sessions expire after 8 hours.

### Validation

```bash
npx next typegen
npm exec tsc -- --noEmit
npm run build
```

---

## 4. Production deployment

1. Provision PostgreSQL (Neon, Supabase, RDS…) or port `src/db` to MongoDB Atlas if you prefer — see
   note 2.
2. Create a Cloudinary account and copy the cloud name, API key and API secret.
3. Deploy the repository to Vercel, adding the environment variables from `.env.example`.
4. Run `npx drizzle-kit push` against the production database (or generate + apply migrations with
   `drizzle-kit generate`).
5. Visit `/api/health` to confirm the database connection and run the seed.
6. Sign in at `/admin/login`, replace placeholder contact details, add real projects and upload media.
7. Set `NEXT_PUBLIC_SITE_URL` to the live domain so canonical URLs, sitemap and Open Graph resolve.

Security notes: secrets live only in environment variables, passwords are bcrypt hashes, sessions are
signed JWTs in `httpOnly`/`sameSite=lax`/`secure` cookies, `/admin/*` is guarded by middleware **and**
each API handler re-checks the session, and login/upload/inquiry endpoints are rate limited.
=======
# OrnateDesigner
Interior designer website
>>>>>>> aaa1cebcced752675ecd809b21b16ae989beea8b

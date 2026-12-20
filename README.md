# CLOUDS IN HEAVEN — Private Preview & Fragrance Research Platform

A responsive digital flagship for an independent fragrance project in development, with three editable fragrance prototypes and a research journey. The project is in development in 2027, with a commercial launch currently planned for 2030; the site is deliberately **not an online shop**.

## Included

- Next.js App Router + TypeScript source code.
- Responsive editorial art direction, centralized brand settings and fragrance content.
- Home, collection, three fragrance detail pages, comparison, research registration, evaluation, About, FAQ, Privacy and Terms pages.
- Vietnamese-first locale selector with English and Korean copy architecture.
- Simplified registration form: optional name, email or phone, fragrance interest and research consent.
- Evaluation form focused on first impression, fragrance development and structured ratings; redundant open-comment section removed.
- Local demo mode using browser `localStorage`, with clear success/error messaging and no false server-delivery claims.
- Supabase-ready REST handlers, schema and Row Level Security policies.
- Admin dashboard with date/fragrance filters, event metrics, feedback review and CSV export.
- Admin sign-in for approved Supabase Auth users.
- Sitemap, robots policy, metadata and Open Graph image settings.
- `preview.html`: a dependency-free browser preview that can be opened immediately.

## 1. Open the immediate preview

Open `preview.html` in a modern desktop browser for a lightweight, dependency-free reference. The authoritative updated site is the Next.js application (`src/app/page.tsx` and related routes); the standalone preview is a separate static reference and does not include the persistent piano player. The forms and dashboard in this static preview use `localStorage` in that browser only.

For the most reliable local-file experience, you can also serve the project directory:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/preview.html`.

## 2. Run the Next.js application

Requirements: Node.js 20.9+ and npm.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

The provided `.env.example` defaults to:

```env
NEXT_PUBLIC_DEMO_MODE=true
```

In demo mode:
- Participation requests, evaluations, events and newsletter opt-ins are stored in the current browser's localStorage.
- The Admin page reads demo records from that same browser.
- No visitor data is sent to LUMEA or to a server.
- Demo records do not appear on another device or browser.

## 3. Connect Supabase (optional)

The project uses the Supabase publishable key with anonymous insert policies; **do not put a Supabase secret/service-role key in browser code**.

1. Create a Supabase project.
2. Open the SQL Editor and run `supabase/schema.sql`.
3. Copy your Project URL and publishable key into `.env.local`:

   ```env
   NEXT_PUBLIC_DEMO_MODE=false
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
   NEXT_PUBLIC_SITE_URL=https://your-preview-domain.example
   ```

4. Create the administrator user in Supabase Auth.
5. Copy that user's Auth UUID and grant access in the SQL Editor:

   ```sql
   insert into public.brand_admins (user_id)
   values ('YOUR_AUTH_USER_UUID');
   ```

6. Visit `/admin/login` and sign in with that approved account.
7. Confirm the public forms can insert rows while anonymous users cannot read any private research data.

When `NEXT_PUBLIC_DEMO_MODE=false` but Supabase is not configured or the database insert fails, the forms show an error and do not claim the data was saved.

The registration form now accepts either an email address or phone number (or both). If you already created the original Supabase schema, apply the migration included in `supabase/schema.sql`: it makes email nullable and adds `contact_phone`. The form automatically stores the selected site language; visitors no longer need to choose a language in the registration form.

### Data model

- `research_registrations`: participant contact details, fragrance interests and required research consent.
- `fragrance_evaluations`: optional subjective 1–7 ratings, descriptors, written impressions and purchase interest.
- `newsletter_subscribers`: email addresses with explicit, separate update consent.
- `research_events`: privacy-minimised customer-journey events.
- `brand_admins`: explicit allow-list for dashboard access.

RLS is enabled on every table. Anonymous visitors can only insert research requests, evaluations, newsletter opt-ins and non-identifying journey events. They cannot select or update any records. Authenticated reads require a matching `brand_admins` row.

## 4. Main editable brand settings

- Brand name, stage label, contact placeholder, tagline and introduction: `src/lib/content.ts`.
- Fragrance names, families, creative briefs, character descriptors and comparison direction: `src/lib/content.ts`.
- Core palette and typography tokens: `src/app/globals.css` (`:root` variables).
- Main navigation and locale dictionary: `src/lib/content.ts`.
- Main editorial still-life asset: `public/images/lumea-stone-still-life.webp`. The original user-supplied editorial image is retained at `public/images/editorial-first-study.png`. The homepage portrait crop uses the existing model image and frames only the lower neck, shoulder and hands; no new model image has been generated.

CLOUDS IN HEAVEN is a working brand name in this prototype. Confirm trademark availability before public or commercial use.

## 5. Deploy to Vercel

1. Push the project to a Git repository.
2. Import it into Vercel as a Next.js project.
3. Set the environment variables from the Supabase section.
4. Keep `NEXT_PUBLIC_DEMO_MODE=true` for a private preview until storage, consent, privacy and security checks are complete.
5. Keep `NEXT_PUBLIC_DEMO_MODE=true` while the public site is only a design preview. In this mode, visitor forms save only to the visitor’s current browser and do not reach LUMEA.
6. Connect Supabase, run `supabase/schema.sql`, create an administrator and test the registration/evaluation flow before setting `NEXT_PUBLIC_DEMO_MODE=false`.
7. Replace `NEXT_PUBLIC_SITE_URL` with the actual canonical domain.
8. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` only when the public content and legal documents have been reviewed. This setting is independent of demo mode.
9. The sitemap excludes the draft Privacy and Terms pages; `robots.ts` blocks `/admin`, `/api`, `/privacy` and `/terms` from crawling. Review those settings if/when the legal pages are finalised.

## 6. Important pre-launch work

This project is a development preview foundation, not a legally cleared production service. Before public recruitment or commercial release:

- Replace the example contact address and complete the legal operating-entity details.
- Obtain jurisdiction-specific legal review of Privacy and Terms pages, consent wording, retention and deletion procedures.
- Add bot protection, rate limiting and abuse monitoring to public insert endpoints.
- Configure a real email provider, unsubscribe flow and sender-domain authentication before sending updates. The current preview only records opt-in; it does not send mail.
- Test data access with separate anonymous and administrator accounts, including the Supabase RLS policies.
- Complete accessibility, cross-browser, mobile and performance checks on the actual deployment.
- Confirm product safety, cosmetic notifications, labelling and other regulatory requirements independently; the website makes no such claims.
- Confirm image rights and replace the generated still-life image if a photographic campaign is commissioned.
- Confirm the LUMEA name and fragrance names are legally available.

## 7. Quality notes

- No checkout, cart, payment gateway, prices or order submission exists.
- No customer testimonials, sales numbers, certifications, performance claims or fabricated research data are displayed.
- All three fragrances are labelled as prototypes under evaluation.
- The comparison scales are subjective creative descriptors, not laboratory measurements.
- Sample distribution is an expression of interest only; no sample shipment is promised.
- The demo dashboard starts empty and reads only real local demo submissions.
- Admin access is not protected by a hidden URL: the Supabase mode checks the authenticated user against the `brand_admins` allow-list and relies on RLS for data access.

## 8. Validation status

Source files were syntax-transpiled locally. Dependency installation and `next build` were not completed successfully in this execution environment, so a production build is not claimed. Run `npm install` and `npm run build` in your development environment before deployment. The standalone `preview.html` is provided for immediate design and interaction review without dependency installation.


## 9. Deployment fix

- The CSV export normalization in `src/components/admin-dashboard.tsx` explicitly types normalized rows as `Record<string, unknown>`. This avoids TypeScript TS7053 when CSV header strings index normalized row objects.


## 10. Website soundtrack

The supplied full-length audio file is included at `public/audio/beo-dat-may-troi.mp3` (about 3 minutes 32 seconds). The persistent player is enabled directly in the site; no Vercel environment variable is required. It appears as a small `LISTEN` control and begins only after a visitor presses it. It plays once, does not autoplay or loop, and uses a quiet 12% starting volume with a gentle fade-in. The player remains mounted across page navigation.

The uploaded recording is the cinematic/film-version arrangement. Listening checks found no vocals in the sampled sections, but the arrangement has a piano-led sound with atmospheric accompaniment; it is not a strictly solo-piano recording. The audio is included unchanged. Before public or commercial use, confirm that you hold the necessary rights to this specific recording and arrangement, including online streaming and commercial use.

## 11. Brand and development status

The public-facing name is **CLOUDS IN HEAVEN**. The current development year shown on the site is **2027**; 2030 remains only a planned commercial-launch milestone, not a promise. Internal browser-storage keys still use the older `lumea-` prefix so locally saved prototype submissions are not silently lost when switching the visible brand name.


## Soundtrack
The supplied full-length recording is included at `public/audio/beo-dat-may-troi.mp3`. The site attempts audible autoplay on page load at 10% volume with a gentle fade-in, plays once, and has no visible playback toggle. If a browser blocks audible autoplay, playback starts on the visitor’s first tap, click or keyboard interaction. This restriction cannot be overridden by website code. Confirm usage rights for the supplied recording before commercial/public launch.

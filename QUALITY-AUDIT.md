# CLOUDS IN HEAVEN Website — Quality Audit

## Completed in this delivery

- [x] Brand direction uses ivory, natural stone, jade, forest green and restrained warm-gold accents.
- [x] Editorial serif / sans-serif pairing with responsive spacing and typography.
- [x] Shared responsive header, mobile navigation and footer.
- [x] Home page, collection page and individual presentation pages for all three fragrance prototypes.
- [x] Interactive fragrance comparison with explicit subjective-scale disclaimer.
- [x] Simplified research registration: optional name, email and/or phone, fragrance interest, and required research consent.
- [x] Structured evaluation form with optional subjective questions, 1–7 ratings, first impression and fragrance development; redundant section 04 removed.
- [x] About, FAQ, Privacy draft and Terms draft.
- [x] Demo mode with local browser storage and accurate save-state messaging.
- [x] Supabase schema, server routes, RLS policies and administrator allow-list pattern.
- [x] Admin dashboard with filters, exports, event counts, compact registration contact display and feedback review based on first impression / development notes.
- [x] Customer-journey event instrumentation for page views, card clicks, comparison, form start/submit and newsletter opt-in.
- [x] Sitemap, robots policy, metadata and Open Graph configuration.
- [x] Refined motion system with scroll reveals, slow hero drift, subtle winter particles and reduced-motion fallback.
- [x] Photorealistic AI-generated editorial model visual, optimized WebP hero and social preview assets.
- [x] No checkout or misleading commercial functionality.

## Not yet verified / must be completed before deployment

- [ ] Install packages and run `npm run build` in a network-enabled environment. A dependency installation attempt in this environment timed out; a full production build is therefore not claimed.
- [ ] Run automated type checking and linting after install; resolve any environment-specific warnings.
- [ ] Test all routes, forms, mobile navigation and CSV export in actual Chromium, Safari and mobile browsers. TypeScript source parsing and the standalone preview JavaScript syntax were checked, but a full browser acceptance test was not completed.
- [ ] Configure a real Supabase project and test anonymous insert / forbidden select / admin read policies.
- [ ] Add rate limiting and anti-bot controls for public POST routes.
- [ ] Add a production email sender and unsubscribe workflow before using newsletter opt-in.
- [ ] Replace placeholder contact address and complete legal review of Privacy / Terms.
- [ ] Perform accessibility checks with keyboard, screen reader and contrast tools.
- [ ] Review and confirm final photography, trademark rights, and any legal product claims before public launch.

## Known scope boundaries

- The standalone `preview.html` is a local-only interaction preview and stores demo responses in that browser's `localStorage`.
- The Next.js project defaults to local demo mode. Supabase persistence is activated only after environment variables, schema and RLS policies are configured.
- No email is sent from the preview.
- No sample shipment is promised.
- No production deployment has been performed.


## Soundtrack implementation
- Added the supplied complete MP3 at `public/audio/beo-dat-may-troi.mp3` (211.9 seconds).
- Playback is attempted automatically on initial page load; target volume is 10% with a 2.4-second fade-in.
- The track plays once; no visible play/pause or mute control is shown.
- Audible autoplay may be blocked by browser policy; if blocked, playback starts on the visitor’s first tap, click or keyboard interaction. This is a browser restriction, not an application bug.

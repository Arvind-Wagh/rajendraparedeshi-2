# Responsive and horizontal-overflow audit

Run with `npm run test:responsive`. The reusable real-Chrome audit is at `tests/overflow.spec.js`; it uses the installed system Chrome through Playwright Core and saves viewport screenshots plus JSON reports in `/responsive-screenshots/`.

## Matrix

Every route was tested at 320, 360, 375, 390, 414, 480, 600, 768×1024, 820×1180, 1024×768, 1280, 1440, 1920, 667×375, 844×390 and tablet 1024×768:

- `index.html`
- `services.html`, `blogs.html`, `gallery.html`, `faq.html`, `insurance.html`, `myths-facts.html`, `academic.html`, `testimonials.html`, `contact.html`
- `privacy-policy.html`, `terms-and-conditions.html`
g 
## Rounds and fixes

1. **Round 1:** established the real-browser matrix and found overflow from off-screen reveal transforms, desktop header overflow at 768px/820px, and test timing around the mobile drawer.
2. **Round 2:** added grid minimums, responsive media limits, touch gestures, body locking for the drawer, safe-area offsets, responsive forms, section-level clipping for reveal animation, and a 900px navigation drawer breakpoint.
3. **Round 3 / final:** reran every inner route as `round-9` (16 checks per page, zero failures) and the homepage as `round-11` (16 checks, zero failures).

## Final results

- Homepage: `responsive-screenshots/round-11-report-index.json` — **16 checks, 0 failures**.
- Inner pages: `responsive-screenshots/round-9-report-*.json` — **16 checks per page, 0 failures**.
- Screenshots: viewport captures are saved by route and matrix size in `/responsive-screenshots/round-9/` and `/responsive-screenshots/round-11/`.

The audit fails for `document.documentElement.scrollWidth > window.innerWidth`, loaded-image failures, drawer failures, and any unclipped element whose bounds extend past the viewport. Deliberately off-screen drawer/reveal elements are only excluded when their own section/container clips them, so the document itself still cannot scroll horizontally.

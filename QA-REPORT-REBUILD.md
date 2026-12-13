# Rebuild QA report — 17 November 2026

## Executed checks

- JavaScript parsing: `node --check assets/js/content.js`, `assets/js/app.js`, and `assets/js/inner.js` — passed.
- Live-browser homepage: loaded successfully; title, schema, 2 forms, 34 internal HTML links, placeholder rendering and image loading verified.
- Desktop overflow: `documentElement.scrollWidth > clientWidth` — `false` at the browser desktop viewport.
- Image loading: both use of `assets/images/rajendrasingh_pardeshi.jpg` completed at 1024×1024.
- Browser console: no captured errors on homepage or Services page.
- Services route: loaded; six rendered service cards, placeholders present, no desktop overflow.
- Privacy Policy route: loaded; local-form limitation, optional-consent wording and legal-review warning rendered.
- Controls checked in source/live DOM: sticky header, hero slide dots/autoplay, dropdown menu controls, testimonial arrows/autoplay, video dialog, back-to-top, local mailto form validation, and reduced-motion CSS.

## Responsive assessment

The real-Chrome responsive matrix is now covered by `RESPONSIVE-AUDIT.md` and `tests/overflow.spec.js`. The final homepage matrix has 16/16 clean checks; each inner page also has 16/16 clean checks. Screenshots and machine-readable reports are kept in the ignored `/responsive-screenshots/` review folder.

## Known release blockers

- All placeholders in `PLACEHOLDERS.md` need completion and approval.
- `noindex, nofollow` is intentional until all medical/legal/contact details are approved.
- `sitemap.xml` now lists each route using the prior project domain. Confirm that this is the final production domain; `robots.txt` intentionally blocks crawling until approval.
- The form prepares a mailto draft only. It does not submit/store data or report a false success.

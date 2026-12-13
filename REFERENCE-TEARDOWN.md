# Reference teardown — abhishekkatakwar.com

Captured 17 November 2026 using a live browser. This records observable layout and interaction behavior only. Reference photographs, branding, written copy, and downloaded assets are kept in ignored reference-only folders and are not used by this website.

## A. Global

- Fonts: `Syne, sans-serif` for display headings (observed H1 45px/54px/700 at 1280px; H2 36px/39.6px/700; H3 40px/48px/700; H5 24px/28.8px/700). Body is `Rubik, sans-serif`, 16px/26px/400. Production loads these from Google Fonts.
- Observed palette: primary text `#111032`; body `#6b6b6b`; utility/header accent approximately `#3d3aa0`; pale section `#f1f1ff`; hero pale blue/lilac gradients; white cards.
- Layout: approximately 1180–1265px desktop content width. Two-column hero/about, three-column services/blog/videos, one-column small screens. Card radii approximately 8–10px; major vertical rhythm 70–120px.
- Source libraries observed: Bootstrap, jQuery 3.2.1, Swiper, WOW, MetisMenu, Jarallax, Smooth Scroll, Magnific Popup, Isotope, Font Awesome 6.7.2 and SweetAlert2. The rebuild uses dependency-free CSS/vanilla JS equivalents.
- Motion: reference H1 exposes `transition: 1s cubic-bezier(0.5,0.5,0,1)`. Rebuild uses 0.7s `cubic-bezier(.5,.5,0,1)` scroll reveal, 0.35s card lift, 0.3s sticky header, 0.36s mobile drawer.
- Global behavior: indigo 48px-scale utility strip; white sticky/shrinking header; smooth internal scroll; back-to-top. Rebuilt with accessibility and reduced-motion support.

## B.1 Top utility bar

Location/address left; Follow Us/social actions and online-contact control right. Rebuilt with the same hierarchy and placeholders.

## B.2 Header

Logo, horizontal nav, two dropdowns, emergency pill, sticky behavior, and off-canvas mobile menu. Reference dropdowns use opacity/translate reveal. Rebuild supports focusable dropdowns and a slide-in drawer.

## B.3 Hero slider

Reference uses Swiper fade (`swiper-container-fade`), repeated slides, plus-sign background shapes, badge, left copy/CTA and right doctor image. Rebuild has two central-content slides, 6500ms autoplay, dots, left slide-in and right rise animation, pausing on hover.

## B.4 Intro blurb

A wide specialty blurb and See More link immediately after hero. Rebuilt in that sequence with doctor-approved placeholder content.

## B.5 About

Image, heading, strong quote, Watch Video, paragraphs, four checks, services button; source uses `wow fadeInUp`. Rebuilt uses a 12% IntersectionObserver trigger, 0.7s reveal, and video placeholder dialog.

## B.6 Counter strip

Four icon/stat cards with `counter` classes and plus suffixes. Rebuild preserves four cards but uses required `000` and placeholder labels; no fabricated count-up values.

## B.7 Second specialty blurb

Reference repeats a specialty introduction before services. Rebuild retains it with a visible approval placeholder.

## B.8 Services

Six image cards, desktop 3-column grid, title/description/Learn More, hover lift/zoom feel. Rebuild mirrors grid and lift/shadow; compact image-plus-content rows on mobile.

## B.9 Featured technology

Large left visual plus right title/copy/button. Rebuilt preserves split/reveal layout and uses a neutral gray placeholder at the slot ratio.

## B.10 Publication promotion

Book cover, title/copy, two author identities and two retailer controls on a lilac surface. Rebuilt preserves all slots but uses no reference cover or copy.

## B.11 Testimonials carousel

Reference carousel. Rebuild has a single-card 7000ms autoplay, 0.45s fade and arrow controls. All three cards are consent-required placeholders.

## B.12 Video Gallery

Three video slots and See More. Rebuild uses three 16:9 gray video placeholders and does not imply playable videos.

## B.13 CTA band

High-contrast consultation band. Rebuild mirrors visual treatment but labels it Send an Enquiry, avoiding booking promises.

## B.14 Candidate section

Candidate copy/image/form. Rebuild keeps the layout but uses placeholders and mailto only; it neither stores data nor makes eligibility decisions.

## B.15 Articles

Three cover/author/date/title/excerpt cards with scroll reveal. Rebuild uses three explicit placeholder cards.

## B.16 Specialty tags

Wrapped keyword tags, retained with central placeholder content.

## B.17 Footer

Identity, bio, social actions, service links, contact details, map, copyright, privacy link. Rebuilt matches four-column desktop / one-column mobile rhythm.

## B.18 Floating elements

Reference has WhatsApp/quick-contact and top controls. Rebuild offers enquiry and top controls. Cookie/analytics popups are not recreated because the rebuilt static site has no tracking service.

## C. Reference assets

Ignored `/reference-assets/` contains hero/about/counter/check/book/avatar/candidate/blog/logo assets for ratio study. `arrow--up-right.svg` was unavailable at the exposed path. Services wildcard assets were not bulk-downloaded because no static source listing is exposed. None are used or shipped.

## Screenshot note

The interactive browser captured desktop reference/rebuild views during QA. Local Chromium headless screenshot output was unavailable in this environment, so `/reference-screenshots/` and `/comparison-screenshots/` are ignored and intentionally contain no asserted files. This is recorded rather than fabricating screenshots.

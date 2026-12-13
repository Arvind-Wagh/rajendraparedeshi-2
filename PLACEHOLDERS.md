# Information still required

All items below live in [`assets/js/content.js`](assets/js/content.js). Do not publish until the medical, legal, and contact fields have been checked and approved.

| Page location | Content-file key | Needed information |
|---|---|---|
| Header, metadata, schema | `site.logo`, `site.title`, `site.description`, `site.city`, `site.keywords` | Logo, SEO title/description, confirmed city and keywords |
| Doctor/hero/about/footer | `doctor.credentials`, `doctor.specialty`, `doctor.hospital`, `doctor.experience`, `doctor.tagline`, `doctor.bio`, `doctor.quote` | Doctor-approved identity, qualifications, specialty, hospital, biography and quote |
| Hero slider | `heroSlides[0..1]` | Two badges, headings, supporting lines, CTA targets, approved cut-out photos |
| Intro/specialty blurbs | `intro` and homepage copy placeholders | Doctor-approved introductions |
| Counter strip | `stats[0..3]` | Four verified counts and labels; use numbers only after confirmation |
| Services | `services[0..5]` | Six service names, descriptions, approved images, destinations and any sub-services |
| Featured block | `technology.heading`, `technology.text`, `technology.image` | Approved technology/procedure content and image |
| Publication | `book.title`, `book.text`, `book.coauthors`, `book.links` | Confirmed publication, co-authors, cover and verified retailer URLs |
| Testimonials | `testimonials[0..2]` | Only verified testimonials with written consent, approved names/locations/avatars |
| Video gallery | `videos[0..2]` | Three approved YouTube URLs or remove the section |
| Candidate section | `candidate.heading`, `candidate.paragraphs`, `candidate.image` | Doctor-reviewed eligibility content and photo; confirm whether this form should exist |
| Articles | `posts[0..2]` | Real article title, date, author, excerpt, cover and destination, or remove cards |
| Tags | `tags[0..5]` | Accurate specialty/city keywords |
| Contact, header/footer, forms | `contact.address`, `contact.phone`, `contact.emergency`, `contact.email`, `contact.whatsapp`, `contact.map`, `contact.social` | Confirmed contact/messaging/map/social destinations |
| Privacy and terms | legal page placeholders | Lawyer-reviewed owner, jurisdiction, contact, applicable retention and third-party service wording |
| SEO/OG | `site.*` plus `<head>` placeholders | Canonical production domain, doctor-approved social image and final indexability decision |

The currently supplied portrait (`doctor.image`) is used because it was already in the project. Confirm permission and accurate alt text before public release.

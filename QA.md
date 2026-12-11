# Verification

## Production deployment — 11 December 2026

- Live at **https://accalabs.vercel.app** from `main`, using Vercel Hobby and the
  Resend Free tier. No custom domain or paid plan is configured.
- Canonical and Open Graph URLs resolve to the production host. Indexing is enabled
  for production through `robots.txt` and `/sitemap.xml`; `/danke` and Vercel
  preview deployments remain `noindex`.
- SEO hardening: the global `X-Robots-Tag` was removed, project detail pages now
  server-render their canonical/title/description, unknown project IDs return 404,
  and the sitemap lists eight public pages plus all ten live project URLs.
- Contact delivery was verified end to end: after normalizing a malformed
  `CONTACT_FROM`, `POST /api/contact` returned **200** and Resend accepted the test
  message. The earlier 503 (unconfigured) and 422 (invalid sender format) responses
  were observed and are handled without reporting false success.
- Production returns the English site with no leftover German source note. Build,
  TypeScript check, 19 unit/integrity tests and six HTTP smoke tests pass.
- A Vercel WAF rate-limit rule is live for `POST /api/contact`: five requests per
  IP per ten minutes (fixed window). The Vercel MCP connection could not write
  firewall configuration (403), so the rule was staged and published through the
  authenticated Vercel CLI. Platform DDoS and bot mitigation remain enabled.
- Still gated before promotion: reference-asset rights review, final copy/price
  approval, physical-device review, Search Console submission, and an optional
  custom-domain decision. Indexing was enabled at the owner's request; that does
  not clear the rights or copy gates.

## Tinta Lontara pass — 11 December 2026

- Owner-selected identity applied to generated CSS, interactive app colors, hero
  liquid uniforms, footer fluid/code-hand uniforms, identity SVG, favicon and
  raster social preview. Original captured vendor files remain unchanged.
- Added the owner's explanation of acca to About; no unverified traditional script
  or ceremonial color claims. Existing fonts, project content and motion retained.
- Browser checks sampled five routes at 1440, 768 and 390 pixels (15 combinations):
  correct theme tokens, no horizontal overflow, no page exceptions and no failed
  HTTP responses in that run. Desktop hero/footer, About origin, mobile and tablet
  hero screenshots were visually reviewed. Mobile menu checked with gold active
  text against charcoal.
- Primary text/control palette pairs meet the tested 4.5:1 contrast threshold.
  Gold-on-paper reading text is intentionally avoided. Dark About hero uses paper
  text rather than low-contrast dark green. This is not a full accessibility audit.
- The full intro was observed with motion enabled. Hero canvas, underline and one
  Tri cursor use the new palette; footer hands render in gold. No claim is made
  of per-frame parity, physical-device coverage or a complete GPU matrix.
- Social PNG regenerated from the recolored SVG, not just the HTML metadata.
- An existing literal-asterisk issue in the About manifesto emphasis was corrected
  while reviewing that section.

Theme checks add five tests to the existing twelve unit/integrity tests. Four HTTP
smoke tests cover routes/contact behavior separately. No deployment or email
delivery configuration was changed by this palette pass.

## Personalization pass — 10 December 2026

- All ten templates now use English and the accalabs / Tri Putra Aditya identity.
  Profile, services, IDR prices and project descriptions are editable in
  `content/profile.mjs`; original reference inputs retain their checksums.
- Ten public project destinations were verified: eight supplied directly by the
  owner, plus RUTHLESS Memory and RUTHLESS Dashboard from public GitHub READMEs.
  Local screenshots were captured without signing in, submitting reports, or
  accessing protected population/reporting records. Authorship uses the owner's
  statements, not an independent authorship investigation.
- One cursor identity (`Aditya`) replaces the two-person reference cast. Original
  portraits and particle faces are replaced by an authored TPA identity graphic
  and a typographic About hero. No portrait photo was supplied.
- Local production build and TypeScript check passed. Twelve unit/integrity/
  personalization tests and four HTTP smoke tests passed.
- Browser route sampling covered the homepage, work, about, pricing, contact,
  two project details, thank-you and information pages without page exceptions or
  failed HTTP asset responses in that run. Pending lazy images are not counted as
  proof of fully decoded images.
- All ten personalized project-detail URLs were subsequently checked: correct
  titles, decoded primary screenshots, live links and local canonical URLs; no
  page exceptions or failed HTTP responses in that run.
- At 390 pixels, the main pages and sampled project details had no page-level
  horizontal overflow. Prices were adjusted to stay inside mobile plan cards.
  The long Whistleblowing System heading was also resized to fit inside the
  viewport, rather than relying on page-level overflow clipping.
- With motion enabled, the local homepage completed its WebGL intro with one
  cursor; the pinned text changed from 16px/400 to about 95px/790, and the work
  hover preview displayed the local SuperBie screenshot.
- Desktop About and mobile homepage screenshots were visually reviewed. The
  reference-specific design is intentionally retained; no random redesign was
  applied. The latest build is not a 100% pixel-equality claim.
- Production dependency audit reported zero vulnerabilities. The development
  selector parser is overridden to its patched version.
- Personalized contact validation and the unconfigured-delivery path were tested
  in the browser: English messages, preserved input, enabled retry, and no email
  sent or success redirect. Real delivery was subsequently verified in production.

Still required before promotion: rights review, final copy/price approval, physical
device testing, and an optional custom domain. Contact-form rate limiting is live.
The production deployment is live and indexing is enabled for production at the
owner's request; the rights and copy gates remain open.

## Original baseline audit (before personalization)

## Passed

- Production compilation and TypeScript checks (`npm run build`).
- Seven unit/integrity tests (`npm test`), including SHA-256 verification of all
  107 captured files and presence of the signature animation modules.
- Four HTTP smoke tests (`npm run test:smoke`): all ten templates, unknown route
  404, contact validation/body limits/origin rejection/honeypot, public canonical.
- Browser navigation through all ten templates and two different project IDs:
  no page JavaScript exceptions, failed asset responses, or external runtime
  asset requests in that test (reduced-motion mode).
- Homepage dimensions compared to the live reference at 1440, 768 and 390 pixels
  with a 900-pixel viewport height and reduced motion. Once loaders/fonts settled,
  hero font size, text wrapping, section heights and total page height matched
  at all three sizes. No horizontal overflow was measured.
- Desktop screenshots visually inspected for the animated hero and manifest;
  mobile reference menu was inspected during the source audit.
- Local form tested with missing fields and a valid test input without configured
  email credentials: input errors appear, values remain, submit re-enables, no
  message is sent, and no redirect/mailto to the reference studio occurs.

## Boundaries

- Captured HTML/CSS/JS/assets are the actual public shipped frontend, not rewritten
  React components or recovered original authoring source.
- Screenshot PNGs were not byte-identical to the live reference. Matched geometry
  and shared assets do not establish 100% pixel equality across time/GPU/browser.
- The three-width geometry comparison intentionally used reduced motion to make
  layout comparisons stable; it is not a frame-by-frame animation timing proof.
- Full per-frame visual comparisons of every route, WebGL fallback on unsupported
  GPUs, and a real email delivery were not completed.
- A Vercel production deployment is live and indexed at the owner's request. Legal
  copy, reference-asset rights and physical-device checks still require review;
  indexing does not establish that those gates are cleared.

The original audit also used REA's controlled browser capture (evidence
`ev_c5de58cac49c6a4d7f3289980e156153b9e9001a032ff85334cac183e44fb943`),
and Playwright runtime/style measurements for scroll and hover behavior.

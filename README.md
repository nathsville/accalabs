# accalabs — Tri Putra Aditya

English-language personal portfolio for a fullstack developer and Information
Systems student in Parepare, South Sulawesi, Indonesia. Next.js deployment shell
with the requested reference-led layout and GSAP / Lenis / Three.js animations.

## Run and check

```sh
npm install
npm run dev
```

Open http://localhost:3000. `predev` regenerates the personalized content first.

```sh
npm run build
npm start
npm test
npm run typecheck
npm run test:smoke
```

The smoke tests require a running server. Set `BASE_URL` if using a different
port. `npm run content:build` regenerates content without compiling Next.js.
After editing content during development, run that command and reload the page.

## Edit personal content

- **`content/profile.mjs`**: identity, education, availability, public contact and
  social links, ten live projects, service scopes, IDR prices and work principles.
- **`content/translations.mjs`**: English UI and interaction copy used by the
  inherited animation modules.
- **`content/theme.mjs`**: Tinta Lontara color tokens and palette adapters for CSS,
  the hero ink effect, and footer WebGL color uniforms.
- **`scripts/personalize.mjs`**: deterministic adaptation of HTML and app modules.
  Data/function replacements use TypeScript's AST. Original vendor inputs stay
  intact; adapted shader modules change display colors, not simulation behavior.
- **`public/brand/`**: authored TPA identity graphic, favicon, social preview and
  targeted identity/responsive CSS. No personal photograph was supplied; the
  reference studio's portraits are not used as Tri's identity.
- **`public/projects/`**: screenshots of publicly accessible project pages.
- **`content/project-sources.json`**: links and scope of the public verification.

Generated `content/pages/` and `public/site/` files are build outputs, not the best
place to make edits. Both `predev` and `prebuild` rebuild them from the content.

## Tinta Lontara identity

Chosen with the portfolio owner: ink green `#173d32`, warm paper `#f4f0e6`, muted
gold `#b38c3c`, and charcoal `#20251f`. This is a contemporary interpretation of
knowledge, writing and the owner's explanation of **acca**, not a claim of
official Bugis/adat colors. No unverified Lontara glyphs or traditional motifs
have been added.

- Green leads the wordmark, active navigation and primary buttons.
- Gold follows the drawn underline, process route and ink interactions. It is
  not used as small reading text on paper or as a white-text button background.
- On dark surfaces, reading text uses paper and the code-hand effect uses gold.
- Bricolage Grotesque / JetBrains Mono, the layout and existing motion are retained.
- The About page carries “Knowledge, put into practice” and the name story.
- The identity SVG, favicon and social preview use the same palette. Their editable
  sources are in `public/brand/`; regenerate `social.png` if changing `social.svg`.
- Project screenshots retain their real project colors; they are not retinted.

Theme tests cover key text/control contrast pairs and the generated shader/CSS
palette. This is not a complete WCAG or browser/GPU compatibility audit.

## Projects and factual boundaries

The owner supplied eight deployed sites; two further deployments were found in
the public `nathsville` GitHub READMEs. All ten public destinations were checked.
No GitHub sign-in, credentials, report submissions, or protected data were used.

Completion dates were not provided, so project entries show **Live**, not invented
years. Concept/reference reconstructions are labelled on their detail pages.
Government systems only show public landing/login previews; they do not imply an
official role, endorsement, employment, or access to resident/reporting records.
Public availability does not independently establish authorship; project inclusion
uses the portfolio owner's statements and public repository documentation.

## Contact and delivery

Public email: `triputraaditya04@gmail.com`. WhatsApp and social links are editable
in the profile file. Form delivery uses these server-side environment variables in
Vercel or a local `.env.local`:

- `RESEND_API_KEY`
- `CONTACT_FROM`: a bare address or `Name <address>`; the route extracts the address
- `CONTACT_TO`: the recipient email (provided in `.env.example`)
- `SITE_URL`: the production URL, without a trailing slash

On Resend Free without a verified domain, use `onboarding@resend.dev` as the sender
and set `CONTACT_TO` to the Resend account owner's email. Sending to any other
recipient requires a verified domain. Environment values pasted with quotes, a
display name or stray whitespace are normalized to a bare address before sending.

Never place passwords or API keys in public content or browser JavaScript. Without
delivery configuration, the form shows an English error, retains input, and sends
nothing. It does not open an email draft to the reference studio. The API validates
fields, bounds payloads, checks browser origin and includes a honeypot. A live
Vercel WAF rule limits `POST /api/contact` to five requests per IP per ten
minutes; Vercel also applies platform-level DDoS and bot mitigation.

## Deploy to Vercel

Production: **https://accalabs.vercel.app** on the free **Vercel Hobby** plan, with
**Resend Free** (3,000 emails/month, 100/day). A test submission was accepted by
Resend with HTTP 200. No custom domain or paid plan is configured.

Import this directory as a **Next.js** project. Use `npm run build` and the default
Next.js output settings. Configure the above environment variables and redeploy
after changes. No build-time reference fetch is required. The page templates are
included in Next.js file tracing for serverless deployment.

Hobby is intended for personal, non-commercial use; Vercel directs freelancers and
businesses to Pro ($20/month). Upgrade before using the site for active commercial
work. A custom domain is optional and is the only expected paid item if kept on the
free tiers. Indexing is enabled for the production host; the thank-you page and
Vercel preview deployments remain `noindex`. Submit `/sitemap.xml` in Google Search
Console to request crawling. Reference rights and final copy/pricing approval remain
owner responsibilities before promotion.

## Reference provenance and publication

The original public frontend is preserved in `reference/pages/` and
`public/assets/`. `reference/manifest.json` records 107 source file digests;
integrity tests verify they remain unchanged. `scripts/sync-reference.mjs` is an
explicit refresh operation, not part of normal builds.

The personalized site serves **local** adapted modules from `public/site/`; there
is no iframe or runtime proxy to the reference. This is a deterministic adaptation
of compiled shipped artifacts, not recovered original React authoring source.
The requested reference-specific pill navigation, mono labels, oversized type,
pinning and interactive effects are deliberate. The later owner-approved Tinta
Lontara palette replaces the original blue/orange identity. These explicit design
choices take precedence over generic frontend-style lint preferences.

Original design/code rights and third-party licenses remain applicable. The site
information page credits the reference studio; this is the intentional remaining
reference attribution, not a personal/company claim. Verify reuse permission before
public/commercial publication. The privacy and project terms describe this build
and proposed scope; they are not professional legal advice or certification.

Indexing is enabled for production through `robots.txt` and `/sitemap.xml`; the
thank-you page and Vercel preview deployments remain `noindex`. Project detail URLs
are server-rendered with their own canonical, title and description, and unknown
project IDs return 404. Search Console submission and final publication review are
external/owner steps. The site is deployed, contact delivery is live, and the
contact endpoint has a WAF rate limit; the remaining items are deliberate launch
gates, not missing deployment work.

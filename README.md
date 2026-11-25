# CauseVille Tech

**Technology for Every Cause.**
A brand by Sophia Edu & IT Solutions.

A single-page, conversion-focused marketing site for CauseVille Tech, a technology
practice serving nonprofits, NGOs, charities, foundations and social-impact
organizations across the US, UK, Europe and beyond.

---

## Contents

1. [Quick start](#quick-start)
2. [Environment variables](#environment-variables)
3. [Connecting the contact form to email](#connecting-the-contact-form-to-email)
4. [Project structure](#project-structure)
5. [Design system](#design-system)
6. [Dependencies and why each is here](#dependencies-and-why-each-is-here)
7. [SEO and GEO](#seo-and-geo)
8. [Performance notes](#performance-notes)
9. [Accessibility](#accessibility)
10. [Deploying to Vercel](#deploying-to-vercel)
11. [Connecting a custom domain](#connecting-a-custom-domain)
12. [Transferring the repository later](#transferring-the-repository-later)
13. [Before you go live](#before-you-go-live)

---

## Quick start

Requires Node.js 20.9+ (built and tested on Node 26).

```powershell
cd D:\causeville-tech
npm install
Copy-Item .env.example .env.local   # then fill in the values you have
npm run dev
```

Open <http://localhost:3000>.

| Script          | What it does                                      |
| --------------- | ------------------------------------------------- |
| `npm run dev`   | Development server with hot reload                |
| `npm run build` | Production build (type-checks as part of the run) |
| `npm run start` | Serves the production build                       |
| `npm run lint`  | ESLint                                            |

To type-check on its own: `npx tsc --noEmit`.

> Do **not** use the Live Server extension for this project. It serves static
> files and cannot run the App Router, the API route or server components.

---

## Environment variables

All variables are documented in [`.env.example`](./.env.example). Copy it to
`.env.local` (git-ignored) for local work, and set the same names in Vercel for
production.

| Variable               | Required?                | Purpose                                                                 |
| ---------------------- | ------------------------ | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | For production           | Canonical origin. Drives `metadataBase`, canonical tags, Open Graph URLs, `sitemap.xml`, `robots.txt`, `llms.txt` and JSON-LD. |
| `RESEND_API_KEY`       | Yes, for the form        | Server-only Resend secret.                                              |
| `CONTACT_TO_EMAIL`     | Yes, for the form        | Inbox that receives enquiries.                                          |
| `CONTACT_FROM_EMAIL`   | Yes, for the form        | Sender address, on a domain verified in Resend.                         |

**No domain is hard-coded anywhere.** `src/config/site.ts` resolves the site URL in
this order:

1. `NEXT_PUBLIC_SITE_URL`
2. `VERCEL_PROJECT_PRODUCTION_URL` (Vercel sets this for you)
3. `http://localhost:3000` (development fallback)

So the site deploys correctly on Vercel before you have bought a domain, and
switches over cleanly the moment you set the variable.

> `NEXT_PUBLIC_SITE_URL` is read at **build** time. After changing it in Vercel,
> redeploy so `sitemap.xml` and `robots.txt` pick up the new value.

---

## Connecting the contact form to email

The form is fully implemented and genuinely submits. Until the three email
variables are set, `POST /api/contact` returns **HTTP 503** with an honest
message. It never pretends a message was delivered.

1. Create an account at <https://resend.com>.
2. **Domains → Add Domain**, then add the DNS records Resend gives you (SPF,
   DKIM). Wait for it to verify.
3. **API Keys → Create API Key** with *Sending access*. Copy it once.
4. Set the three variables locally in `.env.local` and in Vercel for
   Production, Preview and Development.
5. Redeploy, then send yourself a test enquiry.

Before your domain verifies you can test with `CONTACT_FROM_EMAIL=onboarding@resend.dev`,
which Resend allows for trial sends to your own address.

### What the endpoint does

`src/app/api/contact/route.ts`, in order:

1. Rejects bodies over 16 KB.
2. Rate-limits to **5 submissions per IP per hour** (in-process; see note below).
3. Parses JSON, returning 400 on malformed input.
4. Re-validates every field with the **same Zod schema the browser used**
   (`src/lib/validations.ts`), returning per-field errors the form displays
   inline.
5. Applies two spam heuristics: a hidden honeypot field, and a minimum
   time-on-page of 3 seconds. Both answer with the ordinary success response so
   an automated submitter learns nothing about why it was dropped.
6. Sends via Resend, with the sender's address as `Reply-To`. Input is
   sanitised and HTML-escaped, and CR/LF is stripped from header values to
   prevent header injection.
7. Returns 502 and logs server-side if delivery fails. The visitor sees a
   friendly retry message, never a stack trace.

> **Rate-limiting scope.** The limiter lives in a single server instance's
> memory, so on serverless each instance counts separately. That is a cheap
> first line of defence, not a distributed guarantee. If the form attracts real
> volume, swap the `Map` in `src/lib/rate-limit.ts` for Upstash Redis or Vercel
> KV behind the same `rateLimit()` signature, with no caller changes needed.

---

## Project structure

```text
causeville-tech/
├── public/
│   ├── logos/
│   │   ├── causeville-mark.svg            # leaf mark, tight viewBox
│   │   ├── causeville-mark-square.svg     # leaf mark, 512 square
│   │   └── causeville-logo-original.jpeg  # supplied artwork, archived
│   ├── favicon.ico, favicon-16x16.png, favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png, android-chrome-512x512.png
│   └── og-image.png                       # 1200x630 social card
│
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts     # enquiry endpoint
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── llms.txt/route.ts        # GEO discovery aid, generated from config
│   │   ├── layout.tsx               # fonts, metadata, chrome, JSON-LD
│   │   ├── page.tsx                 # the landing page
│   │   ├── not-found.tsx
│   │   ├── globals.css              # the whole design system
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── manifest.ts
│   │
│   ├── components/
│   │   ├── layout/   # SiteHeader, SiteFooter, BackToTop, LegalShell
│   │   ├── sections/ # Hero, About, Services, WhyCauseVille,
│   │   │             # WhoWeServe, CallToAction, Contact
│   │   ├── ui/       # Logo, Button, Reveal, SectionHeading,
│   │   │             # HeroVisual, CopyrightYear
│   │   ├── forms/    # ContactForm
│   │   └── seo/      # JsonLd
│   │
│   ├── config/site.ts    # ← single source of truth for all content
│   ├── lib/              # utils, validations, email, rate-limit
│   └── types/index.ts
│
├── .env.example
├── .vscode/settings.json
└── next.config.ts
```

### Where to edit content

Almost everything lives in **`src/config/site.ts`**: brand name, tagline, parent
company, SEO copy, keywords, markets, navigation, all twelve services and their
categories, the differentiators, the audience list, contact details and social
links. Change it there and it updates the page, the footer, the contact form's
service picker, the JSON-LD and `llms.txt` together.

---

## Design system

The palette was **sampled from the supplied logo**, not chosen freehand. The
leaf gradient runs cyan `#0DB2FD` → blue `#1D55FE` → indigo `#2B4BFE` → violet
`#8751FD` → orchid `#B46CFF`, with the companion leaf green `#2BB656` → `#2B7B41`.
Those exact stops drive the brand gradient used across buttons, headings and
accents. Tokens are defined once in the `@theme` block of
`src/app/globals.css`: colours, a fluid type scale, radii, shadows, easing and
keyframes.

### Colour contrast and the gradient

The logo's cyan (`#0DB2FD`) is beautiful but reaches only **2.4:1** against
white, so it cannot legally carry white text, and it cannot be used as gradient
text either. So the system defines two gradients:

- `bg-gradient-brand` is the literal logo gradient. **Decorative only**: hairlines,
  the eyebrow dot, the hero rule, background glows. Nothing that carries text or
  meaning.
- `bg-gradient-action` / `text-gradient-brand` is the same cyan-blue to violet arc
  shifted deeper (`#0F6FD8 → #1D55FE → #5B35E0 → #7E46EC`). Every stop clears
  **4.5:1 against white in both directions**, so it is safe for buttons with
  white labels and for gradient headings.

The logo mark itself keeps its exact original colours, so brand recognition is
unaffected. Every text/background pair in the system was measured; all pass AA.

### About the logo asset

The supplied logo is a JPEG on a white background, which cannot sit on tinted
sections and softens when scaled. Rather than redraw it, the mark's outlines
were **traced from the supplied brand PNG** and its gradients sampled from the
same file. The resulting SVG matches the original at **98 to 99% pixel agreement**,
is ~2.5 KB, has a transparent background and stays sharp at any size. The
original artwork is kept at `public/logos/causeville-logo-original.jpeg`.

The header and footer lockups pair that mark with live text ("CauseVille" in
ink, "Tech" in grey), matching the original composition while remaining
selectable, translatable and accessible.

---

## Dependencies and why each is here

| Package              | Why                                                                              |
| -------------------- | -------------------------------------------------------------------------------- |
| `next`, `react`      | Next.js 16 App Router with Cache Components, React 19.                           |
| `tailwindcss` v4     | Design tokens and utilities, configured entirely in CSS.                         |
| `lucide-react`       | Icon set. Tree-shaken, so only the icons used are bundled.                       |
| `react-hook-form`    | Uncontrolled form state: minimal re-renders, good accessible error handling.   |
| `zod`                | One validation schema shared by the browser and the server.                      |
| `@hookform/resolvers`| Bridges the two above.                                                           |
| `resend`             | Transactional email for enquiries.                                               |

**No animation library.** Framer Motion would have added roughly 35 KB gzipped
for effects this site achieves with CSS transitions plus a ~1 KB
`IntersectionObserver` helper (`src/components/ui/Reveal.tsx`). The reveal is
driven by a `data-reveal` attribute and CSS, so showing an element costs zero
React re-renders. Server-rendered markup is fully visible, so content remains
readable and crawlable if JavaScript never runs, and the hidden state is never
applied when the visitor prefers reduced motion.

---

## SEO and GEO

**Metadata.** Title template, description, keywords, canonical, `metadataBase`,
robots directives (including `max-image-preview:large`), Open Graph, Twitter
summary-large-image, the full favicon set, web manifest and theme colour.

**Structured data** (`src/components/seo/JsonLd.tsx`) is a single `@graph` with
`Organization` (including `parentOrganization`, `areaServed`, `knowsAbout` and a
`makesOffer` list covering all twelve services), `WebSite` and `WebPage`. It
asserts **no** ratings, reviews, awards, addresses or contact points, because
none have been confirmed. `ContactPoint` should be added once real details
exist.

**Crawl files.** `robots.txt` (allows everything except `/api/`), `sitemap.xml`
and `llms.txt`. `llms.txt` is generated from the same config as the page, so it
cannot drift, and it explicitly tells answer engines that no client names,
case studies or statistics are published for this brand.

**Semantics.** One `<h1>`, a clean H2/H3/H4 hierarchy with no skipped levels,
`<header>`/`<nav>`/`<main>`/`<footer>` landmarks, descriptive link text and
labelled form controls. Verified: see [Before you go live](#before-you-go-live).

---

## Performance notes

- Every route is **statically prerendered** except `/api/contact`, which is
  correctly request-time.
- **No images in the page.** The logo and hero visual are inline SVG and CSS, so
  there is no image LCP candidate, no layout shift and no decode cost.
- One variable font family (Plus Jakarta Sans) via `next/font`, self-hosted,
  `display: swap`, with a matched system fallback stack to limit reflow.
- The hero visual has a fixed aspect ratio, so it reserves its space on first
  paint and contributes no CLS.
- Animations are limited to `opacity` and `transform`, which are
  compositor-only properties, and every one is inside a `motion-safe` guard or the global
  `prefers-reduced-motion` reset.
- No third-party scripts, no analytics, no cookie banner, no web fonts from a
  third-party origin.

The copyright year is rendered by a `"use cache"` component with a daily
lifetime (`src/components/ui/CopyrightYear.tsx`). Next.js 16 refuses to bake
`new Date()` into a static page, and this keeps the page fully static while
letting the year roll over without a redeploy.

Lighthouse scores depend on the host, network and the Vercel plan, so treat
95+ as the engineering target these choices aim at rather than a promise. Run
Lighthouse against the deployed production URL, not `npm run dev`.

---

## Accessibility

Targets WCAG 2.2 AA. Implemented and verified:

- Skip-to-content link; `<header>`, `<nav>`, `<main>`, `<footer>` landmarks.
- Exactly one `<h1>`; no skipped heading levels.
- Mobile menu with `aria-expanded`/`aria-controls`, Escape to close, a focus
  trap while open, focus returned to the toggle on close, and a body scroll lock.
- Every form control has a visible `<label>`; errors use `aria-invalid`,
  `aria-describedby` and `role="alert"`; submission status is announced through
  an `aria-live` region.
- A single consistent `:focus-visible` ring across the site.
- Decorative SVG and icons are `aria-hidden`; the one repeated link label
  ("Discuss this") carries a visually hidden service name so it is unique to a
  screen reader.
- `prefers-reduced-motion` is honoured globally.

---

## Deploying to Vercel

### 1. Create the GitHub repository

The project already has a git repository initialised. Commit your work:

```powershell
cd D:\causeville-tech
git add .
git commit -m "Initial commit: CauseVille Tech website"
```

Create an empty repository on GitHub (no README, no .gitignore), then:

```powershell
git branch -M main
git remote add origin https://github.com/<your-username>/causeville-tech.git
git push -u origin main
```

Confirm `.env.local` is **not** in the push. `.gitignore` excludes `.env*` while
deliberately keeping `.env.example`.

### 2. Connect to Vercel

1. Sign in at <https://vercel.com> with GitHub.
2. **Add New → Project**, import `causeville-tech`.
3. Vercel detects Next.js; leave the build settings at their defaults.
4. Before the first deploy, open **Environment Variables** and add
   `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. Add
   `NEXT_PUBLIC_SITE_URL` too if your domain is ready.
5. **Deploy.**

Pushes to `main` deploy to production; pull requests get preview URLs.

---

## Connecting a custom domain

1. Buy the domain from any registrar.
2. In Vercel: **Project → Settings → Domains → Add**, enter it.
3. Apply the DNS records Vercel shows at your registrar, usually an `A` record
   for the apex and a `CNAME` for `www`.
4. Wait for DNS to propagate; Vercel issues the TLS certificate automatically.
5. Set `NEXT_PUBLIC_SITE_URL` to `https://your-domain.org` (no trailing slash)
   and **redeploy**, so canonical tags, Open Graph URLs, `sitemap.xml`,
   `robots.txt`, `llms.txt` and JSON-LD all use the real domain.
6. Submit `https://your-domain.org/sitemap.xml` in Google Search Console.

---

## Transferring the repository later

1. On GitHub: **repository → Settings → General → Danger Zone → Transfer
   ownership**. Enter the company organization. You need admin rights on the
   repo and permission to create repositories in that organization.
2. GitHub redirects the old URL, but update your local remote anyway:

   ```powershell
   git remote set-url origin https://github.com/<company-org>/causeville-tech.git
   git remote -v
   ```

3. In Vercel the Git connection may break, because the project is linked to a
   repository ID under the old owner. Re-link it:
   **Project → Settings → Git → Disconnect**, then **Connect Git Repository**
   and pick the repo under the company organization.
4. If the company uses a different Vercel team, transfer the Vercel project too
   (**Settings → General → Transfer Project**), then re-check the domain and
   environment variables, which do not always follow a transfer.
5. Redeploy and confirm the contact form still sends.

---

## Before you go live

### Known placeholders: nothing has been invented

No contact email, phone number, address or social media URL has been made up.
They are `null`/empty in `src/config/site.ts`, and the UI simply omits those
blocks rather than rendering a dead link. Fill them in and they appear
automatically:

```ts
export const contactDetails = {
  email: "hello@your-domain.org",
  phone: "+1 555 010 0000",
  address: "City, Country",
};

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/…" },
];
```

The Privacy Policy and Terms are working drafts that describe what this site
genuinely does. Items needing your input are marked inline with a highlighted
`[TO CONFIRM: …]` marker and listed in a banner at the top of each page. **Have
both reviewed by a qualified legal adviser** before launch.

Once real contact details exist, consider adding a `ContactPoint` to the
`Organization` schema in `src/components/seo/JsonLd.tsx`.

### Verification already performed

- `npm run build`: clean; 9 of 10 routes statically prerendered.
- `npx tsc --noEmit`: no type errors.
- `npx eslint .`: no errors or warnings.
- Browser console across home, privacy and 404 at desktop, tablet and mobile:
  no errors, no React warnings, no hydration mismatches.
- **No horizontal overflow at 320, 360, 390, 414, 480, 640, 768, 834, 1024,
  1280, 1440 and 1920 px.**
- Structure: one `<h1>`, no skipped heading levels, all landmarks present, zero
  unlabelled form fields, zero empty links or unnamed buttons, zero broken
  in-page anchors, external link carries `rel="noopener"`.
- **Colour contrast: every text/background pair measured; 0 below 4.5:1.** Three
  failures found during review were fixed: the gradient's cyan end under white
  button text (2.4:1), gradient heading text (2.4:1), and small print at
  `#7C8599` (3.7:1).
- Interactive targets meet the WCAG 2.2 24x24 minimum, apart from links that sit
  inline within a sentence, which the spec exempts.
- JSON-LD parses and contains exactly `Organization`, `WebSite`, `WebPage`.
- `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/manifest.webmanifest`,
  `/og-image.png` and the favicons all return 200; unknown paths return 404.
- Contact API exercised end-to-end: valid payload, invalid fields (per-field
  errors), honeypot (silently accepted), too-fast submission (silently
  accepted), rate limit (429 on the sixth attempt), `GET` (405), malformed JSON
  (400), and a live Resend call that failed gracefully with 502 on a bad key.
- `NEXT_PUBLIC_SITE_URL` confirmed to propagate to canonical, Open Graph,
  sitemap, robots, `llms.txt` and JSON-LD.

### Still worth doing after deployment

- Run Lighthouse and PageSpeed Insights against the live production URL.
- Validate the structured data at <https://validator.schema.org> and in Google's
  Rich Results Test, using the live URL.
- Send a real test enquiry once Resend is configured.
- Check the Open Graph card in LinkedIn's Post Inspector and Slack.

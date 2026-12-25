# Vighnova Studio — Website

Production-ready Next.js website for **Vighnova Studio (विघ्नोवा स्टूडियो)** — an Indian-rooted creative technology studio in Indore, India. 50% Indian architectural heritage × 50% Swiss editorial discipline.

Design sources of truth: the Figma file `EsRcU1bzpmForrhKEzDR4f/Vighaova` and [`docs/design_system.md`](./docs/design_system.md).

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Server Components by default) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + CSS custom properties (`src/styles/tokens.css`) |
| Fonts | `next/font` — Bricolage Grotesque (display), Inter (body), JetBrains Mono (labels), Noto Sans Devanagari (fallback for ०१–९ / विघ्नोवा) |
| Icons | Lucide-compatible inline SVGs + original Figma icon strokes |
| Motion | CSS transitions keyframes only (`transform` / `opacity`, 150–280ms, `prefers-reduced-motion` aware) |
| Validation | Zod |
| Content | Typed local content modules in `src/content/` |
| Email | Resend REST API (optional, env-driven), no SDK dependency |

---

## Quick start

```bash
npm install
cp .env.example .env.local   # fill what you have; everything is optional in dev
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint && npm run typecheck
```

---

## Site map

| Route | Page | Notes |
|---|---|---|
| `/` | Homepage | Hero, proof band, capabilities, journal, featured impact, client stories, CTA/footer |
| `/work` | Selected work | Filterable editorial grid (All / Brand Identity / UI/UX Product / Web & Motion / Packaging) |
| `/work/[slug]` | Case study | `curezy`, `gurujis-sunpreet`, `urban-chauffeur`, `unmutex` — dark hero, narrative, visual-system bento, next-project band |
| `/services` | Services & process | Capabilities, 4-step process (dark), engagement models |
| `/services/[slug]` | Service detail | `brand-identity`, `ui-ux-design`, `creative-technology` |
| `/studio` | About | Manifesto hero, principles, collective, client words, trusted-by strip |
| `/journal` | Journal index | Essay grid |
| `/journal/[slug]` | Essay | Sticky index, reading column, pull quotes, continue reading |
| `/contact` | Inquire | Split panel — dark info panel + validated inquiry form, next steps and FAQ |
| `/contact/received` | Confirmation | No-indexed thank-you state with scope/budget summary |
| `/faq` | Questions & answers | Answer hub: 6 topic groups, 30 Q&As and a design/technology glossary (FAQPage + DefinedTermSet schema) |
| `/privacy`, `/terms` | Legal | Plain-language templates, no-indexed until reviewed |
| `/api/contact` | POST route handler | Zod validation, honeypot, rate limiting, Resend delivery |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | SEO | Generated metadata routes |
| `/llms.txt`, `/rss.xml` | Machine-readable | LLM site map (optional) and journal RSS 2.0 feed |

---

## Architecture

```text
src/
├── app/
│   ├── layout.tsx            Root layout, fonts, global metadata, JSON-LD (Organization + WebSite)
│   ├── page.tsx              Homepage
│   ├── globals.css           Tailwind v4 theme + type scale + architectural utilities
│   ├── not-found.tsx         404 — hollow 404 over mehrab/baori illustration
│   ├── robots.ts / sitemap.ts
│   ├── opengraph-image.tsx + twitter-image.tsx
│   ├── faq/                   FAQ hub (FAQPage + DefinedTermSet schema)
│   ├── llms.txt/route.ts     Machine-readable site map for LLMs (optional)
│   ├── rss.xml/route.ts      Journal RSS 2.0 feed
│   ├── work/  services/  studio/  journal/  contact/  privacy/  terms/
│   └── api/contact/route.ts
├── components/
│   ├── layout/               Header (floating pill nav + mobile menu), Footer (CTA + footer band)
│   ├── home/                 Hero, ProofBand, CapabilitiesGrid, Testimonials, JournalSection, FeaturedImpact
│   ├── work/                 WorkCard, WorkGrid (client filter)
│   ├── services/             CapabilityRows, ProcessBand, EngagementModels
│   ├── journal/              JournalCard
│   ├── contact/              ContactForm (client), ContactPanel
│   ├── shared/               JsonLd, Analytics, MehrabClipDefs, FaqSection, DefinitionList
│   └── ui/                   Container, ButtonLink, SectionLabel, RangoliDivider, OrnamentStrip, KolamStar, JaaliPanel, SampleNote
├── content/                  projects.ts · services.ts · journal.ts · studio.ts · testimonials.ts · faqs.ts · definitions.ts · authors.ts
├── config/                   site.ts (NAP, verified sameAs, socials, keywords) · navigation.ts
├── lib/                      seo.ts · schema.ts · validation.ts · og.tsx · fonts.ts · utils.ts
├── styles/tokens.css         Design-system CSS variables
└── types/index.ts
```

Server Components are the default. Client Components are limited to interaction: `Header` (menu + active link), `Testimonials` (story switcher), `WorkGrid` (filters), `ContactForm`.

---

## Design system → implementation

Tokens live in [`src/styles/tokens.css`](./src/styles/tokens.css) and are mapped to Tailwind theme colors in `globals.css`:

| Token | Value | Utility |
|---|---|---|
| Matte Bone | `#EBE8E1` | `bg-bone`, `text-bone` |
| Warm Bone | `#E2DFD7` | `bg-bone-warm` |
| Matte Obsidian | `#121214` | `bg-obsidian` |
| Obsidian Surface | `#1E1F23` | `bg-obsidian-surface` |
| Nova Vermilion | `#E04F2E` | `bg-vermilion` |
| Cool Slate | `#7A7D85` | `text-slate` (large display text only) |
| Slate Ink | `#585B65` | `text-slate-ink` (small text — AA contrast on bone surfaces) |
| Muted Sage | `#4E7A66` | availability dot only |

Type scale utilities: `type-display-xl`, `type-display-lg`, `type-headline-lg`, `type-headline-md`, `type-title-lg`, `type-title-md`, `type-body-lg`, `type-body-md`, `type-label`. All are fluid (`clamp`) and derived from `docs/design_system.md`.

Architectural motifs (built from the original Figma vectors):
- `.mehrab-clip` — 5-cusp scalloped mehrab arch clip-path (from the Figma *"1px Inset Double Hairline Mehrab Borders"* vector, `components/shared/MehrabClipDefs.tsx`).
- `OrnamentStrip` — 14px Chanderi / Warli zig-zag transition border (`public/images/graphics/ornament-strip.svg`).
- `RangoliDivider` — hairline with vermilion diamond; `KolamStar` — 8-petal kolam mark.
- `JaaliPanel` — CSS carved latticework margin, 16% opacity, fades inward.
- `.cta-cutout` — 45° diagonal cut on the vermilion footer CTA block.

---

## Content guide (sample content)

The design direction ships with clearly-identified **sample content**. Everything is typed and centralised:

| File | What to update |
|---|---|
| `src/content/projects.ts` | Case studies, metrics, quotes, imagery (`isSample: true`) |
| `src/content/testimonials.ts` | Founder stories & outcome metrics |
| `src/content/journal.ts` | Journal essays & authors |
| `src/content/services.ts` | Services, capability tags, process steps, engagement models |
| `src/content/studio.ts` | Team, principles, clients, studio quotes |
| `src/content/faqs.ts` | Question-and-answer content across 6 topic groups (also drives FAQPage JSON-LD) |
| `src/content/definitions.ts` | Glossary of brand, UI/UX and technology terms (drives `<dl>/<dfn>` blocks + DefinedTermSet) |
| `src/content/authors.ts` | Author entities for journal essays (Person schema, bios) |
| `src/config/site.ts` | Name, URL, email, socials, verified NAP details, keyword themes |

Sections that display sample metrics / stories render a small `SampleNote` disclosure. Remove `isSample`/`SampleNote` once verified data is in place.

**Placeholders to replace before launch (do not invent facts):**
- Social profile URLs (defaults in `src/config/site.ts` are placeholders — override via `NEXT_PUBLIC_SOCIAL_*`; only env-supplied profiles are emitted as schema.org `sameAs`).
- Street address, phone and Google Business Profile URL via `NEXT_PUBLIC_BUSINESS_*`.
- Real client stories, metrics, team portraits (current team photos are sample imagery; `team/abhinav-jain.jpg` is a generated placeholder portrait until a real photo is supplied).
- Privacy / Terms legal copy.

---

## Contact form & email delivery

`POST /api/contact` → Zod validation (`src/lib/validation.ts`) → honeypot check → in-memory rate limit (5 requests / 10 min / IP) → delivery:

- **Production:** requires `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` + `CONTACT_TO_EMAIL`. If missing, returns a 503 with a friendly message asking to email `hello@vighnova.studio`.
- **Development:** logs the inquiry to the server console so the full flow (validate → submit → redirect to `/contact/received?scope=…&budget=…`) can be verified without credentials.

No secrets are exposed to the client; the form posts JSON to the route handler.

---

## SEO, GEO & AEO

Full audit, implementation record and measurement framework: [`GEO-AEO-REPORT.md`](./GEO-AEO-REPORT.md).

- **On-page:** unique title/description per page (`buildMetadata` in `src/lib/seo.ts`), canonical URLs, single `h1` per page, semantic section headings, descriptive alt text, internal linking from nav/footer/section CTAs/FAQ answers.
- **Metadata API:** Open Graph + X cards, per-route dynamic OG images (`opengraph-image.tsx` for `/`, `/work/[slug]`, `/services/[slug]`, `/journal/[slug]`), `metadataBase`, RSS alternate link.
- **Structured data (JSON-LD, entity-linked by `@id`):** `ProfessionalService` (address, geo, `areaServed`, `knowsAbout`, `makesOffer`, `contactPoint`, verified-only `sameAs`), `WebSite`, `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage` with `isPartOf` + `about`, `Blog` + `ItemList`, `Service`, `FAQPage` (services, service details, studio, contact, FAQ hub), `DefinedTermSet` (glossary), `BlogPosting` (with `Person` author, `dateModified`, `keywords`, `citation` sources), `Blog`, `CreativeWork` case studies, `BreadcrumbList`. No invented ratings, reviews or awards.
- **Answer-engine content:** visible Q&A blocks with direct answers on 6 pages, a `/faq` hub with 6 topic groups + glossary, definition blocks on every capability page, "Project at a glance" facts on case studies, next-steps on contact, sources & further reading on essays.
- **AI crawler access:** `robots.txt` explicitly allows search and answer-engine crawlers (Googlebot, Bingbot, Applebot, DuckDuckBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User) and handles training crawlers separately via `AI_TRAINING_CRAWLERS=allow|disallow` (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Meta-ExternalAgent). `/api/` and `/contact/received` are always disallowed.
- **Machine-readable extras:** `/llms.txt` (optional site map for LLMs) and `/rss.xml` (journal feed).
- **Technical:** `sitemap.xml` (static + dynamic routes, journal `lastmod` from `dateModified`), `robots.txt`, custom 404, confirmation & legal pages `noindex`, `NEXT_PUBLIC_NOINDEX=true` blocks all crawling on staging/preview, security headers in `next.config.ts`.
- **Local SEO:** Indore / Madhya Pradesh NAP in schema and contact panel, coordinate caption, Google Business Profile link slot (env-gated), India + Worldwide `areaServed`, Indore-specific Q&A content.
- **Off-page readiness:** consistent NAP, verified social `sameAs` slots, shareable OG previews, linkable case studies and journal essays with authorship and cited sources.

## Analytics

`src/components/shared/Analytics.tsx` loads GA4, GTM and Meta Pixel **only when the matching env var is set** (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID`). Add a consent banner before enabling tracking for EEA/UK traffic.

---

## Accessibility & performance

Verified on the production build (`next start`):

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 |
| `/faq` | 100 | 100 | 100 | 100 |
| `/work` | 98 | 100 | 100 | 100 |
| `/work/curezy` | 98 | 100 | 100 | 100 |
| `/services` | 100 | 100 | 100 | 100 |
| `/services/brand-identity` | 100 | 100 | 100 | 100 |
| `/studio` | 97 | 100 | 100 | 100 |
| `/journal` | 98 | 100 | 100 | 100 |
| `/contact` | 98 | 100 | 100 | 100 |

- axe-core: **0 violations** across all audited pages (WCAG 2.0/2.1/2.2 A + AA + best-practice rules).
- CLS 0 on every page; hero image is `priority` + `fetchPriority="high"`; fonts self-hosted via `next/font`.
- Keyboard: skip link, visible focus rings, mobile menu opens with Enter and closes with Escape, tab semantics on story switcher and project filters, labelled form fields with `aria-invalid` / error descriptions.
- `prefers-reduced-motion` disables reveals and the smooth scroll used when re-clicking the current page's menu item.
- Navigation (`ScrollManager`): every route change ends at the top of the page. A freshly opened page enters from its bottom edge and glides up to the start (600–1100ms ease-out, cancelled by wheel/touch/key input, skipped under `prefers-reduced-motion`). Only links that carry a section hash (e.g. `/services#process`, case-study section nav) jump to a section, honouring `scroll-padding-top` for the fixed header. Browser scroll restoration is disabled, so menu clicks and back/forward never resume mid-page.
- No horizontal overflow at 390px on any route.

---

## Assets

All imagery originates from the Figma design (exported via the Figma connector) and lives under `public/images/`:

- `home/` — lotus hero sculpture, craft showcase, capability stills, fort doorway, founder review frames
- `work/` — project imagery + Curezy case-study mockups (cropped from the 1440px Figma render)
- `journal/`, `blog/` — essay covers and article hero
- `studio/`, `team/` — studio space and team portraits
- `graphics/` — original SVG marks: logo emblem, ornament strip, mehrab frames, kolam star, radial ornament, 404 illustration, icons

---

## Verification commands

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint (core-web-vitals + typescript)
npm run build       # production build — 39 routes, all static except /api & /contact/received
```

Manual checks performed: route status codes, internal link crawl (20 pages, 0 broken), contact form validation + submission → confirmation, mobile menu interactions, JSON-LD entity/reference validation across 12 page types, sitemap/robots/llms.txt/rss.xml output, Lighthouse + axe audits, desktop (1440px), tablet (768px) and mobile (390px) visual comparison against the Figma frames.

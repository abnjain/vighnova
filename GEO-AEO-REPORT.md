# Vighnova Studio — GEO & AEO Audit and Implementation Report

**Scope:** Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) for [vighnova.studio](https://vighnova.studio) — discoverability, crawlability, entity clarity, answer-oriented content and measurement readiness for search engines (Google, Bing) and AI-powered answer surfaces (Google AI Overviews, ChatGPT Search, Perplexity, Claude, Microsoft Copilot, Gemini).

**Date:** 26 December 2026
**Baseline:** the production Next.js 16 build from the initial implementation (commit `c5915d6`).

> Nothing in this work promises rankings, AI citations or recommendations. It implements evidence-based discoverability: crawlable content, consistent entities, valid structured data, answer-oriented content and a measurement framework.

---

## 1. Phase 1 — Audit of the existing site

### 1.1 What was already implemented

| Area | Present at baseline |
|---|---|
| Routes | `/`, `/work`, `/work/[slug]` (4), `/services`, `/services/[slug]` (3), `/studio`, `/journal`, `/journal/[slug]` (3), `/contact`, `/contact/received`, `/privacy`, `/terms`, `/api/contact` |
| Rendering | All content pages statically generated (SSG) — full HTML without JS execution |
| Metadata | Per-page title, description, canonical, Open Graph, X card, dynamic OG images, robots directives |
| Structured data | `ProfessionalService`, `WebSite` (layout); `BreadcrumbList`, `Service`, `BlogPosting`, `CreativeWork` (pages) |
| Sitemap / robots | `/sitemap.xml`, `/robots.txt` (allow all, disallow `/api/`, `/contact/received`), staging `NEXT_PUBLIC_NOINDEX` switch |
| Semantics | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `blockquote`, `dl`; one `h1` per page |
| Images | Alt text on content imagery, `next/image`, AVIF/WebP, priority hero |
| Analytics | Env-gated GA4 / GTM / Meta Pixel loader; Search Console & Bing verification meta slots |
| Performance | Lighthouse 95–100, axe 0 violations, CLS 0 |

### 1.2 Missing implementation (gaps found)

**Technical / structured data**
- No `WebPage`-level schema linking each URL to the `WebSite` and `Organization` entities (`@id` graph was flat).
- No `CollectionPage` + `ItemList` for `/work` and `/journal`; no `Blog` entity; no `AboutPage` / `ContactPage` typing.
- `BlogPosting` had no `dateModified`, `keywords`, `isPartOf`, or `citation`; author was an inline Person with no stable `@id` or bio.
- No `FAQPage`, no `DefinedTermSet` (glossary).
- `sameAs` emitted placeholder social URLs — a trust risk (must be verified profiles only).
- `CreativeWork` case studies lacked `about` (industry), `keywords`, `abstract` and page linkage.

**AI / crawler accessibility**
- `robots.txt` had only the wildcard group — no explicit policy for `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `Claude-SearchBot`, `Google-Extended`, etc.
- No `/llms.txt`; no RSS feed.
- Testimonials rendered only the active story — two of three quotes were absent from the HTML.

**Answer-oriented content**
- No FAQ content anywhere; no `/faq` hub.
- No definition blocks explaining brand architecture, design systems, UX research, creative technology, Core Web Vitals, structured data.
- Service pages had no "at a glance" answers (who it is for, what it includes, how long it takes).
- Case studies had no structured project facts (industry, capabilities, deliverables, approach).
- Essays had no sources, no updated dates, no related-capability links, no author bios.
- Contact page had no "what happens next" explanation.

**Entity & trust**
- No centralized author entities; no `contactPoint`; no `alternateName`/`slogan` on the `WebSite`; social profiles unverified.
- No dedicated FAQ/answers page to cite; no RSS subscribe link.

### 1.3 Entity & trust gaps (business facts still required from the studio)

These cannot be invented and remain **placeholders** until the studio supplies verified data:

1. Official social profile URLs (`NEXT_PUBLIC_SOCIAL_*`) → enables `sameAs`.
2. Street address, phone, Google Business Profile URL (`NEXT_PUBLIC_BUSINESS_*`) → completes NAP + `hasMap`.
3. Verified client case studies, outcome figures and approved founder stories → removes "sample content" disclosures.
4. Confirmed team names, roles, bios and portraits → can then be published with `Person` schema.
5. Confirm whether model-training crawlers should be opted out (`AI_TRAINING_CRAWLERS=disallow`).

### 1.4 Prioritised improvements (all delivered in this pass)

| Priority | Improvement | Status |
|---|---|---|
| P1 | Explicit AI/search crawler policy in `robots.txt` + training-crawler switch | ✅ |
| P1 | FAQ architecture + FAQPage schema on services, 3 service pages, studio, contact, `/faq` | ✅ |
| P1 | Entity `@id` graph: WebPage ↔ WebSite ↔ ProfessionalService, Person, Blog, Service, CreativeWork | ✅ |
| P1 | Verified-only `sameAs`; `contactPoint`, `slogan`, `alternateName` | ✅ |
| P2 | `/faq` hub + glossary (`DefinedTermSet`) + definition blocks on service pages | ✅ |
| P2 | Case-study facts (industry, capabilities, deliverables, approach) visible + in schema | ✅ |
| P2 | Essay sources, `dateModified`, author bios, related capability, `citation` schema | ✅ |
| P2 | Contact "what happens next" + FAQ | ✅ |
| P2 | `/llms.txt` + `/rss.xml` + RSS autodiscovery link | ✅ |
| P3 | All testimonial panels rendered in HTML (hidden when inactive) | ✅ |
| P3 | CollectionPage/ItemList schema on `/work` and `/journal`; `AboutPage`, `ContactPage` | ✅ |
| P3 | Sitemap includes `/faq`; journal `lastmod` uses `dateModified` | ✅ |

---

## 2. Phase 2 — Brand entity & information architecture

**Single source of truth:** `src/config/site.ts` (name, Devanagari alternate name, URL, email, location, coordinates, founding year, availability, NAP env slots, socials with `verified` flag, `verifiedSameAs`).

**Entity graph (stable `@id`s):**

```text
https://vighnova.studio/#organization      ProfessionalService (also Organization/LocalBusiness)
https://vighnova.studio/#logo              ImageObject (logo)
https://vighnova.studio/#website           WebSite  ──publisher──▶ #organization
https://vighnova.studio/<path>#webpage     WebPage ──isPartOf──▶ #website ──about──▶ #organization
https://vighnova.studio/journal#blog       Blog ──publisher──▶ #organization
https://vighnova.studio/#person-<slug>     Person author ──worksFor──▶ #organization
https://vighnova.studio/services/<slug>#service   Service ──provider──▶ #organization
https://vighnova.studio/work/<slug>#case-study    CreativeWork ──creator/publisher──▶ #organization
https://vighnova.studio/faq#faq            FAQPage            /faq#glossary  DefinedTermSet
```

**Consistency controls**
- One `siteConfig` consumed by schema, footer, contact panel, metadata, `llms.txt`, RSS and OG images.
- Same brand name, Devanagari name, tagline, location and contact email appear identically in HTML and JSON-LD.
- `sameAs` only ever contains env-verified URLs (`verifiedSameAs`), never placeholder defaults.

**Page-to-entity map**

| Route | Page type | Primary entities |
|---|---|---|
| `/` | WebPage | ProfessionalService, WebSite |
| `/work` | CollectionPage + ItemList | CreativeWork × 4 |
| `/work/[slug]` | WebPage | CreativeWork, Service links, Breadcrumb |
| `/services` | WebPage + FAQPage | Service × 3 |
| `/services/[slug]` | WebPage + FAQPage | Service, DefinedTerm (on `/faq`), related CreativeWork |
| `/studio` | AboutPage + FAQPage | ProfessionalService |
| `/journal` | CollectionPage (partOf Blog) | Blog, BlogPosting × 3 |
| `/journal/[slug]` | WebPage | BlogPosting, Person, citation sources |
| `/faq` | WebPage + FAQPage + DefinedTermSet | all Q&As, glossary |
| `/contact` | ContactPage + FAQPage | ProfessionalService |

---

## 3. Phase 3 — Content quality & answer-oriented improvements

### 3.1 FAQ architecture (visible HTML + FAQPage JSON-LD)

| Location | Questions | Source |
|---|---|---|
| `/faq` hub | 30 across 6 groups | `faqGroups` |
| `/services` | 5 | `servicesPageFaqs` |
| `/services/brand-identity` | 5 | `brandIdentityFaqs` |
| `/services/ui-ux-design` | 5 | `uiUxFaqs` |
| `/services/creative-technology` | 5 | `creativeTechnologyFaqs` |
| `/studio` | 4 | `studioPageFaqs` |
| `/contact` | 4 | `contactPageFaqs` |

**Principles applied:** direct answer first; answers state only what the studio actually offers; budget answers reference the inquiry form's own indicative bands and state that quotes follow discovery; no guarantees, no invented credentials; every answer is plain text reused verbatim in JSON-LD; visible text always matches the schema (verified in validation script).

### 3.2 Definition blocks (`<dl>/<dfn>` + DefinedTermSet)

- `/services/brand-identity`: Brand strategy, Brand identity, Brand architecture.
- `/services/ui-ux-design`: UX research, User interface design, Design system, Conversion-focused design.
- `/services/creative-technology`: Creative technology, Core Web Vitals, Structured data.
- `/faq#glossary`: all 10 terms with definitions and `DefinedTermSet` schema.

### 3.3 Case-study depth (visible + CreativeWork)

Each case study now carries an **"Project at a glance"** panel: industry, linked capabilities, deliverables, approach (plus a sample-content disclosure). `CreativeWork` schema gained `abstract`, `about` (industry), `keywords`, `mainEntityOfPage`.

### 3.4 Editorial sourcing & freshness

- Each essay now displays author name, role and bio (from `src/content/authors.ts` → `Person` entity with `@id` + `worksFor`).
- `datePublished` and `dateModified` are separate fields; "Updated" is shown only when materially different.
- Each essay has **Sources & further reading** with real, verified external references (progressive disclosure — NN/g; WCAG 2.2; INP — web.dev; prefers-reduced-motion — MDN; Animation from Interactions — W3C WAI; Indian Culture portal — Ministry of Culture; Archaeological Survey of India) and a note distinguishing cited sources from the author's opinions. References are emitted as `citation` in `BlogPosting`.
- Each essay links to its related capability page (`relatedService`) both in the article body callout and in JSON-LD `isPartOf`/links.

---

## 4. Phase 4 — Structured data & semantic HTML

### 4.1 Schema inventory (verified by local validation script on 12 page types)

| Schema type | Where | Notes |
|---|---|---|
| `ProfessionalService` | all pages (layout) | `@id`, `alternateName` (Devanagari), `slogan`, `logo` entity, `address`, `geo`, `areaServed`, `knowsLanguage`, `contactPoint`, `knowsAbout` (11 topics), `makesOffer` → Service entities, `hasMap` (env), `sameAs` (verified only) |
| `WebSite` | all pages | `publisher` → organization, `inLanguage: en-IN` |
| `WebPage` / `AboutPage` / `ContactPage` / `CollectionPage` | one per page | `isPartOf` website, `about` organization, `primaryImageOfPage` |
| `ItemList` | `/work`, `/journal` | ordered lists of case studies / essays |
| `Blog` | `/journal`, essays | `@id` journal#blog |
| `Service` | `/services` (×3), service details | capabilities as `OfferCatalog`, `areaServed`, provider entity |
| `FAQPage` | 7 pages | every question/answer verified to exist in visible HTML |
| `DefinedTermSet` | `/faq` | 10 glossary terms linked to their capability page |
| `BlogPosting` | 3 essays | `datePublished`, `dateModified`, `keywords`, `wordCount`, `Person` author, `publisher`, `isPartOf` Blog, `mainEntityOfPage`, `citation` |
| `Person` | 3 authors | name, `jobTitle`, `description`, `image`, `worksFor` |
| `CreativeWork` | 4 case studies | `about`, `genre`, `keywords`, `dateCreated`, `creator`, `mainEntityOfPage` |
| `BreadcrumbList` | every sub-page | Home → section → entity |

### 4.2 Validation performed

- **Local automated check** (Node script against the production build): every JSON-LD block parses; every block has `@context: https://schema.org` and a `@type`; every `@id` reference resolves to a defined entity on the page or in the global graph; required fields present for `ProfessionalService` and `BlogPosting`; every FAQ question exists in the rendered HTML.
- **Result:** 12 page types checked, 0 errors, 0 unresolved entity references.
- **Pre-launch step (external tools, not runnable from this environment):** run the deployed URLs through Google's Rich Results Test and the Schema.org Validator. FAQ rich results are intentionally not relied upon — Google restricts FAQ rich results to authoritative government and health sites; the schema is still valid and useful for other consumers.

### 4.3 Semantic HTML & crawlability

- All essential content is server-rendered HTML (SSG) — verified by inspecting the production HTML.
- All three testimonial panels are in the DOM (inactive panels use the `hidden` attribute) so every quote and attribution is crawlable.
- Headings: one `h1` per page; FAQ questions are `h3` under an `h2` heading; case-study bento gained an `h2`; journal cards use `h2` on the index and `h3` when nested in a section.
- Lists, `dl`/`dt`/`dd`/`dfn`, `figure`/`figcaption`, `blockquote`/`cite`, labelled `nav` landmarks, breadcrumb navigation.

---

## 5. Phase 5 — AI crawler accessibility

`robots.txt` is generated by `src/app/robots.ts`. Policy is based on the official crawler documentation reviewed on 26 Dec 2026:

- OpenAI — https://developers.openai.com/api/docs/bots (`OAI-SearchBot` for ChatGPT search; `GPTBot` for model training; `ChatGPT-User` for user-initiated fetches)
- Perplexity — https://docs.perplexity.ai/docs/resources/perplexity-crawlers (`PerplexityBot` search; `Perplexity-User` user fetches)
- Anthropic — https://support.claude.com/en/articles/8896518 (`Claude-SearchBot` search; `ClaudeBot` training; `Claude-User` user fetches)

| Crawler | Purpose | Rule | Intent |
|---|---|---|---|
| `Googlebot`, `Bingbot`, `Applebot`, `DuckDuckBot` | Search indexing | Allow `/`, disallow `/api/`, `/contact/received` | Discoverability |
| `OAI-SearchBot` | ChatGPT Search results | Allow | Eligibility for ChatGPT search |
| `ChatGPT-User` | User-initiated fetches | Allow | User navigation |
| `PerplexityBot` / `Perplexity-User` | Perplexity search / user fetches | Allow | Eligibility for Perplexity answers |
| `Claude-SearchBot` / `Claude-User` | Claude search / user fetches | Allow | Eligibility for Claude answers |
| `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Meta-ExternalAgent` | Model training | Allow by default; **Disallow `/` when `AI_TRAINING_CRAWLERS=disallow`** | Business choice, independent of search eligibility |
| `*` | everything else | Allow `/`, disallow private paths | Safe default |

- Verified both states on the production build: default allows training crawlers; `AI_TRAINING_CRAWLERS=disallow` emits `Disallow: /` for training crawlers only while search/answer crawlers remain allowed.
- `NEXT_PUBLIC_NOINDEX=true` still blocks everything on staging/preview (`Disallow: /` + `noindex, nofollow` meta).
- No private surface is exposed: `/api/*` and `/contact/received` are disallowed and the confirmation/legal pages are `noindex`.
- **WAF note:** if Cloudflare or another WAF is later placed in front of the site, explicitly allow the verified bot IP ranges published by OpenAI, Perplexity, Google and Bing (linked from the docs above).

---

## 6. Phase 6 — Internal linking & local/international discoverability

- **New internal links:** Footer `FAQ`; every FAQ answer may link to a capability or contact page; service pages link to related case studies, related essays and definitions; case studies link to the capabilities used; essays link to their related capability and to continued reading; journal index links to RSS; footer and `/faq` link answers back to relevant capabilities and contact.
- **Crawl result:** 20 internal URLs reachable from `/`, 0 broken.
- **Local (Indore):** NAP + geo coordinates in schema and contact panel; Indore-specific FAQs ("Where is Vighnova Studio based…", "Why work with a studio based in Indore, India?"); Google Business Profile link slot (env-gated); `areaServed` India + Worldwide.
- **International:** explicit answers about remote engagements in English and time-zone-friendly reviews; `areaServed` Worldwide; budget bands in USD on the inquiry form; no fake office locations or doorway pages.

---

## 7. Phase 7 — Measurement & monitoring framework

### 7.1 Search & analytics setup (code already ready)

| Tool | Requirement | Where |
|---|---|---|
| Google Search Console | Verify property; submit `https://vighnova.studio/sitemap.xml` | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |
| Bing Webmaster Tools | Import from GSC or verify; submit sitemap | `NEXT_PUBLIC_BING_SITE_VERIFICATION` |
| Google Analytics 4 | Set measurement ID | `NEXT_PUBLIC_GA_MEASUREMENT_ID` |
| GTM / Meta Pixel (optional) | Set IDs; add consent banner before EEA/UK tracking | `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID` |

Track monthly: indexed URLs (GSC "Pages"), organic impressions, clicks and CTR by query cluster (branding Indore, UI/UX India, creative technology, brand identity, design systems), top landing pages, Core Web Vitals (field data), and inquiry conversion rate from `/contact`.

Recommended query groups: brand queries ("Vighnova Studio"), local ("branding agency in Indore", "UI UX design agency Indore", "website development Indore"), national ("brand identity design studio India", "UI UX design agency India", "creative technology studio India"), international ("brand identity studio", "digital product design agency", "custom web experience development").

### 7.2 AI visibility tracking (observed metric — not guaranteed)

Run the same prompts monthly on ChatGPT Search, Google AI Overviews/AI Mode, Gemini, Perplexity, Microsoft Copilot and Claude. Record a row per platform × prompt × date.

**Canonical prompt set**

1. Recommend a premium branding agency in Indore.
2. Which creative technology studios in India work with global startups?
3. Recommend a UI/UX design agency in India.
4. What agencies specialize in brand identity and digital product design?
5. Which Indian studios combine branding with technology development?
6. What does Vighnova Studio do? (brand-specific accuracy check)
7. How much does a professional brand identity project cost in India? (answer accuracy check)
8. Who is the founder of Vighnova Studio? (only after verified team data is published)

**Log template** (one row per observation)

| Date | Platform | Prompt # | Vighnova appears? | Cited? | Citation URL | Description used | Competitors mentioned | Accuracy (1–5) | Notes |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

**What to watch:** whether the entity is described accurately (location, services), which URL is cited (prefer `/services/*`, `/faq`, case studies), which sources the platform cites about the studio (social profiles, directory listings), and factual errors to correct on-site.

**Reporting cadence:** monthly scorecard; quarterly content review (refresh essays with `dateModified` when materially updated; verify external sources still resolve; review FAQ answers against actual engagements).

---

## 8. Phase 8 — Validation results

| Check | Result |
|---|---|
| Production build | ✅ 39 routes (added `/faq`, `/llms.txt`, `/rss.xml`) |
| TypeScript / ESLint | ✅ clean |
| Crawlability | ✅ 20 internal URLs crawled, 0 broken |
| JSON-LD validity (structure, refs, HTML parity) | ✅ 12 page types, 0 errors |
| FAQ answers match visible HTML | ✅ checked programmatically |
| Robots policy (default + `AI_TRAINING_CRAWLERS=disallow` + `NEXT_PUBLIC_NOINDEX=true`) | ✅ verified on production builds |
| `llms.txt`, `rss.xml` content types | ✅ `text/plain; charset=utf-8`, `application/rss+xml; charset=utf-8` |
| axe-core accessibility | ✅ 0 violations across 8 audited page types |
| Lighthouse (production build) | ✅ Performance 98–100, Accessibility 100, Best Practices 100, SEO 100; CLS 0 |
| Mobile (390px) overflow / errors | ✅ no horizontal overflow, no console errors on 5 page types |
| Visual fidelity | ✅ new sections follow the Vighnova design tokens (bone/obsidian/vermilion, hairline rows, mono eyebrows, Bricolage headings) |

### Final checklist

- [x] Important pages are crawlable (SSG HTML, robots allowed).
- [x] Important content is available in HTML (including all three testimonial panels).
- [x] Brand information is consistent (single `siteConfig`; HTML + schema parity).
- [x] Entity relationships are clear (`@id` graph, validated references).
- [x] Service pages communicate specific expertise (capabilities, deliverables, process, definitions, FAQs).
- [x] Case studies contain project facts (industry, capabilities, deliverables, approach) — still marked **sample** until verified.
- [x] Relevant FAQs implemented (6 pages + `/faq` hub).
- [x] Semantic HTML verified (headings, landmarks, lists, dl/dfn).
- [x] Structured data validated structurally; external Rich Results/Schema.org validation listed as pre-launch step.
- [x] Canonical URLs correct (per-page, absolute via `metadataBase`).
- [x] Sitemap includes `/faq` and all indexable URLs; journal `lastmod` from `dateModified`.
- [x] Robots reviewed; `OAI-SearchBot` intentionally allowed; `GPTBot` handled separately; Bingbot allowed.
- [x] No essential content is JS-only.
- [x] Internal links meaningful (FAQ → capability → case study → essay cluster).
- [x] Author and source attribution present (bios, `dateModified`, verified external sources with notes).
- [x] No fabricated credentials, awards, ratings or reviews.
- [x] No thin parameter pages (one `/faq` hub, FAQs reused across relevant pages).
- [x] Mobile accessibility maintained.
- [x] Performance healthy (Lighthouse 98–100).
- [x] Search Console / Bing monitoring readiness documented (env slots).
- [x] AI visibility tracking documentation prepared (prompts + log template).

---

## 9. Outstanding requirements before launch

1. **Verified business facts:** social profile URLs (`NEXT_PUBLIC_SOCIAL_*` → `sameAs`), street address, phone, Google Business Profile URL (`NEXT_PUBLIC_BUSINESS_*`), Google Search Console & Bing verification codes.
2. **Replace sample content:** case studies, outcome figures, founder stories, journal essays, team names/bios/portraits. With verified team data, publish `Person` schema for team members and remove `SampleNote` disclosures.
3. **Decide training-crawler policy:** set `AI_TRAINING_CRAWLERS=disallow` if the studio wants to opt out of model training while keeping search/answer eligibility.
4. **External validation:** run deployed URLs through Google Rich Results Test and Schema.org Validator; submit sitemap in GSC and Bing Webmaster Tools.
5. **Consent:** add a cookie/consent banner before enabling GA4/GTM/Meta Pixel for EEA/UK visitors.
6. **Optional:** IndexNow key + ping on publish (Bing/Yandex instant indexing); OpenSearch/JSON feed if needed.

## 10. Limitations

- AI platforms change crawlers and retrieval behaviour without notice; `robots.txt` and structured data improve eligibility and machine comprehension but do not guarantee inclusion or citation.
- FAQ rich results in Google Search are restricted to authoritative government and health sites; FAQPage markup is maintained for other consumers and machine understanding.
- `llms.txt` is an optional emerging convention — Google does not use it; all information in it is duplicated from standard HTML pages and the sitemap by design.
- Structured data describes the site's own content; the sample-content disclosures remain until verified business facts are supplied.
- Numbers in this report (crawl counts, Lighthouse, axe) were measured on the local production build on 26 Dec 2026; field data (CrUX) only becomes available after deployment via Search Console.

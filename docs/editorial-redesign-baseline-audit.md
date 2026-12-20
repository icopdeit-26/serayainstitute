# Editorial Redesign — Baseline Audit & Delivery Plan

**Repository:** `icopdeit-26/serayainstitute`  
**Baseline branch:** `main`  
**Baseline commit:** `e3aa2da2f4df2581fc370c520ad89732b849b36f`  
**Audit date:** 20 December 2026  
**Scope:** all public page templates; preserve existing functionality; no production deployment.

## Executive summary

The repository is accessible and the baseline is reproducible from GitHub metadata. The project is a substantial Next.js 16.4.6 / React 19 / Tailwind CSS 4 / Prisma 6 application, not a static marketing site. Its public surface includes a data-driven catalogue, program and academy detail pages, Flagship and Pathway journeys, institutional segment pages, HRD tools, lead capture, pricing, editorial content, SEO metadata, consent, and shared navigation. The redesign must therefore be implemented as a controlled UI refactor, not by replacing pages or simplifying away working flows.

The repository already contains a 14-template design specification and full-page design sheets. The current visual direction is described as Institutional Swiss-Banking Editorial, but the implementation is not yet consistently editorial: the global type hierarchy uses Jakarta Sans for H1/H2, many page components use uppercase bold headings, and the live homepage is assembled from numerous dense modules. The current global palette is blue/yellow rather than the proposed quieter navy/royal/brass editorial palette in the design specification. This is a consistency and information-hierarchy problem, not a lack of page templates.

## Verified baseline

- Default branch: `main`; baseline commit: `e3aa2da2f4df2581fc370c520ad89732b849b36f`.
- Only one branch was listed at baseline and it was not protected.
- No open pull requests were listed. PR #1, which remediated dependency advisories, is merged.
- Latest baseline GitHub Actions workflow `Verify release` completed successfully on the baseline commit. All listed steps passed: dependency installation, dependency audit, Prisma generation and migration, schema diff, catalog initialization, PostgreSQL restore check, typecheck, lint, tests, build, and production verification.
- The public route inventory includes 14 documented page templates and a larger dynamic route surface (programs, academies, flagships, pathways, topics, and segments). The README documents 306 programs, 12 academies, 15 flagships, and 15 pathways; these are repository-documented catalogue quantities, not independently re-counted in this visual audit.
- Shared public layout mounts the site header/footer, mobile bottom navigation, quote-cart drawer, comparison drawer, PDP consent banner, and analytics provider. These are explicit regression-critical components.
- Homepage content is data-driven from catalog and CMS settings and includes hero slides, academies, flagships, segments, statistics, proof, and SEO structured data. A redesign must retain the data contracts and CTA destinations.
- `package.json` exposes `lint`, `typecheck`, `test`, `build`, `test:production`, and `test:seo:live`. Node engine requirement is Node 24 or 26 at specified minimum versions in the deployment runbook.

## Findings and risks

### P0 — Repository confidentiality and release governance

1. GitHub reports this repository as **public**.
2. The tracked `storage/catalog-price-documents/` directory contains commercial catalogue/pricing deliverables, including a master program pricing calendar workbook and other catalogue/pricing documents. The prior merged PR #1 also explicitly identified these tracked materials as a confidentiality concern.
3. The baseline `main` branch reports `protected: false`, and the repository rulesets endpoint returned an empty list. PR #1 recommended required PR checks/reviews and no force-push/deletion, but those administrative controls are not evidenced as configured.
4. This audit branch does not change repository visibility, rewrite history, delete tracked assets, or configure repository administration. Those actions require a separate owner-approved security operation. The owner has explicitly confirmed that the catalogue and pricing documents are approved for public access. Their presence is therefore not treated as a confidentiality incident for this project. This approval does not establish that unrelated secrets or personal data may be public; those remain subject to normal scanning and review.

### P1 — Editorial visual consistency

1. The design specification calls for Fraunces editorial display typography and Plus Jakarta Sans for UI/body. The global stylesheet currently applies Jakarta Sans to H1/H2; the editorial font is only available through a utility class, so headings can fall back to a generic sans hierarchy.
2. The current global tokens use saturated blue and bright yellow accents (`#082557`, `#0B5FA5`, `#F5B81A`, `#F7D44C`). The design specification itself documents a more restrained navy, royal blue, and brass-gold system. The implementation and design specification need one authoritative token set.
3. The homepage has many content modules and a long page structure. The design should prioritize a concise editorial narrative, clear proof, and focused conversion paths while keeping catalogue discovery and detailed material on their dedicated pages.
4. Shared header/navigation and card patterns should be normalized before page-by-page refinements. Avoid broad markup rewrites until the design tokens and shared primitives are stable.

### P1 — Functional regression controls

The following must remain operational and be explicitly covered by regression checks:
- Search, filters, shareable catalogue query state, grid/list toggle, compare up to three programs, and program detail redirects.
- Hero carousel controls, pause/reduced-motion behavior, and CMS-managed slide data.
- Header mega-menu, mobile menu, locale/theme controls where enabled, search, cart, WhatsApp consultation CTAs, and mobile bottom bar.
- Quote cart, price access modal, pricing calculations, HRD Planner, TNA/RFQ, request-theme forms, downloads, and consent preferences.
- Admin authentication/MFA, role authorization, CMS/page builder, catalogue and pricing workflows.
- Canonical URLs, metadata, JSON-LD, sitemap/robots, noindex rules, consent-gated analytics, and all existing public route paths.

### P2 — Validation gaps

- The successful baseline CI is a strong code-level baseline, but it does not prove current Hostinger runtime, DNS/TLS/ingress, production database, mail/notification relay, or real-user Core Web Vitals.
- The checked-in design sheets are useful references, but their screenshots and page metrics should be regenerated after implementation and compared at desktop and mobile widths.
- Before/after visual checks should use the same route, viewport, browser, and capture conditions. No redesign readiness percentage should be claimed without those artifacts.

## Editorial direction

- Use an institutional editorial layout: clear typographic contrast, restrained use of color, whitespace, fine dividers, and purposeful photography.
- Keep the existing brand identity; use navy as the institutional anchor and muted brass/gold as a selective accent. Avoid decorative gradients, excessive pill badges, and repeated generic cards.
- Give each page one clear purpose and one primary action. Secondary actions remain available where they support an existing user journey.
- Shorten repetitive copy, avoid unsupported numerical proof, and use verifiable trainer/client evidence only.
- Preserve all current routes, metadata, structured data, form schemas, API contracts, database models, admin workflows, and Hostinger deployment configuration.

## Proposed implementation sequence

1. **Design system and shared shell:** tokens, typography, spacing, buttons, cards, navigation, footer, focus states, reduced-motion behavior.
2. **Homepage:** editorial information hierarchy, concise hero, segment/program pathways, credible proof, and focused CTA.
3. **Catalogue and detail templates:** program explorer, program detail, academy, flagship, pathway, topic, and segment pages.
4. **Institutional and conversion templates:** HRD solutions, planner, pricing, calendar, TNA/RFQ, request-theme, contact, documents, about, privacy, terms, and insights.
5. **SEO, accessibility, performance and regression:** metadata/canonical/JSON-LD, keyboard/mobile checks, visual snapshots, route and form tests, build and production verification.

Each implementation stage will be delivered in its own PR where practical. No PR will be merged and no Hostinger deployment will be triggered without explicit approval.

## Exit criteria for redesign PRs

- No unintended route, API, schema, content, SEO, or functionality removals.
- CI green: security dependency audit, Prisma checks, typecheck, lint, tests, build, and production verification.
- Regression evidence for all critical journeys listed above.
- Desktop and mobile before/after screenshots for every changed template.
- No production merge/deploy until the user reviews and approves the PR.

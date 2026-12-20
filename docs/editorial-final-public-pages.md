# Editorial consistency pass — remaining public service pages

**Scope:** final visual consistency pass for three public routes that were not included in the earlier editorial template PRs.

## Routes
- `/solusi-hrd-bank`
- `/in-house-training-perbankan`
- `/request-tema`

## Changes
- Removed decorative drafting-grid and spotlight overlays from the two institutional service heroes; retained the navy/brass identity and the existing content hierarchy.
- Replaced the translucent, blurred hero metric panels with clear, solid surfaces.
- Replaced generic English presentation labels ("Executive Brief", "Exhibit") with direct Indonesian labels.
- Applied the established Fraunces editorial heading treatment to the custom-topic request page.
- Kept all existing page routes, metadata, canonical paths, JSON-LD, catalogue references, calculator/form components, lead capture and CTA destinations intact.

## Explicit non-changes
- No catalogue records, programme slugs, pricing data, CMS settings, API routes, database schema, or deployment configuration were changed.
- No production deployment or merge was performed.

## Validation required before merge
- GitHub Actions: dependency audit, Prisma generation/migrations, schema check, catalog initialization, restore check, typecheck, lint, unit/integration tests, build and production verification.
- Browser regression: desktop and mobile for all three routes; verify hero layout, request form submission validation, calculator interaction, internal links and WhatsApp links.
- SEO regression: canonical URLs, title/description, breadcrumbs and JSON-LD must remain present.
- Production smoke test only after explicit merge/deployment approval.

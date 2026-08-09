# Project: FutureMinds AI Code Cleanup & SEO Optimization

## Architecture
- **Framework**: Next.js 15.5.23 App Router (`src/app/`) with React 19 and Tailwind CSS 4.
- **Configuration**: Centralized site settings in `src/lib/config.ts` (`SITE_CONFIG`).
- **SEO & Metadata**: Dynamic sitemap (`src/app/sitemap.ts`), robots (`src/app/robots.ts`), layout-level metadata template and tags in `src/app/layout.tsx`, and JSON-LD structured data in `src/lib/jsonld.ts` and `src/components/JsonLd.tsx`.

## Feature Inventory
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Prototype Cleanup | Remove legacy prototype file `standalone/index.html` and unused boilerplate SVGs | M1 | R1 |
| 2 | Locality Refactoring | Refactor `ParentExperience.tsx` to use `SITE_CONFIG.primaryLocalities` | M1 | R1 |
| 3 | Config Consolidation | Add `targetAges` to `SITE_CONFIG` and update form references | M1 | R1 |
| 4 | Root & Page Metadata | Upgrade `src/app/layout.tsx` metadata (title template, canonical, OpenGraph, Twitter, icons, robots) and subpages | M2 | R2 |
| 5 | Dynamic Sitemap | Create dynamic `src/app/sitemap.ts` (`/sitemap.xml`) for all routes | M2 | R2 |
| 6 | Dynamic Robots | Create dynamic `src/app/robots.ts` (`/robots.txt`) linking to `/sitemap.xml` | M2 | R2 |
| 7 | Schema.org JSON-LD | Implement `LocalBusiness`, `EducationalOrganization`, `Course` (4 levels), `FAQPage` in `src/lib/jsonld.ts` and `src/components/JsonLd.tsx` | M2 | R2 |
| 8 | Build & Verification | Run `npm run build` with zero TS/metadata errors; verify SSR JSON-LD HTML, `/sitemap.xml`, `/robots.txt` | M3 | Acceptance Criteria |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | Code Audit & Cleanup | Remove `standalone/index.html`, refactor locality arrays to `SITE_CONFIG` | none | DONE |
| 2 | Next.js 15 SEO Optimization | Implement `sitemap.ts`, `robots.ts`, OpenGraph/Twitter/Canonical metadata, JSON-LD schemas | M1 | DONE |
| 3 | Build & E2E Verification | Verify `npm run build`, SSR HTML scripts, sitemap, robots | M2 | DONE |

## Interface Contracts
### `src/lib/config.ts` ↔ UI Components
- `SITE_CONFIG.primaryLocalities`: `string[]` - single source of truth for Agra localities.
- `SITE_CONFIG.targetAges`: `number[]` - central age range `[8..17]`.

### `src/lib/jsonld.ts` ↔ `src/components/JsonLd.tsx` ↔ `src/app/layout.tsx`
- `getJsonLdSchemas()` returns `Array<LocalBusiness | EducationalOrganization | Course | FAQPage>`.
- `JsonLd` Server Component renders `<script type="application/ld+json">` in `layout.tsx`.

## Code Layout
- `standalone/` (to be removed)
- `src/lib/config.ts`
- `src/lib/jsonld.ts`
- `src/components/JsonLd.tsx`
- `src/components/ParentExperience.tsx`
- `src/components/InteractiveBooking.tsx`
- `src/app/layout.tsx`
- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `src/app/child-safety/page.tsx`
- `src/app/cookies/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/terms/page.tsx`

# Legacy URL migration

## Confirmed mapping

| Old URL         | Existing destination | Response               |
| --------------- | -------------------- | ---------------------- |
| `/contact.html` | `/contact`           | 308 Permanent Redirect |

The old Contact URL was supplied by the site owner. The destination is implemented
in `src/app/contact/page.tsx`. `next.config.mjs` uses a relative destination, preserves
query parameters, and adds no host or protocol redirect. Existing www/non-www
hosting rules and `NEXT_PUBLIC_SITE_URL` are unchanged.

## Route inventory

The application has 25 content routes:

- `/`
- `/about`
- `/contact`
- `/disclaimer`
- `/faqs`
- `/insights`
- `/our-team`
- `/practice-areas`
- `/privacy-policy`
- `/practice-areas/civil-litigation`
- `/practice-areas/criminal-law`
- `/practice-areas/family-matrimonial`
- `/practice-areas/property-real-estate`
- `/practice-areas/corporate-commercial`
- `/practice-areas/consumer-law`
- `/practice-areas/employment-labour`
- `/practice-areas/intellectual-property`
- `/practice-areas/arbitration-dispute-resolution`
- `/practice-areas/cyber-law`
- `/practice-areas/wills-succession`
- `/practice-areas/legal-drafting`
- `/practice-areas/negotiable-instruments-act`
- `/insights/preparing-for-your-first-legal-consultation`
- `/insights/keeping-your-property-documents-organised`
- `/insights/reading-an-agreement-with-care`

Metadata routes are `/robots.txt` and `/sitemap.xml`. Unknown paths use the custom
404 page.

## Audit scope and unmatched URLs

The source, public files, tests, documentation, tracked configuration and available
Git history contained no additional old HTML pages or legacy redirect lists.
Existing internal links already use the current routes, so no link changes were
needed. No supplied legacy URL remains unmatched. Other old URLs are unknown;
they must be supplied or found in project material before adding mappings.
There is no wildcard redirect to the homepage or automatic `.html` removal.

## Validation

Production build and ESLint passed. All 17 Playwright tests reported passing,
including the four migration checks below and the existing browser regression
tests. A separate run also reported all four migration tests passing. Both runs
stalled during Windows runner cleanup after the tests and were interrupted;
neither run produced a clean process exit.

Run `npm run build`, then `npm run test:e2e`. The Playwright configuration starts
the production Next.js server. `tests/redirects.spec.ts` checks the permanent
status and destination, query preservation, a single redirect hop, relative
destinations for both bare and www test hosts, direct 200 responses for all 25
content routes, no legacy HTML links in rendered pages, and 404 responses for
unknown URLs. Synthetic host checks cover application behavior; production host
rules remain managed by the existing deployment.

Deployment of this change is required before the live site's redirect changes.

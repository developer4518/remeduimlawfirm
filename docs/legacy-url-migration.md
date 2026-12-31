# Legacy URL migration

## Confirmed mapping

| Old URL         | Existing destination | Response               |
| --------------- | -------------------- | ---------------------- |
| `/contact.html` | `/contact`           | 308 Permanent Redirect |
| `/team.html`    | `/our-team`          | 308 Permanent Redirect |

The old Contact and Team URLs were supplied by the site owner. Their destinations
are implemented in `src/app/contact/page.tsx` and `src/app/our-team/page.tsx`.
`next.config.mjs` uses relative destinations, preserves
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

After adding the Team mapping, the production build and ESLint passed. All six
redirect tests passed against the fresh production build, with a clean process
exit. These tests cover both the Contact and Team mappings. The server was started
separately on port 3111 and reused by Playwright to avoid the Windows server
cleanup stall observed during the earlier Contact migration.

The earlier full browser regression run reported all 17 tests passing, but stalled
during runner cleanup and was interrupted. That full suite was not rerun for the
Team mapping; the current six redirect tests check every content route directly.

Run `npm run build`, then `npm run test:e2e`. The Playwright configuration starts
the production Next.js server. `tests/redirects.spec.ts` checks the permanent
status and destination, query preservation, a single redirect hop, relative
destinations for both bare and www test hosts, direct 200 responses for all 25
content routes, no legacy HTML links in rendered pages, and 404 responses for
unknown URLs. Synthetic host checks cover application behavior; production host
rules remain managed by the existing deployment.

Deployment of this change is required before the live site's redirect changes.

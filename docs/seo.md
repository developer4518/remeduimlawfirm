# Search engine configuration

## Canonical domain and indexing

The owner confirmed `https://www.remediumlawfirm.in` as the preferred origin.
`siteUrl()` defaults to it and normalizes either firm-domain variant to HTTPS www.
Internal navigation keeps relative links; absolute metadata and structured-data
URLs use the configured origin. Existing Vercel domain redirects remain unchanged.

Production builds at the confirmed origin are indexable by default. Set
`SITE_LAUNCH_APPROVED=false` to opt out. Vercel preview/development environments,
development mode and other configured origins remain noindex. The same function
controls page robots metadata and `/robots.txt` so their settings agree. An
existing `false` environment variable in Vercel must be removed or changed to
`true` in Production before rebuilding to enable indexing.

## Implemented files

- `src/lib/seo.ts`: shared metadata, local search terms, current route inventory
  and indexing policy.
- `src/app/layout.tsx`: metadata base, site defaults, icons and firm schema.
- Each content page: individual title, description, keywords, self-canonical,
  Open Graph and Twitter metadata. Nested practice and article pages generate
  metadata from their actual records; unknown slugs return 404.
- `src/app/sitemap.ts`: `/sitemap.xml`, containing all 25 current content routes
  with HTTPS www URLs. Redirect sources, unknown pages and asset URLs are excluded.
  No fabricated modification dates are emitted.
- `src/app/robots.ts`: `/robots.txt`, crawl settings and the sitemap location.
- `src/components/structured-data.tsx`: escaped JSON-LD for `LegalService`,
  `WebSite` and nested-page `BreadcrumbList` data. Contact details come from the
  supplied firm information. No invented reviews, ratings, hours or coordinates.
- `src/app/opengraph-image.tsx`: a 1200 × 630 branded PNG at `/opengraph-image`
  for link previews, generated locally without external font or image requests.
- `.env.example`: production URL and indexing controls.
- `tests/seo.spec.ts`: metadata, sitemap, robots, schema, social image and
  indexing-policy regression checks.

The existing `/contact.html` and `/team.html` permanent redirects are preserved.
Page content, disclaimer acceptance, awards gallery and appointment functionality
remain in place. Visible nested breadcrumbs link to their actual parent listings.

## Content and keywords

Search phrases focus on the firm's name, Delhi, Gagan Vihar, Krishna Nagar and
the practice areas already listed in the project. They are used in descriptive
titles and summaries without adding unsupported rankings or credentials.
Google does not use the meta keywords tag for ranking; the tag is supplementary.
No `llms.txt`, duplicate HTML sitemap, PWA manifest or extra crawl-control files
are required for this site's Google indexing.

Existing sample articles and draft profile/privacy/disclaimer copy still appear
as drafts on the website; this update does not assert editorial approval or
rewrite those pages as verified material. Review that content before promoting it.

## Validation and deployment

Validation completed: production build, ESLint and all 26 Playwright tests passed.
A separate build with `VERCEL_ENV=preview` passed all five SEO tests with indexing
disabled. This covers the sitemap's 25 URLs, per-page metadata, structured data,
legacy redirects and the existing responsive/browser functionality.

Run `npm run build`, then start the production server and run `npm run test:e2e`.
Playwright reuses a running server on port 3100 by default. Alternatively, start
on port 3111 and set `PLAYWRIGHT_PORT=3111` for the tests. Production SEO tests
expect indexing enabled. For a build made with `VERCEL_ENV=preview` or
`SITE_LAUNCH_APPROVED=false`, set `SEO_EXPECT_INDEXING=false` when running them.

After deployment:

1. Verify `https://remediumlawfirm.in/` returns a permanent redirect to
   `https://www.remediumlawfirm.in/`, including path and query preservation.
2. Verify `/robots.txt` allows crawling and references the HTTPS www sitemap.
3. Verify `/sitemap.xml` returns valid XML containing the 25 current routes.
4. Inspect page source for matching self-canonicals and `index, follow` metadata.
5. Submit `https://www.remediumlawfirm.in/sitemap.xml` in the owner's Google
   Search Console property. Use URL Inspection and Google's Rich Results Test
   to check the deployed pages. Search Console verification tokens must come
   from the owner's account; none are fabricated in this repository.

These changes improve crawlability and metadata; search engines determine when
to recrawl, index and rank pages.

References: [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide),
[Local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business).

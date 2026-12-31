# Remedium Law Firm

A responsive editorial website built directly in this folder using Next.js App Router, TypeScript, Tailwind CSS, React Three Fiber / Three.js, and Motion. Node.js 20.9+ is required (Node 24 used during development).

## Local development

```sh
npm install
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, use `npm.cmd` if your execution policy blocks `npm.ps1`.

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

`start` serves a completed production build. Deploy with a Node-capable Next.js host. The confirmed production origin is `https://www.remediumlawfirm.in`; Vercel manages the existing permanent non-www redirect. The repository contains no credentials or backend. Dependencies are locked in `package-lock.json`.

`npm run test:e2e` checks all 24 content routes at desktop, tablet and mobile widths, navigation, FAQ keyboard interaction, contact links, draft indexing controls, 404 behaviour and 3D/reduced-motion rendering. It runs against a production build and uses installed Microsoft Edge. Install Edge or change the browser channel in `playwright.config.ts` for another environment. `npm run format` formats the source.

## Pages

Home, About, Practice Areas, 12 individual service pages, Our Legal Team, Insights, 3 article pages, FAQs, Contact, Privacy Policy, Disclaimer, and a custom 404. Native FAQ accordions work without JavaScript. The navigation includes an accessible mobile menu, Escape support and visible keyboard focus. Contact options use the supplied telephone number and Google Maps link; no email, hours or working form are invented.

## Editing content

- `src/lib/content.ts`: supplied contact details, navigation, entry disclaimer, sample articles and FAQs.
- `src/lib/practice-areas.ts`: **12 practice areas confirmed by the firm**, in the requested order, with editable introductions, general discussion topics, preparation information and related-area links. The firm has confirmed the practice areas, not separately verified every illustrative subtopic or specialism. Detailed copy remains editable for review.
- `src/app/about/page.tsx`: draft firm introduction and intended values.
- `src/components/editorial-sections.tsx`: shared home/about imagery, team placeholders, practice preview, FAQ preview and direct contact panel. Replace placeholder advocate cards with verified, consented names, roles, biographies, qualifications and photographs.
- `src/app/privacy-policy/page.tsx` and `src/app/disclaimer/page.tsx`: draft documents requiring professional review.
- `src/app/globals.css`: baseline layouts and the entry disclaimer.
- `src/app/reference-theme.css`: shared black, white and burnt-orange theme, rounded hero, typography, cards and responsive layouts based on the supplied video recording.
- `src/components/hero-backdrop.tsx`: monochrome Lady Justice artwork with restrained scroll parallax and reduced-motion support.
- `src/components/scene.tsx`: original procedural 3D artwork; `visual.tsx` handles lazy loading and static fallbacks.

The recreated emblem at `public/brand/remedium-emblem.png` is unchanged by the video-based redesign. It is used in the header, footer and browser icon. It has an ivory figure, gold laurel and navy circular seal with a transparent exterior. Confirm the final brand artwork and motto before publication. The three images in `public/images/` are original AI-generated illustrative artwork: a monochrome Lady Justice, a legal desk and a reading room. They are not photographs of the firm's premises, advocates or clients. No remote photographs, fonts, reference-site assets, invented testimonials or success statistics are used. The reference video's presentation informed the layout; the firm's verified details remain the content source. The schematic contact location is explicitly labelled and is not a navigable map.

## Entry disclaimer

The opening notice follows the supplied reference: red title bar, white panel and navy **Accept / Not Accepted** buttons. It appears on direct entry to every page until accepted. Accept unlocks the website and remembers the choice in the current tab through navigation and refresh using `sessionStorage` (`remedium-disclaimer-v1`). A new independent tab session requires a choice again. Browser storage failure falls back to an in-memory choice for the current page lifetime.

Not Accepted attempts `window.close()`. Browsers generally prevent websites closing tabs they did not open, so the site content is removed and a dedicated exit screen remains when closing is blocked. That screen persists through refresh and offers a return to the disclaimer. The browser security restriction cannot be overridden. The notice traps keyboard focus, makes the background inert, prevents background scrolling and restores focus after acceptance. JavaScript is required to accept; visitors without JavaScript receive an explanatory message in the notice. The entry text is supplied content and still requires the firm’s publication review.

## Motion and performance

The 3D module is loaded dynamically near the viewport on desktop, and unmounted off-screen. Pixel ratio is capped at 1.5 and no textures or external models are downloaded. Small screens and reduced-motion visitors receive static CSS architectural artwork. A permanent static fallback and an error boundary cover WebGL failure. Page-specific sculpture arrangements vary with their content. Motion provides restrained viewport reveals; reduced-motion settings disable them. Page content does not depend on reveal animations. JavaScript is required to dismiss the entry disclaimer, as described above.

## Before publication

1. The firm has confirmed all 12 listed practice areas. Review detailed introductions and illustrative topics against the scope actually offered, and confirm the final copy. No case results, clients or particular specialisms have been invented.
2. Provide the approved firm introduction and verified advocate profiles. Do not publish placeholder roles or unsupported claims.
3. Have the firm review all website content, articles and the disclaimer against applicable Indian professional rules. This project does **not** assert professional or legal compliance.
4. Review privacy text against actual hosting, logs, retention, any future integrations and applicable requirements. Add a verified request process and effective date. No analytics or tracking integrations are configured.
5. Reconfirm the supplied phone and office location. No office hours or email address have been assumed.
6. The default production origin is the confirmed `https://www.remediumlawfirm.in`. `.env.example` documents `NEXT_PUBLIC_SITE_URL`. Both firm-domain variants normalize to the HTTPS www origin for canonical and sitemap URLs; a separate staging origin can still be configured.
7. Production builds for the confirmed origin are indexable by default. An explicit `SITE_LAUNCH_APPROVED=false` disables indexing. Vercel preview/development deployments, development mode and other configured origins remain **noindex, nofollow**, with crawling disallowed. Rebuild after changing these settings. Indexing controls are not access control: protect any public staging deployment separately if needed.
8. Check final content and layouts on real desktop and mobile devices, including keyboard navigation and reduced motion.

The site intentionally makes no claim about advocate credentials, case outcomes, clients, testimonials, awards, years of experience or guaranteed results.

## Search engine configuration

See `docs/seo.md` for the metadata, sitemap, structured data, validation and deployment checks. All 25 content pages have individual titles/descriptions, canonical URLs and Open Graph/Twitter metadata. `/sitemap.xml` is generated by Next.js from the current route inventory; do not add a conflicting static copy under `public`.

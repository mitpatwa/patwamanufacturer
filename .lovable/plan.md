# Technical SEO and Google visibility for Patwa Manufacturer

## What will change

- Keep the current branding, page layouts, images, forms, and navigation. Add build-time static HTML for the existing public routes so Netlify serves each route's real page content, title, description, canonical URL, and single H1 before JavaScript runs. Keep React interactions working after the page loads and return a real 404 for unknown paths.
- Use one shared route list for routing, static generation, and the sitemap. Keep only real, indexable pages in the sitemap, use the requested `https://patwamanufacturer.com` domain, and leave the existing `/www` to apex redirect and DNS records alone.
- Correct page titles, descriptions, canonicals, heading gaps, breadcrumb markup, crawler rules, duplicate home URL behavior, and broken/internal placeholder links. Mark internal tools and missing-page states `noindex` rather than advertising them in search.
- Replace invalid or unsupported rich-result markup: remove zero-price/free-shipping offers, hidden FAQ markup, unverified company figures and ratings from structured data; use Organization, WebSite, breadcrumbs, visible FAQs, and product detail only where the source supports it.
- Improve image delivery and page loading without changing the product photography: preserve originals, use verified WebP variants where available, add missing dimensions/lazy loading, and prioritize the homepage image. Correct Netlify cache headers without changing business functionality.
- Produce a report with all verified issues and fixes, route-by-route titles/descriptions, sitemap and robots URLs, build/publish settings, real-visitor Core Web Vitals with sample counts, external setup steps, and a legitimate backlink/industry-publication shortlist.

## Held for verified business facts

- Use only the product categories, audience, support contact, and production domain stated by the owner. Do not invent company history, factory location, team size, certifications, awards, shipping terms, MOQs, lead times, reviews, or designer credentials. Keep uncertain facts clearly listed for owner review.
- Search Console has no available connection yet. If the owner completes the connection flow, list verified properties, select the exact matching property, verify ownership only when the live root page contains its token, and submit the sitemap only after verification. Do not change GoDaddy DNS or delete records.

## Technical approach

- Refactor the existing React Router/Vite app to render route-specific HTML during the Netlify build, then hydrate the same markup in the browser. Netlify remains `npm run build` with `dist` as the publish directory.
- Validate the built route files, metadata, structured data, internal navigation, 404 handling, sitemap, robots, mobile layouts, and key contact/sample flows. Report Search Console, indexing, backlink, and Core Web Vitals results only to the extent they are verifiable.
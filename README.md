# Chidozie Williams Chukwu, PhD — academic website

Live site: https://williamschukwu.com/

This is a lightweight static website with ten navigable routes. It uses plain HTML, CSS, and JavaScript, with no build step or package installation.

## Run locally

Serve this directory with any static web server. For example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Direct visits to routes such as `/about` rely on the host's single-page-application fallback; in production this is configured in `wrangler.jsonc` through Cloudflare Workers static assets (`not_found_handling: "single-page-application"`).

## Update academic content

The Download CV page (`/downloads`) links to the public CV at `downloads/Chidozie-Williams-Chukwu-CV.pdf` (December 2026). Replace that PDF when the CV is updated and update the `cv.updated` date in `content.js`. The public CV omits private contact details.

Edit `content.js` for the site profile, CV download, research themes, projects, courses, selected publications, appointments, service, awards, mentoring, talks, and page introductions. Publication entries include authors, year, title, venue, type, and research area; the research page search, filters, details toggle, and copy-citation button use those fields.

Edit `app.js` for routing, page structure, metadata updates, and interactions. Edit `styles.css` for the White, Dark, and Signature Color themes and responsive layout. The portrait used on the About page is `Chidozie-Williams-Chukwu-PhD-Fac-Headshot.avif`.

Canonical URLs, Open Graph metadata, `robots.txt`, and `sitemap.xml` use the production domain `williamschukwu.com`. Keep them in sync if the domain changes.

## Deployment

The source repository is https://github.com/WiliamsChukwu/Wilie_MoasifLab and the site is hosted through Cloudflare. Review changes locally, commit them to the repository's `main` branch, and push to GitHub; the connected Cloudflare deployment then publishes the updated static assets. Confirm the production deployment in the Cloudflare dashboard after pushing.

`wrangler.jsonc` names the Cloudflare Worker `wilie-moasiflab`, serves the repository root as static assets, and enables single-page-application fallback so routes such as `/research` and `/teaching` load correctly.

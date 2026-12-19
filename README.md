# Dr. Chidozie Williams Chukwu — academic website

This is a lightweight static site with nine navigable routes. It uses plain HTML, CSS, JavaScript, and SVG artwork, so there is no build step or package installation.

## Run locally

Serve this directory with any static web server. For example, with Python installed, run `python -m http.server 8000` in this folder and open `http://localhost:8000`. The included `_redirects` file provides single-page route fallback on hosts that support the Netlify redirects format. Configure equivalent rewrites on other static hosts so paths such as `/about` serve `index.html`.

## Update academic content

Edit `content.js`. The `research`, `courses`, `timeline`, and `publications` arrays provide the initial structured content. Add optional fields to these objects as needed, then update the rendering in `app.js` to display the fields.

The supplied publications and academic timeline are marked as initial references in the interface. Confirm authorship, journal/conference, dates, links, and metadata before changing a publication's `verified` value or presenting complete citation information. Do not add unverified awards, events, collaborators, student names, or affiliations. The other pages deliberately have clear update points rather than invented academic records.

Update `SITE.email`, institutional details, and the Person metadata in `index.html` if any supplied information changes. Replace `example.org` in canonical, Open Graph deployment settings, `robots.txt`, and `sitemap.xml` with the final site domain before launch. Upload a valid CV before adding a download link.

## Appearance and interaction

The header offers White, Dark, and Signature Colour themes. Selection persists in local storage and an early inline script applies it before the main interface paints. Routes share navigation and footer. Publication search and year, area, and type filters are available on the Research page. Expandable details explicitly identify bibliographic information that still needs confirmation. Event year filtering is prepared for dated entries as they are added.

The mathematical surface, contour lines, network globe, and course marks are original decorative SVGs; they do not depict research results. `Chidozie-Williams-Chukwu-PhD-Fac-Headshot.avif` is the supplied portrait, used only on About.

## Deployment notes

This project is deployment-ready as static files, but canonical URLs currently use the `example.org` placeholder and must be replaced. Google Fonts are loaded from Google Fonts when online; system serif and sans-serif fallbacks are provided. Check final contrast and the portrait rendering in the selected host/browser before launch.

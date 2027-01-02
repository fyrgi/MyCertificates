# MyCertificates website

A lightweight, bilingual accounting-service website built with React and Vite. The current version is a static front end: it has no database, CMS, contact-form service, or third-party UI dependencies.

## Run locally

```sh
npm install
npm run dev
```

Check the production output and code style with:

```sh
npm run build
npm run lint
```

## Updating the site

- English copy: `src/locales/en.json`
- Bulgarian copy: `src/locales/bg.json`
- Shared header/footer and routing: `src/App.jsx`
- Page content: `src/routes/`
- Theme, responsive layout, and typography: `src/App.css` and `src/index.css`
- Images: `public/images/`

The supplied illustrations are copied into `public/images/`. Replace or optimise them there and keep useful `alt` text for any image that conveys information. Decorative illustrations intentionally use empty alt text.

Before publishing, review the service descriptions and business details for accuracy, and have the Bulgarian copy checked.

The header uses the supplied `MC-gold.png` logo.

## Static hosting and a future editing panel

The site is prepared for static hosting at the domain root. Run `npm run build`, then upload the _contents_ of `dist/` to the document root for `mycertificates.co.uk`. The build uses root-relative asset paths, and `public/.htaccess` is copied into `dist/` to route client-side pages back to `index.html`. Upload hidden files as well, so `.htaccess` is included. If the hosting plan does not support Apache `mod_rewrite`, configure its equivalent single-page-app fallback to `/index.html`.

The site uses client-side routes (`/`, `/services`, `/uk-property`, and `/about`), so the fallback is needed for direct links and page refreshes. Configure the domain and HTTPS through the Gandi hosting control panel, and verify that the hosting plan serves static files and supports the fallback rule before launch.

There is no need to add a database just to let someone edit text and images. A Git-backed CMS (for example, Decap CMS) can provide an editor that saves changes to the site repository, after its authentication and hosting integration are configured. This keeps the published site fast and avoids maintaining a custom server. A hosted headless CMS is another option if repository-based editing is not suitable, but it introduces a separate service and its plan limits.

For a future CMS, store both languages as separate localized fields, keep image uploads in the media library, and expose only a small set of approved font/theme choices. Avoid a free-form font or CSS editor; a curated font selector is safer and preserves readability. The current light/dark switch is a visitor preference for the current page session, not a site-wide editor setting.

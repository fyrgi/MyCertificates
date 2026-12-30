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

The copy is starter content because no business-specific text or contact details were present in the supplied locale files. Review all service descriptions for accuracy, add the correct business name and contact details, and have the Bulgarian copy checked before publishing. To enable the email button, enter a verified address in the `contact.email` field in both locale files.

The FreeAgent Bronze Partner status is shown as text for now. Add the official partner badge asset once supplied or verified; do not use a Silver badge until that partner status is confirmed. The header uses the supplied `MC-gold.png` logo.

## Static hosting and a future editing panel

For the first launch, keep the site static and deploy the generated `dist/` folder to a static host such as Cloudflare Pages or GitHub Pages. The domain can stay registered with Gandi; point its DNS to whichever host you choose. Confirm current plan limits and custom-domain instructions with the host before launch.

The site uses client-side routes (`/`, `/services`, `/uk-property`, and `/about`). Production builds use the `/MyCertificates/` base path for GitHub Pages and include a `404.html` fallback so direct route loads and refreshes continue to work. Local development uses the root path. Run `npm run deploy` to publish the `dist/` folder to the `gh-pages` branch. For other static hosts, configure their equivalent single-page-app fallback to `/index.html`.

There is no need to add a database just to let someone edit text and images. A Git-backed CMS (for example, Decap CMS) can provide an editor that saves changes to the site repository, after its authentication and hosting integration are configured. This keeps the published site fast and avoids maintaining a custom server. A hosted headless CMS is another option if repository-based editing is not suitable, but it introduces a separate service and its plan limits.

For a future CMS, store both languages as separate localized fields, keep image uploads in the media library, and expose only a small set of approved font/theme choices. Avoid a free-form font or CSS editor; a curated font selector is safer and preserves readability. The current light/dark switch is a visitor preference for the current page session, not a site-wide editor setting.

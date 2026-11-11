# Seranjivi K – portfolio

Vite + React + TypeScript. Content lives in `src/data/`.

```bash
npm install
npm run dev        # local development
npm run build      # type-check, build to dist/, create 404.html, robots.txt, sitemap.xml
npm run preview    # serve dist/ locally
```

## Environment variables
Copy `.env.example` to `.env` (or set them in your host's dashboard).

| Name | Purpose |
|---|---|
| `VITE_WEB3FORMS_KEY` | Free access key from https://web3forms.com (enter seranjivivel@gmail.com). Without it the contact form opens the visitor's mail app instead of sending. |
| `SITE_URL` | Final URL, e.g. `https://seranjivi.netlify.app`. Enables canonical/OG URLs and the sitemap. |

## Deploy
- **Netlify**: import the repo, build `npm run build`, publish `dist`. `public/_redirects` handles routes. Add both env vars.
- **Vercel**: import the repo, framework Vite. `vercel.json` handles routes. Add both env vars.
- **GitHub Pages**: build locally with `SITE_URL=... VITE_WEB3FORMS_KEY=... npm run build`, publish `dist/` (the generated `404.html` handles routes). For a project page under a sub-path, add `base: "/repo-name/"` in `vite.config.ts`.
- **cPanel**: upload the contents of `dist/` to `public_html`. `.htaccess` (copied from `public/`) rewrites routes to `index.html`.

Before launch read `CONTENT_TO_CONFIRM.md`.

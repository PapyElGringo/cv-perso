# cv-perso

Personal website of Adrien Peslerbe — https://adrien.pesler.be

Static site built with [Astro](https://astro.build), deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + build to dist/
npm run preview  # serve dist/
```

## Edit content

All content lives in `src/data/`:

- `profile.ts` — name, headline, contact links, "Hire me on", skills
- `experiences.ts` — experiences and their products (description, screenshots, YouTube videos, links)
- `technologies.ts` — technology names and logos

Images go in `src/assets/` and are imported from the data files; Astro resizes them and converts them to WebP at build time.
Descriptions support `**bold**` and blank-line paragraphs.

## CV (PDF)

The downloadable CVs are generated, not committed. Their content is in `src/data/cv.ts`, the layout in
`src/pages/cv/[lang].astro` (viewable at `/cv/en/` and `/cv/fr/` with `npm run dev`).
`npm run build` then prints them to `dist/cv/adrien-peslerbe-cv-{en,fr}.pdf` with headless Chromium
(`scripts/build-cv-pdf.mjs`), shrinking the text slightly if needed so each fits on one A4 page.
First time only: `npx playwright install chromium`.

`public/netting/` contains the CNRS "Netting" serious game (2014), opened in a dialog from the page.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
The custom domain is set by `public/CNAME`.

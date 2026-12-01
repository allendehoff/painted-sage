# Notes for AI agents working on this project

This is the website for Painted Sage Animal Wellness (Lisa Zumbach's animal
rehab practice in Lander, WY). It's a one-page React + TypeScript + Vite site
deployed to GitHub Pages at https://paintedsageanimalwellness.com (domain registered on Namecheap).
Read `README.md` for the full map of the codebase.

## Who you're working with

- **Lisa** (the business owner) is not a developer. She may ask for changes in
  plain language ("make the green lighter", "add my new phone number").
  Explain what you changed in plain words, not code terms. Don't show her
  diffs unless she asks. After a visual change, offer to start the preview
  (`npm run dev`) so she can see it.
- **Allen** is a TypeScript/React developer and reviews the code. Keep it clean,
  typed and consistent with the existing patterns.

## Where to make changes

- **Words, contact info, links, list items, cards:** `src/content/site.ts`.
  Prefer editing this file over touching components.
- **Colors, fonts, sizes, spacing, radius:** `src/styles/theme.css`. Components
  must use these CSS variables and never hard-code hex values or font names.
  If a new color is needed, add a named variable there first.
- **Fonts:** loaded in `index.html` (Google Fonts) and named in `theme.css`.
  Change both together.
- **Layout of one section:** that component's `.module.css` file.
- **Testimonials:** stories live in `testimonialsPage.stories` in
  `src/content/site.ts`. To add one, copy an existing entry. New photos go in
  `src/assets/testimonials/` and are imported at the top of `site.ts`.
  Resize big phone photos to about 1600px wide before adding them, and always
  write a short `alt` description. Never invent testimonials: only use words
  the client actually gave Lisa.
- **Pages:** `src/pages/` (Home, Testimonials). The header, footer and current
  page are put together in `src/App.tsx`. Page switching is a small hash router
  in `src/routing/useRoute.ts` (`#/testimonials`). README.md explains how to
  add a page.
- **Section order on the home page:** `src/pages/HomePage.tsx`.
- **Images:** `src/assets/` (imported by components) and `public/` (favicon).
  The original brand files in `/assets/` are git-ignored and not deployed. Copy
  what's needed into `src/assets/`. Use the RGB/Web versions, never CMYK/Print.

## Patterns to follow

- One folder per component in `src/components/<Name>/` containing
  `<Name>.tsx` and `<Name>.module.css`, plus a short header comment that
  says what the component is and where its content comes from.
- Imports include the file extension (`./Header.tsx`).
- Keep the site accessible: real `<a>`/`<button>` elements, meaningful `alt`
  text, and text contrast of at least 4.5:1 against its background.
- Keep the look: warm but professional, earthy palette (sage, butter yellow,
  rust, browns, linen). No pastels or bright colors.

## Checking your work

- Run `npm run build` after changes. It type-checks and builds, and it must pass.
- Use `npm run dev` to preview locally.

## Publishing

Full instructions (first-time GitHub setup, Pages, Namecheap custom domain,
troubleshooting) are in `docs/DEPLOYING.md`. Walk the user through them step
by step when asked.

- The live site updates automatically when commits are pushed to `main`
  (see `.github/workflows/deploy.yml`).
- **Only commit and push when the user asks** (e.g. "publish my changes").
  Write a short, plain commit message describing the change, run
  `npm run build` first, and tell the user the site will update in a few
  minutes.
- Never commit secrets or anything from the git-ignored `/assets/` folder.

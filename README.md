# Painted Sage Animal Wellness — Website

The website for **Painted Sage Animal Wellness**, Lisa Zumbach's in-home animal
rehabilitation and bodywork practice in Lander, Wyoming.

**Live site:** https://paintedsageanimalwellness.com

It's a one-page site built with **React + TypeScript + Vite** and hosted for free
on **GitHub Pages**. Every time a change is pushed to GitHub, the live site
updates itself within a couple of minutes.

---

## For Lisa: making changes with Claude

You don't need to know how to code. Open **Terminal**, then type:

```bash
cd ~/Engineering/painted-sage
claude
```

Then just describe what you want in plain English. For example:

- "Change my phone number to 307-555-1234."
- "Add a card to the Who I Help section about pre-surgery conditioning."
- "Add a new testimonial from Sarah about her dog Duke — here's what she wrote: …
  and use the photo duke.jpg from my Desktop."
- "Make the green in the header a little lighter."
- "Rewrite the About section using this: …"
- "Show me the site so I can see my changes."

Claude will make the change and can start a preview so you can look at it in
your browser before anything goes live. When you're happy with it, ask Claude to
**"publish my changes"**. It will save them to GitHub, and the live site updates
a few minutes later.

> Nothing goes live until it's published, so feel free to experiment.
> If you don't like a change, just say "undo that."

---

## Where things live (the cheat sheet)

| I want to change…                               | Look in                                   |
| ----------------------------------------------- | ----------------------------------------- |
| Any words on the page, email, phone, social links | `src/content/site.ts`                     |
| Colors, fonts, text sizes, spacing, rounded corners | `src/styles/theme.css`                    |
| The big photo at the top                        | `src/assets/hero.jpg` (replace the file)  |
| The horse-and-dog illustration                  | `src/assets/illustration.png`             |
| The little icon in the browser tab              | `public/favicon.png`                      |
| Testimonials (stories, headlines, photos)       | `testimonialsPage` in `src/content/site.ts` |
| Testimonial photos                              | `src/assets/testimonials/`                |
| The order of the sections on the home page      | `src/pages/HomePage.tsx`                  |
| The menu links                                  | `navLinks` in `src/content/site.ts`       |
| How one section looks                           | `src/components/<Section>/<Section>.module.css` |
| The browser tab title / Google description      | `index.html`                              |

The site has two pages, both with the same header and footer:

- **Home** (`src/pages/HomePage.tsx`): the main page described below
- **Testimonials** (`src/pages/TestimonialsPage.tsx`): **currently hidden**
  until real stories are ready (search the code for "TODO: Testimonials" to turn
  it back on: `site.ts`, `App.tsx` and `useRoute.ts`). Client stories, one
  `Testimonial` card per story (`components/Testimonial`). Each story has a
  headline, paragraphs, an optional "who it's from" line, and zero or more
  photos. The layout adapts automatically to how many photos there are.

The home page, top to bottom, and the component that draws each part:

1. **Header**: logo, name and menu → `components/Header`
2. **Hero**: photo and the "Rehab and bodywork…" card → `components/Hero`
3. **Rehab info**: "Physical therapy, built for animals." → `components/RehabInfo`
4. **Who I help**: the four cards → `components/WhoIHelp`
5. **About**: the pale-yellow band about Lisa → `components/About`
6. **Footer**: "Get in touch", contact details and social links → `components/Footer`

Small building blocks used by the sections: `Button`, `Container` (keeps content
centered and not too wide) and `Eyebrow` (the small ALL-CAPS labels).

---

## For developers

### Run it locally

```bash
npm install      # first time only (and after dependencies change)
npm run dev      # starts a local preview, usually at http://localhost:5173
```

Other scripts:

```bash
npm run typecheck  # check TypeScript without building
npm run build      # type-check and build the production site into dist/
npm run preview    # serve the built dist/ folder locally
```

### Project structure

```
painted-sage/
├── index.html               # page shell, fonts, <title>, meta description
├── public/favicon.png       # copied as-is into the build
├── src/
│   ├── main.tsx             # mounts <App /> and loads global styles
│   ├── App.tsx              # header + current page + footer
│   ├── pages/               # HomePage, TestimonialsPage
│   ├── routing/useRoute.ts  # tiny hash router (#/testimonials)
│   ├── content/site.ts      # ALL copy, contact details and testimonials
│   ├── styles/
│   │   ├── theme.css        # design tokens (CSS variables)
│   │   └── global.css       # resets and base element styles
│   ├── assets/              # images imported by components
│   └── components/<Name>/   # <Name>.tsx + <Name>.module.css
├── .github/workflows/deploy.yml  # builds and publishes to GitHub Pages
└── assets/                  # original brand files (git-ignored, not deployed)
```

### Conventions

- **Copy goes in `src/content/site.ts`**, not in components.
- **Never hard-code colors or fonts in components.** Use (or add) a variable in
  `src/styles/theme.css`.
- **Styles are CSS Modules**, so class names are scoped to their component.
- Imports include the `.tsx`/`.ts` extension. That's what Vite's
  `allowImportingTsExtensions` setup expects.

### Pages and routing

GitHub Pages only serves static files, so extra pages use hash routes
(`#/testimonials`) instead of real paths. That way there are no 404 problems
on refresh and no server config. `src/routing/useRoute.ts` is a ~60-line hook
with no dependencies:

- `#/…` addresses select a page (`routePaths` maps page → address).
- Plain `#section` links still scroll to a section on the home page, and
  that works from any page: the hook switches to home, then scrolls once
  it has rendered.

To add a page: add it to `Route`/`routePaths` in `useRoute.ts`, create it in
`src/pages/`, render it in `App.tsx`, and add a link to `navLinks`. If the site
grows a lot, swapping in React Router's `HashRouter` is straightforward.

### Deployment

`.github/workflows/deploy.yml` runs on every push to `main`. It installs
dependencies, runs `npm run build` and publishes `dist/` to GitHub Pages.

**Full step-by-step guide: [`docs/DEPLOYING.md`](docs/DEPLOYING.md)**. It covers:

- creating the GitHub repo and pushing for the first time
- turning on GitHub Pages (Source: GitHub Actions)
- publishing changes day to day (`git push` to `main`)
- connecting a domain bought on Namecheap (DNS records, HTTPS)
- troubleshooting

Quick version of the one-time setup:

```bash
git init
git add .
git commit -m "Initial site"
gh repo create painted-sage --public --source=. --push
gh api -X POST "repos/{owner}/painted-sage/pages" -f build_type=workflow
```

The site will be at `https://<github-username>.github.io/painted-sage/`.
`vite.config.ts` uses `base: './'`, so the same build also works on a custom
domain (`paintedsageanimalwellness.com`). Because we deploy with GitHub Actions, the custom domain is set in the
repo's **Settings → Pages** (no `CNAME` file needed).

### To do

- [ ] Real email, Facebook and Instagram links in `src/content/site.ts`
- [ ] Phone number: hidden until the Google Voice business number is set up.
      Add it back in `src/content/site.ts` (`contact.phone`) and uncomment the
      phone link in `src/components/Footer/Footer.tsx` (search for "TODO")
- [ ] Lisa's bio in `src/content/site.ts` (`about.paragraphs`)
- [ ] Real testimonials and photos (`testimonialsPage.stories`), then un-hide
      the Testimonials page (TODOs in `site.ts`, `App.tsx`, `useRoute.ts`). The two
      current ones are placeholders that reuse the hero photo.
- [ ] Online booking: pick a scheduling service, then point `bookingHref` in
      `src/content/site.ts` at it (or embed its widget)

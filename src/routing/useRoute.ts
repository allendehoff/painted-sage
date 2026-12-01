import { useEffect, useState } from 'react';

/**
 * TINY PAGE ROUTER
 *
 * The site is hosted on GitHub Pages, which only serves real files. To have
 * more than one "page" without extra server setup, pages live after a "#/"
 * in the address:
 *
 *   .../painted-sage/                 → home page
 *   .../painted-sage/#/testimonials   → testimonials page
 *
 * Plain "#something" links (no slash) still mean "scroll to the section with
 * id=something on the home page", e.g. "#rehab" or "#contact".
 *
 * TO ADD A PAGE:
 *  1. Add its name to `Route` and its address to `routePaths` below.
 *  2. Create the page component in src/pages/.
 *  3. Show it in src/App.tsx.
 *  4. Add a menu link in src/content/site.ts (navLinks).
 */

// TODO: the Testimonials page is hidden until real stories are ready. While it
// is off, '#/testimonials' simply shows the home page. To turn it back on:
//   1. Swap the two `Route` lines below.
//   2. Uncomment `testimonials` in `routePaths`.
//   3. Follow the TODOs in src/App.tsx and src/content/site.ts (navLinks).
// export type Route = 'home' | 'testimonials';
export type Route = 'home';

/** The address for each page, for use in links (e.g. <a href={routePaths.testimonials}>). */
export const routePaths: Record<Route, string> = {
  home: '#/',
  // testimonials: '#/testimonials', // TODO: uncomment with the Testimonials page
};

/** Works out which page an address hash belongs to. */
function routeFromHash(hash: string): Route {
  const match = (Object.keys(routePaths) as Route[]).find(
    (route) => route !== 'home' && hash.startsWith(routePaths[route]),
  );
  return match ?? 'home';
}

/**
 * Returns the current page and keeps it in sync with the address bar.
 * Also handles scrolling: to the top when switching pages, or to the right
 * section when a "#section" link is clicked from another page.
 */
export function useRoute(): Route {
  const [hash, setHash] = useState(() => window.location.hash);
  const route = routeFromHash(hash);

  // Listen for the address changing (link clicks, back/forward buttons).
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // After the page has rendered, scroll to where the link was pointing.
  useEffect(() => {
    const isPageLink = hash === '' || hash.startsWith('#/');
    if (isPageLink) {
      window.scrollTo({ top: 0 });
      return;
    }
    // A "#section" link: the section may have only just appeared (if we came
    // from another page), so look it up now that the page has rendered.
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return route;
}

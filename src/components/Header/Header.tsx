import Container from '../Container/Container.tsx';
import Button from '../Button/Button.tsx';
import { business, navLinks, bookingHref } from '../../content/site.ts';
import illustration from '../../assets/illustration.png';
import { routePaths, type Route } from '../../routing/useRoute.ts';
import styles from './Header.module.css';

/**
 * HEADER — the bar across the top of the page.
 *
 * Shows the logo + business name on the left and the menu links on the right.
 *  - Menu link text/targets: `navLinks` in src/content/site.ts
 *  - Business name/tagline:  `business` in src/content/site.ts
 *  - Colors/sizes:           Header.module.css (uses variables from src/styles/theme.css)
 *
 * The same header appears on every page. `currentRoute` tells it which page
 * is showing, so that page's menu link can be underlined.
 */
type HeaderProps = {
  currentRoute: Route;
};

export default function Header({ currentRoute }: HeaderProps) {
  return (
    <header id="top" className={styles.header}>
      <Container className={styles.inner}>
        <a href={routePaths.home} className={styles.brand} aria-label={`${business.fullName} home`}>
          <img src={illustration} alt="" className={styles.logo} width={58} height={45} />
          <span className={styles.wordmark}>
            {business.name}
            <span className={styles.tagline}>{business.tagline}</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Main">
          {navLinks.map((link) => {
            // Is this link the page we're on right now? (Only page links can be.)
            const isCurrent = link.href !== routePaths.home && link.href === routePaths[currentRoute];
            return (
              <a
                key={link.href}
                href={link.href}
                className={styles.navLink}
                aria-current={isCurrent ? 'page' : undefined}
              >
                {link.label}
              </a>
            );
          })}
          <Button href={bookingHref} size="sm">
            Contact
          </Button>
        </nav>
      </Container>
    </header>
  );
}

import Container from '../Container/Container.tsx';
import Eyebrow from '../Eyebrow/Eyebrow.tsx';
import { business, contact, footer } from '../../content/site.ts';
import styles from './Footer.module.css';

/**
 * FOOTER — the dark sage "Get in touch" area at the bottom of the page.
 * The menu's "Contact" button and the hero's booking button scroll here
 * (id="contact").
 *
 *  - Email, phone, Facebook, Instagram: `contact` in src/content/site.ts
 *  - Heading and sentence:              `footer` in src/content/site.ts
 *  - The copyright year updates itself automatically.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const phoneHref = `tel:${contact.phone.replace(/[^\d+]/g, '')}`;

  return (
    <footer id="contact" className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div>
            <h2 className={styles.heading}>{footer.heading}</h2>
            <p className={styles.muted}>{footer.body}</p>
          </div>

          <div className={styles.column}>
            <Eyebrow tone="butter">Contact</Eyebrow>
            <a href={`mailto:${contact.email}`} className={styles.link}>
              {contact.email}
            </a>
            <a href={phoneHref} className={styles.link}>
              {contact.phone}
            </a>
          </div>

          <div className={styles.column}>
            <Eyebrow tone="butter">Follow along</Eyebrow>
            <a href={contact.facebookUrl} className={styles.link} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={contact.instagramUrl} className={styles.link} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          © {year} {business.fullName} · {business.location} · Serving {business.serviceArea}
        </div>
      </Container>
    </footer>
  );
}

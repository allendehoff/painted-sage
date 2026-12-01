import Container from '../Container/Container.tsx';
import { rehabInfo } from '../../content/site.ts';
import styles from './RehabInfo.module.css';

/**
 * REHAB INFO — "Physical therapy, built for animals." section.
 *
 * Left: a heading and paragraphs explaining animal rehab.
 * Right: a sage box listing what a session can include.
 * All text: `rehabInfo` in src/content/site.ts (add/remove list items there).
 */
export default function RehabInfo() {
  return (
    <section id="rehab" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.text}>
          <h2 className={styles.heading}>{rehabInfo.heading}</h2>
          {rehabInfo.paragraphs.map((p) => (
            <p key={p} className={styles.paragraph}>
              {p}
            </p>
          ))}
        </div>

        <div className={styles.box}>
          <h3 className={styles.boxHeading}>{rehabInfo.sessionHeading}</h3>
          <ul className={styles.list}>
            {rehabInfo.sessionItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

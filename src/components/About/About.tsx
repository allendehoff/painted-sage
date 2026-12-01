import Container from '../Container/Container.tsx';
import Eyebrow from '../Eyebrow/Eyebrow.tsx';
import { about } from '../../content/site.ts';
import illustration from '../../assets/illustration.png';
import styles from './About.module.css';

/**
 * ABOUT — the pale-yellow band introducing Lisa, with the horse-and-dog
 * illustration on the left.
 *
 *  - Name, credentials and story: `about` in src/content/site.ts
 *  - Illustration: src/assets/illustration.png
 */
export default function About() {
  return (
    <section id="about" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.imageWrap}>
          <img src={illustration} alt={about.imageAlt} className={styles.image} />
        </div>

        <div className={styles.text}>
          <Eyebrow tone="rust">{about.eyebrow}</Eyebrow>
          <h2 className={styles.heading}>{about.name}</h2>
          <div className={styles.credentials}>{about.credentials}</div>
          {about.paragraphs.map((p) => (
            <p key={p} className={styles.paragraph}>
              {p}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}

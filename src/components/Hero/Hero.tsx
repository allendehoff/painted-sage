import Container from '../Container/Container.tsx';
import Button from '../Button/Button.tsx';
import Eyebrow from '../Eyebrow/Eyebrow.tsx';
import { hero, bookingHref } from '../../content/site.ts';
import heroImage from '../../assets/hero.jpg';
import styles from './Hero.module.css';

/**
 * HERO — the big photo at the top with the pale-yellow card overlapping it.
 *
 *  - Words in the card:  `hero` in src/content/site.ts
 *  - The photo:          src/assets/hero.jpg (replace the file to change it,
 *                        keep the same name, or update the import below)
 *  - Photo height / how far the card overlaps it: --hero-image-height and
 *    --hero-card-overlap in src/styles/theme.css
 */
export default function Hero() {
  return (
    <section className={styles.hero}>
      <img src={heroImage} alt={hero.imageAlt} className={styles.image} />
      <Container>
        <div className={styles.card}>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className={styles.heading}>{hero.heading}</h1>
          <p className={styles.body}>{hero.body}</p>
          <Button href={bookingHref}>{hero.cta}</Button>
        </div>
      </Container>
    </section>
  );
}

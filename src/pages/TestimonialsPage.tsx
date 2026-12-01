import Container from '../components/Container/Container.tsx';
import Eyebrow from '../components/Eyebrow/Eyebrow.tsx';
import Testimonial from '../components/Testimonial/Testimonial.tsx';
import { testimonialsPage } from '../content/site.ts';
import styles from './TestimonialsPage.module.css';

/**
 * TESTIMONIALS PAGE — reached from the "Testimonials" menu link
 * (address ends in #/testimonials).
 *
 * A short intro, then one <Testimonial> card per story.
 * All words and photos come from `testimonialsPage` in src/content/site.ts.
 */
export default function TestimonialsPage() {
  return (
    <>
      <section className={styles.intro}>
        <Container>
          <Eyebrow>{testimonialsPage.eyebrow}</Eyebrow>
          <h1 className={styles.heading}>{testimonialsPage.heading}</h1>
          <p className={styles.lead}>{testimonialsPage.intro}</p>
        </Container>
      </section>

      <section className={styles.stories}>
        <Container className={styles.list}>
          {testimonialsPage.stories.map((story, index) => (
            <Testimonial
              key={index}
              headline={story.headline}
              paragraphs={story.paragraphs}
              attribution={story.attribution}
              images={story.images}
            />
          ))}
        </Container>
      </section>
    </>
  );
}

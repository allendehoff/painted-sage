import styles from './Testimonial.module.css';

/**
 * TESTIMONIAL — one client story card: photo(s), a headline, paragraphs of
 * text and an optional "who it's from" line.
 *
 * Used on the Testimonials page. The stories themselves are written in
 * `testimonialsPage.stories` in src/content/site.ts.
 *
 * Photo layout:
 *  - no images  → text only
 *  - one image  → photo beside the text (stacks on phones)
 *  - 2+ images  → photos in a row above the text
 */

export type TestimonialImage = {
  /** An imported image, e.g. `import duke from '../assets/testimonials/duke.jpg'` */
  src: string;
  /** Short description of the photo for people using screen readers */
  alt: string;
};

export type TestimonialProps = {
  headline: string;
  paragraphs: readonly string[];
  attribution?: string;
  images?: readonly TestimonialImage[];
};

export default function Testimonial({ headline, paragraphs, attribution, images = [] }: TestimonialProps) {
  // Pick a layout based on how many photos this story has (see the CSS file).
  const layout = images.length === 0 ? 'textOnly' : images.length === 1 ? 'single' : 'gallery';

  return (
    <article className={`${styles.card} ${styles[layout]}`}>
      {images.length > 0 && (
        <div className={styles.images}>
          {images.map((image, index) => (
            <img key={index} src={image.src} alt={image.alt} className={styles.image} loading="lazy" />
          ))}
        </div>
      )}

      <div className={styles.text}>
        <h2 className={styles.headline}>{headline}</h2>
        {paragraphs.map((paragraph, index) => (
          <p key={index} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
        {attribution && <p className={styles.attribution}>— {attribution}</p>}
      </div>
    </article>
  );
}

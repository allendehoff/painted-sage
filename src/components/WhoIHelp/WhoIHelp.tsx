import Container from '../Container/Container.tsx';
import { whoIHelp } from '../../content/site.ts';
import styles from './WhoIHelp.module.css';

/**
 * WHO I HELP — the row of four cards (After surgery, Senior animals, ...).
 *
 *  - Card text and order: `whoIHelp.cards` in src/content/site.ts
 *    (add a card by adding another { title, body, accent } entry)
 *  - The colored stripe on top of each card comes from its `accent`,
 *    which must match one of the accent classes in WhoIHelp.module.css.
 */
export default function WhoIHelp() {
  return (
    <section id="help" className={styles.section}>
      <Container>
        <h2 className={styles.heading}>{whoIHelp.heading}</h2>
        <div className={styles.grid}>
          {whoIHelp.cards.map((card) => (
            <article key={card.title} className={`${styles.card} ${styles[card.accent]}`}>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardBody}>{card.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

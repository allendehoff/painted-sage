import type { ReactNode } from 'react';
import styles from './Eyebrow.module.css';

/**
 * EYEBROW — the small ALL-CAPS label that sits above some headings,
 * e.g. "LANDER, WYOMING · WE COME TO YOU".
 * `tone` picks its color: 'brown' (default), 'rust' or 'butter'.
 */
type EyebrowProps = {
  children: ReactNode;
  /** Text color; defaults to brown. */
  tone?: 'brown' | 'rust' | 'butter';
};

export default function Eyebrow({ children, tone = 'brown' }: EyebrowProps) {
  return <div className={`${styles.eyebrow} ${styles[tone]}`}>{children}</div>;
}

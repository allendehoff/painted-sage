import type { AnchorHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

/**
 * BUTTON — the rust-colored call-to-action button used across the site.
 * It's really a link (<a>), so pass `href` for where it should go.
 *
 * Example:  <Button href="#contact">Book a consultation</Button>
 *           <Button href="#contact" size="sm">Contact</Button>
 */
type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  size?: 'sm' | 'md';
};

export default function Button({ href, children, size = 'md', className, ...rest }: ButtonProps) {
  const classes = [styles.button, styles[size], className].filter(Boolean).join(' ');
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}

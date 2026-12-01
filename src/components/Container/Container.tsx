import type { ReactNode } from 'react';
import styles from './Container.module.css';

/**
 * CONTAINER — keeps content from stretching too wide on big screens and adds
 * padding on the sides. Almost every section wraps its content in one.
 * Max width: --container-width, side padding: --gutter (src/styles/theme.css).
 */
type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export default function Container({ children, className }: ContainerProps) {
  return <div className={[styles.container, className].filter(Boolean).join(' ')}>{children}</div>;
}

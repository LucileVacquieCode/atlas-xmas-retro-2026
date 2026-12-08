import { cx } from '../../lib/cx';
import styles from './Decor.module.css';

// Purely decorative shapes for a slide's `decor` slot. Hidden on small screens.

/** A spinning vinyl record, bottom right. */
export const SpinningRecord = () => <div className={cx(styles.blob, styles.record)} aria-hidden="true" />;

/** A sunflower dot, top right. */
export const Dot = () => <div className={cx(styles.blob, styles.dot)} aria-hidden="true" />;

/** A sunflower ring breaking out of the top right corner. */
export const Ring = () => <div className={cx(styles.blob, styles.ring)} aria-hidden="true" />;

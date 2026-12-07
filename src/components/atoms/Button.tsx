import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import styles from './Button.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `solid`: sunflower call to action. `outline`: quiet ink outline. */
  variant?: 'solid' | 'outline';
}

export const Button = ({ variant = 'solid', className, type = 'button', ...rest }: ButtonProps) => (
  <button type={type} className={cx(styles[variant], className)} {...rest} />
);

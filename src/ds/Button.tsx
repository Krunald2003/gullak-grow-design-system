import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from './Icon';
import './Button.css';

export type ButtonType = 'primary' | 'secondary' | 'tertiary' | 'link' | 'chip' | 'icon-only';
/** Tone replaces the Figma states Success, Danger and Caution. Pressed is the real :active state. */
export type ButtonTone = 'default' | 'success' | 'danger' | 'caution';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  variant?: ButtonType;
  size?: 'large' | 'medium';
  tone?: ButtonTone;
  label?: string;
  /** Shows the loader after the label and blocks clicks. */
  loading?: boolean;
  /** Chip only: selected or not. */
  selected?: boolean;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  /** Icon-only buttons: the icon to show. Always pass aria-label too. */
  icon?: IconName;
  /** Large primary, secondary and tertiary buttons are full width by default (328 in Figma). */
  fullWidth?: boolean;
  htmlType?: 'button' | 'submit' | 'reset';
}

export function Button({
  variant = 'primary',
  size = 'large',
  tone = 'default',
  label = 'Continue',
  loading = false,
  selected = false,
  leadingIcon,
  trailingIcon,
  icon = 'share',
  fullWidth,
  htmlType = 'button',
  disabled,
  className = '',
  ...rest
}: ButtonProps) {
  const wide = fullWidth ?? (size === 'large' && ['primary', 'secondary', 'tertiary'].includes(variant));
  const iconSize = variant === 'icon-only' ? 24 : 20;
  const classes = [
    'gg-button',
    `gg-button--${variant}`,
    `gg-button--${size}`,
    tone !== 'default' && `gg-button--${tone}`,
    variant === 'chip' && (selected ? 'is-selected' : 'is-not-selected'),
    wide && 'gg-button--full',
    loading && 'is-loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={htmlType}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-pressed={variant === 'chip' ? selected : undefined}
      {...rest}
    >
      {variant === 'icon-only' ? (
        <Icon name={loading ? 'loader' : icon} size={iconSize} className={loading ? 'gg-spin' : undefined} />
      ) : (
        <>
          {leadingIcon && <Icon name={leadingIcon} size={iconSize} />}
          <span className="gg-button__label">{label}</span>
          {trailingIcon && !loading && <Icon name={trailingIcon} size={iconSize} />}
          {loading && <Icon name="loader" size={iconSize} className="gg-spin" />}
        </>
      )}
    </button>
  );
}

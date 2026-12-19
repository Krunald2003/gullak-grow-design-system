import icons from '../data/icons.json';

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];

export interface IconProps {
  name: IconName;
  /** Pixel size. Figma uses 24 in icon-only buttons, 20 in fields and buttons, 16 in helper lines. */
  size?: number;
  /** Any CSS colour. Defaults to currentColor so the icon follows the parent's icon token. */
  color?: string;
  /** Give a label only when the icon carries meaning on its own; otherwise it is hidden from screen readers. */
  label?: string;
  className?: string;
}

/** One of the 61 Gullak Grow icons (24×24 grid, filled paths). */
export function Icon({ name, size = 24, color, label, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={color ? { color } : undefined}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}

import './Logo.css';

export interface LogoProps {
  /** normal = mark + wordmark, mascot = mark only. */
  type?: 'normal' | 'mascot';
  size?: 'large' | 'medium' | 'small';
  /** brand adds the light green tile (component/logo/bg/brand). */
  background?: 'transparent' | 'brand';
  /** Folder that serves logo.svg and logo-mascot.svg. */
  src?: string;
}

const HEIGHT = { large: 80, medium: 56, small: 40 } as const;

/** Gullak Grow logo. Artwork colours are component/logo/mark and component/logo/detail. */
export function Logo({ type = 'normal', size = 'large', background = 'transparent', src = './' }: LogoProps) {
  const h = HEIGHT[size];
  const w = type === 'normal' ? Math.round((h * 224) / 80) : h;
  return (
    <span className={`gg-logo${background === 'brand' ? ' gg-logo--brand' : ''}`}>
      <img src={`${src}${type === 'normal' ? 'logo.svg' : 'logo-mascot.svg'}`} width={w} height={h} alt="Gullak Grow" />
    </span>
  );
}

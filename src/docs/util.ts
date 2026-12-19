import tokens from '../data/tokens.json';

export { tokens };
export type Tier = 'base' | 'semantic' | 'typography' | 'component';

/** Same rule as scripts/build-tokens.mjs: path with / and spaces as -, lower case. */
export const cssVar = (name: string) => '--' + name.toLowerCase().replace(/[/\s]+/g, '-');

/** Same rule as the Dart generator. Typography tokens have no Dart constant (use GgTextStyles). */
export const dartName = (name: string) => {
  const m = name.match(/^(base|semantic|component)\//);
  if (!m) return '';
  const cls = { base: 'GgBase', semantic: 'GgSemantic', component: 'GgComponent' }[m[1] as 'base'];
  const id = name
    .replace(/^(base|semantic|component)\//, '')
    .replace(/-(\d)/g, 'Minus$1')
    .split(/[/\-\s]+/)
    .filter(Boolean)
    .map((p, i) => (i === 0 ? p.toLowerCase() : p[0].toUpperCase() + p.slice(1).toLowerCase()))
    .join('')
    .replace(/^(\d)/, 'n$1');
  return `${cls}.${id}`;
};

const lum = (hex: string) => {
  const n = parseInt(hex.slice(1, 7), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};

/** WCAG contrast ratio between two #RRGGBB colours. */
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

export const isColor = (v: unknown): v is string => typeof v === 'string' && /^#[0-9a-f]{6}/i.test(v);

/** Component tokens for one component, e.g. "button" or "input-box-text". */
export const componentTokens = (prefix: string) =>
  tokens.component.filter((t) => t.name.startsWith(`component/${prefix}/`) || t.name === `component/${prefix}`);

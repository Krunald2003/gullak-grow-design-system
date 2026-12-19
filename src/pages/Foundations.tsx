import { useMemo, useState } from 'react';
import { CopyButton } from '../docs/CodeBlock';
import { contrast, cssVar, dartName, isColor, tokens } from '../docs/util';
import { Icon, iconNames } from '../ds/Icon';

const WHITE = '#FFFFFF';

/* ---------------- Colours ---------------- */
export function Colors() {
  const ramps = useMemo(() => {
    const g = new Map<string, typeof tokens.base>();
    tokens.base.filter((t) => t.type === 'color').forEach((t) => {
      const k = t.name.split('/')[2];
      g.set(k, [...(g.get(k) ?? []), t]);
    });
    return [...g];
  }, []);
  const groups = useMemo(() => {
    const g = new Map<string, typeof tokens.semantic>();
    tokens.semantic.filter((t) => t.type === 'color').forEach((t) => {
      const k = t.name.split('/')[2];
      g.set(k, [...(g.get(k) ?? []), t]);
    });
    return [...g];
  }, []);
  const surface = String(tokens.semantic.find((t) => t.name === 'semantic/color/surface/primary')?.value ?? WHITE);

  return (
    <article className="doc-page">
      <h1>Colour</h1>
      <p className="doc-lead">Semantic colours are what screens use. Each one points at a Base colour. Text and icon colours show their contrast on the primary surface; AA needs 4.5 for text and 3 for icons.</p>
      {groups.map(([g, list]) => (
        <section key={g}>
          <h2 className="doc-cap">{g}</h2>
          <div className="doc-swatches">
            {list.map((t) => {
              const ratio = (g === 'text' || g === 'icon') && isColor(t.value) ? contrast(t.value, surface) : null;
              const need = g === 'text' ? 4.5 : 3;
              return (
                <div key={t.name} className="doc-swatch">
                  <div className="doc-swatch__chip" style={{ background: `var(${cssVar(t.name)})` }}>
                    {ratio !== null && <span className={ratio >= need ? 'pass' : 'fail'}>{ratio.toFixed(2)}{ratio >= need ? ' AA' : ' fail'}</span>}
                  </div>
                  <b>{t.name.replace('semantic/color/', '')}</b>
                  <code>{t.value}</code>
                  <small>→ {t.alias}</small>
                  <div className="doc-swatch__copy">
                    <CopyButton text={`var(${cssVar(t.name)})`} label="CSS" />
                    <CopyButton text={dartName(t.name)} label="Dart" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
      <h2>Base ramps</h2>
      <p>Raw palette. Only Semantic tokens may point at these.</p>
      {ramps.map(([k, list]) => (
        <div key={k} className="doc-ramp">
          <span className="doc-ramp__name">{k}</span>
          {list.map((t) => (
            <div key={t.name} className="doc-ramp__step" style={{ background: t.value as string, color: contrast(t.value as string, WHITE) > 4.5 ? '#fff' : '#262626' }} title={t.name}>
              <span>{t.name.split('/').pop()}</span>
              <code>{t.value as string}</code>
            </div>
          ))}
        </div>
      ))}
    </article>
  );
}

/* ---------------- Typography ---------------- */
const SAMPLE = { en: 'Start a SIP from ₹100 a month', hi: '₹100 महीने से SIP शुरू करें', mr: '₹100 महिन्यापासून SIP सुरू करा' };
export function Typography() {
  const [lang, setLang] = useState<'en' | 'hi' | 'mr'>('en');
  const mode = { en: 'english', hi: 'hindi', mr: 'marathi' }[lang] as 'english';
  return (
    <article className="doc-page">
      <h1>Typography</h1>
      <p className="doc-lead">20 text styles: 5 sizes × 4 weights. The Typography collection has english, hindi and marathi modes; Devanagari uses IBM Plex Sans Devanagari and taller line heights so matras don't clip.</p>
      <div className="doc-seg" role="radiogroup" aria-label="Language">
        {(['en', 'hi', 'mr'] as const).map((l) => (
          <button key={l} role="radio" aria-checked={lang === l} className={lang === l ? 'is-active' : ''} onClick={() => setLang(l)}>
            {{ en: 'English', hi: 'हिंदी', mr: 'मराठी' }[l]}
          </button>
        ))}
      </div>
      <table className="doc-table">
        <thead>
          <tr><th>Style</th><th>Sample</th><th>Size / line height</th><th>Use</th></tr>
        </thead>
        <tbody>
          {tokens.textStyles.map((s) => {
            const cls = `gg-text-${s.token.replace('/', '-')}`;
            return (
              <tr key={s.name}>
                <td><b>{s.name}</b><br /><code>.{cls}</code></td>
                <td lang={lang}><span className={cls}>{SAMPLE[lang]}</span></td>
                <td><code>{s.size} / {s.lineHeight[mode]}</code><br /><small>{s.weightName} {s.weight}</small></td>
                <td>
                  <CopyButton text={cls} label="Class" />{' '}
                  <CopyButton text={`GgTextStyles.${s.token.split('/')[0]}${s.token.split('/')[1].replace(/(^|-)(\w)/g, (_, _d: string, c: string) => c.toUpperCase())}(GgLang.${mode})`} label="Dart" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </article>
  );
}

/* ---------------- Spacing, radius, border ---------------- */
export function Spacing() {
  const by = (k: string) => tokens.semantic.filter((t) => t.name.startsWith(`semantic/${k}/`));
  const row = (t: (typeof tokens.semantic)[number], viz: React.ReactNode) => (
    <tr key={t.name}>
      <td><code>{t.name}</code></td>
      <td>{String(t.value)}</td>
      <td>{viz}</td>
      <td><CopyButton text={`var(${cssVar(t.name)})`} label="CSS" /> <CopyButton text={dartName(t.name)} label="Dart" /></td>
    </tr>
  );
  const table = (title: string, desc: string, list: typeof tokens.semantic, viz: (v: number) => React.ReactNode) => (
    <section>
      <h2>{title}</h2>
      <p>{desc}</p>
      <table className="doc-table">
        <tbody>{list.map((t) => row(t, viz(Number(t.value))))}</tbody>
      </table>
    </section>
  );
  return (
    <article className="doc-page">
      <h1>Spacing, radius and borders</h1>
      <p className="doc-lead">Spacing is the gap between items, padding is the space inside a container. Screens use a 16 side margin on a 360 wide phone.</p>
      {table('Spacing', 'Gaps in auto-layout / Row and Column.', by('spacing'), (v) => <span className="doc-bar" style={{ width: v * 3 }} />)}
      {table('Padding', 'Inside cards, fields and buttons.', by('padding'), (v) => <span className="doc-pad" style={{ padding: v }}><i /></span>)}
      {table('Radius', '9999 makes a pill or circle.', by('radius'), (v) => <span className="doc-radius" style={{ borderRadius: Math.min(v, 28) }} />)}
      {table('Border width', 'Every border is 1px. 2px is kept for the focus ring.', by('border-width'), (v) => <span className="doc-radius" style={{ borderWidth: v }} />)}
    </article>
  );
}

/* ---------------- Icons ---------------- */
export function Icons() {
  const [f, setF] = useState('');
  const [size, setSize] = useState(24);
  const list = iconNames.filter((n) => n.includes(f.trim().toLowerCase()));
  return (
    <article className="doc-page">
      <h1>Icons</h1>
      <p className="doc-lead">{iconNames.length} filled icons on a 24 grid. They take the colour of their parent through currentColor; colour them only with <code>icon</code> tokens. Sizes: 24 standalone, 20 in buttons and fields, 16 in helper lines.</p>
      <div className="doc-toolbar">
        <input className="doc-search" type="search" placeholder="Search icons" value={f} onChange={(e) => setF(e.target.value)} aria-label="Search icons" />
        <div className="doc-seg" role="radiogroup" aria-label="Size">
          {[16, 20, 24].map((s) => (
            <button key={s} role="radio" aria-checked={size === s} className={size === s ? 'is-active' : ''} onClick={() => setSize(s)}>{s}</button>
          ))}
        </div>
      </div>
      <div className="doc-icons">
        {list.map((n) => (
          <div key={n} className="doc-icon">
            <Icon name={n} size={size} />
            <span>{n}</span>
            <div className="doc-icon__actions">
              <CopyButton text={`<Icon name="${n}" />`} label="React" />
              <CopyButton text={`GgIcon('${n}')`} label="Dart" />
              <a href={`./icons/${n}.svg`} download className="doc-copy">SVG</a>
            </div>
          </div>
        ))}
        {!list.length && <p>No icon called “{f}”.</p>}
      </div>
    </article>
  );
}

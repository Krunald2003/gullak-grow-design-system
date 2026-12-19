import { useState, type ReactNode } from 'react';
import { CodeTabs } from './CodeBlock';

export type Control =
  | { key: string; label: string; type: 'select'; options: string[]; default: string }
  | { key: string; label: string; type: 'boolean'; default: boolean }
  | { key: string; label: string; type: 'text'; default: string };

export type Values = Record<string, string | boolean>;

/**
 * Live demo with controls. render() draws the real component; snippet() returns the
 * matching React and Flutter usage so the code always reflects the current controls.
 */
export function Playground({
  controls,
  render,
  snippet,
  dark,
}: {
  controls: Control[];
  render: (v: Values) => ReactNode;
  snippet: (v: Values) => { react: string; flutter: string };
  dark?: boolean;
}) {
  const [v, setV] = useState<Values>(() => Object.fromEntries(controls.map((c) => [c.key, c.default])));
  const set = (k: string, val: string | boolean) => setV((p) => ({ ...p, [k]: val }));
  const code = snippet(v);
  return (
    <div className="doc-play">
      <div className="doc-play__top">
        <div className={`doc-play__stage${dark ? ' is-dark' : ''}`}>
          <div className="doc-play__phone">{render(v)}</div>
        </div>
        <form className="doc-play__controls" onSubmit={(e) => e.preventDefault()}>
          {controls.map((c) => (
            <label key={c.key} className="doc-control">
              <span>{c.label}</span>
              {c.type === 'select' && (
                <select value={v[c.key] as string} onChange={(e) => set(c.key, e.target.value)}>
                  {c.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              )}
              {c.type === 'boolean' && <input type="checkbox" checked={v[c.key] as boolean} onChange={(e) => set(c.key, e.target.checked)} />}
              {c.type === 'text' && <input type="text" value={v[c.key] as string} onChange={(e) => set(c.key, e.target.value)} />}
            </label>
          ))}
        </form>
      </div>
      <CodeTabs
        tabs={[
          { label: 'React', code: code.react, lang: 'tsx' },
          { label: 'Flutter', code: code.flutter, lang: 'dart' },
        ]}
      />
    </div>
  );
}

/** Quote a string for JSX/Dart snippets. */
export const q = (s: string) => `'${s.replace(/'/g, "\\'")}'`;

import { useMemo, useState } from 'react';
import { CopyButton } from '../docs/CodeBlock';
import { cssVar, dartName, isColor, tokens, type Tier } from '../docs/util';

interface Row { name: string; type: string; alias?: string; value: string; modes?: string }

const rows = (tier: Tier): Row[] => {
  if (tier === 'typography')
    return tokens.typography.map((t) => ({
      name: t.name,
      type: t.type,
      alias: t.modes.english.alias,
      value: String(t.modes.english.value),
      modes: `hi ${t.modes.hindi.value} · mr ${t.modes.marathi.value}`,
    }));
  return (tokens[tier] as { name: string; type: string; alias?: string; value: unknown }[]).map((t) => ({ name: t.name, type: t.type, alias: t.alias, value: String(t.value) }));
};

/** Full alias chain, e.g. component → semantic → base. */
const chain = (name: string) => {
  const all = [...tokens.component, ...tokens.semantic] as { name: string; alias?: string }[];
  const out = [name];
  let cur = all.find((t) => t.name === name);
  while (cur?.alias) {
    out.push(cur.alias);
    cur = all.find((t) => t.name === cur!.alias);
  }
  return out;
};

export function Tokens() {
  const [tier, setTier] = useState<Tier>('semantic');
  const [f, setF] = useState('');
  const list = useMemo(() => rows(tier).filter((r) => r.name.toLowerCase().includes(f.toLowerCase().trim())), [tier, f]);
  return (
    <article className="doc-page doc-page--wide">
      <h1>Token browser</h1>
      <p className="doc-lead">Every variable from the Figma file. Search by name, see what each one points at, and copy the CSS variable or the Dart constant.</p>
      <div className="doc-toolbar">
        <div className="doc-seg" role="tablist">
          {(['base', 'semantic', 'typography', 'component'] as Tier[]).map((t) => (
            <button key={t} role="tab" aria-selected={tier === t} className={tier === t ? 'is-active' : ''} onClick={() => setTier(t)}>
              {t} <small>{rows(t).length}</small>
            </button>
          ))}
        </div>
        <input className="doc-search" type="search" placeholder="Filter, e.g. button/primary" value={f} onChange={(e) => setF(e.target.value)} aria-label="Filter tokens" />
      </div>
      <p className="doc-muted">{list.length} tokens</p>
      <table className="doc-table doc-table--tokens">
        <thead>
          <tr><th>Name</th><th>Value</th><th>Points at</th><th>Copy</th></tr>
        </thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.name}>
              <td><code>{r.name}</code><br /><small>{r.type}</small></td>
              <td>
                {isColor(r.value) && <span className="doc-dot" style={{ background: r.value }} />}
                <code>{r.value}</code>
                {r.modes && <><br /><small>{r.modes}</small></>}
              </td>
              <td><small>{tier === 'component' ? chain(r.name).slice(1).join(' → ') : r.alias ?? '—'}</small></td>
              <td className="doc-nowrap">
                <CopyButton text={`var(${cssVar(r.name)})`} label="CSS" />{' '}
                {dartName(r.name) && <CopyButton text={dartName(r.name)} label="Dart" />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}

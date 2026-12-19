import { Link, useParams } from 'react-router-dom';
import { CodeTabs, CopyButton } from '../docs/CodeBlock';
import { Playground } from '../docs/Playground';
import { DOCS } from '../docs/registry';
import { componentTokens, cssVar, dartName, isColor } from '../docs/util';

export function ComponentPage() {
  const { id } = useParams();
  const doc = DOCS.find((d) => d.id === id);
  if (!doc) return <article className="doc-page"><h1>Not found</h1><Link to="/">Back to overview</Link></article>;
  const toks = doc.tokenPrefixes.flatMap(componentTokens);
  return (
    <article className="doc-page" key={doc.id}>
      <p className="doc-crumb">{doc.group} · Figma: <code>{doc.figma}</code></p>
      <h1>{doc.title}</h1>
      <p className="doc-lead">{doc.summary}</p>
      <nav className="doc-toc" aria-label="On this page">
        {['Playground', 'States', 'Props', 'Tokens', 'Code', 'Usage', 'Accessibility'].map((s) => (
          <a key={s} href={`#${s.toLowerCase()}`} onClick={(e) => { e.preventDefault(); document.getElementById(s.toLowerCase())?.scrollIntoView({ behavior: 'smooth' }); }}>{s}</a>
        ))}
      </nav>

      <h2 id="playground">Playground</h2>
      <p className="doc-muted">Change the controls; the code under the demo updates to match.</p>
      <Playground {...doc.playground} />

      <h2 id="states">States</h2>
      <div className="doc-states">
        {doc.states.map((s) => (
          <figure key={s.label} className="doc-state">
            <div className="doc-state__stage">{s.node}</div>
            <figcaption>{s.label}</figcaption>
          </figure>
        ))}
      </div>

      <h2 id="props">Props</h2>
      <table className="doc-table">
        <thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>
          {doc.props.map(([n, t, d, desc]) => (
            <tr key={n}><td><code>{n}</code></td><td><code className="doc-type">{t}</code></td><td><code>{d}</code></td><td>{desc}</td></tr>
          ))}
        </tbody>
      </table>

      <h2 id="tokens">Tokens <small className="doc-muted">{toks.length}</small></h2>
      <p className="doc-muted">The component reads only these (plus Typography). Change a Semantic or Base value and it follows.</p>
      <div className="doc-scroll">
        <table className="doc-table doc-table--tokens">
          <thead><tr><th>Token</th><th>Value</th><th>Points at</th><th>Copy</th></tr></thead>
          <tbody>
            {toks.map((t) => (
              <tr key={t.name}>
                <td><code>{t.name.replace('component/', '')}</code></td>
                <td>{isColor(t.value) && <span className="doc-dot" style={{ background: t.value }} />}<code>{String(t.value)}</code></td>
                <td><small>{t.alias}</small></td>
                <td className="doc-nowrap"><CopyButton text={`var(${cssVar(t.name)})`} label="CSS" /> <CopyButton text={dartName(t.name)} label="Dart" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="code">Code</h2>
      <p className="doc-muted">The real source files from the repo. Copy them with <code>tokens.css</code> (React) or use the Flutter package.</p>
      <CodeTabs tabs={doc.sources} />

      <h2 id="usage">Usage</h2>
      <div className="doc-dodont">
        <div className="do"><h3>Do</h3><ul>{doc.usage.do.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="dont"><h3>Don't</h3><ul>{doc.usage.dont.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>

      <h2 id="accessibility">Accessibility</h2>
      <ul>{doc.a11y.map((x) => <li key={x}>{x}</li>)}</ul>
    </article>
  );
}

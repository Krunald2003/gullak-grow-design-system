import { Highlight, themes } from 'prism-react-renderer';
import { useState } from 'react';

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="doc-copy"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
    >
      {done ? 'Copied' : label}
    </button>
  );
}

// Prism has no Dart grammar bundled; Dart reads well with the Java-like "clike" rules via jsx fallback.
const LANG: Record<string, string> = { tsx: 'tsx', ts: 'tsx', css: 'css', dart: 'tsx', json: 'json', bash: 'bash', html: 'markup' };

export function CodeBlock({ code, lang = 'tsx', title, maxHeight }: { code: string; lang?: string; title?: string; maxHeight?: number }) {
  return (
    <div className="doc-code">
      <div className="doc-code__bar">
        <span>{title ?? lang}</span>
        <CopyButton text={code} />
      </div>
      <Highlight theme={themes.vsLight} code={code.trimEnd()} language={LANG[lang] ?? 'tsx'}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre className="doc-code__pre" style={maxHeight ? { maxHeight } : undefined}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, k) => (
                  <span key={k} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}

/** Tabs of code blocks, e.g. React / CSS / Flutter. */
export function CodeTabs({ tabs }: { tabs: { label: string; code: string; lang: string; file?: string }[] }) {
  const [i, setI] = useState(0);
  const t = tabs[Math.min(i, tabs.length - 1)];
  return (
    <div className="doc-tabs">
      <div className="doc-tabs__list" role="tablist">
        {tabs.map((tab, k) => (
          <button key={tab.label} role="tab" aria-selected={k === i} className={k === i ? 'is-active' : ''} onClick={() => setI(k)}>
            {tab.label}
          </button>
        ))}
      </div>
      <CodeBlock code={t.code} lang={t.lang} title={t.file ?? t.label} maxHeight={520} />
    </div>
  );
}

import { Link } from 'react-router-dom';
import { CodeBlock } from '../docs/CodeBlock';
import { DOCS } from '../docs/registry';
import { tokens } from '../docs/util';
import { Logo } from '../ds';
import { iconNames } from '../ds/Icon';

export function Overview() {
  const counts = [
    ['Base', tokens.base.length],
    ['Semantic', tokens.semantic.length],
    ['Typography', tokens.typography.length],
    ['Component', tokens.component.length],
    ['Text styles', tokens.textStyles.length],
    ['Icons', iconNames.length],
    ['Components', DOCS.length],
  ] as const;
  return (
    <article className="doc-page">
      <div className="doc-hero">
        <Logo size="medium" src="./" />
        <div>
          <h1>Gullak Grow design system</h1>
          <p className="doc-lead">
            Tokens, components and code for the Gullak Grow Android app: ₹100 SIPs for first-time investors. Everything on this site is generated from the Figma file, so
            the values here match the designs.
          </p>
        </div>
      </div>
      <dl className="doc-stats">
        {counts.map(([k, n]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{n}</dd>
          </div>
        ))}
      </dl>

      <h2>How the tokens are built</h2>
      <ol className="doc-steps">
        <li><b>Base</b>: raw values, like <code>base/color/grey/900</code>. Never used directly in screens or components.</li>
        <li><b>Semantic</b>: meaning, like <code>semantic/color/text/primary</code>. Screens use these.</li>
        <li><b>Component</b>: one component's parts, like <code>component/button/primary/bg/default</code>. Components use only these and Typography.</li>
        <li><b>Typography</b>: its own collection with three modes, english, hindi and marathi. Devanagari gets taller line heights.</li>
      </ol>
      <p>Every border is 1px. Colour pairs aim for WCAG AA. Icons are coloured only by <code>icon</code> tokens.</p>

      <h2 id="start">Getting started: React</h2>
      <p>Copy <code>tokens.css</code> and the files of the components you need from <code>website/src/ds/</code> into your app. Import the tokens once at the root.</p>
      <CodeBlock lang="tsx" title="main.tsx" code={`import './styles/tokens.css';\nimport { Button } from './ds';\n\n<Button label="Start SIP" onClick={startSip} />`} />
      <p>Load the fonts once (IBM Plex Sans for English, IBM Plex Sans Devanagari for Hindi and Marathi). Set <code>lang</code> on the page and the Typography tokens switch on their own:</p>
      <CodeBlock lang="html" title="index.html" code={`<html lang="hi">\n<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Devanagari:wght@400;500;600;700&display=swap" rel="stylesheet">`} />

      <h2>Getting started: Flutter</h2>
      <p>The package lives in <code>website/flutter</code>. Add it as a path dependency, then import one file.</p>
      <CodeBlock lang="bash" title="pubspec.yaml" code={`dependencies:\n  gullak_grow_ds:\n    path: ../website/flutter`} />
      <CodeBlock
        lang="dart"
        title="home_screen.dart"
        code={`import 'package:gullak_grow_ds/gullak_grow_ds.dart';\n\nGgButton(label: 'Start SIP', onPressed: startSip)\n\n// Colours for screens come from GgSemantic, text from GgTextStyles\nContainer(color: GgSemantic.colorSurfacePrimaryAppBackground)\nText('नमस्ते', style: GgTextStyles.titleT18Semi(GgLang.hindi))`}
      />
      <p>Add the fonts to your app's <code>pubspec.yaml</code> with the family names <code>IBM Plex Sans</code> and <code>IBM Plex Sans Devanagari</code>.</p>

      <h2>Downloads</h2>
      <ul className="doc-downloads">
        <li><a href="./downloads/tokens.css" download>tokens.css</a> CSS custom properties, all tiers, with <code>:lang()</code> typography</li>
        <li><a href="./downloads/tokens.json" download>tokens.json</a> every token with its alias and resolved value</li>
        <li><a href="./downloads/gg_tokens.dart" download>gg_tokens.dart</a> GgBase, GgSemantic, GgComponent, GgTextStyles</li>
        <li><a href="./logo.svg" download>logo.svg</a> and <a href="./logo-mascot.svg" download>logo-mascot.svg</a></li>
      </ul>

      <h2>Updating from Figma</h2>
      <p>
        The raw export sits in <code>website/figma-raw/</code>. After changing variables or icons in Figma, update those files, then run <code>npm run tokens</code> (CSS, JSON and Dart)
        and <code>npm run check</code> (every token a component uses exists, and no component reads a Base token).
      </p>

      <h2>Components</h2>
      <div className="doc-cards">
        {DOCS.map((d) => (
          <Link key={d.id} to={`/components/${d.id}`} className="doc-card">
            <b>{d.title}</b>
            <span>{d.summary}</span>
          </Link>
        ))}
      </div>
    </article>
  );
}

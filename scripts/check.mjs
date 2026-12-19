// Fails if any var(--x) used in src/ds/*.css is not defined in src/styles/tokens.css,
// or if a component stylesheet reads a Base token (components bind Component/Semantic/Typography only).
import { readFileSync, readdirSync } from 'node:fs';

const tokens = readFileSync('src/styles/tokens.css', 'utf8');
const defined = new Set([...tokens.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
let bad = 0;
for (const f of readdirSync('src/ds').filter((f) => f.endsWith('.css'))) {
  const css = readFileSync(`src/ds/${f}`, 'utf8');
  const local = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  for (const [, name] of css.matchAll(/var\((--[\w-]+)/g)) {
    if (!defined.has(name) && !local.has(name)) { console.error(`${f}: unknown token ${name}`); bad++; }
    if (name.startsWith('--base-')) { console.error(`${f}: Base token used ${name}`); bad++; }
  }
}
console.log(bad ? `check: ${bad} problem(s)` : 'check: all component tokens resolve');
process.exit(bad ? 1 : 0);

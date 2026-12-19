// Turns the Figma variable export (figma-raw/*.txt) into:
//   src/data/tokens.json      – every token with its alias and resolved value (used by the docs pages)
//   src/styles/tokens.css     – CSS custom properties, alias chain kept as var() references
//   flutter/lib/src/gg_tokens.dart – the same tokens as Dart constants
//   public/downloads/*        – copies developers can download from the site
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) =>
  fs
    .readFileSync(path.join(root, 'figma-raw', f), 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
const write = (rel, text) => {
  const p = path.join(root, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, text);
};
const split = (line) => {
  const i = line.indexOf('=');
  return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
};

const MODES = ['english', 'hindi', 'marathi'];
const WEIGHT_NUM = { Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };
const FAMILY_FALLBACK = ', system-ui, sans-serif';

// ---------- Base ----------
const base = read('base.txt').map((l) => {
  const [n, v] = split(l);
  const name = 'base/' + n;
  if (n.startsWith('color/')) return { name, type: 'color', value: v.toUpperCase() };
  if (n.startsWith('number/')) return { name, type: 'number', value: Number(v) };
  return { name, type: n.startsWith('font/weight') ? 'fontWeight' : 'fontFamily', value: v };
});
const byName = new Map(base.map((t) => [t.name, t]));

// ---------- Semantic ----------
const semantic = read('semantic.txt').map((l) => {
  const [n, rest] = split(l);
  const [alias, scopes] = rest.split('|');
  const target = byName.get('base/' + alias);
  if (!target) throw new Error(`Semantic ${n}: missing base/${alias}`);
  return { name: 'semantic/' + n, type: target.type, alias: target.name, value: target.value, scopes: scopes.split(',') };
});
semantic.forEach((t) => byName.set(t.name, t));

// ---------- Typography ----------
const typoLines = read('typography.txt');
const weights = split(typoLines.find((l) => l.startsWith('weights=')))[1]
  .split(',')
  .map((p) => p.split(':'));
const typography = [];
const textStyles = [];
const GROUP_LABEL = { display: 'Display', heading: 'Heading', title: 'Title', body: 'Body', caption: 'Caption' };
const WEIGHT_LABEL = { reg: 'Regular', med: 'Medium', semi: 'SemiBold', bold: 'Bold' };
const resolveModes = (list) => {
  const parts = list.split(',').map((s) => 'base/' + s.trim());
  const filled = parts.length === 1 ? [parts[0], parts[0], parts[0]] : parts;
  return Object.fromEntries(
    MODES.map((m, i) => {
      const t = byName.get(filled[i]);
      if (!t) throw new Error('Typography: missing ' + filled[i]);
      return [m, { alias: t.name, value: t.value }];
    }),
  );
};
for (const l of typoLines) {
  if (l.startsWith('weights=')) continue;
  const [n, v] = split(l);
  if (n === 'family/primary') {
    typography.push({ name: 'typography/family/primary', type: 'fontFamily', modes: resolveModes(v) });
    continue;
  }
  const [group, code] = n.split('/');
  const [size, lh] = v.split('|');
  for (const [w, wAlias] of weights) {
    const stem = `typography/${group}/${code}-${w}`;
    typography.push({ name: stem + '/size', type: 'number', modes: resolveModes(size) });
    typography.push({ name: stem + '/line-height', type: 'number', modes: resolveModes(lh) });
    typography.push({ name: stem + '/font-weight', type: 'fontWeight', modes: resolveModes(wAlias) });
    const lhModes = resolveModes(lh);
    textStyles.push({
      name: `${GROUP_LABEL[group]}/${code.toUpperCase()} ${WEIGHT_LABEL[w]}`,
      token: `${group}/${code}-${w}`,
      group: GROUP_LABEL[group],
      size: byName.get('base/' + size.trim()).value,
      weight: WEIGHT_NUM[byName.get('base/' + wAlias).value],
      weightName: WEIGHT_LABEL[w],
      lineHeight: Object.fromEntries(MODES.map((m) => [m, lhModes[m].value])),
    });
  }
}

// ---------- Component ----------
const component = read('component.txt').map((l) => {
  const [n, a] = split(l);
  const alias = a.startsWith('s:') ? 'semantic/' + a.slice(2) : 'semantic/color/' + a;
  const target = byName.get(alias);
  if (!target) throw new Error(`Component ${n}: missing ${alias}`);
  return { name: 'component/' + n, type: target.type, alias, value: target.value, component: n.split('/')[0] };
});

// ---------- JSON for the docs ----------
const json = { source: { fileKey: '7z6AKA7oBhpEJ8BRYhl19m', exported: '2026-12-18' }, base, semantic, typography, component, textStyles };
write('src/data/tokens.json', JSON.stringify(json, null, 1));

// ---------- CSS ----------
const cssName = (n) => '--' + n.replace(/\//g, '-').toLowerCase();
const cssRaw = (t) => {
  if (t.type === 'color') return t.value;
  if (t.type === 'number') return t.value + 'px';
  if (t.type === 'fontWeight') return String(WEIGHT_NUM[t.value]);
  return `'${t.value}'${FAMILY_FALLBACK}`;
};
let css = `/* Gullak Grow design tokens. Generated from Figma by scripts/build-tokens.mjs. Do not edit by hand. */\n`;
css += `/* Chain: component → semantic → base. Typography switches with the lang attribute (en, hi, mr). */\n:root {\n`;
css += `  /* Base: raw values */\n` + base.map((t) => `  ${cssName(t.name)}: ${cssRaw(t)};`).join('\n') + '\n';
css += `  /* Semantic: purpose */\n` + semantic.map((t) => `  ${cssName(t.name)}: var(${cssName(t.alias)});`).join('\n') + '\n';
css +=
  `  /* Typography (english) */\n` +
  typography.map((t) => `  ${cssName(t.name)}: var(${cssName(t.modes.english.alias)});`).join('\n') +
  '\n';
css += `  /* Component */\n` + component.map((t) => `  ${cssName(t.name)}: var(${cssName(t.alias)});`).join('\n') + '\n}\n';
for (const [mode, sel] of [
  ['hindi', ':lang(hi)'],
  ['marathi', ':lang(mr)'],
]) {
  const diff = typography.filter((t) => t.modes[mode].alias !== t.modes.english.alias);
  css += `\n/* Typography (${mode}) */\n${sel} {\n` + diff.map((t) => `  ${cssName(t.name)}: var(${cssName(t.modes[mode].alias)});`).join('\n') + '\n}\n';
}
// One class per Figma text style, e.g. .gg-text-body-b16-reg
css += `\n/* Text styles (one per Figma text style) */\n`;
for (const s of textStyles) {
  const v = (p) => `var(--typography-${s.token.replace('/', '-')}-${p})`;
  css += `.gg-text-${s.token.replace('/', '-')} { font-family: var(--typography-family-primary); font-size: ${v('size')}; line-height: ${v('line-height')}; font-weight: ${v('font-weight')}; }\n`;
}
write('src/styles/tokens.css', css);
write('public/downloads/tokens.css', css);
write('public/downloads/tokens.json', JSON.stringify(json, null, 2));

// ---------- Dart ----------
const camel = (n) =>
  n
    .replace(/^(base|semantic|component)\//, '')
    .replace(/-(\d)/g, 'Minus$1')
    .split(/[/\-\s]+/)
    .filter(Boolean)
    .map((p, i) => (i === 0 ? p.toLowerCase() : p[0].toUpperCase() + p.slice(1).toLowerCase()))
    .join('')
    .replace(/^(\d)/, 'n$1');
const dartRaw = (t) => {
  if (t.type === 'color') return `Color(0xFF${t.value.slice(1)})`;
  if (t.type === 'number') return `${t.value}.0`;
  if (t.type === 'fontWeight') return `FontWeight.w${WEIGHT_NUM[t.value]}`;
  return `'${t.value}'`;
};
const dartType = { color: 'Color', number: 'double', fontWeight: 'FontWeight', fontFamily: 'String' };
const cls = { base: 'GgBase', semantic: 'GgSemantic', component: 'GgComponent' };
const ref = (alias) => `${cls[alias.split('/')[0]]}.${camel(alias)}`;
let dart = `// Gullak Grow design tokens. Generated from Figma by website/scripts/build-tokens.mjs. Do not edit by hand.
// Chain: GgComponent → GgSemantic → GgBase. Text styles switch font family and line height by GgLang.
// ignore_for_file: constant_identifier_names
import 'package:flutter/widgets.dart';

/// Language modes from the Figma Typography collection.
enum GgLang { english, hindi, marathi }

/// Raw values. Do not use these in widgets; use [GgSemantic] or [GgComponent].
abstract final class GgBase {
${base.map((t) => `  static const ${dartType[t.type]} ${camel(t.name)} = ${dartRaw(t)};`).join('\n')}
}

/// Purpose tokens. Screens and layouts use these.
abstract final class GgSemantic {
${semantic.map((t) => `  static const ${dartType[t.type]} ${camel(t.name)} = ${ref(t.alias)};`).join('\n')}
}

/// Per-component tokens. Component widgets use only these.
abstract final class GgComponent {
${component.map((t) => `  static const ${dartType[t.type]} ${camel(t.name)} = ${ref(t.alias)};`).join('\n')}
}

/// The ${textStyles.length} Figma text styles. Pass the language to get the right font and line height.
abstract final class GgTextStyles {
  static String family(GgLang lang) => lang == GgLang.english ? GgBase.fontFamilyLatin : GgBase.fontFamilyDevanagari;

  static TextStyle _s(double size, double lineHeight, FontWeight weight, GgLang lang) =>
      TextStyle(fontFamily: family(lang), fontSize: size, height: lineHeight / size, fontWeight: weight, leadingDistribution: TextLeadingDistribution.even);

${textStyles
  .map((s) => {
    const fn = camel(s.token.replace('/', '-'));
    const lh = `lang == GgLang.english ? ${s.lineHeight.english}.0 : ${s.lineHeight.hindi}.0`;
    return `  /// ${s.name}\n  static TextStyle ${fn}([GgLang lang = GgLang.english]) => _s(${s.size}.0, ${lh}, FontWeight.w${s.weight}, lang);`;
  })
  .join('\n')}
}
`;
write('flutter/lib/src/gg_tokens.dart', dart);
write('public/downloads/gg_tokens.dart', dart);

console.log(
  `tokens: base ${base.length}, semantic ${semantic.length}, typography ${typography.length}, component ${component.length}, text styles ${textStyles.length}`,
);

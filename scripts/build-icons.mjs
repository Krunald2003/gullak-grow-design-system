// Splits the exported Figma "Icons" frame (figma-raw/icons-frame.svg) into one 24×24 icon each,
// and copies the logo artwork. Colours become currentColor so icons take the text colour.
//   src/data/icons.json            – { name: "<path …/>" } used by the React <Icon>
//   flutter/lib/src/gg_icons.dart  – the same paths as SVG strings for flutter_svg
//   public/icons/<name>.svg        – downloadable files
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svg = fs.readFileSync(path.join(root, 'figma-raw/icons-frame.svg'), 'utf8');

// Icon cells in the frame: 24px icons, columns every 48px from x=24, rows every 48px from y=24.
const icons = {};
const re = /<g id="icon\/([^"]+)">([\s\S]*?)<\/g>/g;
let m;
while ((m = re.exec(svg))) {
  const [, name, body] = m;
  const first = body.match(/d="M\s*([\d.]+)[ ,]([\d.]+)/);
  if (!first) throw new Error('No path in icon ' + name);
  const x = Math.round((Number(first[1]) - 36) / 48) * 48 + 24;
  const y = Math.round((Number(first[2]) - 36) / 48) * 48 + 24;
  const inner = body
    .replace(/ id="[^"]*"/g, '')
    .replace(/(fill|stroke)="#[0-9A-Fa-f]{6}"/g, '$1="currentColor"')
    .replace(/\s+/g, ' ')
    .trim();
  icons[name] = `<g transform="translate(${-x} ${-y})">${inner}</g>`;
}
const names = Object.keys(icons);
if (names.length < 60) throw new Error('Expected ~61 icons, found ' + names.length);

fs.mkdirSync(path.join(root, 'public/icons'), { recursive: true });
for (const n of names) {
  fs.writeFileSync(
    path.join(root, 'public/icons', n + '.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">${icons[n]}</svg>\n`,
  );
}
fs.writeFileSync(path.join(root, 'src/data/icons.json'), JSON.stringify(icons));

const dart = `// Gullak Grow icons (${names.length}). Generated from Figma by website/scripts/build-icons.mjs. Do not edit by hand.
// Each value is a 24×24 SVG that uses currentColor; GgIcon swaps it for the colour you pass.
abstract final class GgIcons {
${names.map((n) => `  static const String ${n.replace(/-(\w)/g, (_, c) => c.toUpperCase())} = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">${icons[n].replace(/'/g, "\\'")}</svg>';`).join('\n')}

  static const Map<String, String> all = {
${names.map((n) => `    '${n}': ${n.replace(/-(\w)/g, (_, c) => c.toUpperCase())},`).join('\n')}
  };
}
`;
fs.writeFileSync(path.join(root, 'flutter/lib/src/gg_icons.dart'), dart);

// Logo: drop the grey export background, keep the artwork colours (component/logo/* tokens).
for (const [file, out] of [
  ['logo-normal.svg', 'logo.svg'],
  ['logo-mascot.svg', 'logo-mascot.svg'],
]) {
  const raw = fs.readFileSync(path.join(root, 'figma-raw', file), 'utf8').replace(/<rect[^>]*fill="#E5E5E5"\/>\s*/, '');
  fs.writeFileSync(path.join(root, 'public', out), raw);
  fs.mkdirSync(path.join(root, 'flutter/assets'), { recursive: true });
  fs.writeFileSync(path.join(root, 'flutter/assets', out), raw);
}
fs.copyFileSync(path.join(root, 'public/logo-mascot.svg'), path.join(root, 'public/favicon.svg'));
console.log(`icons: ${names.length}, logo: 2`);

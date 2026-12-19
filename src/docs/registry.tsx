import { useState, type ReactNode } from 'react';
import {
  Button, InputBoxText, InputBoxMasked, InputBoxDate, InputBoxDropdown, MobileInput, Checkbox, RadioOption,
  LanguageDropdown, SearchBar, GullakCard, SectionHeader, GoalCard, IdeaTile, FundRow, TrustNote, BottomNav, Logo,
  StatusBar, NavBar, type IconName,
} from '../ds';
import type { Language } from '../ds/LanguageDropdown';
import type { Control, Values } from './Playground';
import { q } from './Playground';

import buttonTsx from '../ds/Button.tsx?raw';
import buttonCss from '../ds/Button.css?raw';
import inputTsx from '../ds/InputBox.tsx?raw';
import inputCss from '../ds/InputBox.css?raw';
import mobileTsx from '../ds/MobileInput.tsx?raw';
import mobileCss from '../ds/MobileInput.css?raw';
import checkboxTsx from '../ds/Checkbox.tsx?raw';
import checkboxCss from '../ds/Checkbox.css?raw';
import radioTsx from '../ds/RadioOption.tsx?raw';
import radioCss from '../ds/RadioOption.css?raw';
import langTsx from '../ds/LanguageDropdown.tsx?raw';
import langCss from '../ds/LanguageDropdown.css?raw';
import searchTsx from '../ds/SearchBar.tsx?raw';
import searchCss from '../ds/SearchBar.css?raw';
import homeTsx from '../ds/HomeCards.tsx?raw';
import homeCss from '../ds/HomeCards.css?raw';
import navTsx from '../ds/BottomNav.tsx?raw';
import navCss from '../ds/BottomNav.css?raw';
import logoTsx from '../ds/Logo.tsx?raw';
import logoCss from '../ds/Logo.css?raw';
import barsTsx from '../ds/SystemBars.tsx?raw';
import barsCss from '../ds/SystemBars.css?raw';
import iconTsx from '../ds/Icon.tsx?raw';
import dButton from '../../flutter/lib/src/widgets/gg_button.dart?raw';
import dFields from '../../flutter/lib/src/widgets/gg_fields.dart?raw';
import dSelection from '../../flutter/lib/src/widgets/gg_selection.dart?raw';
import dHome from '../../flutter/lib/src/widgets/gg_home.dart?raw';
import dLogo from '../../flutter/lib/src/widgets/gg_logo.dart?raw';
import dIcon from '../../flutter/lib/src/widgets/gg_icon.dart?raw';

export interface Source { label: string; code: string; lang: string; file: string }
export interface ComponentDoc {
  id: string;
  title: string;
  figma: string;
  group: 'Actions' | 'Forms' | 'Home' | 'Brand & system';
  summary: string;
  tokenPrefixes: string[];
  playground: { controls: Control[]; render: (v: Values) => ReactNode; snippet: (v: Values) => { react: string; flutter: string }; dark?: boolean };
  states: { label: string; node: ReactNode }[];
  props: [name: string, type: string, def: string, desc: string][];
  sources: Source[];
  usage: { do: string[]; dont: string[] };
  a11y: string[];
}

const src = (file: string, code: string, lang = file.endsWith('.css') ? 'css' : file.endsWith('.dart') ? 'dart' : 'tsx'): Source => ({
  label: file.endsWith('.dart') ? `Flutter · ${file}` : file.endsWith('.css') ? `CSS · ${file}` : `React · ${file}`,
  code,
  lang,
  file,
});
const iconSrc = [src('Icon.tsx', iconTsx), src('gg_icon.dart', dIcon)];
const dartEnum = (s: string) => s.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
const toneDart = (t: string) => (t === 'default' ? 'normal' : t);
const ICON_OPTS = ['none', 'chevron-right', 'forward', 'plus', 'download', 'share', 'rupee', 'search', 'filter'];

/* Controlled demos need local state. */
function LangDemo({ start = 'en' as Language['code'], open = false }) {
  const [v, setV] = useState<Language['code']>(start);
  return <LanguageDropdown value={v} onChange={setV} defaultOpen={open} />;
}
function NavDemo({ start = 'home' }) {
  const [v, setV] = useState(start);
  return <BottomNav active={v} onChange={setV} />;
}
function RadioDemo() {
  const [v, setV] = useState('mr');
  return (
    <div role="radiogroup" aria-label="App language" style={{ display: 'grid', gap: 8 }}>
      {[['en', 'English'], ['hi', 'हिंदी'], ['mr', 'मराठी']].map(([k, l]) => (
        <RadioOption key={k} name="demo-lang" label={l} value={k} checked={v === k} onChange={() => setV(k)} />
      ))}
    </div>
  );
}
function CheckDemo({ error = false, disabled = false, label }: { error?: boolean; disabled?: boolean; label: string }) {
  const [c, setC] = useState(false);
  return <Checkbox label={label} checked={c} onChange={(e) => setC(e.target.checked)} disabled={disabled} error={error && !c ? 'Please accept to continue' : undefined} />;
}
function MobileDemo(p: { error?: string; success?: string; disabled?: boolean; value?: string }) {
  const [v, setV] = useState(p.value ?? '');
  return <MobileInput value={v} onChange={(e) => setV(e.target.value)} error={p.error} success={p.success} disabled={p.disabled} />;
}

const STATES = ['Default', 'Pressed (hold to see)', 'Disabled', 'Loading'];

export const DOCS: ComponentDoc[] = [
  {
    id: 'button',
    title: 'Button',
    figma: 'button',
    group: 'Actions',
    summary: 'Starts an action. One primary button per screen; secondary and tertiary for the other choices, link for inline actions, chip for filters, icon-only for toolbar actions.',
    tokenPrefixes: ['button'],
    playground: {
      controls: [
        { key: 'variant', label: 'Type', type: 'select', options: ['primary', 'secondary', 'tertiary', 'link', 'chip', 'icon-only'], default: 'primary' },
        { key: 'size', label: 'Size', type: 'select', options: ['large', 'medium'], default: 'large' },
        { key: 'tone', label: 'Tone', type: 'select', options: ['default', 'success', 'danger', 'caution'], default: 'default' },
        { key: 'label', label: 'Label', type: 'text', default: 'Start SIP' },
        { key: 'trailing', label: 'Trailing icon', type: 'select', options: ICON_OPTS, default: 'none' },
        { key: 'loading', label: 'Loading', type: 'boolean', default: false },
        { key: 'disabled', label: 'Disabled', type: 'boolean', default: false },
        { key: 'selected', label: 'Selected (chip)', type: 'boolean', default: false },
      ],
      render: (v) => (
        <Button
          variant={v.variant as 'primary'}
          size={v.size as 'large'}
          tone={v.tone as 'default'}
          label={v.variant === 'icon-only' ? undefined : (v.label as string)}
          icon={v.variant === 'icon-only' ? 'share' : undefined}
          aria-label={v.variant === 'icon-only' ? 'Share' : undefined}
          trailingIcon={v.trailing === 'none' ? undefined : (v.trailing as IconName)}
          loading={v.loading as boolean}
          disabled={v.disabled as boolean}
          selected={v.selected as boolean}
        />
      ),
      snippet: (v) => {
        const io = v.variant === 'icon-only';
        const r = [
          `<Button`,
          `  variant="${v.variant}"`,
          v.size !== 'large' && `  size="${v.size}"`,
          v.tone !== 'default' && `  tone="${v.tone}"`,
          io ? `  icon="share"\n  aria-label="Share"` : `  label=${JSON.stringify(v.label)}`,
          v.trailing !== 'none' && !io && `  trailingIcon="${v.trailing}"`,
          v.loading && `  loading`,
          v.disabled && `  disabled`,
          v.variant === 'chip' && v.selected && `  selected`,
          `  onClick={startSip}`,
          `/>`,
        ];
        const f = [
          `GgButton(`,
          `  variant: GgButtonVariant.${dartEnum(v.variant as string)},`,
          v.size !== 'large' && `  size: GgButtonSize.${v.size},`,
          v.tone !== 'default' && `  tone: GgButtonTone.${toneDart(v.tone as string)},`,
          io ? `  icon: 'share',\n  semanticLabel: 'Share',` : `  label: ${q(v.label as string)},`,
          v.trailing !== 'none' && !io && `  trailingIcon: ${q(v.trailing as string)},`,
          v.loading && `  loading: true,`,
          v.variant === 'chip' && v.selected && `  selected: true,`,
          `  onPressed: ${v.disabled ? 'null, // disabled' : 'startSip'},`,
          `)`,
        ];
        return { react: r.filter(Boolean).join('\n'), flutter: f.filter(Boolean).join('\n') };
      },
    },
    states: [
      ...(['primary', 'secondary', 'tertiary'] as const).flatMap((t) =>
        STATES.map((s) => ({
          label: `${t} · ${s}`,
          node: <Button variant={t} label="Continue" disabled={s === 'Disabled'} loading={s === 'Loading'} />,
        })),
      ),
      ...(['success', 'danger', 'caution'] as const).map((t) => ({ label: `primary · ${t}`, node: <Button tone={t} label={t === 'danger' ? 'Stop SIP' : t === 'success' ? 'Done' : 'Review'} /> })),
      { label: 'link', node: <Button variant="link" label="See all" trailingIcon="chevron-right" /> },
      { label: 'chip · not selected / selected', node: <div style={{ display: 'flex', gap: 8 }}><Button variant="chip" label="Equity" /><Button variant="chip" label="Debt" selected /></div> },
      { label: 'icon-only · large / medium', node: <div style={{ display: 'flex', gap: 8 }}><Button variant="icon-only" icon="share" aria-label="Share" /><Button variant="icon-only" size="medium" icon="bell" aria-label="Notifications" /></div> },
    ],
    props: [
      ['variant', "'primary' | 'secondary' | 'tertiary' | 'link' | 'chip' | 'icon-only'", "'primary'", 'Visual type'],
      ['size', "'large' | 'medium'", "'large'", 'Large 52 tall (chip / icon 48), medium 44 (chip / icon 40)'],
      ['tone', "'default' | 'success' | 'danger' | 'caution'", "'default'", 'Status colour for primary, secondary, tertiary and icon-only'],
      ['label', 'string', '—', 'Button text. Keep it a verb: "Start SIP", not "OK"'],
      ['leadingIcon / trailingIcon', 'IconName', '—', 'Icon before / after the label (20px)'],
      ['icon', 'IconName', '—', 'Icon-only buttons. Pass aria-label too'],
      ['loading', 'boolean', 'false', 'Shows the loader after the label and blocks clicks'],
      ['selected', 'boolean', 'false', 'Chip only'],
      ['fullWidth', 'boolean', 'true for large primary/secondary/tertiary', 'Stretch to the container'],
      ['disabled', 'boolean', 'false', 'Native disabled. Flutter: onPressed: null'],
    ],
    sources: [src('Button.tsx', buttonTsx), src('Button.css', buttonCss), src('gg_button.dart', dButton), ...iconSrc],
    usage: {
      do: ['One primary button per screen, at the bottom, full width.', 'Use danger only for money-moving or irreversible actions (Stop SIP, Withdraw).', 'Show loading while the request runs instead of disabling.'],
      dont: ['Don\'t put two primary buttons side by side.', 'Don\'t use link buttons for the main action.', 'Don\'t write labels longer than 3 words.'],
    },
    a11y: ['Minimum touch target is 48 × 48; medium buttons need 2px space around them.', 'Icon-only buttons must have aria-label (Flutter: semanticLabel).', 'Loading sets aria-busy; chips expose aria-pressed.', 'Pressed uses the :active state, so keyboard and touch both get feedback.'],
  },
  {
    id: 'input-box',
    title: 'Input box',
    figma: 'input-box-text · input-box-masked · input-box-date · input-box-dropdown',
    group: 'Forms',
    summary: 'Four field kinds with the same shell: label, 52 tall bordered field, helper or error line. Each kind has its own component/input-box-<kind>/* tokens.',
    tokenPrefixes: ['input-box-text', 'input-box-masked', 'input-box-date', 'input-box-dropdown'],
    playground: {
      controls: [
        { key: 'kind', label: 'Kind', type: 'select', options: ['text', 'masked', 'date', 'dropdown'], default: 'text' },
        { key: 'label', label: 'Label', type: 'text', default: 'Full name (as on PAN)' },
        { key: 'helper', label: 'Helper', type: 'text', default: 'Use the name printed on your PAN card' },
        { key: 'error', label: 'Error', type: 'boolean', default: false },
        { key: 'disabled', label: 'Disabled', type: 'boolean', default: false },
      ],
      render: (v) => {
        const p = { label: v.label as string, helperText: v.helper as string, error: v.error ? 'This field is required' : undefined, disabled: v.disabled as boolean };
        if (v.kind === 'masked') return <InputBoxMasked {...p} placeholder="XXXX XXXX 1234" inputMode="numeric" />;
        if (v.kind === 'date') return <InputBoxDate {...p} />;
        if (v.kind === 'dropdown') return <InputBoxDropdown {...p} options={[{ value: 'salaried', label: 'Salaried' }, { value: 'self', label: 'Self-employed' }, { value: 'student', label: 'Student' }]} />;
        return <InputBoxText {...p} placeholder="Asha Patil" />;
      },
      snippet: (v) => {
        const C = { text: 'InputBoxText', masked: 'InputBoxMasked', date: 'InputBoxDate', dropdown: 'InputBoxDropdown' }[v.kind as 'text'];
        const F = { text: 'GgInputBoxText', masked: 'GgInputBoxMasked', date: 'GgInputBoxDate', dropdown: 'GgInputBoxDropdown<String>' }[v.kind as 'text'];
        const extraR = v.kind === 'dropdown' ? `\n  options={[{ value: 'salaried', label: 'Salaried' }, { value: 'self', label: 'Self-employed' }]}` : v.kind === 'date' ? '' : `\n  placeholder="Asha Patil"`;
        const extraF = v.kind === 'dropdown' ? `\n  options: {'salaried': 'Salaried', 'self': 'Self-employed'},\n  value: occupation,\n  onChanged: (v) => setState(() => occupation = v),` : v.kind === 'date' ? `\n  value: dob,\n  onChanged: (d) => setState(() => dob = d),` : `\n  hint: 'Asha Patil',\n  controller: nameController,`;
        return {
          react: `<${C}\n  label=${JSON.stringify(v.label)}\n  helperText=${JSON.stringify(v.helper)}${v.error ? `\n  error="This field is required"` : ''}${v.disabled ? '\n  disabled' : ''}${extraR}\n/>`,
          flutter: `${F}(\n  label: ${q(v.label as string)},\n  helperText: ${q(v.helper as string)},${v.error ? `\n  error: 'This field is required',` : ''}${v.disabled ? '\n  enabled: false,' : ''}${extraF}\n)`,
        };
      },
    },
    states: [
      { label: 'text · default', node: <InputBoxText label="Full name" placeholder="Asha Patil" /> },
      { label: 'text · filled', node: <InputBoxText label="PAN" defaultValue="ABCPA1234X" /> },
      { label: 'text · error', node: <InputBoxText label="PAN" defaultValue="ABCP" error="Enter a valid 10-character PAN" /> },
      { label: 'text · disabled', node: <InputBoxText label="Name from PAN" defaultValue="Asha Patil" disabled /> },
      { label: 'masked', node: <InputBoxMasked label="Aadhaar number" defaultValue="123456781234" helperText="Only the last 4 digits are stored" /> },
      { label: 'date', node: <InputBoxDate label="Date of birth" /> },
      { label: 'dropdown · error empty', node: <InputBoxDropdown label="Occupation" options={[{ value: 'a', label: 'Salaried' }]} error="Choose your occupation" /> },
    ],
    props: [
      ['label', 'string', '—', 'Text above the field'],
      ['helperText', 'string', '—', 'Hint under the field. Replaced by error when present'],
      ['error', 'string', '—', 'Error message; turns the border and helper red. Covers Error and Error empty'],
      ['leadingIcon', 'IconName', '—', 'Optional 20px icon inside the field'],
      ['disabled', 'boolean', 'false', 'Read-only grey field. Flutter: enabled: false'],
      ['options', 'DropdownOption[]', '—', 'Dropdown only'],
      ['defaultShown', 'boolean', 'false', 'Masked only: start with the value visible'],
      ['…input props', 'InputHTMLAttributes', '', 'value, onChange, placeholder, inputMode and the rest pass to the native control'],
    ],
    sources: [src('InputBox.tsx', inputTsx), src('InputBox.css', inputCss), src('gg_fields.dart', dFields)],
    usage: {
      do: ['Pick the kind by data: masked for Aadhaar / OTP / account numbers, date for DOB, dropdown for fewer than ~10 choices.', 'Say how to fix it in the error: "Enter a valid 10-character PAN".', 'Use sample data in designs, never real PAN or Aadhaar.'],
      dont: ['Don\'t use placeholder text as the label.', 'Don\'t show an error before the user leaves the field.', 'Don\'t use dropdown for yes / no; use radio options.'],
    },
    a11y: ['Label is a real <label for>; helper and error are linked with aria-describedby.', 'Error sets aria-invalid and the message is announced.', 'The eye toggle in masked fields is a button labelled Show / Hide.', 'Date uses the native picker so TalkBack works.'],
  },
  {
    id: 'mobile-input',
    title: 'Mobile input',
    figma: 'mobile-input',
    group: 'Forms',
    summary: 'Indian mobile number with a fixed +91 prefix. Formats as "98765 43210" while typing and shows an inline error or success line.',
    tokenPrefixes: ['mobile-input'],
    playground: {
      controls: [
        { key: 'state', label: 'State', type: 'select', options: ['default', 'error', 'success', 'disabled'], default: 'default' },
        { key: 'message', label: 'Message', type: 'text', default: 'Enter a 10-digit mobile number' },
      ],
      render: (v) => <MobileDemo key={v.state as string} error={v.state === 'error' ? (v.message as string) : undefined} success={v.state === 'success' ? (v.message as string) : undefined} disabled={v.state === 'disabled'} value={v.state === 'default' ? '' : '98765 43210'} />,
      snippet: (v) => ({
        react: `<MobileInput\n  value={mobile}\n  onChange={(e) => setMobile(e.target.value)}${v.state === 'error' ? `\n  error=${JSON.stringify(v.message)}` : ''}${v.state === 'success' ? `\n  success=${JSON.stringify(v.message)}` : ''}${v.state === 'disabled' ? '\n  disabled' : ''}\n/>`,
        flutter: `GgMobileInput(\n  controller: mobileController,\n  onChanged: (digits) => mobile = digits,${v.state === 'error' ? `\n  error: ${q(v.message as string)},` : ''}${v.state === 'success' ? `\n  success: ${q(v.message as string)},` : ''}${v.state === 'disabled' ? '\n  enabled: false,' : ''}\n)`,
      }),
    },
    states: [
      { label: 'default', node: <MobileDemo /> },
      { label: 'filled', node: <MobileDemo value="98765 43210" /> },
      { label: 'error', node: <MobileDemo value="98765" error="Enter a 10-digit mobile number" /> },
      { label: 'success', node: <MobileDemo value="98765 43210" success="Number verified" /> },
      { label: 'disabled', node: <MobileDemo value="98765 43210" disabled /> },
    ],
    props: [
      ['value / onChange', 'string / ChangeEventHandler', '—', 'Controlled value, already formatted. Strip the space before sending'],
      ['error', 'string', '—', 'Red border, value and alert line'],
      ['success', 'string', '—', 'Green border and success line (after OTP verify)'],
      ['label', 'string', "'Mobile number'", 'Not shown; read by screen readers with "India +91"'],
      ['disabled', 'boolean', 'false', 'Greys out the prefix and value'],
    ],
    sources: [src('MobileInput.tsx', mobileTsx), src('MobileInput.css', mobileCss), src('gg_fields.dart', dFields)],
    usage: {
      do: ['Use on login and OTP screens; the screen title asks the question.', 'Open the numeric keypad (inputMode numeric / TextInputType.phone).'],
      dont: ['Don\'t let users type +91 or a leading 0.', 'Don\'t mark success before the OTP is verified.'],
    },
    a11y: ['Accessible name is "Mobile number, India +91".', 'Error messages use role="alert"; success uses role="status".', 'Icon next to the message is decorative; the text carries the meaning.'],
  },
  {
    id: 'checkbox',
    title: 'Checkbox',
    figma: 'checkbox',
    group: 'Forms',
    summary: 'A 20px box in a 48 tall row for consent and agreement lines. The whole row is the tap target.',
    tokenPrefixes: ['checkbox'],
    playground: {
      controls: [
        { key: 'label', label: 'Label', type: 'text', default: 'I agree to the terms and the KYC declaration' },
        { key: 'error', label: 'Error (until checked)', type: 'boolean', default: false },
        { key: 'disabled', label: 'Disabled', type: 'boolean', default: false },
      ],
      render: (v) => <CheckDemo key={`${v.error}${v.disabled}`} label={v.label as string} error={v.error as boolean} disabled={v.disabled as boolean} />,
      snippet: (v) => ({
        react: `<Checkbox\n  label=${JSON.stringify(v.label)}\n  checked={agreed}\n  onChange={(e) => setAgreed(e.target.checked)}${v.error ? `\n  error={!agreed ? 'Please accept to continue' : undefined}` : ''}${v.disabled ? '\n  disabled' : ''}\n/>`,
        flutter: `GgCheckbox(\n  label: ${q(v.label as string)},\n  value: agreed,\n  onChanged: ${v.disabled ? 'null' : '(v) => setState(() => agreed = v)'},${v.error ? `\n  error: agreed ? null : 'Please accept to continue',` : ''}\n)`,
      }),
    },
    states: [
      { label: 'unchecked', node: <Checkbox label="Send me SIP reminders" /> },
      { label: 'checked', node: <Checkbox label="Send me SIP reminders" defaultChecked /> },
      { label: 'error', node: <Checkbox label="I agree to the terms" error="Please accept to continue" /> },
      { label: 'disabled', node: <Checkbox label="I am an Indian resident" defaultChecked disabled /> },
    ],
    props: [
      ['label', 'string', '—', 'Line next to the box (B16 Regular)'],
      ['error', 'string', '—', 'Red box border and message under the label'],
      ['checked / defaultChecked / onChange', 'native', '', 'Same as <input type="checkbox">'],
      ['disabled', 'boolean', 'false', 'Flutter: onChanged: null'],
    ],
    sources: [src('Checkbox.tsx', checkboxTsx), src('Checkbox.css', checkboxCss), src('gg_selection.dart', dSelection)],
    usage: { do: ['Use for independent yes / no choices and consent.', 'Write the label as a statement the user agrees to.'], dont: ['Don\'t pre-tick consent boxes.', 'Don\'t use a checkbox for one-of-many choices; use radio options.'] },
    a11y: ['Native checkbox inside a label, so the whole row toggles.', 'Error text is linked with aria-describedby and sets aria-invalid.', 'Focus ring shows on keyboard focus only.'],
  },
  {
    id: 'radio-option',
    title: 'Radio option',
    figma: 'radio-option (+ _radio)',
    group: 'Forms',
    summary: 'A full-width selectable row for one-of-many choices, like the app language. Uses the supporting _radio ring and dot.',
    tokenPrefixes: ['radio-option', 'radio-ring', 'radio-dot'],
    playground: {
      controls: [{ key: 'label', label: 'Question', type: 'text', default: 'App language' }],
      render: () => <RadioDemo />,
      snippet: (v) => ({
        react: `<div role="radiogroup" aria-label=${JSON.stringify(v.label)}>\n  {languages.map((l) => (\n    <RadioOption\n      key={l.code}\n      name="language"\n      label={l.native}\n      value={l.code}\n      checked={lang === l.code}\n      onChange={() => setLang(l.code)}\n    />\n  ))}\n</div>`,
        flutter: `Column(children: [\n  for (final l in ggLanguages)\n    GgRadioOption<String>(\n      value: l.code,\n      groupValue: lang,\n      label: l.native,\n      lang: l.lang,\n      onChanged: (v) => setState(() => lang = v),\n    ),\n])`,
      }),
    },
    states: [
      { label: 'default', node: <RadioOption name="s1" label="English" /> },
      { label: 'selected', node: <RadioOption name="s2" label="मराठी" defaultChecked /> },
    ],
    props: [
      ['label', 'string', '—', 'Option text (C14 SemiBold)'],
      ['name', 'string', '—', 'Group name shared by every option of one question'],
      ['checked / value / onChange', 'native', '', 'Same as <input type="radio">'],
    ],
    sources: [src('RadioOption.tsx', radioTsx), src('RadioOption.css', radioCss), src('gg_selection.dart', dSelection)],
    usage: { do: ['Use for 2–5 visible choices.', 'Wrap options in role="radiogroup" with a label.'], dont: ['Don\'t use for more than ~6 options; use input-box-dropdown.', 'Don\'t start with nothing selected when there is a sensible default.'] },
    a11y: ['Native radio inputs: arrow keys move between options.', 'Selected state is not colour-only: the dot and the border both change.'],
  },
  {
    id: 'language-dropdown',
    title: 'Language dropdown',
    figma: 'language-dropdown',
    group: 'Forms',
    summary: 'Globe trigger in the top bar that shows the current language. The menu lists each language in its own script, with the English name in grey.',
    tokenPrefixes: ['language-dropdown'],
    playground: {
      controls: [{ key: 'open', label: 'Start open', type: 'boolean', default: false }],
      render: (v) => <div style={{ minHeight: v.open ? 220 : 60 }}><LangDemo key={String(v.open)} open={v.open as boolean} /></div>,
      snippet: () => ({
        react: `<LanguageDropdown value={lang} onChange={setLang} />`,
        flutter: `GgLanguageDropdown(\n  value: lang,\n  onChanged: (code) => setState(() => lang = code),\n)`,
      }),
    },
    states: [
      { label: 'closed · English', node: <LangDemo /> },
      { label: 'closed · हिंदी', node: <LangDemo start="hi" /> },
    ],
    props: [
      ['value', "'en' | 'hi' | 'mr'", '—', 'Current language code'],
      ['onChange', '(code) => void', '—', 'Called with the picked code'],
      ['languages', 'Language[]', 'LANGUAGES', 'Override the list'],
      ['defaultOpen', 'boolean', 'false', 'Start open (Figma State=Open)'],
    ],
    sources: [src('LanguageDropdown.tsx', langTsx), src('LanguageDropdown.css', langCss), src('gg_selection.dart', dSelection)],
    usage: { do: ['Show it on onboarding and in the top bar of Profile.', 'Write each language in its own script.'], dont: ['Don\'t translate the language names into the current UI language.'] },
    a11y: ['Trigger has aria-haspopup="listbox" and aria-expanded.', 'Arrow keys move, Enter picks, Esc closes; click outside closes.', 'Each name has its lang attribute so screen readers use the right voice.'],
  },
  {
    id: 'search-bar',
    title: 'Search bar',
    figma: 'search-bar',
    group: 'Home',
    summary: 'Pill-shaped search entry on Home. It is a button: tapping it opens the fund search screen, where typing happens.',
    tokenPrefixes: ['search-bar'],
    playground: {
      controls: [{ key: 'placeholder', label: 'Placeholder', type: 'text', default: 'Search funds, e.g. index fund' }],
      render: (v) => <SearchBar placeholder={v.placeholder as string} onClick={() => alert('Open search screen')} />,
      snippet: (v) => ({
        react: `<SearchBar placeholder=${JSON.stringify(v.placeholder)} onClick={() => navigate('/search')} />`,
        flutter: `GgSearchBar(\n  placeholder: ${q(v.placeholder as string)},\n  onTap: () => Navigator.pushNamed(context, '/search'),\n)`,
      }),
    },
    states: [{ label: 'default', node: <SearchBar /> }],
    props: [['placeholder', 'string', "'Search funds, e.g. index fund'", 'Hint text'], ['onClick', '() => void', '—', 'Open the search screen']],
    sources: [src('SearchBar.tsx', searchTsx), src('SearchBar.css', searchCss), src('gg_fields.dart', dFields)],
    usage: { do: ['Give an example in the placeholder.'], dont: ['Don\'t type into it on Home; open the search screen.'] },
    a11y: ['It is a <button> whose name is the placeholder text.', '48 tall, full width.'],
  },
  {
    id: 'gullak-card',
    title: 'Gullak card',
    figma: 'gullak-card',
    group: 'Home',
    summary: 'Top card on Home: total saved in the Gullak, a short message and the next step.',
    tokenPrefixes: ['gullak-card'],
    playground: {
      controls: [
        { key: 'amount', label: 'Amount', type: 'text', default: '₹0' },
        { key: 'message', label: 'Message', type: 'text', default: 'KYC done. Start a SIP from ₹100 a month and watch your Gullak grow.' },
        { key: 'action', label: 'Action', type: 'text', default: 'Start a SIP' },
      ],
      render: (v) => <GullakCard amount={v.amount as string} message={v.message as string} actionLabel={v.action as string} />,
      snippet: (v) => ({
        react: `<GullakCard\n  amount=${JSON.stringify(v.amount)}\n  message=${JSON.stringify(v.message)}\n  actionLabel=${JSON.stringify(v.action)}\n  onAction={startSip}\n/>`,
        flutter: `GgGullakCard(\n  amount: ${q(v.amount as string)},\n  message: ${q(v.message as string)},\n  actionLabel: ${q(v.action as string)},\n  onAction: startSip,\n)`,
      }),
    },
    states: [
      { label: 'new user', node: <GullakCard amount="₹0" message="KYC done. Start a SIP from ₹100 a month and watch your Gullak grow." /> },
      { label: 'investing', node: <GullakCard amount="₹12,400" message="+₹640 this year across 2 SIPs." actionLabel="Add money" /> },
    ],
    props: [['amount', 'string', '—', 'Formatted total, e.g. "₹12,400"'], ['message', 'string', '—', 'One or two lines'], ['actionLabel', 'string', "'Start a SIP'", 'Secondary button label; empty hides it'], ['onAction', '() => void', '—', ''], ['title', 'string', "'Your Gullak'", '']],
    sources: [src('HomeCards.tsx', homeTsx), src('HomeCards.css', homeCss), src('gg_home.dart', dHome)],
    usage: { do: ['Format amounts in Indian style (₹1,20,000).'], dont: ['Don\'t show returns here without the time period.'] },
    a11y: ['The card is a labelled <section>.', 'White text on brand green meets AA.'],
  },
  {
    id: 'section-header',
    title: 'Section header',
    figma: 'section-header',
    group: 'Home',
    summary: 'Title of a Home section with an optional "See all" link.',
    tokenPrefixes: ['section-header'],
    playground: {
      controls: [{ key: 'title', label: 'Title', type: 'text', default: 'Start with a goal' }, { key: 'action', label: 'Show action', type: 'boolean', default: true }],
      render: (v) => <SectionHeader title={v.title as string} actionLabel={v.action ? 'See all' : undefined} />,
      snippet: (v) => ({
        react: `<SectionHeader title=${JSON.stringify(v.title)}${v.action ? ` actionLabel="See all" onAction={openGoals}` : ''} />`,
        flutter: `GgSectionHeader(\n  title: ${q(v.title as string)},${v.action ? `\n  actionLabel: 'See all',\n  onAction: openGoals,` : ''}\n)`,
      }),
    },
    states: [{ label: 'with action', node: <SectionHeader title="Popular funds" actionLabel="See all" /> }, { label: 'title only', node: <SectionHeader title="Ideas for you" /> }],
    props: [['title', 'string', '—', 'T18 SemiBold'], ['actionLabel', 'string', '—', 'Link button'], ['onAction', '() => void', '—', ''], ['level', '2 | 3', '2', 'Heading level']],
    sources: [src('HomeCards.tsx', homeTsx), src('HomeCards.css', homeCss), src('gg_home.dart', dHome)],
    usage: { do: ['Keep titles to 2–4 words.'], dont: ['Don\'t add "See all" when everything is already shown.'] },
    a11y: ['Renders a real heading (h2 by default) so screen readers can jump between sections.'],
  },
  {
    id: 'goal-card',
    title: 'Goal card',
    figma: 'goal-card',
    group: 'Home',
    summary: 'A saving goal the user can start a SIP for. 156 wide, shown in a horizontal scroller.',
    tokenPrefixes: ['goal-card'],
    playground: {
      controls: [
        { key: 'title', label: 'Title', type: 'text', default: 'Emergency fund' },
        { key: 'meta', label: 'Meta', type: 'text', default: 'From ₹100 a month' },
        { key: 'icon', label: 'Icon', type: 'select', options: ['goal', 'shield', 'piggy-bank', 'wallet', 'bank'], default: 'goal' },
      ],
      render: (v) => <GoalCard title={v.title as string} meta={v.meta as string} icon={v.icon as IconName} />,
      snippet: (v) => ({
        react: `<GoalCard title=${JSON.stringify(v.title)} meta=${JSON.stringify(v.meta)} icon="${v.icon}" onClick={() => openGoal('emergency')} />`,
        flutter: `GgGoalCard(\n  title: ${q(v.title as string)},\n  meta: ${q(v.meta as string)},\n  icon: ${q(v.icon as string)},\n  onTap: () => openGoal('emergency'),\n)`,
      }),
    },
    states: [{ label: 'row', node: <div style={{ display: 'flex', gap: 12 }}><GoalCard title="Emergency fund" icon="shield" /><GoalCard title="Child's education" icon="goal" /></div> }],
    props: [['title', 'string', '—', ''], ['meta', 'string', "'From ₹100 a month'", ''], ['icon', 'IconName', "'goal'", ''], ['actionLabel', 'string', "'Start SIP'", ''], ['onClick', '() => void', '—', 'The whole card is one button']],
    sources: [src('HomeCards.tsx', homeTsx), src('HomeCards.css', homeCss), src('gg_home.dart', dHome)],
    usage: { do: ['Show 2 cards and a part of the third to hint at scrolling.'], dont: ['Don\'t put more than one action in a card.'] },
    a11y: ['The card is one <button>, so the title, meta and action are read together.'],
  },
  {
    id: 'idea-tile',
    title: 'Idea tile',
    figma: 'idea-tile',
    group: 'Home',
    summary: 'Round shortcut into a fund category, in a row of four.',
    tokenPrefixes: ['idea-tile'],
    playground: {
      controls: [{ key: 'label', label: 'Label', type: 'text', default: 'Index funds' }, { key: 'icon', label: 'Icon', type: 'select', options: ['invest', 'chart-growth', 'chart-pie', 'coins', 'bank', 'trend-up'], default: 'invest' }],
      render: (v) => <IdeaTile label={v.label as string} icon={v.icon as IconName} />,
      snippet: (v) => ({
        react: `<IdeaTile label=${JSON.stringify(v.label)} icon="${v.icon}" onClick={openCategory} />`,
        flutter: `GgIdeaTile(label: ${q(v.label as string)}, icon: ${q(v.icon as string)}, onTap: openCategory)`,
      }),
    },
    states: [{ label: 'row of four', node: <div style={{ display: 'flex', justifyContent: 'space-between' }}><IdeaTile label="Index" icon="invest" /><IdeaTile label="Tax saver" icon="receipt" /><IdeaTile label="Gold" icon="coins" /><IdeaTile label="Debt" icon="bank" /></div> }],
    props: [['label', 'string', '—', 'One or two short words'], ['icon', 'IconName', "'invest'", ''], ['onClick', '() => void', '—', '']],
    sources: [src('HomeCards.tsx', homeTsx), src('HomeCards.css', homeCss), src('gg_home.dart', dHome)],
    usage: { do: ['Use plain words: "Tax saver", not "ELSS".'], dont: ['Don\'t wrap labels to three lines.'] },
    a11y: ['Each tile is a button named by its label; the icon is hidden.'],
  },
  {
    id: 'fund-row',
    title: 'Fund row',
    figma: 'fund-row',
    group: 'Home',
    summary: 'One fund in a list: initials, name, category and minimum, and past returns.',
    tokenPrefixes: ['fund-row'],
    playground: {
      controls: [
        { key: 'name', label: 'Name', type: 'text', default: 'Nifty 50 Index Fund' },
        { key: 'meta', label: 'Meta', type: 'text', default: 'Equity · Min ₹100' },
        { key: 'returns', label: 'Returns', type: 'text', default: '+14.2%' },
      ],
      render: (v) => <FundRow name={v.name as string} initials="NF" meta={v.meta as string} returns={v.returns as string} />,
      snippet: (v) => ({
        react: `<FundRow\n  name=${JSON.stringify(v.name)}\n  initials="NF"\n  meta=${JSON.stringify(v.meta)}\n  returns=${JSON.stringify(v.returns)}\n  onClick={() => openFund(id)}\n/>`,
        flutter: `GgFundRow(\n  name: ${q(v.name as string)},\n  initials: 'NF',\n  meta: ${q(v.meta as string)},\n  returns: ${q(v.returns as string)},\n  onTap: () => openFund(id),\n)`,
      }),
    },
    states: [{ label: 'list', node: <div><FundRow name="Nifty 50 Index Fund" initials="NF" meta="Equity · Min ₹100" returns="+14.2%" /><FundRow name="Liquid Fund Direct" initials="LF" meta="Debt · Min ₹100" returns="+6.8%" /></div> }],
    props: [['name', 'string', '—', 'Ellipsis after one line'], ['initials', 'string', '—', 'Up to 2 letters'], ['meta', 'string', '—', 'Category · minimum'], ['returns', 'string', '—', 'Formatted, with sign'], ['returnsLabel', 'string', "'3Y returns'", 'Always name the period'], ['onClick', '() => void', '—', '']],
    sources: [src('HomeCards.tsx', homeTsx), src('HomeCards.css', homeCss), src('gg_home.dart', dHome)],
    usage: { do: ['Always show the return period.'], dont: ['Don\'t show negative returns in success green; this row only styles positive returns.'] },
    a11y: ['Each row is one button; the initials badge is hidden from screen readers.'],
  },
  {
    id: 'trust-note',
    title: 'Trust note',
    figma: 'trust-note',
    group: 'Home',
    summary: 'Short reassurance line about where the money goes.',
    tokenPrefixes: ['trust-note'],
    playground: {
      controls: [{ key: 'text', label: 'Text', type: 'text', default: 'Your money goes straight to the fund house. Gullak Grow never holds it.' }],
      render: (v) => <TrustNote>{v.text as string}</TrustNote>,
      snippet: (v) => ({ react: `<TrustNote>${v.text}</TrustNote>`, flutter: `GgTrustNote(text: ${q(v.text as string)})` }),
    },
    states: [{ label: 'default', node: <TrustNote>SEBI registered. Your money goes straight to the fund house.</TrustNote> }],
    props: [['children', 'ReactNode', '—', 'One sentence'], ['icon', 'IconName', "'shield'", '']],
    sources: [src('HomeCards.tsx', homeTsx), src('HomeCards.css', homeCss), src('gg_home.dart', dHome)],
    usage: { do: ['Keep it to one factual sentence.'], dont: ['Don\'t promise returns.'] },
    a11y: ['Plain paragraph; the shield icon is decorative.'],
  },
  {
    id: 'bottom-nav',
    title: 'Bottom nav',
    figma: 'bottom-nav (+ nav-item)',
    group: 'Home',
    summary: 'App tabs Home, Explore, My SIPs and Profile. The active nav-item shows the pill indicator and brand colours.',
    tokenPrefixes: ['bottom-nav'],
    playground: {
      controls: [{ key: 'active', label: 'Start on', type: 'select', options: ['home', 'explore', 'sips', 'profile'], default: 'home' }],
      render: (v) => <NavDemo key={v.active as string} start={v.active as string} />,
      snippet: (v) => ({
        react: `<BottomNav active={tab} onChange={setTab} /> // tab = '${v.active}'`,
        flutter: `GgBottomNav(\n  active: tab, // '${v.active}'\n  onChanged: (id) => setState(() => tab = id),\n)`,
      }),
    },
    states: [{ label: 'Home active', node: <BottomNav active="home" onChange={() => {}} /> }, { label: 'Profile active', node: <BottomNav active="profile" onChange={() => {}} /> }],
    props: [['active', 'string', '—', 'Id of the current tab'], ['onChange', '(id) => void', '—', ''], ['tabs', 'NavTab[]', 'DEFAULT_TABS', 'id, label, icon']],
    sources: [src('BottomNav.tsx', navTsx), src('BottomNav.css', navCss), src('gg_home.dart', dHome)],
    usage: { do: ['Keep exactly 4 tabs with one-word labels.'], dont: ['Don\'t hide the bottom nav on top-level screens.'] },
    a11y: ['Landmark <nav aria-label="Main">; the active tab has aria-current="page".', 'Labels are always visible, not icon-only.'],
  },
  {
    id: 'logo',
    title: 'Logo',
    figma: 'Logo',
    group: 'Brand & system',
    summary: 'Normal (mark + wordmark) and Mascot (mark only), at 80 / 56 / 40 tall, on transparent or the light green brand tile.',
    tokenPrefixes: ['logo'],
    playground: {
      controls: [
        { key: 'type', label: 'Type', type: 'select', options: ['normal', 'mascot'], default: 'normal' },
        { key: 'size', label: 'Size', type: 'select', options: ['large', 'medium', 'small'], default: 'large' },
        { key: 'bg', label: 'Brand background', type: 'boolean', default: false },
      ],
      render: (v) => <Logo type={v.type as 'normal'} size={v.size as 'large'} background={v.bg ? 'brand' : 'transparent'} />,
      snippet: (v) => ({
        react: `<Logo type="${v.type}" size="${v.size}"${v.bg ? ' background="brand"' : ''} />`,
        flutter: `GgLogo(type: GgLogoType.${v.type}, size: GgLogoSize.${v.size}${v.bg ? ', brandBackground: true' : ''})`,
      }),
    },
    states: [
      { label: 'normal · large / medium / small', node: <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}><Logo /><Logo size="medium" /><Logo size="small" /></div> },
      { label: 'mascot · brand background', node: <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}><Logo type="mascot" background="brand" /><Logo type="mascot" size="small" background="brand" /></div> },
    ],
    props: [['type', "'normal' | 'mascot'", "'normal'", ''], ['size', "'large' | 'medium' | 'small'", "'large'", '80 / 56 / 40 tall'], ['background', "'transparent' | 'brand'", "'transparent'", 'Brand adds the light green tile'], ['src', 'string', "'./'", 'Folder that serves the SVGs']],
    sources: [src('Logo.tsx', logoTsx), src('Logo.css', logoCss), src('gg_logo.dart', dLogo)],
    usage: { do: ['Use Normal on splash and login, Mascot in tight spaces and the app icon.'], dont: ['Don\'t recolour, stretch or add effects to the logo.', 'Don\'t place it on busy photos.'] },
    a11y: ['The image has alt="Gullak Grow"; when the logo sits next to the app name in text, pass an empty alt in your own markup.'],
  },
  {
    id: 'system-bars',
    title: 'System bars',
    figma: 'System bars',
    group: 'Brand & system',
    summary: 'Android status bar (34) and three-button navigation bar (48), light and dark. Mock-ups only: on a phone Android draws these.',
    tokenPrefixes: ['system-bar'],
    playground: {
      controls: [{ key: 'dark', label: 'Dark', type: 'boolean', default: false }],
      render: (v) => <div><StatusBar dark={v.dark as boolean} /><div style={{ height: 120 }} /><NavBar dark={v.dark as boolean} /></div>,
      snippet: (v) => ({
        react: `// For design mock-ups and docs only\n<StatusBar${v.dark ? ' dark' : ''} />\n<NavBar${v.dark ? ' dark' : ''} />`,
        flutter: `// Flutter: let Android draw the bars and set their colours.\nSystemChrome.setSystemUIOverlayStyle(\n  SystemUiOverlayStyle.${v.dark ? 'light' : 'dark'}.copyWith(\n    statusBarColor: ${v.dark ? 'GgComponent.systemBarBgDark' : 'Colors.transparent'},\n    systemNavigationBarColor: ${v.dark ? 'GgComponent.systemBarBgDark' : 'GgSemantic.colorSurfacePrimary'},\n  ),\n);`,
      }),
    },
    states: [{ label: 'light', node: <StatusBar /> }, { label: 'dark', node: <StatusBar dark /> }],
    props: [['dark', 'boolean', 'false', 'Dark bar with light icons'], ['time', 'string', "'12:30'", 'StatusBar only']],
    sources: [src('SystemBars.tsx', barsTsx), src('SystemBars.css', barsCss)],
    usage: { do: ['Use dark bars on screens with a dark or brand-coloured top edge.'], dont: ['Don\'t ship these as widgets in the app.'] },
    a11y: ['Hidden from screen readers (aria-hidden).'],
  },
];

export const GROUPS = ['Actions', 'Forms', 'Home', 'Brand & system'] as const;

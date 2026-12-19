import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from './Icon';
import './LanguageDropdown.css';

export interface Language {
  code: 'en' | 'hi' | 'mr';
  /** Name in its own script, shown first. */
  native: string;
  /** English name, shown beside it in grey (omitted for English). */
  english: string;
}

export const LANGUAGES: Language[] = [
  { code: 'en', native: 'English', english: '' },
  { code: 'hi', native: 'हिंदी', english: 'Hindi' },
  { code: 'mr', native: 'मराठी', english: 'Marathi' },
];

export interface LanguageDropdownProps {
  value: Language['code'];
  onChange: (code: Language['code']) => void;
  languages?: Language[];
  /** Start open (Figma State=Open). Normally the user opens it. */
  defaultOpen?: boolean;
}

/** language-dropdown: globe trigger with the current language; the menu lists each language in its own script. */
export function LanguageDropdown({ value, onChange, languages = LANGUAGES, defaultOpen = false }: LanguageDropdownProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState(() => Math.max(0, languages.findIndex((l) => l.code === value)));
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = languages.find((l) => l.code === value) ?? languages[0];

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const choose = (i: number) => {
    onChange(languages[i].code);
    setOpen(false);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') setOpen(false);
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      setOpen(true);
      return;
    }
    if (!open) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (a + 1) % languages.length); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a - 1 + languages.length) % languages.length); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active); }
  };

  return (
    <div className="gg-lang" ref={root} onKeyDown={onKey}>
      <button
        type="button"
        className={`gg-lang__trigger${open ? ' is-open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`Language: ${current.english || current.native}`}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name="language" size={20} />
        <span lang={current.code}>{current.native}</span>
        <Icon name={open ? 'chevron-up' : 'chevron-down'} size={16} />
      </button>
      {open && (
        <ul className="gg-lang__menu" role="listbox" id={listId} aria-activedescendant={`${listId}-${active}`} tabIndex={-1}>
          {languages.map((l, i) => (
            <li
              key={l.code}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={l.code === value}
              className={`gg-lang__item${l.code === value ? ' is-selected' : ''}${i === active ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(i)}
            >
              <span className="gg-lang__native" lang={l.code}>{l.native}</span>
              {l.english && <span className="gg-lang__english">{l.english}</span>}
              <span className="gg-lang__spacer" />
              {l.code === value && <Icon name="check" size={20} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

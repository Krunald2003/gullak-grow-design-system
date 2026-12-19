import { useId, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react';
import { Icon, type IconName } from './Icon';
import './InputBox.css';

/**
 * The input-box family. Figma has four separate components, each with its own
 * component/input-box-<kind>/* tokens: text, masked, date and dropdown.
 * Focused / Open come from real focus; Error and Error empty both use `error`.
 */
type Kind = 'text' | 'masked' | 'date' | 'dropdown';

interface FieldShellProps {
  kind: Kind;
  id: string;
  label: string;
  helperText?: string;
  /** Error message shown in red. Covers Figma's Error (wrong value) and Error empty (required, left blank). */
  error?: string;
  disabled?: boolean;
  leadingIcon?: IconName;
  trailing?: ReactNode;
  children: ReactNode;
}

function FieldShell({ kind, id, label, helperText, error, disabled, leadingIcon, trailing, children }: FieldShellProps) {
  const helper = error || helperText;
  return (
    <div className={`gg-input gg-input--${kind}${error ? ' is-error' : ''}${disabled ? ' is-disabled' : ''}`}>
      <label className="gg-input__label" htmlFor={id}>
        {label}
      </label>
      <div className="gg-input__field">
        {leadingIcon && <Icon name={leadingIcon} size={20} className="gg-input__icon" />}
        {children}
        {trailing}
      </div>
      {helper && (
        <p className="gg-input__helper" id={`${id}-helper`} role={error ? 'alert' : undefined}>
          {helper}
        </p>
      )}
    </div>
  );
}

type NativeInput = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>;
interface BaseProps {
  label: string;
  helperText?: string;
  error?: string;
  leadingIcon?: IconName;
}

const describedBy = (id: string, p: BaseProps) => (p.error || p.helperText ? `${id}-helper` : undefined);

/** input-box-text: short free text such as name, PAN or IFSC. */
export function InputBoxText({ label, helperText, error, leadingIcon, trailingIcon, id, disabled, ...input }: BaseProps & NativeInput & { trailingIcon?: IconName }) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell kind="text" id={fid} {...{ label, helperText, error, disabled, leadingIcon }} trailing={trailingIcon && <Icon name={trailingIcon} size={20} className="gg-input__icon" />}>
      <input id={fid} className="gg-input__control" disabled={disabled} aria-invalid={!!error} aria-describedby={describedBy(fid, { label, helperText, error })} {...input} />
    </FieldShell>
  );
}

/** input-box-masked: sensitive numbers (Aadhaar, account number). Hidden by default; the eye reveals it. */
export function InputBoxMasked({ label, helperText, error, leadingIcon, id, disabled, defaultShown = false, ...input }: BaseProps & NativeInput & { defaultShown?: boolean }) {
  const auto = useId();
  const fid = id ?? auto;
  const [shown, setShown] = useState(defaultShown);
  return (
    <FieldShell
      kind="masked"
      id={fid}
      {...{ label, helperText, error, disabled, leadingIcon }}
      trailing={
        <button type="button" className="gg-input__toggle" onClick={() => setShown((s) => !s)} disabled={disabled} aria-label={shown ? `Hide ${label}` : `Show ${label}`} aria-pressed={shown}>
          <Icon name={shown ? 'eye-off' : 'eye'} size={20} />
        </button>
      }
    >
      <input
        id={fid}
        className="gg-input__control"
        type={shown ? 'text' : 'password'}
        inputMode="numeric"
        autoComplete="off"
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={describedBy(fid, { label, helperText, error })}
        {...input}
      />
    </FieldShell>
  );
}

/** input-box-date: date of birth and other dates. Uses the platform date picker; fixed calendar icon. */
export function InputBoxDate({ label, helperText, error, leadingIcon, id, disabled, ...input }: BaseProps & NativeInput) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell kind="date" id={fid} {...{ label, helperText, error, disabled, leadingIcon }} trailing={<Icon name="calendar" size={20} className="gg-input__icon gg-input__icon--fixed" />}>
      <input id={fid} className="gg-input__control" type="date" disabled={disabled} aria-invalid={!!error} aria-describedby={describedBy(fid, { label, helperText, error })} {...input} />
    </FieldShell>
  );
}

export interface DropdownOption {
  value: string;
  label: string;
}

/** input-box-dropdown: pick one option from a short list (under ~10). Error = required and nothing picked. */
export function InputBoxDropdown({
  label,
  helperText,
  error,
  leadingIcon,
  id,
  disabled,
  options,
  placeholder = 'Select',
  ...select
}: BaseProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> & { options: DropdownOption[]; placeholder?: string }) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell kind="dropdown" id={fid} {...{ label, helperText, error, disabled, leadingIcon }} trailing={<Icon name="chevron-down" size={20} className="gg-input__icon gg-input__icon--fixed" />}>
      <select id={fid} className="gg-input__control" disabled={disabled} aria-invalid={!!error} aria-describedby={describedBy(fid, { label, helperText, error })} {...select}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

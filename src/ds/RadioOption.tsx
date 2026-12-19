import { useId, type InputHTMLAttributes } from 'react';
import './RadioOption.css';

export interface RadioOptionProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label: string;
  /** Group name shared by every option in one question. */
  name: string;
}

/** _radio: supporting ring + dot. Only used inside RadioOption. */
function Radio() {
  return (
    <span className="gg-radio" aria-hidden="true">
      <span className="gg-radio__dot" />
    </span>
  );
}

/** radio-option: a full-width 48dp selectable row (e.g. language choice). Put several in a role="radiogroup". */
export function RadioOption({ label, name, id, className = '', ...input }: RadioOptionProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <label className={`gg-radio-option ${className}`} htmlFor={fid}>
      <input id={fid} type="radio" name={name} className="gg-radio-option__input" {...input} />
      <Radio />
      <span className="gg-radio-option__label">{label}</span>
    </label>
  );
}

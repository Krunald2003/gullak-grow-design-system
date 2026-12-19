import { useId, type InputHTMLAttributes } from 'react';
import { Icon } from './Icon';
import './Checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label: string;
  /** Error message under the label (Figma State=Error), e.g. "Please accept to continue". */
  error?: string;
}

/** Checkbox for KYC declarations and consent. The whole row (min 48dp) is the tap target. */
export function Checkbox({ label, error, disabled, id, className = '', ...input }: CheckboxProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <label className={`gg-checkbox${error ? ' is-error' : ''}${disabled ? ' is-disabled' : ''} ${className}`} htmlFor={fid}>
      <span className="gg-checkbox__slot">
        <input id={fid} type="checkbox" className="gg-checkbox__input" disabled={disabled} aria-invalid={!!error} aria-describedby={error ? `${fid}-err` : undefined} {...input} />
        <span className="gg-checkbox__box" aria-hidden="true">
          <Icon name="check" size={16} />
        </span>
      </span>
      <span className="gg-checkbox__text">
        <span className="gg-checkbox__label">{label}</span>
        {error && (
          <span className="gg-checkbox__helper" id={`${fid}-err`} role="alert">
            {error}
          </span>
        )}
      </span>
    </label>
  );
}

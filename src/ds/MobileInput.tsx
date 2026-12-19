import { useId, type InputHTMLAttributes } from 'react';
import { Icon } from './Icon';
import './MobileInput.css';

export interface MobileInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Accessible name; the field itself shows no visible label (the screen heading names it). */
  label?: string;
  /** Error message (Figma State=Error). */
  error?: string;
  /** Success message (Figma State=Success), e.g. after the number is verified. */
  success?: string;
}

/** Formats digits as "98765 43210". */
export const formatMobile = (raw: string) => {
  const d = raw.replace(/\D/g, '').slice(0, 10);
  return d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d;
};

/**
 * Mobile number field with a fixed +91 prefix. States Default, Focused and Typing come
 * from real focus and input; Filled is any value; Error, Success and Disabled are props.
 */
export function MobileInput({ label = 'Mobile number', error, success, disabled, id, placeholder = 'Enter mobile number', onChange, value, ...rest }: MobileInputProps) {
  const auto = useId();
  const fid = id ?? auto;
  const status = error ? 'is-error' : success ? 'is-success' : '';
  const message = error || success;
  return (
    <div className={`gg-mobile ${status}${disabled ? ' is-disabled' : ''}`}>
      <div className="gg-mobile__field">
        <span className="gg-mobile__prefix" aria-hidden="true">
          +91
        </span>
        <span className="gg-mobile__divider" aria-hidden="true" />
        <input
          id={fid}
          className="gg-mobile__control"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={11}
          aria-label={`${label}, India +91`}
          aria-invalid={!!error}
          aria-describedby={message ? `${fid}-msg` : undefined}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={(e) => {
            e.target.value = formatMobile(e.target.value);
            onChange?.(e);
          }}
          {...rest}
        />
      </div>
      {message && (
        <p className="gg-mobile__helper" id={`${fid}-msg`} role={error ? 'alert' : 'status'}>
          <Icon name={error ? 'alert-circle' : 'success'} size={16} />
          {message}
        </p>
      )}
    </div>
  );
}

import type { ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon';
import './SearchBar.css';

export interface SearchBarProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  placeholder?: string;
}

/**
 * search-bar: the Home search entry (pill, 48 tall). It is a button, not a text field:
 * tapping it opens the fund search screen, where typing happens.
 */
export function SearchBar({ placeholder = 'Search funds, e.g. index fund', className = '', ...rest }: SearchBarProps) {
  return (
    <button type="button" className={`gg-search ${className}`} {...rest}>
      <Icon name="search" size={20} />
      <span className="gg-search__placeholder">{placeholder}</span>
    </button>
  );
}

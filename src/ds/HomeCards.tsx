import type { ReactNode } from 'react';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import './HomeCards.css';

/* ---------- gullak-card ---------- */
export interface GullakCardProps {
  /** Total saved, already formatted, e.g. "₹0" or "₹12,400". */
  amount: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  title?: string;
}

/** gullak-card: top card on Home with the total in the user's Gullak and the next step. */
export function GullakCard({ amount, message, actionLabel = 'Start a SIP', onAction, title = 'Your Gullak' }: GullakCardProps) {
  return (
    <section className="gg-gullak-card" aria-label={title}>
      <div className="gg-gullak-card__top">
        <Icon name="piggy-bank" size={20} />
        <span className="gg-text-caption-c14-med">{title}</span>
      </div>
      <p className="gg-gullak-card__amount gg-text-display-d26-bold">{amount}</p>
      <p className="gg-gullak-card__message gg-text-caption-c14-reg">{message}</p>
      {actionLabel && <Button variant="secondary" label={actionLabel} onClick={onAction} />}
    </section>
  );
}

/* ---------- section-header ---------- */
export interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Heading level for the page outline. */
  level?: 2 | 3;
}

/** section-header: title of a Home section with an optional "See all" link. */
export function SectionHeader({ title, actionLabel, onAction, level = 2 }: SectionHeaderProps) {
  const H = `h${level}` as const;
  return (
    <div className="gg-section-header">
      <H className="gg-section-header__title gg-text-title-t18-semi">{title}</H>
      {actionLabel && <Button variant="link" size="medium" label={actionLabel} onClick={onAction} />}
    </div>
  );
}

/* ---------- goal-card ---------- */
export interface GoalCardProps {
  title: string;
  meta?: string;
  icon?: IconName;
  actionLabel?: string;
  onClick?: () => void;
}

/** goal-card: a saving goal the user can start a SIP for. The whole card is one tap target. */
export function GoalCard({ title, meta = 'From ₹100 a month', icon = 'goal', actionLabel = 'Start SIP', onClick }: GoalCardProps) {
  return (
    <button type="button" className="gg-goal-card" onClick={onClick}>
      <span className="gg-goal-card__icon">
        <Icon name={icon} size={20} />
      </span>
      <span className="gg-goal-card__title gg-text-body-b16-semi">{title}</span>
      <span className="gg-goal-card__meta gg-text-caption-c14-reg">{meta}</span>
      <span className="gg-goal-card__action gg-text-caption-c14-semi">
        {actionLabel}
        <Icon name="chevron-right" size={16} />
      </span>
    </button>
  );
}

/* ---------- idea-tile ---------- */
export interface IdeaTileProps {
  label: string;
  icon?: IconName;
  onClick?: () => void;
}

/** idea-tile: round shortcut into a fund category. */
export function IdeaTile({ label, icon = 'invest', onClick }: IdeaTileProps) {
  return (
    <button type="button" className="gg-idea-tile" onClick={onClick}>
      <span className="gg-idea-tile__icon">
        <Icon name={icon} size={24} />
      </span>
      <span className="gg-idea-tile__label gg-text-caption-c14-med">{label}</span>
    </button>
  );
}

/* ---------- fund-row ---------- */
export interface FundRowProps {
  name: string;
  /** Up to 2 letters shown in the round logo. */
  initials: string;
  meta: string;
  /** Formatted return, e.g. "+14.2%". */
  returns: string;
  returnsLabel?: string;
  onClick?: () => void;
}

/** fund-row: one fund in a list: initials, name, category and minimum, past returns. */
export function FundRow({ name, initials, meta, returns, returnsLabel = '3Y returns', onClick }: FundRowProps) {
  return (
    <button type="button" className="gg-fund-row" onClick={onClick}>
      <span className="gg-fund-row__logo gg-text-caption-c14-semi" aria-hidden="true">
        {initials}
      </span>
      <span className="gg-fund-row__name">
        <span className="gg-fund-row__title gg-text-body-b16-med">{name}</span>
        <span className="gg-fund-row__meta gg-text-caption-c14-reg">{meta}</span>
      </span>
      <span className="gg-fund-row__return">
        <span className="gg-fund-row__value gg-text-body-b16-semi">{returns}</span>
        <span className="gg-fund-row__meta gg-text-caption-c14-reg">{returnsLabel}</span>
      </span>
    </button>
  );
}

/* ---------- trust-note ---------- */
/** trust-note: short reassurance line about where the money goes. */
export function TrustNote({ children, icon = 'shield' }: { children: ReactNode; icon?: IconName }) {
  return (
    <p className="gg-trust-note gg-text-caption-c14-reg">
      <Icon name={icon} size={20} />
      <span>{children}</span>
    </p>
  );
}

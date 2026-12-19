import { Icon, type IconName } from './Icon';
import './BottomNav.css';

export interface NavTab {
  id: string;
  label: string;
  icon: IconName;
}

export const DEFAULT_TABS: NavTab[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'explore', label: 'Explore', icon: 'explore' },
  { id: 'sips', label: 'My SIPs', icon: 'calendar-check' },
  { id: 'profile', label: 'Profile', icon: 'user' },
];

export interface BottomNavProps {
  tabs?: NavTab[];
  active: string;
  onChange: (id: string) => void;
}

/** nav-item: one tab. Active shows the pill indicator and brand colours. */
function NavItem({ tab, active, onClick }: { tab: NavTab; active: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`gg-nav-item${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined} onClick={onClick}>
      <span className="gg-nav-item__indicator">
        <Icon name={tab.icon} size={24} />
      </span>
      <span className="gg-nav-item__label gg-text-caption-c14-med">{tab.label}</span>
    </button>
  );
}

/** bottom-nav: app tabs Home, Explore, My SIPs, Profile. */
export function BottomNav({ tabs = DEFAULT_TABS, active, onChange }: BottomNavProps) {
  return (
    <nav className="gg-bottom-nav" aria-label="Main">
      {tabs.map((t) => (
        <NavItem key={t.id} tab={t} active={t.id === active} onClick={() => onChange(t.id)} />
      ))}
    </nav>
  );
}

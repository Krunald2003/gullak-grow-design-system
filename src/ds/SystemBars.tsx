import './SystemBars.css';

/**
 * Android status bar and three-button navigation bar, 360 wide.
 * Mock-ups only: on a phone Android draws these. Use dark on dark or brand-coloured edges.
 */
export function StatusBar({ dark = false, time = '12:30' }: { dark?: boolean; time?: string }) {
  return (
    <div className={`gg-status-bar${dark ? ' is-dark' : ''}`} aria-hidden="true">
      <span className="gg-status-bar__time">{time}</span>
      <span className="gg-status-bar__icons">
        <svg width="16" height="12" viewBox="0 0 16 12"><path d="M15 0v12H12V3zM11 4v8H8V6zM7 7v5H4V8zM3 9v3H0v-2z" fill="currentColor" /></svg>
        <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 12 0 3.5A11.5 11.5 0 0 1 16 3.5z" fill="currentColor" /></svg>
        <svg width="24" height="12" viewBox="0 0 24 12"><rect x=".5" y=".5" width="20" height="11" rx="2.5" fill="none" stroke="currentColor" /><rect x="2" y="2" width="15" height="8" rx="1.5" fill="currentColor" /><rect x="21.5" y="4" width="1.5" height="4" rx=".75" fill="currentColor" /></svg>
      </span>
    </div>
  );
}

export function NavBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`gg-nav-bar${dark ? ' is-dark' : ''}`} aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16"><path d="M13 2v12L3 8z" fill="currentColor" /></svg>
      <svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="9" cy="9" r="5" fill="currentColor" /></svg>
      <svg width="14" height="14" viewBox="0 0 14 14"><rect width="14" height="14" rx="2" fill="currentColor" /></svg>
    </div>
  );
}

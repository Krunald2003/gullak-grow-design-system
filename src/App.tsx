import { useEffect, useState } from 'react';
import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { DOCS, GROUPS } from './docs/registry';
import { ComponentPage } from './pages/ComponentPage';
import { Colors, Icons, Spacing, Typography } from './pages/Foundations';
import { Overview } from './pages/Overview';
import { Tokens } from './pages/Tokens';

const FOUNDATIONS = [
  ['/colors', 'Colour'],
  ['/typography', 'Typography'],
  ['/spacing', 'Spacing & radius'],
  ['/icons', 'Icons'],
  ['/tokens', 'Token browser'],
] as const;

export function App() {
  const [menu, setMenu] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    setMenu(false);
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  return (
    <div className="doc-shell">
      <header className="doc-top">
        <button className="doc-menu" aria-expanded={menu} aria-controls="doc-nav" onClick={() => setMenu((m) => !m)}>Menu</button>
        <NavLink to="/" className="doc-brand">
          <img src="./logo-mascot.svg" alt="" width={28} height={28} />
          Gullak Grow <span>Design system</span>
        </NavLink>
      </header>
      <nav id="doc-nav" className={`doc-nav${menu ? ' is-open' : ''}`} aria-label="Documentation">
        <NavLink to="/" end>Overview</NavLink>
        <p>Foundations</p>
        {FOUNDATIONS.map(([to, l]) => <NavLink key={to} to={to}>{l}</NavLink>)}
        {GROUPS.map((g) => (
          <div key={g}>
            <p>{g}</p>
            {DOCS.filter((d) => d.group === g).map((d) => <NavLink key={d.id} to={`/components/${d.id}`}>{d.title}</NavLink>)}
          </div>
        ))}
      </nav>
      <main className="doc-main">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/colors" element={<Colors />} />
          <Route path="/typography" element={<Typography />} />
          <Route path="/spacing" element={<Spacing />} />
          <Route path="/icons" element={<Icons />} />
          <Route path="/tokens" element={<Tokens />} />
          <Route path="/components/:id" element={<ComponentPage />} />
          <Route path="*" element={<Overview />} />
        </Routes>
      </main>
    </div>
  );
}

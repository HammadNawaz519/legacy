import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Glyph from './Glyph.jsx';
import { NOTCH } from '../config.js';

const LINKS = [
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenu(false), []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header ${solid ? 'solid' : ''}`}>
        <div className="container">
          <Link to="/" className="brand" aria-label="Legacy — home">
            <Glyph />
            <span>Legacy</span>
          </Link>
          <nav className="main-nav" aria-label="Primary">
            <a href={NOTCH.downloadUrl} target="_blank" rel="noopener noreferrer">
              {NOTCH.name}
            </a>
            {LINKS.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <button
            className="burger"
            aria-expanded={menu}
            aria-label="Menu"
            onClick={() => setMenu(m => !m)}
          >
            <i /><i />
          </button>
        </div>
      </header>
      <div className={`mobile-panel ${menu ? 'open' : ''}`} id="mobilePanel">
        <a href={NOTCH.downloadUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)}>
          {NOTCH.name}
        </a>
        {LINKS.map(l => (
          <NavLink key={l.to} to={l.to} onClick={() => setMenu(false)}>
            {l.label}
          </NavLink>
        ))}
      </div>
    </>
  );
}

import { Link } from 'react-router-dom';
import Glyph from './Glyph.jsx';
import { SITE, NOTCH } from '../config.js';

export default function Footer() {
  const social = Object.entries(SITE.social).filter(([, v]) => v);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="foot-grid">
          <div>
            <div className="foot-word">
              <Glyph size={30} /> Legacy
            </div>
            <p className="foot-blurb">{SITE.classification}. {SITE.base}.</p>
          </div>
          <div className="foot-col">
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <a href={NOTCH.downloadUrl} target="_blank" rel="noopener noreferrer">{NOTCH.name}</a>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="foot-col">
            <h4>Contact</h4>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <span style={{ display: 'block', padding: '4px 0', fontSize: 14.5, color: 'var(--ink-2)' }}>{SITE.base}</span>
          </div>
          <div className="foot-col">
            <h4>Legal</h4>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {SITE.year} {SITE.company}. All rights reserved.</span>
          {social.length > 0 && (
            <span>{social.map(([k, v]) => <a key={k} href={v} style={{ marginRight: 14 }}>{k}</a>)}</span>
          )}
          <span className="r">{NOTCH.fullName} — a product by {SITE.company}</span>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import usePageMeta from '../lib/usePageMeta.js';
import { SITE } from '../config.js';

export default function NotFound() {
  usePageMeta(`404 — ${SITE.company}`, 'That page does not exist.');
  return (
    <section className="notfound" aria-label="Page not found">
      <div className="container">
        <div className="grid12">
          <div className="code" aria-hidden="true">404</div>
          <div className="body">
            <div className="label"><span className="tick">—</span> Not found</div>
            <h1>This page does not exist.</h1>
            <p className="lead" style={{ fontSize: 16 }}>The link may be old, or the address may have a typo. Everything else is where you expect it.</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
              <Link className="btn btn-primary" to="/">Back home <span className="arw">→</span></Link>
              <a className="btn btn-ghost" href={NOTCH.downloadUrl} target="_blank" rel="noopener noreferrer">Explore {NOTCH.name} <span className="arw">↗</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

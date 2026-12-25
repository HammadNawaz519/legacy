import usePageMeta from '../lib/usePageMeta.js';
import { SITE, NOTCH } from '../config.js';

export default function Terms() {
  usePageMeta(`Terms — ${SITE.company}`, `Terms for ${NOTCH.fullName} and ${SITE.company}.`);
  return (
    <section className="reading" aria-label="Terms">
      <div className="container">
        <div className="col">
          <div className="label"><span className="tick">—</span> Legal / 02</div>
          <h1>Terms</h1>
          <p className="upd">Last updated: December 2026</p>

          <h2>License</h2>
          <p>{NOTCH.fullName} is free to use, modify and share under a noncommercial license. Every release publishes a SHA-256 checksum so you can verify exactly what you download.</p>

          <h2>No warranty</h2>
          <p>The software is provided as-is. No guarantee, express or implied, beyond what is written here. If it breaks something on your machine, you are out of luck — that is the honest version of “use at your own risk”.</p>

          <h2>Contact</h2>
          <p>Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <p className="fine">These terms are a draft summary for early distribution, not legal advice. Formal terms will be published and reviewed before commercial use.</p>
        </div>
      </div>
    </section>
  );
}

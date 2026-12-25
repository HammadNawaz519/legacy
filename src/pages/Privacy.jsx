import usePageMeta from '../lib/usePageMeta.js';
import { SITE, NOTCH } from '../config.js';

export default function Privacy() {
  usePageMeta(`Privacy — ${SITE.company}`, `How ${SITE.company} handles your information.`);
  return (
    <section className="reading" aria-label="Privacy information">
      <div className="container">
        <div className="col">
          <div className="label"><span className="tick">—</span> Legal / 01</div>
          <h1>Privacy</h1>
          <p className="upd">Last updated: December 2026</p>

          <h2>The short version</h2>
          <p>This website sets no cookies, runs no trackers and collects nothing. The contact form does not upload your message to a server — it opens your own email app with the message ready to send. Nothing here reads your data.</p>

          <h2>{NOTCH.fullName}</h2>
          <p>The {NOTCH.fullName} application itself: no account, no telemetry, no tracking. The optional phone link transfers data between your own devices over an encrypted connection, and only when you connect a phone. It is off by default.</p>

          <h2>Contact</h2>
          <p>Questions about this policy: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <p className="fine">If the product or the site starts collecting anything this page does not describe, this page changes first.</p>
        </div>
      </div>
    </section>
  );
}

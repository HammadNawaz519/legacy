import { NOTCH } from '../config.js';

/* Typographic spec-sheet composition for the home hero.
   No product illustration — just the company's index, set Swiss-style. */
export default function SpecArt() {
  const rows = [
    ['Product', NOTCH.fullName],
    ['Status', `v${NOTCH.version} · ${NOTCH.status}`],
    ['Platform', 'Windows 10 / 11'],
    ['Interface', 'One hover away'],
    ['Cost', NOTCH.price],
  ];
  return (
    <div className="specart" role="img" aria-label={`${NOTCH.fullName} specification sheet`}>
      <div className="specart-no" aria-hidden="true">01</div>
      <div className="specart-word" aria-hidden="true">{NOTCH.name}</div>
      <dl className="specart-rows">
        {rows.map(([k, v]) => (
          <div key={k} className="specart-row">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="specart-foot">
        <span>fig. 01</span>
        <span className="acc">— first product</span>
      </div>
    </div>
  );
}

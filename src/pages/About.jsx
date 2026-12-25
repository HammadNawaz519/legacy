import { Link } from 'react-router-dom';
import usePageMeta from '../lib/usePageMeta.js';
import Reveal from '../components/Reveal.jsx';
import { SITE, NOTCH } from '../config.js';

const PRINCIPLES = [
  { no: '01', t: 'Clarity first', d: 'Every screen answers one question: what am I doing, and what comes next.' },
  { no: '02', t: 'Useful over clever', d: 'Features earn their place. Three things done well beat ten done half.' },
  { no: '03', t: 'Craft as a system', d: 'Grids, type and motion are systems, not decoration. One accent, one standard.' },
];

export default function About() {
  usePageMeta(
    `About — ${SITE.company}`,
    'Legacy is a small, independent product company. This is the story, the point of view and the person behind Notch Bar.'
  );

  return (
    <>
      <section className="ab-hero section-tight" aria-label="About introduction">
        <div className="container">
          <div className="grid12">
            <Reveal as="div" className="label" style={{ gridColumn: '1 / -1', marginBottom: 24 }}><span className="tick">—</span> About / 01</Reveal>
            <Reveal delay={60}>
              <h1 className="display">The company behind the pill.</h1>
            </Reveal>
            <Reveal delay={120} as="div" className="note">
              <p className="lead" style={{ fontSize: 16 }}>Independent. Small. Building our own products for real users.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="story section-tight" aria-label="Company story">
        <div className="container">
          <div className="grid12">
            <div className="story-text">
              <Reveal as="div" className="label"><span className="tick">—</span> The story</Reveal>
              <Reveal delay={60}>
                <p>Legacy started as a question: what if the space you waste most on a computer — the edges of the screen, the corners of tools — became the most useful place on it?</p>
                <p>We build products around that instinct. Notch Bar is the first: a pill pinned to the top edge of the screen, opening into your music, your time, your tasks and your phone. One hover, no ceremony.</p>
                <p>The company is intentionally small. We would rather be close to the people who use our software than far from them with a bigger roster. Hammad and Bilal run everything.</p>
              </Reveal>
            </div>
            <div className="story-aside">
              <Reveal delay={120} className="big" aria-hidden="true">01</Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="statement dark" aria-label="Point of view">
        <div className="container">
          <div className="grid12">
            <Reveal as="div" className="label" style={{ gridColumn: '1 / -1', marginBottom: 40 }}><span className="tick">—</span> Our point of view</Reveal>
            <Reveal delay={80} as="div" style={{ gridColumn: 'span 8' }}>
              <h2>We would rather build one thing people actually use.</h2>
            </Reveal>
            <Reveal delay={140} as="div" className="sup" style={{ gridColumn: 'span 4' }}>
              <p>Not many things nobody wants. Utility is the whole strategy — the polish is just what utility looks like up close.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="principles section-tight" aria-label="Working principles">
        <div className="container">
          <Reveal as="div" className="sec-head" style={{ marginBottom: 40 }}>
            <div className="label"><span className="tick">—</span> Working principles</div>
          </Reveal>
          <div className="grid12">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.no} delay={i * 80} as="div" className="prow">
                <span className="no">{p.no}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="founder-grid section-tight" aria-label="Founders">
        <div className="container">
          <Reveal as="div" className="sec-head" style={{ marginBottom: 40 }}>
            <div className="label"><span className="tick">—</span> The founders</div>
            <h2 className="h2">Two people, whole stack.</h2>
          </Reveal>
          <div style={{ display: 'grid', gap: 20, maxWidth: 640 }}>
            {SITE.founders.map((f, i) => (
              <Reveal key={f.name} delay={80 + i * 60} className="founder-block">
                <div className="fn">{f.name}</div>
                <div className="fr">{f.role}</div>
                <p className="fine" style={{ margin: 0 }}>{f.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="focus-notch" aria-label="Current focus">
        <div className="container">
          <div className="grid12">
            <div className="focus-text">
              <Reveal as="div" className="label"><span className="tick">—</span> Current focus</Reveal>
              <Reveal delay={60}>
                <h2>Right now: {NOTCH.fullName} v{NOTCH.version}.</h2>
                <p>All of our attention is on {NOTCH.name} — shipping releases, hardening the phone link and keeping the pill fast on the screens that matter.</p>
              </Reveal>
              <Reveal delay={120}>
                <a className="tlink" href={NOTCH.downloadUrl} target="_blank" rel="noopener noreferrer">Explore {NOTCH.name} <span aria-hidden="true">↗</span></a>
              </Reveal>
            </div>
            <Reveal delay={160} as="div" className="focus-mark" aria-hidden="true">
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8b8b8b' }}>v{NOTCH.version} · free · windows</div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight" aria-label="Contact">
        <div className="container">
          <Reveal as="div" className="sec-head">
            <div className="label"><span className="tick">—</span> Talk to us</div>
            <h2 className="h2">Questions, ideas, partnership — we read everything.</h2>
          </Reveal>
          <Reveal delay={100} style={{ marginTop: 28 }}>
            <Link className="btn btn-primary" to="/contact">Contact {SITE.company} <span className="arw">→</span></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

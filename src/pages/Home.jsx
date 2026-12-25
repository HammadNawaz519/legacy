import { Link } from 'react-router-dom';
import usePageMeta from '../lib/usePageMeta.js';
import Reveal from '../components/Reveal.jsx';
import PillArt from '../components/PillArt.jsx';
import { SITE, NOTCH } from '../config.js';

const PRINCIPLES = [
  { no: '01', t: 'Clarity first', d: 'Every screen answers one question: what am I doing, and what comes next. If the interface needs a manual, the design failed.' },
  { no: '02', t: 'Useful over clever', d: 'Features earn their place. We would rather ship three things done well than ten done half. The last pixel matters as much as the first.' },
  { no: '03', t: 'Craft as a system', d: 'Grids, type and motion are systems, not decoration. One accent, one logic, one standard — repeated until it disappears.' },
];

export default function Home() {
  usePageMeta(
    'Legacy — Independent Product Company',
    'Legacy is a small, independent product company. Notch Bar is our first product: a live pill pinned to the top of your screen.'
  );

  return (
    <>
      {/* 01 — HERO */}
      <section className="hero" aria-label="Introduction">
        <div className="container">
          <div className="grid12">
            <div className="hero-copy">
              <Reveal as="div" className="label"><span className="tick">—</span> {SITE.classification} <span className="mono-end">{SITE.base}</span></Reveal>
              <Reveal delay={60}>
                <h1 className="display">We build useful things for a digital world.</h1>
              </Reveal>
              <Reveal delay={120}>
                <p className="lead">Legacy is a small, independent company. We design and build our own software, ship it to real users, and keep improving it. {NOTCH.fullName} is our first product.</p>
              </Reveal>
              <Reveal delay={180} className="hero-ctas">
                <Link className="btn btn-primary" to="/notch">Explore {NOTCH.name} <span className="arw">↗</span></Link>
                <Link className="btn btn-ghost" to="/about">About us <span className="arw">→</span></Link>
              </Reveal>
              <Reveal delay={240} className="hero-index">
                <span>Design</span><span>·</span><span>Engineering</span><span>·</span><span className="acc">{NOTCH.name}</span>
                <span className="scroll">Scroll to explore <span aria-hidden="true">↓</span></span>
              </Reveal>
            </div>
            <div className="hero-art">
              <Reveal delay={200}>
                <figure>
                  <PillArt />
                  <figcaption><span>{NOTCH.fullName} — pinned to the top edge</span><span className="acc">fig. 01</span></figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — FIRST PRODUCT */}
      <section className="featured" aria-label="Featured product">
        <div className="container">
          <div className="grid12">
            <div className="feat-text">
              <Reveal as="div" className="label"><span className="tick">—</span> 01 / First product</Reveal>
              <Reveal delay={60}>
                <h2 className="wordmark" style={{ fontSize: 'clamp(44px, 5vw, 72px)' }}>{NOTCH.name}</h2>
                <p className="statusline" style={{ margin: '12px 0 20px' }}><span className="dot" aria-hidden="true"></span> v{NOTCH.version} · {NOTCH.status} · {NOTCH.price} · Windows</p>
              </Reveal>
              <Reveal delay={120}>
                <p className="lead" style={{ fontSize: 16 }}>{NOTCH.oneLine}</p>
              </Reveal>
              <Reveal delay={180} style={{ display: 'grid', gap: 12, marginTop: 28 }}>
                <Link className="btn btn-primary" to="/notch">Explore {NOTCH.name} <span className="arw">↗</span></Link>
              </Reveal>
              <Reveal delay={220}><p className="fine">The live, working version of this pill sits pinned to the top of the {NOTCH.name} page — hover it.</p></Reveal>
            </div>
            <div className="feat-visual">
              <Reveal delay={120}>
                <div className="stage" role="img" aria-label={`Illustration of ${NOTCH.fullName} pinned to the top edge of a page`}>
                  <div className="stage-edge">
                    <div className="stage-pill">
                      14:32
                      <span className="bars" aria-hidden="true"><i style={{ height: 6 }} /><i style={{ height: 11 }} /><i style={{ height: 8 }} /><i style={{ height: 12 }} /><i style={{ height: 5 }} /></span>
                    </div>
                  </div>
                  <div className="stage-body">
                    <div className="stage-block tall" style={{ gridColumn: '1 / span 5' }} />
                    <div className="stage-block wide" style={{ gridColumn: '7 / span 6' }} />
                    <div className="stage-block wide" style={{ gridColumn: '1 / span 4' }} />
                    <div className="stage-block tall" style={{ gridColumn: '6 / span 3', height: 90 }} />
                    <div className="stage-block wide" style={{ gridColumn: '9 / span 4', height: 44 }} />
                  </div>
                </div>
                <p className="stage-cap"><span>{NOTCH.fullName} — pinned to the top edge</span><span className="acc">fig. 02</span></p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — POINT OF VIEW */}
      <section className="statement dark" aria-label="Point of view">
        <div className="container">
          <div className="grid12">
            <Reveal as="div" className="label" style={{ gridColumn: '1 / -1', marginBottom: 40 }}><span className="tick">—</span> 02 / Point of view</Reveal>
            <Reveal delay={80} as="div" style={{ gridColumn: 'span 8' }}>
              <h2>Software should feel like a tool, not a tax.</h2>
            </Reveal>
            <Reveal delay={140} as="div" className="sup" style={{ gridColumn: 'span 4' }}>
              <p>That sentence is the whole company. Notch Bar exists because the top of a screen was wasted space — and because most software adds friction instead of removing it. We build the opposite.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 — HOW WE BUILD */}
      <section className="principles" aria-label="How we build">
        <div className="container">
          <Reveal as="div" className="sec-head" style={{ marginBottom: 40 }}>
            <div className="label"><span className="tick">—</span> 03 / How we build</div>
            <h2 className="h2">Three rules, kept on every project.</h2>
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

      {/* 05 — THE PEOPLE */}
      <section className="people" aria-label="The people">
        <div className="container">
          <div className="grid12">
            <div className="people-text">
              <Reveal as="div" className="label" style={{ marginBottom: 20 }}><span className="tick">—</span> 04 / The people</Reveal>
              <Reveal delay={60}>
                <h2 className="h2">Small on purpose.</h2>
                <p className="lead" style={{ fontSize: 16, marginTop: 16 }}>Legacy is run by one builder — close enough to the user to hear them, small enough to move fast. When a second product lands, the team grows with it.</p>
              </Reveal>
              <Reveal delay={140} style={{ marginTop: 28 }}>
                <Link className="tlink" to="/about">About the company <span aria-hidden="true">→</span></Link>
              </Reveal>
            </div>
            <div className="people-visual">
              <Reveal delay={100} className="founder-block">
                <div className="fn">{SITE.founder.name}</div>
                <div className="fr">{SITE.founder.role}</div>
                <p className="fine" style={{ margin: 0 }}>{SITE.founder.bio}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — CLOSING CTA */}
      <section className="closing section-tight" aria-label="Get started">
        <div className="container">
          <Reveal as="div" className="label" style={{ marginBottom: 20 }}><span className="tick">—</span> 05 / Next</Reveal>
          <Reveal delay={60}>
            <h2>See {NOTCH.name} in motion.</h2>
            <p className="lead">On the {NOTCH.name} page, a working version of the pill is pinned to the top of your screen. Hover it — it opens.</p>
          </Reveal>
          <Reveal delay={140} style={{ marginTop: 32 }}>
            <Link className="btn btn-primary btn-lg" to="/notch">Explore {NOTCH.name} <span className="arw">↗</span></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

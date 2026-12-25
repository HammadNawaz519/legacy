import { Link } from 'react-router-dom';
import usePageMeta from '../lib/usePageMeta.js';
import Reveal from '../components/Reveal.jsx';
import { NOTCH, SITE } from '../config.js';

const FEATURES = [
  { no: '01', t: 'Music & lyrics', d: 'The pill shows the track from any app — with transport, seek and word-synced lyrics when a track carries timing data.' },
  { no: '02', t: 'Focus & timers', d: 'Pomodoro with a depleting ring, plus a countdown timer and stopwatch on the same page.' },
  { no: '03', t: 'To-dos & water', d: 'Tasks with due times, and a daily water target that nags you gently instead of loudly.' },
  { no: '04', t: 'Clipboard & shelf', d: 'Last-copied items one tap away, and a drop-shelf for the files you are about to send.' },
  { no: '05', t: 'System & power', d: 'Volume, brightness, Wi-Fi, Bluetooth, microphone — and the switches you only use once a day.' },
  { no: '06', t: 'Phone & plugins', d: 'Your Android phone mirrored into the pill over an encrypted link, and JSON plugins for anything else.' },
];

const STEPS = [
  { no: '01', t: 'Hover the pill', d: 'The pill sits pinned to the top edge of the screen. Hover it and it opens — no click, no menu dive.' },
  { no: '02', t: 'Pick a page', d: 'Sixteen pages on one pill: music, focus, to-do, system, phone and more. The dots under the notch flip between them.' },
  { no: '03', t: 'Move on', d: 'It collapses back to a slim clock and gets out of the way. One hover brings it back, wherever you are.' },
];

const FAQ = [
  { q: 'What is Notch Bar?', a: 'A free Windows overlay: a black pill pinned to the top edge of your screen that becomes your music player, timer, to-do list, system controls and phone mirror — one hover away.' },
  { q: 'Do I need an account?', a: 'No. There is no sign-in, no telemetry and no tracking. It installs with one .exe and no admin rights.' },
  { q: 'What does the phone link do?', a: 'Optionally mirrors an Android phone into the pill: notifications, calls, texts and files, over an encrypted link. It is off by default — nothing mirrors unless you connect a phone.' },
  { q: 'What does it cost?', a: 'Free, under a noncommercial license: use, modify and share. Every release publishes its SHA-256 so you can verify what you download.' },
  { q: 'Which systems does it run on?', a: 'Windows 10 (version 2004 or later) and Windows 11. The optional phone link needs Android 8 or newer.' },
];

export default function Notch() {
  usePageMeta(
    `Notch Bar — a product by ${SITE.company}`,
    'Notch Bar is a free Windows overlay: a black pill pinned to the top of your screen that becomes your music player, timer, to-do list and phone — one hover away.'
  );

  return (
    <>
      {/* product hero */}
      <section className="phero" aria-label={`${NOTCH.fullName} introduction`}>
        <div className="container">
          <div className="grid12">
            <div className="phero-copy">
              <Reveal as="div" className="label"><span className="tick">—</span> A product by {SITE.company}</Reveal>
              <Reveal delay={60}>
                <h1 className="display">The top of your screen, finally alive.</h1>
              </Reveal>
              <Reveal delay={120}>
                <p className="lead" style={{ marginInline: 'auto' }}>{NOTCH.oneLine}</p>
              </Reveal>
              <Reveal delay={180} className="phero-ctas">
                <a className="btn btn-primary" href={NOTCH.downloadUrl} target="_blank" rel="noopener noreferrer">Open {NOTCH.fullName} <span className="arw">↗</span></a>
                <a className="btn btn-ghost" href="#how">How it works <span className="arw">↓</span></a>
              </Reveal>
              <Reveal delay={240}>
                <p className="hint"><b>◄</b> Hover the pill in the top-left corner — it is live. A working UI of {NOTCH.fullName}, running in your browser.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* feature index */}
      <section aria-label="Capabilities">
        <div className="container">
          <Reveal as="div" className="sec-head" style={{ marginBottom: 48 }}>
            <div className="label"><span className="tick">—</span> What it is</div>
            <h2 className="h2">Six ideas, numbered like a spec sheet.</h2>
            <p className="lead">Every feature earns its place. Here they are, in the order you will actually use them.</p>
          </Reveal>
          <div className="feat-index">
            {FEATURES.map((f, i) => (
              <Reveal key={f.no} delay={i * 60} as="div" className="frow">
                <span className="no">{f.no}</span>
                <div><h3>{f.t}</h3><p>{f.d}</p></div>
                <span className="arw" aria-hidden="true">→</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="steps" id="how" aria-label="How it works">
        <div className="container">
          <Reveal as="div" className="sec-head" style={{ marginBottom: 48 }}>
            <div className="label"><span className="tick">—</span> How it works</div>
            <h2 className="h2">Three moves. No setup ritual.</h2>
          </Reveal>
          <div className="grid12">
            {STEPS.map((s, i) => (
              <Reveal key={s.no} delay={i * 80} as="div" className="step">
                <div className="no">{s.no}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* download / facts */}
      <section className="get" id="download" aria-label="Download">
        <div className="container">
          <Reveal>
            <div className="panel">
              <div>
                <h2>Get {NOTCH.fullName}. It’s free.</h2>
                <p>{NOTCH.platform}. No account, no telemetry, no tracking.</p>
                <div style={{ display: ‘flex’, gap: 12, flexWrap: ‘wrap’ }}>
                  <a className="btn btn-accent" href={NOTCH.downloadUrl} target="_blank" rel="noopener noreferrer">Open {NOTCH.fullName} <span className="arw">↗</span></a>
                  <Link className="btn btn-ghost" to="/contact">Questions? Write to us</Link>
                </div>
                <p className="note">The live app is hosted at <a href={NOTCH.downloadUrl} target="_blank" rel="noopener noreferrer" style={{ color: ‘var(--accent)’, textDecoration: ‘none’, borderBottom: ‘1.5px solid var(--accent)’ }}>thenotchbar.vercel.app</a></p>
              </div>
              <div>
                <div className="facts">
                  {NOTCH.facts.map(f => (
                    <div className="fact" key={f.l}><span className="k">{f.l}</span><span>{f.r}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" aria-label="Frequently asked questions">
        <div className="container">
          <Reveal as="div" className="sec-head" style={{ marginBottom: 40 }}>
            <div className="label"><span className="tick">—</span> FAQ</div>
            <h2 className="h2">The questions people actually ask.</h2>
          </Reveal>
          {FAQ.map(f => (
            <Reveal as="div" key={f.q}>
              <details>
                <summary><span className="q">Q.</span> {f.q} <span className="plus" aria-hidden="true">+</span></summary>
                <p>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* closing */}
      <section className="closing section-tight dark" aria-label="Get started">
        <div className="container">
          <Reveal as="div" className="sec-head">
            <div className="label"><span className="tick">—</span> One pill, one hover</div>
            <h2 className="h2">The top of your screen, working for you.</h2>
          </Reveal>
          <Reveal delay={100} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
            <a className="btn btn-accent btn-lg" href={NOTCH.downloadUrl} target="_blank" rel="noopener noreferrer">Open {NOTCH.fullName} <span className="arw">↗</span></a>
            <Link className="btn btn-ghost" to="/">Back to {SITE.company}</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { useEffect, useRef, useState } from 'react';

/* ============================================================
   NotchBar — a working UI of the Notch Bar product, in React.
   A black pill pinned to the top edge: idle clock when closed,
   live pages when open (music / focus / to-do / system /
   clipboard). Data mirrors the real app's demo content.
   ============================================================ */

const TRACKS = [
  { t: 'River of Sodium', a: 'Fathom — Night Drives', len: 194, src: 'Cider', art: ['#2c64b8', '#5a3ad0'] },
  { t: 'Signal Works', a: 'Meridian Tapes — Grid', len: 172, src: 'Spotify', art: ['#2f4d8a', '#7a4dd0'] },
  { t: 'Vantage Point', a: 'Hexlab — Orbits', len: 218, src: 'SMTC', art: ['#3b2f8f', '#1d6fa8'] },
];
const TODOS0 = [
  { id: 1, txt: 'Ship the glass demo', done: true, due: '' },
  { id: 2, txt: 'Answer Vantage', done: false, due: '14:30' },
  { id: 3, txt: 'Review v3.1 beta notes', done: false, due: '17:00' },
  { id: 4, txt: 'Book dentist', done: false, due: '' },
];
const CLIPS = [
  { v: 'git commit -m "fix: notch spring overshoot"', k: 'CMD' },
  { v: '#4338CA', k: 'CLR' },
  { v: 'https://notchbar.dev/docs/peek', k: 'URL' },
  { v: 'D:\\specs\\notch-spec.md', k: 'FILE' },
];
const PAGES = [
  { k: 'music', l: 'Music' },
  { k: 'focus', l: 'Focus' },
  { k: 'todo', l: 'To-do' },
  { k: 'sys', l: 'System' },
  { k: 'clip', l: 'Clipboard' },
];
const MODES = { focus: 25 * 60, break: 5 * 60 };

const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const Ic = {
  play: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>,
  pause: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" /></svg>,
  prev: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" /></svg>,
  next: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6z" /></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 12.5 9.5 17.5 19.5 6.5" /></svg>,
  reset: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.75 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" /></svg>,
  wifi: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21l-2.1-2.1c.7-.6 1.6-.9 2.6-.9s1.9.3 2.6.9L12 21zM1.8 9.2l1.6 1.6C5.7 8.5 8.7 7.1 12 7.1s6.3 1.4 8.6 3.7l1.6-1.6C19.6 6.5 16 4.9 12 4.9S4.4 6.5 1.8 9.2zM5 12.4l1.6 1.6c1.4-1.2 3.2-1.9 5.4-1.9s4 .7 5.4 1.9l1.6-1.6C17.3 11.7 14.8 10.9 12 10.9s-5.3.8-7 2.5zM8.6 16L10 14.6c.6-.4 1.4-.7 2-.7s1.4.3 2 .7L15.4 16c-.8-.6-1.8-1-2.9-1s-2.1.4-2.9 1z" /></svg>,
  bt: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L8 6h2v6H8l-2 2 4 4V2l4 4-4 4h2V4h2L12 2zm0 16l-2-2h2v-6h2l2-2-4-4v14l2 2h-2z" /></svg>,
  batt: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 4h-2V2h-4v2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-3 15h-2v-4h-2v-2h2v-4h2v4h2v2h-2v4z" /></svg>,
  bolt: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 2 5 13.5h5.5L9.5 22 19 9.5h-5.8z" /></svg>,
};

export default function NotchBar() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState('music');
  const [now, setNow] = useState(() => new Date());

  /* music */
  const [ti, setTi] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(37);
  const track = TRACKS[ti];

  /* focus */
  const [mode, setMode] = useState('focus');
  const [run, setRun] = useState(false);
  const [left, setLeft] = useState(MODES.focus);

  /* to-do */
  const [todos, setTodos] = useState(TODOS0);
  const [newTodo, setNewTodo] = useState('');

  /* system */
  const [vol, setVol] = useState(62);
  const [bri, setBri] = useState(80);
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(false);

  /* clipboard */
  const [copied, setCopied] = useState('');

  const closeT = useRef(null);

  /* clock */
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  /* music playback (fake progress) */
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setPos(p => {
        if (p + 1 >= track.len) {
          setTi(i => (i + 1) % TRACKS.length);
          return 0;
        }
        return p + 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [playing, track.len]);

  /* focus timer */
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => {
      setLeft(l => {
        if (l <= 1) {
          setRun(false);
          setMode(m => {
            const next = m === 'focus' ? 'break' : 'focus';
            setLeft(MODES[next]);
            return next;
          });
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [run]);

  /* esc closes */
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => () => clearTimeout(closeT.current), []);

  const enter = () => { clearTimeout(closeT.current); setOpen(true); };
  const leave = () => { closeT.current = setTimeout(() => setOpen(false), 700); };

  const seek = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setPos(Math.round(p * track.len));
  };

  const addTodo = () => {
    const txt = newTodo.trim();
    if (!txt) return;
    setTodos(ts => [...ts, { id: Date.now(), txt, done: false, due: '' }]);
    setNewTodo('');
  };

  const copy = async (v) => {
    try { await navigator.clipboard.writeText(v); } catch { /* ignore */ }
    setCopied(v);
    setTimeout(() => setCopied(''), 1400);
  };

  const clock = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
  const C = 2 * Math.PI * 52;
  const total = MODES[mode];

  return (
    <div className="nb" onMouseEnter={enter} onMouseLeave={leave} role="dialog" aria-label={`Notch Bar — live UI preview. Currently: ${PAGES.find(p => p.k === page)?.l}`}>
      <div className={`nb-pill ${open ? 'open' : ''}`}>
        {open ? (
          <>
            <div className="nb-dots">
              {PAGES.map(p => (
                <button key={p.k} className={p.k === page ? 'on' : ''} onClick={() => setPage(p.k)} aria-label={`Page: ${p.l}`}>
                  {p.l}
                </button>
              ))}
            </div>
            <div className={`nb-page p-${page}`} key={page}>
              {page === 'music' && (
                <>
                  <div className="nb-mrow">
                    <span className="nb-art" style={{ background: `linear-gradient(135deg, ${track.art[0]}, ${track.art[1]})` }}>
                      {playing ? Ic.pause : Ic.play}
                    </span>
                    <div className="nb-mt">
                      <b>{track.t}</b>
                      <span>{track.a}</span>
                    </div>
                    <span className="nb-src">{track.src}</span>
                  </div>
                  <div className="nb-seek" onClick={seek} aria-label="Seek">
                    <i style={{ ['--seek']: `${(pos / track.len) * 100}%` }} />
                  </div>
                  <div className="nb-times"><span>{fmt(pos)}</span><span>-{fmt(track.len - pos)}</span></div>
                  <div className="nb-ctrls">
                    <button onClick={() => { setTi((ti + TRACKS.length - 1) % TRACKS.length); setPos(0); }} aria-label="Previous track">{Ic.prev}</button>
                    <button className="big" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause' : 'Play'}>{playing ? Ic.pause : Ic.play}</button>
                    <button onClick={() => { setTi((ti + 1) % TRACKS.length); setPos(0); }} aria-label="Next track">{Ic.next}</button>
                  </div>
                </>
              )}

              {page === 'focus' && (
                <div className="nb-focus">
                  <div className="nb-ringwrap">
                    <svg viewBox="0 0 120 120">
                      <circle className="bgc" cx="60" cy="60" r="52" fill="none" strokeWidth="6" />
                      <circle
                        className="fgc" cx="60" cy="60" r="52" fill="none" strokeWidth="6" strokeLinecap="round"
                        strokeDasharray={C} strokeDashoffset={C * (1 - left / total)}
                      />
                    </svg>
                    <div className="nb-pt">
                      <b>{fmt(left)}</b>
                      <span>{mode === 'focus' ? 'Focus' : 'Break'}</span>
                    </div>
                  </div>
                  <div className="nb-pillrow">
                    <button className={`nb-pillbtn primary ${run ? 'on' : ''}`} onClick={() => setRun(r => !r)}>
                      {run ? Ic.pause : Ic.play}
                      {run ? 'Pause' : 'Start'}
                    </button>
                    <button className="nb-pillbtn" onClick={() => { setRun(false); setLeft(total); }}>{Ic.reset}Reset</button>
                    <button className="nb-pillbtn" onClick={() => { const n = mode === 'focus' ? 'break' : 'focus'; setMode(n); setLeft(MODES[n]); setRun(false); }}>{n === 'break' ? 'Focus' : 'Break'}</button>
                  </div>
                </div>
              )}

              {page === 'todo' && (
                <>
                  <div className="nb-sub"><span>To-do</span><span>{todos.filter(t => t.done).length}/{todos.length}</span></div>
                  <div className="nb-tlist">
                    {todos.map(t => (
                      <div key={t.id} className={`nb-trow ${t.done ? 'done' : ''}`} role="button" tabIndex={0}
                        aria-pressed={t.done}
                        onClick={() => setTodos(ts => ts.map(x => x.id === t.id ? { ...x, done: !x.done } : x))}
                        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setTodos(ts => ts.map(x => x.id === t.id ? { ...x, done: !x.done } : x)); }}>
                        <span className="nb-tcheck">{Ic.check}</span>
                        <span className="txt">{t.txt}</span>
                        {t.due && <span className="due">{t.due}</span>}
                      </div>
                    ))}
                  </div>
                  <div className="nb-tadd">
                    <input
                      value={newTodo}
                      maxLength={60}
                      placeholder="Add a task…"
                      onChange={e => setNewTodo(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && addTodo()}
                    />
                  </div>
                </>
              )}

              {page === 'sys' && (
                <>
                  <div className="nb-sub"><span>System</span><span className="nb-bat">{Ic.batt}84%{Ic.bolt}</span></div>
                  <div className="nb-srow">
                    {Ic.wifi}
                    <input type="range" min="0" max="100" value={vol} onChange={e => setVol(+e.target.value)} aria-label="Volume" />
                    <span className="v">{vol}%</span>
                    <button className="nb-tog" aria-pressed={wifi} aria-label="Wi-Fi" onClick={() => setWifi(w => !w)} />
                  </div>
                  <div className="nb-srow">
                    {Ic.bt}
                    <input type="range" min="0" max="100" value={bri} onChange={e => setBri(+e.target.value)} aria-label="Brightness" />
                    <span className="v">{bri}%</span>
                    <button className="nb-tog" aria-pressed={bt} aria-label="Bluetooth" onClick={() => setBt(b => !b)} />
                  </div>
                </>
              )}

              {page === 'clip' && (
                <>
                  <div className="nb-sub"><span>Clipboard</span><span>tap to copy</span></div>
                  <div className="nb-tlist">
                    {CLIPS.map(c => (
                      <div key={c.k + c.v} className={`nb-cliprow ${copied === c.v ? 'copied' : ''}`} role="button" tabIndex={0}
                        onClick={() => copy(c.v)}
                        onKeyDown={e => { if (e.key === 'Enter') copy(c.v); }}>
                        <span className="kind">{c.k}</span>
                        <span className="val">{c.v}</span>
                        <span className="cp">{copied === c.v ? 'copied' : 'copy'}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </>
        ) : (
          <div className="nb-idle">
            <span className="nb-time" aria-hidden="true">{clock}</span>
            {playing && (
              <span className="nb-min">
                {Ic.play}
                <span>{track.t}</span>
                <i style={{ width: `${(pos / track.len) * 100}%` }} />
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

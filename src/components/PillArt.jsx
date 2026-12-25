/* Static, art-directed illustration of the Notch Bar pill:
   the pill pinned to a top edge, open on its music page, with
   the dot row and spec annotations. Pure SVG — no external assets. */
export default function PillArt() {
  return (
    <svg viewBox="0 0 560 430" role="img" aria-label="Illustration of the Notch Bar pill: pinned to the top of the screen, open on its music page" style={{ width: '100%', height: 'auto', color: 'var(--ink)' }}>
      {/* screen edge */}
      <line x1="0" y1="56" x2="560" y2="56" stroke="var(--line-2)" strokeWidth="1.5" />
      <text x="12" y="48" fontFamily="var(--mono)" fontSize="10" letterSpacing="2" fill="var(--ink-2)">TOP OF SCREEN</text>

      {/* the pill */}
      <path d="M190 56h180v10a10 10 0 0 1-10 10H200a10 10 0 0 1-10-10z" fill="var(--pill)" />
      <text x="280" y="66" textAnchor="middle" fontFamily="var(--mono)" fontSize="11" fill="#fff" letterSpacing="1">14:32</text>

      {/* open panel */}
      <path d="M70 76h420v220a22 22 0 0 1-22 22H92a22 22 0 0 1-22-22z" fill="var(--pill)" />

      {/* dot row */}
      {[0, 1, 2, 3, 4].map(i => (
        <rect key={i} x={208 + i * 30} y="94" width={i === 0 ? 26 : 10} height="10" rx="5" fill={i === 0 ? 'var(--accent)' : '#3a3a3a'} />
      ))}

      {/* art + track */}
      <rect x="94" y="120" width="46" height="46" rx="10" fill="url(#artGrad)" />
      <path d="M114 134v18l14-9z" fill="#fff" opacity="0.9" />
      <text x="152" y="138" fontFamily="var(--font)" fontSize="14" fontWeight="600" fill="#fff">River of Sodium</text>
      <text x="152" y="156" fontFamily="var(--font)" fontSize="11" fill="#9a9a9a">Fathom — Night Drives</text>

      {/* progress */}
      <rect x="94" y="184" width="372" height="3" rx="1.5" fill="#333" />
      <rect x="94" y="184" width="152" height="3" rx="1.5" fill="var(--accent)" />
      <text x="94" y="204" fontFamily="var(--mono)" fontSize="9" fill="#8f8f8f">0:41</text>
      <text x="466" y="204" textAnchor="end" fontFamily="var(--mono)" fontSize="9" fill="#8f8f8f">-2:33</text>

      {/* transport */}
      <circle cx="238" cy="234" r="12" fill="none" stroke="#4a4a4a" strokeWidth="1.5" />
      <path d="M234 228v12l10-6z" fill="#fff" />
      <circle cx="280" cy="234" r="16" fill="var(--accent)" />
      <path d="M276 227v14l11-7z" fill="#fff" />
      <circle cx="322" cy="234" r="12" fill="none" stroke="#4a4a4a" strokeWidth="1.5" />
      <path d="M318 228v12l9-6z" fill="#fff" />

      {/* bottom hint line in panel */}
      <line x1="94" y1="262" x2="466" y2="262" stroke="#2a2a2a" strokeWidth="1" />
      <text x="94" y="282" fontFamily="var(--mono)" fontSize="9" letterSpacing="1.5" fill="#6f6f6f">16 PAGES · ONE PILL · HOVER TO OPEN</text>

      {/* annotations */}
      <g fontFamily="var(--mono)" fontSize="9.5" letterSpacing="1.5">
        <line x1="452" y1="61" x2="500" y2="61" stroke="var(--line-2)" strokeWidth="1" />
        <text x="506" y="64" fill="var(--ink-2)">PINNED · EDGE</text>
        <text x="506" y="76" fill="var(--accent)">HOVER</text>

        <line x1="100" y1="318" x2="140" y2="318" stroke="var(--line-2)" strokeWidth="1" />
        <line x1="140" y1="318" x2="140" y2="342" stroke="var(--line-2)" strokeWidth="1" />
        <text x="14" y="330" fill="var(--ink-2)">MUSIC · FOCUS · TO-DO</text>
        <text x="14" y="344" fill="var(--ink-2)">SYSTEM · PHONE · +11</text>

        <text x="546" y="330" textAnchor="end" fill="var(--ink-2)">PLAIN BLACK</text>
        <text x="546" y="344" textAnchor="end" fill="var(--ink-2)">OR LIQUID GLASS</text>
      </g>

      <defs>
        <linearGradient id="artGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2c64b8" />
          <stop offset="1" stopColor="#5a3ad0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

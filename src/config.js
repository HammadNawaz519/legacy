/* ============================================================
   Single source of truth for facts. [CONFIRM] items below are
   placeholders to replace with approved values before launch
   (see Architecture.md §15.3).
   ============================================================ */

export const SITE = {
  company: 'Legacy',
  classification: 'Independent product company',
  base: 'Lahore, Pakistan',            // [CONFIRM: real base location]
  email: 'hello@legacy.website',      // [CONFIRM: real contact email]
  year: 2026,
  founder: {
    name: 'Hammad Nawaz',             // [CONFIRM: approved public founder detail]
    role: 'Founder · Product & Engineering',
    bio: 'Hammad designs and builds Legacy’s products across the whole stack — interface, system and code. He started with one question: what if the space you waste most on a computer became the most useful place on it?',
  },
  social: {
    github: '',                        // [CONFIRM] fill in to show in footer
    docs: '',
    changelog: '',
  },
};

export const NOTCH = {
  name: 'Notch',
  fullName: 'Notch Bar',
  version: '3.1',
  status: 'Available',
  platform: 'Windows 10 (2004 or later) / 11',
  price: 'Free',
  downloadUrl: '#',                   // [CONFIRM: point at the real release / download URL]
  oneLine:
    'A black pill pinned to the top of your screen that becomes your music player, your timer, your to-do list and your phone — one hover away.',
  facts: [
    { l: 'Cost', r: 'Free — noncommercial license' },
    { l: 'Install', r: 'One .exe, no admin rights' },
    { l: 'Account', r: 'None. No telemetry, no tracking.' },
    { l: 'Phone link', r: 'Optional · encrypted · off by default' },
    { l: 'Verify', r: 'SHA-256 published with every release' },
  ],
};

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
  founders: [
    {
      name: 'Hammad Nawaz',
      role: 'Co-founder · Product & Engineering',
      bio: 'Hammad builds Legacy’s software across the whole stack — system, interface and code. He started with one question: what if the space you waste most on a computer became the most useful place on it?',
    },
    {
      name: 'Bilal',                 // [CONFIRM: full public name]
      role: 'Co-founder · Design & Craft',
      bio: 'Bilal owns the standard: the grid, the type, the motion and the details. Every release has to meet it, and usually does.',
    },
  ],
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
  downloadUrl: 'https://thenotchbar.vercel.app',   // live Notch Bar site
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

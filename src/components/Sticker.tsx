import type { Page } from '../pages';

const art = {
  journey: (
    <g transform="rotate(-8 60 60)">
      <path d="m5 99 18-53 25-10 30 16 25-9 11 54-33 10-36-14-34 12q-7 2-6-6Z" fill="#fffdf2"/>
      <path d="m12 98 15-48 17-7-3 45Zm38-55 24 13 2 44-28-12Zm31 14 18-8 9 44-25 7Z" fill="#90dc94" stroke="none"/>
      <path d="m22 64 20 9 16-3 22 8 24-11" stroke="#fcfffc" strokeWidth="9" fill="none"/>
      <path strokeWidth="2.4" d="M48 37 45 93m33-41 3 54"/>
      <path d="M25 85q6-9 22-6t18-12" fill="none" strokeWidth="3" strokeDasharray="3 6"/>
      <g className="pin">
        <path d="M65 69Q34 42 41 23C51-8 98 4 89 34q-3 12-24 35Z" fill="#ff7061"/>
        <circle cx="65" cy="29" r="10" fill="#fff"/>
        <path d="M51 20q3-5 9-6" stroke="#ffcfbe"/>
      </g>
    </g>
  ),
  proposals: (
    <g transform="rotate(-21 60 60)">
      <path d="m33 67 1 31q1 6 8 6h9q6 0 4-8l-5-30Z" fill="#94c5e7"/>
      <path d="M29 40H18Q5 40 5 55t13 15h13Z" fill="#ff7363"/>
      <path d="M46 40h-17q-9 0-9 15t9 16h18q13 1 36 18V21Q61 39 46 40Z" fill="white"/>
      <path d="M41 41q-6 14 0 29"/>
      <ellipse cx="83" cy="55" rx="15" ry="36" fill="#ff785d"/>
      <path d="M70 45c16-1 17 24 0 20q-2-8 0-20Z" fill="#ffd45c"/>
      <path className="shout" d="m104 38 8-5m-6 23h10m-12 17 7 5" strokeWidth="4.5"/>
      <path d="m50 61 12 3" stroke="#b6d4ec" strokeWidth="6"/>
    </g>
  ),
  projects: (
    <g transform="rotate(8 60 60)">
      <rect x="14" y="23" width="92" height="67" rx="9" fill="#fffdf6"/>
      <rect x="21" y="30" width="78" height="52" rx="4" fill="#76bdf2"/>
      <path d="M25 33h49L35 80H24Z" fill="#9ad6ff" stroke="none"/>
      <path d="M5 88h110q-1 13-13 13H18Q6 101 5 88Z" fill="#bccde7"/>
      <path d="M47 89q0 5 4 5h18q4 0 4-5"/>
      <path className="brackets" d="m46 46-11 10 11 10m28-20 11 10-11 10m-18 3 8-26" strokeWidth="5" fill="none"/>
      <path d="m98 7 5 11 11 5-11 4-5 12-4-12-11-4 11-5Z" fill="#ffe560" strokeWidth="3"/>
    </g>
  ),
  blog: (
    <g transform="rotate(-10 60 60)">
      <rect x="17" y="13" width="76" height="95" rx="9" fill="#ff9976"/>
      <rect x="26" y="13" width="67" height="88" rx="6" fill="#fff"/>
      <path d="M13 33h16M13 55h16M13 78h16M42 32h33M42 48h23M42 64h14"/>
      <g className="pencil">
        <path d="m57 87 7-21 40-38q7-5 13 5 3 6-1 9L75 82Z" fill="#ffdc55"/>
        <path d="M64 66 75 82 57 87Z" fill="#ffe3bf"/>
        <path d="m95 37 13 13"/>
      </g>
    </g>
  ),
  contact: (
    <g className="envelope">
      <path d="M8 50 55 12q5-4 10 0l47 38v46q0 10-10 10H18Q8 106 8 96Z" fill="#ffc245"/>
      <g className="letter">
        <rect x="22" y="24" width="76" height="62" rx="6" fill="white"/>
        <path d="M60 67C22 48 50 29 60 44 72 29 97 48 60 67Z" fill="#ff796e"/>
      </g>
      <path d="M8 50 60 83 112 50v46q0 10-10 10H18Q8 106 8 96Z" fill="#ffe378"/>
      <path d="m12 101 40-26q8-6 16 0l40 26" fill="#ffe989"/>
    </g>
  ),
  identities: (
    <g transform="rotate(-8 60 60)">
      <rect x="8" y="23" width="104" height="82" rx="13" fill="#fff"/>
      <rect className="clip" x="47" y="11" width="26" height="23" rx="6" fill="#ff947d"/>
      <image href="/tofu.svg" x="15" y="36" width="54" height="54"/>
      <path d="M74 52h24M74 64h17M74 76h21"/>
    </g>
  ),
};

export function Sticker({ kind }: { kind: Exclude<Page, 'home'> }) {
  return (
    <svg viewBox="0 0 120 120" className="sticker" fill="none" stroke="currentColor"
      strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {art[kind]}
    </svg>
  );
}

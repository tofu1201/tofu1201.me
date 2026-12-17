function Cloud({ side }: { side: string }) {
  return (
    <svg className={`cloud ${side}`} aria-hidden="true" viewBox="0 0 176 80" fill="white">
      <path d="M17 72C-7 71 1 30 34 35 45-12 115-4 119 36q27-10 33 9c24-4 30 27 7 27Z" />
      <path d="M8 62q4 9 60 2 58-8 98 1l5-3q-2 10-12 10H17Z" fill="#e5f6ff"/>
    </svg>
  );
}

export function Landscape() {
  return (
    <div className="scenery" aria-hidden="true">
      <Cloud side="west" /><Cloud side="high" /><Cloud side="east" />
      <svg className="hills" viewBox="0 0 1440 240" preserveAspectRatio="none">
        <defs>
          <g id="daisy" stroke="currentColor" strokeWidth="2.8">
            <path d="M0-12C9-28 22-13 12-4 33-2 24 16 11 10 12 30-10 26-8 11-26 20-33-3-14-4-28-17-6-26 0-12Z" fill="#fff"/>
            <circle r="6" fill="#ffce42"/>
          </g>
          <g id="tuft" stroke="#3f8664" fill="none" strokeWidth="3.5" strokeLinecap="round">
            <path d="M0 0q-5-8-11-10M3 0l3-13m3 14 9-7"/>
          </g>
        </defs>
        <path fill="#fff" d="M0 12q51 1 65 45 66-14 93 65 50-7 74 39 38-16 72 13 58-28 91 23l638-12q34-45 84-27 53-49 109-26 19-57 75-45 3-53 60-42 32-45 79-42v237H0Z"/>
        <path fill="#a0e3c4" stroke="#478b87" strokeWidth="2.5" d="M-5 85Q128 75 285 203q173-51 347 7 178-96 348-17 188-129 358-45l110-29v130H-5Z"/>
        <path fill="#c2e983" stroke="#396750" strokeWidth="3" d="M-5 113q80-19 157 27 81 46 210 62 164-60 344 6 168-61 301-14 102 13 247-62 101-53 196-35v150H-5Z"/>
        <path fill="#85d785" stroke="currentColor" strokeWidth="3.2" d="M-4 120q24-22 51 3 51-6 58 41 43-2 53 26 30-8 55 23l1016-6q3-35 55-42 18-42 63-29 6-43 38-45 21-32 60-8v160H-4Z"/>
        <use href="#tuft" x="165" y="171"/><use href="#tuft" x="1153" y="193"/><use href="#tuft" x="1357" y="175"/>
        <use href="#tuft" x="535" y="195"/><use href="#tuft" x="28" y="157"/>
        <use href="#daisy" transform="translate(79 174) rotate(-12) scale(.85)"/>
        <use href="#daisy" transform="translate(1398 130) rotate(18) scale(1.02)"/>
        <use href="#daisy" transform="translate(1313 184) rotate(-20) scale(.65)"/>
        <g fill="white">
          <circle cx="20" cy="186" r="5"/><circle cx="49" cy="170" r="3"/><circle cx="127" cy="183" r="5"/>
          <circle cx="1323" cy="155" r="5"/><circle cx="1370" cy="131" r="3"/><circle cx="1422" cy="166" r="6"/>
        </g>
        <path fill="var(--paper)" stroke="currentColor" strokeWidth="3.2" vectorEffect="non-scaling-stroke" d="M-5 201Q118 221 270 205T638 207T1036 202T1444 193v60H-5Z"/>
      </svg>
    </div>
  );
}

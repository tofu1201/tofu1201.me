export function Flight() {
  return (
    <svg className="flight" aria-hidden="true" viewBox="0 0 640 500" fill="#fffdf4"
      stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <path id="spark" d="M0-22C3-7 6-4 19 0 6 4 3 7 0 22-3 7-6 4-19 0-6-4-3-7 0-22Z"/>
      </defs>
      <g className="code-balloon">
        <g transform="rotate(-12 108 140)" strokeWidth="4.5">
          <path d="M64 88h71q20 0 20 20v37q0 19-20 19h-8l7 21-32-21H64q-20 0-20-19v-37q0-20 20-20Z" fill="#fff"/>
          <path d="m79 115-14 11 14 11m19 6 11-34m13 6 14 11-14 11" fill="none" strokeWidth="6"/>
        </g>
      </g>
      <g fill="#ffda54" strokeWidth="4">
        <use className="glint" href="#spark" x="512" y="94"/>
        <use className="glint late" href="#spark" transform="translate(556 133) scale(.58)"/>
        <use className="glint" href="#spark" transform="translate(60 316) scale(.82)"/>
        <use className="glint late" href="#spark" transform="translate(470 404) scale(.75)"/>
      </g>
      <g fill="none" stroke="#fff" strokeWidth="6">
        <path className="trail" d="m23 393 47-15m-86 75 73-23m7 23 62-20"/>
        <path className="trail short" d="m10 418 19-6m-71 49 7-2m112 5 24-8"/>
      </g>
      <g className="pilot">
        <g transform="rotate(-10 329 270)">
          <g className="scarf">
            <path fill="#ff6c53" d="M241 286C170 284 178 197 87 221l19 19-21 22c77-16 62 65 156 24Z"/>
            <path fill="#df433c" d="M235 288c-54-4-78-32-107 8l22 2 3 18c25-26 48 5 82-28Z"/>
            <path fill="none" stroke="#ffb29b" d="M121 231q25 0 45 22"/>
          </g>
          <g className="sprout">
            <path fill="#78c955" d="M312 131q0-63-72-71-15-1-9 15 19 53 81 56Z"/>
            <path fill="#a7e25d" d="M311 129q-4-69 73-80 14-2 11 13-12 65-84 67Z"/>
            <path fill="none" strokeWidth="4" d="M273 95q37 19 38 42m45-56q-35 17-45 49"/>
            <path fill="none" stroke="#e4f998" strokeWidth="7" d="m361 66 12-4"/>
          </g>
          <path fill="#ffe3a8" d="M179 160q0-28 30-33l166-13q22-2 37 10l36 26q12 8 12 29v94q0 40-40 40H249q-19 0-31-10l-28-23q-11-10-11-29Z"/>
          <path fill="#fff3ce" stroke="none" d="M185 151q6-19 25-21l167-13q19-1 32 9l38 26-201 21-26 4Z"/>
          <path fill="none" strokeWidth="4" d="m184 148 47 38"/>
          <path fill="#fffef6" d="M218 194q0-34 34-35l171-8q37-2 37 31v92q0 39-37 39H253q-35 0-35-34Z"/>
          <g stroke="none" fill="#e9c07e">
            <circle cx="193" cy="190" r="5"/><circle cx="205" cy="201" r="3"/><circle cx="198" cy="257" r="6"/>
            <ellipse cx="399" cy="141" rx="8" ry="3"/><ellipse cx="384" cy="135" rx="4" ry="2.5"/>
          </g>
          <path d="M230 144q28-6 53-6" stroke="white" strokeWidth="7"/>
          <g stroke="none">
            <g fill="#ffaca2">
              <ellipse cx="257" cy="240" rx="20" ry="12"/><ellipse cx="421" cy="237" rx="20" ry="12"/>
            </g>
            <path d="m251 236-4 7m14-7-4 7m159-10-4 7m14-7-4 7" stroke="#f97d75" strokeWidth="3.5"/>
            <g fill="currentColor" className="eyes">
              <ellipse cx="282" cy="216" rx="11.5" ry="16"/><ellipse cx="394" cy="213" rx="11.5" ry="16"/>
              <g fill="white"><circle cx="285" cy="210" r="3.7"/><circle cx="397" cy="207" r="3.7"/></g>
            </g>
          </g>
          <path d="M318 227q21 4 41-1c-2 42-36 43-41 1Z" fill="#5c3238" strokeWidth="4.5"/>
          <path d="M324 245q14-11 29-1c-7 13-21 14-29 1Z" strokeWidth="3" fill="#ff897e"/>
          <path d="M205 272q123 21 247-5 19-3 17 15-2 17-16 20-120 23-250 0-11-2-10-17 0-14 12-13Z" fill="#ff634f"/>
          <path d="M256 287q46 6 73 3" stroke="#ffae86" strokeWidth="6"/>
          <path d="M434 263q16-8 20-39c8-53 57-45 49-3q-6 35-38 59" className="wave"/>
          <path d="M401 304q14-3 31 10l20 19q6 22-35 24l-52-28Z"/>
        </g>
        <g transform="rotate(-16 320 350)">
          <rect x="66" y="308" width="121" height="84" rx="29" fill="#ff8d91"/>
          <path d="M75 367q4 18 27 18h37v-19Z" stroke="none" fill="#ef6071"/>
          <path d="M81 335q2-13 19-13h15" stroke="white" fill="none" strokeWidth="7"/>
          <path fill="#ffcf39" d="M162 308h324l2 84H162Z"/>
          <path fill="#ffed89" stroke="none" d="M162 311h324v21H162Z"/>
          <path fill="#ff992f" stroke="none" d="M162 366h318v23H162Z"/>
          <path d="M166 333h314m-314 33h314" fill="none" strokeWidth="4"/>
          <path fill="#ffe2b6" d="M486 308q-18 11-7 25-15 16 0 33-10 13 9 26l105-36q11-6 0-12Z"/>
          <path d="m487 386 96-32-92 13q-8 10-4 19Z" fill="#edb085" stroke="none"/>
          <path d="m550 330 43 14q11 6 0 12l-43 15q-10-22 0-41Z" fill="currentColor"/>
          <rect x="129" y="304" width="53" height="92" rx="10" fill="#a5c6d6"/>
          <path stroke="none" fill="#e6faff" d="M132 318h47v18h-47z"/>
          <path strokeWidth="3.4" d="M141 314v72m29-72v72"/>
          <path d="M202 321h43m137 0h47" stroke="white" strokeWidth="6"/>
        </g>
        <path d="M240 260c-24-9-43 10-43 40 0 44 45 44 49 7q1-13 10-22"/>
        <g className="boot">
          <path d="M312 308q-3 45 25 73c25 24 56-4 39-28l-21-48"/>
          <path d="M328 354q20 31 36 17" fill="none" stroke="#ffdfa4" strokeWidth="8"/>
        </g>
      </g>
    </svg>
  );
}

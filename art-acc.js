/* ==========================================================================
   Monster High — Модный шкафчик :: аксессуары
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const { sparkle, heart } = U;

  function wings() {
    const one = `<g>
      <path d="M 262 338 C 224 292 164 258 104 264 C 128 296 136 326 112 360 C 148 356 170 372 162 412 C 196 392 224 408 226 448 C 246 416 260 378 262 338 Z" fill="#7a3bd6" stroke="#2a1640" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M 132 284 C 170 302 204 330 224 372 C 194 356 164 350 134 356 C 158 336 158 310 132 284 Z" fill="#ff5aa8" opacity=".42"/>
      <path d="M 198 384 C 208 396 216 412 220 428 C 206 414 188 404 170 406 C 180 398 190 392 198 384 Z" fill="#ff8ec8" opacity=".3"/>
      <g fill="none" stroke="#2a1640" stroke-width="3" stroke-linecap="round">
        <path d="M 258 342 C 214 310 160 282 108 268"/><path d="M 160 326 C 142 340 128 350 114 360"/>
        <path d="M 200 360 C 182 378 170 394 162 410"/><path d="M 238 390 C 236 412 232 430 226 446"/>
      </g>
      <g fill="none" stroke="#f6d9ff" stroke-width="2" stroke-linecap="round" opacity=".45">
        <path d="M 252 350 C 224 330 196 316 170 308"/><path d="M 140 336 C 154 326 166 320 176 318"/>
      </g>
      <circle cx="260" cy="340" r="5" fill="#ffcf6e" stroke="#2a1640" stroke-width="2"/>
    </g>`;
    return `<g><g>${one}</g><g transform="translate(640 0) scale(-1 1)">${one}</g></g>`;
  }

  function crown() {
    return `<g>
      <path d="M 282 90 L 276 48 L 297 66 L 309 34 L 320 60 L 331 34 L 343 66 L 364 48 L 358 90 Z" fill="#f6c957" stroke="#8e5f17" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 283 80 Q 320 89 357 80" fill="none" stroke="#8e5f17" stroke-width="3" stroke-linecap="round"/>
      <path d="M 286 84 Q 320 93 354 84" fill="none" stroke="#fff4bf" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
      <circle cx="320" cy="72" r="5.6" fill="#3bdcf0" stroke="#8e5f17" stroke-width="2"/>
      <circle cx="298" cy="72" r="3.8" fill="#ff4fa3" stroke="#8e5f17" stroke-width="1.6"/>
      <circle cx="342" cy="72" r="3.8" fill="#ff4fa3" stroke="#8e5f17" stroke-width="1.6"/>
      <g fill="#fff7fb" stroke="#8e5f17" stroke-width="2">
        <circle cx="276" cy="48" r="4.4"/><circle cx="309" cy="34" r="4.6"/><circle cx="331" cy="34" r="4.6"/><circle cx="364" cy="48" r="4.4"/>
      </g>
      <path d="M 288 56 L 296 68" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".65"/>
    </g>`;
  }

  function witchHat() {
    return `<g>
      <ellipse cx="320" cy="96" rx="90" ry="17" fill="#2a1640" stroke="#150b22" stroke-width="3"/>
      <path d="M 274 92 C 300 76 320 46 340 20 C 348 46 362 72 372 94 C 342 106 302 104 274 92 Z" fill="#472277" stroke="#1d0f30" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 340 20 C 350 14 360 17 366 26" fill="none" stroke="#1d0f30" stroke-width="6" stroke-linecap="round"/>
      <path d="M 278 86 Q 324 98 371 86 L 369 98 Q 324 110 279 98 Z" fill="#ff4fa3" stroke="#a52866" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="311" y="86" width="19" height="17" rx="3.5" fill="#f6c957" stroke="#8e5f17" stroke-width="2"/>
      <rect x="316" y="91" width="9" height="7" rx="1.5" fill="#472277"/>
      ${sparkle(334, 58, 0.72, "#c8ff4d", 0.95, 8)}
      ${sparkle(300, 66, 0.42, "#fff7fb", 0.8, -10)}
      <path d="M 296 82 C 310 68 322 48 334 34" fill="none" stroke="#8d5bff" stroke-width="4" stroke-linecap="round" opacity=".5"/>
      <path d="M 276 94 Q 322 106 371 94" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".25"/>
    </g>`;
  }

  function heartGlasses() {
    const one = `<path d="M 289 188 C 278 178 264 170 264 159 C 264 150 274 147 281 152 C 284 154 287 157 289 160 C 291 157 294 154 297 152 C 304 147 314 150 314 159 C 314 170 300 178 289 188 Z" fill="rgba(255,79,163,.27)" stroke="#ff3d99" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M 270 160 C 272 154 278 153 283 156" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
    return `<g>
      <g>${one}</g><g transform="translate(640 0) scale(-1 1)">${one}</g>
      <path d="M 314 164 Q 320 157 326 164" fill="none" stroke="#ff3d99" stroke-width="4" stroke-linecap="round"/>
      <path d="M 264 160 L 251 155 M 376 160 L 389 155" fill="none" stroke="#ff3d99" stroke-width="4" stroke-linecap="round"/>
      ${sparkle(275, 157, 0.42, "#fff", 0.9, 0)}${sparkle(365, 157, 0.42, "#fff", 0.9, 0)}
    </g>`;
  }

  function choker() {
    return `<g>
      <path d="M 299 252 C 310 260 330 260 341 252 L 342 265 C 331 274 309 274 298 265 Z" fill="#25162f" stroke="#0f0818" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 303 258 C 312 263 328 263 337 258" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".28"/>
      <circle cx="320" cy="270" r="5.5" fill="none" stroke="#e8e0f4" stroke-width="2.4"/>
      ${heart(320, 280, 0.95, "#ff4fa3", 'stroke="#8e1f58" stroke-width="4"')}
      <circle cx="316" cy="276" r="1.8" fill="#fff" opacity=".7"/>
    </g>`;
  }

  function fangNecklace() {
    return `<g>
      <path d="M 297 262 C 302 284 314 296 320 298 C 326 296 338 284 343 262" fill="none" stroke="#f1eafc" stroke-width="2.6" stroke-linecap="round"/>
      <g fill="#f1eafc"><circle cx="301" cy="274" r="2.2"/><circle cx="306" cy="285" r="2.2"/><circle cx="314" cy="294" r="2.2"/><circle cx="326" cy="294" r="2.2"/><circle cx="334" cy="285" r="2.2"/><circle cx="339" cy="274" r="2.2"/></g>
      <g fill="#fffaf2" stroke="#bca9cf" stroke-width="1.8" stroke-linejoin="round">
        <path d="M 305 280 L 307 299 L 312 282 Z"/><path d="M 327 282 L 333 299 L 335 280 Z"/>
      </g>
      <circle cx="320" cy="286" r="4.5" fill="#f5c75a" stroke="#8e5f17" stroke-width="1.6"/>
      <path d="M 315 292 L 320 314 L 325 292 Z" fill="#fffaf2" stroke="#bca9cf" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 320 296 V 306" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
    </g>`;
  }

  function umbrella() {
    return `<g>
      <path d="M 414 292 C 430 236 460 200 500 184 C 540 200 570 236 586 292 C 572 310 556 310 544 292 C 532 312 514 312 500 292 C 486 312 468 312 456 292 C 444 310 428 310 414 292 Z" fill="#7a3bd6" stroke="#2a1640" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M 500 184 C 472 208 448 246 438 300 C 448 306 456 300 461 291 C 474 244 488 212 500 184 Z" fill="#ff5aa8" opacity=".38"/>
      <path d="M 500 184 C 528 208 552 246 562 300 C 552 306 544 300 539 291 C 526 244 512 212 500 184 Z" fill="#4ae1f2" opacity=".22"/>
      <g fill="none" stroke="#2a1640" stroke-width="2.4" stroke-linecap="round" opacity=".75">
        <path d="M 500 184 C 470 220 452 258 436 298"/><path d="M 500 184 C 486 226 474 262 462 300"/>
        <path d="M 500 184 C 514 226 526 262 538 300"/><path d="M 500 184 C 530 220 548 258 564 298"/>
      </g>
      <g fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".4">
        <path d="M 434 272 Q 500 244 566 272"/><path d="M 462 246 Q 500 230 538 246"/><path d="M 500 206 V 292"/>
      </g>
      <path d="M 500 184 C 500 230 500 280 500 304" fill="none" stroke="#f6c957" stroke-width="2.6" opacity=".8"/>
      <path d="M 500 304 L 462 608 C 461 620 446 624 442 611" fill="none" stroke="#f6c957" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="500" cy="182" r="6" fill="#f6c957" stroke="#8e5f17" stroke-width="2.2"/>
      <g transform="translate(486 306) rotate(-14)" stroke="#a7256e" stroke-width="2" stroke-linejoin="round">
        <path d="M 0 0 C -7 -10 -20 -10 -20 0 C -20 10 -7 10 0 0 Z" fill="#ff6fb5"/>
        <path d="M 0 0 C 7 -10 20 -10 20 0 C 20 10 7 10 0 0 Z" fill="#ff6fb5"/>
        <circle r="4.6" fill="#ffd3ea"/>
      </g>
      ${sparkle(548, 232, 0.7, "#fff", 0.75, 10)}
      <g transform="translate(430 614) rotate(-18)"><path d="M 0 0 C -8 8 -8 20 0 24 C 8 20 8 8 0 0 Z" fill="#ff4fa3" stroke="#8e1f58" stroke-width="2"/></g>
    </g>`;
  }

  function coffinBag() {
    return `<g>
      <path d="M 450 612 C 466 632 480 650 488 670" fill="none" stroke="#f6c957" stroke-width="5" stroke-linecap="round"/>
      <path d="M 450 612 C 466 632 480 650 488 670" fill="none" stroke="#fff3b8" stroke-width="1.8" stroke-dasharray="2 7" stroke-linecap="round" opacity=".8"/>
      <path d="M 466 664 C 472 652 500 652 506 664" fill="none" stroke="#f6c957" stroke-width="6" stroke-linecap="round"/>
      <path d="M 486 664 L 512 676 L 512 700 L 534 707 L 520 752 L 486 770 L 452 752 L 438 707 L 460 700 L 460 676 Z" fill="#ff4fa3" stroke="#2a1640" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M 486 676 L 505 685 L 505 704 L 521 710 L 511 743 L 486 756 L 461 743 L 451 710 L 467 704 L 467 685 Z" fill="#7a3bd6" opacity=".55"/>
      <path d="M 446 716 Q 486 730 526 716" fill="none" stroke="#2a1640" stroke-width="3" opacity=".45"/>
      ${heart(486, 706, 1.25, "#f6c957", 'stroke="#8e5f17" stroke-width="2.4"')}
      ${heart(486, 706, 0.5, "#ff4fa3")}
      <g fill="#fff6fb"><circle cx="472" cy="688" r="2.2"/><circle cx="500" cy="688" r="2.2"/><circle cx="466" cy="738" r="2.2"/><circle cx="506" cy="738" r="2.2"/></g>
      <path d="M 456 706 L 446 712" fill="none" stroke="#fff6fb" stroke-width="2.6" stroke-linecap="round" opacity=".5"/>
    </g>`;
  }

  window.MHAccessories = {
    crown: crown,
    "witch-hat": witchHat,
    "heart-glasses": heartGlasses,
    choker: choker,
    "fang-necklace": fangNecklace,
    wings: wings,
    umbrella: umbrella,
    "coffin-bag": coffinBag
  };
})();

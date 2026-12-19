/* ==========================================================================
   Monster High — Модный шкафчик :: причёски (задняя и передняя части)
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const { shade, curlCloud } = U;

  /* ---------- Дракулаура: чёрно-розовый боб ---------- */
  function draculauraBack(c) {
    const d = shade(c, -28);
    return `<g>
      <path d="M 246 128 C 238 64 280 44 320 44 C 360 44 402 64 394 128 C 400 176 400 230 378 258 C 364 274 344 266 334 252 L 306 252 C 296 266 276 274 262 258 C 240 230 240 176 246 128 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 262 222 C 256 196 258 166 264 146 C 270 172 268 204 280 236 Z" fill="#ff6fb5" opacity=".92"/>
      <path d="M 378 222 C 384 196 382 166 376 146 C 370 172 372 204 360 236 Z" fill="#ff6fb5" opacity=".92"/>
      <path d="M 250 188 C 252 214 258 234 270 250" fill="none" stroke="${shade(c, 35)}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
      <path d="M 390 188 C 388 214 382 234 370 250" fill="none" stroke="${shade(c, 35)}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
    </g>`;
  }
  function draculauraFront(c) {
    const d = shade(c, -30), l = shade(c, 35);
    return `<g>
      <path d="M 250 148 C 240 186 246 226 262 256 C 272 238 268 200 267 164 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 390 148 C 400 186 394 226 378 256 C 368 238 372 200 373 164 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 248 162 C 238 94 274 58 320 58 C 366 58 402 94 392 162 C 386 132 376 116 362 106 C 350 120 334 128 318 126 C 312 116 302 108 292 106 C 282 118 268 128 254 132 C 250 136 248 146 248 162 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 332 80 C 346 94 350 112 338 128 C 348 116 356 102 352 86 Z" fill="#ff6fb5"/>
      <path d="M 300 72 C 290 86 286 108 292 124 C 282 112 280 92 288 76 Z" fill="#ff6fb5" opacity=".92"/>
      <path d="M 280 78 C 268 88 258 102 254 118" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
      <path d="M 342 78 C 358 88 370 104 376 124" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".4"/>
      <path d="M 260 172 C 258 194 260 214 266 232" fill="none" stroke="#ff6fb5" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <path d="M 380 172 C 382 194 380 214 374 232" fill="none" stroke="#ff6fb5" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <g transform="translate(273 82) rotate(-16)">
        <path d="M 0 0 C -10 -12 -26 -12 -26 0 C -26 12 -10 12 0 0 Z" fill="#ff4fa3" stroke="#a7256e" stroke-width="2.2"/>
        <path d="M 0 0 C 10 -12 26 -12 26 0 C 26 12 10 12 0 0 Z" fill="#ff4fa3" stroke="#a7256e" stroke-width="2.2"/>
        <circle cx="0" cy="0" r="5.5" fill="#ff8ec8" stroke="#a7256e" stroke-width="2"/>
      </g>
    </g>`;
  }

  /* ---------- Клодин: облако кудрей ---------- */
  function curlyBack(c) {
    const d = shade(c, -30), l = shade(c, 32);
    const pts = [
      [320, 94, 64], [258, 110, 45], [382, 110, 45], [232, 172, 44], [408, 172, 44],
      [222, 240, 42], [418, 240, 42], [234, 306, 40], [406, 306, 40],
      [248, 366, 38], [394, 366, 38], [264, 418, 32], [376, 418, 32]
    ];
    return `<g>${curlCloud(pts, c, d, l)}</g>`;
  }
  function curlyFront(c) {
    const d = shade(c, -32), l = shade(c, 34);
    const pts = [
      [320, 86, 33], [286, 98, 25], [356, 98, 26], [252, 142, 26], [388, 142, 26],
      [250, 194, 23], [390, 194, 23], [262, 242, 20], [378, 242, 20]
    ];
    return `<g>${curlCloud(pts, c, d, l)}
      <path d="M 296 112 C 288 126 288 142 298 152" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round"/>
      <path d="M 344 112 C 352 126 352 142 342 152" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round"/>
      <path d="M 294 146 C 300 140 306 140 312 146" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".5"/>
      <path d="M 328 146 C 334 140 340 140 346 146" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".5"/>
      <g fill="none" stroke="#ffcf5c" stroke-width="3.2" stroke-linecap="round" opacity=".75">
        <path d="M 322 76 C 334 72 346 80 350 92"/><path d="M 238 232 C 246 226 256 228 262 238"/><path d="M 378 236 C 386 228 398 230 404 238"/>
      </g>
    </g>`;
  }

  /* ---------- Фрэнки: асимметричный боб с белой прядью ---------- */
  function frankieBack(c) {
    const d = shade(c, -28);
    return `<g>
      <path d="M 246 132 C 236 62 280 42 322 42 C 366 42 404 68 394 132 C 394 172 398 214 388 240 C 376 266 348 264 330 252 L 310 252 C 288 262 252 258 244 230 C 238 204 246 168 246 132 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 366 122 C 376 162 378 208 370 242 L 356 246 C 364 210 362 162 354 124 Z" fill="#f8f3ff" opacity=".95"/>
      <path d="M 252 180 C 250 202 252 222 260 240" fill="none" stroke="${shade(c, 34)}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
    </g>`;
  }
  function frankieFront(c) {
    const d = shade(c, -30), l = shade(c, 34);
    return `<g>
      <path d="M 250 146 C 244 176 246 204 256 228 C 264 210 266 178 266 154 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 390 146 C 398 190 398 226 386 250 C 376 226 376 184 374 156 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 248 162 C 238 92 276 58 322 58 C 366 58 402 92 392 162 C 386 138 376 122 362 114 L 354 128 L 286 128 L 278 110 C 264 120 254 138 248 162 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 334 60 L 352 68 L 364 128 L 340 128 C 344 104 342 80 334 60 Z" fill="#f8f3ff"/>
      <path d="M 354 60 L 360 64 L 368 100 L 362 98 Z" fill="#f8f3ff" opacity=".7"/>
      <path d="M 286 76 C 274 86 264 100 258 116" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
      <path d="M 320 66 C 336 70 352 82 362 96" fill="none" stroke="${l}" stroke-width="3.5" stroke-linecap="round" opacity=".35"/>
      <g stroke="#c8ff4d" stroke-width="4.5" stroke-linecap="round">
        <path d="M 262 112 L 280 106"/><path d="M 260 124 L 276 118"/>
      </g>
    </g>`;
  }

  /* ---------- Клио: длинные гладкие локоны с золотыми прядями ---------- */
  function cleoBack(c) {
    const d = shade(c, -28);
    return `<g>
      <path d="M 246 130 C 236 68 278 50 320 50 C 362 50 404 68 394 130 C 404 220 412 360 396 472 C 384 492 360 484 352 462 L 288 462 C 280 484 256 492 244 472 C 228 360 236 220 246 130 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <g fill="none" stroke="#f5c75a" stroke-linecap="round" opacity=".9">
        <path d="M 266 310 C 260 366 260 418 266 468" stroke-width="4.5"/>
        <path d="M 374 310 C 380 366 380 418 374 468" stroke-width="4.5"/>
        <path d="M 250 250 C 246 320 248 400 256 458" stroke-width="2.4" opacity=".65"/>
        <path d="M 390 250 C 394 320 392 400 384 458" stroke-width="2.4" opacity=".65"/>
      </g>
      <path d="M 384 446 Q 370 456 360 474" fill="none" stroke="#f5c75a" stroke-width="5" stroke-linecap="round"/>
      <path d="M 256 446 Q 270 456 280 474" fill="none" stroke="#f5c75a" stroke-width="5" stroke-linecap="round"/>
      <path d="M 300 120 C 288 200 286 300 290 430" fill="none" stroke="${shade(c, 32)}" stroke-width="4" stroke-linecap="round" opacity=".4"/>
    </g>`;
  }
  function cleoFront(c) {
    const d = shade(c, -30), l = shade(c, 34);
    return `<g>
      <path d="M 250 156 C 242 236 242 340 252 446 C 262 370 262 252 268 170 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 390 156 C 398 236 398 346 386 462 C 376 374 376 250 370 170 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 248 164 C 238 94 274 60 320 60 C 364 60 402 92 392 164 C 386 137 371 116 348 104 C 340 126 312 140 274 144 C 263 146 254 154 248 164 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 334 100 C 344 116 356 136 366 156" fill="none" stroke="#f5c75a" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 302 84 C 286 100 276 124 274 144" fill="none" stroke="#f5c75a" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <path d="M 288 78 C 310 70 340 74 360 92" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".45"/>
      <path d="M 256 178 C 254 250 256 330 254 400 C 258 330 260 250 264 186 Z" fill="#f5c75a" opacity=".85"/>
      <path d="M 384 178 C 386 250 384 340 386 420 C 380 344 378 254 374 186 Z" fill="#f5c75a" opacity=".85"/>
      <path d="M 254 152 Q 320 162 386 152" fill="none" stroke="#f5c75a" stroke-width="5" stroke-linecap="round" opacity=".95"/>
      <circle cx="320" cy="158" r="6" fill="#3bdcf0" stroke="#f5c75a" stroke-width="2.5"/>
    </g>`;
  }

  /* ---------- Лагуна: волнистые пряди с цветком ---------- */
  function lagoonaBack(c) {
    const d = shade(c, -30), l = shade(c, 34);
    return `<g>
      <path d="M 246 130 C 238 66 280 50 320 50 C 360 50 402 66 394 130 C 406 200 420 260 404 330 C 420 380 402 430 414 480 C 396 498 374 482 370 460 C 358 482 334 482 326 462 L 314 462 C 306 482 282 482 270 460 C 266 482 244 498 226 480 C 238 430 220 380 236 330 C 220 260 234 200 246 130 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <g fill="#8be9ff" opacity=".85">
        <path d="M 404 330 C 418 374 404 426 412 470 C 400 484 384 476 378 458 C 390 420 394 372 404 330 Z"/>
        <path d="M 236 330 C 222 374 236 426 228 470 C 240 484 256 476 262 458 C 250 420 246 372 236 330 Z"/>
      </g>
      <g fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round" opacity=".55">
        <path d="M 250 290 C 238 330 252 370 242 410 C 236 436 246 460 254 474"/>
        <path d="M 390 290 C 402 330 388 370 398 410 C 404 436 394 460 386 474"/>
        <path d="M 270 320 C 264 360 276 400 270 440"/>
        <path d="M 370 320 C 376 360 364 400 370 440"/>
      </g>
      <g fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".55">
        <path d="M 300 130 C 288 210 306 280 292 360 C 284 400 292 430 300 448"/>
        <path d="M 340 130 C 352 210 334 280 348 360 C 356 400 348 430 340 448"/>
      </g>
    </g>`;
  }
  function lagoonaFront(c) {
    const d = shade(c, -30), l = shade(c, 34);
    return `<g>
      <path d="M 252 148 C 234 194 256 238 238 286 C 250 292 268 258 268 222 C 268 192 264 168 264 150 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 388 148 C 406 194 384 238 402 286 C 390 292 372 258 372 222 C 372 192 376 168 376 150 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 246 274 C 252 288 252 286 238 286 C 244 280 246 276 246 274 Z" fill="#8be9ff"/>
      <path d="M 394 274 C 388 288 388 286 402 286 C 396 280 394 276 394 274 Z" fill="#8be9ff"/>
      <path d="M 248 162 C 238 94 276 58 320 58 C 364 58 402 94 392 162 C 386 140 372 124 354 112 C 342 132 314 142 284 138 C 270 136 258 146 248 162 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 270 86 C 286 78 304 78 318 88" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
      <path d="M 356 100 C 362 116 364 136 354 152" fill="none" stroke="#8be9ff" stroke-width="4.5" stroke-linecap="round" opacity=".9"/>
      <path d="M 288 110 C 280 124 274 140 266 152" fill="none" stroke="#8be9ff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <g transform="translate(377 118) rotate(14)">
        <g fill="#ff8ec7" stroke="#c94e8d" stroke-width="1.8">
          <ellipse cx="0" cy="-11" rx="7" ry="10"/><ellipse cx="10.5" cy="-3.5" rx="7" ry="10" transform="rotate(72 10.5 -3.5)"/>
          <ellipse cx="6.5" cy="9" rx="7" ry="10" transform="rotate(144 6.5 9)"/><ellipse cx="-6.5" cy="9" rx="7" ry="10" transform="rotate(216 -6.5 9)"/>
          <ellipse cx="-10.5" cy="-3.5" rx="7" ry="10" transform="rotate(288 -10.5 -3.5)"/>
        </g>
        <circle cx="0" cy="0" r="5.5" fill="#ffe27a" stroke="#c9972f" stroke-width="1.8"/>
      </g>
    </g>`;
  }

  /* ---------- Эбби: две ледяные косы ---------- */
  function abbeyBack(c) {
    const d = shade(c, -28);
    return `<g>
      <path d="M 246 130 C 238 64 280 48 320 48 C 360 48 402 64 394 130 C 402 200 400 300 388 380 L 252 380 C 240 300 238 200 246 130 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 266 160 C 262 230 262 310 268 372" fill="none" stroke="#8fd4ff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <path d="M 374 160 C 378 230 378 310 372 372" fill="none" stroke="#8fd4ff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    </g>`;
  }
  function abbeyBraid(side, c) {
    const d = shade(c, -32), l = shade(c, 45);
    let out = "";
    for (let i = 0; i < 9; i++) {
      const rx = 20 - i * 0.8;
      const ry = 23 - i * 0.5;
      const cx = 262 - i * 1.5 + (i % 2 === 0 ? -3 : 3);
      const cy = 226 + i * 27;
      const rot = i % 2 === 0 ? -22 : 22;
      out += `<g transform="rotate(${rot} ${cx} ${cy})">
          <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${d}" stroke-width="2.8"/>
          <path d="M ${cx - rx * 0.5} ${cy - ry * 0.35} Q ${cx} ${cy - ry * 0.75} ${cx + rx * 0.45} ${cy - ry * 0.45}" fill="none" stroke="${l}" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>
          <path d="M ${cx - rx * 0.35} ${cy + ry * 0.3} Q ${cx} ${cy + ry * 0.62} ${cx + rx * 0.35} ${cy + ry * 0.25}" fill="none" stroke="#8fd4ff" stroke-width="2.6" stroke-linecap="round" opacity=".65"/>
        </g>`;
    }
    const endX = 252, endY = 468;
    out += `<g transform="rotate(-8 ${endX} ${endY})">
        <rect x="${endX - 16}" y="${endY - 4}" width="32" height="13" rx="6" fill="#8fd4ff" stroke="#4c93c7" stroke-width="2.4"/>
        <path d="M ${endX - 8} ${endY + 9} C ${endX - 16} ${endY + 30} ${endX - 4} ${endY + 42} ${endX - 2} ${endY + 50} C ${endX + 6} ${endY + 36} ${endX + 6} ${endY + 24} ${endX + 8} ${endY + 9} Z" fill="${c}" stroke="${d}" stroke-width="2.6"/>
        <path d="M ${endX} ${endY + 14} C ${endX - 2} ${endY + 28} ${endX + 2} ${endY + 36} ${endX} ${endY + 44}" fill="none" stroke="${l}" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>
      </g>`;
    return `<g>${out}</g>`;
  }
  function abbeyFront(c) {
    const d = shade(c, -30), l = shade(c, 45);
    return `<g>
      <path d="M 250 164 C 240 94 278 58 320 58 C 362 58 400 94 390 164 C 384 140 372 122 356 110 C 340 128 308 134 278 126 C 264 134 254 148 250 164 Z" fill="${c}" stroke="${d}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 329 70 C 348 86 358 114 354 136" fill="none" stroke="#8fd4ff" stroke-width="5" stroke-linecap="round" opacity=".92"/>
      <path d="M 298 74 C 278 92 264 122 266 146" fill="none" stroke="#8fd4ff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      <path d="M 284 86 C 304 80 330 82 348 94" fill="none" stroke="${l}" stroke-width="4.5" stroke-linecap="round" opacity=".6"/>
      ${abbeyBraid("left", c)}
      <g transform="translate(640 0) scale(-1 1)">${abbeyBraid("right", c)}</g>
    </g>`;
  }

  const BACK = {
    "draculaura-bob": draculauraBack,
    "curly-mane": curlyBack,
    "frankie-bob": frankieBack,
    "cleo-long": cleoBack,
    "lagoona-waves": lagoonaBack,
    "abbey-braids": abbeyBack
  };
  const FRONT = {
    "draculaura-bob": draculauraFront,
    "curly-mane": curlyFront,
    "frankie-bob": frankieFront,
    "cleo-long": cleoFront,
    "lagoona-waves": lagoonaFront,
    "abbey-braids": abbeyFront
  };

  window.MHArtHair = {
    back: function (id, color) { return (BACK[id] || BACK["draculaura-bob"])(color); },
    front: function (id, color) { return (FRONT[id] || FRONT["draculaura-bob"])(color); }
  };
})();

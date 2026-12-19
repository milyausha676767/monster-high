/* ==========================================================================
   Monster High — Модный шкафчик :: верх (топы, куртки, корсеты)
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const { shade, luminance, detailColor, heart } = U;

  const SLEEVE = "M 256 288 C 230 296 216 344 208 392 C 200 436 190 478 180 530 C 174 560 170 584 174 602 L 210 606 C 212 586 214 562 220 534 C 228 482 240 450 248 430 C 258 398 266 348 270 300 Z";
  const SLEEVE_PUFF = "M 258 288 C 224 288 204 326 200 378 C 198 412 196 450 188 500 C 182 542 172 578 174 602 L 210 606 C 212 582 216 552 222 520 C 232 466 242 438 250 418 C 260 388 270 342 274 300 Z";
  const CUFF = "M 168 588 L 214 593 L 211 611 L 172 609 Z";

  function sleeveGroup(c, d, cuff, puff, cuffDetail) {
    const path = puff ? SLEEVE_PUFF : SLEEVE;
    const one = `<g>
      <path d="${path}" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="${CUFF}" fill="${cuff}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      ${cuffDetail || ""}
    </g>`;
    return `<g>${one}<g transform="translate(640 0) scale(-1 1)">${one}</g></g>`;
  }

  function corset(c) {
    const d = shade(c, -28), l = shade(c, 26), detail = detailColor(c);
    return `<g>
      <path d="M 258 334 C 272 342 286 344 296 324 C 304 342 312 346 320 334 C 328 346 336 342 344 324 C 354 344 368 342 382 334 C 385 356 377 374 378 398 C 381 416 378 436 370 450 C 348 458 292 458 270 450 C 262 436 259 416 262 398 C 263 374 255 356 258 334 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 258 334 C 272 342 286 344 296 324 C 304 342 312 346 320 334 C 328 346 336 342 344 324 C 354 344 368 342 382 334" fill="none" stroke="${detail}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="1 7" opacity=".9"/>
      <path d="M 284 352 C 278 382 278 420 282 446 M 302 348 C 298 380 298 422 300 450 M 338 348 C 342 380 342 422 340 450 M 356 352 C 362 382 362 420 358 446" fill="none" stroke="${detail}" stroke-width="2.4" stroke-linecap="round" opacity=".3"/>
      <path d="M 292 404 C 288 420 288 434 291 446 M 348 404 C 352 420 352 434 349 446" fill="none" stroke="${d}" stroke-width="2" stroke-linecap="round" opacity=".35"/>
      <path d="M 262 438 Q 320 452 378 438 L 376 450 Q 320 463 264 450 Z" fill="${d}" opacity=".55"/>
      <path d="M 270 348 C 268 368 268 384 270 400" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".5"/>
      ${heart(320, 356, 1.35, "#fff6fb", 'stroke="' + d + '" stroke-width="2.2"')}
      ${heart(320, 356, 0.55, "#ff4fa3")}
      <path d="M 268 416 C 272 432 280 444 292 450 M 372 416 C 368 432 360 444 348 450" fill="none" stroke="${l}" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    </g>`;
  }

  function hoodie(c) {
    const d = shade(c, -28), l = shade(c, 24), cuff = shade(c, -18), detail = detailColor(c);
    const prev = `<g transform="rotate(-18 174 602)"><rect x="170" y="590" width="44" height="6" rx="3" fill="${detail}" opacity=".25"/><rect x="170" y="600" width="44" height="6" rx="3" fill="${detail}" opacity=".25"/></g><g transform="translate(640 0) scale(-1 1) rotate(-18 174 602)"><rect x="170" y="590" width="44" height="6" rx="3" fill="${detail}" opacity=".25"/><rect x="170" y="600" width="44" height="6" rx="3" fill="${detail}" opacity=".25"/></g>`;
    return `<g>
      ${sleeveGroup(c, d, cuff, false, "")}
      <g transform="rotate(-18 186 602)"><path d="M 172 592 L 212 596 M 172 601 L 212 605" stroke="${detail}" stroke-width="2.5" opacity=".28" stroke-linecap="round"/></g>
      <g transform="translate(640 0) scale(-1 1)"><g transform="rotate(-18 186 602)"><path d="M 172 592 L 212 596 M 172 601 L 212 605" stroke="${detail}" stroke-width="2.5" opacity=".28" stroke-linecap="round"/></g></g>
      <path d="M 284 292 C 280 264 360 264 356 292 C 346 310 294 310 284 292 Z" fill="${d}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 294 288 C 300 275 340 275 346 288 C 338 299 302 299 294 288 Z" fill="${shade(c, 14)}" opacity=".75"/>
      <path d="M 289 284 L 281 254 L 305 273 Z" fill="${c}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 351 284 L 359 254 L 335 273 Z" fill="${c}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 288 277 L 284 264 L 295 273 Z" fill="#ffb3d1"/><path d="M 352 277 L 356 264 L 345 273 Z" fill="#ffb3d1"/>
      <path d="M 252 292 C 274 278 300 276 320 288 C 340 276 366 278 388 292 C 400 310 394 342 382 360 C 376 370 384 384 380 404 L 260 404 C 256 384 264 370 258 360 C 246 342 240 310 252 292 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 286 356 L 354 356 L 368 386 L 272 386 Z" fill="${d}" opacity=".22" stroke="${d}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 258 386 Q 320 396 382 386 L 380 404 Q 320 414 260 404 Z" fill="${cuff}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 270 393 Q 320 402 370 393" fill="none" stroke="${detail}" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round" opacity=".35"/>
      <path d="M 309 302 C 306 318 305 336 305 350 M 331 302 C 334 318 336 332 337 346" fill="none" stroke="${detail}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="305" cy="352" r="4" fill="${detail}"/><circle cx="337" cy="348" r="4" fill="${detail}"/>
      <path d="M 264 306 C 270 318 274 334 276 348 M 376 306 C 370 318 366 334 364 348" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".45"/>
    </g>`;
  }

  function biker(c) {
    const d = shade(c, -30), l = shade(c, 28), dark = shade(c, -18), detail = "#f7f2ff";
    const sleeve = sleeveGroup(c, d, dark, false, "");
    const panel = `<path d="M 250 292 C 272 278 296 276 308 284 L 304 328 L 302 388 L 258 394 C 248 362 244 320 250 292 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 256 376 L 304 372 L 303 390 L 257 394 Z" fill="${dark}" stroke="${d}" stroke-width="2.2"/>
      <rect x="288" y="375" width="12" height="14" rx="3" fill="none" stroke="${detail}" stroke-width="2.6" transform="rotate(-3 294 382)"/>
      <path d="M 266 304 C 262 326 262 348 266 366" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".45"/>`;
    const lapel = `<path d="M 284 280 L 318 298 L 301 300 L 294 328 L 276 300 Z" fill="${shade(c, 22)}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="290" cy="305" r="3" fill="${detail}"/><circle cx="297" cy="316" r="3" fill="${detail}"/><circle cx="316" cy="301" r="3" fill="${detail}"/>`;
    return `<g>
      ${sleeve}
      <g transform="translate(640 0) scale(-1 1)">${sleeve.replace(/^<g>|<\/g>$/g, "")}</g>
      <path d="M 300 322 Q 320 334 340 322 L 345 354 Q 320 364 295 354 Z" fill="#ff5aa8" stroke="#99205f" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 300 322 Q 320 334 340 322" fill="none" stroke="#ffd3ea" stroke-width="2.6" stroke-dasharray="1 6" stroke-linecap="round"/>
      <g>${panel}</g><g transform="translate(640 0) scale(-1 1)">${panel}</g>
      <g>${lapel}</g><g transform="translate(640 0) scale(-1 1)">${lapel}</g>
      <path d="M 307 330 L 301 388 M 333 330 L 339 388" fill="none" stroke="${detail}" stroke-width="2.2" stroke-dasharray="3 3" stroke-linecap="round" opacity=".85"/>
      <g fill="${detail}">
        <circle cx="305" cy="342" r="2.6"/><circle cx="304" cy="358" r="2.6"/><circle cx="303" cy="374" r="2.6"/>
        <circle cx="335" cy="342" r="2.6"/><circle cx="336" cy="358" r="2.6"/><circle cx="337" cy="374" r="2.6"/>
      </g>
      <path d="M 304 338 L 321 343 L 304 348 Z" fill="${dark}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/>
      <g transform="translate(640 0) scale(-1 1)"><path d="M 304 338 L 321 343 L 304 348 Z" fill="${dark}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/></g>
      <circle cx="321" cy="343" r="3" fill="${detail}"/>
    </g>`;
  }

  function blouse(c) {
    const d = shade(c, -28), l = shade(c, 25), light = luminance(c) > 0.72;
    const bow = light ? "#ff4fa3" : "#fff7fb";
    const collar = light ? shade(c, -14) : "#fff7fb";
    const cuff = light ? shade(c, -18) : "#fff7fb";
    const bowStroke = light ? "#a7256e" : d;
    return `<g>
      ${sleeveGroup(c, d, cuff, true, `<path d="M 176 596 L 212 599" stroke="${d}" stroke-width="2.4" opacity=".35" stroke-linecap="round"/>`)}
      <path d="M 250 292 C 274 276 300 276 320 288 C 340 276 366 276 390 292 C 402 314 394 344 380 364 C 374 376 382 398 384 426 C 372 442 348 450 320 450 C 292 450 268 442 256 426 C 258 398 266 376 260 364 C 246 344 238 314 250 292 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 320 300 C 318 340 318 390 320 448" fill="none" stroke="${d}" stroke-width="2" opacity=".28"/>
      <path d="M 256 414 Q 320 428 384 414" fill="none" stroke="${d}" stroke-width="2" opacity=".22"/>
      <path d="M 264 308 C 270 322 274 338 274 352 M 376 308 C 370 322 366 338 366 352" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".45"/>
      <g fill="${collar}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round">
        <path d="M 299 278 C 294 288 286 299 280 308 C 293 315 309 307 319 296 C 315 288 308 281 304 275 Z"/>
        <g transform="translate(640 0) scale(-1 1)"><path d="M 299 278 C 294 288 286 299 280 308 C 293 315 309 307 319 296 C 315 288 308 281 304 275 Z"/></g>
      </g>
      <g stroke="${bowStroke}" stroke-width="2.4" stroke-linejoin="round">
        <path d="M 314 316 L 300 344 L 312 340 L 318 320 Z" fill="${bow}"/>
        <path d="M 326 316 L 340 344 L 328 340 L 322 320 Z" fill="${bow}"/>
        <path d="M 320 313 C 306 300 288 300 288 313 C 288 326 306 324 320 315 Z" fill="${bow}"/>
        <path d="M 320 313 C 334 300 352 300 352 313 C 352 326 334 324 320 315 Z" fill="${bow}"/>
        <ellipse cx="320" cy="314" rx="6.5" ry="7" fill="${shade(bow, -12)}"/>
      </g>
      <g fill="${light ? "#f5c75a" : "#fff7fb"}" stroke="${d}" stroke-width="1.8">
        <circle cx="320" cy="352" r="4"/><circle cx="320" cy="378" r="4"/><circle cx="320" cy="404" r="4"/><circle cx="320" cy="430" r="4"/>
      </g>
    </g>`;
  }

  function mesh(c) {
    const d = shade(c, -28), l = shade(c, 22), detail = detailColor(c);
    const arm = `<g>
      <path d="M 248 286 C 224 294 212 342 204 388 C 196 432 186 476 176 530 C 170 562 166 584 172 600 L 208 604 C 214 582 218 558 222 534 C 230 482 240 450 248 430 C 258 398 264 350 266 302 Z" fill="${c}" opacity=".38" stroke="${d}" stroke-width="2" stroke-opacity=".45"/>
      <g fill="none" stroke="${detail}" stroke-width="2" stroke-linecap="round" opacity=".45">
        <path d="M 252 304 Q 228 350 216 420"/><path d="M 238 362 Q 214 410 194 492"/><path d="M 236 432 Q 208 500 186 578"/>
        <path d="M 252 404 Q 236 420 226 446"/><path d="M 212 462 Q 196 486 180 532"/>
      </g>
      <path d="M 168 588 L 214 593 L 211 611 L 172 609 Z" fill="${d}" opacity=".85"/>
    </g>`;
    return `<g>
      <g>${arm}</g><g transform="translate(640 0) scale(-1 1)">${arm}</g>
      <path d="M 286 324 L 300 278 L 309 280 L 298 327 Z" fill="${c}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <g transform="translate(640 0) scale(-1 1)"><path d="M 286 324 L 300 278 L 309 280 L 298 327 Z" fill="${c}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/></g>
      <path d="M 272 316 C 286 308 304 310 320 322 C 336 310 354 308 368 316 C 372 342 380 372 376 396 C 350 406 290 406 264 396 C 260 372 268 342 272 316 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <g fill="none" stroke="${detail}" stroke-width="2.2" stroke-linecap="round" opacity=".58">
        <path d="M 320 326 L 270 372"/><path d="M 320 326 L 284 392"/><path d="M 320 326 L 320 400"/><path d="M 320 326 L 356 392"/><path d="M 320 326 L 370 372"/>
        <path d="M 300 342 Q 320 356 340 342"/><path d="M 289 356 Q 320 376 351 356"/><path d="M 280 374 Q 320 396 360 374"/><path d="M 270 390 Q 320 408 370 390"/>
      </g>
      <path d="M 276 326 C 284 320 296 322 304 330" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".5"/>
      <path d="M 266 396 Q 320 408 374 396" fill="none" stroke="${d}" stroke-width="5" opacity=".45"/>
    </g>`;
  }

  function furBomber(c) {
    const d = shade(c, -28), l = shade(c, 30), dark = shade(c, -18), detail = "#fff6fc";
    const fur = "#f9f5ff", furD = "#cdc0e6";
    const collarPts = [[250, 302, 15], [266, 290, 17], [286, 283, 15], [305, 288, 13], [320, 293, 11], [335, 288, 13], [354, 283, 15], [374, 290, 17], [390, 302, 15]];
    const hemPts = [];
    for (let x = 262; x <= 378; x += 16) hemPts.push([x, 404, 10]);
    const cuffs = `<g fill="${fur}" stroke="${furD}" stroke-width="1.8"><circle cx="174" cy="602" r="11"/><circle cx="187" cy="605" r="12"/><circle cx="200" cy="604" r="11"/></g>`;
    const furCollar = collarPts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${fur}" stroke="${furD}" stroke-width="1.8"/><path d="M ${p[0] - p[2] * 0.4} ${p[1] + 2} q ${p[2] * 0.4} ${p[2] * 0.5} ${p[2] * 0.8} 0" fill="none" stroke="${furD}" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`).join("");
    const hemFur = hemPts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${fur}" stroke="${furD}" stroke-width="1.8"/>`).join("");
    const sleeve = sleeveGroup(c, d, dark, true, "");
    return `<g>
      ${sleeve}
      <g>${cuffs}</g><g transform="translate(640 0) scale(-1 1)">${cuffs}</g>
      <path d="M 250 294 C 276 278 300 278 320 290 C 340 278 364 278 390 294 C 402 316 394 346 382 364 C 376 374 384 388 382 404 L 258 404 C 256 388 264 374 258 364 C 246 346 238 316 250 294 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 320 300 V 400" fill="none" stroke="${d}" stroke-width="3.2" opacity=".75"/>
      <path d="M 320 300 V 400" fill="none" stroke="${detail}" stroke-width="1.4" stroke-dasharray="2 3" opacity=".65"/>
      <circle cx="320" cy="336" r="4.5" fill="${detail}" stroke="${d}" stroke-width="1.6"/>
      <g fill="none" stroke="${d}" stroke-width="2.2" stroke-linecap="round" opacity=".4">
        <path d="M 286 302 C 280 334 276 360 272 386"/><path d="M 354 302 C 360 334 364 360 368 386"/>
      </g>
      <g fill="none" stroke="${detail}" stroke-width="3" stroke-linecap="round" opacity=".72">
        <path d="M 270 372 L 296 382"/><path d="M 370 372 L 344 382"/>
      </g>
      <path d="M 268 312 C 272 330 278 344 286 354" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".45"/>
      <g>${furCollar}</g>
      <g>${hemFur}</g>
      <g fill="${fur}" stroke="${furD}" stroke-width="1.8"><circle cx="320" cy="404" r="11"/></g>
    </g>`;
  }

  window.MHTops = {
    "corset-heart": corset,
    "hoodie-crop": hoodie,
    "biker-jacket": biker,
    "blouse-bow": blouse,
    "mesh-top": mesh,
    "fur-bomber": furBomber
  };
})();

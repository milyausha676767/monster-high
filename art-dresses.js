/* ==========================================================================
   Monster High — Модный шкафчик :: платья
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const { shade, luminance, detailColor, sparkle } = U;

  function bodicePath() {
    return "M 258 334 C 272 342 286 344 296 324 C 304 342 312 346 320 334 C 328 346 336 342 344 324 C 354 344 368 342 382 334 C 385 356 377 374 378 398 C 381 416 378 436 370 450 C 348 458 292 458 270 450 C 262 436 259 416 262 398 C 263 374 255 356 258 334 Z";
  }

  function ballGown(c) {
    const d = shade(c, -28), l = shade(c, 26), light = shade(c, 48), detail = detailColor(c);
    const rufflePts = [[142, 770, 15], [168, 782, 15], [196, 788, 15], [224, 789, 14], [252, 786, 14], [280, 781, 14], [300, 779, 13], [320, 783, 13], [340, 779, 13], [360, 781, 14], [388, 786, 14], [416, 789, 14], [444, 788, 15], [472, 782, 15], [498, 770, 15]];
    const ruffles = rufflePts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${light}" stroke="${d}" stroke-width="2.2"/>`).join("");
    const drape = `<path d="M 248 288 C 222 298 206 330 204 358 C 206 369 215 371 222 361 C 226 337 238 316 258 305 Z" fill="${c}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 216 350 C 224 332 238 316 254 306" fill="none" stroke="${l}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
    return `<g>
      <path d="M 258 408 C 240 470 190 620 128 768 C 180 788 244 792 280 780 C 296 772 306 772 320 782 C 334 772 344 772 360 780 C 396 792 460 788 512 768 C 450 620 400 470 382 408 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 258 408 C 246 480 206 620 166 776 C 196 786 232 788 260 782 C 250 660 270 520 302 410 Z" fill="#fff" opacity=".16"/>
      <path d="M 382 408 C 394 480 434 620 474 776 C 444 786 408 788 380 782 C 390 660 370 520 338 410 Z" fill="${d}" opacity=".3"/>
      <path d="M 320 412 C 322 520 334 650 356 778 L 320 782 C 310 650 308 520 320 412 Z" fill="${l}" opacity=".32"/>
      <g fill="none" stroke="${d}" stroke-width="2.4" opacity=".3" stroke-linecap="round">
        <path d="M 286 430 C 270 520 232 660 196 776"/><path d="M 300 430 C 290 540 262 690 244 782"/>
        <path d="M 340 430 C 350 540 374 690 388 782"/><path d="M 354 430 C 370 520 406 660 442 776"/>
      </g>
      <g>${ruffles}</g>
      <path d="M 128 766 C 180 786 244 790 280 778 C 296 770 306 770 320 780 C 334 770 344 770 360 778 C 396 790 460 786 512 766" fill="none" stroke="${detail}" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>
      ${sparkle(228, 598, 0.85, detail, 0.8, 12)}${sparkle(404, 560, 0.95, detail, 0.85, -10)}${sparkle(176, 694, 0.75, detail, 0.8, 0)}${sparkle(452, 678, 0.9, detail, 0.8, 18)}${sparkle(300, 692, 0.65, detail, 0.75, 6)}
      <g>${drape}</g><g transform="translate(640 0) scale(-1 1)">${drape}</g>
      <path d="${bodicePath()}" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 258 334 C 272 342 286 344 296 324 C 304 342 312 346 320 334 C 328 346 336 342 344 324 C 354 344 368 342 382 334" fill="none" stroke="${detail}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="1 7" opacity=".9"/>
      <path d="M 288 352 C 282 380 282 418 286 444 M 306 350 C 302 380 302 420 304 448 M 334 350 C 338 380 338 420 336 448 M 352 352 C 358 382 358 418 354 444" fill="none" stroke="${detail}" stroke-width="2.2" stroke-linecap="round" opacity=".28"/>
      <path d="M 268 346 C 266 366 266 382 268 398" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".5"/>
      <path d="M 255 402 Q 320 414 385 402 L 388 424 Q 320 440 252 424 Z" fill="${d}" stroke="${d}" stroke-width="2.4" stroke-linejoin="round"/>
      <g fill="${light}" stroke="${d}" stroke-width="2" stroke-linejoin="round">
        <path d="M 320 415 C 304 402 282 400 280 414 C 278 428 302 428 320 418 Z"/>
        <path d="M 320 415 C 336 402 358 400 360 414 C 362 428 338 428 320 418 Z"/>
        <circle cx="320" cy="417" r="7" fill="${shade(c, 10)}"/>
      </g>
      <path d="M 312 422 C 302 434 292 444 284 450 M 328 422 C 338 434 348 444 356 450" fill="none" stroke="${light}" stroke-width="7" stroke-linecap="round" opacity=".9"/>
    </g>`;
  }

  function mermaidGown(c) {
    const d = shade(c, -28), l = shade(c, 28), light = shade(c, 46), detail = detailColor(c);
    let scales = "";
    for (let r = 0; r < 5; r++) {
      const y = 470 + r * 26;
      const left = 258 + r * 6;
      const right = 380 - r * 7;
      for (let x = left + 6; x <= right - 16; x += 17) {
        const yy = y + ((Math.round((x - left) / 17) % 2) ? 12 : 0);
        scales += `<path d="M ${x} ${yy} q 8 9 16 0" fill="none" stroke="${detail}" stroke-width="2.2" stroke-linecap="round" opacity=".36"/>`;
      }
    }
    return `<g>
      <path d="M 258 404 L 382 404 C 386 460 380 532 368 598 C 396 646 426 706 444 760 C 428 786 396 790 372 766 C 362 786 344 798 328 790 C 320 772 322 742 334 712 C 322 738 304 764 282 782 C 260 790 232 786 212 766 C 234 706 264 646 292 598 C 276 544 256 470 258 404 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 368 598 C 394 650 418 706 436 758 C 424 774 404 780 386 768 C 372 716 350 654 332 604 Z" fill="${light}" opacity=".36"/>
      <path d="M 292 598 C 266 650 240 706 220 762 C 236 778 256 784 276 772 C 282 720 300 654 318 604 Z" fill="${light}" opacity=".3"/>
      <g>${scales}</g>
      <g fill="none" stroke="${d}" stroke-width="2.4" stroke-linecap="round" opacity=".4">
        <path d="M 330 606 C 340 650 364 706 386 756"/><path d="M 318 606 C 304 652 278 708 252 764"/><path d="M 324 624 C 322 668 318 710 302 752"/>
        <path d="M 350 660 C 372 690 398 726 416 752"/>
      </g>
      <path d="M 444 760 C 428 786 396 790 372 766 C 362 786 344 798 328 790 C 320 772 322 742 334 712 C 322 738 304 764 282 782 C 260 790 232 786 212 766" fill="none" stroke="${detail}" stroke-width="3.6" stroke-linecap="round" opacity=".6"/>
      <g fill="none" stroke="${detail}" stroke-width="2.4" opacity=".65">
        <circle cx="398" cy="612" r="6"/><circle cx="408" cy="580" r="3.6"/><circle cx="414" cy="628" r="3"/>
        <circle cx="240" cy="614" r="5"/><circle cx="228" cy="588" r="3.2"/><circle cx="224" cy="632" r="2.6"/>
      </g>
      ${sparkle(392, 702, 0.8, detail, 0.8, 10)}${sparkle(250, 708, 0.7, detail, 0.8, -8)}${sparkle(330, 548, 0.6, detail, 0.7, 0)}
      <path d="${bodicePath()}" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 258 334 C 272 342 286 344 296 324 C 304 342 312 346 320 334 C 328 346 336 342 344 324 C 354 344 368 342 382 334" fill="none" stroke="${detail}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="1 7" opacity=".9"/>
      <path d="M 286 352 C 280 380 280 418 284 446 M 354 352 C 360 382 360 418 356 446" fill="none" stroke="${detail}" stroke-width="2.2" stroke-linecap="round" opacity=".28"/>
      <path d="M 268 346 C 266 366 266 382 268 398" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".5"/>
      <path d="M 255 402 Q 320 414 385 402 L 387 421 Q 320 435 253 421 Z" fill="${d}" stroke="${d}" stroke-width="2.4" stroke-linejoin="round"/>
      <g fill="#fff6fb" stroke="${d}" stroke-width="1.8">
        <circle cx="272" cy="416" r="4"/><circle cx="292" cy="420" r="4"/><circle cx="348" cy="420" r="4"/><circle cx="368" cy="416" r="4"/>
      </g>
      <path d="M 320 392 C 308 382 301 394 307 404 C 311 411 316 416 320 422 C 324 416 329 411 333 404 C 339 394 332 382 320 392 Z" fill="#ffe27a" stroke="${d}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 320 396 C 314 390 309 394 311 400" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
    </g>`;
  }

  function cleoGown(c, state) {
    const d = shade(c, -30), l = shade(c, 28), detail = detailColor(c);
    const lightDress = luminance(c) > 0.68;
    const trim = lightDress ? "#6f3bc4" : "#f5c75a";
    const gem = lightDress ? "#2b8f9d" : "#3bdcf0";
    const skin = (state && state.skin) || "#d7a071";
    return `<g>
      <path d="M 262 404 L 378 404 C 388 462 392 548 390 622 C 388 692 398 746 416 782 C 386 794 356 780 342 752 C 332 772 310 790 286 786 C 268 780 252 790 236 784 C 252 736 258 676 254 612 C 250 544 250 464 262 404 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 262 584 C 274 622 288 664 296 712 C 290 738 280 750 270 756 C 262 704 258 644 262 584 Z" fill="${skin}" stroke="${d}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 264 596 C 272 632 282 672 288 710" fill="none" stroke="#3a1552" stroke-width="6" stroke-linecap="round" opacity=".1"/>
      <g fill="none" stroke="${trim}" stroke-width="2.8" stroke-linecap="round" opacity=".6">
        <path d="M 282 430 C 276 520 274 650 266 760"/><path d="M 300 432 C 298 540 300 660 304 768"/>
        <path d="M 338 432 C 340 540 338 660 342 770"/><path d="M 356 430 C 364 520 370 650 382 762"/>
      </g>
      <g fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".4">
        <path d="M 348 436 C 356 520 362 620 374 728"/>
      </g>
      <path d="M 236 782 C 254 790 270 786 286 784 M 344 754 C 360 782 384 790 414 780" fill="none" stroke="${trim}" stroke-width="5" stroke-linecap="round"/>
      <g fill="${gem}" stroke="${trim}" stroke-width="1.6">
        <circle cx="300" cy="778" r="3.4"/><circle cx="360" cy="772" r="3.4"/><circle cx="390" cy="784" r="2.8"/><circle cx="258" cy="782" r="2.8"/>
      </g>
      <path d="M 288 296 L 310 326 C 316 334 326 334 334 324 L 350 286 L 364 292 C 358 322 360 350 372 368 C 380 380 378 396 378 408 L 262 408 C 262 396 260 380 268 368 C 280 350 284 322 288 296 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 352 304 C 350 328 356 350 366 364" fill="none" stroke="${trim}" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>
      <path d="M 276 350 C 270 366 270 384 274 398" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".5"/>
      <g fill="none" stroke="${trim}" stroke-width="2.4" stroke-linecap="round" opacity=".65">
        <path d="M 290 340 C 302 348 338 348 352 336"/><path d="M 280 364 C 300 372 342 370 364 358"/>
      </g>
      <path d="M 255 401 Q 320 414 385 401 L 387 425 Q 320 440 253 425 Z" fill="${trim}" stroke="${d}" stroke-width="2.4" stroke-linejoin="round"/>
      <g fill="${gem}" stroke="${d}" stroke-width="1.4"><circle cx="282" cy="416" r="4.6"/><circle cx="320" cy="421" r="5.6"/><circle cx="358" cy="416" r="4.6"/></g>
      <g fill="#fff" opacity=".7"><circle cx="318.4" cy="419" r="1.6"/><circle cx="280.6" cy="414.4" r="1.3"/><circle cx="356.6" cy="414.4" r="1.3"/></g>
      <path d="M 294 302 C 302 318 338 318 352 290 L 364 300 C 348 332 296 336 282 312 Z" fill="#f5c75a" stroke="#8e5f17" stroke-width="2.8" stroke-linejoin="round"/>
      <g fill="${gem}" stroke="#8e5f17" stroke-width="1.4">
        <circle cx="300" cy="313" r="4"/><circle cx="312" cy="318" r="4.6"/><circle cx="326" cy="318" r="4.6"/><circle cx="340" cy="312" r="4"/><circle cx="352" cy="302" r="3.4"/>
      </g>
      <g fill="#fff" opacity=".7"><circle cx="311" cy="316.4" r="1.4"/><circle cx="324.6" cy="316.4" r="1.4"/></g>
      ${sparkle(372, 500, 0.7, detail, 0.75, 10)}${sparkle(272, 650, 0.7, detail, 0.7, -8)}${sparkle(360, 706, 0.8, detail, 0.7, 0)}
    </g>`;
  }

  function featherDress(c) {
    const d = shade(c, -28), l = shade(c, 28), light = shade(c, 46), detail = detailColor(c);
    const featherData = [
      [210, 594, -32], [230, 604, -26], [252, 604, -20], [274, 602, -14], [296, 606, -8], [318, 610, -2],
      [340, 604, 6], [362, 602, 12], [384, 596, 18], [406, 600, 24], [428, 594, 30], [450, 588, 36]
    ];
    const feathers = featherData.map((f, i) => {
      const x = f[0], y = f[1], rot = f[2];
      const fill = i % 2 === 0 ? light : shade(c, 8);
      return `<g transform="rotate(${rot} ${x} ${y})">
        <ellipse cx="${x}" cy="${y}" rx="8.6" ry="22" fill="${fill}" stroke="${d}" stroke-width="1.9"/>
        <path d="M ${x} ${y - 17} V ${y + 16}" stroke="${d}" stroke-width="1.5" stroke-linecap="round" opacity=".4"/>
        <circle cx="${x}" cy="${y + 12}" r="2" fill="${d}" opacity=".45"/>
      </g>`;
    }).join("");
    return `<g>
      <g>${feathers}</g>
      <path d="M 292 316 C 302 334 314 338 320 324 C 326 338 338 334 350 316 C 362 324 376 330 388 322 C 394 348 386 372 380 386 C 386 400 384 418 380 434 C 402 486 430 534 462 576 C 438 596 404 586 382 562 C 372 584 348 594 328 580 C 318 592 294 596 278 578 C 260 592 230 594 202 572 C 228 530 244 486 262 434 C 258 418 254 400 260 386 C 254 372 250 344 250 322 C 264 332 280 334 292 316 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 350 318 C 358 300 362 286 360 272 L 372 270 C 376 290 372 310 366 328 Z" fill="${c}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 384 424 C 402 474 426 520 452 560 C 430 574 406 566 386 546 Z" fill="${d}" opacity=".26"/>
      <path d="M 262 434 C 248 480 230 522 214 558 C 232 568 250 572 272 564 Z" fill="#fff" opacity=".15"/>
      <g fill="none" stroke="${d}" stroke-width="2.4" stroke-linecap="round" opacity=".36">
        <path d="M 280 416 C 268 470 250 532 224 568"/><path d="M 300 420 C 294 480 286 544 276 578"/>
        <path d="M 340 420 C 348 480 358 544 370 576"/><path d="M 360 416 C 376 466 398 524 434 568"/>
      </g>
      <g fill="none" stroke="${detail}" stroke-width="3.2" stroke-linecap="round" opacity=".55">
        <path d="M 262 432 C 246 480 228 522 208 558"/><path d="M 378 430 C 396 476 418 520 444 558"/>
      </g>
      <g fill="none" stroke="${detail}" stroke-width="2.8" stroke-linecap="round" opacity=".5">
        <path d="M 292 316 C 302 334 314 338 320 324 C 326 338 338 334 350 316"/>
        <path d="M 262 386 C 292 402 348 402 380 386"/><path d="M 268 356 C 294 368 346 368 372 354"/>
      </g>
      <g fill="none" stroke="${d}" stroke-width="2.2" stroke-linecap="round" opacity=".55">
        <path d="M 302 326 Q 310 334 318 326"/><path d="M 322 326 Q 330 334 338 324"/>
        <path d="M 270 378 Q 286 386 300 382"/><path d="M 322 382 Q 340 386 354 378"/>
      </g>
      <path d="M 260 404 Q 320 418 380 404 L 384 422 Q 320 436 256 422 Z" fill="${d}" stroke="${d}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="320" cy="419" r="7" fill="${light}" stroke="${d}" stroke-width="2"/>
      <circle cx="320" cy="419" r="2.6" fill="${d}"/>
      <path d="M 264 340 C 262 358 262 372 264 386" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".5"/>
      ${sparkle(300, 452, 0.65, detail, 0.8, 8)}${sparkle(352, 480, 0.75, detail, 0.8, -10)}${sparkle(408, 520, 0.6, detail, 0.75, 0)}
    </g>`;
  }

  window.MHDresses = {
    "ball-gown": ballGown,
    "mermaid-gown": mermaidGown,
    "cleo-gown": cleoGown,
    "feather-dress": featherDress
  };
})();

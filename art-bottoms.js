/* ==========================================================================
   Monster High — Модный шкафчик :: низ (юбки, шорты, брюки)
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const { shade, luminance, detailColor } = U;

  function plaidSkirt(c) {
    const d = shade(c, -28), l = shade(c, 26);
    const line = luminance(c) > 0.68 ? shade(c, -38) : "#fff5fb";
    return `<g>
      <path d="M 258 404 L 382 404 C 394 436 404 468 414 510 C 396 504 380 504 362 512 C 346 506 332 506 320 516 C 308 506 294 506 278 512 C 260 504 244 504 226 510 C 236 468 246 436 258 404 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <g fill="none" stroke="${line}" stroke-width="4.2" opacity=".36">
        <path d="M 284 410 C 280 446 270 480 258 510"/><path d="M 302 410 C 300 446 294 482 290 514"/><path d="M 320 410 V 516"/>
        <path d="M 338 410 C 340 446 346 482 350 514"/><path d="M 356 410 C 360 446 370 480 382 510"/>
        <path d="M 254 434 Q 320 444 386 434"/><path d="M 244 464 Q 320 478 398 464"/><path d="M 234 495 Q 320 512 408 497"/>
      </g>
      <g fill="none" stroke="${d}" stroke-width="2.4" opacity=".4" stroke-linecap="round">
        <path d="M 276 420 C 272 450 262 480 250 502"/><path d="M 310 420 C 308 452 302 486 298 506"/><path d="M 330 420 C 332 452 338 486 342 506"/><path d="M 364 420 C 368 450 378 480 390 502"/>
      </g>
      <path d="M 257 401 L 383 401 L 386 420 Q 320 431 254 420 Z" fill="${shade(c, -16)}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 270 408 Q 320 416 370 408" fill="none" stroke="${line}" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round" opacity=".55"/>
      <circle cx="320" cy="416" r="5" fill="${line}" opacity=".85"/><circle cx="320" cy="416" r="2.2" fill="${d}"/>
      <path d="M 264 428 C 256 452 248 476 240 498" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".4"/>
    </g>`;
  }

  function leatherShorts(c) {
    const d = shade(c, -30), l = shade(c, 32), silver = "#f4f0ff";
    return `<g>
      <path d="M 258 404 L 382 404 C 390 440 392 470 392 500 L 322 500 C 321 480 320 468 320 458 C 320 468 319 480 318 500 L 248 500 C 248 470 250 440 258 404 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 257 402 L 383 402 L 386 422 Q 320 432 254 422 Z" fill="${shade(c, -16)}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="320" cy="414" r="6" fill="#f5c75a" stroke="${d}" stroke-width="2"/><circle cx="320" cy="414" r="2.2" fill="${d}" opacity=".6"/>
      <path d="M 320 422 V 462 M 320 446 Q 307 452 298 456" fill="none" stroke="${d}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M 272 422 C 274 442 286 454 302 454" fill="none" stroke="${d}" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
      <g transform="translate(640 0) scale(-1 1)"><path d="M 272 422 C 274 442 286 454 302 454" fill="none" stroke="${d}" stroke-width="2.4" stroke-linecap="round" opacity=".8"/></g>
      <path d="M 252 486 L 318 486 M 322 486 L 388 486" fill="none" stroke="${d}" stroke-width="2.4" opacity=".7"/>
      <path d="M 264 430 C 260 448 258 466 258 482" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".45"/>
      <path d="M 376 430 C 380 448 382 466 382 482" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".45"/>
      <g fill="${silver}"><circle cx="268" cy="426" r="2.6"/><circle cx="372" cy="426" r="2.6"/><circle cx="306" cy="428" r="2.2"/><circle cx="334" cy="428" r="2.2"/></g>
      <g transform="translate(640 0) scale(-1 1)"><path d="M 294 466 L 310 478 L 294 490" fill="none" stroke="${silver}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".65"/></g>
      <path d="M 294 466 L 310 478 L 294 490" fill="none" stroke="${silver}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".65"/>
    </g>`;
  }

  function flaredPants(c) {
    const d = shade(c, -28), l = shade(c, 26), detail = detailColor(c);
    return `<g>
      <path d="M 258 404 L 382 404 C 386 430 380 460 376 488 C 394 558 414 650 426 754 L 334 754 C 330 680 324 590 320 520 C 316 590 310 680 306 754 L 214 754 C 226 650 246 558 264 488 C 260 460 254 430 258 404 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <g fill="none" stroke="${d}" stroke-width="2.4" stroke-linecap="round" opacity=".42">
        <path d="M 322 524 C 332 600 342 680 348 750"/><path d="M 316 524 C 306 600 294 680 286 750"/>
        <path d="M 302 520 C 292 592 274 676 258 742"/><path d="M 338 520 C 350 592 370 676 388 742"/>
      </g>
      <g fill="none" stroke="${detail}" stroke-width="3.4" stroke-linecap="round" opacity=".3">
        <path d="M 272 496 C 258 570 244 648 232 738"/><path d="M 368 496 C 382 570 398 648 410 738"/>
      </g>
      <path d="M 256 402 L 384 402 L 386 428 Q 320 440 254 428 Z" fill="${shade(c, -15)}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="320" cy="418" r="6" fill="#f5c75a" stroke="${d}" stroke-width="2"/>
      <path d="M 266 424 Q 320 436 374 424" fill="none" stroke="${detail}" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round" opacity=".5"/>
      <circle cx="305" cy="412" r="3" fill="${d}" opacity=".8"/><circle cx="334" cy="412" r="3" fill="${d}" opacity=".8"/>
      <path d="M 216 742 L 308 742 M 332 742 L 424 742" fill="none" stroke="${d}" stroke-width="3" opacity=".5"/>
    </g>`;
  }

  function chainSkirt(c) {
    const d = shade(c, -30), l = shade(c, 30), silver = "#f4f0ff";
    const chain = (path, w) => `<path d="${path}" fill="none" stroke="${silver}" stroke-width="${w || 3}" stroke-linecap="round" stroke-dasharray="1 8"/>`;
    return `<g>
      <path d="M 258 404 L 382 404 C 394 452 402 520 414 604 C 398 620 374 626 352 616 C 340 610 334 598 330 580 C 326 544 322 506 318 478 C 306 540 286 598 262 640 C 246 642 228 634 214 618 C 224 548 242 470 258 404 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <g fill="none" stroke="${l}" stroke-width="2.2" opacity=".28" stroke-linecap="round">
        <path d="M 244 470 L 228 616"/><path d="M 250 470 L 240 622"/><path d="M 256 470 L 252 628"/>
        <path d="M 384 452 L 396 602"/><path d="M 390 452 L 408 598"/>
        <path d="M 238 520 Q 280 538 326 504"/><path d="M 230 572 Q 276 594 322 556"/><path d="M 368 470 Q 390 488 398 514"/><path d="M 368 540 Q 388 558 402 584"/>
      </g>
      <path d="M 257 401 L 383 401 L 386 421 Q 320 435 254 421 Z" fill="${shade(c, -18)}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      ${chain("M 252 417 Q 320 434 388 417", 4.2)}
      ${chain("M 268 424 Q 294 494 324 432", 3)}
      ${chain("M 300 430 Q 332 474 368 426", 3)}
      ${chain("M 242 424 Q 252 520 282 474", 2.6)}
      <g fill="${silver}"><circle cx="268" cy="424" r="3.4"/><circle cx="300" cy="430" r="3.4"/><circle cx="368" cy="426" r="3.4"/><circle cx="242" cy="424" r="3"/></g>
      <g fill="${silver}"><circle cx="283" cy="470" r="4.5" fill="none" stroke="${silver}" stroke-width="2.4"/><circle cx="333" cy="458" r="4.5" fill="none" stroke="${silver}" stroke-width="2.4"/><circle cx="352" cy="612" r="5" fill="none" stroke="${silver}" stroke-width="2.6"/><circle cx="352" cy="612" r="2" /></g>
      <path d="M 264 430 C 252 500 236 572 224 614" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".38"/>
      <path d="M 382 440 C 392 502 400 560 406 596" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".38"/>
    </g>`;
  }

  function pencilSkirt(c) {
    const d = shade(c, -28), l = shade(c, 28), detail = detailColor(c);
    return `<g>
      <path d="M 258 404 L 382 404 C 392 448 394 520 386 590 L 382 650 L 296 650 C 284 632 274 618 262 604 C 250 540 248 452 258 404 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 262 604 C 274 618 284 632 296 650" fill="none" stroke="${d}" stroke-width="3.4" opacity=".55"/>
      <path d="M 298 650 L 382 650" fill="none" stroke="${detail}" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>
      <path d="M 258 590 L 263 606 L 266 600 Z" fill="#f5c75a" stroke="${d}" stroke-width="1.5"/>
      <path d="M 257 401 L 383 401 L 385 422 Q 320 433 255 422 Z" fill="${shade(c, -15)}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <g fill="none" stroke="${d}" stroke-width="2.2" stroke-linecap="round" opacity=".42">
        <path d="M 284 434 C 278 492 280 562 290 642"/><path d="M 352 434 C 360 492 360 562 366 642"/>
        <path d="M 336 432 C 340 486 344 560 348 634"/>
      </g>
      <path d="M 270 434 C 262 492 260 552 268 604" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".42"/>
      <path d="M 320 430 V 648" fill="none" stroke="${d}" stroke-width="2" stroke-dasharray="6 5" opacity=".35"/>
      <circle cx="320" cy="415" r="4.5" fill="${detail}" opacity=".85"/>
    </g>`;
  }

  function cargoPants(c) {
    const d = shade(c, -30), l = shade(c, 26), detail = detailColor(c);
    const pocket = `<g>
      <path d="M 256 560 L 287 565 L 289 614 L 260 611 Z" fill="${d}" opacity=".42" stroke="${d}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 255 559 L 288 564 L 287 578 L 255 574 Z" fill="${shade(c, 12)}" opacity=".65" stroke="${d}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="272" cy="570" r="3.2" fill="${detail}"/>
      <path d="M 262 584 L 282 587 L 283 604 L 264 602 Z" fill="none" stroke="${detail}" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round" opacity=".45"/>
    </g>`;
    return `<g>
      <path d="M 258 404 L 382 404 C 390 438 382 470 384 502 C 392 566 398 646 394 728 L 330 728 C 328 668 324 604 320 552 C 316 604 312 668 310 728 L 244 728 C 242 646 248 566 256 502 C 258 470 250 438 258 404 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <g>${pocket}</g><g transform="translate(640 0) scale(-1 1)">${pocket}</g>
      <g fill="none" stroke="${d}" stroke-width="2.4" stroke-linecap="round" opacity=".45">
        <path d="M 320 438 V 552"/><path d="M 296 520 C 292 590 286 660 282 712"/><path d="M 344 520 C 348 590 354 660 358 712"/>
      </g>
      <g fill="none" stroke="${detail}" stroke-width="3" stroke-linecap="round" opacity=".28">
        <path d="M 270 502 C 262 570 254 644 250 700"/><path d="M 370 502 C 378 570 386 644 390 700"/>
      </g>
      <path d="M 256 402 L 384 402 L 387 430 Q 320 442 253 430 Z" fill="${shade(c, -15)}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="320" cy="419" r="5.5" fill="#f5c75a" stroke="${d}" stroke-width="2"/>
      <path d="M 282 400 L 285 428 M 358 400 L 355 428" fill="none" stroke="${d}" stroke-width="5.5" stroke-linecap="round" opacity=".6"/>
      <path d="M 244 704 Q 277 715 310 704 L 310 728 L 244 728 Z" fill="${shade(c, -18)}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/>
      <g transform="translate(640 0) scale(-1 1)"><path d="M 244 704 Q 277 715 310 704 L 310 728 L 244 728 Z" fill="${shade(c, -18)}" stroke="${d}" stroke-width="2.6" stroke-linejoin="round"/></g>
      <path d="M 250 714 Q 277 724 304 714" fill="none" stroke="${detail}" stroke-width="2.2" stroke-dasharray="4 5" stroke-linecap="round" opacity=".45"/>
      <g transform="translate(640 0) scale(-1 1)"><path d="M 250 714 Q 277 724 304 714" fill="none" stroke="${detail}" stroke-width="2.2" stroke-dasharray="4 5" stroke-linecap="round" opacity=".45"/></g>
    </g>`;
  }

  window.MHBottoms = {
    "plaid-skirt": plaidSkirt,
    "leather-shorts": leatherShorts,
    "flared-pants": flaredPants,
    "chain-skirt": chainSkirt,
    "pencil-skirt": pencilSkirt,
    "cargo-pants": cargoPants
  };
})();

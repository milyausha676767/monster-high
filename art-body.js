/* ==========================================================================
   Monster High — Модный шкафчик :: тело, лицо и монстрические черты
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const D = window.MHData;
  const { shade } = U;
  const LINE = "#2a173a";

  function bodyLayer(skin) {
    const armLeft = `
      <path d="M 250 286 C 226 294 214 340 206 386 C 198 432 188 474 178 526 C 172 560 166 584 172 598 L 208 602 C 214 582 218 560 222 534 C 230 482 240 450 248 430 C 258 398 264 350 266 302 Z"/>
      <path d="M 173 596 C 164 608 165 625 178 633 C 191 641 209 633 212 617 C 214 607 211 600 208 596 C 196 604 184 603 173 596 Z"/>`;
    return `
      <g id="mh-body">
        <g fill="${skin}" stroke="${LINE}" stroke-opacity=".26" stroke-width="2.4" stroke-linejoin="round">
          <path d="M 264 446 C 256 505 262 560 274 606 C 268 652 262 708 266 770 L 300 770 C 302 712 302 656 308 610 C 318 560 322 505 318 446 Z"/>
          <path d="M 376 446 C 384 505 378 560 366 606 C 372 652 378 708 374 770 L 340 770 C 338 712 338 656 332 610 C 322 560 318 505 322 446 Z"/>
          <path d="M 265 762 C 262 776 252 792 248 802 C 246 811 256 816 274 816 C 290 816 302 814 304 806 C 305 796 302 780 300 762 Z"/>
          <path d="M 375 762 C 378 776 388 792 392 802 C 394 811 384 816 366 816 C 350 816 338 814 336 806 C 335 796 338 780 340 762 Z"/>
          <g transform="translate(640 0) scale(-1 1)">${armLeft}</g>
          <path d="M 298 270 C 272 278 242 288 238 312 C 235 336 252 352 260 368 C 266 380 262 396 258 412 C 254 432 266 452 288 460 L 352 460 C 374 452 386 432 382 412 C 378 396 374 380 380 368 C 388 352 405 336 402 312 C 398 288 368 278 342 270 C 336 280 304 280 298 270 Z"/>
          <path d="M 302 228 L 300 270 C 300 280 310 284 320 284 C 330 284 340 280 340 270 L 338 228 Z"/>
          <ellipse cx="254" cy="174" rx="10" ry="16"/>
          <ellipse cx="386" cy="174" rx="10" ry="16"/>
          <path d="M 256 158 C 254 108 286 88 320 88 C 354 88 386 108 384 158 C 384 194 365 225 341 242 C 331 249 325 251 320 251 C 315 251 309 249 299 242 C 275 225 256 194 256 158 Z"/>
        </g>

        <!-- мягкие тени и блики -->
        <g fill="#3a1552" opacity=".1">
          <path d="M 302 238 Q 320 254 338 238 L 338 248 Q 320 263 302 248 Z"/>
          <path d="M 264 448 C 274 468 288 474 302 470 C 290 486 270 482 260 462 Z"/>
          <path d="M 322 604 C 314 660 312 716 312 762 L 300 762 C 302 710 300 660 308 604 Z" opacity=".8"/>
          <path d="M 376 448 C 366 468 352 474 338 470 C 350 486 370 482 380 462 Z"/>
          <path d="M 318 604 C 326 660 328 716 328 762 L 340 762 C 338 710 340 660 332 604 Z" opacity=".8"/>
          <ellipse cx="288" cy="608" rx="13" ry="7"/>
          <ellipse cx="352" cy="608" rx="13" ry="7"/>
          <path d="M 262 502 C 266 536 272 564 280 588 C 270 566 258 532 258 500 Z" opacity=".7"/>
          <path d="M 378 502 C 374 536 368 564 360 588 C 370 566 382 532 382 500 Z" opacity=".7"/>
        </g>
        <g fill="none" stroke="#fff" stroke-linecap="round" opacity=".22">
          <path d="M 277 478 C 271 526 276 566 282 598" stroke-width="7"/>
          <path d="M 363 478 C 369 526 364 566 358 598" stroke-width="7"/>
          <path d="M 270 652 C 270 690 272 724 275 752" stroke-width="5"/>
          <path d="M 370 652 C 370 690 368 724 365 752" stroke-width="5"/>
          <path d="M 274 292 C 254 304 244 332 238 356" stroke-width="6"/>
          <path d="M 366 292 C 386 304 396 332 402 356" stroke-width="6"/>
          <path d="M 200 430 C 192 468 184 506 178 540" stroke-width="4"/>
          <path d="M 440 430 C 448 468 456 506 462 540" stroke-width="4"/>
        </g>
        <g fill="none" stroke="${LINE}" stroke-opacity=".24" stroke-linecap="round" stroke-width="2.2">
          <path d="M 294 291 Q 304 298 314 293"/>
          <path d="M 346 291 Q 336 298 326 293"/>
          <path d="M 281 345 Q 295 357 310 349"/>
          <path d="M 359 345 Q 345 357 330 349"/>
          <path d="M 320 348 V 366"/>
          <path d="M 320 400 V 428" stroke-opacity=".5"/>
          <path d="M 256 167 Q 260 173 266 173" stroke-opacity=".5"/>
          <path d="M 384 167 Q 380 173 374 173" stroke-opacity=".5"/>
          <path d="M 257 810 Q 260 806 263 811 M 266 812 Q 269 807 272 812 M 275 812 Q 278 808 281 812" stroke-opacity=".35"/>
          <path d="M 383 810 Q 380 806 377 811 M 374 812 Q 371 807 368 812 M 365 812 Q 362 808 359 812" stroke-opacity=".35"/>
        </g>
        <g fill="none" stroke="${LINE}" stroke-opacity=".26" stroke-linecap="round" stroke-width="2">
          <path d="M 181 614 Q 178 624 184 631 M 191 611 Q 189 624 193 634 M 200 607 Q 200 618 203 625"/>
          <path d="M 459 614 Q 462 624 456 631 M 449 611 Q 451 624 447 634 M 440 607 Q 440 618 437 625"/>
        </g>
      </g>`;
  }

  /* Маркеры на теле, которые рисуются под одеждой */
  function bodyMarks(feature) {
    if (feature === "mummy") {
      const arm = `
        <path d="M 180 538 Q 198 546 222 532 M 186 512 Q 206 520 228 508 M 196 462 Q 214 470 238 460 M 168 588 Q 188 596 214 590" fill="none" stroke="#f3e2c4" stroke-width="6" stroke-linecap="round"/>
        <path d="M 180 542 Q 198 550 222 536 M 186 516 Q 206 524 228 512 M 196 466 Q 214 474 238 464" fill="none" stroke="#b58e5a" stroke-width="1.6" stroke-linecap="round" opacity=".65"/>`;
      return `<g opacity=".9">${arm}<g transform="translate(640 0) scale(-1 1)">${arm}</g>
        <path d="M 300 246 Q 320 256 340 246 M 300 258 Q 320 268 340 258" fill="none" stroke="#f3e2c4" stroke-width="5.5" stroke-linecap="round"/>
      </g>`;
    }
    if (feature === "sea") {
      const scales = [
        [278, 674], [290, 686], [276, 698], [288, 712], [280, 726], [362, 674], [350, 686], [364, 698], [352, 712], [360, 726],
        [204, 414], [196, 436], [220, 456], [436, 414], [444, 436], [420, 456]
      ].map((p) => `<path d="M ${p[0] - 5} ${p[1]} a 5 5 0 0 0 10 0" fill="none" stroke="#e2fbff" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>`).join("");
      return `<g>${scales}</g>`;
    }
    if (feature === "frankenstein") {
      return `<g fill="none" stroke="#1f473e" stroke-width="2.3" stroke-linecap="round" opacity=".8">
        <path d="M 301 264 Q 320 270 339 264"/><path d="M 310 259 V 270 M 320 260 V 271 M 330 259 V 270"/>
        <g transform="translate(640 0) scale(-1 1)"><path d="M 192 500 L 214 492 M 195 492 L 199 504 M 204 489 L 208 501"/></g>
        <path d="M 192 500 L 214 492 M 195 492 L 199 504 M 204 489 L 208 501"/>
      </g>`;
    }
    return "";
  }

  function faceLayer(state) {
    const face = D.HERO_FACE[state.hero] || D.HERO_FACE.draculaura;
    const eye = face.eye, lip = face.lip, feature = face.feature;

    const eyeUnit = `
      <path d="M 266 161 C 272 143 299 140 310 157 C 297 148 279 151 266 161Z" fill="${eye}" opacity=".36"/>
      <path d="M 266 166 C 273 148 296 147 307 162 C 303 180 284 186 266 166Z" fill="#fffafc"/>
      <circle cx="289" cy="167" r="12" fill="${eye}"/>
      <circle cx="289" cy="167" r="12" fill="none" stroke="#23122f" stroke-opacity=".42" stroke-width="2"/>
      <circle cx="289" cy="167" r="5.8" fill="#1b0f27"/>
      <circle cx="293.5" cy="162" r="3.4" fill="#fff"/>
      <circle cx="284" cy="172.5" r="1.6" fill="#fff" opacity=".85"/>
      <path d="M 265 165 C 272 147 296 145 308 162" fill="none" stroke="#22132e" stroke-width="5" stroke-linecap="round"/>
      <path d="M 266 162 L 257 153" fill="none" stroke="#22132e" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 272 153 L 267 145" fill="none" stroke="#22132e" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
      <path d="M 275 179 Q 289 186 302 179" fill="none" stroke="#22132e" stroke-width="2" stroke-linecap="round" opacity=".32"/>
      <path d="M 272 139 C 282 132 296 133 307 140" fill="none" stroke="#2b173a" stroke-width="4.6" stroke-linecap="round"/>`;

    let featureFace = "";
    if (feature === "vampire" || feature === "wolf") {
      const big = feature === "wolf";
      featureFace += `<g fill="#fffaf7" stroke="#b28ba5" stroke-width="1.4" stroke-linejoin="round">
        <path d="M ${big ? "309 211 L 311.5 224 L 315.5 211" : "310 211 L 312.5 221 L 316 211"}Z"/>
        <path d="M ${big ? "331 211 L 328.5 224 L 324.5 211" : "330 211 L 327.5 221 L 324 211"}Z"/>
      </g>`;
    }
    if (feature === "vampire") {
      featureFace += `<circle cx="355" cy="196" r="1.8" fill="#6b2947" opacity=".8"/>${U.heart(366, 179, 0.42, "#ff7fbd")}`;
    }
    if (feature === "wolf") {
      featureFace += `<g fill="none" stroke="#4a2417" stroke-width="2.4" stroke-linecap="round" opacity=".8">
          <path d="M 345 197 L 360 204"/><path d="M 344 204 L 358 211"/><path d="M 348 211 L 359 217"/>
        </g>
        <g fill="#4a2417" opacity=".45"><circle cx="309" cy="192" r="1.5"/><circle cx="315" cy="195" r="1.5"/><circle cx="325" cy="195" r="1.5"/><circle cx="331" cy="192" r="1.5"/></g>`;
    }
    if (feature === "frankenstein") {
      featureFace += `<g fill="none" stroke="#1f473e" stroke-width="2.2" stroke-linecap="round" opacity=".85">
          <path d="M 272 201 L 291 196"/><path d="M 276 194 L 278 203"/><path d="M 282 192 L 284 201"/><path d="M 288 191 L 290 199"/>
        </g>
        <g fill="#fff" opacity=".35"><circle cx="270" cy="192" r="1.5"/><circle cx="292" cy="190" r="1.2"/></g>`;
    }
    if (feature === "mummy") {
      const liner = `<path d="M 268 178 Q 286 190 305 180" fill="none" stroke="#f5c75a" stroke-width="3.2" stroke-linecap="round"/><path d="M 268 178 L 259 172" fill="none" stroke="#f5c75a" stroke-width="3" stroke-linecap="round"/><circle cx="308" cy="180" r="2.2" fill="#3bdcf0"/>`;
      featureFace += `<g>${liner}<g transform="translate(640 0) scale(-1 1)">${liner}</g></g>`;
    }
    if (feature === "sea") {
      const cheek = `<g fill="none" stroke="#e6fbff" stroke-width="2.1" stroke-linecap="round" opacity=".85">
          <path d="M 266 197 a 5 5 0 0 0 10 0"/><path d="M 272 203 a 5 5 0 0 0 10 0"/><path d="M 263 204 a 4 4 0 0 0 8 0"/>
        </g>`;
      featureFace += `<g>${cheek}<g transform="translate(640 0) scale(-1 1)">${cheek}</g></g>
        <g fill="#2a6e8f" opacity=".42"><circle cx="309" cy="193" r="1.5"/><circle cx="315" cy="196" r="1.5"/><circle cx="325" cy="196" r="1.5"/><circle cx="331" cy="193" r="1.5"/></g>`;
    }
    if (feature === "ice") {
      const flake = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round">
          <path d="M 0 -9 V 9 M -8 -4.5 L 8 4.5 M -8 4.5 L 8 -4.5"/><path d="M -2.5 -8 L 0 -10 L 2.5 -8 M -2.5 8 L 0 10 L 2.5 8 M -8 -2 L -10 0 L -8 2 M 8 -2 L 10 0 L 8 2"/>
        </g>`;
      featureFace += flake(362, 205, 0.8, 12) + flake(272, 202, 0.45, -18) +
        `<g fill="#fff" opacity=".8"><circle cx="350" cy="195" r="1.6"/><circle cx="371" cy="192" r="1.2"/></g>`;
    }

    return `
      <g id="mh-face">
        <g transform="translate(640 0) scale(-1 1)">${eyeUnit}</g>
        ${eyeUnit}
        <ellipse cx="280" cy="198" rx="15" ry="7" fill="#ff5c9e" opacity=".22"/>
        <ellipse cx="360" cy="198" rx="15" ry="7" fill="#ff5c9e" opacity=".22"/>
        <path d="M 321 178 C 316 187 317 192 322 193" fill="none" stroke="#6b284e" stroke-width="2.2" stroke-linecap="round" opacity=".35"/>
        <ellipse cx="323" cy="188" rx="3.5" ry="2.2" fill="#fff" opacity=".2"/>
        <path d="M 301 207 C 308 201 314 202 320 205 C 326 202 332 201 339 207 C 332 212 326 212 320 211 C 314 212 308 212 301 207Z" fill="${lip}"/>
        <path d="M 303 209 C 310 219 330 219 337 209 C 330 225 310 225 303 209Z" fill="${lip}"/>
        <path d="M 303 208 Q 320 215 337 208" fill="none" stroke="${shade(lip, -35)}" stroke-width="2" stroke-linecap="round" opacity=".65"/>
        <ellipse cx="317" cy="216" rx="5" ry="1.6" fill="#fff" opacity=".35"/>
        ${featureFace}
      </g>`;
  }

  /* Ушки, плавники, болты — поверх лица и передней части причёски */
  function heroExtras(state) {
    const face = D.HERO_FACE[state.hero] || D.HERO_FACE.draculaura;
    const feature = face.feature;
    const hairC = state._hairHex || "#241a33";
    if (feature === "wolf") {
      const ear = `
        <path d="M 250 82 C 238 58 234 32 242 14 C 262 22 282 38 294 58 Z" fill="${hairC}" stroke="${shade(hairC, -30)}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M 252 68 C 248 50 248 36 250 28 C 260 34 272 46 280 58 Z" fill="#ffbfc9" opacity=".88"/>
        <circle cx="250" cy="70" r="4.2" fill="none" stroke="#f5c75a" stroke-width="2.5"/>`;
      return `<g><g>${ear}</g><g transform="translate(640 0) scale(-1 1)">${ear}</g></g>`;
    }
    if (feature === "sea") {
      const fin = `
        <path d="M 259 154 C 242 148 232 158 224 146 C 226 162 234 174 248 180 C 250 190 256 198 264 204 Z" fill="${state.skin || "#8bd8ef"}" stroke="${LINE}" stroke-opacity=".35" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M 250 162 C 242 162 236 158 232 153 M 250 172 C 248 182 252 190 257 196" fill="none" stroke="#ff8ec7" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>`;
      return `<g><g>${fin}</g><g transform="translate(640 0) scale(-1 1)">${fin}</g></g>`;
    }
    if (feature === "frankenstein") {
      const bolt = `<circle cx="297" cy="266" r="5" fill="#d9e0ea" stroke="#778294" stroke-width="2"/><circle cx="297" cy="266" r="1.7" fill="#778294"/>`;
      return `<g>${bolt}<g transform="translate(640 0) scale(-1 1)">${bolt}</g></g>`;
    }
    return "";
  }

  window.MHArtBody = { bodyLayer, bodyMarks, faceLayer, heroExtras };
})();

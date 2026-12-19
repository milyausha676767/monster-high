/* ==========================================================================
   Monster High — Модный шкафчик :: локации (640 × 880)
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const { sparkle, heart, bat, rgba } = U;

  /* ---------- 1. Розовая комната ---------- */
  function sceneLocker(u) {
    const rows = [696, 720, 750, 790, 840, 884];
    let tiles = "";
    for (let r = 0; r < rows.length - 1; r++) {
      const y0 = rows[r], y1 = rows[r + 1];
      for (let k = -6; k < 6; k++) {
        const xa = 320 + k * (y0 - 560) * 0.5;
        const xb = 320 + k * (y1 - 560) * 0.5;
        const xc = 320 + (k + 1) * (y1 - 560) * 0.5;
        const xd = 320 + (k + 1) * (y0 - 560) * 0.5;
        const light = (r + k + 12) % 2 === 0;
        tiles += `<path d="M ${xa.toFixed(1)} ${y0} L ${xd.toFixed(1)} ${y0} L ${xc.toFixed(1)} ${y1} L ${xb.toFixed(1)} ${y1}Z" fill="${light ? "#ffbfe2" : "#5f389f"}" opacity="${light ? 0.34 : 0.3}"/>`;
      }
    }
    const locker = `
      <rect x="18" y="168" width="96" height="534" rx="17" fill="#ff9dce" stroke="#b94f95" stroke-width="4"/>
      <rect x="28" y="180" width="76" height="510" rx="11" fill="#ffc4e3" stroke="#e276b4" stroke-width="3"/>
      <path d="M45 224c-2-12 13-20 21-11 8-9 23-1 21 11-1 11-15 17-21 27-6-10-20-16-21-27z" fill="#ff4fa3" stroke="#fff" stroke-width="3"/>
      <rect x="44" y="300" width="44" height="8" rx="4" fill="#e276b4"/>
      <rect x="44" y="318" width="44" height="8" rx="4" fill="#e276b4"/>
      <rect x="44" y="336" width="44" height="8" rx="4" fill="#e276b4"/>
      <rect x="46" y="400" width="40" height="54" rx="8" fill="#ffe1f1" opacity=".55"/>
      <rect x="86" y="422" width="12" height="42" rx="6" fill="#a53b86"/>
      <circle cx="92" cy="443" r="4" fill="#ffe27a"/>
      <g transform="translate(40 520)">
        ${sparkle(22, 18, 0.9, "#ff4fa3", 0.8, 10)}
        ${heart(24, 46, 0.95, "#ff4fa3", 'opacity=".85"')}
      </g>
      <rect x="18" y="696" width="98" height="10" rx="5" fill="#a4478c" opacity=".7"/>`;
    const strings = [-1, 1].map((dir) => {
      let s = "";
      for (let i = 0; i < 7; i++) {
        const x = 320 + dir * (110 + i * 22);
        const y = 112 + Math.sin((i + 1) * 0.9) * 28 + i * 4;
        s += `<circle cx="${x}" cy="${(y + 16).toFixed(1)}" r="${i % 3 === 0 ? 7 : 5}" fill="${["#fff7fb", "#c8ff4d", "#ff4fa3"][i % 3]}" opacity=".9"/>`;
      }
      return s;
    }).join("");
    return `
      <defs>
        <linearGradient id="${u}-lkbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffd7ed"/><stop offset=".48" stop-color="#f3a4d5"/><stop offset="1" stop-color="#a678e8"/>
        </linearGradient>
        <radialGradient id="${u}-lkg" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${u}-lkfl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6e46b4"/><stop offset="1" stop-color="#3a2367"/>
        </linearGradient>
      </defs>
      <rect width="640" height="880" fill="url(#${u}-lkbg)"/>
      <g opacity=".32" fill="#fff">
        <circle cx="320" cy="390" r="255" fill="url(#${u}-lkg)"/>
      </g>
      <g opacity=".3" stroke="#fff" stroke-width="3" fill="none">
        <path d="M150 120V700M490 120V700"/>
        <path d="M122 300 H150 M490 300 H518 M122 530 H150 M490 530 H518"/>
      </g>
      <path d="M0 96 Q160 170 320 100 T640 96" fill="none" stroke="#fff" stroke-width="2.5" opacity=".55"/>
      ${strings}
      <g>${locker}</g>
      <g transform="translate(640 0) scale(-1 1)">${locker}</g>
      <path d="M0 690 H640 V880 H0Z" fill="url(#${u}-lkfl)"/>
      ${tiles}
      <ellipse cx="320" cy="822" rx="214" ry="42" fill="#ffd0e8" opacity=".92"/>
      <ellipse cx="320" cy="822" rx="176" ry="31" fill="none" stroke="#ff4fa3" stroke-width="4" opacity=".7"/>
      <ellipse cx="320" cy="822" rx="120" ry="19" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 11" stroke-linecap="round" opacity=".85"/>
      <g opacity=".85">
        <g transform="rotate(-16 82 708)">${heart(82, 708, 1.4, "#ff4fa3")}</g>
        ${heart(566, 728, 1.1, "#c8ff4d", 'opacity=".85"')}
        ${sparkle(112, 654, 1.1, "#fff", 0.85, 12)}
        ${sparkle(522, 196, 1.2, "#fff7fb", 0.85, -8)}
        ${sparkle(586, 380, 0.8, "#c8ff4d", 0.9, 0)}
      </g>`;
  }

  /* ---------- 2. Ночь в академии ---------- */
  function sceneNight(u) {
    const stars = [
      [42, 64, 2.2], [118, 38, 1.6], [198, 82, 2.4], [278, 40, 1.5], [360, 70, 2], [430, 34, 1.6],
      [574, 56, 2.3], [606, 132, 1.5], [92, 148, 1.8], [156, 208, 1.4], [242, 154, 1.9], [330, 186, 1.4],
      [384, 124, 1.8], [596, 232, 1.9], [40, 262, 1.4], [162, 302, 1.6], [462, 246, 1.4], [218, 360, 1.3],
      [500, 350, 1.5], [66, 392, 1.4], [400, 408, 1.3], [134, 450, 1.5], [580, 430, 1.4]
    ].map((s) => `<circle cx="${s[0]}" cy="${s[1]}" r="${s[2]}" fill="#fff5d9" opacity="${0.55 + (s[0] % 4) * 0.1}"/>`).join("");
    const tower = (x, flip) => {
      const tr = flip ? `transform="translate(${x} 0) scale(-1 1)"` : `transform="translate(${x} 0)"`;
      return `<g ${tr}>
        <path d="M0 800 V430 L22 430 L22 390 L48 320 L74 390 L74 430 L96 430 V800Z" fill="#150d31"/>
        <path d="M48 300 L40 390 H56Z" fill="#ffcf6e" opacity=".8"/>
        <path d="M22 470 H42 V520 H22Z M54 470 H74 V520 H54Z" fill="#ffcf6e" opacity=".72"/>
        <path d="M26 560 H40 V604 H26Z M56 560 H70 V604 H56Z" fill="#ff7fbd" opacity=".7"/>
        <path d="M-10 800 V520 L-10 490 L6 452 L22 490 V520Z" fill="#110a28"/>
        <path d="M-6 536 H8 V568 H-6Z" fill="#ffcf6e" opacity=".55"/>
      </g>`;
    };
    const arch = (x, y, s) => `<path d="M${x} ${y} v40 h${s} v-40 M${x + s / 2} ${y - 18} a${s / 2} ${s / 2} 0 0 1 ${s / 2} ${s / 2 + 18} M${x} ${y} a${s / 2} ${s / 2} 0 0 1 ${s / 2} ${-s / 2}" fill="none" stroke="#0d0820" stroke-width="5"/>`;
    return `
      <defs>
        <linearGradient id="${u}-ntbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0f0a30"/><stop offset=".42" stop-color="#2b1a67"/><stop offset=".75" stop-color="#75328c"/><stop offset="1" stop-color="#e2649f"/>
        </linearGradient>
        <radialGradient id="${u}-ntmoon" cx=".38" cy=".34" r=".7">
          <stop offset="0" stop-color="#fffbe9"/><stop offset=".7" stop-color="#ffe7bd"/><stop offset="1" stop-color="#f4c38b"/>
        </radialGradient>
        <radialGradient id="${u}-ntglow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#ffd0ec" stop-opacity=".7"/><stop offset="1" stop-color="#ffd0ec" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${u}-ntfl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#251745"/><stop offset="1" stop-color="#0f0a22"/>
        </linearGradient>
      </defs>
      <rect width="640" height="880" fill="url(#${u}-ntbg)"/>
      ${stars}
      <circle cx="492" cy="142" r="128" fill="#ffe2f4" opacity=".11"/>
      <circle cx="492" cy="142" r="92" fill="#ffe2f4" opacity=".12"/>
      <circle cx="492" cy="142" r="68" fill="url(#${u}-ntmoon)"/>
      <g fill="#d39a7a" opacity=".28">
        <circle cx="470" cy="122" r="12"/><circle cx="514" cy="110" r="7"/><circle cx="508" cy="160" r="15"/><circle cx="466" cy="164" r="6"/><circle cx="538" cy="140" r="5"/>
      </g>
      <g fill="#2a1858" opacity=".55">
        <path d="M394 160c14-20 44-20 60-4 16-14 42-10 52 6 22-6 46 4 52 22-32 8-72 8-104 2-22 8-52 4-70-6 6-8 8-14 10-20z"/>
        <path d="M440 112c10-10 28-10 38 0 10-8 26-6 34 4-24 6-52 4-76 2z" opacity=".7"/>
      </g>
      ${bat(164, 132, 0.95, "#120b29", 0.9, -10)}
      ${bat(226, 92, 0.6, "#120b29", 0.85, 8)}
      ${bat(356, 178, 0.5, "#140c2c", 0.8, -14)}
      ${bat(566, 86, 0.7, "#120b29", 0.85, 12)}
      <circle cx="320" cy="390" r="250" fill="url(#${u}-ntglow)"/>
      <g opacity=".5" stroke="#ffcf6e" stroke-width="2" fill="none">
        <path d="M36 472 Q120 500 204 472"/><path d="M436 472 Q520 500 604 472"/>
      </g>
      ${tower(-18, false)}
      <g transform="translate(658 0) scale(-1 1)">${tower(0, false)}</g>
      <path d="M168 800 V560 Q168 500 248 486 L392 486 Q472 500 472 560 V800Z" fill="#1c113e" stroke="#0f0924" stroke-width="5"/>
      <path d="M248 486 L320 440 L392 486Z" fill="#140c30"/>
      <g fill="#ffcf6e" opacity=".8">
        <path d="M194 560 q13 -26 26 0 v40 q-13 20 -26 0z"/><path d="M226 560 q13 -26 26 0 v40 q-13 20 -26 0z"/>
        <path d="M388 560 q13 -26 26 0 v40 q-13 20 -26 0z"/><path d="M420 560 q13 -26 26 0 v40 q-13 20 -26 0z"/>
      </g>
      <g opacity=".7">${arch(28, 688, 70)}${arch(108, 688, 70)}${arch(462, 688, 70)}${arch(542, 688, 70)}</g>
      <path d="M0 760 H640 V880 H0Z" fill="url(#${u}-ntfl)"/>
      <g stroke="#3b2a67" stroke-width="3" opacity=".8">
        <path d="M0 742 H640"/><path d="M0 772 H640"/>
        <path d="M40 736 V776M120 736 V776M200 736 V776M280 736 V776M360 736 V776M440 736 V776M520 736 V776M600 736 V776"/>
      </g>
      <ellipse cx="320" cy="824" rx="204" ry="36" fill="#3a2166" opacity=".9"/>
      <ellipse cx="320" cy="824" rx="170" ry="27" fill="none" stroke="#ff6fb5" stroke-width="3" opacity=".6" stroke-dasharray="2 10" stroke-linecap="round"/>
      ${sparkle(110, 590, 0.9, "#ffe9a8", 0.8, 12)}
      ${sparkle(548, 620, 0.8, "#ff9fd0", 0.8, -10)}
      ${sparkle(82, 330, 0.9, "#fff", 0.75, 0)}
      ${sparkle(586, 330, 0.7, "#c8ff4d", 0.75, 15)}`;
  }

  /* ---------- 3. Болотная лагуна ---------- */
  function sceneLagoon(u) {
    const bubbles = [
      [88, 300, 16], [126, 238, 8], [64, 430, 10], [150, 360, 5], [566, 280, 14], [598, 350, 7],
      [530, 214, 9], [552, 448, 6], [104, 520, 7], [594, 540, 11], [42, 190, 6], [496, 300, 4]
    ].map((b) => `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="${b[0] - b[2] * 0.35}" cy="${b[1] - b[2] * 0.35}" r="${Math.max(1.2, b[2] * 0.18)}" fill="#fff" opacity=".7"/>`).join("");
    const leaf = (x, y, rot, s, fill) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0 C46 -36 120 -42 178 -8 C122 6 58 22 0 0Z" fill="${fill}"/><path d="M4 -1 C56 -8 112 -12 166 -9" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="3"/></g>`;
    const wave = (y, amp, op, color) => {
      let d = `M -20 ${y}`;
      for (let x = -20; x <= 660; x += 60) d += ` q 30 ${-amp} 60 0 t 60 0`;
      return `<path d="${d}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" opacity="${op}"/>`;
    };
    return `
      <defs>
        <linearGradient id="${u}-lgbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#062a45"/><stop offset=".32" stop-color="#0e6682"/><stop offset=".68" stop-color="#28a9a8"/><stop offset="1" stop-color="#9eead0"/>
        </linearGradient>
        <radialGradient id="${u}-lgsun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fff2b0" stop-opacity=".8"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${u}-lgdk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5a3a3f"/><stop offset="1" stop-color="#2c1a27"/>
        </linearGradient>
      </defs>
      <rect width="640" height="880" fill="url(#${u}-lgbg)"/>
      <g opacity=".2" fill="#b6fff0">
        <path d="M212 0 L268 0 L110 760 L60 760Z"/><path d="M316 0 L350 0 L322 760 L290 760Z"/><path d="M404 0 L450 0 L590 760 L540 760Z"/>
      </g>
      <circle cx="470" cy="160" r="170" fill="url(#${u}-lgsun)"/>
      <circle cx="470" cy="160" r="68" fill="#fff0a8" opacity=".32"/>
      ${bubbles}
      <g opacity=".5" fill="#0a3f58">
        <path d="M0 612 C60 560 128 570 176 600 C222 562 286 574 318 612 Z"/>
        <path d="M392 610 C432 570 502 560 560 596 C588 578 616 580 640 596 V650 H392Z"/>
      </g>
      <g opacity=".45">${wave(650, 12, 0.9, "#d6fff3")}${wave(684, 10, 0.6, "#d6fff3")}</g>
      <g opacity=".85">${leaf(-18, 108, 20, 1.05, "#0d5c54")}${leaf(660, 96, 160, 1.05, "#0d5c54")}${leaf(-40, 30, 46, 0.9, "#137a68")}${leaf(682, 24, 136, 0.9, "#137a68")}</g>
      <g>
        <path d="M70 800 C66 744 58 706 40 660 M60 728 C82 704 96 690 112 664 M54 700 C34 682 26 664 22 640 M66 756 C88 738 108 726 128 718" fill="none" stroke="#ff7fa8" stroke-width="17" stroke-linecap="round"/>
        <path d="M70 800 C66 744 58 706 40 660 M60 728 C82 704 96 690 112 664 M54 700 C34 682 26 664 22 640" fill="none" stroke="#ffb1c9" stroke-width="6" stroke-linecap="round" opacity=".75"/>
        <g transform="translate(640 0) scale(-1 1)">
          <path d="M70 800 C66 744 58 706 40 660 M60 728 C82 704 96 690 112 664 M54 700 C34 682 26 664 22 640 M66 756 C88 738 108 726 128 718" fill="none" stroke="#ffb347" stroke-width="17" stroke-linecap="round"/>
          <path d="M70 800 C66 744 58 706 40 660 M60 728 C82 704 96 690 112 664 M54 700 C34 682 26 664 22 640" fill="none" stroke="#ffe09a" stroke-width="6" stroke-linecap="round" opacity=".8"/>
        </g>
      </g>
      <g>
        <rect x="46" y="628" width="26" height="160" rx="10" fill="#3a222c"/>
        <rect x="568" y="628" width="26" height="160" rx="10" fill="#3a222c"/>
        <path d="M72 660 Q320 742 568 660" fill="none" stroke="#f3d9b0" stroke-width="7" stroke-linecap="round" opacity=".85"/>
        <path d="M72 686 Q320 768 568 686" fill="none" stroke="#e3c48f" stroke-width="5" stroke-linecap="round" opacity=".6" stroke-dasharray="2 14"/>
      </g>
      <path d="M0 772 H640 V880 H0Z" fill="url(#${u}-lgdk)"/>
      <g stroke="#7c5555" stroke-width="3" opacity=".55">
        <path d="M0 792 H640M0 816 H640M0 844 H640M0 870 H640"/>
        <path d="M96 772 V880M236 772 V880M404 772 V880M544 772 V880"/>
      </g>
      <ellipse cx="320" cy="826" rx="198" ry="34" fill="#1f7480" opacity=".8"/>
      <ellipse cx="320" cy="826" rx="164" ry="26" fill="none" stroke="#9fe6d6" stroke-width="3" opacity=".7" stroke-dasharray="4 10" stroke-linecap="round"/>
      <g transform="translate(98 840) rotate(-12)"><path d="M0 -16 L5 -5 L16 -5 L7 2 L10 14 L0 7 L-10 14 L-7 2 L-16 -5 L-5 -5Z" fill="#ff8eae" stroke="#c95076" stroke-width="2"/></g>
      <g transform="translate(548 836) rotate(18) scale(.8)"><path d="M0 -16 L5 -5 L16 -5 L7 2 L10 14 L0 7 L-10 14 L-7 2 L-16 -5 L-5 -5Z" fill="#ffd166" stroke="#c2882b" stroke-width="2"/></g>
      ${sparkle(260, 690, 0.9, "#fff", 0.75, 0)}${sparkle(424, 724, 0.7, "#d6fff3", 0.8, 15)}`;
  }

  window.MHScenes = { locker: sceneLocker, night: sceneNight, lagoon: sceneLagoon };
})();

/* ==========================================================================
   Monster High — Модный шкафчик :: локации «Золото Нила» и «Ночная сцена»
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const { sparkle, heart, rgba } = U;

  /* ---------- 4. Золото Нила ---------- */
  function sceneEgypt(u) {
    const column = `
      <rect x="14" y="214" width="78" height="564" fill="#f2c384" stroke="#a86a42" stroke-width="3.5"/>
      <rect x="22" y="238" width="8" height="520" fill="#fff" opacity=".22"/>
      <rect x="80" y="238" width="7" height="520" fill="#8f5230" opacity=".25"/>
      <rect x="8" y="196" width="90" height="26" rx="9" fill="#f8d59e" stroke="#a86a42" stroke-width="3"/>
      <path d="M4 196 Q53 164 102 196 Q53 184 4 196Z" fill="#e2a45e" stroke="#a86a42" stroke-width="3"/>
      <rect x="8" y="286" width="90" height="24" rx="4" fill="#2a8c98" stroke="#1f6f79" stroke-width="2"/>
      <rect x="8" y="470" width="90" height="22" rx="4" fill="#d54d7c" stroke="#a13760" stroke-width="2"/>
      <rect x="8" y="668" width="90" height="24" rx="4" fill="#2a8c98" stroke="#1f6f79" stroke-width="2"/>
      <g fill="none" stroke="#9a5a36" stroke-width="3" stroke-linecap="round" opacity=".8">
        <path d="M34 340 q12 -18 24 0 q-12 18 -24 0z"/><circle cx="46" cy="340" r="3.5" fill="#9a5a36"/>
        <path d="M32 400 v28 M46 392 v44 M60 400 v28 M32 414 h28"/>
        <path d="M36 520 l10 -12 l10 12 l10 -12 M32 548 h30 M47 548 v22"/>
        <path d="M34 606 q12 16 24 0 M46 592 v38"/>
        <path d="M36 716 l10 12 l10 -12 l10 12 M34 746 h26 M60 732 v26"/>
      </g>
      <rect x="8" y="762" width="96" height="26" rx="7" fill="#e7b170" stroke="#a86a42" stroke-width="3"/>`;
    let dunes = `
      <path d="M0 700 C90 640 190 660 260 706 C330 668 456 668 520 710 C566 690 610 692 640 704 V790 H0Z" fill="#ebac6e"/>
      <path d="M0 734 C120 696 220 730 330 742 C430 718 540 734 640 722 V790 H0Z" fill="#d5915f"/>
      <path d="M0 770 H640 V880 H0Z" fill="#b97450"/>`;
    const tiles = [0, 1, 2, 3].map((i) => `<path d="M${40 + i * 160} 880 L${250 + i * 60} 770" stroke="#8f5338" stroke-width="3" opacity=".35"/><path d="M${640 - i * 140} 880 L${430 - i * 70} 770" stroke="#8f5338" stroke-width="3" opacity=".25"/>`).join("");
    const palm = (flip) => `<g ${flip ? 'transform="translate(640 0) scale(-1 1)"' : ""}>
      <path d="M-10 40 C30 90 70 120 126 112 C82 98 48 68 30 20Z" fill="#2f6f58"/>
      <path d="M-10 66 C28 118 52 170 48 226 C44 164 22 118 -10 92Z" fill="#28604c"/>
      <path d="M-6 20 C40 32 86 34 132 10 C88 50 38 58 -6 46Z" fill="#3b8065"/>
    </g>`;
    return `
      <defs>
        <linearGradient id="${u}-egbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe7bd"/><stop offset=".38" stop-color="#ffc489"/><stop offset=".72" stop-color="#e48788"/><stop offset="1" stop-color="#6f3a70"/>
        </linearGradient>
        <radialGradient id="${u}-egsun" cx=".5" cy=".45" r=".55">
          <stop offset="0" stop-color="#fff5c2"/><stop offset=".55" stop-color="#ffd56b"/><stop offset="1" stop-color="#ffb35c"/>
        </radialGradient>
        <radialGradient id="${u}-egglow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#ffd56b" stop-opacity=".65"/><stop offset="1" stop-color="#ffd56b" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="880" fill="url(#${u}-egbg)"/>
      <circle cx="320" cy="208" r="205" fill="url(#${u}-egglow)"/>
      <circle cx="320" cy="208" r="122" fill="none" stroke="#fff1c4" stroke-width="6" opacity=".55"/>
      <circle cx="320" cy="208" r="108" fill="url(#${u}-egsun)"/>
      <g opacity=".85">
        <path d="M-20 660 L126 396 L272 660Z" fill="#cc865f"/>
        <path d="M126 396 L272 660 L134 660Z" fill="#b26d52"/>
        <path d="M394 660 L504 462 L626 660Z" fill="#d18e65"/>
        <path d="M504 462 L626 660 L508 660Z" fill="#b67155"/>
      </g>
      ${dunes}
      <g opacity=".9">${palm(false)}${palm(true)}</g>
      <g>${column}</g>
      <g transform="translate(640 0) scale(-1 1)">${column}</g>
      ${tiles}
      <ellipse cx="320" cy="826" rx="206" ry="38" fill="#1d7581" opacity=".92"/>
      <ellipse cx="320" cy="826" rx="174" ry="29" fill="none" stroke="#f6d074" stroke-width="5" opacity=".95"/>
      <ellipse cx="320" cy="826" rx="128" ry="19" fill="none" stroke="#9fe6d6" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round" opacity=".9"/>
      <g>
        ${sparkle(140, 150, 1.1, "#fff7d6", 0.9, 12)}
        ${sparkle(512, 110, 0.9, "#fff7d6", 0.9, -14)}
        ${sparkle(98, 360, 0.8, "#ffe08a", 0.85, 0)}
        ${sparkle(556, 388, 1.0, "#ffe08a", 0.8, 18)}
        ${heart(566, 500, 0.9, "#d54d7c", 'opacity=".7"')}
      </g>`;
  }

  /* ---------- 5. Ночная сцена ---------- */
  function sceneStage(u) {
    const curtain = `
      <path d="M0 0 H132 C122 150 94 240 76 340 C62 440 84 560 60 704 C44 690 22 692 0 704Z" fill="#5a1a58"/>
      <path d="M0 0 H96 C88 150 66 262 48 360 C34 460 54 566 34 690 C22 686 10 690 0 696Z" fill="#7c2675" opacity=".85"/>
      <g fill="none" stroke="#2c0e36" stroke-width="4" opacity=".55">
        <path d="M26 0 C20 160 8 280 6 380 C6 480 20 580 10 692"/>
        <path d="M58 0 C52 150 30 260 22 360 C14 460 30 570 18 688"/>
        <path d="M92 0 C86 140 58 250 44 350 C32 450 48 560 36 676"/>
      </g>
      <path d="M132 0 C122 100 104 190 92 270 C110 200 130 100 144 0Z" fill="#b14a9a" opacity=".55"/>`;
    const speaker = `
      <rect x="8" y="560" width="92" height="240" rx="16" fill="#1a102c" stroke="#3d2a5e" stroke-width="3"/>
      <circle cx="54" cy="634" r="30" fill="#25173c" stroke="#4b3570" stroke-width="4"/>
      <circle cx="54" cy="634" r="13" fill="#3d2862"/>
      <circle cx="54" cy="718" r="22" fill="#25173c" stroke="#4b3570" stroke-width="3"/>
      <circle cx="54" cy="718" r="8" fill="#3d2862"/>
      <circle cx="82" cy="586" r="4" fill="#c8ff4d"/>`;
    const floorTiles = [1, 3, 5].map((i) => `<path d="M${-60 + i * 120} 880 L${150 + i * 62} 760" stroke="#4a2c78" stroke-width="3" opacity=".55"/><path d="M${700 - i * 120} 880 L${490 - i * 62} 760" stroke="#4a2c78" stroke-width="3" opacity=".55"/>`).join("");
    const bulbs = [52, 136, 224, 320, 416, 504, 588].map((x, i) => {
      const col = ["#ff4fa3", "#4ae1f2", "#c8ff4d"][i % 3];
      return `<circle cx="${x}" cy="760" r="19" fill="${col}" opacity=".16"/><circle cx="${x}" cy="760" r="8" fill="${col}"/><ellipse cx="${x}" cy="778" rx="22" ry="5" fill="${col}" opacity=".22"/>`;
    }).join("");
    return `
      <defs>
        <linearGradient id="${u}-stbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0d0822"/><stop offset=".5" stop-color="#24104a"/><stop offset="1" stop-color="#3a1a5e"/>
        </linearGradient>
        <radialGradient id="${u}-stglow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#ff7cc4" stop-opacity=".55"/><stop offset=".55" stop-color="#8d5bff" stop-opacity=".22"/><stop offset="1" stop-color="#8d5bff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${u}-stfl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a1548"/><stop offset="1" stop-color="#110921"/>
        </linearGradient>
        <linearGradient id="${u}-stneon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#ff4fa3"/><stop offset=".5" stop-color="#c8ff4d"/><stop offset="1" stop-color="#4ae1f2"/>
        </linearGradient>
      </defs>
      <rect width="640" height="880" fill="url(#${u}-stbg)"/>
      <g opacity=".22">
        <path d="M96 0 H176 L392 760 H232Z" fill="#ff4fa3"/>
        <path d="M544 0 H464 L248 760 H408Z" fill="#4ae1f2"/>
        <path d="M288 0 H352 L360 760 H280Z" fill="#c8ff4d"/>
      </g>
      <circle cx="320" cy="390" r="262" fill="url(#${u}-stglow)"/>
      <g fill="none" stroke="#ff7cc4" stroke-width="5" opacity=".28">
        <path d="M196 520 V330 Q196 250 276 250 H364 Q444 250 444 330 V520"/>
      </g>
      <g opacity=".38" fill="#ff7cc4">
        <rect x="250" y="418" width="10" height="76" rx="5"/><rect x="270" y="386" width="10" height="108" rx="5"/>
        <rect x="290" y="350" width="10" height="144" rx="5"/><rect x="310" y="396" width="10" height="98" rx="5"/>
        <rect x="330" y="330" width="10" height="164" rx="5"/><rect x="350" y="380" width="10" height="114" rx="5"/>
        <rect x="370" y="410" width="10" height="84" rx="5"/>
      </g>
      <g fill="#fff" opacity=".8">
        ${sparkle(118, 124, 0.9, "#fff", 0.8, 10)}
        ${sparkle(536, 180, 1.0, "#ffe27a", 0.85, -10)}
        ${sparkle(220, 196, 0.7, "#4ae1f2", 0.8, 15)}
        ${sparkle(454, 96, 0.6, "#ff8ec8", 0.85, 0)}
        ${sparkle(590, 330, 0.7, "#c8ff4d", 0.7, 20)}
        ${sparkle(48, 310, 0.6, "#ff8ec8", 0.75, 0)}
      </g>
      <g>
        <rect x="150" y="248" width="7" height="7" rx="1.5" fill="#ff4fa3" transform="rotate(24 153 251)"/>
        <rect x="470" y="236" width="7" height="7" rx="1.5" fill="#c8ff4d" transform="rotate(-18 473 239)"/>
        <rect x="206" y="140" width="6" height="6" rx="1.5" fill="#4ae1f2" transform="rotate(40 209 143)"/>
        <rect x="420" y="160" width="6" height="6" rx="1.5" fill="#ffb35c" transform="rotate(12 423 163)"/>
        <rect x="566" y="250" width="7" height="7" rx="1.5" fill="#ff8ec8" transform="rotate(30 569 253)"/>
        <rect x="86" y="228" width="6" height="6" rx="1.5" fill="#c8ff4d" transform="rotate(-30 89 231)"/>
      </g>
      <g>${curtain}</g>
      <g transform="translate(640 0) scale(-1 1)">${curtain}</g>
      <path d="M0 0 H640 V54 C560 84 500 66 440 40 C380 14 320 86 260 54 C200 24 140 78 80 50 C50 36 24 38 0 56Z" fill="#43114b"/>
      <path d="M0 40 C50 74 110 60 150 34 M640 40 C590 74 530 60 490 34" fill="none" stroke="#ff6fb5" stroke-width="4" opacity=".35"/>
      <g>${speaker}</g>
      <g transform="translate(640 0) scale(-1 1)">${speaker}</g>
      <path d="M0 760 H640 V880 H0Z" fill="url(#${u}-stfl)"/>
      ${floorTiles}
      <path d="M0 760 H640" stroke="url(#${u}-stneon)" stroke-width="5"/>
      <rect x="0" y="760" width="640" height="34" fill="#0e0820" opacity=".35"/>
      ${bulbs}
      <ellipse cx="320" cy="826" rx="196" ry="34" fill="#ff4fa3" opacity=".14"/>
      <ellipse cx="320" cy="826" rx="168" ry="26" fill="none" stroke="#ff8ec8" stroke-width="3" opacity=".6" stroke-dasharray="3 11" stroke-linecap="round"/>`;
  }

  if (!window.MHScenes) window.MHScenes = {};
  window.MHScenes.egypt = sceneEgypt;
  window.MHScenes.stage = sceneStage;
})();

/* ==========================================================================
   Monster High — Модный шкафчик :: питомцы героинь (оригинальные SVG-арты)
   Локальные координаты: (0, 0) — точка на полу под питомцем, y растёт вниз.
   В сцене слой ставится в (140, 834); viewBox для миниатюр — "28 648 214 202".
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const LINE = "#2a173a";
  const sp = U.sparkle;
  const heart = U.heart;

  /* ---------- 1. Графиня · летучая мышь Дракулауры ---------- */
  function bat() {
    const wing = `
      <path d="M -14 -92 C -34 -118 -62 -128 -90 -118 C -82 -108 -82 -98 -86 -88 C -72 -94 -64 -90 -58 -78 C -50 -86 -42 -82 -36 -72 C -30 -80 -22 -78 -14 -70 Z" fill="#6b46c4" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M -16 -90 C -36 -104 -58 -110 -82 -114 M -18 -84 C -36 -88 -50 -92 -66 -84 M -21 -78 C -31 -80 -39 -80 -49 -80" fill="none" stroke="#ab8ff7" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
      <circle cx="-90" cy="-118" r="3.2" fill="${LINE}"/>`;
    const ear = `
      <path d="M -24 -108 C -30 -126 -34 -140 -36 -150 C -24 -146 -12 -134 -6 -120 Z" fill="#8a63dd" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M -24 -114 C -28 -126 -30 -134 -31 -139 C -24 -136 -18 -128 -14 -120 Z" fill="#ff8ec8" opacity=".92"/>`;
    return `
      <g transform="translate(140 834)">
        <ellipse cx="0" cy="6" rx="42" ry="8" fill="#140a24" opacity=".22"/>
        ${sp(-70, -144, 0.85, "#ffe45e", 0.95, 8)}${sp(74, -128, 0.65, "#ffffff", 0.85, -10)}${sp(64, -60, 0.45, "#ffd6ea", 0.8)}
        ${heart(72, -94, 0.72, "#ff8ec8", 'opacity=".85"')}
        <g transform="scale(-1 1)">${wing}</g>
        ${wing}
        <!-- ушки -->
        ${ear}
        <g transform="scale(-1 1)">${ear}</g>
        <!-- бантик -->
        <g transform="translate(21 -129) rotate(16)">
          <path d="M0 0 C-9 -11 -24 -10 -23 2 C-22 12 -8 10 0 3 Z" fill="#ff5fa8" stroke="${LINE}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M0 0 C9 -11 24 -10 23 2 C22 12 8 10 0 3 Z" fill="#ff5fa8" stroke="${LINE}" stroke-width="2.6" stroke-linejoin="round"/>
          <circle r="5" fill="#ffd6ea" stroke="${LINE}" stroke-width="2.4"/>
        </g>
        <!-- тельце -->
        <ellipse cx="0" cy="-70" rx="21" ry="26" fill="#7a55cf" stroke="${LINE}" stroke-width="3.2"/>
        <ellipse cx="0" cy="-67" rx="12" ry="17" fill="#b79cff" opacity=".85"/>
        <path d="M -9 -47 L -12 -40 L -5 -44 Z M 9 -47 L 12 -40 L 5 -44 Z" fill="#ffd257" stroke="${LINE}" stroke-width="2" stroke-linejoin="round"/>
        ${heart(0, -62, 0.62, "#ff5fa8", `stroke="${LINE}" stroke-width="2.4"`)}
        <!-- голова -->
        <circle cx="0" cy="-100" r="27" fill="#8a63dd" stroke="${LINE}" stroke-width="3.2"/>
        <ellipse cx="-9" cy="-114" rx="8" ry="4.5" fill="#ffffff" opacity=".2" transform="rotate(-22 -9 -114)"/>
        <!-- глаза -->
        <g>
          <ellipse cx="-10.5" cy="-101" rx="7.6" ry="9.6" fill="#fffafc" stroke="${LINE}" stroke-width="2.3"/>
          <circle cx="-10" cy="-100" r="5.1" fill="#ff6fb5"/>
          <circle cx="-10" cy="-100" r="2.7" fill="#241229"/>
          <circle cx="-8.4" cy="-102.6" r="1.9" fill="#ffffff"/>
          <ellipse cx="10.5" cy="-101" rx="7.6" ry="9.6" fill="#fffafc" stroke="${LINE}" stroke-width="2.3"/>
          <circle cx="10" cy="-100" r="5.1" fill="#ff6fb5"/>
          <circle cx="10" cy="-100" r="2.7" fill="#241229"/>
          <circle cx="11.6" cy="-102.6" r="1.9" fill="#ffffff"/>
        </g>
        <!-- носик, улыбка и клычки -->
        <ellipse cx="0" cy="-91" rx="2.4" ry="1.7" fill="${LINE}"/>
        <path d="M -6.5 -86 Q 0 -81.5 6.5 -86" fill="none" stroke="${LINE}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M -4.4 -85.2 L -4.4 -80.4 L -1.8 -84.4 Z M 4.4 -85.2 L 4.4 -80.4 L 1.8 -84.4 Z" fill="#ffffff" stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="-19" cy="-91" r="4.2" fill="#ff8ec8" opacity=".55"/>
        <circle cx="19" cy="-91" r="4.2" fill="#ff8ec8" opacity=".55"/>
      </g>`;
  }

  /* ---------- 2. Полумесяц · волчонок Клодин ---------- */
  function wolfPup() {
    return `
      <g transform="translate(140 834)">
        <ellipse cx="0" cy="7" rx="66" ry="11" fill="#140a24" opacity=".28"/>
        ${sp(-64, -138, 0.7, "#ffe45e", 0.9, 10)}${sp(60, -118, 0.55, "#ffffff", 0.8)}
        <!-- хвост -->
        <path d="M 34 -26 C 66 -18 92 -42 86 -74 C 83 -92 64 -98 54 -84 C 47 -75 52 -61 64 -61 C 70 -61 74 -67 72 -73 C 80 -58 68 -44 52 -45 C 44 -45 38 -47 32 -52 Z" fill="#7d4a2e" stroke="${LINE}" stroke-width="3.3" stroke-linejoin="round"/>
        <path d="M 56 -38 C 72 -42 82 -56 81 -70" fill="none" stroke="#d9a679" stroke-width="3" stroke-linecap="round" opacity=".55"/>
        <path d="M 55 -83 C 64 -96 83 -91 86 -74 C 80 -80 70 -83 61 -77 Z" fill="#3a2439"/>
        <!-- туловище -->
        <ellipse cx="10" cy="-34" rx="42" ry="38" fill="#8a5636" stroke="${LINE}" stroke-width="3.4"/>
        <ellipse cx="-13" cy="-34" rx="23" ry="30" fill="#e6b88a"/>
        <path d="M 26 -50 C 42 -42 46 -24 34 -12" fill="none" stroke="${LINE}" stroke-width="2.6" stroke-linecap="round" opacity=".35"/>
        <!-- задняя лапа -->
        <ellipse cx="30" cy="0" rx="21" ry="9" fill="#f0cfa8" stroke="${LINE}" stroke-width="3.2"/>
        <path d="M 32 -2 V 4 M 40 -2 V 4" stroke="${LINE}" stroke-width="2" stroke-linecap="round" opacity=".5"/>
        <!-- передние лапы -->
        <rect x="-30" y="-30" width="19" height="36" rx="9.5" fill="#a56a42" stroke="${LINE}" stroke-width="3.2"/>
        <rect x="2" y="-28" width="19" height="34" rx="9.5" fill="#9a6038" stroke="${LINE}" stroke-width="3.2"/>
        <ellipse cx="-20.5" cy="2" rx="12.5" ry="6.5" fill="#f0cfa8" stroke="${LINE}" stroke-width="2.8"/>
        <ellipse cx="11.5" cy="2" rx="12.5" ry="6.5" fill="#f0cfa8" stroke="${LINE}" stroke-width="2.8"/>
        <path d="M -25 2 V 5 M -19 2 V 6 M 8 2 V 5 M 14 2 V 6" stroke="${LINE}" stroke-width="2" stroke-linecap="round" opacity=".55"/>
        <!-- ушки -->
        <path d="M -36 -102 C -42 -122 -46 -134 -46 -146 C -30 -140 -14 -124 -6 -106 Z" fill="#8a5636" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M -35 -108 C -38 -122 -40 -130 -41 -136 C -32 -132 -24 -122 -18 -110 Z" fill="#ff9fbd"/>
        <path d="M 2 -110 C 10 -126 22 -136 32 -140 C 32 -126 30 -112 24 -98 Z" fill="#8a5636" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M 7 -112 C 13 -122 20 -128 26 -132 C 26 -122 24 -112 20 -105 Z" fill="#ff9fbd"/>
        <circle cx="3" cy="-116" r="4" fill="none" stroke="#ffd257" stroke-width="2.4"/>
        <!-- голова -->
        <circle cx="-10" cy="-82" r="35" fill="#9a6038" stroke="${LINE}" stroke-width="3.4"/>
        <!-- чёлка-прядь -->
        <path d="M -28 -108 C -22 -122 -8 -124 2 -114 C -6 -118 -13 -118 -17 -112 C -12 -106 -9 -100 -11 -94 Z" fill="#3a2439"/>
        <!-- мордочка -->
        <ellipse cx="-33" cy="-68" rx="21" ry="15.5" fill="#f0cfa8" stroke="${LINE}" stroke-width="2.8"/>
        <ellipse cx="-19" cy="-60" rx="9" ry="7" fill="#fbe3c6" opacity=".8"/>
        <!-- глаза -->
        <ellipse cx="-31" cy="-88" rx="8.2" ry="10.2" fill="#fffaf5" stroke="${LINE}" stroke-width="2.4"/>
        <circle cx="-32.5" cy="-87" r="5.4" fill="#ffc93d"/>
        <circle cx="-32.5" cy="-87" r="2.8" fill="#241229"/>
        <circle cx="-34.4" cy="-89.8" r="1.9" fill="#ffffff"/>
        <ellipse cx="-3" cy="-88" rx="7.6" ry="9.8" fill="#fffaf5" stroke="${LINE}" stroke-width="2.4"/>
        <circle cx="-4.5" cy="-87" r="5.1" fill="#ffc93d"/>
        <circle cx="-4.5" cy="-87" r="2.6" fill="#241229"/>
        <circle cx="-6.2" cy="-89.6" r="1.8" fill="#ffffff"/>
        <path d="M -40 -100 Q -32 -104 -24 -99 M -11 -99 Q -3 -104 5 -100" fill="none" stroke="${LINE}" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>
        <!-- нос и улыбка -->
        <ellipse cx="-48" cy="-74" rx="8.2" ry="6.2" fill="${LINE}"/>
        <ellipse cx="-50.5" cy="-76.2" rx="2.6" ry="1.5" fill="#ffffff" opacity=".4"/>
        <path d="M -48 -68 Q -43 -61 -35 -63 M -48 -68 Q -53 -60 -59 -64" fill="none" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M -57 -62 C -61 -55 -55 -51 -50 -55 C -46 -58 -49 -63 -53 -63 Z" fill="#ff7fae" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- ошейник с полумесяцем -->
        <path d="M -37 -55 Q -12 -43 17 -56" fill="none" stroke="${LINE}" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M -37 -55 Q -12 -43 17 -56" fill="none" stroke="#ffd257" stroke-width="5.2" stroke-linecap="round"/>
        <circle cx="-9" cy="-45" r="9.5" fill="#ffd257" stroke="${LINE}" stroke-width="2.8"/>
        <path d="M -6 -52 A 7 7 0 1 0 -6 -38 A 5.4 5.4 0 1 1 -6 -52 Z" fill="#fff7d6" stroke="${LINE}" stroke-width="1.6" stroke-linejoin="round" transform="translate(-2 0)"/>
      </g>`;
  }

  /* ---------- 3. Ватци · кот-франкенштейн Фрэнки ---------- */
  function kitten() {
    const tail = "M 34 -20 C 68 -16 86 -44 74 -74 C 68 -90 50 -94 42 -82 C 36 -72 44 -60 54 -64";
    return `
      <g transform="translate(140 834)">
        <ellipse cx="0" cy="7" rx="58" ry="10" fill="#140a24" opacity=".26"/>
        ${sp(-64, -132, 0.7, "#c8ff4d", 0.9, 10)}${sp(70, -112, 0.55, "#ffffff", 0.8, -8)}
        <!-- хвост -->
        <path d="${tail}" fill="none" stroke="${LINE}" stroke-width="19" stroke-linecap="round"/>
        <path d="${tail}" fill="none" stroke="#9be3cf" stroke-width="12.5" stroke-linecap="round"/>
        <path d="M 58 -86 C 62 -88 66 -86 68 -82" fill="none" stroke="#6fcfb8" stroke-width="5" stroke-linecap="round"/>
        <!-- туловище -->
        <ellipse cx="8" cy="-34" rx="33" ry="36" fill="#9be3cf" stroke="${LINE}" stroke-width="3.4"/>
        <ellipse cx="-2" cy="-30" rx="17" ry="24" fill="#def9f0" opacity=".92"/>
        <!-- заплатка -->
        <g transform="translate(22 -38) rotate(8)">
          <rect x="-10" y="-10" width="20" height="20" rx="3.5" fill="#8d5bff" stroke="${LINE}" stroke-width="2.4"/>
          <path d="M -10 -4 H -5 M -10 3 H -5 M 5 -4 H 10 M 5 3 H 10 M -3 -10 V -5 M 3 -10 V -5 M -3 5 V 10 M 3 5 V 10" stroke="#c8ff4d" stroke-width="2" stroke-linecap="round"/>
        </g>
        <!-- лапки -->
        <ellipse cx="-15" cy="3" rx="13" ry="7.5" fill="#c9f4e7" stroke="${LINE}" stroke-width="3.2"/>
        <ellipse cx="9" cy="3" rx="13" ry="7.5" fill="#c9f4e7" stroke="${LINE}" stroke-width="3.2"/>
        <path d="M -19 2 V 6 M -13 2 V 7 M 5 2 V 6 M 11 2 V 7" stroke="${LINE}" stroke-width="2" stroke-linecap="round" opacity=".55"/>
        <!-- ушки -->
        <path d="M -35 -102 L -41 -136 L -16 -116 Z" fill="#9be3cf" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M -33.5 -108 L -37 -127 L -23 -116 Z" fill="#ff9fbd"/>
        <path d="M 2 -116 L 16 -138 L 22 -100 Z" fill="#9be3cf" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M 7 -115 L 15 -128 L 18.5 -108 Z" fill="#ff9fbd"/>
        <path d="M 9 -117 L 19 -108 M 17 -114 L 11 -108" stroke="${LINE}" stroke-width="2.2" stroke-linecap="round"/>
        <!-- голова -->
        <circle cx="-8" cy="-84" r="32" fill="#a9ebd9" stroke="${LINE}" stroke-width="3.4"/>
        <path d="M -18 -110 C -12 -116 -4 -117 2 -114" fill="none" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>
        <!-- глаза разного цвета -->
        <circle cx="-23" cy="-88" r="10.2" fill="#fffafc" stroke="${LINE}" stroke-width="2.5"/>
        <circle cx="-23" cy="-88" r="6.6" fill="#ffc93d"/>
        <circle cx="-23" cy="-88" r="3.3" fill="#241229"/>
        <circle cx="-25.2" cy="-91" r="2.2" fill="#ffffff"/>
        <circle cx="7" cy="-88" r="10.2" fill="#fffafc" stroke="${LINE}" stroke-width="2.5"/>
        <circle cx="7" cy="-88" r="6.6" fill="#ff6fb5"/>
        <circle cx="7" cy="-88" r="3.3" fill="#241229"/>
        <circle cx="4.8" cy="-91" r="2.2" fill="#ffffff"/>
        <!-- носик и рот -->
        <path d="M -11 -78 H -5 L -8 -74 Z" fill="#ff7fae" stroke="${LINE}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M -8 -73.5 Q -13 -68 -18 -72 M -8 -73.5 Q -3 -68 2 -72" fill="none" stroke="${LINE}" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M -2.6 -71.4 L -2.6 -66 L -0.4 -70.4 Z" fill="#ffffff" stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round"/>
        <!-- усы -->
        <path d="M -28 -75 L -45 -80 M -28 -71 L -44 -66 M 12 -75 L 29 -80 M 12 -71 L 28 -66" fill="none" stroke="${LINE}" stroke-width="1.9" stroke-linecap="round" opacity=".55"/>
        <circle cx="-34" cy="-83" r="4" fill="#ff8ec8" opacity=".5"/>
        <circle cx="20" cy="-83" r="4" fill="#ff8ec8" opacity=".5"/>
        <!-- болтики на шее -->
        <circle cx="-29" cy="-56" r="5" fill="#d9e0ea" stroke="#778294" stroke-width="2.2"/>
        <path d="M -29 -59 V -53" stroke="#778294" stroke-width="2" stroke-linecap="round"/>
        <circle cx="15" cy="-55" r="5" fill="#d9e0ea" stroke="#778294" stroke-width="2.2"/>
        <path d="M 15 -58 V -52" stroke="#778294" stroke-width="2" stroke-linecap="round"/>
        <!-- ошейник с молнией -->
        <path d="M -37 -57 Q -9 -45 22 -56" fill="none" stroke="${LINE}" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M -37 -57 Q -9 -45 22 -56" fill="none" stroke="#ff5fa8" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M -5 -56 L -14 -42 L -7 -42 L -11 -29 L 3 -46 L -4 -46 L 1 -56 Z" fill="#c8ff4d" stroke="${LINE}" stroke-width="2.4" stroke-linejoin="round"/>
      </g>`;
  }

  /* ---------- 4. Гиссетта · кобра Клео ---------- */
  function cobra() {
    return `
      <g transform="translate(140 834)">
        <ellipse cx="0" cy="7" rx="64" ry="11" fill="#140a24" opacity=".28"/>
        ${sp(-68, -130, 0.8, "#ffe45e", 0.95, 10)}${sp(66, -104, 0.6, "#35e6d0", 0.9, -10)}${sp(56, -140, 0.45, "#fff", 0.8)}
        <!-- погремушка -->
        <path d="M 46 -18 C 66 -18 78 -28 86 -32" fill="none" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/>
        <path d="M 46 -18 C 66 -18 78 -28 86 -32" fill="none" stroke="#e2ae45" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="82" cy="-33" rx="8" ry="6" fill="#ffd257" stroke="${LINE}" stroke-width="2.6" transform="rotate(-26 82 -33)"/>
        <ellipse cx="91" cy="-39" rx="6" ry="4.6" fill="#ffe99a" stroke="${LINE}" stroke-width="2.4" transform="rotate(-26 91 -39)"/>
        <!-- нижний виток -->
        <ellipse cx="0" cy="-15" rx="56" ry="21" fill="#e2ae45" stroke="${LINE}" stroke-width="3.4"/>
        <path d="M -42 -20 Q 0 -2 42 -20" fill="none" stroke="#b9822c" stroke-width="3" stroke-linecap="round" opacity=".8"/>
        <path d="M -30 -12 l 5 -5 l 5 5 l -5 5 Z M -2 -8 l 5 -5 l 5 5 l -5 5 Z M 26 -12 l 5 -5 l 5 5 l -5 5 Z" fill="#2bb7b0" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- верхний виток -->
        <ellipse cx="6" cy="-33" rx="40" ry="17" fill="#f3c551" stroke="${LINE}" stroke-width="3.2"/>
        <path d="M -22 -36 Q 6 -22 34 -36" fill="none" stroke="#fff0b0" stroke-width="3" stroke-linecap="round" opacity=".7"/>
        <!-- капюшон -->
        <path d="M -16 -134 C -48 -131 -70 -104 -65 -70 C -51 -79 -39 -75 -29 -62 L 21 -62 C 31 -75 43 -79 53 -72 C 55 -104 35 -131 2 -134 Z" fill="#f3c551" stroke="${LINE}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M -48 -104 C -56 -92 -56 -82 -51 -75 M 34 -104 C 42 -92 42 -82 37 -75" fill="none" stroke="#2bb7b0" stroke-width="7" stroke-linecap="round"/>
        <path d="M -40 -116 C -48 -108 -52 -98 -53 -88 M 27 -116 C 36 -108 40 -98 40 -88" fill="none" stroke="#2bb7b0" stroke-width="4" stroke-linecap="round" opacity=".85"/>
        <circle cx="-46" cy="-86" r="4" fill="#fff0b0" opacity=".8"/>
        <circle cx="32" cy="-86" r="4" fill="#fff0b0" opacity=".8"/>
        <!-- шея -->
        <path d="M -10 -36 C -22 -54 -24 -76 -16 -98" fill="none" stroke="${LINE}" stroke-width="26" stroke-linecap="round"/>
        <path d="M -10 -36 C -22 -54 -24 -76 -16 -98" fill="none" stroke="#f3c551" stroke-width="18" stroke-linecap="round"/>
        <path d="M -23 -52 l 11 3 M -28 -66 l 12 1 M -29 -80 l 13 -1" stroke="#fff0b0" stroke-width="3" stroke-linecap="round" opacity=".8"/>
        <!-- голова -->
        <ellipse cx="-16" cy="-104" rx="27" ry="18.5" fill="#ffd869" stroke="${LINE}" stroke-width="3.2"/>
        <path d="M -56 -98 C -64 -100 -68 -98 -72 -94 M -72 -94 L -76 -99 M -72 -94 L -74 -88" fill="none" stroke="#ff4fa3" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- глаза -->
        <circle cx="-25" cy="-108" r="7.8" fill="#fffaf5" stroke="${LINE}" stroke-width="2.4"/>
        <circle cx="-27" cy="-108" r="4.8" fill="#2bb7b0"/>
        <ellipse cx="-27" cy="-108" rx="1.6" ry="3.4" fill="#241229"/>
        <circle cx="-29.2" cy="-110.4" r="1.7" fill="#ffffff"/>
        <circle cx="-4" cy="-108" r="7" fill="#fffaf5" stroke="${LINE}" stroke-width="2.4"/>
        <circle cx="-5.6" cy="-108" r="4.3" fill="#2bb7b0"/>
        <ellipse cx="-5.6" cy="-108" rx="1.5" ry="3.1" fill="#241229"/>
        <circle cx="-7.4" cy="-110.2" r="1.5" fill="#ffffff"/>
        <path d="M -36 -114 L -30 -118 M -12 -118 L 6 -114" fill="none" stroke="${LINE}" stroke-width="2.8" stroke-linecap="round"/>
        <!-- улыбка и клычки -->
        <path d="M -44 -97 Q -34 -90 -22 -95" fill="none" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M -37 -94.5 L -36 -88.5 L -32.5 -93 Z M -28.5 -94 L -27 -88.5 L -23.5 -94.5 Z" fill="#ffffff" stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round"/>
        <!-- украшение на голове -->
        <path d="M -39 -116 Q -16 -126 7 -116" fill="none" stroke="${LINE}" stroke-width="6.4" stroke-linecap="round"/>
        <path d="M -39 -116 Q -16 -126 7 -116" fill="none" stroke="#ffd257" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="-16" cy="-122" r="5" fill="#2bb7b0" stroke="${LINE}" stroke-width="2.2"/>
        <circle cx="-17.4" cy="-123.4" r="1.4" fill="#ffffff" opacity=".8"/>
        <path d="M -16 -128 L -12 -138 L -16 -135 L -20 -139 Z" fill="#ffd257" stroke="${LINE}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="-43" cy="-90" r="5" fill="none" stroke="#ffd257" stroke-width="2.6"/>
        ${heart(-52, -116, 0.5, "#ff5fa8", 'opacity=".85"')}
      </g>`;
  }

  /* ---------- 5. Нептуна · пиранья Лагуны в пузыре ---------- */
  function piranha() {
    return `
      <g transform="translate(140 834)">
        <ellipse cx="0" cy="6" rx="46" ry="8" fill="#140a24" opacity=".22"/>
        <!-- пузырь -->
        <circle cx="0" cy="-76" r="64" fill="#bff5fb" fill-opacity=".2" stroke="#e6fcff" stroke-width="4"/>
        <path d="M -43 -110 A 52 52 0 0 1 -9 -127" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".65"/>
        <g fill="#bff5fb" fill-opacity=".35" stroke="#e6fcff" stroke-width="2.4">
          <circle cx="-56" cy="-146" r="7"/>
          <circle cx="52" cy="-150" r="4.5"/>
          <circle cx="66" cy="-124" r="3.2"/>
        </g>
        <circle cx="-52" cy="-148.5" r="2" fill="#ffffff" opacity=".85"/>
        <circle cx="50.6" cy="-151.4" r="1.3" fill="#ffffff" opacity=".85"/>
        <!-- рыбка -->
        <g transform="translate(-2 -76) rotate(-7)">
          <!-- хвост -->
          <path d="M 28 0 C 44 -18 60 -22 68 -18 C 63 -11 61 -5 64 0 C 61 5 63 11 68 18 C 60 22 44 18 28 0 Z" fill="#4ae1f2" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M 33 0 L 59 -13 M 33 0 L 61 0 M 33 0 L 59 13" fill="none" stroke="${LINE}" stroke-width="2" stroke-linecap="round" opacity=".38"/>
          <!-- плавники -->
          <path d="M -14 -30 C -8 -50 8 -56 24 -52 C 18 -44 18 -36 20 -26 Z" fill="#ff6fb5" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M -6 34 C 0 48 12 52 22 48 C 16 40 14 34 10 26 Z" fill="#ffd257" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
          <!-- тело -->
          <ellipse cx="-8" cy="0" rx="40" ry="35" fill="#ff7fae" stroke="${LINE}" stroke-width="3.4"/>
          <ellipse cx="-4" cy="14" rx="27" ry="17" fill="#ffd6e4" opacity=".9"/>
          <path d="M -24 -24 C -20 -16 -20 -10 -22 -4 M -8 -28 C -4 -20 -4 -14 -6 -8 M 8 -26 C 12 -18 12 -12 10 -6" fill="none" stroke="#4ae1f2" stroke-width="5" stroke-linecap="round" opacity=".9"/>
          <!-- глаз -->
          <circle cx="-18" cy="-13" r="12.5" fill="#ffffff" stroke="${LINE}" stroke-width="2.9"/>
          <circle cx="-21" cy="-13" r="7.8" fill="#3bdcf0" stroke="${LINE}" stroke-width="1.8"/>
          <circle cx="-21" cy="-13" r="4.1" fill="#241229"/>
          <circle cx="-23.4" cy="-16.2" r="2.4" fill="#ffffff"/>
          <path d="M -33 -27 Q -20 -29 -8 -19" fill="none" stroke="${LINE}" stroke-width="3.6" stroke-linecap="round"/>
          <!-- улыбка с зубами -->
          <path d="M -47 -2 C -37 11 -19 11 -9 -2 C -21 -6 -36 -6 -47 -2 Z" fill="#6b1e3f" stroke="${LINE}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M -39 0 L -35 7 L -31 -1 Z M -29 2 L -25 9 L -21 1 Z M -19 1 L -16 7 L -12 0 Z" fill="#ffffff" stroke="${LINE}" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- боковой плавник -->
          <path d="M -4 6 C 10 -4 22 0 24 12 C 16 16 6 16 -4 10 Z" fill="#ffb3d1" stroke="${LINE}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M -1 9 L 17 11 M 0 12 L 13 14" fill="none" stroke="${LINE}" stroke-width="1.8" stroke-linecap="round" opacity=".4"/>
          <circle cx="-37" cy="-24" r="2" fill="#ff4fa3" opacity=".6"/>
          <circle cx="-30" cy="-29" r="2" fill="#ff4fa3" opacity=".6"/>
        </g>
        <circle cx="-34" cy="-88" r="4" fill="#ffffff" opacity=".45"/>
        <circle cx="30" cy="-104" r="3" fill="#ffffff" opacity=".45"/>
        ${sp(58, -136, 0.6, "#ffffff", 0.9, 8)}${sp(-66, -112, 0.5, "#c8ff3d", 0.9, -10)}
      </g>`;
  }

  /* ---------- 6. Шивер · снежный йети Эбби ---------- */
  function yeti() {
    const horn = `
      <path d="M -28 -120 C -42 -126 -45 -140 -38 -149 C -35 -139 -27 -133 -19 -129 Z" fill="#b58cff" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M -36 -138 C -37 -134 -35 -130 -31 -127" fill="none" stroke="#e6d6ff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
    return `
      <g transform="translate(140 834)">
        <ellipse cx="0" cy="7" rx="62" ry="11" fill="#140a24" opacity=".26"/>
        ${sp(-70, -130, 0.85, "#ffffff", 0.95, 10)}${sp(72, -92, 0.6, "#bff5fb", 0.9, -8)}${sp(58, -148, 0.45, "#ffffff", 0.8)}
        <!-- лапки -->
        <ellipse cx="-22" cy="2" rx="19" ry="10" fill="#cfeafc" stroke="${LINE}" stroke-width="3.2"/>
        <ellipse cx="22" cy="2" rx="19" ry="10" fill="#cfeafc" stroke="${LINE}" stroke-width="3.2"/>
        <path d="M -27 2 V 6 M -20 1 V 7 M -13 2 V 6 M 17 2 V 6 M 24 1 V 7 M 31 2 V 6" stroke="${LINE}" stroke-width="2" stroke-linecap="round" opacity=".5"/>
        <!-- пушистое тело -->
        <circle cx="-31" cy="-62" r="17" fill="#e8f6ff" stroke="${LINE}" stroke-width="3.2"/>
        <circle cx="31" cy="-62" r="17" fill="#e8f6ff" stroke="${LINE}" stroke-width="3.2"/>
        <ellipse cx="0" cy="-42" rx="44" ry="43" fill="#e8f6ff" stroke="${LINE}" stroke-width="3.4"/>
        <circle cx="-31" cy="-62" r="15" fill="#e8f6ff"/>
        <circle cx="31" cy="-62" r="15" fill="#e8f6ff"/>
        <ellipse cx="0" cy="-38" rx="27" ry="27" fill="#ffffff" opacity=".92"/>
        <path d="M -27 -58 l 5 7 l 5 -8 M 14 -25 l 5 7 l 5 -8 M -18 -20 l 4 6 l 5 -6 M 18 -54 l 4 6 l 5 -7" fill="none" stroke="#a9cfea" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- машущая лапка -->
        <path d="M 37 -66 C 56 -72 68 -88 64 -102 C 53 -102 44 -92 37 -80 Z" fill="#e8f6ff" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M 61 -102 l 6 -5 l -2 8 l 7 0 l -5 5" fill="none" stroke="#8d5bff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M -40 -58 C -58 -54 -66 -40 -62 -28 C -52 -26 -44 -32 -40 -40 Z" fill="#e8f6ff" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round"/>
        <!-- рожки -->
        ${horn}
        <g transform="scale(-1 1)">${horn}</g>
        <!-- ушки -->
        <circle cx="-32" cy="-104" r="8.5" fill="#d6efff" stroke="${LINE}" stroke-width="3"/>
        <circle cx="32" cy="-104" r="8.5" fill="#d6efff" stroke="${LINE}" stroke-width="3"/>
        <!-- голова -->
        <circle cx="0" cy="-98" r="34" fill="#f0faff" stroke="${LINE}" stroke-width="3.4"/>
        <!-- хохолок -->
        <path d="M -12 -129 C -7 -143 1 -148 8 -141 C 3 -139 1 -134 3 -128 C 10 -137 19 -139 26 -131 C 17 -131 12 -126 10 -121 Z" fill="#e8f6ff" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <!-- мордочка -->
        <ellipse cx="0" cy="-94" rx="25" ry="21" fill="#c3e4fb" opacity=".92"/>
        <!-- глаза -->
        <ellipse cx="-12.5" cy="-100" rx="8" ry="10" fill="#ffffff" stroke="${LINE}" stroke-width="2.5"/>
        <circle cx="-12.5" cy="-99.5" r="5.8" fill="#7b5ce6"/>
        <circle cx="-12.5" cy="-99.5" r="3" fill="#241229"/>
        <circle cx="-14.4" cy="-102.3" r="2" fill="#ffffff"/>
        <ellipse cx="12.5" cy="-100" rx="8" ry="10" fill="#ffffff" stroke="${LINE}" stroke-width="2.5"/>
        <circle cx="12.5" cy="-99.5" r="5.8" fill="#7b5ce6"/>
        <circle cx="12.5" cy="-99.5" r="3" fill="#241229"/>
        <circle cx="10.6" cy="-102.3" r="2" fill="#ffffff"/>
        <path d="M -22 -112 Q -14 -115 -6 -111 M 22 -112 Q 14 -115 6 -111" fill="none" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>
        <!-- носик -->
        <path d="M -5.5 -92 Q 0 -96 5.5 -92 Q 4.5 -85 0 -84 Q -4.5 -85 -5.5 -92 Z" fill="#6b55a6" stroke="${LINE}" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="-1.8" cy="-91.6" rx="1.8" ry="1.1" fill="#ffffff" opacity=".45"/>
        <!-- улыбка и клычки -->
        <path d="M -9 -82 Q 0 -73 9 -82" fill="none" stroke="${LINE}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M -5.8 -80.6 L -5.2 -75.2 L -2.6 -79 Z M 5.8 -80.6 L 5.2 -75.2 L 2.6 -79 Z" fill="#ffffff" stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"/>
        <ellipse cx="-21" cy="-87" rx="5" ry="3.4" fill="#ff9fcf" opacity=".6"/>
        <ellipse cx="21" cy="-87" rx="5" ry="3.4" fill="#ff9fcf" opacity=".6"/>
        <!-- шарфик -->
        <path d="M -29 -68 C -40 -60 -43 -48 -39 -36 L -26 -40 C -29 -50 -26 -58 -20 -63 Z" fill="#8d5bff" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M -39 -44 l 11 -3 M -37 -37 l 9 -2" stroke="#ff6fb5" stroke-width="3" stroke-linecap="round"/>
        <path d="M -31 -71 Q 0 -59 31 -71" fill="none" stroke="${LINE}" stroke-width="12" stroke-linecap="round"/>
        <path d="M -31 -71 Q 0 -59 31 -71" fill="none" stroke="#8d5bff" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M -18 -69 l 2 5 M -4 -65 l 1 6 M 10 -65 l -1 6 M 23 -69 l -2 5" stroke="#ff6fb5" stroke-width="2.6" stroke-linecap="round"/>
        <!-- снежинка-кулон -->
        <circle cx="0" cy="-55" r="9" fill="#e8f6ff" stroke="${LINE}" stroke-width="2.4"/>
        <g transform="translate(0 -55)" fill="none" stroke="#5b7fd6" stroke-width="2.2" stroke-linecap="round">
          <path d="M 0 -6 V 6 M -5.2 -3 L 5.2 3 M -5.2 3 L 5.2 -3"/>
        </g>
      </g>`;
  }

  window.MHPets = {
    bat: bat,
    "wolf-pup": wolfPup,
    kitten: kitten,
    cobra: cobra,
    piranha: piranha,
    yeti: yeti
  };
})();

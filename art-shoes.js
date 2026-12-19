/* ==========================================================================
   Monster High — Модный шкафчик :: обувь
   ========================================================================== */
(function () {
  "use strict";
  const U = window.MHArtUtil;
  const { shade, luminance, detailColor } = U;

  function pair(left) {
    return `<g>${left}</g><g transform="translate(640 0) scale(-1 1)">${left}</g>`;
  }

  function platformBoots(c) {
    const d = shade(c, -30), l = shade(c, 32), detail = detailColor(c), gold = "#f5c75a";
    return pair(`
      <path d="M 262 722 C 274 718 292 718 304 724 C 302 746 304 764 310 782 L 314 800 L 250 800 C 248 786 258 772 262 756 C 264 744 262 734 262 722 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 260 722 Q 283 731 306 724 L 306 738 Q 283 745 261 737 Z" fill="${d}"/>
      <path d="M 258 754 Q 282 760 307 754 L 307 765 Q 282 772 257 764 Z" fill="${detail}" opacity=".85"/>
      <rect x="291" y="753" width="13" height="14" rx="3" fill="none" stroke="${gold}" stroke-width="2.8"/>
      <path d="M 257 778 Q 283 784 310 778 L 311 789 Q 283 796 256 789 Z" fill="${detail}" opacity=".85"/>
      <rect x="291" y="778" width="13" height="14" rx="3" fill="none" stroke="${gold}" stroke-width="2.8"/>
      <path d="M 250 790 Q 281 784 313 792 L 314 802 L 248 802 Z" fill="${d}" opacity=".5"/>
      <path d="M 244 802 Q 280 796 316 802 L 318 820 Q 280 828 242 820 Z" fill="#1a1127" stroke="#0d0818" stroke-width="2.4" stroke-linejoin="round"/>
      <g fill="none" stroke="#5b466f" stroke-width="2" opacity=".8"><path d="M 256 810 v9 M 272 811 v10 M 288 811 v10 M 304 810 v9"/></g>
      <path d="M 268 742 C 266 756 268 770 272 782" fill="none" stroke="${l}" stroke-width="4.5" stroke-linecap="round" opacity=".45"/>
      <circle cx="262" cy="728" r="3" fill="${detail}" opacity=".8"/>
    `);
  }

  function kneeBoots(c) {
    const d = shade(c, -30), l = shade(c, 30), detail = detailColor(c), gold = "#f5c75a";
    const strap = (y, x1, x2) => `<path d="M ${x1} ${y} Q 285 ${y + 8} ${x2} ${y} L ${x2 - 1} ${y + 13} Q 285 ${y + 21} ${x1 + 1} ${y + 13} Z" fill="${detail}" opacity=".86"/>
      <rect x="${x2 - 13}" y="${y - 1}" width="13" height="14" rx="3" fill="none" stroke="${gold}" stroke-width="2.8"/>`;
    return pair(`
      <path d="M 266 602 C 278 596 294 596 306 602 C 302 652 300 708 302 756 C 306 776 314 790 320 800 L 320 806 L 250 806 C 250 792 260 778 264 764 C 266 706 264 652 266 602 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 264 602 Q 286 611 308 602 L 308 622 Q 286 631 264 622 Z" fill="${d}"/>
      ${strap(646, 267, 303)}${strap(688, 266, 301)}${strap(730, 265, 302)}
      <path d="M 250 790 Q 285 782 320 794 L 322 806 L 248 806 Z" fill="${d}" opacity=".45"/>
      <path d="M 246 802 Q 285 796 324 802 L 326 822 Q 285 830 244 822 Z" fill="#190f25" stroke="#0d0818" stroke-width="2.4" stroke-linejoin="round"/>
      <g fill="none" stroke="#5b466f" stroke-width="2" opacity=".8"><path d="M 258 811 v9 M 274 813 v9 M 290 813 v9 M 306 811 v9"/></g>
      <path d="M 276 630 C 278 668 280 710 282 748" fill="none" stroke="${l}" stroke-width="4.5" stroke-linecap="round" opacity=".45"/>
      <path d="M 264 606 Q 286 614 307 606" fill="none" stroke="${detail}" stroke-width="2.2" stroke-dasharray="4 5" stroke-linecap="round" opacity=".4"/>
    `);
  }

  function bowHeels(c) {
    const d = shade(c, -30), l = shade(c, 30);
    const light = luminance(c) > 0.72;
    const bow = light ? "#ff4fa3" : "#fff5fb", bowStroke = light ? "#a7256e" : d;
    return pair(`
      <path d="M 294 762 C 300 774 304 786 304 798 L 298 800 C 294 790 288 780 282 772 Z" fill="${d}" opacity=".8"/>
      <path d="M 250 806 C 248 792 260 783 272 776 C 280 787 294 796 304 798 L 303 810 C 288 817 264 817 250 810 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 251 807 C 268 814 288 814 303 808" fill="none" stroke="#1c1228" stroke-width="5" stroke-linecap="round"/>
      <path d="M 295 811 L 304 811 L 301 836 L 294 836 Z" fill="#1c1228"/>
      <path d="M 254 800 C 262 790 272 783 280 786 C 288 793 296 798 302 800" fill="none" stroke="${l}" stroke-width="3" stroke-linecap="round" opacity=".5"/>
      <path d="M 268 765 Q 284 774 300 766" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(266 790) rotate(-12)" stroke="${bowStroke}" stroke-width="2.2" stroke-linejoin="round">
        <path d="M 0 0 C -7 -10 -19 -10 -19 0 C -19 10 -7 10 0 0 Z" fill="${bow}"/>
        <path d="M 0 0 C 7 -10 19 -10 19 0 C 19 10 7 10 0 0 Z" fill="${bow}"/>
        <circle r="4.5" fill="${shade(bow, -14)}"/>
      </g>
    `);
  }

  function sneakers(c) {
    const d = shade(c, -28), l = shade(c, 28);
    const lace = luminance(c) > 0.7 ? "#3a2250" : "#fff7fb";
    return pair(`
      <path d="M 252 766 C 262 774 276 780 286 788 L 304 792 L 316 806 C 308 818 262 824 244 814 L 244 798 C 248 786 250 776 252 766 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 258 768 C 266 770 276 778 284 786 L 274 792 C 266 784 258 778 252 776 Z" fill="${d}" opacity=".55"/>
      <path d="M 288 790 C 298 790 310 796 316 806 C 308 814 288 817 272 816 C 278 804 282 796 288 790 Z" fill="${l}" opacity=".55" stroke="${d}" stroke-width="2" stroke-linejoin="round"/>
      <g fill="none" stroke="${lace}" stroke-width="3.6" stroke-linecap="round">
        <path d="M 270 778 L 288 786"/><path d="M 264 786 L 284 794"/><path d="M 258 794 L 278 802"/>
      </g>
      <g fill="${lace}"><circle cx="270" cy="778" r="2.2"/><circle cx="288" cy="786" r="2.2"/><circle cx="264" cy="786" r="2.2"/><circle cx="284" cy="794" r="2.2"/><circle cx="258" cy="794" r="2.2"/><circle cx="278" cy="802" r="2.2"/></g>
      <path d="M 242 808 C 262 818 294 818 318 806 L 321 820 C 294 832 262 830 239 820 Z" fill="#fff7fb" stroke="#c9bcdb" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 241 815 C 264 825 296 825 320 813" fill="none" stroke="${d}" stroke-width="2.6" opacity=".55"/>
      <g fill="#eae5f5" stroke="#6d6488" stroke-width="1.8" stroke-linejoin="round">
        <path d="M 313 794 L 323 785 L 318 799 Z"/><path d="M 304 784 L 315 776 L 309 790 Z"/><path d="M 244 797 L 232 791 L 241 804 Z"/>
      </g>
      <circle cx="310" cy="811" r="2.2" fill="${d}" opacity=".5"/><circle cx="318" cy="808" r="1.8" fill="${d}" opacity=".4"/>
    `);
  }

  function strappySandals(c) {
    const d = shade(c, -30), l = shade(c, 32);
    const x = (y) => `<path d="M 270 ${y} L 303 ${y + 24} M 302 ${y} L 270 ${y + 24}"/>`;
    return pair(`
      <path d="M 242 808 C 262 820 294 822 308 814 L 310 823 C 294 831 260 829 240 818 Z" fill="${c}" stroke="${d}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 292 822 L 308 819 L 308 835 L 294 835 Z" fill="${d}"/>
      <g fill="none" stroke="${c}" stroke-width="6.5" stroke-linecap="round">
        <path d="M 266 640 Q 286 650 305 642"/>
        ${x(650)}${x(681)}${x(712)}${x(743)}
      </g>
      <g fill="none" stroke="${l}" stroke-width="2" stroke-linecap="round" opacity=".5">
        <path d="M 273 654 L 299 672"/><path d="M 299 654 L 276 672"/>
        <path d="M 274 716 L 297 733"/><path d="M 297 716 L 277 733"/>
      </g>
      <g fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round">
        <path d="M 252 792 Q 278 782 304 790"/><path d="M 260 774 Q 282 780 302 770"/><path d="M 262 808 Q 280 814 298 808"/>
      </g>
      <g fill="none" stroke="${l}" stroke-width="2" stroke-linecap="round" opacity=".55">
        <path d="M 257 790 Q 278 783 298 788"/><path d="M 266 773 Q 282 777 296 771"/>
      </g>
      <g fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round">
        <path d="M 266 642 C 252 634 246 648 260 648 C 254 660 268 662 270 646"/>
        <path d="M 266 646 C 258 662 254 674 250 686"/><path d="M 271 648 C 272 666 274 678 278 690"/>
      </g>
      <path d="M 268 762 Q 286 769 303 760" fill="none" stroke="#f5c75a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="286" cy="771" r="4.2" fill="#3bdcf0" stroke="#f5c75a" stroke-width="2"/>
    `);
  }

  function stilettoBoots(c) {
    const d = shade(c, -30), l = shade(c, 32), detail = detailColor(c);
    let lacing = "";
    for (let i = 0; i < 9; i++) {
      const y = 554 + i * 21;
      const dx = i * 0.5;
      lacing += `<path d="M ${273 + dx} ${y} L ${295 + dx} ${y + 13} M ${295 + dx} ${y} L ${273 + dx} ${y + 13}"/>`;
    }
    return pair(`
      <path d="M 258 520 C 278 512 300 512 318 522 C 314 580 306 640 302 700 C 300 736 298 760 302 774 C 306 788 314 798 320 806 L 320 812 L 250 812 C 250 798 258 784 262 770 C 264 728 264 680 262 632 C 256 594 254 554 258 520 Z" fill="${c}" stroke="${d}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 256 520 C 278 510 300 512 320 522 L 318 541 C 298 531 278 531 258 541 Z" fill="${d}" stroke="${d}" stroke-width="2.2"/>
      <g fill="none" stroke="${detail}" stroke-width="2.3" stroke-linecap="round" opacity=".55">${lacing}</g>
      <g fill="${detail}" opacity=".8">
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<circle cx="${273 + i * 0.5}" cy="${554 + i * 21}" r="2"/><circle cx="${295 + i * 0.5}" cy="${554 + i * 21}" r="2"/>`).join("")}
      </g>
      <path d="M 264 548 C 262 600 267 660 270 730" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".48"/>
      <path d="M 250 798 Q 284 790 320 800" fill="none" stroke="${d}" stroke-width="4" stroke-linecap="round" opacity=".5"/>
      <path d="M 246 802 Q 282 794 322 802 L 324 814 Q 282 824 244 814 Z" fill="#1a1026" stroke="#0d0818" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 299 813 L 311 813 L 305 835 L 297 835 Z" fill="#1a1026"/>
      <path d="M 262 774 Q 282 784 302 774" fill="none" stroke="${detail}" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>
    `);
  }

  window.MHShoes = {
    "platform-boots": platformBoots,
    "knee-boots": kneeBoots,
    "bow-heels": bowHeels,
    "sneakers": sneakers,
    "strappy-sandals": strappySandals,
    "stiletto-boots": stilettoBoots
  };
})();

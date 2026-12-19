/* ==========================================================================
   Monster High — Модный шкафчик :: базовые SVG-утилиты
   ========================================================================== */
(function () {
  "use strict";

  function hexToRgb(hex) {
    let h = String(hex || "#000000").replace("#", "").trim();
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h, 16);
    if (isNaN(n)) return { r: 0, g: 0, b: 0 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function toHex(v) {
    const s = Math.max(0, Math.min(255, Math.round(v))).toString(16);
    return s.length < 2 ? "0" + s : s;
  }
  function shade(hex, amt) {
    const c = hexToRgb(hex);
    const t = amt < 0 ? 0 : 255;
    const p = Math.abs(amt) / 100;
    return "#" + toHex(c.r + (t - c.r) * p) + toHex(c.g + (t - c.g) * p) + toHex(c.b + (t - c.b) * p);
  }
  function rgba(hex, a) {
    const c = hexToRgb(hex);
    return "rgba(" + c.r + "," + c.g + "," + c.b + "," + a + ")";
  }
  function luminance(hex) {
    const c = hexToRgb(hex);
    return (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
  }
  function detailColor(main) {
    return luminance(main) > 0.66 ? "#2a173a" : "#fff6fc";
  }
  function lightAccent(main) {
    return luminance(main) > 0.76 ? "#d8b6ff" : "#ffffff";
  }
  function paletteHex(palette, index, fallback) {
    const p = (window.MHData && window.MHData[palette]) || [];
    const item = p[index] || p[fallback || 0] || { hex: "#ff4fa3" };
    return item.hex;
  }

  /* 4-лучевая звёздочка */
  function sparkle(x, y, s, fill, opacity, rot) {
    return `<path d="M0 -10 Q1.8 -1.8 10 0 Q1.8 1.8 0 10 Q-1.8 1.8 -10 0 Q-1.8 -1.8 0 -10Z" fill="${fill}" opacity="${opacity == null ? 1 : opacity}" transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s})"/>`;
  }

  /* Сердечко с центром в (cx, cy) */
  function heart(cx, cy, s, fill, extra) {
    return `<path d="M0 9 C-4 4 -11 0 -11 -6 C-11 -11 -5 -12 -2 -9 L0 -7 L2 -9 C5 -12 11 -11 11 -6 C11 0 4 4 0 9Z" fill="${fill}" transform="translate(${cx} ${cy}) scale(${s})" ${extra || ""}/>`;
  }

  /* Летучая мышь */
  function bat(x, y, s, fill, opacity, rot) {
    return `<path d="M0 0 C-6 -10 -18 -12 -26 -5 C-20 -5 -16 -1 -13 5 C-9 0 -4 0 0 3 C4 0 9 0 13 5 C16 -1 20 -5 26 -5 C18 -12 6 -10 0 0Z" fill="${fill}" opacity="${opacity == null ? 1 : opacity}" transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s})"/>`;
  }

  /* Облако кудрей: сначала тёмная подложка, потом основной цвет */
  function curlCloud(points, fill, dark, light) {
    let back = "";
    let front = "";
    let curls = "";
    points.forEach(function (p, i) {
      const cx = p[0], cy = p[1], r = p[2];
      back += `<circle cx="${cx}" cy="${cy}" r="${r + 3}" fill="${dark}"/>`;
      front += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
      if (i % 2 === 0) {
        curls += `<path d="M ${cx - r * 0.45} ${cy + r * 0.1} a ${r * 0.38} ${r * 0.38} 0 1 1 ${r * 0.42} ${r * 0.46}" fill="none" stroke="${light}" stroke-width="${Math.max(2.2, r * 0.11)}" stroke-linecap="round" opacity=".5"/>`;
      } else {
        curls += `<path d="M ${cx + r * 0.35} ${cy - r * 0.3} a ${r * 0.34} ${r * 0.34} 0 1 1 ${-r * 0.48} ${r * 0.3}" fill="none" stroke="${dark}" stroke-width="${Math.max(2, r * 0.1)}" stroke-linecap="round" opacity=".45"/>`;
      }
    });
    return back + front + curls;
  }

  window.MHArtUtil = {
    hexToRgb,
    shade,
    rgba,
    luminance,
    detailColor,
    lightAccent,
    paletteHex,
    sparkle,
    heart,
    bat,
    curlCloud
  };
})();

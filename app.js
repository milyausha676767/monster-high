/* ==========================================================================
   Monster High — Модный шкафчик :: логика игры
   ========================================================================== */
(function () {
  "use strict";

  const D = window.MHData;
  const U = window.MHArtUtil;
  const Art = window.MHArt;

  const LS_CURRENT = "mh-closet-current-v1";
  const LS_LOOKS = "mh-closet-looks-v1";
  const LS_SOUND = "mh-closet-sound-v1";
  const MAX_LOOKS = 24;
  const SLOTS = ["head", "face", "neck", "back", "hand"];
  const HERO_CARD_VIEW = "200 8 240 320";
  const SAVED_VIEW = "-10 12 660 825";

  const el = {};

  /* ---------- Иконки (24×24, stroke: currentColor) ---------- */
  const ICONS = {
    heroes: '<path d="M12 3l2.6 5.6 6.1.8-4.4 4.2 1.1 6L12 16.8 6.6 19.6l1.1-6L3.3 9.4l6.1-.8L12 3z"/>',
    hair: '<circle cx="6.3" cy="6.4" r="2.4"/><circle cx="6.3" cy="17.6" r="2.4"/><path d="M8.3 7.7L20 17.5M8.3 16.3L20 6.5"/>',
    top: '<path d="M8.5 4L4 5.8 2.2 10.6l4 1.7.9-2V20h9.8v-9.7l.9 2 4-1.7-1.8-4.8L15.5 4a3.8 3.8 0 0 1-7 0z"/>',
    bottom: '<path d="M8 4.5h8l1 5.2-1.2 9.8H8.2L7 9.7 8 4.5z"/><path d="M8 9.7h8"/><path d="M12 9.7v9.8"/>',
    dress: '<path d="M9 3.5h6L13 8.5l5 12H6l5-12-2-5z"/><path d="M9 3.5l3 3 3-3"/>',
    shoes: '<path d="M7 4h7v7.5l4 3.5v5H5.5c-.8-3 0-5 2-6.2V4z"/><path d="M5.5 15.5H18"/><path d="M10 8h4"/>',
    accessories: '<path d="M3 8l4.4 3.8L12 5l4.6 6.8L21 8l-1.9 10.5H4.9L3 8z"/><path d="M5.5 21h13"/>',
    pets: '<circle cx="6.2" cy="9.4" r="2.1"/><circle cx="10.2" cy="5.4" r="2.2"/><circle cx="14.9" cy="5.8" r="2.1"/><circle cx="18.4" cy="9.8" r="1.9"/><path d="M12 11.2c-3.5 0-6.5 2.4-6.5 5.4 0 2 1.6 3.1 3.4 2.7 1.1-.3 2-.8 3.1-.8s2 .5 3.1.8c1.8.4 3.4-.7 3.4-2.7 0-3-3-5.4-6.5-5.4z"/>',
    scene: '<path d="M4 20V9.5L12 3l8 6.5V20"/><path d="M9 20v-6.2h6V20"/><path d="M16.8 3.2l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5.5-1.4z" fill="currentColor" stroke="none"/>',
    heart: '<path d="M12 20.3s-7.2-4.6-7.2-10.2A4.1 4.1 0 0 1 12 7.7a4.1 4.1 0 0 1 7.2 2.4c0 5.6-7.2 10.2-7.2 10.2z"/>',
    download: '<path d="M12 3.5v11.5"/><path d="M7.4 10.6L12 15.2l4.6-4.6"/><path d="M4.5 20h15"/>',
    check: '<path d="M4.5 12.5l5 5L20 6.5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    trash: '<path d="M4 7h16M9 6.5V4h6v2.5M6.2 7l1 13h9.6l1-13"/><path d="M10 11v5.5M14 11v5.5"/>',
    hanger: '<path d="M12 8.2a2.2 2.2 0 1 1 2.2-2.2c0 1.4-1.4 1.8-2.2 2.7v1.6"/><path d="M3 17.5l9-4.8 9 4.8-2 3H5l-2-3z"/>',
    sparkle: '<path d="M12 2.5l2.4 6.9 7 2.6-7 2.6L12 21.5l-2.4-6.9-7-2.6 7-2.6L12 2.5z"/>',
    soundOn: '<path d="M4 9.5v5h3.6l4.6 3.8V5.7L7.6 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.6 9.2a4 4 0 0 1 0 5.6"/><path d="M18.2 6.6a7.6 7.6 0 0 1 0 10.8"/>',
    soundOff: '<path d="M4 9.5v5h3.6l4.6 3.8V5.7L7.6 9.5H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------- localStorage ---------- */
  function readLS(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw == null) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }
  function writeLS(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* приватный режим / переполнение */ }
  }

  /* ---------- Состояние образа ---------- */
  function pickId(list, value, fallback) {
    return list.some(function (item) { return item.id === value; }) ? value : fallback;
  }
  function pickOpt(list, value, fallback) {
    if (value === null) return null;
    return pickId(list, value, fallback);
  }
  function clampIdx(value, length, fallback) {
    return (typeof value === "number" && Math.floor(value) === value && value >= 0 && value < length) ? value : fallback;
  }

  function sanitizeState(raw) {
    const base = D.defaultState();
    if (!raw || typeof raw !== "object") return base;
    const hero = D.HEROES.find(function (h) { return h.id === raw.hero; });
    if (!hero) return base;
    const p = hero.preset;
    const rawColors = (raw.colors && typeof raw.colors === "object") ? raw.colors : {};
    const rawAcc = (raw.acc && typeof raw.acc === "object") ? raw.acc : {};
    const acc = {};
    SLOTS.forEach(function (slot) {
      const id = rawAcc[slot];
      const ok = D.ACCESSORIES.some(function (a) { return a.id === id && a.slot === slot; });
      acc[slot] = ok ? id : null;
    });
    const skinOk = typeof raw.skin === "string" && /^#[0-9a-fA-F]{3,8}$/.test(raw.skin);
    return {
      hero: hero.id,
      skin: skinOk ? raw.skin : p.skin,
      hair: pickId(D.HAIR, raw.hair, p.hair),
      top: pickOpt(D.TOPS, raw.top, p.top),
      bottom: pickOpt(D.BOTTOMS, raw.bottom, p.bottom),
      dress: pickOpt(D.DRESSES, raw.dress, p.dress),
      shoes: pickOpt(D.SHOES, raw.shoes, p.shoes),
      pet: pickOpt(D.PETS, raw.pet, p.pet || null),
      acc: acc,
      colors: {
        hair: clampIdx(rawColors.hair, D.HAIR_PALETTE.length, p.colors.hair),
        top: clampIdx(rawColors.top, D.CLOTH_PALETTE.length, p.colors.top),
        bottom: clampIdx(rawColors.bottom, D.CLOTH_PALETTE.length, p.colors.bottom),
        dress: clampIdx(rawColors.dress, D.CLOTH_PALETTE.length, p.colors.dress),
        shoes: clampIdx(rawColors.shoes, D.CLOTH_PALETTE.length, p.colors.shoes)
      },
      scene: pickId(D.SCENES, raw.scene, "locker"),
      customized: raw.customized === true
    };
  }

  function loadLooks() {
    const raw = readLS(LS_LOOKS, []);
    if (!Array.isArray(raw)) return [];
    const out = [];
    raw.forEach(function (entry, i) {
      if (!entry || typeof entry !== "object" || !entry.state) return;
      const st = sanitizeState(entry.state);
      out.push({
        id: typeof entry.id === "string" && entry.id ? entry.id : "look-restored-" + i,
        name: typeof entry.name === "string" && entry.name ? entry.name : "Образ",
        date: typeof entry.date === "string" ? entry.date : "",
        state: st
      });
    });
    return out.slice(0, MAX_LOOKS);
  }

  let state = sanitizeState(readLS(LS_CURRENT, null));
  let savedLooks = loadLooks();
  let activeTab = "heroes";
  let soundOn = readLS(LS_SOUND, true) !== false;
  let tipIndex = Math.floor(Math.random() * D.TIPS.length);
  let stageTimer = 0;
  let lastFocused = null;

  function currentCat() {
    return D.CATEGORIES.find(function (c) { return c.id === activeTab; }) || D.CATEGORIES[0];
  }
  function heroById(id) {
    return D.HEROES.find(function (h) { return h.id === id; }) || D.HEROES[0];
  }
  function currentHero() { return heroById(state.hero); }
  function saveCurrent() { writeLS(LS_CURRENT, state); }
  function isModalOpen() { return el.savedModal.classList.contains("is-open"); }

  /* ---------- Звук (Web Audio, без файлов) ---------- */
  let audioCtx = null;
  function getAudio() {
    if (!soundOn) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (err) { return null; }
  }
  function beep(freq, dur, delay, type, vol) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + (delay || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol || 0.05, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.04);
    } catch (err) { /* звук — не критично */ }
  }
  const sfx = {
    tap: function () { beep(520, 0.07, 0, "triangle", 0.035); },
    select: function () { beep(660, 0.09, 0, "sine", 0.05); beep(880, 0.12, 0.065, "sine", 0.045); },
    remove: function () { beep(440, 0.09, 0, "sine", 0.04); beep(310, 0.13, 0.055, "sine", 0.035); },
    hero: function () { [523, 659, 784, 1047].forEach(function (f, i) { beep(f, 0.14, i * 0.065, "triangle", 0.045); }); },
    save: function () { [784, 988, 1175, 1568].forEach(function (f, i) { beep(f, 0.19, i * 0.08, "sine", 0.05); }); },
    random: function () { [392, 494, 587, 740, 880, 1175].forEach(function (f, i) { beep(f, 0.1, i * 0.042, "triangle", 0.04); }); },
    err: function () { beep(190, 0.17, 0, "sawtooth", 0.04); }
  };

  function updateSoundButton() {
    el.soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    el.soundBtn.title = soundOn ? "Звук включён" : "Звук выключен";
    el.soundBtn.setAttribute("aria-label", soundOn ? "Выключить звук" : "Включить звук");
    el.soundIcon.innerHTML = icon(soundOn ? "soundOn" : "soundOff");
    el.soundLabel.textContent = soundOn ? "Звук вкл" : "Звук выкл";
  }

  /* ---------- Тосты ---------- */
  function toast(text, opts) {
    opts = opts || {};
    const stack = el.toastStack;
    while (stack.children.length >= 3) stack.removeChild(stack.firstElementChild);
    const node = document.createElement("div");
    node.className = "toast" + (opts.lime ? " toast--lime" : "");
    const ic = document.createElement("span");
    ic.className = "toast__icon";
    ic.setAttribute("aria-hidden", "true");
    ic.textContent = opts.icon || "✦";
    const tx = document.createElement("span");
    tx.textContent = text;
    node.appendChild(ic);
    node.appendChild(tx);
    stack.appendChild(node);
    const ttl = typeof opts.duration === "number" ? opts.duration : 2300;
    window.setTimeout(function () {
      node.classList.add("is-leaving");
      window.setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 300);
    }, ttl);
  }

  /* ======================================================================
     Отрисовка
     ====================================================================== */
  function renderStage(swap) {
    const hero = currentHero();
    el.avatarWrap.innerHTML = Art.buildSVG(state, {
      uid: "main",
      ariaLabel: "Образ: " + hero.name
    });
    if (swap) {
      el.avatarWrap.classList.remove("is-swapping");
      void el.avatarWrap.offsetWidth;
      el.avatarWrap.classList.add("is-swapping");
      window.clearTimeout(stageTimer);
      stageTimer = window.setTimeout(function () { el.avatarWrap.classList.remove("is-swapping"); }, 470);
    }
  }

  function renderLookBadge() {
    const hero = currentHero();
    el.lookEyebrow.textContent = state.customized ? "Твой образ" : "Образ героини";
    el.lookName.textContent = hero.name;
    el.lookSub.textContent = hero.short;
  }

  function renderTabs() {
    el.tabs.innerHTML = D.CATEGORIES.map(function (c) {
      const active = c.id === activeTab;
      return '<button class="tab' + (active ? " is-active" : "") + '" id="tab-' + c.id + '" type="button" role="tab" ' +
        'aria-selected="' + (active ? "true" : "false") + '" aria-controls="itemsGrid" data-tab="' + c.id + '" ' +
        'tabindex="' + (active ? "0" : "-1") + '">' + icon(c.icon) + '<span>' + esc(c.label) + "</span></button>";
    }).join("");
  }

  function renderClosetHead() {
    const cat = currentCat();
    el.closetEyebrow.textContent = cat.eyebrow;
    el.closetTitle.textContent = cat.title;
    el.closetDesc.textContent = cat.desc;
  }

  function swatchHTML(key, index, hex, name, active) {
    const light = U.luminance(hex) > 0.72;
    return '<button class="swatch' + (light ? " swatch--light" : "") + (active ? " is-active" : "") + '" type="button" ' +
      'data-swatch="' + key + '" data-index="' + index + '" data-hex="' + esc(hex) + '" ' +
      'style="--sw:' + esc(hex) + '" aria-label="' + esc(name) + '" aria-pressed="' + (active ? "true" : "false") + '" title="' + esc(name) + '"></button>';
  }

  function renderToolbar() {
    const cat = currentCat();
    let left = "";
    let right = "";

    if (cat.id === "heroes") {
      const palette = D.SKIN_PALETTE;
      const idx = palette.findIndex(function (p) { return p.hex.toLowerCase() === String(state.skin).toLowerCase(); });
      const activeName = idx >= 0 ? palette[idx].name : "Свой оттенок";
      left = '<span class="tool-label">Тон кожи</span><div class="swatches" role="group" aria-label="Тон кожи">' +
        palette.map(function (p, i) { return swatchHTML("skin", i, p.hex, p.name, i === idx); }).join("") + "</div>";
      right = '<span class="tool-note"><span class="tool-dot"></span> <b>' + esc(activeName) + "</b></span>";
    } else if (cat.id === "accessories") {
      left = '<span class="tool-note"><span class="tool-dot"></span> По одному на голову, лицо, шею, спину и руку</span>';
      right = '<button class="tool-clear" type="button" data-action="clear-acc">' + icon("close") + "<span>Снять всё</span></button>";
    } else if (cat.id === "pets") {
      left = '<span class="tool-note"><span class="tool-dot"></span> Маленький монстр всегда рядом с героиней</span>';
      right = state.pet
        ? '<button class="tool-clear" type="button" data-action="clear-pet">' + icon("close") + "<span>Без питомца</span></button>"
        : '<span class="tool-note"><span class="tool-dot"></span> <b>Питомец не выбран</b></span>';
    } else if (cat.id === "scene") {
      left = "";
      right = '<span class="tool-note"><span class="tool-dot"></span> Локация меняет настроение образа</span>';
    } else if (cat.palette) {
      const palette = cat.palette === "hair" ? D.HAIR_PALETTE : D.CLOTH_PALETTE;
      const key = cat.id;
      const activeIdx = state.colors[key];
      const current = palette[activeIdx] || palette[0];
      left = '<span class="tool-label">' + esc(cat.toolLabel || "Цвет") + '</span><div class="swatches" role="group" aria-label="' + esc(cat.toolLabel || "Цвет") + '">' +
        palette.map(function (p, i) { return swatchHTML(key, i, p.hex, p.name, i === activeIdx); }).join("") + "</div>";
      right = '<span class="tool-note"><span class="tool-dot"></span> <b>' + esc(current.name) + "</b></span>";
    }

    el.toolbar.innerHTML = '<div class="tool-left">' + left + '</div><div class="tool-right">' + right + "</div>";
  }

  /* ---------- Миниатюры ---------- */
  function previewState(catId, item) {
    const base = Object.assign({}, state, { colors: Object.assign({}, state.colors) });
    const empty = Object.assign({}, D.EMPTY_ACC);
    if (catId === "hair") {
      return Object.assign(base, { hair: item.id, top: null, bottom: null, dress: null, shoes: null, acc: empty });
    }
    if (catId === "top") {
      return Object.assign(base, { hair: null, top: item.id, bottom: null, dress: null, shoes: null, acc: empty });
    }
    if (catId === "bottom") {
      return Object.assign(base, { hair: null, top: null, bottom: item.id, dress: null, shoes: null, acc: empty });
    }
    if (catId === "dress") {
      return Object.assign(base, { hair: null, top: null, bottom: null, dress: item.id, shoes: null, acc: empty });
    }
    if (catId === "shoes") {
      return Object.assign(base, { hair: null, top: null, bottom: null, dress: null, shoes: item.id, acc: empty });
    }
    if (catId === "accessories") {
      const acc = Object.assign({}, D.EMPTY_ACC);
      acc[item.slot] = item.id;
      return Object.assign(base, { top: null, bottom: null, dress: null, shoes: null, pet: null, acc: acc });
    }
    if (catId === "pets") {
      return Object.assign(base, { hair: null, top: null, bottom: null, dress: null, shoes: null, pet: item.id, acc: empty });
    }
    return base;
  }

  function itemThumbSVG(catId, item, index) {
    if (catId === "scene") {
      const sceneFn = window.MHScenes && (window.MHScenes[item.id] || window.MHScenes.locker);
      const art = sceneFn ? sceneFn("scene-" + index) : "";
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + item.viewBox + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(item.name) + '">' + art + "</svg>";
    }
    if (catId === "heroes") {
      const preset = D.clonePreset(item.id);
      return Art.buildSVG(preset, {
        uid: "hero-" + index,
        scene: false,
        shadow: false,
        viewBox: HERO_CARD_VIEW,
        preserveAspectRatio: "xMidYMid meet",
        className: "avatar-svg",
        ariaLabel: "Портрет: " + item.name
      });
    }
    if (catId === "pets") {
      return Art.buildSVG(previewState(catId, item), {
        uid: "pet-" + index,
        scene: false,
        shadow: false,
        body: false,
        marks: false,
        face: false,
        hair: false,
        accessories: false,
        extra: false,
        viewBox: item.viewBox,
        preserveAspectRatio: "xMidYMid meet",
        className: "avatar-svg",
        ariaLabel: item.name
      });
    }
    return Art.buildSVG(previewState(catId, item), {
      uid: "th-" + catId + "-" + index,
      scene: false,
      shadow: false,
      viewBox: item.viewBox,
      preserveAspectRatio: "xMidYMid meet",
      className: "avatar-svg",
      ariaLabel: item.name
    });
  }

  function isItemActive(catId, item) {
    if (catId === "heroes") return state.hero === item.id;
    if (catId === "hair") return state.hair === item.id;
    if (catId === "top") return !state.dress && state.top === item.id;
    if (catId === "bottom") return !state.dress && state.bottom === item.id;
    if (catId === "dress") return state.dress === item.id;
    if (catId === "shoes") return state.shoes === item.id;
    if (catId === "accessories") return state.acc[item.slot] === item.id;
    if (catId === "pets") return state.pet === item.id;
    if (catId === "scene") return state.scene === item.id;
    return false;
  }

  function itemCardHTML(catId, item, index, animate) {
    const active = isItemActive(catId, item);
    const isHero = catId === "heroes";
    const isScene = catId === "scene";
    const cardClass = "item-card" + (isHero ? " hero-card" : "") + (isScene ? " item-card--scene" : "") + (active ? " is-active" : "");
    const marker = isHero
      ? '<span class="hero-card__spark" aria-hidden="true">✦</span>'
      : '<span class="item-card__check" aria-hidden="true">' + icon("check") + "</span>";
    const meta = isHero
      ? '<span class="item-card__meta"><span class="hero-card__name">' + esc(item.name) + '</span><span class="hero-card__tag">' + esc(item.tag || "") + "</span></span>"
      : '<span class="item-card__meta"><span class="item-card__name">' + esc(item.name) + '</span><span class="item-card__tag">' + esc(item.tag || "") + "</span></span>";
    return '<button class="' + cardClass + '" type="button" data-id="' + esc(item.id) + '" aria-pressed="' + (active ? "true" : "false") + '" ' +
      'aria-label="' + esc(item.name) + (isHero ? (active ? " — выбрана" : "") : "") + '" ' +
      'style="--i:' + Math.min(index, 12) + ";" + (animate ? "" : "animation:none;") + '">' +
      '<span class="item-card__thumb">' + itemThumbSVG(catId, item, index) + "</span>" + marker + meta + "</button>";
  }

  function renderItems(opts) {
    opts = opts || {};
    const cat = currentCat();
    const list = D.CATEGORY_ITEMS[cat.id] || [];
    const prevScroll = el.itemsGrid.scrollTop;
    el.itemsGrid.className = "items-grid" + (cat.id === "heroes" ? " items-grid--heroes" : "");
    el.itemsGrid.setAttribute("aria-labelledby", "tab-" + cat.id);
    el.itemsGrid.setAttribute("aria-label", cat.title);
    if (!list.length) {
      el.itemsGrid.innerHTML = '<p class="empty-note">Здесь пока пусто — загляни в другую категорию.</p>';
      return;
    }
    el.itemsGrid.innerHTML = list.map(function (item, i) {
      return itemCardHTML(cat.id, item, i, opts.animate !== false);
    }).join("");
    el.itemsGrid.scrollTop = opts.resetScroll ? 0 : prevScroll;
  }

  function renderSummary() {
    const chips = [];
    const hair = D.findItem("hair", state.hair);
    if (hair) chips.push({ icon: "✂", label: "Причёска", value: hair.name });
    if (state.dress) {
      const dress = D.findItem("dress", state.dress);
      if (dress) chips.push({ icon: "✦", label: "Платье", value: dress.name });
    } else {
      const top = state.top && D.findItem("top", state.top);
      const bottom = state.bottom && D.findItem("bottom", state.bottom);
      if (top) chips.push({ icon: "✦", label: "Верх", value: top.name });
      if (bottom) chips.push({ icon: "✦", label: "Низ", value: bottom.name });
    }
    const shoes = state.shoes && D.findItem("shoes", state.shoes);
    if (shoes) chips.push({ icon: "✦", label: "Обувь", value: shoes.name });
    const accCount = SLOTS.filter(function (slot) { return !!state.acc[slot]; }).length;
    chips.push({ icon: "✦", label: "Аксессуары", value: accCount ? accCount + " шт." : "нет" });
    const pet = state.pet && D.findItem("pets", state.pet);
    chips.push({ icon: "✦", label: "Питомец", value: pet ? pet.name : "нет" });
    const scene = D.findItem("scene", state.scene);
    if (scene) chips.push({ icon: "✦", label: "Локация", value: scene.name });

    el.lookSummary.innerHTML = chips.map(function (c) {
      return '<span class="summary-chip" title="' + esc(c.label + ": " + c.value) + '">' +
        '<span class="summary-chip__icon" aria-hidden="true">' + c.icon + "</span>" +
        c.label + " <b>" + esc(c.value) + "</b></span>";
    }).join("");
  }

  function renderAll(opts) {
    opts = opts || {};
    renderStage(!!opts.swap);
    renderLookBadge();
    renderTabs();
    renderClosetHead();
    renderToolbar();
    renderItems({ animate: opts.animate !== false, resetScroll: !!opts.resetScroll });
    renderSummary();
    updateSavedCount();
  }

  /* Быстрое обновление после смены вещи или цвета */
  function refreshLook(swap, focusSelector) {
    saveCurrent();
    renderStage(!!swap);
    renderLookBadge();
    renderToolbar();
    renderItems({ animate: false, resetScroll: false });
    renderSummary();
    if (focusSelector) {
      const node = document.querySelector(focusSelector);
      if (node) {
        try { node.focus({ preventScroll: true }); } catch (err) { node.focus(); }
      }
    }
  }

  /* ---------- Вкладки ---------- */
  function setActiveTab(id, focusTab) {
    if (!D.CATEGORIES.some(function (c) { return c.id === id; })) return;
    if (activeTab === id && !focusTab) return;
    activeTab = id;
    renderTabs();
    renderClosetHead();
    renderToolbar();
    renderItems({ animate: true, resetScroll: true });
    if (focusTab) {
      const tab = document.getElementById("tab-" + id);
      if (tab) tab.focus();
    }
  }

  /* ======================================================================
     Изменение образа
     ====================================================================== */
  function applyHero(id) {
    const hero = D.HEROES.find(function (h) { return h.id === id; });
    if (!hero) return;
    state = D.clonePreset(hero.id);
    saveCurrent();
    sfx.hero();
    renderAll({ swap: true, animate: true, resetScroll: false });
    toast("Образ героини: " + hero.name, { icon: "✦" });
  }

  function handleItemClick(id) {
    const catId = activeTab;
    const item = D.findItem(catId, id);
    if (!item) return;

    if (catId === "heroes") {
      applyHero(id);
      return;
    }

    let changed = false;
    if (catId === "hair") {
      if (state.hair === id) { sfx.tap(); return; }
      state.hair = id;
      changed = true;
      sfx.select();
    } else if (catId === "top") {
      if (state.top === id && !state.dress) {
        state.top = null;
        changed = true;
        sfx.remove();
        toast("Верх снят", { icon: "↺", duration: 1600 });
      } else {
        const hadDress = !!state.dress;
        if (state.top !== id || hadDress) {
          state.top = id;
          state.dress = null;
          changed = true;
          sfx.select();
          if (hadDress) toast("Платье снято — собираем новый образ", { icon: "✦", duration: 1800 });
        }
      }
    } else if (catId === "bottom") {
      if (state.bottom === id && !state.dress) {
        state.bottom = null;
        changed = true;
        sfx.remove();
        toast("Низ снят", { icon: "↺", duration: 1600 });
      } else {
        const hadDress = !!state.dress;
        if (state.bottom !== id || hadDress) {
          state.bottom = id;
          state.dress = null;
          changed = true;
          sfx.select();
          if (hadDress) toast("Платье снято — собираем новый образ", { icon: "✦", duration: 1800 });
        }
      }
    } else if (catId === "dress") {
      if (state.dress === id) {
        state.dress = null;
        changed = true;
        sfx.remove();
        toast("Платье снято — верх и низ вернулись", { icon: "↺", duration: 1900 });
      } else {
        state.dress = id;
        changed = true;
        sfx.select();
      }
    } else if (catId === "shoes") {
      if (state.shoes === id) {
        state.shoes = null;
        changed = true;
        sfx.remove();
        toast("Обувь снята", { icon: "↺", duration: 1600 });
      } else {
        state.shoes = id;
        changed = true;
        sfx.select();
      }
    } else if (catId === "accessories") {
      const slot = item.slot;
      if (state.acc[slot] === id) {
        state.acc[slot] = null;
        changed = true;
        sfx.remove();
        toast("Снято: " + item.name, { icon: "↺", duration: 1700 });
      } else {
        state.acc[slot] = id;
        changed = true;
        sfx.select();
      }
    } else if (catId === "pets") {
      if (state.pet === id) {
        state.pet = null;
        changed = true;
        sfx.remove();
        toast("Питомец остался дома", { icon: "↺", duration: 1700 });
      } else {
        state.pet = id;
        changed = true;
        sfx.select();
      }
    } else if (catId === "scene") {
      if (state.scene === id) { sfx.tap(); return; }
      state.scene = id;
      changed = true;
      sfx.select();
    }

    if (!changed) { sfx.tap(); return; }
    state.customized = true;
    refreshLook(true, '.item-card[data-id="' + id + '"]');
  }

  function handleSwatchClick(key, index, hex, swatchEl) {
    let changed = false;
    if (key === "skin") {
      if (state.skin.toLowerCase() !== String(hex).toLowerCase()) {
        state.skin = hex;
        changed = true;
      }
    } else if (Object.prototype.hasOwnProperty.call(state.colors, key)) {
      if (state.colors[key] !== index) {
        state.colors[key] = index;
        changed = true;
      }
    }
    if (!changed) { sfx.tap(); return; }
    state.customized = true;
    sfx.select();
    refreshLook(true, '.swatch[data-swatch="' + key + '"][data-index="' + index + '"]');
    if (swatchEl) swatchEl.blur();
  }

  function clearAccessories() {
    const any = SLOTS.some(function (slot) { return !!state.acc[slot]; });
    if (!any) { sfx.tap(); toast("Аксессуаров пока нет", { icon: "✦", duration: 1400 }); return; }
    state.acc = Object.assign({}, D.EMPTY_ACC);
    state.customized = true;
    sfx.remove();
    refreshLook(true, '[data-action="clear-acc"]');
    toast("Аксессуары сняты", { icon: "↺", duration: 1700 });
  }

  function clearPet() {
    if (!state.pet) { sfx.tap(); toast("Питомец и так не выбран", { icon: "✦", duration: 1400 }); return; }
    state.pet = null;
    state.customized = true;
    sfx.remove();
    refreshLook(true, "#tab-" + activeTab);
    toast("Питомец остался дома", { icon: "↺", duration: 1700 });
  }

  function randomLook() {
    const rnd = function (n) { return Math.floor(Math.random() * n); };
    const pick = function (arr) { return arr[rnd(arr.length)]; };

    const hero = pick(D.HEROES);
    const preset = hero.preset;

    const top = pick(D.TOPS);
    const bottom = pick(D.BOTTOMS);
    const dress = pick(D.DRESSES);
    const wearDress = Math.random() < 0.42;

    const acc = Object.assign({}, D.EMPTY_ACC);
    const slots = SLOTS.slice();
    for (let i = slots.length - 1; i > 0; i--) {
      const j = rnd(i + 1);
      const tmp = slots[i]; slots[i] = slots[j]; slots[j] = tmp;
    }
    const accCount = 1 + rnd(3);
    for (let k = 0; k < accCount; k++) {
      const slot = slots[k];
      const options = D.ACCESSORIES.filter(function (a) { return a.slot === slot; });
      if (options.length) acc[slot] = pick(options).id;
    }

    const sceneOptions = D.SCENES.filter(function (s) { return s.id !== state.scene; });
    const scene = pick(sceneOptions.length ? sceneOptions : D.SCENES);

    const next = {
      hero: hero.id,
      skin: preset.skin,
      hair: pick(D.HAIR).id,
      top: top.id,
      bottom: bottom.id,
      dress: wearDress ? dress.id : null,
      shoes: pick(D.SHOES).id,
      pet: Math.random() < 0.15 ? null : pick(D.PETS).id,
      acc: acc,
      colors: {
        hair: rnd(D.HAIR_PALETTE.length),
        top: rnd(D.CLOTH_PALETTE.length),
        bottom: rnd(D.CLOTH_PALETTE.length),
        dress: rnd(D.CLOTH_PALETTE.length),
        shoes: rnd(D.CLOTH_PALETTE.length)
      },
      scene: scene.id,
      customized: true
    };

    state = sanitizeState(next);
    saveCurrent();
    sfx.random();
    renderAll({ swap: true, animate: true, resetScroll: false });
    toast("Новый образ готов — примерь!", { icon: "✦", lime: true });
  }

  function resetLook() {
    state = D.defaultState();
    saveCurrent();
    sfx.remove();
    renderAll({ swap: true, animate: true, resetScroll: false });
    toast("Сброшено к образу Дракулауры", { icon: "↺" });
  }

  /* ======================================================================
     Коллекция образов
     ====================================================================== */
  function formatDate(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    try {
      return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(d);
    } catch (err) {
      return d.toLocaleString();
    }
  }

  function updateSavedCount() {
    el.savedCount.textContent = String(savedLooks.length);
    el.savedBtn.setAttribute("aria-label", "Мои образы: " + savedLooks.length);
  }

  function saveLookToCollection() {
    if (savedLooks.length >= MAX_LOOKS) {
      sfx.err();
      toast("Коллекция заполнена: максимум " + MAX_LOOKS + " образов", { icon: "!", duration: 2800 });
      return;
    }
    const hero = currentHero();
    const look = {
      id: "look-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),
      name: state.customized ? "Твой образ · " + hero.name : hero.name,
      date: new Date().toISOString(),
      state: JSON.parse(JSON.stringify(state))
    };
    savedLooks.unshift(look);
    writeLS(LS_LOOKS, savedLooks);
    updateSavedCount();
    sfx.save();
    toast("Образ сохранён в коллекцию!", { icon: "♥", lime: true });
    if (isModalOpen()) renderSaved();
  }

  function renderSaved() {
    if (!savedLooks.length) {
      el.savedGrid.innerHTML = '<div class="saved-empty">' +
        '<div class="saved-empty__art" aria-hidden="true" style="color:#ff8ec8">' + icon("heart") + "</div>" +
        "<strong>Коллекция пока пуста</strong>" +
        "<span>Собери образ и нажми «Сохранить образ» — он появится здесь. В коллекцию помещается до " + MAX_LOOKS + " образов.</span>" +
        "</div>";
      return;
    }
    el.savedGrid.innerHTML = savedLooks.map(function (look, i) {
      const st = sanitizeState(look.state);
      const svg = Art.buildSVG(st, {
        uid: "saved-" + i,
        viewBox: SAVED_VIEW,
        preserveAspectRatio: "xMidYMid slice",
        ariaLabel: look.name
      });
      return '<article class="saved-card" style="--i:' + Math.min(i, 10) + '">' +
        '<div class="saved-card__thumb">' + svg + "</div>" +
        '<div class="saved-card__meta"><span class="saved-card__name">' + esc(look.name) + '</span>' +
        '<span class="saved-card__date">' + esc(formatDate(look.date)) + "</span></div>" +
        '<div class="saved-card__actions">' +
        '<button class="btn btn-ghost btn-small" type="button" data-saved-action="load" data-id="' + esc(look.id) + '" aria-label="Надеть образ: ' + esc(look.name) + '">' + icon("hanger") + "<span>Надеть</span></button>" +
        '<button class="saved-card__delete" type="button" data-saved-action="delete" data-id="' + esc(look.id) + '" aria-label="Удалить образ: ' + esc(look.name) + '" title="Удалить">' + icon("trash") + "</button>" +
        "</div></article>";
    }).join("");
  }

  function openModal() {
    lastFocused = document.activeElement;
    renderSaved();
    el.savedModal.classList.add("is-open");
    el.savedModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const closeBtn = el.savedModal.querySelector(".modal__head [data-close]");
    if (closeBtn) {
      void el.savedModal.offsetWidth;
      closeBtn.focus();
    }
    sfx.tap();
  }

  function closeModal() {
    if (!isModalOpen()) return;
    el.savedModal.classList.remove("is-open");
    el.savedModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function" && document.contains(lastFocused)) {
      try { lastFocused.focus({ preventScroll: true }); } catch (err) { lastFocused.focus(); }
    }
    lastFocused = null;
  }

  function handleSavedClick(action, id) {
    const index = savedLooks.findIndex(function (l) { return l.id === id; });
    if (index < 0) return;
    if (action === "load") {
      const look = savedLooks[index];
      state = sanitizeState(look.state);
      state.customized = true;
      saveCurrent();
      closeModal();
      renderAll({ swap: true, animate: true, resetScroll: false });
      sfx.hero();
      toast("Образ из коллекции надет!", { icon: "♥", lime: true });
    } else if (action === "delete") {
      savedLooks.splice(index, 1);
      writeLS(LS_LOOKS, savedLooks);
      updateSavedCount();
      renderSaved();
      sfx.remove();
      toast("Образ удалён из коллекции", { icon: "✕", duration: 1700 });
      const focusTarget = el.savedGrid.querySelector('[data-saved-action="delete"]') || el.savedModal.querySelector(".modal__head [data-close]");
      if (focusTarget) focusTarget.focus();
    }
  }

  /* ======================================================================
     Экспорт PNG (1280×1760 + плашка 80px = 1280×1840)
     ====================================================================== */
  async function downloadPNG() {
    const btn = el.downloadBtn;
    if (btn.dataset.busy === "1") return;
    btn.dataset.busy = "1";
    btn.disabled = true;
    let objectUrl = "";
    try {
      const hero = currentHero();
      const label = "Образ: " + hero.name + (state.customized ? " — твой образ" : "");
      const svg = Art.buildSVG(state, {
        uid: "export",
        viewBox: "0 0 640 880",
        preserveAspectRatio: "xMidYMid meet",
        ariaLabel: label
      }).replace("<svg ", '<svg width="1280" height="1760" ');

      const sub = "МОДНЫЙ ШКАФЧИК · " + hero.name.toUpperCase();
      if (document.fonts && document.fonts.load) {
        try {
          await Promise.all([
            document.fonts.load('800 42px "Unbounded"', "MONSTER HIGH"),
            document.fonts.load('800 27px "Nunito"', sub)
          ]);
        } catch (err) { /* системный шрифт тоже подойдёт */ }
      }
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch (err) { /* ignore */ }
      }

      objectUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
      const img = new Image();
      await new Promise(function (resolve, reject) {
        img.onload = function () { resolve(); };
        img.onerror = function () { reject(new Error("Не удалось загрузить SVG для экспорта")); };
        img.src = objectUrl;
      });
      URL.revokeObjectURL(objectUrl);
      objectUrl = "";

      const W = 1280, H = 1760, PLATE = 80;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H + PLATE;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D недоступен");

      ctx.fillStyle = "#120b1f";
      ctx.fillRect(0, 0, W, H + PLATE);
      ctx.imageSmoothingEnabled = true;
      if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, W, H);

      const grad = ctx.createLinearGradient(0, H, W, H + PLATE);
      grad.addColorStop(0, "#2c1848");
      grad.addColorStop(0.5, "#180e2b");
      grad.addColorStop(1, "#2a1036");
      ctx.fillStyle = grad;
      ctx.fillRect(0, H, W, PLATE);

      const line = ctx.createLinearGradient(0, 0, W, 0);
      line.addColorStop(0, "#ff4fa3");
      line.addColorStop(0.5, "#ff8ec8");
      line.addColorStop(0.72, "#c8ff4d");
      line.addColorStop(1, "#8d5bff");
      ctx.fillStyle = line;
      ctx.fillRect(0, H, W, 4);

      const mid = H + PLATE / 2 + 2;
      ctx.textBaseline = "middle";
      ctx.textAlign = "left";
      ctx.fillStyle = "#c8ff4d";
      ctx.font = '800 34px "Unbounded", "Trebuchet MS", sans-serif';
      ctx.fillText("✦", 44, mid);

      ctx.fillStyle = "#ffffff";
      ctx.font = '800 42px "Unbounded", "Trebuchet MS", "Arial Black", sans-serif';
      ctx.fillText("MONSTER HIGH", 100, mid - 1);

      ctx.fillStyle = "#ffb3dc";
      ctx.font = '800 27px "Nunito", "Segoe UI", "Trebuchet MS", sans-serif';
      ctx.textAlign = "right";
      ctx.fillText(sub, W - 46, mid);

      const blob = await new Promise(function (resolve) { canvas.toBlob(resolve, "image/png"); });
      if (!blob) throw new Error("Не удалось собрать PNG");

      const dl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = dl;
      a.download = "monster-high-" + hero.id + "-" + Date.now() + ".png";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(dl); }, 5000);

      sfx.save();
      toast("PNG сохранён: 1280 × 1840!", { icon: "⬇", lime: true, duration: 2600 });
    } catch (err) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      console.error("PNG export failed:", err);
      sfx.err();
      toast("Не получилось собрать PNG. Попробуй ещё раз!", { icon: "!", duration: 2800 });
    } finally {
      btn.disabled = false;
      delete btn.dataset.busy;
    }
  }

  /* ======================================================================
     События
     ====================================================================== */
  function bindEvents() {
    el.tabs.addEventListener("click", function (e) {
      const tab = e.target.closest("[data-tab]");
      if (!tab) return;
      const id = tab.dataset.tab;
      if (id === activeTab) { sfx.tap(); return; }
      sfx.tap();
      setActiveTab(id, true);
    });

    el.tabs.addEventListener("keydown", function (e) {
      let dir = 0;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") dir = 1;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") dir = -1;
      else if (e.key === "Home") dir = 0;
      else if (e.key === "End") dir = 0;
      else return;
      e.preventDefault();
      const n = D.CATEGORIES.length;
      const idx = D.CATEGORIES.findIndex(function (c) { return c.id === activeTab; });
      let nextIdx;
      if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = n - 1;
      else nextIdx = (idx + dir + n) % n;
      const nextId = D.CATEGORIES[nextIdx].id;
      sfx.tap();
      setActiveTab(nextId, true);
    });

    el.itemsGrid.addEventListener("click", function (e) {
      const card = e.target.closest(".item-card");
      if (!card) return;
      handleItemClick(card.dataset.id);
    });

    el.toolbar.addEventListener("click", function (e) {
      const swatch = e.target.closest(".swatch");
      if (swatch) {
        handleSwatchClick(swatch.dataset.swatch, parseInt(swatch.dataset.index, 10), swatch.dataset.hex, swatch);
        return;
      }
      const clearBtn = e.target.closest('[data-action="clear-acc"]');
      if (clearBtn) { clearAccessories(); return; }
      const petBtn = e.target.closest('[data-action="clear-pet"]');
      if (petBtn) clearPet();
    });

    el.randomBtn.addEventListener("click", randomLook);
    el.resetBtn.addEventListener("click", resetLook);
    el.saveLookBtn.addEventListener("click", saveLookToCollection);
    el.downloadBtn.addEventListener("click", downloadPNG);
    el.savedBtn.addEventListener("click", openModal);

    el.soundBtn.addEventListener("click", function () {
      soundOn = !soundOn;
      writeLS(LS_SOUND, soundOn);
      updateSoundButton();
      if (soundOn) sfx.select(); else sfx.tap();
    });

    el.savedModal.addEventListener("click", function (e) {
      const closer = e.target.closest("[data-close]");
      if (closer) { closeModal(); return; }
      const actionBtn = e.target.closest("[data-saved-action]");
      if (actionBtn) handleSavedClick(actionBtn.dataset.savedAction, actionBtn.dataset.id);
    });

    document.addEventListener("keydown", function (e) {
      if (!isModalOpen()) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        const panel = el.savedModal.querySelector(".modal__panel");
        const focusables = Array.prototype.slice.call(
          panel.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- Советы в подвале ---------- */
  function nextTip() {
    if (D.TIPS.length < 2) return;
    let next = tipIndex;
    while (next === tipIndex) next = Math.floor(Math.random() * D.TIPS.length);
    tipIndex = next;
    el.closetTip.textContent = D.TIPS[tipIndex];
  }

  /* ---------- Старт ---------- */
  function init() {
    el.tabs = document.getElementById("tabs");
    el.toolbar = document.getElementById("closetToolbar");
    el.itemsGrid = document.getElementById("itemsGrid");
    el.lookSummary = document.getElementById("lookSummary");
    el.closetTip = document.getElementById("closetTip");
    el.closetEyebrow = document.getElementById("closetEyebrow");
    el.closetTitle = document.getElementById("closetTitle");
    el.closetDesc = document.getElementById("closetDesc");
    el.avatarWrap = document.getElementById("avatarWrap");
    el.lookEyebrow = document.getElementById("lookEyebrow");
    el.lookName = document.getElementById("lookName");
    el.lookSub = document.getElementById("lookSub");
    el.randomBtn = document.getElementById("randomBtn");
    el.resetBtn = document.getElementById("resetBtn");
    el.saveLookBtn = document.getElementById("saveLookBtn");
    el.downloadBtn = document.getElementById("downloadBtn");
    el.soundBtn = document.getElementById("soundBtn");
    el.soundIcon = document.getElementById("soundIcon");
    el.soundLabel = document.getElementById("soundLabel");
    el.savedBtn = document.getElementById("savedBtn");
    el.savedCount = document.getElementById("savedCount");
    el.savedModal = document.getElementById("savedModal");
    el.savedGrid = document.getElementById("savedGrid");
    el.toastStack = document.getElementById("toastStack");

    updateSoundButton();
    el.closetTip.textContent = D.TIPS[tipIndex];
    renderAll({ swap: false, animate: true, resetScroll: true });
    bindEvents();

    window.setInterval(nextTip, 9000);
    window.setTimeout(function () {
      const hero = currentHero();
      if (state.customized) {
        toast("С возвращением! Твой образ сохранён", { icon: "♥", duration: 2600 });
      } else {
        toast("Образ " + hero.name + " готов. Меняй всё на свой вкус!", { icon: "✦", duration: 3000 });
      }
    }, 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* ==========================================================================
   Monster High — Модный шкафчик :: сборка SVG-образа из слоёв
   ========================================================================== */
(function () {
  "use strict";
  const D = window.MHData;
  const U = window.MHArtUtil;
  const B = window.MHArtBody;
  const Hair = window.MHArtHair;

  function buildSVG(state, opts) {
    opts = opts || {};
    const uid = String(opts.uid || "mh").replace(/[^a-zA-Z0-9_-]/g, "");
    const feature = (D.HERO_FACE[state.hero] || D.HERO_FACE.draculaura).feature;
    const colors = state.colors || {};
    const hairHex = U.paletteHex("HAIR_PALETTE", colors.hair, 1);
    const topHex = U.paletteHex("CLOTH_PALETTE", colors.top, 0);
    const bottomHex = U.paletteHex("CLOTH_PALETTE", colors.bottom, 0);
    const dressHex = U.paletteHex("CLOTH_PALETTE", colors.dress, 0);
    const shoesHex = U.paletteHex("CLOTH_PALETTE", colors.shoes, 0);
    const acc = state.acc || {};
    const sceneId = state.scene || "locker";

    let out = "";

    if (opts.scene !== false) {
      const sceneFn = (window.MHScenes && (window.MHScenes[sceneId] || window.MHScenes.locker)) || null;
      if (sceneFn) out += sceneFn(uid);
    }
    if (opts.shadow !== false) {
      out += `<ellipse cx="320" cy="829" rx="150" ry="24" fill="#140a24" opacity=".3"/>`;
    }
    if (opts.pet !== false && state.pet && window.MHPets && window.MHPets[state.pet]) {
      out += `<g id="mh-pet">${window.MHPets[state.pet](uid)}</g>`;
    }
    if (opts.accessories !== false && acc.back && window.MHAccessories[acc.back]) {
      out += window.MHAccessories[acc.back](state);
    }
    if (opts.hair !== false && state.hair) {
      out += Hair.back(state.hair, hairHex);
    }
    if (opts.body !== false) {
      out += B.bodyLayer(state.skin || "#ffe1ee");
    }
    if (opts.marks !== false) {
      out += B.bodyMarks(feature, state.skin);
    }
    if (state.bottom && !state.dress && window.MHBottoms[state.bottom]) {
      out += `<g id="mh-bottom">${window.MHBottoms[state.bottom](bottomHex, state)}</g>`;
    }
    if (state.top && !state.dress && window.MHTops[state.top]) {
      out += `<g id="mh-top">${window.MHTops[state.top](topHex, state)}</g>`;
    }
    if (state.shoes && window.MHShoes[state.shoes]) {
      out += `<g id="mh-shoes">${window.MHShoes[state.shoes](shoesHex, state)}</g>`;
    }
    if (state.dress && window.MHDresses[state.dress]) {
      out += `<g id="mh-dress">${window.MHDresses[state.dress](dressHex, state)}</g>`;
    }
    if (opts.face !== false) {
      out += B.faceLayer(state);
    }
    if (opts.hair !== false && state.hair) {
      out += Hair.front(state.hair, hairHex);
    }
    if (opts.extra !== false) {
      out += B.heroExtras(Object.assign({}, state, { _hairHex: hairHex }));
    }
    if (opts.accessories !== false) {
      ["neck", "face", "head", "hand"].forEach(function (slot) {
        const id = acc[slot];
        if (id && window.MHAccessories[id]) out += window.MHAccessories[id](state);
      });
    }

    const viewBox = opts.viewBox || "0 0 640 880";
    const par = opts.preserveAspectRatio || "xMidYMid slice";
    const cls = opts.className || "avatar-svg";
    const label = opts.ariaLabel || "Образ персонажа Monster High";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="${par}" class="${cls}" role="img" aria-label="${String(label).replace(/"/g, "&quot;")}">${out}</svg>`;
  }

  window.MHArt = { buildSVG: buildSVG };
})();

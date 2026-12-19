/* ==========================================================================
   Monster High — Модный шкафчик :: данные гардероба
   ========================================================================== */
(function () {
  "use strict";

  const CLOTH_PALETTE = [
    { name: "Розовый", hex: "#ff4fa3" },
    { name: "Фиолетовый", hex: "#8d5bff" },
    { name: "Лаймовый", hex: "#b8ff4c" },
    { name: "Бирюзовый", hex: "#3bdcf0" },
    { name: "Оранжевый", hex: "#ff8a3c" },
    { name: "Алый", hex: "#e93d63" },
    { name: "Чёрный", hex: "#21172d" },
    { name: "Молочный", hex: "#f8f1ff" },
    { name: "Золотой", hex: "#f3c551" },
    { name: "Синий", hex: "#3d7bff" }
  ];

  const HAIR_PALETTE = [
    { name: "Розовый", hex: "#ff6fb5" },
    { name: "Вороново крыло", hex: "#241a33" },
    { name: "Фиолетовый", hex: "#7b4ae2" },
    { name: "Платиновый", hex: "#f3e9ff" },
    { name: "Лаймовый", hex: "#b9ff57" },
    { name: "Аква", hex: "#3fd6ec" },
    { name: "Алый", hex: "#e33d5c" },
    { name: "Золотой", hex: "#ffc857" },
    { name: "Каштановый", hex: "#8a4b2c" },
    { name: "Ледяной", hex: "#a9d9ff" }
  ];

  const SKIN_PALETTE = [
    { name: "Фарфоровый", hex: "#ffe1ee" },
    { name: "Тёплый загар", hex: "#b9744e" },
    { name: "Мятный", hex: "#bcebd7" },
    { name: "Золотистый", hex: "#d7a071" },
    { name: "Лазурный", hex: "#8bd8ef" },
    { name: "Ледяной", hex: "#c7ebff" }
  ];

  const CATEGORIES = [
    {
      id: "heroes",
      label: "Герои",
      icon: "heroes",
      eyebrow: "Гардероб · 01",
      title: "Выбери героиню",
      desc: "Шесть икон стиля. Выбери готовый образ — или начни с любой и переделывай всё под себя."
    },
    {
      id: "hair",
      label: "Причёска",
      icon: "hair",
      eyebrow: "Гардероб · 02",
      title: "Причёски",
      desc: "Локоны, косы и чёлки. Меняй цвет — и настроение образа тоже.",
      palette: "hair",
      toolLabel: "Цвет волос"
    },
    {
      id: "top",
      label: "Верх",
      icon: "top",
      eyebrow: "Гардероб · 03",
      title: "Верх",
      desc: "Корсеты, кроп-топы и куртки. Выбирай что-то одно — или надень платье.",
      palette: "cloth",
      toolLabel: "Цвет верха"
    },
    {
      id: "bottom",
      label: "Низ",
      icon: "bottom",
      eyebrow: "Гардероб · 04",
      title: "Низ",
      desc: "Юбки, шорты и брюки. Если надето платье, выбор низа автоматически сменит его.",
      palette: "cloth",
      toolLabel: "Цвет низа"
    },
    {
      id: "dress",
      label: "Платья",
      icon: "dress",
      eyebrow: "Гардероб · 05",
      title: "Платья",
      desc: "Готовый образ за один клик. Нажми на платье ещё раз, чтобы вернуть верх и низ.",
      palette: "cloth",
      toolLabel: "Цвет платья"
    },
    {
      id: "shoes",
      label: "Обувь",
      icon: "shoes",
      eyebrow: "Гардероб · 06",
      title: "Обувь",
      desc: "Ботинки, ботфорты и туфли. Всему образу нужна правильная пара.",
      palette: "cloth",
      toolLabel: "Цвет обуви"
    },
    {
      id: "accessories",
      label: "Аксессуары",
      icon: "accessories",
      eyebrow: "Гардероб · 07",
      title: "Аксессуары",
      desc: "Корону, очки и крылья можно комбинировать: по одному предмету на каждую часть образа."
    },
    {
      id: "pets",
      label: "Питомцы",
      icon: "pets",
      eyebrow: "Гардероб · 08",
      title: "Питомцы",
      desc: "У каждой героини — свой маленький монстр. Выбери любимца, а нажатием ещё раз отправь его гулять."
    },
    {
      id: "scene",
      label: "Локации",
      icon: "scene",
      eyebrow: "Гардероб · 09",
      title: "Локации",
      desc: "Выбери место, где твой образ будет сиять."
    }
  ];

  const HAIR = [
    {
      id: "draculaura-bob",
      name: "Чёрно-розовый боб",
      tag: "дракулаура",
      defaultColor: 1,
      viewBox: "150 15 340 350"
    },
    {
      id: "curly-mane",
      name: "Облако кудрей",
      tag: "клодин",
      defaultColor: 8,
      viewBox: "160 15 320 450"
    },
    {
      id: "frankie-bob",
      name: "Асимметричный боб",
      tag: "фрэнки",
      defaultColor: 1,
      viewBox: "155 15 330 350"
    },
    {
      id: "cleo-long",
      name: "Гладкие локоны",
      tag: "клио",
      defaultColor: 1,
      viewBox: "160 10 320 500"
    },
    {
      id: "lagoona-waves",
      name: "Волнистые пряди",
      tag: "лагуна",
      defaultColor: 3,
      viewBox: "155 10 330 510"
    },
    {
      id: "abbey-braids",
      name: "Ледяные косы",
      tag: "эбби",
      defaultColor: 3,
      viewBox: "145 10 350 500"
    }
  ];

  const TOPS = [
    {
      id: "corset-heart",
      name: "Корсет с сердцем",
      tag: "романтика",
      defaultColor: 0,
      viewBox: "180 280 280 210"
    },
    {
      id: "hoodie-crop",
      name: "Кроп-худи с ушками",
      tag: "стритвир",
      defaultColor: 1,
      viewBox: "130 245 380 345"
    },
    {
      id: "biker-jacket",
      name: "Косуха с шипами",
      tag: "рок-шик",
      defaultColor: 6,
      viewBox: "125 245 390 345"
    },
    {
      id: "blouse-bow",
      name: "Блузка с бантом",
      tag: "преппи",
      defaultColor: 7,
      viewBox: "130 245 380 345"
    },
    {
      id: "mesh-top",
      name: "Топ с паутиной",
      tag: "гранж",
      defaultColor: 1,
      viewBox: "135 265 370 320"
    },
    {
      id: "fur-bomber",
      name: "Куртка с мехом",
      tag: "зимний шик",
      defaultColor: 3,
      viewBox: "120 245 400 345"
    }
  ];

  const BOTTOMS = [
    {
      id: "plaid-skirt",
      name: "Юбка в клетку",
      tag: "преппи",
      defaultColor: 0,
      viewBox: "212 388 216 165"
    },
    {
      id: "leather-shorts",
      name: "Кожаные шорты",
      tag: "дерзко",
      defaultColor: 6,
      viewBox: "232 388 176 145"
    },
    {
      id: "flared-pants",
      name: "Брюки-клёш",
      tag: "диско",
      defaultColor: 1,
      viewBox: "206 388 228 400"
    },
    {
      id: "chain-skirt",
      name: "Юбка с цепями",
      tag: "гранж",
      defaultColor: 6,
      viewBox: "188 388 264 275"
    },
    {
      id: "pencil-skirt",
      name: "Юбка-карандаш",
      tag: "вамп",
      defaultColor: 5,
      viewBox: "216 388 208 292"
    },
    {
      id: "cargo-pants",
      name: "Штаны-милитари",
      tag: "стритвир",
      defaultColor: 2,
      viewBox: "216 388 208 380"
    }
  ];

  const DRESSES = [
    {
      id: "ball-gown",
      name: "Бальное платье",
      tag: "принцесса",
      defaultColor: 0,
      viewBox: "112 275 416 550"
    },
    {
      id: "mermaid-gown",
      name: "Платье русалки",
      tag: "подводный шик",
      defaultColor: 3,
      viewBox: "190 275 260 550"
    },
    {
      id: "cleo-gown",
      name: "Платье Клеопатры",
      tag: "царица Нила",
      defaultColor: 8,
      viewBox: "214 275 212 550"
    },
    {
      id: "feather-dress",
      name: "Платье с перьями",
      tag: "кабаре",
      defaultColor: 1,
      viewBox: "190 270 260 350"
    }
  ];

  const SHOES = [
    {
      id: "platform-boots",
      name: "Ботинки на платформе",
      tag: "гранж",
      defaultColor: 6,
      viewBox: "232 700 176 135"
    },
    {
      id: "knee-boots",
      name: "Ботфорты с ремешками",
      tag: "рок",
      defaultColor: 6,
      viewBox: "232 586 176 250"
    },
    {
      id: "bow-heels",
      name: "Туфли с бантами",
      tag: "милота",
      defaultColor: 0,
      viewBox: "230 742 180 94"
    },
    {
      id: "sneakers",
      name: "Кеды с шипами",
      tag: "стритвир",
      defaultColor: 7,
      viewBox: "228 742 184 100"
    },
    {
      id: "strappy-sandals",
      name: "Сандалии с лентами",
      tag: "гладиатор",
      defaultColor: 8,
      viewBox: "236 628 168 205"
    },
    {
      id: "stiletto-boots",
      name: "Ботфорты-чулки",
      tag: "вамп",
      defaultColor: 5,
      viewBox: "236 498 168 335"
    }
  ];

  const ACCESSORIES = [
    {
      id: "crown",
      name: "Корона Клеопатры",
      tag: "голова",
      slot: "head",
      viewBox: "225 0 190 190"
    },
    {
      id: "witch-hat",
      name: "Шляпа ведьмочки",
      tag: "голова",
      slot: "head",
      viewBox: "190 0 260 220"
    },
    {
      id: "heart-glasses",
      name: "Очки-сердечки",
      tag: "лицо",
      slot: "face",
      viewBox: "240 120 160 110"
    },
    {
      id: "choker",
      name: "Чокер с сердцем",
      tag: "шея",
      slot: "neck",
      viewBox: "262 225 116 95"
    },
    {
      id: "fang-necklace",
      name: "Клыкастое колье",
      tag: "шея",
      slot: "neck",
      viewBox: "258 225 124 115"
    },
    {
      id: "wings",
      name: "Крылья нетопыря",
      tag: "спина",
      slot: "back",
      viewBox: "70 215 500 310"
    },
    {
      id: "umbrella",
      name: "Парасоль-паутинка",
      tag: "рука",
      slot: "hand",
      viewBox: "318 170 300 510"
    },
    {
      id: "coffin-bag",
      name: "Гробик-сумочка",
      tag: "рука",
      slot: "hand",
      viewBox: "392 565 176 245"
    }
  ];

  const PETS = [
    {
      id: "bat",
      name: "Графиня",
      tag: "летучая мышь",
      viewBox: "28 648 214 202"
    },
    {
      id: "wolf-pup",
      name: "Полумесяц",
      tag: "волчонок",
      viewBox: "28 648 214 202"
    },
    {
      id: "kitten",
      name: "Ватци",
      tag: "кот-франкенштейн",
      viewBox: "28 648 214 202"
    },
    {
      id: "cobra",
      name: "Гиссетта",
      tag: "кобра",
      viewBox: "28 648 214 202"
    },
    {
      id: "piranha",
      name: "Нептуна",
      tag: "рыбка-пиранья",
      viewBox: "28 648 214 202"
    },
    {
      id: "yeti",
      name: "Шивер",
      tag: "снежный йети",
      viewBox: "28 648 214 202"
    }
  ];

  const SCENES = [
    {
      id: "locker",
      name: "Розовая комната",
      tag: "розовый уют",
      viewBox: "0 110 640 570"
    },
    {
      id: "night",
      name: "Ночь в академии",
      tag: "таинственно",
      viewBox: "0 100 640 570"
    },
    {
      id: "lagoon",
      name: "Лагуна",
      tag: "под водой",
      viewBox: "0 130 640 570"
    },
    {
      id: "egypt",
      name: "Золото Нила",
      tag: "древний Египет",
      viewBox: "0 140 640 560"
    },
    {
      id: "stage",
      name: "Ночная сцена",
      tag: "шоу",
      viewBox: "0 110 640 570"
    }
  ];

  const EMPTY_ACC = { head: null, face: null, neck: null, back: null, hand: null };

  const HEROES = [
    {
      id: "draculaura",
      name: "Дракулаура",
      tag: "Принцесса вампиров",
      short: "вампир · 1600 лет стиля",
      glow: "rgba(255, 111, 181, 0.5)",
      accent: "#ff6fb5",
      preset: {
        hero: "draculaura",
        skin: "#ffe1ee",
        hair: "draculaura-bob",
        top: "corset-heart",
        bottom: "plaid-skirt",
        dress: null,
        shoes: "platform-boots",
        pet: "bat",
        acc: { head: null, face: null, neck: "choker", back: null, hand: null },
        colors: { hair: 1, top: 0, bottom: 0, dress: 0, shoes: 6 },
        scene: "locker"
      }
    },
    {
      id: "clawdeen",
      name: "Клодин Вульф",
      tag: "Королева ночной моды",
      short: "оборотень · когти и кудри",
      glow: "rgba(255, 180, 92, 0.45)",
      accent: "#ffb45c",
      preset: {
        hero: "clawdeen",
        skin: "#b9744e",
        hair: "curly-mane",
        top: "biker-jacket",
        bottom: "leather-shorts",
        dress: null,
        shoes: "stiletto-boots",
        pet: "wolf-pup",
        acc: { head: null, face: null, neck: "fang-necklace", back: null, hand: null },
        colors: { hair: 8, top: 1, bottom: 6, dress: 0, shoes: 1 },
        scene: "night"
      }
    },
    {
      id: "frankie",
      name: "Фрэнки Штейн",
      tag: "Электризующая мода",
      short: "франкенштейн · 15 лет и максимум искр",
      glow: "rgba(102, 255, 204, 0.42)",
      accent: "#63f5c5",
      preset: {
        hero: "frankie",
        skin: "#bcebd7",
        hair: "frankie-bob",
        top: "mesh-top",
        bottom: "plaid-skirt",
        dress: null,
        shoes: "platform-boots",
        pet: "kitten",
        acc: { head: null, face: null, neck: "choker", back: null, hand: null },
        colors: { hair: 1, top: 6, bottom: 1, dress: 0, shoes: 2 },
        scene: "stage"
      }
    },
    {
      id: "cleo",
      name: "Клио де Нил",
      tag: "Дочь фараона",
      short: "мумия · золото и власть",
      glow: "rgba(245, 199, 90, 0.48)",
      accent: "#f5c75a",
      preset: {
        hero: "cleo",
        skin: "#d7a071",
        hair: "cleo-long",
        top: "corset-heart",
        bottom: "pencil-skirt",
        dress: "cleo-gown",
        shoes: "strappy-sandals",
        pet: "cobra",
        acc: { head: "crown", face: null, neck: null, back: null, hand: null },
        colors: { hair: 1, top: 8, bottom: 8, dress: 8, shoes: 8 },
        scene: "egypt"
      }
    },
    {
      id: "lagoona",
      name: "Лагуна Блю",
      tag: "Русалка с характером",
      short: "морской монстр · волны и спорт",
      glow: "rgba(74, 225, 242, 0.46)",
      accent: "#4ae1f2",
      preset: {
        hero: "lagoona",
        skin: "#8bd8ef",
        hair: "lagoona-waves",
        top: "hoodie-crop",
        bottom: "leather-shorts",
        dress: null,
        shoes: "sneakers",
        pet: "piranha",
        acc: { head: null, face: null, neck: null, back: null, hand: null },
        colors: { hair: 3, top: 3, bottom: 0, dress: 0, shoes: 7 },
        scene: "lagoon"
      }
    },
    {
      id: "abbey",
      name: "Эбби Боминейбл",
      tag: "Ледяная принцесса",
      short: "дочь йети · холодна и прекрасна",
      glow: "rgba(153, 214, 255, 0.5)",
      accent: "#8fd4ff",
      preset: {
        hero: "abbey",
        skin: "#c7ebff",
        hair: "abbey-braids",
        top: "fur-bomber",
        bottom: "pencil-skirt",
        dress: null,
        shoes: "knee-boots",
        pet: "yeti",
        acc: { head: null, face: null, neck: null, back: null, hand: null },
        colors: { hair: 3, top: 3, bottom: 7, dress: 0, shoes: 7 },
        scene: "night"
      }
    }
  ];

  const HERO_FACE = {
    draculaura: { feature: "vampire", eye: "#ff4f9f", lip: "#e33c86" },
    clawdeen: { feature: "wolf", eye: "#ffc93d", lip: "#a9295a" },
    frankie: { feature: "frankenstein", eye: "#35cdbf", lip: "#cf3a88" },
    cleo: { feature: "mummy", eye: "#3cc6be", lip: "#c12d68" },
    lagoona: { feature: "sea", eye: "#ffd257", lip: "#2e8fc2" },
    abbey: { feature: "ice", eye: "#8b73ff", lip: "#de5598" }
  };

  const TIPS = [
    "Совет: начни с героини, а потом добавь характера аксессуарами.",
    "Совет: цвет одной вещи можно повторить в другой — образ сразу станет цельным.",
    "Совет: нажми на выбранную вещь ещё раз, чтобы снять её.",
    "Совет: платье заменяет верх и низ. Сними его — и они вернутся!",
    "Совет: аксессуары можно комбинировать: корона, крылья и сумочка — почему бы и нет?",
    "Совет: не понравился образ? Нажми на кубик — получишь новый случайный лук.",
    "Совет: питомцы тоже любят наряды — загляни во вкладку «Питомцы» и выбери любимца.",
    "Совет: сохраняй лучшие образы в коллекцию и возвращайся к ним в любой момент."
  ];

  const CATEGORY_ITEMS = {
    heroes: HEROES,
    hair: HAIR,
    top: TOPS,
    bottom: BOTTOMS,
    dress: DRESSES,
    shoes: SHOES,
    accessories: ACCESSORIES,
    pets: PETS,
    scene: SCENES
  };

  function findItem(category, id) {
    const list = CATEGORY_ITEMS[category] || [];
    return list.find((item) => item.id === id) || null;
  }

  function clonePreset(heroId) {
    const hero = HEROES.find((h) => h.id === heroId) || HEROES[0];
    const p = hero.preset;
    return {
      hero: p.hero,
      skin: p.skin,
      hair: p.hair,
      top: p.top,
      bottom: p.bottom,
      dress: p.dress,
      shoes: p.shoes,
      pet: p.pet || null,
      acc: Object.assign({}, p.acc),
      colors: Object.assign({}, p.colors),
      scene: p.scene,
      customized: false
    };
  }

  function defaultState() {
    return clonePreset("draculaura");
  }

  window.MHData = {
    CLOTH_PALETTE,
    HAIR_PALETTE,
    SKIN_PALETTE,
    CATEGORIES,
    CATEGORY_ITEMS,
    HEROES,
    HERO_FACE,
    HAIR,
    TOPS,
    BOTTOMS,
    DRESSES,
    SHOES,
    ACCESSORIES,
    PETS,
    SCENES,
    EMPTY_ACC,
    TIPS,
    findItem,
    clonePreset,
    defaultState
  };
})();

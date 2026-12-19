/* ==========================================================================
   МОДУЛЬ 1: SVG_ASSETS — ИКОНКИ ИНТЕРФЕЙСА, ИЛЛЮСТРАЦИИ И КАРТЫ МИРА 2026
   ========================================================================== */
const SVG_ASSETS = {
  _uid: 0,
  nextId(prefix) {
    this._uid += 1;
    return `${prefix}-${this._uid}`;
  },

  ui(name, extraClass = '') {
    const cls = `ui-icon ${extraClass}`.trim();
    const paths = {
      star: '<polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5" fill="currentColor" opacity="0.18"/><polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5"/>',
      clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
      map: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
      soundOn: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
      soundOff: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',
      reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/>',
      lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
      unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7"/>',
      alert: '<path d="M10.3 3.6 1.8 18.2A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.8L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
      play: '<polygon points="6 4 20 12 6 20 6 4" fill="currentColor" opacity="0.2"/><polygon points="6 4 20 12 6 20 6 4"/>',
      arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      checkCircle: '<circle cx="12" cy="12" r="9"/><polyline points="8.5 12.5 11 15 16 9.5"/>',
      xCircle: '<circle cx="12" cy="12" r="9"/><line x1="9.5" y1="9.5" x2="14.5" y2="14.5"/><line x1="14.5" y1="9.5" x2="9.5" y2="14.5"/>',
      close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
      bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.3 1 2.3h6c0-1 .3-1.7 1-2.3A7 7 0 0 0 12 2z"/>',
      chat: '<path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
      tree: '<polygon points="12 2 5 11 9 11 4 18 20 18 15 11 19 11 12 2"/><line x1="12" y1="18" x2="12" y2="22"/>',
      spark: '<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z"/>',
      trophy: '<path d="M6 9H4a2 2 0 0 1-2-2V5h4"/><path d="M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 4h12v6a6 6 0 0 1-12 0V4z"/><line x1="12" y1="16" x2="12" y2="20"/><line x1="8" y1="20" x2="16" y2="20"/>',
      award: '<circle cx="12" cy="9" r="6"/><polyline points="8.5 14 7 22 12 19 17 22 15.5 14"/>',
      compass: '<circle cx="12" cy="12" r="9"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/>',
      key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
      cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="2" x2="9" y2="5"/><line x1="15" y1="2" x2="15" y2="5"/><line x1="9" y1="19" x2="9" y2="22"/><line x1="15" y1="19" x2="15" y2="22"/>',
      globe: '<circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>'
    };
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
  },

  grinchAvatarImg() {
    return `
      <picture>
        <source srcset="assets/grinch-avatar.webp" type="image/webp">
        <img src="assets/grinch-avatar.jpg" width="256" height="256" alt="Гринч" decoding="async">
      </picture>
    `;
  },

  grinchHeroImg() {
    return `
      <picture>
        <source srcset="assets/grinch-hero.webp" type="image/webp">
        <img class="grinch-art-img" src="assets/grinch-hero.jpg" width="750" height="1000" alt="Гринч в новогоднем костюме с похищенным золотым ключом и планшетом" decoding="async">
      </picture>
    `;
  },

  startBackdrop() {
    const skyId = this.nextId('start-sky');
    const auroraA = this.nextId('aurora-a');
    const auroraB = this.nextId('aurora-b');
    const sunId = this.nextId('start-sun');
    const farMtn = this.nextId('far-mtn');
    const midHill = this.nextId('mid-hill');
    return `
      <svg class="start-backdrop-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${skyId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#b9def4"/>
            <stop offset="38%" stop-color="#d8eefb"/>
            <stop offset="72%" stop-color="#eff7fc"/>
            <stop offset="100%" stop-color="#fbf8f1"/>
          </linearGradient>
          <radialGradient id="${sunId}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.98"/>
            <stop offset="45%" stop-color="#fff0b8" stop-opacity="0.52"/>
            <stop offset="100%" stop-color="#fff0b8" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${auroraA}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#7cdbb9" stop-opacity="0"/>
            <stop offset="28%" stop-color="#8ee5c6" stop-opacity="0.32"/>
            <stop offset="62%" stop-color="#9ddaf9" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#f7de8b" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="${auroraB}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#f9e297" stop-opacity="0"/>
            <stop offset="42%" stop-color="#a2e8d0" stop-opacity="0.24"/>
            <stop offset="78%" stop-color="#a9dcfa" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#a9dcfa" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="${farMtn}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#c3dfef"/>
            <stop offset="100%" stop-color="#e3f1f9"/>
          </linearGradient>
          <linearGradient id="${midHill}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#eef7fc"/>
            <stop offset="100%" stop-color="#ffffff"/>
          </linearGradient>
        </defs>

        <!-- Светлое зимнее небо -->
        <rect width="1600" height="900" fill="url(#${skyId})"/>

        <!-- Нежные пастельные волны северного сияния -->
        <g class="anim-aurora">
          <path d="M-120 190 Q240 60 640 165 T1360 115 T1760 175 L1760 290 Q1380 220 980 280 T240 245 T-120 295 Z" fill="url(#${auroraA})"/>
          <path d="M-100 250 Q310 135 760 230 T1520 155 T1780 235 L1780 340 Q1380 290 920 330 T240 310 T-100 350 Z" fill="url(#${auroraB})"/>
        </g>

        <!-- Зимнее солнце-ореол справа (за Гринчем) -->
        <g class="plx-far">
          <circle cx="1180" cy="245" r="240" fill="url(#${sunId})"/>
          <circle cx="1180" cy="245" r="96" fill="#fffbe8" opacity="0.72"/>
          <circle cx="1180" cy="245" r="56" fill="#ffffff" opacity="0.92"/>
        </g>

        <!-- Мерцающие звёздочки в верхнем небе -->
        <g class="sky-stars" fill="#ffffff">
          <path class="twinkle-star" d="M180 120 L184 134 L198 138 L184 142 L180 156 L176 142 L162 138 L176 134 Z" opacity="0.88"/>
          <path class="twinkle-star d1" d="M465 92 L468 102 L478 105 L468 108 L465 118 L462 108 L452 105 L462 102 Z" fill="#fff3c4" opacity="0.9"/>
          <path class="twinkle-star d2" d="M775 118 L779 130 L791 134 L779 138 L775 150 L771 138 L759 134 L771 130 Z" opacity="0.85"/>
          <path class="twinkle-star d3" d="M1015 88 L1018 98 L1028 101 L1018 104 L1015 114 L1012 104 L1002 101 L1012 98 Z" fill="#fff3c4" opacity="0.92"/>
          <path class="twinkle-star d1" d="M1445 128 L1449 140 L1461 144 L1449 148 L1445 160 L1441 148 L1429 144 L1441 140 Z" opacity="0.85"/>
          <path class="twinkle-star d2" d="M1325 84 L1328 93 L1337 96 L1328 99 L1325 108 L1322 99 L1313 96 L1322 93 Z" fill="#fff3c4" opacity="0.86"/>
          <circle class="twinkle-star d3" cx="315" cy="175" r="3.5" opacity="0.72"/>
          <circle class="twinkle-star" cx="635" cy="162" r="3" opacity="0.65"/>
          <circle class="twinkle-star d2" cx="890" cy="182" r="3.2" opacity="0.75"/>
          <circle class="twinkle-star d1" cx="1515" cy="215" r="3.5" opacity="0.68"/>
        </g>

        <!-- Пролетающие по небу сани с упряжкой (силуэт) -->
        <g class="anim-sleigh-fly" opacity="0.34">
          <path d="M-95 16 Q-55 12 -18 4" stroke="#f0c455" stroke-width="2.4" stroke-dasharray="4 6" stroke-linecap="round" fill="none"/>
          <g fill="#2d5f7d" stroke="#2d5f7d" stroke-linejoin="round" stroke-linecap="round">
            <path d="M-14 2 C-10 8 6 10 16 10 L18 5 L2 4 L0 -2 Z"/>
            <circle cx="-1" cy="-6" r="4"/>
            <path d="M-16 12 Q2 16 20 12" fill="none" stroke-width="2.2"/>
            <line x1="16" y1="6" x2="36" y2="2" stroke-width="1.2"/>
            <ellipse cx="44" cy="2" rx="7.5" ry="3.6"/>
            <circle cx="53" cy="-2" r="2.6"/>
            <path d="M53 -4 L56 -9 M52 -4 L50 -8" stroke-width="1.2"/>
            <line x1="40" y1="5" x2="38" y2="11" stroke-width="1.4"/>
            <line x1="48" y1="5" x2="50" y2="11" stroke-width="1.4"/>
            <line x1="51" y1="1" x2="66" y2="-1" stroke-width="1.1"/>
            <ellipse cx="74" cy="-1" rx="7" ry="3.3"/>
            <circle cx="82" cy="-5" r="2.4"/>
            <path d="M82 -7 L85 -12 M81 -7 L79 -11" stroke-width="1.1"/>
            <line x1="70" y1="2" x2="68" y2="8" stroke-width="1.3"/>
            <line x1="78" y1="2" x2="80" y2="8" stroke-width="1.3"/>
          </g>
        </g>

        <!-- Мягкие облака -->
        <g class="anim-cloud" fill="#ffffff" opacity="0.78">
          <ellipse cx="215" cy="145" rx="88" ry="22"/>
          <ellipse cx="272" cy="132" rx="58" ry="18"/>
          <ellipse cx="160" cy="150" rx="46" ry="14"/>
        </g>
        <g class="anim-cloud-slow" fill="#ffffff" opacity="0.68">
          <ellipse cx="920" cy="128" rx="96" ry="23"/>
          <ellipse cx="985" cy="116" rx="56" ry="18"/>
          <ellipse cx="1410" cy="168" rx="74" ry="18"/>
          <ellipse cx="1460" cy="158" rx="44" ry="14"/>
        </g>

        <!-- Дальние заснеженные горы -->
        <g class="plx-far">
          <path d="M-60 660 L110 430 L270 595 L465 360 L675 595 L875 345 L1075 565 L1290 330 L1495 520 L1660 390 L1660 900 L-60 900 Z" fill="url(#${farMtn})"/>
          <path d="M465 360 L542 448 L496 462 L468 428 L428 468 L390 448 Z" fill="#ffffff" opacity="0.76"/>
          <path d="M875 345 L958 438 L912 454 L878 418 L836 462 L795 438 Z" fill="#ffffff" opacity="0.78"/>
          <path d="M1290 330 L1375 426 L1330 440 L1292 404 L1248 446 L1206 422 Z" fill="#ffffff" opacity="0.82"/>
          <path d="M110 430 L170 498 L138 506 L112 480 L84 510 L54 494 Z" fill="#ffffff" opacity="0.68"/>
        </g>

        <!-- Средний план: холмы и уютная мастерская с дымком -->
        <g class="plx-mid">
          <path d="M-60 675 Q320 560 760 645 Q1180 725 1660 570 L1660 900 L-60 900 Z" fill="#e5f2f9"/>

          <!-- Домик мастерской по центру-справа -->
          <g transform="translate(835, 535) scale(0.88)">
            <circle class="anim-smoke-1" cx="76" cy="-6" r="9" fill="#ffffff" opacity="0.78"/>
            <circle class="anim-smoke-2" cx="84" cy="-18" r="11" fill="#ffffff" opacity="0.62"/>
            <rect x="68" y="4" width="14" height="24" rx="2" fill="#a8413b"/>
            <rect x="10" y="34" width="84" height="54" rx="5" fill="#d6584f" stroke="#992d27" stroke-width="2"/>
            <polygon points="-2,38 52,0 106,38" fill="#19633c" stroke="#114629" stroke-width="2" stroke-linejoin="round"/>
            <path d="M-2 38 Q26 45 52 34 Q78 45 106 38" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
            <rect x="20" y="48" width="18" height="18" rx="3" fill="#ffe184" stroke="#992d27" stroke-width="2"/>
            <rect x="66" y="48" width="18" height="18" rx="3" fill="#ffe184" stroke="#992d27" stroke-width="2"/>
            <rect x="44" y="56" width="16" height="32" rx="3" fill="#7c3e1b"/>
          </g>

          <!-- Маленький домик слева вдали -->
          <g transform="translate(65, 560) scale(0.68)" opacity="0.88">
            <circle class="anim-smoke-2" cx="62" cy="-4" r="7" fill="#ffffff" opacity="0.65"/>
            <rect x="54" y="6" width="12" height="20" rx="2" fill="#9a3a35"/>
            <rect x="12" y="30" width="72" height="44" rx="4" fill="#c94f47" stroke="#8e2c26" stroke-width="2"/>
            <polygon points="2,34 48,2 94,34" fill="#1f6e43" stroke="#134b2c" stroke-width="2" stroke-linejoin="round"/>
            <path d="M2 34 Q26 40 48 31 Q72 40 94 34" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
            <rect x="22" y="42" width="15" height="15" rx="2.5" fill="#ffe184" stroke="#8e2c26" stroke-width="1.8"/>
            <rect x="58" y="42" width="15" height="15" rx="2.5" fill="#ffe184" stroke="#8e2c26" stroke-width="1.8"/>
          </g>
        </g>

        <!-- Передний план: пушистые сугробы и ёлки по краям -->
        <g class="plx-near">
          <path d="M-60 740 Q380 655 820 725 Q1240 788 1660 665 L1660 900 L-60 900 Z" fill="url(#${midHill})"/>

          <!-- Ёлки слева -->
          <g transform="translate(26, 560)">
            <polygon points="44,0 8,92 80,92" fill="#1f7045"/>
            <polygon points="44,34 0,145 88,145" fill="#175a36"/>
            <path d="M26 42 Q44 52 62 42" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.88"/>
            <path d="M16 92 Q44 104 72 92" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.82"/>
          </g>
          <g transform="translate(112, 622) scale(0.72)" opacity="0.82">
            <polygon points="44,0 8,92 80,92" fill="#2d8356"/>
            <polygon points="44,34 0,145 88,145" fill="#216a43"/>
            <path d="M24 44 Q44 54 64 44" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
          </g>

          <!-- Ёлки справа -->
          <g transform="translate(1456, 540)">
            <polygon points="48,0 10,98 86,98" fill="#1e6f44"/>
            <polygon points="48,38 2,158 94,158" fill="#155633"/>
            <path d="M28 45 Q48 56 68 45" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.88"/>
            <path d="M18 98 Q48 111 78 98" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.82"/>
            <circle cx="34" cy="118" r="4" fill="#e6a825"/>
            <circle cx="62" cy="84" r="3.6" fill="#d9383a"/>
          </g>
          <g transform="translate(1390, 610) scale(0.7)" opacity="0.82">
            <polygon points="44,0 8,92 80,92" fill="#2d8356"/>
            <polygon points="44,34 0,145 88,145" fill="#216a43"/>
            <path d="M24 44 Q44 54 64 44" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
          </g>

          <path d="M-60 795 Q420 735 880 790 Q1280 835 1660 755 L1660 900 L-60 900 Z" fill="#ffffff"/>
        </g>
      </svg>
    `;
  },

  giftBox(boxFill, boxStroke, lidFill, ribbonFill, bowStroke) {
    return `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="10" y="24" width="44" height="32" rx="5" fill="${boxFill}" stroke="${boxStroke}" stroke-width="2.2"/>
      <rect x="7" y="18" width="50" height="10" rx="3" fill="${lidFill}" stroke="${boxStroke}" stroke-width="2.2"/>
      <rect x="28" y="18" width="8" height="38" fill="${ribbonFill}"/>
      <rect x="10" y="35" width="44" height="7" fill="${ribbonFill}"/>
      <path d="M32 18 C22 5 14 14 24 18 M32 18 C42 5 50 14 40 18" stroke="${bowStroke}" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    </svg>`;
  },

  matrixItem(kind, color) {
    const pal = {
      red: { main: '#d9383a', dark: '#991b1b', accent: '#c62828' },
      blue: { main: '#2980b9', dark: '#1b547a', accent: '#226b96' },
      gold: { main: '#e6a825', dark: '#9e660c', accent: '#d9951f' }
    }[color];

    if (kind === 'gift') {
      return this.giftBox(pal.main, pal.dark, pal.accent, '#ffffff', '#ffffff');
    }
    if (kind === 'tree') {
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="27" y="48" width="10" height="10" rx="2" fill="#8b4d1f"/>
        <polygon points="32,10 14,33 50,33" fill="#21834b" stroke="#135030" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="32,21 10,49 54,49" fill="#19633c" stroke="#135030" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="32" cy="9" r="5" fill="${pal.main}" stroke="${pal.dark}" stroke-width="1.6"/>
        <circle cx="24" cy="29" r="4.2" fill="${pal.main}" stroke="#ffffff" stroke-width="1.2"/>
        <circle cx="40" cy="38" r="4.2" fill="${pal.main}" stroke="#ffffff" stroke-width="1.2"/>
        <circle cx="25" cy="43" r="4.2" fill="${pal.main}" stroke="#ffffff" stroke-width="1.2"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="44" r="14" fill="#ffffff" stroke="#9ab8cc" stroke-width="2.2"/>
      <circle cx="32" cy="24" r="10" fill="#ffffff" stroke="#9ab8cc" stroke-width="2.2"/>
      <rect x="21" y="9" width="22" height="7" rx="2.5" fill="${pal.main}" stroke="${pal.dark}" stroke-width="1.5"/>
      <circle cx="28" cy="22" r="1.9" fill="#182a22"/>
      <circle cx="36" cy="22" r="1.9" fill="#182a22"/>
      <polygon points="32,24 42,27 32,28.5" fill="#e67e22"/>
      <rect x="20" y="31" width="24" height="5.5" rx="2.5" fill="${pal.main}" stroke="${pal.dark}" stroke-width="1.2"/>
      <rect x="37" y="34" width="5" height="10" rx="2" fill="${pal.main}"/>
      <circle cx="32" cy="42" r="2" fill="#182a22"/>
      <circle cx="32" cy="48" r="2" fill="#182a22"/>
    </svg>`;
  },

  item(id) {
    const icons = {
      gift_red_gold: this.giftBox('#d9383a', '#991b1b', '#c62828', '#f3ba2f', '#d9951f'),
      gift_green_gold: this.giftBox('#1e7a48', '#114d2c', '#166238', '#f3ba2f', '#d9951f'),
      gift_blue_gold: this.giftBox('#2980b9', '#1b547a', '#226b96', '#f3ba2f', '#d9951f'),
      gift_purple_gold: this.giftBox('#8e4ec6', '#5b2c86', '#7739ad', '#f3ba2f', '#d9951f'),
      gift_red_ice: this.giftBox('#d9383a', '#991b1b', '#c62828', '#7dd3fc', '#0284c7'),
      gift_blue_pink: this.giftBox('#2980b9', '#1b547a', '#226b96', '#f472b6', '#db2777'),
      gift_green_red: this.giftBox('#1e7a48', '#114d2c', '#166238', '#ef4444', '#b91c1c'),
      gift_red: this.giftBox('#d9383a', '#991b1b', '#c62828', '#f3ba2f', '#d9951f'),
      gift_gold: this.giftBox('#e6a825', '#9e660c', '#d9951f', '#c83232', '#c83232'),
      tree: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="27" y="48" width="10" height="10" rx="2" fill="#8b4d1f"/><polygon points="32,10 14,33 50,33" fill="#21834b" stroke="#135030" stroke-width="2" stroke-linejoin="round"/><polygon points="32,21 10,49 54,49" fill="#19633c" stroke="#135030" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="9" r="4.5" fill="#f0b429" stroke="#9e660c" stroke-width="1.5"/><circle cx="25" cy="28" r="3" fill="#d9383a"/><circle cx="39" cy="37" r="3" fill="#3b97d3"/><circle cx="26" cy="43" r="3" fill="#f0b429"/></svg>`,
      snowman: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="44" r="14" fill="#ffffff" stroke="#9ab8cc" stroke-width="2.2"/><circle cx="32" cy="24" r="10" fill="#ffffff" stroke="#9ab8cc" stroke-width="2.2"/><rect x="22" y="10" width="20" height="6" rx="2" fill="#c83232"/><circle cx="28" cy="22" r="1.9" fill="#182a22"/><circle cx="36" cy="22" r="1.9" fill="#182a22"/><polygon points="32,24 42,27 32,28.5" fill="#e67e22"/><rect x="22" y="31" width="20" height="4.5" rx="2" fill="#c83232"/><circle cx="32" cy="40" r="2" fill="#182a22"/><circle cx="32" cy="47" r="2" fill="#182a22"/></svg>`,
      snowflake: `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2980b9" stroke-width="3.5" stroke-linecap="round"><line x1="32" y1="8" x2="32" y2="56"/><line x1="8" y1="32" x2="56" y2="32"/><line x1="15" y1="15" x2="49" y2="49"/><line x1="49" y1="15" x2="15" y2="49"/><polyline points="26,14 32,20 38,14" fill="none"/><polyline points="26,50 32,44 38,50" fill="none"/><polyline points="14,26 20,32 14,38" fill="none"/><polyline points="50,26 44,32 50,38" fill="none"/></g><circle cx="32" cy="32" r="5" fill="#d9eefb" stroke="#2980b9" stroke-width="2"/></svg>`,
      deer: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 22 L14 10 M18 16 L24 12 M42 22 L50 10 M46 16 L40 12" stroke="#8b4d1f" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="32" cy="38" rx="15" ry="16" fill="#b76e2a" stroke="#7c4414" stroke-width="2"/><circle cx="26" cy="34" r="2.4" fill="#182a22"/><circle cx="38" cy="34" r="2.4" fill="#182a22"/><circle cx="32" cy="43" r="4.5" fill="#c83232"/></svg>`,
      sock: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M24 12 H44 V36 C44 46 36 54 24 54 C16 54 14 48 16 42 C18 37 24 36 24 32 Z" fill="#d9383a" stroke="#991b1b" stroke-width="2"/><rect x="21" y="10" width="26" height="9" rx="4" fill="#ffffff" stroke="#c5baa8" stroke-width="2"/><path d="M20 46 Q24 52 30 48" stroke="#f0b429" stroke-width="3" fill="none"/></svg>`,
      bell: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 12 C20 12 16 24 14 42 H50 C48 24 44 12 32 12 Z" fill="#e6a825" stroke="#9e660c" stroke-width="2"/><circle cx="32" cy="48" r="5" fill="#b57610"/><rect x="11" y="40" width="42" height="5" rx="2.5" fill="#f3c14b" stroke="#9e660c" stroke-width="1.5"/><circle cx="32" cy="10" r="3.5" fill="#c83232"/></svg>`,
      mitten: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 24 C22 14 42 14 42 24 V44 H22 Z" fill="#2a7db0" stroke="#1b547a" stroke-width="2"/><path d="M42 32 C50 28 52 36 44 40 Z" fill="#2a7db0" stroke="#1b547a" stroke-width="2"/><rect x="19" y="42" width="26" height="9" rx="4" fill="#ffffff" stroke="#b7cad6" stroke-width="2"/></svg>`,
      star: `<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,8 39,24 56,26 43,38 47,55 32,46 17,55 21,38 8,26 25,24" fill="#f0b429" stroke="#b57610" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
      candle: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="24" y="26" width="16" height="28" rx="3" fill="#d9383a" stroke="#991b1b" stroke-width="2"/><path d="M32 10 C27 17 27 23 32 25 C37 23 37 17 32 10 Z" fill="#f0b429" stroke="#b57610" stroke-width="1.5"/><rect x="19" y="51" width="26" height="6" rx="3" fill="#d7cfc2" stroke="#9b8f7d" stroke-width="1.8"/></svg>`,
      sleigh: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 46 H50 C55 46 57 41 53 38" stroke="#b57610" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 26 H44 V40 H16 Z" fill="#c62828" stroke="#8f1e1e" stroke-width="2"/><path d="M14 26 L20 38 H46 L48 26" fill="#d9383a" stroke="#8f1e1e" stroke-width="2" stroke-linejoin="round"/></svg>`,
      house: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="14" y="28" width="36" height="26" rx="3" fill="#d9534f" stroke="#8f1e1e" stroke-width="2"/><polygon points="8,30 32,10 56,30" fill="#19633c" stroke="#104428" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="38" width="12" height="16" rx="2" fill="#ffe082" stroke="#8f1e1e" stroke-width="1.8"/></svg>`,
      loc_gate: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 54 V26 C14 14 50 14 50 26 V54" fill="none" stroke="#19633c" stroke-width="6" stroke-linecap="round"/><rect x="10" y="50" width="12" height="6" rx="2" fill="#8b4d1f"/><rect x="42" y="50" width="12" height="6" rx="2" fill="#8b4d1f"/><circle cx="32" cy="18" r="5" fill="#f0b429" stroke="#9e660c" stroke-width="1.6"/><path d="M24 38 L30 44 L42 31" fill="none" stroke="#226b96" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      loc_factory: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="42" y="10" width="10" height="22" rx="2" fill="#991b1b"/><rect x="10" y="26" width="44" height="28" rx="4" fill="#d9383a" stroke="#8f1e1e" stroke-width="2"/><polygon points="8,28 24,16 40,28" fill="#19633c" stroke="#104428" stroke-width="2"/><rect x="18" y="34" width="10" height="10" rx="2" fill="#ffe082"/><rect x="34" y="34" width="12" height="20" rx="2" fill="#f0b429"/></svg>`,
      loc_tower: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8 L50 16 V32 C50 45 42 53 32 57 C22 53 14 45 14 32 V16 Z" fill="#eaf4fb" stroke="#206b96" stroke-width="3" stroke-linejoin="round"/><path d="M25 32 L30 37 L40 26" fill="none" stroke="#19633c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      loc_observatory: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 42 C16 22 48 22 48 42 Z" fill="#f3e9d2" stroke="#9e660c" stroke-width="2.4"/><rect x="12" y="42" width="40" height="12" rx="3" fill="#206b96" stroke="#154a69" stroke-width="2"/><line x1="36" y1="26" x2="52" y2="12" stroke="#172a22" stroke-width="4.5" stroke-linecap="round"/><circle cx="52" cy="12" r="3" fill="#f0b429"/></svg>`
    };
    return icons[id] || icons.star;
  },

  overworldLandscape(completedStages) {
    const skyId = this.nextId('ow-sky');
    const riverId = this.nextId('ow-river');
    const t1 = completedStages[0] ? 'map-trail-done' : 'map-trail-locked';
    const t2 = completedStages[1] ? 'map-trail-done' : 'map-trail-locked';
    const t3 = completedStages[2] ? 'map-trail-done' : 'map-trail-locked';
    const t4 = completedStages[3] ? 'map-trail-done' : 'map-trail-locked';

    return `
      <svg class="overworld-svg" viewBox="0 0 960 470" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${skyId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#cde7f7"/>
            <stop offset="52%" stop-color="#eaf6fc"/>
            <stop offset="100%" stop-color="#f6f3ec"/>
          </linearGradient>
          <linearGradient id="${riverId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#9ad0ec"/>
            <stop offset="100%" stop-color="#c3e6f7"/>
          </linearGradient>
        </defs>

        <rect width="960" height="470" fill="url(#${skyId})"/>
        <circle cx="820" cy="64" r="32" fill="#fff7da"/>
        <g class="anim-cloud" fill="#ffffff" opacity="0.72">
          <ellipse cx="170" cy="58" rx="56" ry="15"/>
          <ellipse cx="212" cy="52" rx="34" ry="12"/>
          <ellipse cx="520" cy="48" rx="64" ry="16"/>
        </g>

        <path d="M-10 240 L100 105 L205 198 L335 88 L470 194 L620 76 L765 180 L880 94 L980 205 L980 470 L-10 470 Z" fill="#d9ecf6"/>
        <path d="M335 88 L374 134 L348 139 L335 123 L318 142 L296 130 Z" fill="#ffffff" opacity="0.8"/>
        <path d="M620 76 L662 126 L634 132 L620 116 L600 136 L576 122 Z" fill="#ffffff" opacity="0.8"/>

        <path d="M-10 270 Q210 175 450 232 Q710 290 980 180 L980 470 L-10 470 Z" fill="#edf6fa"/>
        <path d="M-10 345 Q260 250 530 330 Q760 390 980 280 L980 470 L-10 470 Z" fill="#ffffff"/>

        <path d="M430 226 C400 282 475 316 445 375 C425 415 390 445 368 470 L416 470 C442 440 474 410 492 368 C518 308 446 276 462 232 Z" fill="url(#${riverId})" opacity="0.85"/>
        <g transform="translate(448, 252) rotate(24)">
          <rect x="-24" y="-8" width="48" height="16" rx="4" fill="#a86a34" stroke="#6f4118" stroke-width="2"/>
          <line x1="-14" y1="-8" x2="-14" y2="8" stroke="#6f4118" stroke-width="1.5"/>
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#6f4118" stroke-width="1.5"/>
          <line x1="14" y1="-8" x2="14" y2="8" stroke="#6f4118" stroke-width="1.5"/>
        </g>

        <g fill="#257a4a">
          <polygon points="62,250 44,296 80,296"/>
          <polygon points="88,266 72,306 104,306"/>
          <polygon points="248,308 232,350 264,350"/>
          <polygon points="274,322 260,358 288,358"/>
          <polygon points="392,158 378,194 406,194"/>
          <polygon points="602,216 586,258 618,258"/>
          <polygon points="628,228 614,264 642,264"/>
          <polygon points="888,162 872,206 904,206"/>
          <polygon points="914,178 900,214 928,214"/>
          <polygon points="782,366 766,408 798,408"/>
        </g>

        <path d="M144 324 Q225 224 326 210" stroke="#ffffff" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M326 210 Q426 212 528 304" stroke="#ffffff" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M528 304 Q616 286 692 184" stroke="#ffffff" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M692 184 Q788 188 844 294" stroke="#ffffff" stroke-width="14" fill="none" stroke-linecap="round"/>

        <path d="M144 324 Q225 224 326 210" class="${t1}"/>
        <path d="M326 210 Q426 212 528 304" class="${t2}"/>
        <path d="M528 304 Q616 286 692 184" class="${t3}"/>
        <path d="M692 184 Q788 188 844 294" class="${t4}"/>

        <g transform="translate(56, 420)" opacity="0.65">
          <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#a6c4d6" stroke-width="1.5"/>
          <polygon points="0,-16 4,-2 0,2 -4,-2" fill="#c62f2f"/>
          <polygon points="0,16 4,2 0,-2 -4,2" fill="#206b96"/>
          <text x="0" y="-26" text-anchor="middle" fill="#206b96" font-family="Nunito, sans-serif" font-size="10" font-weight="900">С</text>
        </g>
      </svg>
    `;
  },

  deliveryMap() {
    const bgId = this.nextId('map-bg');
    const auroraId = this.nextId('map-aur');
    return `
      <svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Новогодний атлас доставки подарков Деда Мороза: статус ONLINE">
        <defs>
          <linearGradient id="${bgId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#d4ecf8"/>
            <stop offset="100%" stop-color="#e8f6ef"/>
          </linearGradient>
          <linearGradient id="${auroraId}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#9be0bc" stop-opacity="0"/>
            <stop offset="50%" stop-color="#87d8ae" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#f4cb66" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="760" height="310" fill="url(#${bgId})"/>
        <path d="M80 34 Q280 8 460 44 Q610 70 720 26 L720 68 Q590 102 440 76 Q260 46 80 72 Z" fill="url(#${auroraId})"/>
        <g stroke="#bddae8" stroke-width="1">
          <line x1="0" y1="78" x2="760" y2="78"/><line x1="0" y1="155" x2="760" y2="155"/><line x1="0" y1="232" x2="760" y2="232"/>
          <line x1="152" y1="0" x2="152" y2="310"/><line x1="304" y1="0" x2="304" y2="310"/><line x1="456" y1="0" x2="456" y2="310"/><line x1="608" y1="0" x2="608" y2="310"/>
        </g>
        <path d="M54 118 Q106 86 196 102 Q242 132 222 192 Q156 226 88 202 Q48 168 54 118 Z" fill="#ffffff" stroke="#8ec4a4" stroke-width="2.2"/>
        <path d="M266 96 Q374 64 522 98 Q568 154 514 222 Q396 248 286 206 Q244 156 266 96 Z" fill="#ffffff" stroke="#8ec4a4" stroke-width="2.2"/>
        <path d="M566 134 Q640 102 710 144 Q716 212 640 226 Q574 216 566 134 Z" fill="#ffffff" stroke="#8ec4a4" stroke-width="2.2"/>
        <g fill="#2a8251" opacity="0.55">
          <polygon points="104,132 96,148 112,148"/>
          <polygon points="184,174 176,190 192,190"/>
          <polygon points="326,128 318,144 334,144"/>
          <polygon points="444,184 436,200 452,200"/>
          <polygon points="668,162 660,178 676,178"/>
        </g>
        <g fill="#dbeaf2">
          <polygon points="402,126 382,152 422,152"/>
          <polygon points="424,134 408,154 440,154"/>
        </g>
        <g fill="none" stroke="#c98614" stroke-width="3.2" stroke-linecap="round">
          <path class="route-line" d="M380 48 Q242 74 148 156"/>
          <path class="route-line" d="M380 48 Q336 106 346 164"/>
          <path class="route-line" d="M380 48 Q458 84 476 154"/>
          <path class="route-line" d="M380 48 Q556 64 632 178"/>
        </g>
        <g>
          <polygon points="380,31 384.5,41 395,42 387,49 389.5,59 380,53.5 370.5,59 373,49 365,42 375.5,41" fill="#f0b429" stroke="#9e660c" stroke-width="1.6"/>
          <text x="380" y="22" text-anchor="middle" fill="#19633c" font-family="Nunito, sans-serif" font-size="12.5" font-weight="900">МАСТЕРСКАЯ ДЕДА МОРОЗА</text>

          <circle cx="148" cy="156" r="6.5" fill="#c83232" stroke="#ffffff" stroke-width="2"/>
          <text x="148" y="176" text-anchor="middle" fill="#172a22" font-family="Nunito, sans-serif" font-size="11.5" font-weight="800">Москва</text>

          <circle cx="346" cy="164" r="6.5" fill="#c83232" stroke="#ffffff" stroke-width="2"/>
          <text x="346" y="184" text-anchor="middle" fill="#172a22" font-family="Nunito, sans-serif" font-size="11.5" font-weight="800">Урал</text>

          <circle cx="476" cy="154" r="6.5" fill="#c83232" stroke="#ffffff" stroke-width="2"/>
          <text x="476" y="174" text-anchor="middle" fill="#172a22" font-family="Nunito, sans-serif" font-size="11.5" font-weight="800">Сибирь</text>

          <circle cx="632" cy="178" r="6.5" fill="#c83232" stroke="#ffffff" stroke-width="2"/>
          <text x="632" y="198" text-anchor="middle" fill="#172a22" font-family="Nunito, sans-serif" font-size="11.5" font-weight="800">Восток</text>
        </g>
        <rect x="20" y="256" width="204" height="34" rx="10" fill="#ffffff" stroke="#8ec4a4" stroke-width="1.6"/>
        <circle cx="38" cy="273" r="5" fill="#19633c"/>
        <text x="52" y="278" fill="#19633c" font-family="Nunito, sans-serif" font-size="13.5" font-weight="900">ДОСТАВКА: ONLINE</text>

        <g transform="translate(716, 268)" opacity="0.72">
          <circle cx="0" cy="0" r="19" fill="#ffffff" stroke="#9fc3d6" stroke-width="1.5"/>
          <polygon points="0,-13 3.5,-2 0,1.5 -3.5,-2" fill="#c62f2f"/>
          <polygon points="0,13 3.5,2 0,-1.5 -3.5,2" fill="#206b96"/>
        </g>
      </svg>
    `;
  }
};

/* ==========================================================================
   МОДУЛЬ 2: GAME_DATA — ЗАДАНИЯ, НАСТРОЙКИ ТАЙМЕРА ПОДСКАЗОК И РЕПЛИКИ ГРИНЧА
   ========================================================================== */
const GAME_DATA = {
  codeMaskKey: 93,
  finalCodeHash: 595598374,
  hintUnlockSeconds: 60,
  hintPenalty: 20,
  mistakePenalty: 15,
  minTaskReward: 20,
  alphabet: [
    'А','Б','В','Г','Д','Е','Ж','З',
    'И','Й','К','Л','М','Н','О','П',
    'Р','С','Т','У','Ф','Х','Ц','Ч',
    'Ш','Щ','Ъ','Ы','Ь','Э','Ю','Я'
  ],
  taskVariants: {
    '1.3': [
      { start: 3 },
      { start: 4 },
      { start: 5 },
      { start: 6 }
    ],
    '2.1': [
      { total: 120, stolen: 11 },
      { total: 90, stolen: 8 },
      { total: 150, stolen: 14 },
      { total: 180, stolen: 17 }
    ],
    '2.2': [
      { gift: 12, tree: 7, star: 5 },
      { gift: 11, tree: 6, star: 4 },
      { gift: 13, tree: 8, star: 6 },
      { gift: 14, tree: 5, star: 7 }
    ],
    '2.3': [
      { seniorBatch: 6, seniorTime: 4, juniorBatch: 3, juniorTime: 6, totalTime: 12 },
      { seniorBatch: 5, seniorTime: 3, juniorBatch: 4, juniorTime: 6, totalTime: 12 },
      { seniorBatch: 7, seniorTime: 5, juniorBatch: 4, juniorTime: 3, totalTime: 15 },
      { seniorBatch: 8, seniorTime: 4, juniorBatch: 5, juniorTime: 6, totalTime: 12 }
    ],
    '4.1': [
      { word: 'МОРОЗ' },
      { word: 'МЕШОК' },
      { word: 'КАТОК' },
      { word: 'ПУРГА' },
      { word: 'ШУБКА' }
    ],
    '4.2': [
      { word: 'СЕВЕР' },
      { word: 'ХОЛОД' },
      { word: 'КАМИН' },
      { word: 'СВЕЧА' },
      { word: 'САНКИ' }
    ]
  },
  grinchQuotes: {
    start: [
      { mood: 'sly', text: 'Добро пожаловать в мою зимнюю ловушку! Ключ от доставки в надёжных зелёных лапах.' },
      { mood: 'sly', text: 'Ха! Думаете, взломать мои замки так же просто, как распаковать мандарин?' }
    ],
    correct: [
      { mood: 'sly', text: 'Хм... Случайное совпадение! Следующую головоломку я калибровал лично.' },
      { mood: 'surprised', text: 'Эй! Кто вообще разрешил вам так быстро соображать?!' },
      { mood: 'sly', text: 'Неплохо, очень неплохо... Пожалуй, я недооценил команду спасения.' },
      { mood: 'angry', text: 'Прекратите чинить мою поломку! Я на неё всё утро потратил!' },
      { mood: 'sly', text: 'Ладно, один балл в вашу пользу. Но до Главной Ёлки ещё далеко!' },
      { mood: 'surprised', text: 'Постойте-ка... Вы точно не пользуетесь секретным суперкомпьютером эльфов?' }
    ],
    error: [
      { mood: 'sly', text: 'Попались! Моя ловушка сработала как швейцарские часы!' },
      { mood: 'sly', text: 'Хе-хе, мимо! Тут нужна холодная голова, а не поспешный клик.' },
      { mood: 'sly', text: 'Кажется, кто-то наступил на мой замаскированный капкан. Попробуйте ещё!' },
      { mood: 'sly', text: 'Ошибочка! Ещё парочка таких — и все подарки точно останутся на Северном полюсе.' },
      { mood: 'sly', text: 'Слишком торопитесь! Даже олени проверяют маршрут перед стартом.' }
    ],
    hard: [
      { mood: 'surprised', text: 'ЧТО?! Я был уверен, что эта задача остановит кого угодно!' },
      { mood: 'angry', text: 'Невозможно! Вы и эту хитрую головоломку раскусили?!' },
      { mood: 'surprised', text: 'Мои лучшие шифры трещат по швам... Кто вы вообще такие?!' },
      { mood: 'angry', text: 'Так нечестно! Я специально проверял эту загадку на главном эльфе — он не решил!' }
    ],
    hintUnlocked: [
      { mood: 'sly', text: 'Время тикает... Эльфы просунули вам подсказку, но за неё придётся расплатиться очками!' },
      { mood: 'sly', text: 'Застряли? Можете открыть подсказку — только я честно откушу 20 очков!' },
      { mood: 'sly', text: 'Хе-хе, кнопка подсказки открылась. Но настоящие герои справляются без неё!' }
    ],
    hintUsed: [
      { mood: 'sly', text: 'Ага! Подсмотрели подсказку! Минус 20 очков — и максимум уже не ваш!' },
      { mood: 'sly', text: 'Подсказка активирована! Я с удовольствием списываю 20 очков со счёта.' },
      { mood: 'sly', text: 'Ну вот, сдались подсказке! Ладно, так и быть — решайте, но со скидкой по баллам.' }
    ],
    stageClear: [
      { mood: 'angry', text: 'Мои хвалёные ворота взломаны?! Ладно, на фабрике подарков вам так легко не будет!' },
      { mood: 'surprised', text: 'Конвейер снова гудит?! Немедленно поднимаю уровень киберзащиты в башне!' },
      { mood: 'angry', text: 'Вы раскусили и мои поддельные ссылки?! Осталась Обсерватория — мои шифры не сдадутся!' },
      { mood: 'angry', text: 'Не может быть! Вы собрали все 8 символов кода?! Только не подходите к Главной Ёлке!' }
    ],
    beforeFinale: [
      { mood: 'angry', text: 'Стойте! Остановитесь! Не смейте вводить этот код в финальный терминал!' }
    ]
  },
  stages: [
    {
      id: 0,
      number: 1,
      title: 'Фильтр Гринча',
      locationName: 'Ворота мастерской',
      shortTitle: 'Ворота',
      mapPos: { x: 15, y: 69 },
      mapIcon: 'loc_gate',
      category: 'Внимательность и логика',
      codeMask: [111, 100],
      intro: 'Гринч перепрограммировал ворота мастерской: теперь внутрь пускают только тех, кто заметит мелкие детали и разгадает логическую матрицу.',
      completeText: 'Ворота открыты! Фильтр Гринча взломан — первые два символа секретного кода у тебя в руках.',
      tasks: [
        {
          id: '1.1',
          type: 'multi-select',
          title: 'Задание 1. Умная проверка подарков',
          question: 'Подписи пропали! Отметь в сетке ровно 4 подарка с ЗОЛОТЫМ (жёлтым) бантом и лентой. Подарки с другими бантами и остальные предметы не отмечай.',
          items: [
            { id: 'g1', icon: 'gift_red_gold', aria: 'Красный подарок с золотым бантом', isTarget: true },
            { id: 'g2', icon: 'gift_green_gold', aria: 'Зелёный подарок с золотым бантом', isTarget: true },
            { id: 'g3', icon: 'gift_blue_gold', aria: 'Синий подарок с золотым бантом', isTarget: true },
            { id: 'g4', icon: 'gift_purple_gold', aria: 'Фиолетовый подарок с золотым бантом', isTarget: true },
            { id: 'd1', icon: 'gift_red_ice', aria: 'Красный подарок с голубым бантом', isTarget: false },
            { id: 'd2', icon: 'gift_blue_pink', aria: 'Синий подарок с розовым бантом', isTarget: false },
            { id: 'd3', icon: 'gift_green_red', aria: 'Зелёный подарок с красным бантом', isTarget: false },
            { id: 'i1', icon: 'tree', aria: 'Ёлка', isTarget: false },
            { id: 'i2', icon: 'snowman', aria: 'Снеговик', isTarget: false },
            { id: 'i3', icon: 'snowflake', aria: 'Снежинка', isTarget: false },
            { id: 'i4', icon: 'deer', aria: 'Олень', isTarget: false },
            { id: 'i5', icon: 'sock', aria: 'Носок', isTarget: false },
            { id: 'i6', icon: 'bell', aria: 'Колокольчик', isTarget: false },
            { id: 'i7', icon: 'mitten', aria: 'Варежка', isTarget: false },
            { id: 'i8', icon: 'candle', aria: 'Свеча', isTarget: false },
            { id: 'i9', icon: 'sleigh', aria: 'Сани', isTarget: false }
          ],
          hint: 'В сетке есть 7 коробок с подарками, но только у 4 из них жёлто-золотая лента и бант. Внимательно проверь цвет ленты на каждой коробке.',
          successText: 'Отличная внимательность! Ты не попался на подарки-обманки с голубым, розовым и красным бантами.',
          errorText: 'Проверь выбор: нужны ровно 4 подарка именно с золотым (жёлтым) бантом.'
        },
        {
          id: '1.2',
          type: 'matrix-choice',
          isHard: true,
          title: 'Задание 2. Новогодняя матрица 3×3',
          question: 'В каждой строке и каждом столбце есть по одной Ёлке, одному Подарку и одному Снеговику — и у каждого свой цвет (красный, синий или золотой). Какая карточка должна стоять на месте «?»?',
          matrix: [
            { kind: 'tree', color: 'red' }, { kind: 'gift', color: 'blue' }, { kind: 'snowman', color: 'gold' },
            { kind: 'gift', color: 'gold' }, { kind: 'snowman', color: 'red' }, { kind: 'tree', color: 'blue' },
            { kind: 'snowman', color: 'blue' }, { kind: 'tree', color: 'gold' }, null
          ],
          options: [
            { value: 'gift_blue', kind: 'gift', color: 'blue', label: 'Синий подарок' },
            { value: 'gift_red', kind: 'gift', color: 'red', label: 'Красный подарок' },
            { value: 'gift_gold', kind: 'gift', color: 'gold', label: 'Золотой подарок' },
            { value: 'tree_red', kind: 'tree', color: 'red', label: 'Красная ёлка' }
          ],
          correct: 'gift_red',
          hint: 'Посмотри на нижнюю строку: там уже есть Снеговик (синий) и Ёлка (золотая). Какого предмета и какого цвета не хватает?',
          successText: 'Верно! В нижней строке и правом столбце не хватает именно Подарка и красного цвета.',
          errorText: 'Проверь одновременно два правила: в последней строке не должно быть повторов ни по предмету, ни по цвету.'
        },
        {
          id: '1.3',
          type: 'sequence-dual',
          isHard: true,
          title: 'Задание 3. Двойной ритм гирлянды',
          question: 'В этой цепочке меняются сразу и рисунки, и числа по особому правилу. Какая карточка должна продолжить ряд?',
          sequence: [
            { icon: 'snowflake', label: 'Снежинка', num: 3 },
            { icon: 'gift_red', label: 'Подарок', num: 6 },
            { icon: 'tree', label: 'Ёлка', num: 5 },
            { icon: 'snowflake', label: 'Снежинка', num: 10 },
            { icon: 'gift_red', label: 'Подарок', num: 9 },
            { icon: 'tree', label: 'Ёлка', num: 18 }
          ],
          options: [
            { value: 'snowflake_19', icon: 'snowflake', label: 'Снежинка', num: 19 },
            { value: 'snowflake_17', icon: 'snowflake', label: 'Снежинка', num: 17 },
            { value: 'snowflake_36', icon: 'snowflake', label: 'Снежинка', num: 36 },
            { value: 'gift_17', icon: 'gift_red', label: 'Подарок', num: 17 }
          ],
          correct: 'snowflake_17',
          hint: 'Рисунки повторяются тройками (Снежинка → Подарок → Ёлка). А числа чередуют два действия: сначала «× 2», потом «− 1»!',
          successText: 'Точно в цель! После Ёлки снова идёт Снежинка, а после «9 × 2 = 18» нужно вычесть 1: 18 − 1 = 17.',
          errorText: 'Посмотри на числа парами: 3 → 6 (×2), 6 → 5 (−1), 5 → 10 (×2), 10 → 9 (−1), 9 → 18 (×2). Что дальше?'
        }
      ]
    },
    {
      id: 1,
      number: 2,
      title: 'Авария на фабрике подарков',
      locationName: 'Фабрика подарков',
      shortTitle: 'Фабрика',
      mapPos: { x: 34, y: 45 },
      mapIcon: 'loc_factory',
      category: 'Математика и логика',
      codeMask: [109, 105],
      intro: 'Конвейер фабрики сбился! Чтобы восстановить учёт подарков, придётся решать многошаговые задачи, уравнения и рассчитывать смены эльфов.',
      completeText: 'Фабрика снова работает как часы! Эльфы передают тебе следующую пару символов кода.',
      tasks: [
        {
          id: '2.1',
          type: 'number-input',
          title: 'Задание 1. Пропавшие коробки со склада',
          question: 'На складе фабрики лежало 120 подарков. Сначала треть всех подарков погрузили в первые сани. Потом четверть ОСТАВШИХСЯ подарков отправили на упаковку, а Гринч тайком утащил ещё 11 коробок. Сколько подарков осталось на складе?',
          placeholder: 'Введи число',
          correct: '49',
          hint: 'Решай по шагам: 1) найди треть от 120 и вычти её; 2) найди четверть именно от ОСТАТКА и вычти; 3) вычти 11.',
          successText: 'Блестящий расчёт! 120 ÷ 3 = 40 (осталось 80). Четверть от 80 — это 20 (осталось 60). 60 − 11 = 49 подарков.',
          errorText: 'Будь внимателен: четверть берётся не от всего склада, а от того числа, которое осталось после первых саней!'
        },
        {
          id: '2.2',
          type: 'equation-visual',
          inputMode: 'number',
          isHard: true,
          title: 'Задание 2. Загадочные весы эльфов',
          question: 'Каждый новогодний символ скрывает своё число. Вычисли, чему равно последнее выражение (помни про порядок действий!), и введи ответ:',
          equations: [
            { parts: [{ icon: 'gift_red' }, '+', { icon: 'gift_red' }, '+', { icon: 'gift_red' }, '=', '36'] },
            { parts: [{ icon: 'gift_red' }, '+', { icon: 'tree' }, '+', { icon: 'tree' }, '=', '26'] },
            { parts: [{ icon: 'tree' }, '+', { icon: 'star' }, '×', '2', '=', '17'] },
            { target: true, parts: [{ icon: 'star' }, '+', { icon: 'gift_red' }, '×', { icon: 'tree' }, '=', '?'] }
          ],
          placeholder: 'Введи число',
          correct: '89',
          hint: 'Из 1-й строки Подарок = 12, из 2-й Ёлка = 7, из 3-й Звезда = 5. В последней строке сначала выполняется умножение, а потом сложение!',
          successText: 'Супер! Подарок = 12, Ёлка = 7, Звезда = 5. Сначала умножаем 12 × 7 = 84, затем прибавляем 5 → 89.',
          errorText: 'Проверь значения символов и обязательно вспомни правило: умножение выполняется раньше сложения!'
        },
        {
          id: '2.3',
          type: 'number-input',
          title: 'Задание 3. Смена на конвейере',
          question: 'Два старших эльфа упаковывают по 6 подарков за 4 минуты каждый, а один младший эльф — 3 подарка за 6 минут. Сколько подарков они все вместе упакуют за 12 минут?',
          placeholder: 'Введи число',
          correct: '42',
          hint: 'В 12 минутах помещается 3 отрезка по 4 минуты и 2 отрезка по 6 минут. Посчитай отдельно двух старших эльфов и одного младшего, а затем сложи.',
          successText: 'Отлично! Один старший за 12 минут упакует 6 × 3 = 18 подарков, двое старших — 36. Младший за 12 минут упакует 3 × 2 = 6. Итого: 36 + 6 = 42.',
          errorText: 'Не забудь: старших эльфов двое, и у старших и младшего разное время на партию подарков.'
        }
      ]
    },
    {
      id: 2,
      number: 3,
      title: 'Щит мастерской: Киберзащита',
      locationName: 'Башня киберзащиты',
      shortTitle: 'Защита',
      mapPos: { x: 55, y: 65 },
      mapIcon: 'loc_tower',
      category: 'Цифровая безопасность',
      codeMask: [106, 108],
      intro: 'Гринч маскируется под службу поддержки и подделывает адреса сайтов. Проверь ссылки, письма и настройки защиты, чтобы выдворить его из сети!',
      completeText: 'Киберщит поднят! Ловушки Гринча обезврежены — открыта третья пара символов кода.',
      tasks: [
        {
          id: '3.1',
          type: 'url-choice',
          isHard: true,
          title: 'Задание 1. Разбор поддельных ссылок',
          question: 'Дед Мороз получил 4 ссылки на вход в панель доставки. Настоящий сайт мастерской — dedmoroz.ru с защищённым соединением. Выбери единственную безопасную ссылку:',
          options: [
            'http://dedmoroz.ru/login',
            'https://dedmoroz.ru.gift-bonus.xyz/login',
            'https://dedm0roz.ru/login',
            'https://panel.dedmoroz.ru/login'
          ],
          correct: 'https://panel.dedmoroz.ru/login',
          hint: 'Проверь 3 вещи: протокол https://, правильное написание всех букв (без цифр вместо букв) и то, какой главный домен стоит прямо перед «/login».',
          successText: 'Точно! В 1-й нет https, во 2-й главный домен — чужой gift-bonus.xyz, в 3-й буква «o» заменена на ноль «0». Только panel.dedmoroz.ru безопасен!',
          errorText: 'Присмотрись к каждой букве, протоколу и концу адреса до слэша «/»: Гринч спрятал хитрую подмену!'
        },
        {
          id: '3.2',
          type: 'chat-choice',
          title: 'Задание 2. Скрытый фишинг в почте',
          question: 'Одно из этих писем — хитрая попытка украсть доступ к аккаунту. Найди опасное сообщение:',
          messages: [
            { id: 'm1', sender: 'Эльф-логист', email: 'logist@dedmoroz.ru', text: 'Проверь, пожалуйста, маршрут №4 в общей таблице — я уточнил время вылета саней.' },
            { id: 'm2', sender: 'Служба поддержки', email: 'support@dedm0roz-help.com', text: 'Обнаружен подозрительный вход! Чтобы аккаунт не удалили через 5 минут, срочно пришли одноразовый код из СМС в ответном письме.' },
            { id: 'm3', sender: 'Отдел безопасности', email: 'security@dedmoroz.ru', text: 'Напоминаем: сотрудники мастерской никогда не запрашивают пароли и одноразовые коды.' },
            { id: 'm4', sender: 'Старший эльф', email: 'master@dedmoroz.ru', text: 'Собрание по гирляндам в 18:00, презентация уже на внутреннем диске.' }
          ],
          correct: 'm2',
          hint: 'Посмотри на почтовый адрес отправителя и на то, как письмо пытается напугать срочностью и выманить секретный код.',
          successText: 'Верно! Поддельный домен dedm0roz-help.com, угроза удаления за 5 минут и просьба прислать код из СМС — классические признаки фишинга.',
          errorText: 'Это обычное письмо от настоящего сотрудника мастерской. Проверь адреса отправителей и суть просьбы.'
        },
        {
          id: '3.3',
          type: 'checklist-multi',
          title: 'Задание 3. Аудит безопасности',
          question: 'Отметь ВСЕ 3 правильных правила кибербезопасности, которые реально защитят мастерскую, а затем нажми «Проверить выбор».',
          items: [
            { id: 'c1', text: 'Включить двухфакторную защиту (вход по паролю и одноразовому коду).', isTarget: true },
            { id: 'c2', text: 'Использовать один сложный пароль сразу на всех сайтах, чтобы не забыть.', isTarget: false },
            { id: 'c3', text: 'Проверять адрес сайта и наличие https:// перед вводом пароля.', isTarget: true },
            { id: 'c4', text: 'Открыть вложение podarok_2027.pdf.exe, если его переслал знакомый.', isTarget: false },
            { id: 'c5', text: 'Никому не сообщать одноразовые коды из СМС — даже «сотрудникам поддержки».', isTarget: true },
            { id: 'c6', text: 'Отключить обновления системы, чтобы компьютер не тратил на них время.', isTarget: false }
          ],
          hint: 'Обрати внимание на двойное расширение .pdf.exe (это опасная программа!) и на риск одинакового пароля для всех сайтов.',
          successText: 'Отлично! Двухфакторная защита, проверка URL и хранение СМС-кодов в секрете — надёжная броня против взлома.',
          errorText: 'Нужно отметить ровно 3 безопасных правила и не выбирать вредные советы. Проверь внимательно!'
        }
      ]
    },
    {
      id: 3,
      number: 4,
      title: 'Обсерватория шифров',
      locationName: 'Обсерватория шифров',
      shortTitle: 'Шифры',
      mapPos: { x: 72, y: 39 },
      mapIcon: 'loc_observatory',
      category: 'Криптография и алгоритмы',
      codeMask: [101, 107],
      intro: 'На вершине хребта хранятся зашифрованные команды Гринча. Придётся взломать шифр Цезаря, обратный код и проследить маршрут саней по циклу!',
      completeText: 'Все шифры и алгоритмы разгаданы! Последние два символа кода открыты — путь к Главной Ёлке свободен!',
      tasks: [
        {
          id: '4.1',
          type: 'cipher-input',
          isHard: true,
          openAlphabetByDefault: true,
          title: 'Задание 1. Шифр Цезаря (+3)',
          question: 'Гринч сдвинул каждую букву слова на 3 шага ВПЕРЁД по алфавиту (без буквы Ё: А(1) → Г(4), Б(2) → Д(5)). Чтобы расшифровать, верни каждую букву на 3 шага НАЗАД и введи слово:',
          cipher: 'П — С — У — С — К',
          correct: 'МОРОЗ',
          placeholder: 'Введи слово из 5 букв',
          hint: 'Найди в таблице букву П (номер 16) и отсчитай 3 шага назад: 16 − 3 = 13 → буква М. Проделай то же самое с буквами С, У, С, К.',
          successText: 'Гениально! П(16−3=М), С(18−3=О), У(20−3=Р), С(18−3=О), К(11−3=З) → слово МОРОЗ!',
          errorText: 'Слово пока не совпало. Отсчитывай от каждой буквы ровно 3 позиции назад по таблице алфавита.'
        },
        {
          id: '4.2',
          type: 'cipher-input',
          isHard: true,
          openAlphabetByDefault: false,
          title: 'Задание 2. Двойной шифр: числа и реверс',
          question: 'Второе слово Гринч сначала заменил номерами букв в алфавите (без Ё), а потом ПЕРЕВЕРНУЛ всю цепочку задом наперёд! Расшифруй слово из 5 букв и введи его:',
          cipher: '17 – 6 – 3 – 6 – 18',
          correct: 'СЕВЕР',
          placeholder: 'Введи слово из 5 букв',
          hint: 'Читай числа справа налево: 18 – 6 – 3 – 6 – 17. Первая буква слова стоит под номером 18!',
          successText: 'Точно! В правильном порядке: 18(С) – 6(Е) – 3(В) – 6(Е) – 17(Р) = СЕВЕР.',
          errorText: 'Не забудь перевернуть цепочку задом наперёд: начинай расшифровку с числа 18!'
        },
        {
          id: '4.3',
          type: 'grid-algo',
          isHard: true,
          title: 'Задание 3. Навигатор саней (цикл)',
          question: 'Сани стартуют в клетке A1. Проследи программу с циклом шаг за шагом и нажми на карте ту клетку, в которую доставят подарок:',
          startCell: 'A1',
          houses: ['B5', 'C4', 'D5', 'E5'],
          pathCells: ['A1', 'B1', 'C1', 'C2', 'D2', 'E2', 'E3', 'D3', 'D4', 'D5'],
          correct: 'D5',
          codeLines: [
            { text: 'СТАРТ: клетка A1', kind: 'normal' },
            { text: 'ПОВТОРИТЬ 2 РАЗА:', kind: 'loop' },
            { text: '→ Вправо на 2 клетки', kind: 'indent' },
            { text: '↓ Вниз на 1 клетку', kind: 'indent' },
            { text: '← Влево на 1 клетку', kind: 'normal' },
            { text: '↓ Вниз на 2 клетки', kind: 'normal' }
          ],
          hint: 'Пройди по координатам: из A1 первый повтор ведёт в C1 → C2; второй повтор ведёт в E2 → E3. Осталось шагнуть на 1 влево и на 2 вниз!',
          successText: 'Безупречная трассировка! A1 → C1 → C2 → E2 → E3 → D3 → D5. Подарок доставлен точно по адресу!',
          errorText: 'Сани оказались не там. Попробуй пройти по клеткам пальцем: сначала 2 раза выполнить блок «вправо 2, вниз 1», а затем оставшиеся команды.'
        }
      ]
    }
  ],
  achievements: [
    { id: 'captcha', title: 'Зоркий эльф', desc: 'Пройден фильтр Гринча у ворот', icon: 'snowflake' },
    { id: 'factory', title: 'Мастер математики', desc: 'Решены все задачи фабрики', icon: 'gift_gold' },
    { id: 'security', title: 'Страж киберщита', desc: 'Обезврежены фишинг и подделки', icon: 'bell' },
    { id: 'cipher', title: 'Мастер криптографии', desc: 'Взломаны шифры и алгоритм саней', icon: 'star' },
    { id: 'savior', title: 'Спаситель Нового года', desc: 'Пройдены все этапы и система восстановлена', icon: 'tree' },
    { id: 'hacker', title: 'Главный хакер Деда Мороза', desc: 'Набрано максимум — 1 400 очков (без подсказок и ошибок)', icon: 'sleigh' }
  ]
};

/* ==========================================================================
   МОДУЛЬ 3: SOUND_ENGINE — ПРОЦЕДУРНЫЙ ЗВУК НА WEB AUDIO API
   ========================================================================== */
const SOUND_ENGINE = {
  ctx: null,
  enabled: true,

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  },

  tone(freq, duration = 0.12, type = 'sine', volume = 0.1, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {}
  },

  click() { this.tone(520, 0.06, 'triangle', 0.07); },
  success() {
    this.tone(523.25, 0.12, 'triangle', 0.11, 0);
    this.tone(659.25, 0.14, 'triangle', 0.11, 0.09);
    this.tone(783.99, 0.22, 'triangle', 0.13, 0.18);
  },
  error() {
    this.tone(260, 0.15, 'sine', 0.09, 0);
    this.tone(210, 0.2, 'sine', 0.09, 0.12);
  },
  unlock() {
    this.tone(587.33, 0.12, 'triangle', 0.12, 0);
    this.tone(783.99, 0.14, 'triangle', 0.12, 0.1);
    this.tone(1046.5, 0.28, 'triangle', 0.14, 0.2);
  },
  victory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.12, 0.24, 0.36, 0.55, 0.68];
    notes.forEach((n, i) => this.tone(n, 0.24, 'triangle', 0.13, times[i]));
  }
};

/* ==========================================================================
   МОДУЛЬ 4: STORAGE — БЕЗОПАСНОЕ ЛОКАЛЬНОЕ СОХРАНЕНИЕ (V3)
   ========================================================================== */
const STORAGE = {
  KEY: 'grinch_ny_quest_v5',
  save(state) {
    try { localStorage.setItem(this.KEY, JSON.stringify(state)); } catch (e) {}
  },
  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  },
  clear() {
    try { localStorage.removeItem(this.KEY); } catch (e) {}
  }
};

/* ==========================================================================
   МОДУЛЬ 5: VISUAL_FX — СНЕГ И ПРАЗДНИЧНОЕ КОНФЕТТИ (HiDPI)
   ========================================================================== */
const VISUAL_FX = {
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,
  flakes: [],
  confetti: [],
  sparkles: [],
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,

  init() {
    this.canvas = document.getElementById('snow-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    if (!this.reducedMotion) {
      for (let i = 0; i < 52; i++) {
        this.flakes.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: Math.random() * 2.6 + 1.1,
          speedY: Math.random() * 0.72 + 0.3,
          drift: (Math.random() - 0.5) * 0.36,
          alpha: Math.random() * 0.45 + 0.22
        });
      }
      requestAnimationFrame(() => this.loop());
    }
  },

  resize() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  burstConfetti() {
    if (this.reducedMotion) return;
    const colors = ['#19633c', '#e09a1e', '#c83232', '#206b96', '#f2b82b'];
    for (let i = 0; i < 110; i++) {
      this.confetti.push({
        x: this.width / 2 + (Math.random() - 0.5) * 280,
        y: this.height * 0.32,
        vx: (Math.random() - 0.5) * 10.5,
        vy: Math.random() * -9.5 - 3,
        size: Math.random() * 7 + 4,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.2
      });
    }
  },

  burstSparkles(x, y, paletteType = 'festive') {
    if (this.reducedMotion || !this.canvas) return;
    const palettes = {
      gold: ['#f0b429', '#e09a1e', '#fff3c4', '#19633c'],
      festive: ['#f0b429', '#19633c', '#c62f2f', '#2980b9']
    };
    const colors = palettes[paletteType] || palettes.festive;
    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.35;
      const speed = 1.8 + Math.random() * 3.4;
      this.sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.9,
        size: 4.5 + Math.random() * 4.5,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.032 + Math.random() * 0.018,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.16
      });
    }
  },

  drawFourPointStar(ctx, x, y, r, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.34;
      const a = (i * Math.PI) / 4;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  },

  loop() {
    const { ctx, width, height } = this;
    ctx.clearRect(0, 0, width, height);

    for (const f of this.flakes) {
      f.y += f.speedY;
      f.x += f.drift;
      if (f.y > height) { f.y = -6; f.x = Math.random() * width; }
      if (f.x > width) f.x = 0;
      if (f.x < 0) f.x = width;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(122, 173, 206, ${f.alpha})`;
      ctx.fill();
    }

    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.22;
      c.rot += c.vrot;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
      ctx.restore();
      if (c.y > height + 20) this.confetti.splice(i, 1);
    }

    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const s = this.sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.08;
      s.rot += s.vrot;
      s.life -= s.decay;
      if (s.life <= 0) {
        this.sparkles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      this.drawFourPointStar(ctx, s.x, s.y, s.size * s.life, s.rot);
      ctx.restore();
    }

    requestAnimationFrame(() => this.loop());
  }
};

/* ==========================================================================
   МОДУЛЬ 6: GAME_ENGINE — СОСТОЯНИЕ, ЭКРАНЫ, ТАЙМЕР ПОДСКАЗОК И ЛОГИКА
   ========================================================================== */
const GAME_ENGINE = {
  state: null,
  savedSession: null,
  timerInterval: null,
  toastTimeout: null,
  multiSelection: new Set(),
  alphabetOpen: false,
  selectedMapNode: 0,
  lastQuoteIdx: {},

  shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  pickQuote(category) {
    const pool = GAME_DATA.grinchQuotes[category];
    if (!Array.isArray(pool) || pool.length === 0) return null;
    if (pool.length === 1) return pool[0];
    const prev = this.lastQuoteIdx[category];
    let idx = Math.floor(Math.random() * pool.length);
    if (idx === prev) idx = (idx + 1) % pool.length;
    this.lastQuoteIdx[category] = idx;
    return pool[idx];
  },

  decodeStageCode(stageIdx) {
    const mask = GAME_DATA.stages[stageIdx]?.codeMask || [];
    return mask.map(n => String.fromCharCode(n ^ GAME_DATA.codeMaskKey)).join('');
  },

  verifyFinalCode(code) {
    if (typeof code !== 'string' || code.length !== 8) return false;
    let h = 2166136261;
    for (let i = 0; i < code.length; i++) {
      h ^= code.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) === GAME_DATA.finalCodeHash;
  },

  getTaskPotentialScore(taskId) {
    const mistakes = this.state.taskMistakes[taskId] || 0;
    const hintCost = this.state.usedHints[taskId] ? GAME_DATA.hintPenalty : 0;
    return Math.max(GAME_DATA.minTaskReward, 100 - mistakes * GAME_DATA.mistakePenalty - hintCost);
  },

  updateTaskRewardChip() {
    const task = this.getCurrentTask();
    const chip = document.getElementById('task-reward-chip');
    if (!task || !chip) return;
    const isSolved = Boolean(this.state.completedTasks[task.id]);
    const pts = isSolved
      ? (this.state.taskEarnedPoints[task.id] ?? this.getTaskPotentialScore(task.id))
      : this.getTaskPotentialScore(task.id);
    chip.textContent = isSolved ? `Получено: +${pts}` : `Награда: +${pts}`;
    chip.classList.toggle('is-reduced', pts < 100);
  },

  plural(n, one, few, many) {
    const abs = Math.abs(n) % 100;
    const last = abs % 10;
    if (abs >= 11 && abs <= 19) return many;
    if (last === 1) return one;
    if (last >= 2 && last <= 4) return few;
    return many;
  },

  createTaskVariants() {
    const pickIdx = (id) => Math.floor(Math.random() * GAME_DATA.taskVariants[id].length);
    return {
      '1.3': pickIdx('1.3'),
      '1.3_order': this.shuffle([0, 1, 2, 3]),
      '2.1': pickIdx('2.1'),
      '2.2': pickIdx('2.2'),
      '2.3': pickIdx('2.3'),
      '4.1': pickIdx('4.1'),
      '4.2': pickIdx('4.2')
    };
  },

  normalizeTaskVariants(saved, fallback) {
    const out = { ...fallback };
    if (!saved || typeof saved !== 'object') return out;
    for (const id of ['1.3', '2.1', '2.2', '2.3', '4.1', '4.2']) {
      const idx = saved[id];
      const list = GAME_DATA.taskVariants[id];
      if (Number.isInteger(idx) && idx >= 0 && idx < list.length) {
        out[id] = idx;
      }
    }
    if (
      Array.isArray(saved['1.3_order']) &&
      saved['1.3_order'].length === 4 &&
      [0, 1, 2, 3].every(n => saved['1.3_order'].includes(n))
    ) {
      out['1.3_order'] = [...saved['1.3_order']];
    }
    return out;
  },

  resolveTask(task) {
    if (!task) return null;
    const variants = this.state?.taskVariants || {};
    const list = GAME_DATA.taskVariants[task.id];
    if (!list) return task;
    const idx = Number.isInteger(variants[task.id]) && variants[task.id] >= 0 && variants[task.id] < list.length
      ? variants[task.id]
      : 0;
    const v = list[idx];

    if (task.id === '1.3') {
      const n0 = v.start;
      const n1 = n0 * 2;
      const n2 = n1 - 1;
      const n3 = n2 * 2;
      const n4 = n3 - 1;
      const n5 = n4 * 2;
      const ans = n5 - 1;
      const rawOptions = [
        { value: `snowflake_${ans + 2}`, icon: 'snowflake', label: 'Снежинка', num: ans + 2 },
        { value: `snowflake_${ans}`, icon: 'snowflake', label: 'Снежинка', num: ans },
        { value: `snowflake_${n5 * 2}`, icon: 'snowflake', label: 'Снежинка', num: n5 * 2 },
        { value: `gift_${ans}`, icon: 'gift_red', label: 'Подарок', num: ans }
      ];
      const order = Array.isArray(variants['1.3_order']) && variants['1.3_order'].length === 4
        ? variants['1.3_order']
        : [0, 1, 2, 3];
      return {
        ...task,
        sequence: [
          { icon: 'snowflake', label: 'Снежинка', num: n0 },
          { icon: 'gift_red', label: 'Подарок', num: n1 },
          { icon: 'tree', label: 'Ёлка', num: n2 },
          { icon: 'snowflake', label: 'Снежинка', num: n3 },
          { icon: 'gift_red', label: 'Подарок', num: n4 },
          { icon: 'tree', label: 'Ёлка', num: n5 }
        ],
        options: order.map(i => rawOptions[i]),
        correct: `snowflake_${ans}`,
        successText: `Точно в цель! После Ёлки снова идёт Снежинка, а после «${n4} × 2 = ${n5}» нужно вычесть 1: ${n5} − 1 = ${ans}.`,
        errorText: `Посмотри на числа парами: ${n0} → ${n1} (×2), ${n1} → ${n2} (−1), ${n2} → ${n3} (×2), ${n3} → ${n4} (−1), ${n4} → ${n5} (×2). Что дальше?`
      };
    }

    if (task.id === '2.1') {
      const third = v.total / 3;
      const afterFirst = v.total - third;
      const quarter = afterFirst / 4;
      const afterSecond = afterFirst - quarter;
      const ans = afterSecond - v.stolen;
      const boxWord = this.plural(v.stolen, 'коробку', 'коробки', 'коробок');
      const ansWord = this.plural(ans, 'подарок', 'подарка', 'подарков');
      return {
        ...task,
        question: `На складе фабрики лежало ${v.total} подарков. Сначала треть всех подарков погрузили в первые сани. Потом четверть ОСТАВШИХСЯ подарков отправили на упаковку, а Гринч тайком утащил ещё ${v.stolen} ${boxWord}. Сколько подарков осталось на складе?`,
        correct: String(ans),
        hint: `Решай по шагам: 1) найди треть от ${v.total} и вычти её; 2) найди четверть именно от ОСТАТКА и вычти; 3) вычти ${v.stolen}.`,
        successText: `Блестящий расчёт! ${v.total} ÷ 3 = ${third} (осталось ${afterFirst}). Четверть от ${afterFirst} — это ${quarter} (осталось ${afterSecond}). ${afterSecond} − ${v.stolen} = ${ans} ${ansWord}.`
      };
    }

    if (task.id === '2.2') {
      const sum1 = v.gift * 3;
      const sum2 = v.gift + v.tree * 2;
      const sum3 = v.tree + v.star * 2;
      const mul = v.gift * v.tree;
      const ans = v.star + mul;
      return {
        ...task,
        equations: [
          { parts: [{ icon: 'gift_red' }, '+', { icon: 'gift_red' }, '+', { icon: 'gift_red' }, '=', String(sum1)] },
          { parts: [{ icon: 'gift_red' }, '+', { icon: 'tree' }, '+', { icon: 'tree' }, '=', String(sum2)] },
          { parts: [{ icon: 'tree' }, '+', { icon: 'star' }, '×', '2', '=', String(sum3)] },
          { target: true, parts: [{ icon: 'star' }, '+', { icon: 'gift_red' }, '×', { icon: 'tree' }, '=', '?'] }
        ],
        correct: String(ans),
        hint: `Из 1-й строки Подарок = ${v.gift}, из 2-й Ёлка = ${v.tree}, из 3-й Звезда = ${v.star}. В последней строке сначала выполняется умножение, а потом сложение!`,
        successText: `Супер! Подарок = ${v.gift}, Ёлка = ${v.tree}, Звезда = ${v.star}. Сначала умножаем ${v.gift} × ${v.tree} = ${mul}, затем прибавляем ${v.star} → ${ans}.`
      };
    }

    if (task.id === '2.3') {
      const sRounds = v.totalTime / v.seniorTime;
      const jRounds = v.totalTime / v.juniorTime;
      const oneSenior = v.seniorBatch * sRounds;
      const twoSeniors = oneSenior * 2;
      const juniorTotal = v.juniorBatch * jRounds;
      const ans = twoSeniors + juniorTotal;
      const sBatchWord = this.plural(v.seniorBatch, 'подарок', 'подарка', 'подарков');
      const jBatchWord = this.plural(v.juniorBatch, 'подарок', 'подарка', 'подарков');
      const sTimeWord = this.plural(v.seniorTime, 'минуту', 'минуты', 'минут');
      const jTimeWord = this.plural(v.juniorTime, 'минуту', 'минуты', 'минут');
      const sSegWord = this.plural(sRounds, 'отрезок', 'отрезка', 'отрезков');
      const jSegWord = this.plural(jRounds, 'отрезок', 'отрезка', 'отрезков');
      const sMinGen = this.plural(v.seniorTime, 'минуте', 'минуты', 'минут');
      const jMinGen = this.plural(v.juniorTime, 'минуте', 'минуты', 'минут');
      const oneSeniorWord = this.plural(oneSenior, 'подарок', 'подарка', 'подарков');
      return {
        ...task,
        question: `Два старших эльфа упаковывают по ${v.seniorBatch} ${sBatchWord} за ${v.seniorTime} ${sTimeWord} каждый, а один младший эльф — ${v.juniorBatch} ${jBatchWord} за ${v.juniorTime} ${jTimeWord}. Сколько подарков они все вместе упакуют за ${v.totalTime} минут?`,
        correct: String(ans),
        hint: `В ${v.totalTime} минутах помещается ${sRounds} ${sSegWord} по ${v.seniorTime} ${sMinGen} и ${jRounds} ${jSegWord} по ${v.juniorTime} ${jMinGen}. Посчитай отдельно двух старших эльфов и одного младшего, а затем сложи.`,
        successText: `Отлично! Один старший за ${v.totalTime} минут упакует ${v.seniorBatch} × ${sRounds} = ${oneSenior} ${oneSeniorWord}, двое старших — ${twoSeniors}. Младший за ${v.totalTime} минут упакует ${v.juniorBatch} × ${jRounds} = ${juniorTotal}. Итого: ${twoSeniors} + ${juniorTotal} = ${ans}.`
      };
    }

    if (task.id === '4.1') {
      const alpha = GAME_DATA.alphabet;
      const letters = [...v.word];
      const encoded = letters.map(ch => {
        const i = alpha.indexOf(ch);
        return alpha[i + 3];
      });
      const firstEnc = encoded[0];
      const firstEncNum = alpha.indexOf(firstEnc) + 1;
      const firstDecNum = firstEncNum - 3;
      const steps = encoded.map((e, i) => `${e}(${alpha.indexOf(e) + 1}−3=${letters[i]})`).join(', ');
      return {
        ...task,
        cipher: encoded.join(' — '),
        correct: v.word,
        hint: `Найди в таблице букву ${firstEnc} (номер ${firstEncNum}) и отсчитай 3 шага назад: ${firstEncNum} − 3 = ${firstDecNum} → буква ${letters[0]}. Проделай то же самое с буквами ${encoded.slice(1).join(', ')}.`,
        successText: `Гениально! ${steps} → слово ${v.word}!`
      };
    }

    if (task.id === '4.2') {
      const alpha = GAME_DATA.alphabet;
      const letters = [...v.word];
      const nums = letters.map(ch => alpha.indexOf(ch) + 1);
      const reversed = [...nums].reverse();
      const firstNum = nums[0];
      const steps = nums.map((n, i) => `${n}(${letters[i]})`).join(' – ');
      return {
        ...task,
        cipher: reversed.join(' – '),
        correct: v.word,
        hint: `Читай числа справа налево: ${nums.join(' – ')}. Первая буква слова стоит под номером ${firstNum}!`,
        successText: `Точно! В правильном порядке: ${steps} = ${v.word}.`,
        errorText: `Не забудь перевернуть цепочку задом наперёд: начинай расшифровку с числа ${firstNum}!`
      };
    }

    return task;
  },

  createFreshState() {
    const captchaOrder = this.shuffle(
      GAME_DATA.stages[0].tasks[0].items.map(it => it.id)
    );
    return {
      screen: 'start',
      currentStage: 0,
      currentTask: 0,
      completedTasks: {},
      taskAttempts: {},
      taskMistakes: {},
      wrongChoices: {},
      taskElapsed: {},
      usedHints: {},
      hintNotified: {},
      taskEarnedPoints: {},
      completedStages: [false, false, false, false],
      flawlessStages: [false, false, false, false],
      unlockedDigits: [null, null, null, null],
      score: 0,
      mistakes: 0,
      startedAt: null,
      finishedAt: null,
      elapsedSeconds: 0,
      systemRestored: false,
      captchaOrder,
      taskVariants: this.createTaskVariants(),
      soundEnabled: SOUND_ENGINE.enabled
    };
  },

  init() {
    this.mountStaticIcons();
    VISUAL_FX.init();
    const saved = STORAGE.load();
    if (saved && saved.startedAt && !saved.finishedAt && Array.isArray(saved.completedStages)) {
      this.savedSession = saved;
    }
    this.state = this.createFreshState();
    this.bindGlobalEvents();
    this.updateSoundButton();
    this.render();
  },

  mountStaticIcons() {
    document.getElementById('hud-icon-star').innerHTML = SVG_ASSETS.ui('star');
    document.getElementById('hud-icon-clock').innerHTML = SVG_ASSETS.ui('clock');
    document.getElementById('btn-hud-map').innerHTML = `${SVG_ASSETS.ui('map')}<span>Карта</span>`;
    document.getElementById('btn-hud-reset').innerHTML = SVG_ASSETS.ui('reset');
    document.getElementById('btn-close-toast').innerHTML = SVG_ASSETS.ui('close');
  },

  bindGlobalEvents() {
    document.getElementById('btn-hud-map').addEventListener('click', () => {
      SOUND_ENGINE.click();
      this.goTo('hub');
    });

    document.getElementById('btn-hud-sound').addEventListener('click', () => {
      SOUND_ENGINE.enabled = !SOUND_ENGINE.enabled;
      this.state.soundEnabled = SOUND_ENGINE.enabled;
      this.updateSoundButton();
      if (SOUND_ENGINE.enabled) SOUND_ENGINE.click();
      this.persist();
    });

    const resetModal = document.getElementById('reset-modal');
    const closeResetModal = () => resetModal.classList.add('hidden');

    document.getElementById('btn-hud-reset').addEventListener('click', () => {
      SOUND_ENGINE.click();
      resetModal.classList.remove('hidden');
      document.getElementById('btn-cancel-reset').focus();
    });

    document.getElementById('btn-cancel-reset').addEventListener('click', () => {
      SOUND_ENGINE.click();
      closeResetModal();
    });

    document.getElementById('btn-confirm-reset').addEventListener('click', () => {
      SOUND_ENGINE.click();
      closeResetModal();
      this.resetGame();
    });

    resetModal.addEventListener('click', (e) => {
      if (e.target === resetModal) closeResetModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !resetModal.classList.contains('hidden')) {
        closeResetModal();
      }
    });

    document.getElementById('btn-close-toast').addEventListener('click', () => {
      this.hideGrinch();
    });

    // Новогодний всплеск звёздочек при нажатии на кнопки
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn, .map-node-btn, .icon-btn');
      if (!btn || btn.disabled) return;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX || (rect.left + rect.width / 2);
      const y = e.clientY || (rect.top + rect.height / 2);
      const theme = btn.classList.contains('btn-gold') ? 'gold' : 'festive';
      VISUAL_FX.burstSparkles(x, y, theme);
    });

    window.addEventListener('beforeunload', () => this.persist());
  },

  updateSoundButton() {
    const btn = document.getElementById('btn-hud-sound');
    btn.innerHTML = SVG_ASSETS.ui(SOUND_ENGINE.enabled ? 'soundOn' : 'soundOff');
    btn.setAttribute('aria-pressed', String(SOUND_ENGINE.enabled));
    btn.setAttribute('aria-label', SOUND_ENGINE.enabled ? 'Выключить звук' : 'Включить звук');
  },

  getCurrentTask() {
    if (this.state.screen !== 'task') return null;
    const stage = GAME_DATA.stages[this.state.currentStage];
    return stage ? this.resolveTask(stage.tasks[this.state.currentTask]) : null;
  },

  getHintRemaining(taskId) {
    const elapsed = this.state.taskElapsed[taskId] || 0;
    return Math.max(0, GAME_DATA.hintUnlockSeconds - elapsed);
  },

  updateHintControls() {
    const task = this.getCurrentTask();
    if (!task) return;
    const btn = document.getElementById('btn-show-hint');
    const note = document.getElementById('hint-timer-note');
    const hintBox = document.getElementById('hint-box');
    if (!btn) return;

    const isSolved = Boolean(this.state.completedTasks[task.id]);
    const isUsed = Boolean(this.state.usedHints[task.id]);
    const remaining = this.getHintRemaining(task.id);
    const isOpen = hintBox && !hintBox.classList.contains('hidden');

    if (isSolved) {
      btn.disabled = false;
      btn.classList.remove('btn-hint-ready');
      btn.innerHTML = `${SVG_ASSETS.ui('bulb')}<span>${isOpen ? 'Скрыть подсказку' : 'Показать подсказку'}</span>`;
      if (note) note.textContent = '';
      return;
    }

    if (remaining > 0 && !isUsed) {
      btn.disabled = true;
      btn.classList.remove('btn-hint-ready');
      btn.innerHTML = `${SVG_ASSETS.ui('clock')}<span>Подсказка через ${this.formatTime(remaining)}</span>`;
      if (note) note.textContent = '';
    } else {
      btn.disabled = false;
      btn.classList.add('btn-hint-ready');
      if (isUsed) {
        btn.innerHTML = `${SVG_ASSETS.ui('bulb')}<span>${isOpen ? 'Скрыть подсказку' : 'Показать подсказку'}</span>`;
        if (note) note.textContent = `Подсказка открыта (−${GAME_DATA.hintPenalty} очков)`;
      } else {
        btn.innerHTML = `${SVG_ASSETS.ui('bulb')}<span>Открыть подсказку</span>`;
        if (note) note.textContent = `Использование подсказки снимет ${GAME_DATA.hintPenalty} очков`;
      }
    }
  },

  startTimer() {
    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      if (this.state.startedAt && !this.state.finishedAt) {
        this.state.elapsedSeconds += 1;
        const el = document.getElementById('hud-timer');
        if (el) el.textContent = this.formatTime(this.state.elapsedSeconds);

        const task = this.getCurrentTask();
        if (task && !this.state.completedTasks[task.id]) {
          const prev = this.state.taskElapsed[task.id] || 0;
          this.state.taskElapsed[task.id] = prev + 1;
          this.updateHintControls();
          if (prev + 1 >= GAME_DATA.hintUnlockSeconds && !this.state.hintNotified[task.id]) {
            this.state.hintNotified[task.id] = true;
            this.showGrinch(this.pickQuote('hintUnlocked'));
          }
        }
      }
    }, 1000);
  },

  stopTimer() {
    clearInterval(this.timerInterval);
    this.timerInterval = null;
  },

  formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  },

  formatScore(num) {
    return Number(num || 0).toLocaleString('ru-RU');
  },

  persist() {
    if (this.state && this.state.startedAt) STORAGE.save(this.state);
  },

  getDefaultMapSelection() {
    for (let i = 0; i < 4; i++) {
      if (!this.state.completedStages[i]) return i;
    }
    return 4;
  },

  startNewMission() {
    SOUND_ENGINE.click();
    STORAGE.clear();
    this.savedSession = null;
    this.state = this.createFreshState();
    this.state.startedAt = Date.now();
    this.state.screen = 'hub';
    this.selectedMapNode = 0;
    document.body.setAttribute('data-system-status', 'alert');
    this.startTimer();
    this.persist();
    this.render();
    this.showGrinch(this.pickQuote('start'));
  },

  resumeMission() {
    SOUND_ENGINE.click();
    if (!this.savedSession) return;
    const fresh = this.createFreshState();
    this.state = {
      ...fresh,
      ...this.savedSession,
      taskMistakes: { ...(this.savedSession.taskMistakes || {}) },
      wrongChoices: { ...(this.savedSession.wrongChoices || {}) },
      taskElapsed: { ...(this.savedSession.taskElapsed || {}) },
      usedHints: { ...(this.savedSession.usedHints || {}) },
      hintNotified: { ...(this.savedSession.hintNotified || {}) },
      taskEarnedPoints: { ...(this.savedSession.taskEarnedPoints || {}) },
      captchaOrder: Array.isArray(this.savedSession.captchaOrder) && this.savedSession.captchaOrder.length === 16
        ? this.savedSession.captchaOrder
        : fresh.captchaOrder,
      taskVariants: this.normalizeTaskVariants(this.savedSession.taskVariants, fresh.taskVariants)
    };
    this.selectedMapNode = this.getDefaultMapSelection();
    SOUND_ENGINE.enabled = this.state.soundEnabled !== false;
    this.updateSoundButton();
    document.body.setAttribute('data-system-status', this.state.systemRestored ? 'online' : 'alert');
    if (!this.state.finishedAt) this.startTimer();
    this.render();
  },

  resetGame() {
    this.stopTimer();
    STORAGE.clear();
    this.savedSession = null;
    this.state = this.createFreshState();
    this.selectedMapNode = 0;
    document.body.setAttribute('data-system-status', 'alert');
    this.hideGrinch();
    this.updateSoundButton();
    this.render();
  },

  goTo(screen, stageIdx = this.state.currentStage, taskIdx = this.state.currentTask) {
    if (screen === 'finale' && !this.state.completedStages.every(Boolean)) {
      screen = 'hub';
    }
    this.state.screen = screen;
    this.state.currentStage = stageIdx;
    this.state.currentTask = taskIdx;
    this.multiSelection.clear();
    if (screen === 'hub') {
      this.selectedMapNode = this.getDefaultMapSelection();
    }
    if (screen === 'task') {
      const task = GAME_DATA.stages[stageIdx].tasks[taskIdx];
      this.alphabetOpen = Boolean(task.openAlphabetByDefault);
    }
    this.persist();
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  showGrinch(quote) {
    if (!quote) return;
    const toast = document.getElementById('grinch-toast');
    toast.setAttribute('data-mood', quote.mood || 'sly');
    document.getElementById('grinch-toast-avatar').innerHTML = SVG_ASSETS.grinchAvatarImg();
    document.getElementById('grinch-toast-text').textContent = quote.text;
    toast.classList.remove('hidden');
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => this.hideGrinch(), 7200);
  },

  hideGrinch() {
    clearTimeout(this.toastTimeout);
    document.getElementById('grinch-toast').classList.add('hidden');
  },

  /* ========================================================================
     ОБНОВЛЕНИЕ HUD
     ======================================================================== */
  updateHUD() {
    const hud = document.getElementById('hud');
    if (this.state.screen === 'start') {
      hud.classList.add('hidden');
      return;
    }
    hud.classList.remove('hidden');

    const solvedCount = Object.keys(this.state.completedTasks).length;
    document.getElementById('hud-score').textContent = this.formatScore(this.state.score);
    document.getElementById('hud-timer').textContent = this.formatTime(this.state.elapsedSeconds);
    document.getElementById('hud-progress-text').textContent = `${solvedCount} из 12 заданий`;
    document.getElementById('hud-progress-fill').style.width = `${(solvedCount / 12) * 100}%`;
    document.getElementById('hud-progress-bar').setAttribute('aria-valuenow', String(solvedCount));

    document.getElementById('hud-status-text').textContent = this.state.systemRestored
      ? 'ONLINE / ВОССТАНОВЛЕНО'
      : 'ТРЕВОГА / ВЗЛОМ';

    const stageLabel = document.getElementById('hud-stage-label');
    if (this.state.screen === 'task') {
      const st = GAME_DATA.stages[this.state.currentStage];
      stageLabel.textContent = `Локация ${st.number}: ${st.locationName}`;
    } else if (this.state.screen === 'stage-clear') {
      const st = GAME_DATA.stages[this.state.currentStage];
      stageLabel.textContent = `Локация ${st.number} пройдена`;
    } else if (this.state.screen === 'finale' || this.state.screen === 'victory') {
      stageLabel.textContent = 'Финал: Главная Ёлка';
    } else if (this.state.screen === 'results') {
      stageLabel.textContent = 'Итоги миссии';
    } else {
      stageLabel.textContent = 'Карта долины Деда Мороза';
    }

    this.state.unlockedDigits.forEach((digit, idx) => {
      const slot = document.getElementById(`slot-${idx}`);
      if (digit !== null) {
        slot.textContent = digit;
        slot.classList.add('unlocked');
      } else {
        slot.innerHTML = SVG_ASSETS.ui('lock');
        slot.classList.remove('unlocked');
      }
    });
  },

  /* ========================================================================
     РЕНДЕРИНГ ЭКРАНОВ
     ======================================================================== */
  render() {
    this.updateHUD();
    document.body.setAttribute('data-screen', this.state.screen);
    const root = document.getElementById('screen-root');
    const flushScreens = ['start', 'hub'];
    root.classList.toggle('is-stage-flush', flushScreens.includes(this.state.screen));
    root.classList.toggle('is-start-full', this.state.screen === 'start');

    switch (this.state.screen) {
      case 'start': this.renderStart(root); break;
      case 'hub': this.renderHub(root); break;
      case 'task': this.renderTask(root); break;
      case 'stage-clear': this.renderStageClear(root); break;
      case 'finale': this.renderFinale(root); break;
      case 'victory': this.renderVictory(root); break;
      case 'results': this.renderResults(root); break;
      default: this.renderStart(root);
    }
  },

  renderStart(root) {
    const hasSaved = Boolean(this.savedSession);
    root.innerHTML = `
      <section class="start-stage" id="start-stage" aria-label="Стартовый экран квеста">
        ${SVG_ASSETS.startBackdrop()}

        <!-- Мягкие парящие новогодние акценты в открытом пространстве -->
        <div class="start-float-layer" aria-hidden="true">
          <span class="float-ornament fo-1">${SVG_ASSETS.ui('spark')}</span>
          <span class="float-ornament fo-2">${SVG_ASSETS.ui('star')}</span>
          <span class="float-ornament fo-3">${SVG_ASSETS.ui('spark')}</span>
          <span class="float-ornament fo-4">${SVG_ASSETS.ui('key')}</span>
        </div>

        <div class="start-content-wrap">
          <div class="start-story-panel start-reveal" style="--d: 0">
            <div class="eyebrow-tag">
              ${SVG_ASSETS.ui('alert')}
              <span>Тревога · Мастерская заблокирована</span>
            </div>
            <h1 class="hero-title">Гринч взломал<br><span class="hero-title-accent">Новый&nbsp;год!</span></h1>
            <div class="story-block">
              <p class="story-lead">Экстренный вызов для юных IT-исследователей!</p>
              <p>Сегодня ночью Гринч проник в главную систему доставки подарков. Он перепрограммировал ворота, сбил расчёты фабрики, подделал ссылки и зашифровал маршрут саней.</p>
              <div class="grinch-note">«ХА-ХА-ХА! Ключ от доставки у меня, а мои головоломки вам точно не по зубам! Ваш Гринч».</div>
              <p>Пройди по карте зимней долины, взломай все четыре рубежа защиты и собери секретный код восстановления!</p>
            </div>

            <div class="start-meta-strip">
              <span class="start-meta-pill">${SVG_ASSETS.ui('map')}<span>4 локации на карте</span></span>
              <span class="start-meta-pill">${SVG_ASSETS.ui('cpu')}<span>12 хитрых задач</span></span>
            </div>

            <div class="btn-row start-cta-row">
              ${hasSaved
                ? `<button type="button" class="btn btn-primary btn-lg btn-cta-pulse" id="btn-resume">${SVG_ASSETS.ui('play')}<span>Продолжить миссию</span></button>
                   <button type="button" class="btn btn-secondary btn-lg" id="btn-start-new">Начать заново</button>`
                : `<button type="button" class="btn btn-primary btn-lg btn-cta-pulse" id="btn-start-new">${SVG_ASSETS.ui('spark')}<span>Начать спасение Нового года</span></button>`
              }
            </div>
          </div>

          <div class="start-scene-col start-reveal" style="--d: 1">
            <div class="grinch-halo" aria-hidden="true"></div>
            <div class="grinch-art-frame" id="grinch-hero-card" title="Нажми на Гринча!">
              <div class="grinch-corner-badge" aria-hidden="true">${SVG_ASSETS.ui('key')}</div>
              ${SVG_ASSETS.grinchHeroImg()}
              <div class="grinch-art-caption">
                ${SVG_ASSETS.ui('lock')}
                <span>Ключ доставки похищен</span>
              </div>
            </div>
          </div>
        </div>

        <footer class="start-footer-bar start-reveal" style="--d: 2">
          <div class="start-footer-inner">
            <div class="start-pillar pillar-frost">
              <div class="start-pillar-icon">${SVG_ASSETS.ui('compass')}</div>
              <div>
                <div class="start-pillar-title">Ворота и логика</div>
                <div class="start-pillar-sub">Матрица 3×3 и двойной ритм</div>
              </div>
            </div>
            <div class="start-pillar pillar-gold">
              <div class="start-pillar-icon">${SVG_ASSETS.ui('star')}</div>
              <div>
                <div class="start-pillar-title">Фабрика расчётов</div>
                <div class="start-pillar-sub">Доли, весы и скорость эльфов</div>
              </div>
            </div>
            <div class="start-pillar pillar-pine">
              <div class="start-pillar-icon">${SVG_ASSETS.ui('shield')}</div>
              <div>
                <div class="start-pillar-title">Киберщит сети</div>
                <div class="start-pillar-sub">Фишинг, URL и 2FA-защита</div>
              </div>
            </div>
            <div class="start-pillar pillar-berry">
              <div class="start-pillar-icon">${SVG_ASSETS.ui('key')}</div>
              <div>
                <div class="start-pillar-title">Шифры и циклы</div>
                <div class="start-pillar-sub">Цезарь +3, реверс и сани</div>
              </div>
            </div>
          </div>
        </footer>
      </section>
    `;

    document.getElementById('btn-start-new').addEventListener('click', () => this.startNewMission());
    if (hasSaved) {
      document.getElementById('btn-resume').addEventListener('click', () => this.resumeMission());
    }

    const heroCard = document.getElementById('grinch-hero-card');
    if (heroCard) {
      heroCard.addEventListener('click', (e) => {
        SOUND_ENGINE.click();
        heroCard.classList.remove('is-wiggling');
        void heroCard.offsetWidth;
        heroCard.classList.add('is-wiggling');
        const rect = heroCard.getBoundingClientRect();
        VISUAL_FX.burstSparkles(
          e.clientX || (rect.left + rect.width / 2),
          e.clientY || (rect.top + rect.height / 2),
          'gold'
        );
      });
    }

    const stageEl = document.getElementById('start-stage');
    if (stageEl && !VISUAL_FX.reducedMotion && window.matchMedia('(pointer: fine)').matches) {
      let raf = 0;
      let tx = 0;
      let ty = 0;
      stageEl.addEventListener('mousemove', (e) => {
        const rect = stageEl.getBoundingClientRect();
        tx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        ty = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        if (!raf) {
          raf = requestAnimationFrame(() => {
            stageEl.style.setProperty('--px', tx.toFixed(3));
            stageEl.style.setProperty('--py', ty.toFixed(3));
            raf = 0;
          });
        }
      });
      stageEl.addEventListener('mouseleave', () => {
        stageEl.style.setProperty('--px', '0');
        stageEl.style.setProperty('--py', '0');
      });
    }
  },

  renderHub(root) {
    const allStagesDone = this.state.completedStages.every(Boolean);
    const isRestored = this.state.systemRestored;
    const activeFrontier = this.getDefaultMapSelection();

    const mapNodes = [
      ...GAME_DATA.stages.map((st, idx) => {
        const isCompleted = this.state.completedStages[idx];
        const isUnlocked = idx === 0 || this.state.completedStages[idx - 1];
        return {
          id: idx,
          x: st.mapPos.x,
          y: st.mapPos.y,
          shortTitle: st.shortTitle,
          icon: st.mapIcon,
          isCompleted,
          isUnlocked,
          pinText: isCompleted ? (this.state.unlockedDigits[idx] || '✓') : (isUnlocked ? String(st.number) : ''),
          isFrontier: idx === activeFrontier
        };
      }),
      {
        id: 4,
        x: 88,
        y: 62,
        shortTitle: 'Главная Ёлка',
        icon: 'tree',
        isCompleted: isRestored,
        isUnlocked: allStagesDone,
        pinText: isRestored ? '✓' : (allStagesDone ? '!' : ''),
        isFrontier: activeFrontier === 4 && !isRestored
      }
    ];

    const nodesHtml = mapNodes.map(node => {
      const stateCls = node.isCompleted ? 'is-completed' : (node.isUnlocked ? 'is-available' : 'is-locked');
      const selCls = this.selectedMapNode === node.id ? 'is-selected' : '';
      const pinContent = node.pinText || SVG_ASSETS.ui('lock');
      return `
        <button type="button" class="map-node-btn ${stateCls} ${selCls}"
          style="left:${node.x}%; top:${node.y}%;"
          data-node="${node.id}"
          aria-label="Локация: ${node.shortTitle}">
          ${node.isFrontier ? `<span class="map-active-beacon">Следующая цель</span>` : ''}
          <span class="map-node-badge">
            ${SVG_ASSETS.item(node.icon)}
            <span class="map-node-pin">${pinContent}</span>
          </span>
          <span class="map-node-tag">${node.shortTitle}</span>
        </button>
      `;
    }).join('');

    const quickTabsHtml = mapNodes.map(node => {
      const active = this.selectedMapNode === node.id ? 'is-active' : '';
      const done = node.isCompleted ? 'is-done' : '';
      return `
        <button type="button" class="map-quick-tab ${active} ${done}" data-node="${node.id}">
          ${node.isCompleted ? SVG_ASSETS.ui('check') : (node.isUnlocked ? SVG_ASSETS.ui('play') : SVG_ASSETS.ui('lock'))}
          <span>${node.shortTitle}</span>
        </button>
      `;
    }).join('');

    root.innerHTML = `
      <div class="overworld-header">
        <div>
          <h2>Карта зимней долины Деда Мороза</h2>
          <p class="overworld-subtitle">Выбери открытую локацию на карте, пройди испытания и доберись до Главной Ёлки.</p>
        </div>
        <div class="overworld-legend">
          <span class="legend-item"><span class="legend-dot done"></span>Пройдено</span>
          <span class="legend-item"><span class="legend-dot open"></span>Открыто</span>
          <span class="legend-item"><span class="legend-dot lock"></span>Закрыто</span>
        </div>
      </div>

      <div class="overworld-stage">
        ${SVG_ASSETS.overworldLandscape(this.state.completedStages)}
        ${nodesHtml}
      </div>

      <div class="map-inspector">
        <div class="map-quick-tabs">${quickTabsHtml}</div>
        <div id="map-inspector-slot"></div>
      </div>
    `;

    this.renderMapInspector();

    root.querySelectorAll('[data-node]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nodeId = Number(btn.dataset.node);
        SOUND_ENGINE.click();
        if (this.selectedMapNode === nodeId && btn.classList.contains('map-node-btn')) {
          this.launchMapNode(nodeId);
          return;
        }
        this.selectedMapNode = nodeId;
        this.renderHub(root);
      });
    });
  },

  renderMapInspector() {
    const slot = document.getElementById('map-inspector-slot');
    if (!slot) return;

    if (this.selectedMapNode === 4) {
      const allDone = this.state.completedStages.every(Boolean);
      const isRestored = this.state.systemRestored;
      const cardCls = isRestored ? 'is-completed' : (allDone ? 'is-available' : '');
      const badgeHtml = isRestored
        ? `<span class="stage-badge badge-completed">${SVG_ASSETS.ui('checkCircle')}<span>Система восстановлена</span></span>`
        : (allDone
          ? `<span class="stage-badge badge-available">${SVG_ASSETS.ui('unlock')}<span>Финал открыт</span></span>`
          : `<span class="stage-badge badge-locked">${SVG_ASSETS.ui('lock')}<span>Заблокировано</span></span>`);

      slot.innerHTML = `
        <div class="inspector-card ${cardCls}">
          <div class="inspector-main">
            <div class="inspector-badges">
              ${badgeHtml}
              <span class="stage-digit-tag ${allDone ? '' : 'is-locked'}">Код: ${this.state.unlockedDigits.map(d => d ?? '••').join(' · ')}</span>
            </div>
            <h3 class="inspector-title">Главная Ёлка · Финальный терминал</h3>
            <p class="inspector-desc">${isRestored
              ? 'Подарки уже в пути! Ты можешь открыть экран итогов и посмотреть свои достижения.'
              : (allDone
                ? 'Все 8 символов кода собраны! Запусти терминал у Главной Ёлки и спаси Новый год.'
                : 'Пройди все четыре локации долины, чтобы собрать код из 8 символов и разблокировать терминал.')}</p>
          </div>
          <button type="button" class="btn ${isRestored ? 'btn-primary' : 'btn-gold'} btn-lg" id="btn-launch-node" ${!allDone ? 'disabled' : ''}>
            ${isRestored
              ? `${SVG_ASSETS.ui('trophy')}<span>Открыть итоги</span>`
              : (allDone ? `${SVG_ASSETS.ui('unlock')}<span>Ввести секретный код</span>` : `${SVG_ASSETS.ui('lock')}<span>Сначала пройди 4 локации</span>`)}
          </button>
        </div>
      `;
    } else {
      const idx = this.selectedMapNode;
      const stage = GAME_DATA.stages[idx];
      const isCompleted = this.state.completedStages[idx];
      const isUnlocked = idx === 0 || this.state.completedStages[idx - 1];
      const cardCls = isCompleted ? 'is-completed' : (isUnlocked ? 'is-available' : '');

      const badgeHtml = isCompleted
        ? `<span class="stage-badge badge-completed">${SVG_ASSETS.ui('check')}<span>Локация пройдена</span></span>`
        : (isUnlocked
          ? `<span class="stage-badge badge-available">${SVG_ASSETS.ui('play')}<span>Доступно сейчас</span></span>`
          : `<span class="stage-badge badge-locked">${SVG_ASSETS.ui('lock')}<span>Закрыто</span></span>`);

      const digitHtml = isCompleted
        ? `<span class="stage-digit-tag">Фрагмент кода: ${this.state.unlockedDigits[idx]}</span>`
        : `<span class="stage-digit-tag is-locked">${SVG_ASSETS.ui('lock')}<span>2 символа кода</span></span>`;

      const stepsHtml = stage.tasks.map((t, i) => {
        const done = Boolean(this.state.completedTasks[t.id]);
        return `<span class="step-mini-pill ${done ? 'done' : ''}">${done ? SVG_ASSETS.ui('check') : ''}<span>${i + 1}. ${t.title.replace(/^Задание \d+\.\s*/, '')}</span></span>`;
      }).join('');

      slot.innerHTML = `
        <div class="inspector-card ${cardCls}">
          <div class="inspector-main">
            <div class="inspector-badges">
              ${badgeHtml}
              <span class="stage-badge badge-locked">${stage.category}</span>
              ${digitHtml}
            </div>
            <h3 class="inspector-title">Локация №${stage.number}. ${stage.locationName} — ${stage.title}</h3>
            <p class="inspector-desc">${stage.intro}</p>
            <div class="inspector-steps">${stepsHtml}</div>
          </div>
          <button type="button" class="btn ${isCompleted ? 'btn-secondary' : 'btn-primary'} btn-lg" id="btn-launch-node" ${!isUnlocked ? 'disabled' : ''}>
            ${isCompleted
              ? 'Повторить локацию'
              : (isUnlocked ? `<span>Войти в локацию</span>${SVG_ASSETS.ui('arrowRight')}` : 'Пройди предыдущую локацию')}
          </button>
        </div>
      `;
    }

    const launchBtn = document.getElementById('btn-launch-node');
    if (launchBtn) {
      launchBtn.addEventListener('click', () => this.launchMapNode(this.selectedMapNode));
    }
  },

  launchMapNode(nodeId) {
    if (nodeId === 4) {
      if (!this.state.completedStages.every(Boolean)) return;
      SOUND_ENGINE.click();
      this.goTo(this.state.systemRestored ? 'results' : 'finale');
      return;
    }
    const isUnlocked = nodeId === 0 || this.state.completedStages[nodeId - 1];
    if (!isUnlocked) return;
    SOUND_ENGINE.click();
    const stage = GAME_DATA.stages[nodeId];
    let nextTaskIdx = 0;
    for (let t = 0; t < stage.tasks.length; t++) {
      if (!this.state.completedTasks[stage.tasks[t].id]) { nextTaskIdx = t; break; }
    }
    this.goTo('task', nodeId, nextTaskIdx);
  },

  renderTask(root) {
    const stage = GAME_DATA.stages[this.state.currentStage];
    const task = this.resolveTask(stage.tasks[this.state.currentTask]);
    const isSolved = Boolean(this.state.completedTasks[task.id]);
    const isHintUsed = Boolean(this.state.usedHints[task.id]);
    const triedWrong = new Set(this.state.wrongChoices[task.id] || []);
    const isNumberInputTask = task.type === 'number-input' || (task.type === 'equation-visual' && task.inputMode === 'number');

    let interactiveHtml = '';
    let needsCheckBtn = false;

    if (task.type === 'multi-select') {
      needsCheckBtn = !isSolved;
      const orderedItems = this.state.captchaOrder.map(id => task.items.find(it => it.id === id)).filter(Boolean);
      interactiveHtml = `
        <div class="captcha-grid" id="captcha-grid">
          ${orderedItems.map(item => {
            const selectedSolved = isSolved && item.isTarget;
            return `
              <button type="button" class="captcha-tile ${selectedSolved ? 'selected is-correct' : ''}"
                data-id="${item.id}" aria-label="${item.aria}" aria-pressed="${selectedSolved ? 'true' : 'false'}" ${isSolved ? 'disabled' : ''}>
                ${SVG_ASSETS.item(item.icon)}
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (task.type === 'matrix-choice') {
      interactiveHtml = `
        <div class="logic-matrix-wrap">
          <div class="logic-matrix" aria-label="Логическая матрица 3 на 3">
            ${task.matrix.map(cell => cell
              ? `<div class="matrix-cell">${SVG_ASSETS.matrixItem(cell.kind, cell.color)}</div>`
              : `<div class="matrix-cell mystery" aria-label="Пустая ячейка">?</div>`
            ).join('')}
          </div>
          <div class="cards-grid-4">
            ${task.options.map((opt, idx) => {
              const solvedMatch = isSolved && opt.value === task.correct;
              const isPrevWrong = !isSolved && triedWrong.has(String(idx));
              return `
                <button type="button" class="choice-card ${solvedMatch ? 'is-correct' : ''} ${isPrevWrong ? 'is-wrong' : ''}" data-opt-index="${idx}" ${isSolved || isPrevWrong ? 'disabled' : ''}>
                  ${SVG_ASSETS.matrixItem(opt.kind, opt.color)}
                  <span>${opt.label}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    } else if (task.type === 'sequence-dual') {
      interactiveHtml = `
        <div class="sequence-strip" aria-label="Последовательность гирлянды">
          ${task.sequence.map(item => `
            <div class="seq-item">
              <div class="seq-icon-box">${SVG_ASSETS.item(item.icon)}</div>
              <span class="dual-num-badge">${item.num}</span>
            </div>
            <span class="seq-arrow" aria-hidden="true">→</span>
          `).join('')}
          <div class="seq-item mystery" aria-label="Неизвестный элемент">?</div>
        </div>
        <div class="cards-grid-4">
          ${task.options.map((opt, idx) => {
            const solvedMatch = isSolved && opt.value === task.correct;
            const isPrevWrong = !isSolved && triedWrong.has(String(idx));
            return `
              <button type="button" class="choice-card ${solvedMatch ? 'is-correct' : ''} ${isPrevWrong ? 'is-wrong' : ''}" data-opt-index="${idx}" ${isSolved || isPrevWrong ? 'disabled' : ''}>
                ${SVG_ASSETS.item(opt.icon)}
                <span class="dual-num-badge">${opt.num}</span>
                <span>${opt.label}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (task.type === 'equation-visual') {
      interactiveHtml = `
        <div class="equations-board" aria-label="Система уравнений">
          ${task.equations.map(eq => `
            <div class="eq-row ${eq.target ? 'eq-target' : ''}">
              ${eq.parts.map(p => typeof p === 'string'
                ? `<span>${p}</span>`
                : `<span class="eq-icon">${SVG_ASSETS.item(p.icon)}</span>`
              ).join('')}
            </div>
          `).join('')}
        </div>
        ${task.inputMode === 'number'
          ? `
            <div class="cipher-input-row number-input-row">
              <input type="text" inputmode="numeric" pattern="[0-9]*"
                class="text-answer-input is-numeric ${isSolved ? 'is-correct' : ''}" id="number-answer-input"
                placeholder="${task.placeholder || 'Введи число'}" autocomplete="off"
                value="${isSolved ? task.correct : ''}" ${isSolved ? 'disabled' : ''}>
              ${!isSolved
                ? `<button type="button" class="btn btn-primary" id="btn-check-number">${SVG_ASSETS.ui('check')}<span>Проверить ответ</span></button>`
                : ''}
            </div>
          `
          : `
            <div class="options-list">
              ${task.options.map((opt, idx) => {
                const solvedMatch = isSolved && opt === task.correct;
                const isPrevWrong = !isSolved && triedWrong.has(String(idx));
                return `
                  <button type="button" class="option-btn ${solvedMatch ? 'is-correct' : ''} ${isPrevWrong ? 'is-wrong' : ''}" data-opt-index="${idx}" ${isSolved || isPrevWrong ? 'disabled' : ''}>
                    <span class="option-key">${idx + 1}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join('')}
            </div>
          `}
      `;
    } else if (task.type === 'number-input') {
      interactiveHtml = `
        <div class="cipher-input-row number-input-row">
          <input type="text" inputmode="numeric" pattern="[0-9]*"
            class="text-answer-input is-numeric ${isSolved ? 'is-correct' : ''}" id="number-answer-input"
            placeholder="${task.placeholder || 'Введи число'}" autocomplete="off"
            value="${isSolved ? task.correct : ''}" ${isSolved ? 'disabled' : ''}>
          ${!isSolved
            ? `<button type="button" class="btn btn-primary" id="btn-check-number">${SVG_ASSETS.ui('check')}<span>Проверить ответ</span></button>`
            : ''}
        </div>
      `;
    } else if (task.type === 'url-choice') {
      interactiveHtml = `
        <div class="options-list single-col">
          ${task.options.map((opt, idx) => {
            const solvedMatch = isSolved && opt === task.correct;
            const isPrevWrong = !isSolved && triedWrong.has(String(idx));
            return `
              <button type="button" class="option-btn is-url ${solvedMatch ? 'is-correct' : ''} ${isPrevWrong ? 'is-wrong' : ''}" data-opt-index="${idx}" ${isSolved || isPrevWrong ? 'disabled' : ''}>
                <span class="option-key">${idx + 1}</span>
                ${SVG_ASSETS.ui('globe')}
                <span>${opt}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (task.type === 'chat-choice') {
      interactiveHtml = `
        <div class="chat-list">
          ${task.messages.map((m, idx) => {
            const solvedMatch = isSolved && m.id === task.correct;
            const isPrevWrong = !isSolved && triedWrong.has(String(idx));
            return `
              <button type="button" class="chat-card ${solvedMatch ? 'is-correct' : ''} ${isPrevWrong ? 'is-wrong' : ''}" data-opt-index="${idx}" ${isSolved || isPrevWrong ? 'disabled' : ''}>
                <span class="chat-sender">
                  ${SVG_ASSETS.ui('chat')}
                  <span>${m.sender}</span>
                  <span class="chat-email">${m.email}</span>
                </span>
                <span class="chat-text">«${m.text}»</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (task.type === 'checklist-multi') {
      needsCheckBtn = !isSolved;
      interactiveHtml = `
        <div class="checklist-grid">
          ${task.items.map(item => {
            const solvedHit = isSolved && item.isTarget;
            return `
              <button type="button" class="check-option ${solvedHit ? 'selected is-correct' : ''}"
                data-check-id="${item.id}" aria-pressed="${solvedHit ? 'true' : 'false'}" ${isSolved ? 'disabled' : ''}>
                <span class="check-box-indicator">${solvedHit ? '✓' : ''}</span>
                <span>${item.text}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (task.type === 'cipher-input') {
      interactiveHtml = `
        <div class="cipher-box">${task.cipher}</div>
        <div class="cipher-input-row">
          <input type="text" class="text-answer-input ${isSolved ? 'is-correct' : ''}" id="cipher-text-input"
            placeholder="${task.placeholder}" autocomplete="off"
            value="${isSolved ? task.correct : ''}" ${isSolved ? 'disabled' : ''}>
          ${!isSolved
            ? `<button type="button" class="btn btn-primary" id="btn-check-cipher">${SVG_ASSETS.ui('check')}<span>Проверить слово</span></button>`
            : ''}
        </div>
        <div class="alpha-toggle-row">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-alpha" aria-expanded="${this.alphabetOpen ? 'true' : 'false'}">
            ${SVG_ASSETS.ui('book')}
            <span>${this.alphabetOpen ? 'Скрыть алфавит' : 'Показать алфавит'}</span>
          </button>
        </div>
        <div id="alphabet-panel" class="alphabet-panel ${this.alphabetOpen ? '' : 'hidden'}">
          <div class="alphabet-rule">
            Алфавит пронумерован от 1 до 32 (без буквы Ё). <em>Нажми на любую букву, чтобы выделить её.</em>
          </div>
          <div class="alphabet-grid">
            ${GAME_DATA.alphabet.map((letter, idx) => `
              <button type="button" class="alpha-cell" data-alpha="${idx + 1}" aria-pressed="false">
                <span class="alpha-letter">${letter}</span>
                <span class="alpha-num">${idx + 1}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    } else if (task.type === 'grid-algo') {
      const cols = ['A', 'B', 'C', 'D', 'E'];
      let gridCells = `<div></div>` + cols.map(c => `<div class="grid-axis">${c}</div>`).join('');
      for (let r = 1; r <= 5; r++) {
        gridCells += `<div class="grid-axis">${r}</div>`;
        for (const c of cols) {
          const coord = `${c}${r}`;
          const isStart = coord === task.startCell;
          const isHouse = task.houses.includes(coord);
          const isPath = isSolved && task.pathCells.includes(coord);
          const isCorrectCell = isSolved && coord === task.correct;
          const isPrevWrong = !isSolved && triedWrong.has(coord);
          const cls = [
            'grid-cell-btn',
            isStart ? 'is-start' : '',
            isPath ? 'is-path' : '',
            isCorrectCell ? 'is-correct' : '',
            isPrevWrong ? 'is-wrong' : ''
          ].filter(Boolean).join(' ');
          const content = isStart
            ? `${SVG_ASSETS.item('sleigh')}<span>${coord}</span>`
            : (isHouse ? `${SVG_ASSETS.item('house')}<span>${coord}</span>` : `<span>${coord}</span>`);
          gridCells += `<button type="button" class="${cls}" data-coord="${coord}" aria-label="Клетка ${coord}" ${isSolved || isPrevWrong ? 'disabled' : ''}>${content}</button>`;
        }
      }
      interactiveHtml = `
        <div class="algo-layout">
          <div class="algo-code-card">
            <div class="algo-code-heading">Алгоритм маршрута саней</div>
            <div class="algo-code-lines">
              ${task.codeLines.map(l => `<div class="algo-line ${l.kind === 'loop' ? 'is-loop' : (l.kind === 'indent' ? 'is-indent' : '')}">${l.text}</div>`).join('')}
            </div>
          </div>
          <div class="sleigh-grid-wrap">
            <div class="sleigh-grid" role="group" aria-label="Координатная сетка 5 на 5">${gridCells}</div>
          </div>
        </div>
      `;
    } else {
      interactiveHtml = `
        <div class="options-list">
          ${task.options.map((opt, idx) => {
            const solvedMatch = isSolved && opt === task.correct;
            const isPrevWrong = !isSolved && triedWrong.has(String(idx));
            return `
              <button type="button" class="option-btn ${solvedMatch ? 'is-correct' : ''} ${isPrevWrong ? 'is-wrong' : ''}" data-opt-index="${idx}" ${isSolved || isPrevWrong ? 'disabled' : ''}>
                <span class="option-key">${idx + 1}</span>
                <span>${opt}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    root.innerHTML = `
      <div class="task-meta">
        <span class="stage-tag">Локация №${stage.number} · ${stage.locationName}</span>
        <div class="task-meta-right">
          <span id="task-reward-chip" class="task-reward-chip"></span>
          <span class="task-step-counter">Шаг ${this.state.currentTask + 1} из ${stage.tasks.length}</span>
        </div>
      </div>
      ${this.state.currentTask === 0 ? `<div class="task-story">${stage.intro}</div>` : ''}
      <h2 class="task-title">${task.title}</h2>
      <p class="task-question">${task.question}</p>

      ${interactiveHtml}

      <div id="hint-box" class="hint-box ${isHintUsed && !isSolved ? '' : 'hidden'}">
        ${SVG_ASSETS.ui('bulb')}
        <div><strong>Подсказка:</strong> ${task.hint}</div>
      </div>

      <div class="btn-row">
        ${needsCheckBtn
          ? `<button type="button" class="btn btn-primary" id="btn-check-multi">${SVG_ASSETS.ui('check')}<span>Проверить выбор</span></button>`
          : ''}
        <button type="button" class="btn btn-secondary" id="btn-show-hint" aria-expanded="${isHintUsed && !isSolved ? 'true' : 'false'}"></button>
        <span id="hint-timer-note" class="hint-timer-note"></span>
      </div>

      <div id="feedback-area"></div>
    `;

    this.updateHintControls();
    this.updateTaskRewardChip();

    const hintBtn = document.getElementById('btn-show-hint');
    const hintBox = document.getElementById('hint-box');
    hintBtn.addEventListener('click', () => {
      if (hintBtn.disabled) return;
      SOUND_ENGINE.click();
      const solvedNow = Boolean(this.state.completedTasks[task.id]);
      if (!solvedNow && !this.state.usedHints[task.id]) {
        this.state.usedHints[task.id] = true;
        this.persist();
        hintBox.classList.remove('hidden');
        hintBtn.setAttribute('aria-expanded', 'true');
        this.showGrinch(this.pickQuote('hintUsed'));
      } else {
        const isOpen = !hintBox.classList.toggle('hidden');
        hintBtn.setAttribute('aria-expanded', String(isOpen));
      }
      this.updateHintControls();
      this.updateTaskRewardChip();
    });

    if (task.type === 'multi-select' && !isSolved) {
      root.querySelectorAll('.captcha-tile').forEach(tile => {
        tile.addEventListener('click', () => {
          SOUND_ENGINE.click();
          const id = tile.dataset.id;
          if (this.multiSelection.has(id)) {
            this.multiSelection.delete(id);
            tile.classList.remove('selected');
            tile.setAttribute('aria-pressed', 'false');
          } else {
            this.multiSelection.add(id);
            tile.classList.add('selected');
            tile.setAttribute('aria-pressed', 'true');
          }
        });
      });
      document.getElementById('btn-check-multi').addEventListener('click', () => {
        if (this.multiSelection.size === 0) {
          SOUND_ENGINE.error();
          this.renderNotice('Сначала выбери подходящие карточки на экране.');
          return;
        }
        const targetIds = task.items.filter(i => i.isTarget).map(i => i.id);
        const ok = this.multiSelection.size === targetIds.length &&
          targetIds.every(id => this.multiSelection.has(id));
        this.handleAnswer(task, ok, null);
      });
    } else if (task.type === 'checklist-multi' && !isSolved) {
      root.querySelectorAll('.check-option').forEach(optBtn => {
        optBtn.addEventListener('click', () => {
          SOUND_ENGINE.click();
          const id = optBtn.dataset.checkId;
          const box = optBtn.querySelector('.check-box-indicator');
          if (this.multiSelection.has(id)) {
            this.multiSelection.delete(id);
            optBtn.classList.remove('selected');
            optBtn.setAttribute('aria-pressed', 'false');
            box.textContent = '';
          } else {
            this.multiSelection.add(id);
            optBtn.classList.add('selected');
            optBtn.setAttribute('aria-pressed', 'true');
            box.textContent = '✓';
          }
        });
      });
      document.getElementById('btn-check-multi').addEventListener('click', () => {
        if (this.multiSelection.size === 0) {
          SOUND_ENGINE.error();
          this.renderNotice('Отметь хотя бы один вариант перед проверкой.');
          return;
        }
        const targetIds = task.items.filter(i => i.isTarget).map(i => i.id);
        const ok = this.multiSelection.size === targetIds.length &&
          targetIds.every(id => this.multiSelection.has(id));
        this.handleAnswer(task, ok, null);
      });
    } else if (isNumberInputTask) {
      const inp = document.getElementById('number-answer-input');
      const checkBtn = document.getElementById('btn-check-number');
      if (!isSolved && inp && checkBtn) {
        const submitNumber = () => {
          const raw = inp.value.replace(/\s+/g, '');
          if (!raw) {
            SOUND_ENGINE.error();
            this.renderNotice('Сначала введи число в поле.');
            inp.focus();
            return;
          }
          if (!/^\d+$/.test(raw)) {
            SOUND_ENGINE.error();
            this.renderNotice('Введи только целое число без лишних символов.');
            inp.focus();
            return;
          }
          this.handleAnswer(task, String(Number(raw)) === String(task.correct), inp);
        };
        checkBtn.addEventListener('click', submitNumber);
        inp.addEventListener('input', () => inp.classList.remove('is-wrong'));
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') submitNumber();
        });
      }
    } else if (task.type === 'cipher-input') {
      const inp = document.getElementById('cipher-text-input');
      const checkBtn = document.getElementById('btn-check-cipher');
      if (!isSolved && inp && checkBtn) {
        const submitCipher = () => {
          const normalized = inp.value.trim().toUpperCase().replace(/Ё/g, 'Е');
          if (!normalized) {
            SOUND_ENGINE.error();
            this.renderNotice('Сначала введи расшифрованное слово в поле.');
            inp.focus();
            return;
          }
          this.handleAnswer(task, normalized === task.correct, inp);
        };
        checkBtn.addEventListener('click', submitCipher);
        inp.addEventListener('input', () => inp.classList.remove('is-wrong'));
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') submitCipher();
        });
      }
      const toggleAlphaBtn = document.getElementById('btn-toggle-alpha');
      if (toggleAlphaBtn) {
        toggleAlphaBtn.addEventListener('click', () => {
          SOUND_ENGINE.click();
          this.alphabetOpen = !this.alphabetOpen;
          document.getElementById('alphabet-panel').classList.toggle('hidden', !this.alphabetOpen);
          toggleAlphaBtn.setAttribute('aria-expanded', String(this.alphabetOpen));
          toggleAlphaBtn.innerHTML = `${SVG_ASSETS.ui('book')}<span>${this.alphabetOpen ? 'Скрыть алфавит' : 'Показать алфавит'}</span>`;
        });
        root.querySelectorAll('.alpha-cell').forEach(cell => {
          cell.addEventListener('click', () => {
            SOUND_ENGINE.click();
            const active = cell.classList.toggle('highlighted');
            cell.setAttribute('aria-pressed', String(active));
          });
        });
      }
    } else if (task.type === 'grid-algo' && !isSolved) {
      root.querySelectorAll('.grid-cell-btn').forEach(cell => {
        cell.addEventListener('click', () => {
          if (cell.disabled) return;
          const ok = cell.dataset.coord === task.correct;
          this.handleAnswer(task, ok, cell, cell.dataset.coord);
        });
      });
    } else {
      root.querySelectorAll('[data-opt-index]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (this.state.completedTasks[task.id] || btn.disabled) return;
          const idx = Number(btn.dataset.optIndex);
          let pickedValue;
          if (task.type === 'chat-choice') {
            pickedValue = task.messages[idx].id;
          } else if (task.type === 'matrix-choice' || task.type === 'sequence-dual') {
            pickedValue = task.options[idx].value;
          } else {
            pickedValue = task.options[idx];
          }
          this.handleAnswer(task, pickedValue === task.correct, btn, String(idx));
        });
      });
    }

    if (isSolved) {
      const earned = this.state.taskEarnedPoints[task.id] ?? this.getTaskPotentialScore(task.id);
      this.renderFeedback(true, task.successText, earned);
    }
  },

  handleAnswer(task, isCorrect, clickedEl, choiceKey = null) {
    if (this.state.completedTasks[task.id]) return;

    this.state.taskAttempts[task.id] = (this.state.taskAttempts[task.id] || 0) + 1;

    if (isCorrect) {
      SOUND_ENGINE.success();
      const earned = this.getTaskPotentialScore(task.id);
      this.state.completedTasks[task.id] = true;
      this.state.taskEarnedPoints[task.id] = earned;
      this.state.score += earned;

      if (clickedEl) clickedEl.classList.add('is-correct');

      if (task.type === 'multi-select') {
        document.querySelectorAll('.captcha-tile').forEach(tile => {
          tile.disabled = true;
          if (tile.classList.contains('selected')) tile.classList.add('is-correct');
        });
        const checkBtn = document.getElementById('btn-check-multi');
        if (checkBtn) checkBtn.remove();
      } else if (task.type === 'checklist-multi') {
        document.querySelectorAll('.check-option').forEach(opt => {
          opt.disabled = true;
          if (opt.classList.contains('selected')) opt.classList.add('is-correct');
        });
        const checkBtn = document.getElementById('btn-check-multi');
        if (checkBtn) checkBtn.remove();
      } else if (task.type === 'number-input' || (task.type === 'equation-visual' && task.inputMode === 'number')) {
        const inp = document.getElementById('number-answer-input');
        if (inp) { inp.value = task.correct; inp.disabled = true; inp.classList.remove('is-wrong'); inp.classList.add('is-correct'); }
        const checkBtn = document.getElementById('btn-check-number');
        if (checkBtn) checkBtn.remove();
      } else if (task.type === 'cipher-input') {
        const inp = document.getElementById('cipher-text-input');
        if (inp) { inp.value = task.correct; inp.disabled = true; inp.classList.remove('is-wrong'); inp.classList.add('is-correct'); }
        const checkBtn = document.getElementById('btn-check-cipher');
        if (checkBtn) checkBtn.remove();
      } else if (task.type === 'grid-algo') {
        document.querySelectorAll('.grid-cell-btn').forEach(cell => {
          cell.disabled = true;
          if (task.pathCells.includes(cell.dataset.coord)) cell.classList.add('is-path');
          if (cell.dataset.coord === task.correct) cell.classList.add('is-correct');
        });
      } else {
        document.querySelectorAll('[data-opt-index]').forEach(btn => {
          btn.disabled = true;
        });
      }

      if (task.isHard) {
        this.showGrinch(this.pickQuote('hard'));
      } else if (Math.random() < 0.55) {
        this.showGrinch(this.pickQuote('correct'));
      }

      this.persist();
      this.updateHUD();
      this.updateHintControls();
      this.updateTaskRewardChip();
      this.renderFeedback(true, task.successText, earned);
    } else {
      SOUND_ENGINE.error();
      this.state.mistakes += 1;
      this.state.taskMistakes[task.id] = (this.state.taskMistakes[task.id] || 0) + 1;

      if (clickedEl) {
        clickedEl.classList.add('is-wrong');
        if (choiceKey !== null) {
          clickedEl.disabled = true;
          const prev = this.state.wrongChoices[task.id] || [];
          if (!prev.includes(choiceKey)) this.state.wrongChoices[task.id] = [...prev, choiceKey];
        }
      }

      const potentialAfter = this.getTaskPotentialScore(task.id);
      this.showGrinch(this.pickQuote('error'));
      this.persist();
      this.updateTaskRewardChip();
      this.renderFeedback(false, task.errorText, potentialAfter);
    }
  },

  renderNotice(text) {
    const area = document.getElementById('feedback-area');
    if (!area) return;
    area.innerHTML = `
      <div class="feedback-box error" role="alert">
        <div class="feedback-title">
          ${SVG_ASSETS.ui('alert')}
          <span>${text}</span>
        </div>
      </div>
    `;
  },

  renderFeedback(isCorrect, text, pointsValue = 100) {
    const area = document.getElementById('feedback-area');
    if (!area) return;

    if (isCorrect) {
      const stage = GAME_DATA.stages[this.state.currentStage];
      const isLastTask = this.state.currentTask === stage.tasks.length - 1;
      const isReduced = pointsValue < 100;
      const ptsLabel = isReduced ? `+${pointsValue} очков (с учётом штрафов)` : `+${pointsValue} очков`;
      area.innerHTML = `
        <div class="feedback-box success" role="status">
          <div class="feedback-title">
            ${SVG_ASSETS.ui('checkCircle')}
            <span>Верно!</span>
            <span class="feedback-points-pill ${isReduced ? 'is-penalized' : ''}">${ptsLabel}</span>
          </div>
          <p>${text}</p>
          <div class="feedback-actions">
            <button type="button" class="btn btn-primary" id="btn-next-step">
              <span>${isLastTask ? 'Завершить локацию' : 'Следующее задание'}</span>
              ${SVG_ASSETS.ui('arrowRight')}
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-next-step').addEventListener('click', () => {
        SOUND_ENGINE.click();
        if (isLastTask) {
          this.completeCurrentStage();
        } else {
          this.goTo('task', this.state.currentStage, this.state.currentTask + 1);
        }
      });
    } else {
      const penaltyBadge = pointsValue > GAME_DATA.minTaskReward
        ? `−${GAME_DATA.mistakePenalty} к награде · сейчас +${pointsValue}`
        : `Минимальная награда: +${GAME_DATA.minTaskReward}`;
      area.innerHTML = `
        <div class="feedback-box error" role="alert">
          <div class="feedback-title">
            ${SVG_ASSETS.ui('xCircle')}
            <span>Пока неверно — попробуй ещё раз!</span>
            <span class="feedback-points-pill is-penalized">${penaltyBadge}</span>
          </div>
          <p>${text}</p>
        </div>
      `;
    }
  },

  completeCurrentStage() {
    const idx = this.state.currentStage;
    const firstClear = !this.state.completedStages[idx];

    if (firstClear) {
      this.state.completedStages[idx] = true;
      this.state.unlockedDigits[idx] = this.decodeStageCode(idx);

      const stage = GAME_DATA.stages[idx];
      const flawless = stage.tasks.every(t =>
        (this.state.taskMistakes[t.id] || 0) === 0 && !this.state.usedHints[t.id]
      );
      if (flawless) {
        this.state.flawlessStages[idx] = true;
        this.state.score += 50;
      }
    }

    SOUND_ENGINE.unlock();
    this.persist();
    this.goTo('stage-clear', idx, 0);

    if (firstClear) {
      const stageQuote = GAME_DATA.grinchQuotes.stageClear[idx];
      if (stageQuote) this.showGrinch(stageQuote);
    }
  },

  renderStageClear(root) {
    const idx = this.state.currentStage;
    const stage = GAME_DATA.stages[idx];
    const unlockedPair = this.state.unlockedDigits[idx] || this.decodeStageCode(idx);
    const flawless = this.state.flawlessStages[idx];
    const allDone = this.state.completedStages.every(Boolean);
    const hasNextStage = idx + 1 < GAME_DATA.stages.length;

    const nextLabel = allDone
      ? (this.state.systemRestored ? 'Перейти к итогам' : 'К Главной Ёлке (Финал)')
      : 'К следующей локации';

    root.innerHTML = `
      <div class="center-stage-box">
        <span class="stage-badge badge-completed">
          ${SVG_ASSETS.ui('check')}
          <span>Локация №${stage.number} пройдена</span>
        </span>
        <h2 class="stage-clear-heading">${stage.locationName}: ${stage.title}</h2>
        <p class="stage-clear-text">${stage.completeText}</p>
        <div class="big-digit-reveal" aria-label="Открытая пара символов кода: ${unlockedPair}">${unlockedPair}</div>
        ${flawless
          ? `<div class="metric-chip gold">${SVG_ASSETS.ui('star')}<span>Бонус за чистую локацию без ошибок и подсказок: +50 очков</span></div>`
          : ''}
        <div class="btn-row btn-row-center">
          <button type="button" class="btn btn-primary" id="btn-after-stage">
            <span>${nextLabel}</span>
            ${SVG_ASSETS.ui('arrowRight')}
          </button>
          <button type="button" class="btn btn-secondary" id="btn-back-hub">На карту мира</button>
        </div>
      </div>
    `;

    document.getElementById('btn-after-stage').addEventListener('click', () => {
      SOUND_ENGINE.click();
      if (allDone) {
        if (!this.state.systemRestored) this.showGrinch(this.pickQuote('beforeFinale'));
        this.goTo(this.state.systemRestored ? 'results' : 'finale');
      } else if (hasNextStage) {
        this.goTo('task', idx + 1, 0);
      } else {
        this.goTo('hub');
      }
    });
    document.getElementById('btn-back-hub').addEventListener('click', () => {
      SOUND_ENGINE.click();
      this.goTo('hub');
    });
  },

  renderFinale(root) {
    root.innerHTML = `
      <div class="center-stage-box">
        <span class="stage-badge badge-available">Главная Ёлка · Финальный терминал</span>
        <h2 class="stage-clear-heading">Спасение Нового года</h2>
        <p class="stage-clear-text">
          Все четыре рубежа Гринча пройдены! Введи собранный 8-значный секретный код (4 пары из верхней панели), чтобы запустить новогоднюю доставку.
        </p>

        <div class="code-inputs-row" role="group" aria-label="Ввод восьмизначного кода">
          <div class="code-pair-group">
            <input type="text" inputmode="numeric" maxlength="1" class="code-input" id="ci-0" aria-label="Символ 1" autocomplete="off">
            <input type="text" inputmode="numeric" maxlength="1" class="code-input" id="ci-1" aria-label="Символ 2" autocomplete="off">
          </div>
          <div class="code-pair-group">
            <input type="text" inputmode="numeric" maxlength="1" class="code-input" id="ci-2" aria-label="Символ 3" autocomplete="off">
            <input type="text" inputmode="numeric" maxlength="1" class="code-input" id="ci-3" aria-label="Символ 4" autocomplete="off">
          </div>
          <div class="code-pair-group">
            <input type="text" inputmode="numeric" maxlength="1" class="code-input" id="ci-4" aria-label="Символ 5" autocomplete="off">
            <input type="text" inputmode="numeric" maxlength="1" class="code-input" id="ci-5" aria-label="Символ 6" autocomplete="off">
          </div>
          <div class="code-pair-group">
            <input type="text" inputmode="numeric" maxlength="1" class="code-input" id="ci-6" aria-label="Символ 7" autocomplete="off">
            <input type="text" inputmode="numeric" maxlength="1" class="code-input" id="ci-7" aria-label="Символ 8" autocomplete="off">
          </div>
        </div>

        <button type="button" class="btn btn-gold btn-lg btn-wide" id="btn-restore-sys">
          ${SVG_ASSETS.ui('spark')}
          <span>Восстановить систему</span>
        </button>

        <div id="finale-feedback" class="finale-feedback-wrap"></div>
      </div>
    `;

    const inputs = [0, 1, 2, 3, 4, 5, 6, 7].map(i => document.getElementById(`ci-${i}`));
    inputs[0].focus();

    inputs.forEach((inp, i) => {
      inp.addEventListener('input', e => {
        const val = e.target.value.replace(/\D/g, '').slice(0, 1);
        e.target.value = val;
        if (val && i < 7) inputs[i + 1].focus();
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !inp.value && i > 0) {
          inputs[i - 1].focus();
        } else if (e.key === 'Enter') {
          document.getElementById('btn-restore-sys').click();
        }
      });
      inp.addEventListener('paste', e => {
        e.preventDefault();
        const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 8);
        pasted.split('').forEach((ch, idx) => { if (inputs[idx]) inputs[idx].value = ch; });
        if (pasted.length > 0) inputs[Math.min(pasted.length, 7)].focus();
      });
    });

    document.getElementById('btn-restore-sys').addEventListener('click', () => {
      const code = inputs.map(i => i.value).join('');
      if (this.state.completedStages.every(Boolean) && this.verifyFinalCode(code)) {
        this.state.systemRestored = true;
        this.state.finishedAt = Date.now();
        this.stopTimer();
        document.body.setAttribute('data-system-status', 'online');
        SOUND_ENGINE.victory();
        VISUAL_FX.burstConfetti();
        this.persist();
        this.goTo('victory');
      } else {
        SOUND_ENGINE.error();
        document.getElementById('finale-feedback').innerHTML = `
          <div class="feedback-box error" role="alert">
            <div class="feedback-title">
              ${SVG_ASSETS.ui('xCircle')}
              <span>Код не подошёл</span>
            </div>
            <p>Проверь все 4 пары символов в верхней панели и попробуй снова!</p>
          </div>
        `;
      }
    });
  },

  renderVictory(root) {
    root.innerHTML = `
      <div class="center-stage-box">
        <span class="stage-badge badge-completed">
          ${SVG_ASSETS.ui('checkCircle')}
          <span>Система: ONLINE</span>
        </span>
        <h2 class="stage-clear-heading victory">Система восстановлена!</h2>
        <p class="stage-clear-text">Все подарки снова на своих местах. Новогодняя доставка запущена по всей стране!</p>

        <div class="delivery-map-wrap">
          ${SVG_ASSETS.deliveryMap()}
        </div>

        <div class="victory-grinch-card">
          <div class="victory-grinch-avatar">${SVG_ASSETS.grinchAvatarImg()}</div>
          <div class="victory-grinch-copy">
            <div class="victory-grinch-name">Гринч</div>
            <p>«ЧТО?! Я ведь поставил и матрицу, и фишинг, и шифр Цезаря, и цикл для саней — а вы всё равно взломали мою защиту! Ладно, сдаюсь... С Новым годом, крутые спасатели праздника!»</p>
          </div>
        </div>

        <button type="button" class="btn btn-primary btn-lg btn-wide" id="btn-show-results">
          ${SVG_ASSETS.ui('trophy')}
          <span>Посмотреть результат</span>
        </button>
      </div>
    `;

    document.getElementById('btn-show-results').addEventListener('click', () => {
      SOUND_ENGINE.click();
      this.goTo('results');
    });
  },

  renderResults(root) {
    const solvedCount = Object.keys(this.state.completedTasks).length;
    const flawlessCount = this.state.flawlessStages.filter(Boolean).length;
    const hintsCount = Object.keys(this.state.usedHints).length;

    const unlockedAch = {
      captcha: this.state.completedStages[0],
      factory: this.state.completedStages[1],
      security: this.state.completedStages[2],
      cipher: this.state.completedStages[3],
      savior: this.state.systemRestored,
      hacker: this.state.score >= 1400
    };

    root.innerHTML = `
      <div class="results-header">
        <span class="stage-badge badge-completed">
          ${SVG_ASSETS.ui('tree')}
          <span>Победа</span>
        </span>
        <h2 class="stage-clear-heading victory">Миссия выполнена!</h2>
        <p class="stage-clear-text">
          Ты прошёл все испытания, перехитрил Гринча и вернул Новый год!
        </p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">${this.formatScore(this.state.score)}<span class="stat-sub"> / 1&nbsp;400</span></div>
          <div class="stat-label">${hintsCount > 0 ? `Очки · подсказок: ${hintsCount}` : 'Набранные очки'}</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${solvedCount}<span class="stat-sub"> / 12</span></div>
          <div class="stat-label">Решено заданий</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${this.state.mistakes}</div>
          <div class="stat-label">Ошибок</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${this.formatTime(this.state.elapsedSeconds)}</div>
          <div class="stat-label">Время миссии</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${flawlessCount}<span class="stat-sub"> / 4</span></div>
          <div class="stat-label">Чистых локаций</div>
        </div>
      </div>

      <div class="btn-row btn-row-center results-actions">
        <button type="button" class="btn btn-primary" id="btn-play-again">
          ${SVG_ASSETS.ui('reset')}
          <span>Играть ещё раз</span>
        </button>
        <button type="button" class="btn btn-gold" id="btn-focus-ach">
          ${SVG_ASSETS.ui('award')}
          <span>Показать достижения</span>
        </button>
      </div>

      <section id="achievements-section" class="achievements-section" tabindex="-1">
        <h3 class="achievements-heading">Полученные достижения</h3>
        <div class="achievements-grid">
          ${GAME_DATA.achievements.map(a => {
            const isEarned = Boolean(unlockedAch[a.id]);
            return `
              <div class="ach-card ${isEarned ? '' : 'locked'}">
                <div class="ach-icon">${SVG_ASSETS.item(a.icon)}</div>
                <div>
                  <div class="ach-title">
                    <span>${a.title}</span>
                    ${SVG_ASSETS.ui(isEarned ? 'check' : 'lock')}
                  </div>
                  <div class="ach-desc">${a.desc}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;

    document.getElementById('btn-play-again').addEventListener('click', () => {
      SOUND_ENGINE.click();
      this.resetGame();
    });

    document.getElementById('btn-focus-ach').addEventListener('click', () => {
      SOUND_ENGINE.click();
      const sec = document.getElementById('achievements-section');
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      sec.focus();
    });
  }
};

window.addEventListener('DOMContentLoaded', () => {
  GAME_ENGINE.init();
});

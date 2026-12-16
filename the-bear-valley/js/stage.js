(() => {
  'use strict';

  const BV = (window.BearValley = window.BearValley || {});

  const SPRITE_PATHS = {
    idle: 'assets/bear-idle.png',
    happy: 'assets/bear-happy.png',
    error: 'assets/bear-error.png',
    sleepy: 'assets/bear-sleepy.png'
  };

  const sprites = {};

  let canvas = null;
  let ctx = null;
  let stageW = 540;
  let stageH = 355;
  let rafId = null;
  let lastTs = 0;
  let energyCallback = null;
  let lastRenderedEnergy = 50;
  let reducedMotion = false;

  const scene = {
    location: 'honey',
    mood: 'idle', // idle | wave | happy | focus | error | sleepy
    name: 'Мишка',
    badge1: '?',
    badge2: '',
    energy: 50,
    targetEnergy: 50,
    berries: 0,
    trail: 1,
    owlRewarded: false,
    gladePerBasket: 6,
    gladeRem: 0,
    expertOpt: 'both',
    bounceT: 0,
    confetti: [],
    leaves: [
      { x: 0.11, y: 0.25, s: 0.9, p: 0.3 },
      { x: 0.86, y: 0.20, s: 0.85, p: 1.7 },
      { x: 0.91, y: 0.46, s: 0.78, p: 3.1 },
      { x: 0.18, y: 0.44, s: 0.72, p: 4.5 }
    ],
    clouds: [
      { x: 0.15, y: 0.17, s: 1.0, speed: 0.008 },
      { x: 0.62, y: 0.13, s: 0.82, speed: 0.006 }
    ],
    flowers: [
      { x: 0.09, y: 0.86, c: '#FFFDF8' },
      { x: 0.17, y: 0.92, c: '#F6CA56' },
      { x: 0.52, y: 0.90, c: '#FFFDF8' },
      { x: 0.61, y: 0.85, c: '#F4978E' },
      { x: 0.89, y: 0.91, c: '#F6CA56' }
    ]
  };

  function preloadSprites() {
    if (typeof Image === 'undefined') return;
    Object.entries(SPRITE_PATHS).forEach(([key, src]) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        sprites[key] = img;
        if (reducedMotion && ctx) renderFrame(0, 0.016);
      };
      img.src = src;
    });
  }

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    const radius = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function spawnConfetti() {
    if (reducedMotion) return;
    const colors = ['#E5A932', '#265338', '#52B788', '#D97B3A', '#F6D7AE', '#D44D3E'];
    const cx = stageW * 0.44;
    const cy = stageH * 0.34;
    const spreadX = Math.min(230, stageW * 0.48);
    const spreadY = Math.min(54, stageH * 0.16);
    scene.confetti = Array.from({ length: 48 }, () => ({
      x: cx + (Math.random() - 0.5) * spreadX,
      y: cy + (Math.random() - 0.5) * spreadY,
      vx: (Math.random() - 0.5) * 5.2,
      vy: -3.2 - Math.random() * 4.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 5 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.22,
      life: 1
    }));
  }

  /* ---------------------------------------------------------------------
     Background & Forest Environment
     --------------------------------------------------------------------- */
  function drawForestBg(W, H, t) {
    const isEvening = scene.location === 'owl' || scene.location === 'rest';
    const isVictory = scene.location === 'levelup';

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.75);
    if (isEvening) {
      sky.addColorStop(0, '#16293B');
      sky.addColorStop(0.65, '#254457');
      sky.addColorStop(1, '#31575B');
    } else if (isVictory) {
      sky.addColorStop(0, '#C7E7D5');
      sky.addColorStop(0.55, '#EBF4DA');
      sky.addColorStop(1, '#FCEEC7');
    } else {
      sky.addColorStop(0, '#CBE6DD');
      sky.addColorStop(0.65, '#E4F1E5');
      sky.addColorStop(1, '#F3F2E1');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Victory sunbeams
    if (isVictory) {
      ctx.save();
      ctx.translate(W * 0.5, H * 0.55);
      ctx.rotate(t * 0.15);
      ctx.fillStyle = 'rgba(245, 200, 82, 0.16)';
      for (let i = 0; i < 10; i++) {
        ctx.rotate((Math.PI * 2) / 10);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-26, -W);
        ctx.lineTo(26, -W);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Sun / Moon & Stars
    if (isEvening) {
      const mx = W * 0.84;
      const my = H * 0.20;
      const mg = ctx.createRadialGradient(mx, my, 8, mx, my, 52);
      mg.addColorStop(0, 'rgba(253, 243, 215, 0.35)');
      mg.addColorStop(1, 'rgba(253, 243, 215, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(mx, my, 52, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#FDF3D7';
      ctx.beginPath(); ctx.arc(mx, my, 21, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1E384A';
      ctx.beginPath(); ctx.arc(mx + 8, my - 4, 17, 0, Math.PI * 2); ctx.fill();

      for (let i = 0; i < 16; i++) {
        const sx = (i * 79 + 28) % W;
        const sy = 18 + ((i * 31) % (H * 0.36));
        const twinkle = 0.45 + 0.55 * Math.sin(t * 2.5 + i * 1.4);
        ctx.fillStyle = `rgba(250, 238, 195, ${twinkle.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(sx, sy, 1.3 + twinkle * 1.1, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      const sx = W * 0.84;
      const sy = H * 0.20;
      const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 62);
      sg.addColorStop(0, 'rgba(248, 211, 102, 0.45)');
      sg.addColorStop(1, 'rgba(248, 211, 102, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(sx, sy, 62, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#F9DE8A';
      ctx.beginPath(); ctx.arc(sx, sy, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E8AD36';
      ctx.beginPath(); ctx.arc(sx, sy, 18, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = 'rgba(255, 253, 248, 0.88)';
      scene.clouds.forEach((c) => {
        const cx = ((c.x + t * c.speed) % 1.25 - 0.12) * W;
        const cy = c.y * H;
        ctx.beginPath();
        ctx.arc(cx, cy, 15 * c.s, 0, Math.PI * 2);
        ctx.arc(cx + 15 * c.s, cy - 5 * c.s, 18 * c.s, 0, Math.PI * 2);
        ctx.arc(cx + 32 * c.s, cy, 13 * c.s, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Misty Distant Mountains
    ctx.fillStyle = isEvening ? '#203E44' : '#B5D3BE';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.66);
    ctx.lineTo(W * 0.16, H * 0.46);
    ctx.lineTo(W * 0.34, H * 0.62);
    ctx.lineTo(W * 0.56, H * 0.43);
    ctx.lineTo(W * 0.78, H * 0.60);
    ctx.lineTo(W * 0.94, H * 0.49);
    ctx.lineTo(W, H * 0.56);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

    // Rolling Mid Hill
    ctx.fillStyle = isEvening ? '#23453B' : '#93BC9B';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.68);
    ctx.quadraticCurveTo(W * 0.28, H * 0.56, W * 0.58, H * 0.65);
    ctx.quadraticCurveTo(W * 0.82, H * 0.72, W, H * 0.62);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

    // Layered Swaying Pine Trees
    for (let i = 0; i < 9; i++) {
      const px = (i + 0.25) * (W / 8.5);
      const py = H * 0.69 + (i % 2) * 5;
      const sway = Math.sin(t * 1.4 + i * 0.9) * 2.2;
      const h = 44 + (i % 3) * 14;
      const w = 22 + (i % 2) * 5;
      ctx.fillStyle = isEvening ? '#2A221B' : '#6A472C';
      ctx.fillRect(px - 3, py + 4, 6, 12);
      ctx.fillStyle = isEvening ? '#183329' : '#356647';
      ctx.beginPath();
      ctx.moveTo(px + sway, py - h);
      ctx.lineTo(px - w, py + 8);
      ctx.lineTo(px + w, py + 8);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = isEvening ? '#1F4034' : '#467D59';
      ctx.beginPath();
      ctx.moveTo(px + sway, py - h);
      ctx.lineTo(px - w, py + 8);
      ctx.lineTo(px, py + 8);
      ctx.closePath(); ctx.fill();
    }

    // Foreground Meadow Gradient
    const meadow = ctx.createLinearGradient(0, H * 0.68, 0, H);
    if (isEvening) {
      meadow.addColorStop(0, '#1E4033');
      meadow.addColorStop(1, '#152E24');
    } else {
      meadow.addColorStop(0, '#69A06C');
      meadow.addColorStop(1, '#4C8255');
    }
    ctx.fillStyle = meadow;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.73);
    ctx.quadraticCurveTo(W * 0.34, H * 0.67, W * 0.68, H * 0.74);
    ctx.quadraticCurveTo(W * 0.87, H * 0.77, W, H * 0.72);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

    // Winding Forest Path
    ctx.fillStyle = isEvening ? 'rgba(130, 108, 82, 0.32)' : 'rgba(227, 204, 158, 0.58)';
    ctx.beginPath();
    ctx.moveTo(W * 0.14, H);
    ctx.quadraticCurveTo(W * 0.34, H * 0.86, W * 0.58, H * 0.81);
    ctx.quadraticCurveTo(W * 0.74, H * 0.77, W * 0.86, H * 0.74);
    ctx.lineTo(W * 0.92, H * 0.75);
    ctx.quadraticCurveTo(W * 0.75, H * 0.82, W * 0.60, H * 0.88);
    ctx.quadraticCurveTo(W * 0.42, H * 0.94, W * 0.36, H);
    ctx.closePath(); ctx.fill();

    // Grass Tufts & Tiny Meadow Flowers
    const drawTuft = (gx, gy, sc) => {
      ctx.fillStyle = isEvening ? '#2B5B46' : '#8CC45A';
      ctx.beginPath();
      ctx.moveTo(gx, gy); ctx.lineTo(gx - 9 * sc, gy - 13 * sc); ctx.lineTo(gx - 3 * sc, gy);
      ctx.lineTo(gx, gy - 17 * sc); ctx.lineTo(gx + 4 * sc, gy);
      ctx.lineTo(gx + 10 * sc, gy - 11 * sc); ctx.lineTo(gx + 6 * sc, gy);
      ctx.closePath(); ctx.fill();
    };
    drawTuft(W * 0.11, H * 0.88, 0.95);
    drawTuft(W * 0.55, H * 0.92, 0.85);
    drawTuft(W * 0.86, H * 0.89, 1.0);

    if (!isEvening) {
      scene.flowers.forEach((f, idx) => {
        const fx = f.x * W;
        const fy = f.y * H + Math.sin(t * 2 + idx) * 0.6;
        ctx.fillStyle = f.c;
        ctx.beginPath(); ctx.arc(fx, fy, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E5A932';
        ctx.beginPath(); ctx.arc(fx, fy, 1.4, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Floating Leaves (day) or Glowing Fireflies (evening)
    if (isEvening) {
      for (let i = 0; i < 7; i++) {
        const fx = ((0.12 + i * 0.13) * W) + Math.sin(t * 1.1 + i * 2) * 18;
        const fy = H * (0.44 + (i % 3) * 0.13) + Math.cos(t * 1.4 + i) * 10;
        const glow = 0.4 + 0.6 * Math.abs(Math.sin(t * 2.3 + i * 1.7));
        const fg = ctx.createRadialGradient(fx, fy, 1, fx, fy, 10);
        fg.addColorStop(0, `rgba(255, 224, 114, ${glow.toFixed(2)})`);
        fg.addColorStop(1, 'rgba(255, 224, 114, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(fx, fy, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF6C4';
        ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      scene.leaves.forEach((lf) => {
        const lx = lf.x * W + Math.sin(t * 1.1 + lf.p) * 14;
        const ly = lf.y * H + Math.cos(t * 1.3 + lf.p) * 7;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(Math.sin(t * 1.2 + lf.p) * 0.35 + 0.3);
        ctx.scale(lf.s, lf.s);
        ctx.fillStyle = '#8BC34A';
        ctx.beginPath(); ctx.ellipse(0, 0, 10, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#558B2F'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.stroke();
        ctx.restore();
      });
    }
  }

  /* ---------------------------------------------------------------------
     Location Props (Right side of the scene)
     --------------------------------------------------------------------- */
  function drawLocationProps(W, H, t) {
    const scale = Math.min(W / 540, H / 355);
    const rx = W * 0.76;
    const ry = H * 0.74;

    ctx.save();
    ctx.translate(rx, ry);
    ctx.scale(scale, scale);

    if (scene.location === 'honey') {
      ctx.fillStyle = 'rgba(24, 42, 31, 0.22)';
      ctx.beginPath(); ctx.ellipse(0, 50, 44, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6B472A'; rr(-34, 10, 68, 40, 8); ctx.fill();
      ctx.fillStyle = '#57381F'; rr(12, 10, 22, 40, 7); ctx.fill();
      ctx.fillStyle = '#9C6E44'; ctx.beginPath(); ctx.ellipse(0, 10, 34, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#78502E'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(0, 10, 22, 5, 0, 0, Math.PI * 2); ctx.stroke();
      const bg = ctx.createLinearGradient(-24, 0, 24, 0);
      bg.addColorStop(0, '#F0BC46');
      bg.addColorStop(0.65, '#E5A932');
      bg.addColorStop(1, '#C5861A');
      ctx.fillStyle = bg; rr(-24, -40, 48, 52, 14); ctx.fill();
      ctx.strokeStyle = '#6B472A'; ctx.lineWidth = 2.4; rr(-24, -40, 48, 52, 14); ctx.stroke();
      ctx.fillStyle = '#F7C948';
      ctx.beginPath();
      ctx.moveTo(-18, -38);
      ctx.quadraticCurveTo(-8, -28, -4, -36);
      ctx.quadraticCurveTo(4, -22, 10, -34);
      ctx.quadraticCurveTo(15, -30, 19, -38);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#265338'; rr(-20, -49, 40, 11, 5); ctx.fill();
      ctx.fillStyle = '#FFFDF8'; rr(-16, -20, 32, 17, 5); ctx.fill();
      ctx.fillStyle = '#6B472A'; ctx.font = '800 9.5px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('МЁД', 0, -8);
    }

    if (scene.location === 'badge') {
      const pts = [[-26, -56], [30, -28], [-38, 6], [16, -74]];
      pts.forEach(([sx, sy], i) => {
        const sc = 0.65 + 0.4 * Math.sin(t * 3.5 + i * 1.6);
        ctx.save(); ctx.translate(sx, sy); ctx.scale(sc, sc);
        ctx.fillStyle = i % 2 === 0 ? '#E5A932' : '#FFF4C7';
        ctx.beginPath();
        ctx.moveTo(0, -11); ctx.lineTo(3, -3); ctx.lineTo(11, 0); ctx.lineTo(3, 3);
        ctx.lineTo(0, 11); ctx.lineTo(-3, 3); ctx.lineTo(-11, 0); ctx.lineTo(-3, -3);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      });
    }

    if (scene.location === 'fork') {
      ctx.fillStyle = 'rgba(24, 42, 31, 0.22)';
      ctx.beginPath(); ctx.ellipse(0, 44, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6B472A'; rr(-6, -78, 12, 122, 4); ctx.fill();
      ctx.fillStyle = scene.trail === 1 ? '#E5A932' : '#8C6239';
      rr(-68, -68, 120, 26, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(43, 33, 24, 0.25)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = scene.trail === 1 ? '#261D15' : '#F3EFE6';
      ctx.font = '800 10.5px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('1: Ягодная тропа', -8, -51);
      ctx.fillStyle = scene.trail === 2 ? '#265338' : '#8C6239';
      rr(-50, -34, 120, 26, 6); ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFDF8'; ctx.fillText('2: Лесная тропа', 10, -17);
      if (scene.trail === 1) {
        ctx.fillStyle = '#265338';
        ctx.beginPath(); ctx.arc(40, 28, 18, 0, Math.PI * 2); ctx.arc(54, 32, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#D44D3E';
        [[34, 22], [46, 25], [39, 34], [54, 30]].forEach(([bx, by]) => {
          ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill();
        });
      }
    }

    if (scene.location === 'owl') {
      ctx.strokeStyle = '#5E3D24'; ctx.lineWidth = 11; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-62, -52); ctx.quadraticCurveTo(0, -60, 170, -68); ctx.stroke();
      ctx.fillStyle = '#2E6248';
      ctx.beginPath(); ctx.ellipse(-44, -60, 14, 7, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(54, -66, 15, 7, 0.3, 0, Math.PI * 2); ctx.fill();

      const ox = 8;
      const oy = -88;
      ctx.fillStyle = '#6D503E';
      ctx.beginPath();
      ctx.moveTo(ox - 18, oy - 16); ctx.lineTo(ox - 24, oy - 34); ctx.lineTo(ox - 6, oy - 24);
      ctx.moveTo(ox + 18, oy - 16); ctx.lineTo(ox + 24, oy - 34); ctx.lineTo(ox + 6, oy - 24);
      ctx.fill();
      ctx.fillStyle = '#7D5E4A'; ctx.beginPath(); ctx.ellipse(ox, oy, 24, 30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#EADAC4'; ctx.beginPath(); ctx.ellipse(ox, oy + 9, 15, 17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E5A932';
      ctx.beginPath(); ctx.arc(ox - 7, oy + 27, 4, 0, Math.PI * 2); ctx.arc(ox + 7, oy + 27, 4, 0, Math.PI * 2); ctx.fill();
      const blink = Math.sin(t * 2.1) > 0.94;
      ctx.fillStyle = '#F5C445';
      ctx.beginPath(); ctx.arc(ox - 9, oy - 7, 7, 0, Math.PI * 2); ctx.arc(ox + 9, oy - 7, 7, 0, Math.PI * 2); ctx.fill();
      if (!blink) {
        ctx.fillStyle = '#1C2634';
        ctx.beginPath(); ctx.arc(ox - 9, oy - 7, 3.6, 0, Math.PI * 2); ctx.arc(ox + 9, oy - 7, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFDF8';
        ctx.beginPath(); ctx.arc(ox - 10.5, oy - 8.5, 1.3, 0, Math.PI * 2); ctx.arc(ox + 7.5, oy - 8.5, 1.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#E5A932';
      ctx.beginPath(); ctx.moveTo(ox - 4.5, oy - 1); ctx.lineTo(ox + 4.5, oy - 1); ctx.lineTo(ox, oy + 6.5); ctx.closePath(); ctx.fill();

      if (scene.owlRewarded) {
        const bob = Math.sin(t * 3.5) * 3;
        ctx.fillStyle = '#FDF5DF'; rr(ox - 74, oy - 16 + bob, 42, 26, 9); ctx.fill();
        ctx.strokeStyle = '#E5A932'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#265338'; ctx.font = '800 12.5px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('+10', ox - 53, oy + 1 + bob);
      }
    }

    if (scene.location === 'glade') {
      ctx.fillStyle = 'rgba(24, 42, 31, 0.20)';
      ctx.beginPath(); ctx.ellipse(-4, 40, 72, 10, 0, 0, Math.PI * 2); ctx.fill();
      [-42, 34].forEach((bx, i) => {
        const by = 4;
        ctx.strokeStyle = '#6B472A'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(bx, by, 22, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = '#DE9E42'; rr(bx - 26, by, 52, 34, 9); ctx.fill();
        ctx.fillStyle = '#C6852C'; rr(bx - 26, by + 17, 52, 17, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(107, 71, 42, 0.35)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(bx - 24, by + 11); ctx.lineTo(bx + 24, by + 11); ctx.stroke();
        const hop = Math.abs(Math.sin(t * 3 + i)) * 6;
        ctx.fillStyle = '#D44D3E'; ctx.beginPath(); ctx.arc(bx - 7, by - 4 - hop, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#B83327'; ctx.beginPath(); ctx.arc(bx + 6, by - 3 - hop * 0.6, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#261D15'; ctx.font = '800 14px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(String(scene.gladePerBasket), bx, by + 24);
      });
      ctx.fillStyle = '#265338'; rr(-56, -46, 104, 24, 8); ctx.fill();
      ctx.fillStyle = '#FDF5DF'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`Остаток: ${scene.gladeRem}`, -4, -30);
    }

    if (scene.location === 'expert') {
      const ok2 = scene.expertOpt === 'both' || scene.expertOpt === 'two';
      const ok3 = scene.expertOpt === 'both' || scene.expertOpt === 'three';
      [{ y: -54, label: '2 корзинки', ok: ok2 }, { y: -8, label: '3 корзинки', ok: ok3 }].forEach((it) => {
        ctx.fillStyle = it.ok ? '#265338' : '#6B472A';
        ctx.strokeStyle = it.ok ? '#E5A932' : '#9C7B5C';
        ctx.lineWidth = 2; rr(-68, it.y, 136, 34, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFFDF8'; ctx.font = '700 12px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(it.label, -56, it.y + 21);
        ctx.textAlign = 'right'; ctx.fillStyle = it.ok ? '#F5C445' : '#E8C5BE';
        ctx.fillText(it.ok ? 'Да' : 'Нет', 56, it.y + 21);
      });
    }

    if (scene.location === 'rest') {
      const glowR = 78 + Math.sin(t * 7) * 6;
      const cg = ctx.createRadialGradient(0, 12, 8, 0, 12, glowR);
      cg.addColorStop(0, 'rgba(255, 165, 62, 0.45)');
      cg.addColorStop(1, 'rgba(255, 165, 62, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(0, 12, glowR, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#525C58';
      [[-24, 30], [-12, 34], [0, 35], [13, 34], [24, 30]].forEach(([sx, sy]) => {
        ctx.beginPath(); ctx.ellipse(sx, sy, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = '#6B472A';
      ctx.save(); ctx.translate(0, 26); ctx.rotate(-0.14); rr(-24, -4, 48, 9, 4); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(0, 26); ctx.rotate(0.14); rr(-24, -4, 48, 9, 4); ctx.fill(); ctx.restore();

      const fl = Math.sin(t * 9.5) * 3.5;
      ctx.fillStyle = '#E8612A';
      ctx.beginPath();
      ctx.moveTo(0, -22 + fl);
      ctx.quadraticCurveTo(22, 6, 0, 26);
      ctx.quadraticCurveTo(-22, 6, 0, -22 + fl);
      ctx.fill();
      ctx.fillStyle = '#F6B93B';
      ctx.beginPath();
      ctx.moveTo(0, -6 + fl * 0.5);
      ctx.quadraticCurveTo(11, 10, 0, 24);
      ctx.quadraticCurveTo(-11, 10, 0, -6 + fl * 0.5);
      ctx.fill();

      for (let i = 0; i < 4; i++) {
        const phase = (t * 0.9 + i * 0.27) % 1;
        const ex = Math.sin(phase * 6 + i * 2) * 14;
        const ey = 6 - phase * 58;
        ctx.fillStyle = `rgba(255, 221, 125, ${(1 - phase).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(ex, ey, 2.2 * (1 - phase * 0.5), 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.restore();
  }

  /* ---------------------------------------------------------------------
     Illustrated Bear Sprite + Dynamic Medallion & Living Motion
     --------------------------------------------------------------------- */
  function getActiveSpriteKey() {
    if (scene.mood === 'sleepy') return 'sleepy';
    if (scene.mood === 'error') return 'error';
    if (scene.mood === 'happy' || scene.location === 'levelup') return 'happy';
    return 'idle';
  }

  function drawWoodenMedallion(x, y, t) {
    const swing = Math.sin(t * 2.4) * 0.08;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(swing);

    // Subtle glow behind medallion on badge scene
    if (scene.location === 'badge') {
      const g = ctx.createRadialGradient(0, 22, 6, 0, 22, 42);
      g.addColorStop(0, 'rgba(245, 196, 69, 0.55)');
      g.addColorStop(1, 'rgba(245, 196, 69, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 22, 42, 0, Math.PI * 2); ctx.fill();
    }

    // Gold ring
    ctx.strokeStyle = '#E5A932'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.stroke();

    // Wooden disc with warm shadow
    ctx.fillStyle = 'rgba(43, 33, 24, 0.22)';
    ctx.beginPath(); ctx.arc(2, 27, 25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#EDBE77'; ctx.strokeStyle = '#9E682B'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(0, 25, 25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.strokeStyle = '#D59D4E'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-17, 17); ctx.lineTo(17, 17); ctx.moveTo(-18, 32); ctx.lineTo(18, 32); ctx.stroke();

    ctx.fillStyle = '#4F2D10'; ctx.textAlign = 'center';
    if (scene.badge2) {
      ctx.font = '900 12.5px ui-monospace, monospace'; ctx.fillText(scene.badge1, 0, 23);
      ctx.font = '800 11px ui-monospace, monospace'; ctx.fillText(scene.badge2, 0, 38);
    } else {
      ctx.font = '900 14.5px ui-monospace, monospace'; ctx.fillText(scene.badge1, 0, 30);
    }
    ctx.restore();
  }

  function drawBear(W, H, t) {
    const scale = Math.min(W / 540, H / 355);
    const spriteKey = getActiveSpriteKey();
    const img = sprites[spriteKey] || sprites.idle;

    const isWalking = scene.location === 'fork' && spriteKey === 'idle';
    const isSleepy = spriteKey === 'sleepy';
    const isVictory = spriteKey === 'happy';
    const isError = spriteKey === 'error';

    const walkCycle = isWalking ? t * 5.6 : 0;
    const stepX = isWalking ? Math.sin(t * 2.1) * 9 : 0;
    const walkBob = isWalking ? -Math.abs(Math.sin(walkCycle)) * 6 : 0;
    const walkTilt = isWalking ? Math.sin(walkCycle) * 0.045 : 0;
    const victoryHop = isVictory ? -Math.abs(Math.sin(t * 4.4)) * 12 : 0;
    const bounce = scene.bounceT > 0 ? -Math.sin(scene.bounceT * Math.PI) * 16 : 0;
    const errShake = isError ? Math.sin(t * 15) * 2.5 : 0;
    const breathWave = Math.sin(t * (isSleepy ? 1.7 : 2.5));

    const baseX = W * 0.35 + stepX;
    const baseY = H * 0.90;

    ctx.save();
    ctx.translate(baseX + errShake, baseY);
    ctx.scale(scale, scale);

    // 1. Dynamic Ground Contact Shadow
    const lift = -(bounce + victoryHop + walkBob);
    const shadowScale = Math.max(0.68, 1 - lift / 95);
    ctx.fillStyle = 'rgba(24, 42, 31, 0.26)';
    ctx.beginPath();
    ctx.ellipse(0, -2, (isSleepy ? 76 : 64) * shadowScale, 12 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Warm campfire rim glow when resting
    if (scene.location === 'rest') {
      const fireGlow = ctx.createRadialGradient(95, -55, 10, 45, -75, 165);
      fireGlow.addColorStop(0, 'rgba(255, 168, 76, 0.22)');
      fireGlow.addColorStop(1, 'rgba(255, 168, 76, 0)');
      ctx.fillStyle = fireGlow;
      ctx.beginPath(); ctx.arc(20, -90, 145, 0, Math.PI * 2); ctx.fill();
    }

    // 2. Illustrated Bear Sprite (anchored at bottom-center)
    ctx.save();
    ctx.translate(0, bounce + victoryHop + walkBob);
    ctx.rotate(walkTilt);

    // Subtle organic breathing squash-and-stretch
    const sx = 1 - breathWave * (isSleepy ? 0.018 : 0.011);
    const sy = 1 + breathWave * (isSleepy ? 0.022 : 0.015);
    ctx.scale(sx, sy);

    const targetH = isSleepy ? 228 : 254;
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      const targetW = targetH * (img.naturalWidth / img.naturalHeight);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, -targetW / 2, -targetH + 6, targetW, targetH);
    } else {
      // Soft placeholder while image decodes on first frame
      ctx.fillStyle = 'rgba(185, 102, 44, 0.25)';
      ctx.beginPath(); ctx.ellipse(0, -110, 56, 86, 0, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();

    // 3. Dynamic Wooden Medallion Badge (shown once badge is set or on badge task)
    if (scene.location === 'badge' || (scene.badge1 && scene.badge1 !== '?')) {
      drawWoodenMedallion(92, -172 + bounce * 0.4, t);
    }

    // 4. Floating Status Cues ("?" on error, "Zzz" when sleepy)
    if (isError) {
      const qBob = Math.sin(t * 4) * 3.5;
      ctx.fillStyle = '#BE4235';
      ctx.beginPath(); ctx.arc(68, -222 + qBob, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFDF8'; ctx.font = '800 16px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('?', 68, -216 + qBob);
    } else if (isSleepy) {
      ctx.fillStyle = 'rgba(253, 243, 215, 0.92)';
      ctx.textAlign = 'center';
      for (let i = 0; i < 3; i++) {
        const zp = (t * 0.45 + i * 0.33) % 1;
        const zx = 48 + i * 11 + Math.sin(zp * 4) * 5;
        const zy = -196 - zp * 44;
        ctx.globalAlpha = Math.sin(zp * Math.PI);
        ctx.font = `800 ${11 + i * 2.5}px sans-serif`;
        ctx.fillText('Z', zx, zy);
      }
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  function drawConfetti(dt) {
    const step = dt * 60;
    scene.confetti.forEach((p) => {
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.vy += 0.15 * step;
      p.rot += p.vrot * step;
      p.life -= 0.012 * step;
      if (p.life <= 0) return;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    scene.confetti = scene.confetti.filter((p) => p.life > 0);
  }

  function renderFrame(t, dt) {
    if (!ctx || stageW <= 0 || stageH <= 0) return;
    drawForestBg(stageW, stageH, t);
    drawLocationProps(stageW, stageH, t);
    drawBear(stageW, stageH, t);
    if (scene.confetti.length) drawConfetti(dt);
  }

  function resize() {
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    stageW = rect.width;
    stageH = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(stageW * dpr));
    canvas.height = Math.max(1, Math.floor(stageH * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducedMotion) renderFrame(0, 0.016);
  }

  function animateLoop(ts) {
    if (document.hidden || reducedMotion) {
      rafId = null;
      return;
    }
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    const t = ts / 1000;

    if (scene.bounceT > 0) scene.bounceT = Math.max(0, scene.bounceT - dt * 2.1);
    scene.energy += (scene.targetEnergy - scene.energy) * Math.min(1, dt * 8);
    const rounded = Math.round(scene.energy);
    if (rounded !== lastRenderedEnergy) {
      lastRenderedEnergy = rounded;
      if (typeof energyCallback === 'function') energyCallback(rounded);
    }

    renderFrame(t, dt);
    rafId = requestAnimationFrame(animateLoop);
  }

  function startLoop() {
    if (reducedMotion) {
      renderFrame(0, 0.016);
      return;
    }
    if (!rafId && !document.hidden) {
      lastTs = 0;
      rafId = requestAnimationFrame(animateLoop);
    }
  }

  function init(canvasEl, onEnergyChange) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    energyCallback = onEnergyChange || null;

    preloadSprites();

    const mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = !!(mq && mq.matches);
    if (mq && typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', (e) => {
        reducedMotion = e.matches;
        if (reducedMotion) {
          if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
          scene.confetti = [];
          renderFrame(0, 0.016);
        } else {
          startLoop();
        }
      });
    }

    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      const ro = new ResizeObserver(resize);
      ro.observe(canvas.parentElement);
    }
    window.addEventListener('resize', resize);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      } else {
        startLoop();
      }
    });

    resize();
    startLoop();
  }

  function setScene(ch) {
    scene.location = ch.location || 'honey';
    scene.mood = ch.mood || 'idle';
    scene.name = ch.name || 'Мишка';
    scene.badge1 = ch.badge1 ?? '?';
    scene.badge2 = ch.badge2 ?? '';
    scene.targetEnergy = ch.energy ?? 50;
    scene.berries = ch.berries ?? 0;
    if (ch.trail !== undefined) scene.trail = ch.trail;
    if (ch.owlRewarded !== undefined) scene.owlRewarded = ch.owlRewarded;
    if (ch.gladePerBasket !== undefined) scene.gladePerBasket = ch.gladePerBasket;
    if (ch.gladeRem !== undefined) scene.gladeRem = ch.gladeRem;
    if (ch.expertOpt !== undefined) scene.expertOpt = ch.expertOpt;
    scene.bounceT = reducedMotion ? 0 : 1;
    if (ch.celebrate) spawnConfetti();
    if (reducedMotion) {
      scene.energy = scene.targetEnergy;
      lastRenderedEnergy = Math.round(scene.energy);
      if (typeof energyCallback === 'function') energyCallback(lastRenderedEnergy);
      renderFrame(0, 0.016);
    }
  }

  function setMood(mood) {
    scene.mood = mood;
    if (reducedMotion) renderFrame(0, 0.016);
  }

  function buildChaptersFromStdout(taskId, lines) {
    const chapters = [];
    let name = 'Мишка';
    let energy = 50;
    let berries = 0;
    let badge1 = '?';
    let badge2 = '';
    let badgeHud = '—';

    if (taskId === 1) {
      const m0 = (lines[0] || '').match(/^Привет, (.+)$/);
      const m1 = (lines[1] || '').match(/^Запас сил: (\d+)$/);
      if (m0) name = m0[1];
      if (m1) energy = Number(m1[1]);
      chapters.push({
        label: 'Завтрак', location: 'honey', mood: 'wave', name, energy, berries: 0, badge1, badge2, badgeHud,
        speech: `Привет! Я ${name}. Позавтракал мёдом — запас сил: ${energy}!`
      });
    } else if (taskId === 2) {
      badge1 = lines[1] || '?';
      badge2 = lines[2] || '';
      badgeHud = badge2 ? `${badge1} ${badge2}` : badge1;
      chapters.push({
        label: 'Значок', location: 'badge', mood: 'happy', name, energy, berries: 0, badge1, badge2, badgeHud,
        speech: `Готово! На деревянном значке появилось: ${badgeHud}.`
      });
    } else if (taskId === 3) {
      const m0 = (lines[0] || '').match(/^Осталось сил: (\d+)$/);
      const m1 = (lines[1] || '').match(/^Собрано ягод: (\d+)$/);
      if (m0) energy = Number(m0[1]);
      if (m1) berries = Number(m1[1]);
      const trail = berries > 0 ? 1 : 2;
      chapters.push({
        label: 'Развилка', location: 'fork', mood: trail === 1 ? 'happy' : 'idle', name, energy, berries, trail, badge1, badge2, badgeHud,
        speech: trail === 1
          ? `Ягодная тропа! Осталось сил: ${energy}, собрано ягод: ${berries}.`
          : `Лесная тропа! Осталось сил: ${energy}.`
      });
    } else if (taskId === 4) {
      const rewarded = lines[0] === 'Сова угостила мишку!';
      const mE = (lines[rewarded ? 1 : 0] || '').match(/^Запас сил: (\d+)$/);
      if (mE) energy = Number(mE[1]);
      chapters.push({
        label: 'Сова', location: 'owl', mood: rewarded ? 'happy' : 'idle', name, energy, berries, owlRewarded: rewarded, badge1, badge2, badgeHud,
        speech: rewarded
          ? `Сова угостила меня! Запас сил: ${energy}.`
          : `Добрался до Ягодной поляны! Запас сил: ${energy}.`
      });
    } else if (taskId === 5) {
      const m0 = (lines[0] || '').match(/^Всего ягод: (\d+)$/);
      const m1 = (lines[1] || '').match(/^Ягод в каждой корзинке: (\d+)$/);
      const m2 = (lines[2] || '').match(/^Осталось ягод: (\d+)$/);
      berries = m0 ? Number(m0[1]) : 0;
      const per = m1 ? Number(m1[1]) : 0;
      const rem = m2 ? Number(m2[1]) : 0;
      chapters.push({
        label: 'Поляна', location: 'glade', mood: 'happy', name, energy, berries, gladePerBasket: per, gladeRem: rem, badge1, badge2, badgeHud,
        speech: `Всего ${berries} ягод: по ${per} в каждой корзинке, остаток: ${rem}.`
      });
    } else if (taskId === 8) {
      const l0 = lines[0] || '';
      const m1 = (lines[1] || '').match(/^Итоговый запас сил: (\d+)$/);
      if (m1) energy = Number(m1[1]);
      let opt = 'none';
      if (l0.includes('оба')) opt = 'both';
      else if (l0.includes('две')) opt = 'two';
      else if (l0.includes('три')) opt = 'three';
      chapters.push({
        label: 'Пикник', location: 'expert', mood: opt === 'none' ? 'idle' : 'happy', name, energy, berries, expertOpt: opt, badge1, badge2, badgeHud,
        speech: `${l0} Итоговый запас сил: ${energy}.`
      });
    } else {
      let i = 0;
      const mN = (lines[i++] || '').match(/^Привет, (.+)$/);
      if (mN) name = mN[1];
      const mE1 = (lines[i++] || '').match(/^Запас сил: (\d+)$/);
      if (mE1) energy = Number(mE1[1]);
      chapters.push({
        label: '1. Завтрак', location: 'honey', mood: 'wave', name, energy, berries: 0, badge1, badge2, badgeHud,
        speech: `Привет! Я ${name}, запас сил после завтрака: ${energy}.`
      });

      const mB = (lines[i++] || '').match(/^Значок: (.{2})-(\d+)$/u);
      if (mB) {
        badge1 = mB[1];
        badge2 = mB[2];
        badgeHud = `${badge1}-${badge2}`;
      }
      chapters.push({
        label: '2. Значок', location: 'badge', mood: 'happy', name, energy, berries: 0, badge1, badge2, badgeHud,
        speech: `Значок путешественника готов: ${badgeHud}!`
      });

      const mE2 = (lines[i++] || '').match(/^Осталось сил: (\d+)$/);
      if (mE2) energy = Number(mE2[1]);
      const mB1 = (lines[i++] || '').match(/^Собрано ягод: (\d+)$/);
      if (mB1) berries = Number(mB1[1]);
      chapters.push({
        label: '3. Развилка', location: 'fork', mood: berries > 0 ? 'happy' : 'idle', name, energy, berries, trail: berries > 0 ? 1 : 2, badge1, badge2, badgeHud,
        speech: `После развилки сил: ${energy}, собрано ягод: ${berries}.`
      });

      let owlRewarded = false;
      if (lines[i] === 'Сова угостила мишку!') {
        owlRewarded = true;
        i++;
      }
      const mE3 = (lines[i++] || '').match(/^Запас сил: (\d+)$/);
      if (mE3) energy = Number(mE3[1]);
      i++;
      chapters.push({
        label: '4. Сова', location: 'owl', mood: owlRewarded ? 'happy' : 'idle', name, energy, berries, owlRewarded, badge1, badge2, badgeHud,
        speech: owlRewarded
          ? `Сова угостила меня! Запас сил: ${energy}.`
          : `Добрался до Ягодной поляны! Сил: ${energy}.`
      });

      if (taskId >= 7) {
        const mT = (lines[i++] || '').match(/^Всего ягод: (\d+)$/);
        if (mT) berries = Number(mT[1]);
        const mP = (lines[i++] || '').match(/^Ягод в каждой корзинке: (\d+)$/);
        const per = mP ? Number(mP[1]) : 0;
        const mR = (lines[i++] || '').match(/^Осталось ягод: (\d+)$/);
        const rem = mR ? Number(mR[1]) : 0;
        chapters.push({
          label: '5. Поляна', location: 'glade', mood: 'happy', name, energy, berries, gladePerBasket: per, gladeRem: rem, badge1, badge2, badgeHud,
          speech: `Всего ${berries} ягод: по ${per} в каждой корзинке, остаток ${rem}.`
        });
      }
      if (taskId === 9) {
        const lOpt = lines[i++] || '';
        const mF = (lines[i++] || '').match(/^Итоговый запас сил: (\d+)$/);
        if (mF) energy = Number(mF[1]);
        const lEnd = lines[i++] || '';
        let opt = 'none';
        if (lOpt.includes('оба')) opt = 'both';
        else if (lOpt.includes('две')) opt = 'two';
        else if (lOpt.includes('три')) opt = 'three';
        chapters.push({
          label: '6. Пикник', location: 'expert', mood: opt === 'none' ? 'idle' : 'happy', name, energy, berries, expertOpt: opt, badge1, badge2, badgeHud,
          speech: `${lOpt} Итоговый запас сил: ${energy}.`
        });
        const lvlUp = lEnd === 'Переходим на новый уровень!';
        chapters.push({
          label: 'Финал', location: lvlUp ? 'levelup' : 'rest', mood: lvlUp ? 'happy' : 'sleepy', name, energy, berries, badge1, badge2, badgeHud, celebrate: lvlUp,
          speech: lvlUp
            ? `Ура, ${name}! Переходим на новый уровень!`
            : `${name}, пора немного отдохнуть у костра!`
        });
      }
    }
    return chapters;
  }

  BV.stage = {
    init,
    setScene,
    setMood,
    spawnConfetti,
    buildChaptersFromStdout
  };
})();

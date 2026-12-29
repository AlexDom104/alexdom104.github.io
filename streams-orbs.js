'use strict';
// Motor de fondo estelar + filamentos curvos de constelación para las páginas internas de Streams.
// Mantiene coherencia visual exacta con mapa.js (nebulosa, estrellas, paralaje y haces curvos con pulsos de luz).

const StreamsOrbs = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let canvas, ctx, bg, bctx;
  let w = 0, h = 0, clock = 0, last = 0, frame = 0;
  let dust = [], beams = [];
  let mouse = [0, 0], smouse = [0, 0];

  function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement('canvas');
    canvas.className = 'orb-cosmos';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    ctx = canvas.getContext('2d');
    bg = document.createElement('canvas');
    bctx = bg.getContext('2d');
  }

  function buildBackdrop() {
    if (!w || !h) return;
    let seed = 9187;
    const rand = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);

    bctx.fillStyle = '#050611';
    bctx.fillRect(0, 0, w, h);

    const mist = (x, y, r, rgb, p) => {
      const g = bctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${rgb},${p})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      bctx.fillStyle = g;
      bctx.fillRect(x - r, y - r, r * 2, r * 2);
    };

    const isPro = document.body?.dataset?.zone === 'pro';

    // Nebulosa característica según zona (Profesional: azul marino + turquesa | Streams: rosa + azul + turquesa)
    if (isPro) {
      mist(w * 0.5, h * 0.2, Math.max(w, h) * 0.54, '10,49,91', 0.48);
      mist(w * 0.18, h * 0.58, Math.max(w, h) * 0.44, '14,72,110', 0.34);
      mist(w * 0.82, h * 0.46, Math.max(w, h) * 0.4, '112,221,216', 0.18);
      mist(w * 0.52, h * 0.88, Math.max(w, h) * 0.42, '239,80,133', 0.08);
    } else {
      mist(w * 0.5, h * 0.22, Math.max(w, h) * 0.52, '92,20,64', 0.34);
      mist(w * 0.16, h * 0.62, Math.max(w, h) * 0.42, '10,49,91', 0.36);
      mist(w * 0.84, h * 0.58, Math.max(w, h) * 0.38, '112,221,216', 0.12);
      mist(w * 0.5, h * 0.86, Math.max(w, h) * 0.45, '239,80,133', 0.14);
    }

    dust = [];
    const starCount = Math.min(420, Math.floor((w * h) / 2600));
    for (let i = 0; i < starCount; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const sz = 0.25 + Math.pow(rand(), 3.6) * 1.3;
      bctx.fillStyle = `rgba(222,238,255,${0.12 + rand() * 0.55})`;
      bctx.beginPath();
      bctx.arc(x, y, sz, 0, Math.PI * 2);
      bctx.fill();
      if (i % 8 === 0) dust.push([x, y, rand() * 6.28, sz, i % 3 === 0]);
    }
  }

  function resize() {
    if (!canvas) return;
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    for (const c of [canvas, bg]) {
      c.width = Math.max(1, Math.floor(w * dpr));
      c.height = Math.max(1, Math.floor(h * dpr));
      c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    buildBackdrop();
    draw();
  }

  function draw() {
    if (!bg || !bg.width) return;
    smouse[0] += (mouse[0] - smouse[0]) * 0.07;
    smouse[1] += (mouse[1] - smouse[1]) * 0.07;

    ctx.drawImage(bg, 0, 0, w, h);

    const isPro = document.body?.dataset?.zone === 'pro';
    const bKick = window.AlexDomBeat?.playing ? (window.AlexDomBeat.kick || 0) : 0;

    // Anillos orbitales de fondo con paralaje suave y latido musical
    const cx = w * 0.5 + smouse[0] * 26;
    const cy = h * 0.24 + smouse[1] * 18;
    ctx.save();
    ctx.lineWidth = 0.85 + bKick * 0.45;
    for (let i = 0; i < 4; i++) {
      const rx = w * (0.22 + i * 0.18) * (1 + bKick * 0.025);
      const ry = h * (0.16 + i * 0.14) * (1 + bKick * 0.025);
      ctx.strokeStyle = isPro
        ? (i % 2 ? `rgba(168,236,255,${0.055 + bKick * 0.06})` : `rgba(112,221,216,${0.085 + bKick * 0.08})`)
        : (i % 2 ? `rgba(112,221,216,${0.06 + bKick * 0.06})` : `rgba(239,80,133,${0.075 + bKick * 0.09})`);
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, (i - 1.5) * 0.08, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Polvo estelar parpadeante
    for (const [x, y, phase, r, accent] of dust) {
      const px = x + smouse[0] * phase * 3.2;
      const py = y + smouse[1] * phase * 3.2;
      const alpha = 0.35 + 0.42 * Math.sin(clock * 1.3 + phase);
      ctx.fillStyle = accent
        ? (isPro ? `rgba(148,244,240,${alpha})` : `rgba(255,165,204,${alpha})`)
        : `rgba(218,244,255,${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, r * 1.45, 0, Math.PI * 2);
      ctx.fill();
    }

    // Haces curvos dinámicos conectados en el viewport (núcleo → satélites visibles)
    drawDynamicBeams();

    if (typeof OrbFX !== 'undefined') {
      OrbFX.step(clock, smouse);
    }
  }

  function drawDynamicBeams() {
    const groups = document.querySelectorAll('[data-orb-hub]');
    if (!groups.length) return;
    ctx.save();
    groups.forEach(group => {
      const hubSel = group.getAttribute('data-orb-hub');
      const hubEl = document.querySelector(hubSel);
      if (!hubEl) return;
      const hr = hubEl.getBoundingClientRect();
      if (hr.bottom < -120 || hr.top > h + 120) return;
      const x0 = hr.left + hr.width / 2;
      const y0 = hr.top + hr.height * 0.86;
      const targets = group.querySelectorAll('[data-orb-node]');
      targets.forEach((node, idx) => {
        if (node.offsetParent === null) return;
        const r = node.getBoundingClientRect();
        if (r.bottom < -60 || r.top > h + 60) return;
        const x1 = r.left + r.width / 2;
        const y1 = r.top + r.height * 0.18;
        const dy = y1 - y0;
        const ax = x0;
        const ay = y0 + dy * 0.52;
        const bx = x1;
        const by = y0 + dy * 0.36;

        const isPro = document.body?.dataset?.zone === 'pro';
        const grad = ctx.createLinearGradient(x0, y0, x1, y1);
        grad.addColorStop(0, isPro ? 'rgba(112,221,216,0.75)' : 'rgba(239,80,133,0.68)');
        grad.addColorStop(1, isPro ? 'rgba(190,255,252,0.58)' : 'rgba(112,221,216,0.58)');
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(ax, ay, bx, by, x1, y1);
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = grad;
        ctx.stroke();

        // Pulso viajero sobre la curva
        const t = (clock * 0.2 + idx * 0.23) % 1;
        const u = 1 - t;
        const px = u ** 3 * x0 + 3 * u * u * t * ax + 3 * t * t * u * bx + t ** 3 * x1;
        const py = u ** 3 * y0 + 3 * u * u * t * ay + 3 * t * t * u * by + t ** 3 * y1;
        const bKick = window.AlexDomBeat?.playing ? (window.AlexDomBeat.kick || 0) : 0;
        ctx.fillStyle = '#fff';
        ctx.shadowColor = isPro ? '#70ddd8' : '#ef5085';
        ctx.shadowBlur = 9 + bKick * 9;
        ctx.beginPath();
        ctx.arc(px, py, 2.2 + bKick * 1.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    });
    ctx.restore();
  }

  function loop(now) {
    if (now - last > 30) {
      clock += Math.min(now - last, 80) / 1000;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(loop);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (!reduced.matches && !document.hidden) {
      frame = requestAnimationFrame(loop);
    } else {
      draw();
    }
  }

  function attachCoreOrbs() {
    if (typeof OrbFX === 'undefined' || reduced.matches) return;
    document.querySelectorAll('.orb-core[data-orb-webgl]').forEach(el => {
      if (el.querySelector('.orb-gl')) return;
      const isRose = !el.classList.contains('cyan');
      OrbFX.attach(el, isRose);
    });
  }

  function init() {
    ensureCanvas();
    attachCoreOrbs();
    resize();
    sync();
    window.addEventListener('resize', () => {
      resize();
      if (typeof OrbFX !== 'undefined') OrbFX.resize();
    });
    window.addEventListener('pointermove', e => {
      if (!w || !h) return;
      mouse = [e.clientX / w - 0.5, e.clientY / h - 0.5];
    }, { passive: true });
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return { redraw: draw, attachCoreOrbs };
})();

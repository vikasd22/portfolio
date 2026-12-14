/* Six small demos, one per artefact. Each runs only while it is on screen. */
(() => {
  'use strict';
  const G = window.Graphy;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const palette = () => {
    const cs = getComputedStyle(document.documentElement);
    const g = (n) => G.hexToRgb(cs.getPropertyValue(n));
    return { c1: g('--c1'), c2: g('--c2'), c3: g('--c3'), ink: g('--ink'), muted: g('--muted'), bg2: g('--bg2') };
  };
  let pal = palette();
  document.addEventListener('modechange', () => { pal = palette(); });

  // run(start, stop) only while the element is visible
  function whileVisible(el, start, stop) {
    if (!el) return;
    new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? start() : stop();
    }, { threshold: 0.25 }).observe(el);
  }

  // a canvas that keeps itself sized to its box
  function fitCanvas(cv) {
    const ctx = cv.getContext('2d');
    const state = { ctx, w: 0, h: 0 };
    const fit = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.w = r.width; state.h = r.height;
      cv.width = r.width * dpr; cv.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    new ResizeObserver(fit).observe(cv);
    fit();
    return state;
  }

  // a requestAnimationFrame loop that can be started and stopped
  function animator(frame) {
    let id = 0, on = false;
    const tick = (now) => { frame(now); if (on) id = requestAnimationFrame(tick); };
    return {
      start() { if (on) return; on = true; id = requestAnimationFrame(tick); },
      stop() { on = false; cancelAnimationFrame(id); },
      once() { requestAnimationFrame(frame); },
    };
  }

  // ---------- 01 due diligence ----------
  (() => {
    const el = document.getElementById('demo-dd');
    if (!el) return;
    const docs = el.querySelector('.dd-docs');
    const count = 9;
    for (let i = 0; i < count; i++) {
      const d = document.createElement('div');
      d.className = 'doc';
      d.style.setProperty('--i', i);
      const lines = 4 + (i % 3);
      for (let k = 0; k < lines; k++) {
        const l = document.createElement('i');
        l.style.width = `${45 + Math.random() * 55}%`;
        d.appendChild(l);
      }
      docs.appendChild(d);
    }
    const val = el.querySelector('.dd-meter b');
    let timer = 0, raf = 0;
    const countTo = (from, to, ms) => {
      const t0 = performance.now();
      cancelAnimationFrame(raf);
      const step = (now) => {
        const k = G.smooth((now - t0) / ms);
        val.textContent = `${Math.round(from + (to - from) * k)}%`;
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const cycle = () => {
      el.classList.add('run');
      countTo(100, 10, 2200);
      timer = setTimeout(() => {
        el.classList.remove('run');
        countTo(10, 100, 900);
        timer = setTimeout(cycle, 1600);
      }, 5200);
    };
    if (reduce) { el.classList.add('run'); val.textContent = '10%'; return; }
    whileVisible(el, () => { clearTimeout(timer); timer = setTimeout(cycle, 300); },
      () => { clearTimeout(timer); el.classList.remove('run'); cancelAnimationFrame(raf); val.textContent = '100%'; });
  })();

  // ---------- 02 identity resolution ----------
  (() => {
    const cv = document.getElementById('demo-id');
    if (!cv) return;
    const S = fitCanvas(cv);
    const people = 4, perPerson = 7;
    const devices = [];
    for (let p = 0; p < people; p++) for (let k = 0; k < perPerson; k++) {
      devices.push({ p, kind: k % 3, sx: Math.random(), sy: Math.random(), ang: (k / perPerson) * Math.PI * 2 + Math.random() * 0.3, hue: Math.random() * 3 | 0, x: 0, y: 0 });
    }
    let target = 0, k = 0;
    let autoTimer = 0;
    const label = cv.parentElement.querySelector('.demo-hint');

    const frame = () => {
      const { ctx, w, h } = S;
      k += (target - k) * 0.06;
      const e = G.smooth(k);
      ctx.clearRect(0, 0, w, h);
      const centres = [[0.22, 0.38], [0.5, 0.66], [0.78, 0.36], [0.5, 0.2]].map(([x, y]) => [x * w, y * h]);
      const pc = [pal.c1, pal.c2, pal.c3, pal.ink];
      for (const d of devices) {
        const [cx, cy] = centres[d.p];
        const rx = cx + Math.cos(d.ang) * Math.min(w, h) * 0.12;
        const ry = cy + Math.sin(d.ang) * Math.min(w, h) * 0.12;
        const fx = 24 + d.sx * (w - 48), fy = 24 + d.sy * (h - 64);
        d.x = fx + (rx - fx) * e;
        d.y = fy + (ry - fy) * e;
      }
      // edges inside each person
      for (let p = 0; p < people; p++) {
        const ds = devices.filter((d) => d.p === p);
        ctx.beginPath();
        for (const d of ds) { ctx.moveTo(centres[p][0], centres[p][1]); ctx.lineTo(d.x, d.y); }
        ctx.strokeStyle = G.rgba(pc[p], 0.45 * e);
        ctx.stroke();
        if (e > 0.05) {
          ctx.beginPath();
          ctx.arc(centres[p][0], centres[p][1], 6 + 3 * e, 0, Math.PI * 2);
          ctx.fillStyle = G.rgba(pc[p], e);
          ctx.shadowColor = G.rgba(pc[p], 0.9); ctx.shadowBlur = 14 * e;
          ctx.fill(); ctx.shadowBlur = 0;
        }
      }
      // devices: circle = phone, square = laptop, triangle = tablet
      for (const d of devices) {
        const col = G.mix([pal.c1, pal.c2, pal.c3][d.hue], pc[d.p], e);
        const base = G.mix(pal.muted, col, 0.5 + 0.5 * e);
        ctx.fillStyle = G.rgba(base, 0.9);
        ctx.beginPath();
        if (d.kind === 0) ctx.arc(d.x, d.y, 4, 0, Math.PI * 2);
        else if (d.kind === 1) ctx.rect(d.x - 4, d.y - 4, 8, 8);
        else { ctx.moveTo(d.x, d.y - 5); ctx.lineTo(d.x + 5, d.y + 4); ctx.lineTo(d.x - 5, d.y + 4); ctx.closePath(); }
        ctx.fill();
      }
      ctx.fillStyle = G.rgba(pal.muted, 0.9);
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(e > 0.5 ? `${devices.length} devices → ${people} people` : `${devices.length} unrelated signals?`, w - 16, h - 16);
    };
    const anim = animator(frame);
    const toggle = () => { target = target ? 0 : 1; if (label) label.textContent = target ? 'click to scatter' : 'click to resolve'; };
    cv.addEventListener('click', () => { toggle(); clearInterval(autoTimer); anim.start(); });
    if (reduce) { target = k = 1; anim.once(); window.addEventListener('resize', () => anim.once()); return; }
    whileVisible(cv, () => { anim.start(); clearInterval(autoTimer); autoTimer = setInterval(toggle, 3800); setTimeout(() => { if (!target) toggle(); }, 900); },
      () => { anim.stop(); clearInterval(autoTimer); });
  })();

  // ---------- 03 copywriter ----------
  (() => {
    const out = document.getElementById('typed');
    const name = document.getElementById('voice-name');
    if (!out) return;
    const voices = [
      ['playful', 'Snow? Bring it. This jacket has your back.'],
      ['premium', 'Made for the coldest mornings. Kept for years.'],
      ['nordic minimal', 'Warm. Light. Quiet.'],
      ['urgent', 'Last call before the first frost.'],
      ['poetic', 'Wear the winter like it was made for you.'],
    ];
    if (reduce) { name.textContent = voices[0][0]; out.textContent = voices[0][1]; return; }
    let v = 0, i = 0, dir = 1, timer = 0, active = false;
    const step = () => {
      if (!active) return;
      const text = voices[v][1];
      if (dir > 0) {
        i++;
        out.textContent = text.slice(0, i);
        if (i >= text.length) { dir = -1; timer = setTimeout(step, 1700); return; }
        timer = setTimeout(step, 38 + Math.random() * 50);
      } else {
        i -= 2;
        out.textContent = text.slice(0, Math.max(0, i));
        if (i <= 0) {
          i = 0; dir = 1; v = (v + 1) % voices.length; name.textContent = voices[v][0];
          timer = setTimeout(step, 350); return;
        }
        timer = setTimeout(step, 16);
      }
    };
    whileVisible(out.closest('.demo'), () => { if (active) return; active = true; name.textContent = voices[v][0]; step(); },
      () => { active = false; clearTimeout(timer); });
  })();

  // ---------- 04 sentiment waveform ----------
  (() => {
    const cv = document.getElementById('demo-wave');
    if (!cv) return;
    const S = fitCanvas(cv);
    const moodEl = document.getElementById('mood');
    const scoreEl = document.getElementById('score');
    const lineEl = document.getElementById('wave-line');
    const moods = [
      { name: 'calm', score: 0.62, col: 'c1', amp: 0.35, line: '“Hi, I’m calling about my order.”' },
      { name: 'frustrated', score: 0.14, col: 'c2', amp: 0.9, line: '“This is the third time it hasn’t arrived.”' },
      { name: 'reassured', score: 0.55, col: 'c1', amp: 0.5, line: '“Okay. So it ships tomorrow?”' },
      { name: 'relieved', score: 0.88, col: 'c3', amp: 0.42, line: '“That fixes it. Thank you, really.”' },
    ];
    let m = 0, last = 0;
    const bars = [];
    const setMood = (i) => {
      m = i;
      const md = moods[m];
      moodEl.textContent = md.name;
      scoreEl.style.width = `${md.score * 100}%`;
      scoreEl.style.background = `var(--${md.col})`;
      lineEl.style.opacity = 0;
      setTimeout(() => { lineEl.textContent = md.line; lineEl.style.opacity = 1; }, 250);
    };
    let tick = 0;
    const frame = (now) => {
      const { ctx, w, h } = S;
      if (now - last > 2800) { last = now; setMood((m + 1) % moods.length); }
      const md = moods[m];
      tick++;
      if (tick % 2 === 0) {
        const speaking = Math.sin(now / 260) > -0.6;
        const a = speaking ? (0.15 + Math.random() * 0.85) * md.amp : Math.random() * 0.06;
        bars.push({ a, col: md.col });
        const max = Math.ceil(w / 6) + 2;
        while (bars.length > max) bars.shift();
      }
      ctx.clearRect(0, 0, w, h);
      const mid = h * 0.46;
      for (let i = 0; i < bars.length; i++) {
        const b = bars[i];
        const x = w - (bars.length - i) * 6;
        const bh = Math.max(1.5, b.a * h * 0.32);
        const fade = 0.25 + 0.75 * (i / bars.length);
        ctx.fillStyle = G.rgba(pal[b.col], fade);
        ctx.fillRect(x, mid - bh, 3, bh * 2);
      }
    };
    const anim = animator(frame);
    setMood(0);
    if (reduce) {
      for (let i = 0; i < 120; i++) bars.push({ a: Math.random() * 0.6, col: moods[(i / 30) | 0].col });
      anim.once();
      return;
    }
    whileVisible(cv, () => { last = performance.now(); anim.start(); }, () => anim.stop());
  })();

  // ---------- 05 MCP plug board ----------
  (() => {
    const svg = document.getElementById('demo-plug');
    if (!svg) return;
    const status = document.getElementById('plug-status');
    const NS = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs, parent) => {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(n);
      return n;
    };
    const tools = [
      { name: 'documents', x: 70, y: 46 },
      { name: 'market data', x: 330, y: 46 },
      { name: 'search', x: 48, y: 140 },
      { name: 'analytics', x: 352, y: 140 },
      { name: 'licensed data', x: 92, y: 222 },
      { name: 'a human ✓', x: 308, y: 222, human: true },
    ];
    const wires = el('g', {}, svg);
    const core = el('g', { class: 'core' }, svg);
    el('circle', { class: 'halo', cx: 200, cy: 130, r: 34 }, core);
    el('circle', { cx: 200, cy: 130, r: 34 }, core);
    el('text', { x: 200, y: 134, 'text-anchor': 'middle' }, core).textContent = 'model';
    const spark = el('circle', { class: 'spark', r: 3, cx: -10, cy: -10 }, svg);

    for (const t of tools) {
      const midX = (t.x + 200) / 2;
      t.wire = el('path', { class: `wire${t.human ? ' human' : ''}`, d: `M${t.x} ${t.y} C ${midX} ${t.y}, ${midX} 130, 200 130` }, wires);
      t.g = el('g', { class: `tool${t.human ? ' human' : ''}`, tabindex: 0, role: 'button', 'aria-label': `Plug in ${t.name}` }, svg);
      const wdt = t.name.length * 7 + 22;
      el('rect', { x: t.x - wdt / 2, y: t.y - 13, width: wdt, height: 26, rx: 13 }, t.g);
      el('text', { x: t.x, y: t.y + 4, 'text-anchor': 'middle' }, t.g).textContent = t.name;
      t.on = false;
      const flip = () => { set(t, !t.on); stopAuto(); };
      t.g.addEventListener('click', flip);
      t.g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
    }

    function set(t, on) {
      t.on = on;
      t.g.classList.toggle('on', on);
      t.wire.classList.toggle('on', on);
      const n = tools.filter((x) => x.on).length;
      status.textContent = n ? `${n} tool${n > 1 ? 's' : ''} connected via MCP` : 'click a tool to plug it in';
      if (on && !reduce) sendSpark(t);
    }
    function sendSpark(t) {
      const len = t.wire.getTotalLength();
      const t0 = performance.now();
      const step = (now) => {
        const k = (now - t0) / 900;
        if (k > 1) { spark.setAttribute('cx', -10); return; }
        const pt = t.wire.getPointAtLength(len * (1 - k));
        spark.setAttribute('cx', pt.x); spark.setAttribute('cy', pt.y);
        spark.style.fill = t.human ? 'var(--c3)' : 'var(--c1)';
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    let autoTimer = 0, auto = true;
    const stopAuto = () => { auto = false; clearTimeout(autoTimer); };
    const run = (i = 0) => {
      if (!auto) return;
      if (i < tools.length) { set(tools[i], true); autoTimer = setTimeout(() => run(i + 1), 850); }
      else autoTimer = setTimeout(() => { tools.forEach((t) => set(t, false)); autoTimer = setTimeout(() => run(0), 900); }, 3200);
    };
    if (reduce) { tools.forEach((t) => set(t, true)); return; }
    whileVisible(svg, () => { if (auto) { clearTimeout(autoTimer); autoTimer = setTimeout(() => run(tools.filter((t) => t.on).length), 500); } },
      () => clearTimeout(autoTimer));
  })();

  // ---------- 06 protein ----------
  (() => {
    const cv = document.getElementById('demo-fold');
    if (!cv) return;
    const S = fitCanvas(cv);
    const chain = G.makeChain(96);
    // a ligand tucked against the chain, like cholesterol in its pocket
    const lig = G.v3.mul(chain[40], 0.55);
    let ax = 0.4, ay = 0, vx = 0, vy = 0.006;
    let drag = null;

    const frame = (now) => {
      const { ctx, w, h } = S;
      if (!drag) { ay += vy; ax += vx; vx *= 0.95; vy += (0.004 - vy) * 0.02; }
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.6;
      const ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay);
      const proj = (p) => {
        const x1 = p[0] * cb - p[2] * sb, z1 = p[0] * sb + p[2] * cb;
        const y1 = p[1] * ca - z1 * sa, z2 = p[1] * sa + z1 * ca;
        const s = 1 / (1.9 - z2 * 0.6);
        return { x: w / 2 + x1 * R * s * 1.4, y: h / 2 + y1 * R * s * 1.4, z: z2, s };
      };
      const pts = chain.map(proj);
      const L = proj(lig);
      // bonds
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const depth = 0.25 + 0.6 * ((a.z + b.z) / 2 + 1) / 2;
        const col = G.mix(G.mix(pal.c1, pal.c2, Math.min(1, i / (pts.length * 0.6))), pal.c3, Math.max(0, (i - pts.length * 0.6) / (pts.length * 0.4)));
        ctx.strokeStyle = G.rgba(col, depth);
        ctx.lineWidth = 2.5 * a.s * 1.6;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      // atoms, back to front, with the ligand in the mix
      const items = pts.map((p, i) => ({ ...p, i })).concat([{ ...L, lig: true }]).sort((a, b) => a.z - b.z);
      for (const p of items) {
        const r = (p.lig ? 11 + Math.sin(now / 400) * 1.5 : 4.2) * p.s * 1.6;
        const col = p.lig ? pal.c3 : G.mix(G.mix(pal.c1, pal.c2, Math.min(1, p.i / (pts.length * 0.6))), pal.c3, Math.max(0, (p.i - pts.length * 0.6) / (pts.length * 0.4)));
        const g = ctx.createRadialGradient(p.x - r * 0.35, p.y - r * 0.35, r * 0.1, p.x, p.y, r);
        const depth = 0.35 + 0.65 * (p.z + 1) / 2;
        g.addColorStop(0, G.rgba(G.mix(col, [255, 255, 255], 0.55), depth));
        g.addColorStop(1, G.rgba(col, depth * 0.85));
        ctx.fillStyle = g;
        if (p.lig) { ctx.shadowColor = G.rgba(pal.c3, 0.8); ctx.shadowBlur = 20; }
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.fillStyle = G.rgba(pal.muted, 0.9);
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('96 residues · 1 ligand', w - 16, h - 16);
    };
    const anim = animator(frame);
    cv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); anim.start(); });
    cv.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      ay += dx * 0.01; ax += dy * 0.01; vy = dx * 0.002; vx = dy * 0.002;
      drag = { x: e.clientX, y: e.clientY };
      if (reduce) anim.once();
    });
    const end = () => { drag = null; if (reduce) anim.stop(); };
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    if (reduce) { vy = 0; anim.once(); window.addEventListener('resize', () => anim.once()); return; }
    whileVisible(cv, () => anim.start(), () => anim.stop());
  })();
})();

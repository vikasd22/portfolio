/* The living network behind the page.
   One set of nodes, three layouts (atoms, graphs, agents), blended by scroll. */
(() => {
  'use strict';

  // ---------- shared helpers (also used by demos.js) ----------
  const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const hexToRgb = (hex) => {
    const h = hex.replace('#', '').trim();
    const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

  const v3 = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
    len: (a) => Math.hypot(a[0], a[1], a[2]),
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    rnd: () => v3.norm([gauss(), gauss(), gauss()]),
  };

  // A compact protein-like chain: alpha-helix segments joined by loops that fold back to the centre.
  function makeChain(n) {
    const pts = [];
    let pos = [0, 0, 0];
    let dir = v3.rnd();
    while (pts.length < n) {
      const helix = 7 + ((Math.random() * 6) | 0);
      const ref = Math.abs(dir[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      const u = v3.norm(v3.cross(dir, ref));
      const w = v3.cross(dir, u);
      const r = 0.34, rise = 0.17, turn = (100 * Math.PI) / 180;
      for (let k = 0; k < helix && pts.length < n; k++) {
        const a = k * turn;
        pts.push(v3.add(v3.add(pos, v3.mul(dir, k * rise)), v3.add(v3.mul(u, r * Math.cos(a)), v3.mul(w, r * Math.sin(a)))));
      }
      pos = v3.add(pos, v3.mul(dir, helix * rise));
      // loop back towards the centroid so the chain stays globular
      const c = pts.reduce((s, p) => v3.add(s, p), [0, 0, 0]).map((x) => x / pts.length);
      const toC = v3.norm(v3.sub(c, pos));
      const ndir = v3.norm(v3.add(v3.mul(toC, 0.9), v3.rnd()));
      const loop = 3 + ((Math.random() * 3) | 0);
      for (let k = 0; k < loop && pts.length < n; k++) {
        pos = v3.add(pos, v3.mul(v3.norm(v3.add(ndir, v3.mul(v3.rnd(), 0.6))), 0.38));
        pts.push(pos.slice());
      }
      dir = ndir;
    }
    const c = pts.reduce((s, p) => v3.add(s, p), [0, 0, 0]).map((x) => x / pts.length);
    // scale by the typical radius, not the furthest outlier, so the fold fills its space
    const meanR = pts.reduce((s, p) => s + v3.len(v3.sub(p, c)), 0) / pts.length;
    return pts.map((p) => v3.mul(v3.sub(p, c), 1 / (meanR * 1.55)));
  }

  window.Graphy = { rand, gauss, clamp, smooth, hexToRgb, mix, rgba, v3, makeChain };

  // ---------- the background network ----------
  const canvas = document.getElementById('net');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0, H = 0, DPR = 1, mobile = false;
  let nodes = [], edgesA = [], edgesB = [], edgesC = [], adjC = [], packets = [];
  let pal = {};
  let progress = 0, dim = 1, intro = 0;
  const mouse = { x: -9999, y: -9999 };
  let running = true, frameReq = 0;
  const bootTime = performance.now();

  function readPalette() {
    const cs = getComputedStyle(document.documentElement);
    const g = (n) => hexToRgb(cs.getPropertyValue(n));
    pal = { c1: g('--c1'), c2: g('--c2'), c3: g('--c3'), ink: g('--ink'), muted: g('--muted') };
  }

  function build() {
    const n = mobile ? 70 : 128;
    const chain = makeChain(n);

    // B: clusters (cohorts)
    const K = 5;
    const centres = [];
    for (let k = 0; k < K; k++) {
      const a = (k / K) * Math.PI * 2 + rand(-0.3, 0.3);
      centres.push([Math.cos(a) * rand(0.6, 0.75), Math.sin(a) * rand(0.55, 0.7)]);
    }

    // C: hubs and leaves (agents and the tools they call)
    const hubs = mobile ? 6 : 9;
    const hubPos = [];
    let guard = 0;
    while (hubPos.length < hubs && guard++ < 2000) {
      const p = [rand(-0.9, 0.9), rand(-0.85, 0.85)];
      if (Math.hypot(p[0], p[1]) > 0.95) continue;
      if (hubPos.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.42)) hubPos.push(p);
    }
    while (hubPos.length < hubs) hubPos.push([rand(-0.8, 0.8), rand(-0.8, 0.8)]);

    nodes = chain.map((p, i) => {
      const cl = Math.floor((i / n) * K);
      const hubIdx = i < hubs ? i : (i * 7) % hubs;
      const isHub = i < hubs;
      const ang = rand(0, Math.PI * 2), rad = rand(0.08, 0.22);
      return {
        a: p,
        b: [centres[cl][0] + gauss() * 0.12, centres[cl][1] + gauss() * 0.12],
        c: isHub ? hubPos[i] : [hubPos[hubIdx][0] + Math.cos(ang) * rad, hubPos[hubIdx][1] + Math.sin(ang) * rad],
        cl, hub: hubIdx, isHub,
        human: isHub && (i === 2 || i === 5),
        ph: rand(0, Math.PI * 2), f1: rand(0.6, 1.4), f2: rand(0.6, 1.4),
        x: 0, y: 0, z: 0, r: 2,
      };
    });

    // A edges: chain bonds plus a few long-range contacts
    edgesA = [];
    for (let i = 0; i < n - 1; i++) edgesA.push([i, i + 1]);
    for (let i = 0; i < n; i++) for (let j = i + 6; j < n; j++) {
      if (v3.len(v3.sub(chain[i], chain[j])) < 0.2 && Math.random() < 0.5) edgesA.push([i, j]);
    }

    // B edges: each node to its two nearest cluster-mates, plus a few bridges
    edgesB = [];
    for (let i = 0; i < n; i++) {
      const mates = nodes.map((m, j) => [j, m]).filter(([j, m]) => j !== i && m.cl === nodes[i].cl)
        .sort((p, q) => Math.hypot(p[1].b[0] - nodes[i].b[0], p[1].b[1] - nodes[i].b[1]) - Math.hypot(q[1].b[0] - nodes[i].b[0], q[1].b[1] - nodes[i].b[1]))
        .slice(0, 2);
      for (const [j] of mates) if (i < j || !mates.some(([k]) => k === i)) edgesB.push([i, j]);
    }
    for (let k = 0; k < 7; k++) edgesB.push([(Math.random() * n) | 0, (Math.random() * n) | 0]);

    // C edges: leaves to their hub, hubs in a loose ring with chords
    edgesC = [];
    for (let i = hubs; i < n; i++) edgesC.push([i, nodes[i].hub]);
    for (let h = 0; h < hubs; h++) {
      const near = hubPos.map((p, j) => [j, Math.hypot(p[0] - hubPos[h][0], p[1] - hubPos[h][1])]).filter(([j]) => j !== h).sort((a, b) => a[1] - b[1]);
      edgesC.push([h, near[0][0]]);
      edgesC.push([h, near[1][0]]);
    }
    adjC = nodes.map(() => []);
    for (const [i, j] of edgesC) { adjC[i].push(j); adjC[j].push(i); }

    packets = [];
    for (let k = 0; k < (mobile ? 6 : 12); k++) spawnPacket();
  }

  function spawnPacket() {
    const from = (Math.random() * nodes.length) | 0;
    const nb = adjC[from];
    packets.push({ from, to: nb[(Math.random() * nb.length) | 0], t: Math.random(), speed: rand(0.006, 0.012), wait: 0 });
  }

  function resize() {
    const wasMobile = mobile;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    mobile = W < 900;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (!nodes.length || wasMobile !== mobile) build();
    measure();
    request();
  }

  // scroll → act progress (0 atoms, 1 graphs, 2 agents) and dimming
  let anchors = [0, 1, 2], fadeFrom = 1e9, fadeTo = 1e9;
  function measure() {
    const ids = ['atoms', 'graphs', 'agents'];
    anchors = ids.map((id) => { const el = document.getElementById(id); return el ? el.offsetTop - H * 0.35 : 0; });
    const agents = document.getElementById('agents');
    const work = document.getElementById('work');
    fadeFrom = agents ? agents.offsetTop + agents.offsetHeight * 0.5 : 1e9;
    fadeTo = work ? work.offsetTop + H * 0.2 : 1e9;
  }
  function onScroll() {
    const y = window.scrollY;
    if (y <= anchors[0]) progress = 0;
    else if (y >= anchors[2]) progress = 2;
    else if (y < anchors[1]) progress = (y - anchors[0]) / (anchors[1] - anchors[0]);
    else progress = 1 + (y - anchors[1]) / (anchors[2] - anchors[1]);
    dim = 1 - 0.82 * smooth((y - fadeFrom) / Math.max(1, fadeTo - fadeFrom));
    request();
  }

  function draw(now) {
    const t = reduce ? 0 : now / 1000;
    intro = reduce ? 1 : clamp((now - bootTime) / 1600);
    ctx.clearRect(0, 0, W, H);

    const p = progress;
    const wA = 1 - smooth(p);
    const wC = smooth(p - 1);
    const wB = 1 - wA - wC;

    const cx = mobile ? W * 0.5 : W * 0.67;
    const cy = mobile ? H * 0.7 : H * 0.52;
    const S = (mobile ? Math.min(W, H) * 0.46 : Math.min(W * 0.36, H * 0.42)) * (0.85 + 0.15 * smooth(intro));
    const alpha = (mobile ? 0.4 : 1) * dim * smooth(intro);

    // atoms layout rotates slowly in 3D
    const rot = t * 0.12 + p * 0.6;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const tilt = 0.35, ct = Math.cos(tilt), st = Math.sin(tilt);
    const wobble = 1.5 + 3.5 * wA;

    for (const nd of nodes) {
      const [ax, ay, az] = nd.a;
      const x1 = ax * cr - az * sr, z1 = ax * sr + az * cr;
      const y1 = ay * ct - z1 * st, z2 = ay * st + z1 * ct;
      const persp = 1 / (1.6 - z2 * 0.45);
      const pax = x1 * persp * 1.45, pay = y1 * persp * 1.45;
      let x = cx + S * (wA * pax + wB * nd.b[0] + wC * nd.c[0]);
      let y = cy + S * (wA * pay + wB * nd.b[1] + wC * nd.c[1]);
      x += Math.sin(t * nd.f1 + nd.ph) * wobble;
      y += Math.cos(t * nd.f2 + nd.ph * 1.3) * wobble;

      // the probe: nodes near the cursor get nudged and lit
      const dx = x - mouse.x, dy = y - mouse.y;
      const d = Math.hypot(dx, dy);
      const R = 130;
      nd.glow = 0;
      if (d < R) {
        const k = (1 - d / R);
        nd.glow = k;
        const push = k * k * 22;
        x += (dx / (d || 1)) * push + Math.sin(t * 40 + nd.ph) * k * 1.5;
        y += (dy / (d || 1)) * push + Math.cos(t * 37 + nd.ph) * k * 1.5;
      }
      nd.x = x; nd.y = y; nd.z = z2;

      const rA = 2.2 + (z2 + 1) * 2.2;
      const rC = nd.isHub ? 5 : 2.2;
      nd.r = wA * rA + wB * 3 + wC * rC;

      const palA = [pal.c1, pal.c2, pal.c3];
      const colA = palA[(nd.cl + Math.floor(nd.ph * 2)) % 3];
      const colB = [pal.c1, pal.c2, pal.c3, pal.ink, pal.c1][nd.cl];
      const colC = nd.human ? pal.c3 : nd.isHub ? pal.c2 : pal.c1;
      nd.col = mix(mix(colA, colB, clamp(wB + wC)), colC, wC);
      nd.depthA = 0.45 + 0.55 * ((z2 + 1) / 2);
    }

    // edges
    const strokeSet = (set, w, base) => {
      if (w < 0.01) return;
      ctx.beginPath();
      for (const [i, j] of set) { ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); }
      ctx.strokeStyle = rgba(mix(pal.muted, pal.c1, 0.35), base * w * alpha);
      ctx.lineWidth = 1.1;
      ctx.stroke();
    };
    strokeSet(edgesA, wA, 0.7);
    strokeSet(edgesB, wB, 0.5);
    strokeSet(edgesC, wC, 0.45);

    // edges near the probe glow
    if (mouse.x > -999) {
      const set = wA > 0.5 ? edgesA : wB >= wC ? edgesB : edgesC;
      ctx.beginPath();
      for (const [i, j] of set) {
        if (nodes[i].glow > 0.25 && nodes[j].glow > 0.25) { ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); }
      }
      ctx.strokeStyle = rgba(pal.c1, 0.6 * alpha);
      ctx.stroke();
    }

    // nodes
    const order = wA > 0.3 ? nodes.slice().sort((a, b) => a.z - b.z) : nodes;
    for (const nd of order) {
      const a = alpha * (wA * nd.depthA + (1 - wA) * 0.95);
      // soft bioluminescent halo, brighter near the probe
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, nd.r * 2.6 + 8 * nd.glow, 0, Math.PI * 2);
      ctx.fillStyle = rgba(nd.col, (0.07 + 0.2 * nd.glow) * a);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, nd.r * (1 + nd.glow * 0.6), 0, Math.PI * 2);
      ctx.fillStyle = rgba(nd.col, a);
      ctx.fill();
      if (nd.isHub && wC > 0.05) {
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, nd.r + 5 + Math.sin(t * 2 + nd.ph) * 1.5, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(nd.col, 0.35 * wC * alpha);
        ctx.stroke();
      }
    }

    // agents: packets running along edges, pausing at human checkpoints
    if (wC > 0.02) {
      for (const pk of packets) {
        if (!reduce) {
          if (pk.wait > 0) pk.wait -= 1;
          else pk.t += pk.speed;
          if (pk.t >= 1) {
            const arrived = pk.to;
            if (nodes[arrived].human && pk.wait <= 0 && pk.t < 1.5) { pk.wait = 45; pk.t = 1.5; }
            if (pk.wait <= 0) {
              const nb = adjC[arrived].filter((j) => j !== pk.from);
              pk.from = arrived;
              pk.to = nb.length ? nb[(Math.random() * nb.length) | 0] : adjC[arrived][0];
              pk.t = 0;
            }
          }
        }
        const a = nodes[pk.from], b = nodes[pk.to];
        const tt = Math.min(pk.t, 1);
        const x = a.x + (b.x - a.x) * tt, y = a.y + (b.y - a.y) * tt;
        const human = pk.wait > 0;
        const col = human ? pal.c3 : pal.ink;
        ctx.beginPath();
        ctx.arc(x, y, human ? 3.2 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = rgba(col, 0.95 * wC * alpha);
        ctx.shadowColor = rgba(human ? pal.c3 : pal.c1, 0.9);
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
  }

  function loop(now) {
    frameReq = 0;
    draw(now);
    if (running && !reduce) frameReq = requestAnimationFrame(loop);
  }
  function request() {
    if (!frameReq) frameReq = requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', () => { measure(); onScroll(); });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    mouse.x = e.clientX; mouse.y = e.clientY; request();
  }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; request(); });
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) request();
  });

  readPalette();
  resize();
  onScroll();

  window.Net = {
    refreshPalette() { readPalette(); request(); },
    get progress() { return progress; },
  };
})();

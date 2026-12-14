/* Page behaviour: reveal, rail, theme, probe cursor, skills, ask box, easter eggs, sound. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const PROJECTS = {
    dd: 'Due diligence at a tenth of the time',
    id: 'Scattered dots, one person',
    copy: 'A copywriter with many voices',
    voice: 'Listening for feeling',
    plug: 'A plug board for AI',
    fold: 'Folding for drug targets',
  };

  const SKILLS = [
    ['Language models', [
      ['LLMs', 'Claude, OpenAI and Gemini, picked per task and checked with evals rather than gut feeling.', ['dd', 'copy', 'plug']],
      ['RAG', 'Retrieval that cites its sources, so a reader can click through to the exact page.', ['dd']],
      ['Fine-tuning', 'LoRA and PEFT for when a prompt isn’t enough and the voice has to be exact.', ['copy']],
      ['NLP', 'Classifying, scoring and pulling facts out of messy human text.', ['voice', 'copy']],
      ['Vector search', 'Embeddings and AI search indexes as the memory behind assistants.', ['dd']],
      ['Evals & tracing', 'Langfuse traces and eval sets, so I know when a change makes things worse.', ['dd', 'plug']],
    ]],
    ['Graph learning', [
      ['GNNs', 'GraphSAGE on user graphs. Same intuition as atoms and bonds.', ['id']],
      ['PyTorch', 'Where most of my models are born.', ['id', 'copy', 'voice']],
      ['Transformers', 'Sentence embeddings for real-time interest prediction, BERT for sentiment.', ['voice', 'id']],
      ['Unsupervised learning', 'Clustering simulations to find the protein shapes that matter.', ['fold', 'id']],
    ]],
    ['Agents & MCP', [
      ['MCP servers', 'Secure connectors between models and internal or licensed data.', ['plug', 'dd']],
      ['Tool calling', 'Letting models act, with strict schemas and helpful errors.', ['plug', 'dd']],
      ['Agent skills', 'Reusable packages of know-how that any team’s agent can load.', ['plug']],
      ['Human in the loop', 'Agents ask before anything important. Always.', ['plug', 'dd']],
      ['LangChain', 'Orchestration when it helps, plain Python when it doesn’t.', ['dd']],
    ]],
    ['Cloud & infrastructure', [
      ['Azure', 'AI Foundry, AI Search, Container Apps, AKS and Entra ID. The platform I run day to day.', ['dd', 'plug']],
      ['Google Cloud', 'Vertex AI, BigQuery and GKE for graph models at scale.', ['id']],
      ['AWS', 'SageMaker and Lambda for real-time NLP.', ['voice']],
      ['Terraform & Bicep', 'Infrastructure as code, so a platform can be rebuilt from a repo.', ['plug']],
      ['Kubernetes', 'Cloud-agnostic serving, deployed with Argo.', ['id', 'plug']],
    ]],
    ['MLOps & quality', [
      ['MLflow', 'Every experiment tracked, so a result can be reproduced.', ['id', 'copy']],
      ['FastAPI', 'Turning models into services other teams can call.', ['dd', 'voice']],
      ['Docker & CI/CD', 'Ship small, ship often, scan everything.', ['plug', 'dd']],
      ['Grafana', 'Telemetry, so I know what is actually happening in production.', ['plug']],
      ['Security scanning', 'Snyk and JFrog in the pipeline, not bolted on afterwards.', ['plug']],
    ]],
    ['Data', [
      ['PySpark & Databricks', 'Millions of rows a week, turned into features.', ['id']],
      ['Kafka', 'Streams for predictions that can’t wait.', ['id', 'voice']],
      ['SQL & Postgres', 'Still the most useful language in the room.', ['dd', 'id']],
    ]],
    ['Code', [
      ['Python', 'The daily language for models, services and glue.', ['dd', 'id', 'copy', 'voice', 'plug', 'fold']],
      ['TypeScript', 'React and Vue front ends for AI products.', ['dd']],
      ['Go', 'Small, fast services and tooling.', ['plug']],
    ]],
    ['Science', [
      ['Molecular dynamics', 'Simulating proteins and membranes atom by atom.', ['fold']],
      ['Computational biology', 'A PhD spent asking what shape a molecule wants to be.', ['fold']],
    ]],
  ];

  // ---------- reveal on scroll ----------
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  // ---------- act rail and nav highlight ----------
  const rail = $('.rail');
  const railFill = $('.rail-line i');
  const railLinks = $$('.rail a');
  const navLinks = $$('.nav a');
  const sections = ['atoms', 'graphs', 'agents', 'work', 'skills', 'ask'].map((id) => document.getElementById(id));
  const onScroll = () => {
    const y = window.scrollY + window.innerHeight * 0.4;
    let active = -1;
    sections.forEach((s, i) => { if (s && s.offsetTop <= y) active = i; });
    navLinks.forEach((a, i) => a.classList.toggle('on', i === active));
    railLinks.forEach((a, i) => a.classList.toggle('on', i === active));
    const inActs = active >= 0 && active <= 2;
    rail.classList.toggle('show', inActs);
    if (window.Net) railFill.style.height = `${(window.Net.progress / 2) * 100}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- prompt / probe theme ----------
  $('#mode').addEventListener('click', () => {
    const next = root.dataset.mode === 'probe' ? 'prompt' : 'probe';
    root.dataset.mode = next;
    try { localStorage.setItem('mode', next); } catch (e) { /* private mode */ }
    document.querySelector('meta[name="theme-color"]').content = next === 'probe' ? '#0b0e0a' : '#060915';
    // let CSS variables settle before reading them
    requestAnimationFrame(() => {
      window.Net && window.Net.refreshPalette();
      document.dispatchEvent(new Event('modechange'));
    });
    toast(next === 'probe' ? 'probe mode: welcome to the wet lab' : 'prompt mode: back to the AI lab');
  });

  // ---------- probe cursor ----------
  const probe = $('.probe');
  if (matchMedia('(hover: hover)').matches && !reduce) {
    let tx = -100, ty = -100, px = -100, py = -100;
    window.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; probe.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', () => probe.classList.remove('on'));
    document.addEventListener('pointerover', (e) => {
      probe.classList.toggle('big', !!e.target.closest('a, button, .star, .demo canvas, .tool, input'));
    });
    const follow = () => {
      px += (tx - px) * 0.18; py += (ty - py) * 0.18;
      probe.style.transform = `translate(${px}px, ${py}px)`;
      requestAnimationFrame(follow);
    };
    follow();
  }

  // ---------- skills constellation ----------
  const sky = $('#constellation');
  const lines = $('#sky-lines');
  const rName = $('#r-name'), rHow = $('#r-how'), rUses = $('#r-uses');
  const artefacts = $$('.artefact');
  SKILLS.forEach(([title, items], ci) => {
    const cl = document.createElement('div');
    cl.className = 'cluster';
    cl.dataset.c = ci;
    cl.innerHTML = `<h4>${title}</h4><div class="stars"></div>`;
    const wrap = $('.stars', cl);
    items.forEach(([name, how, uses], si) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'star';
      b.textContent = name;
      b.style.setProperty('--dy', `${((si * 37 + ci * 11) % 13) - 6}px`);
      b.style.setProperty('--s', `${5 + (uses.length > 2 ? 4 : uses.length * 1.5)}px`);
      const select = () => pick(b, name, how, uses, ci);
      b.addEventListener('mouseenter', select);
      b.addEventListener('focus', select);
      b.addEventListener('click', select);
      wrap.appendChild(b);
    });
    sky.appendChild(cl);
  });

  function pick(btn, name, how, uses, ci) {
    $$('.star', sky).forEach((s) => s.classList.toggle('on', s === btn));
    $$('.cluster', sky).forEach((c) => c.classList.toggle('dim', +c.dataset.c !== ci));
    $$('line', lines).forEach((l) => l.classList.toggle('lit', +l.dataset.c === ci));
    rName.textContent = name;
    rHow.textContent = how;
    rUses.innerHTML = uses.map((u) => `<li>${PROJECTS[u]}</li>`).join('');
    artefacts.forEach((a) => a.classList.toggle('lit', uses.includes(a.dataset.project)));
  }
  sky.addEventListener('mouseleave', () => {
    $$('.cluster', sky).forEach((c) => c.classList.remove('dim'));
  });

  // join the stars in each cluster with faint lines
  function drawLines() {
    const box = sky.getBoundingClientRect();
    lines.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    let html = '';
    $$('.cluster', sky).forEach((cl) => {
      const pts = $$('.star', cl).map((s) => {
        const r = s.getBoundingClientRect();
        const dot = parseFloat(getComputedStyle(s).getPropertyValue('--s')) || 7;
        return [r.left - box.left + dot / 2, r.top - box.top + r.height / 2];
      });
      for (let i = 0; i < pts.length - 1; i++) {
        html += `<line data-c="${cl.dataset.c}" x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i + 1][0]}" y2="${pts[i + 1][1]}"/>`;
      }
    });
    lines.innerHTML = html;
  }
  new ResizeObserver(drawLines).observe(sky);
  document.fonts && document.fonts.ready.then(drawLines);

  // ---------- ask the graph ----------
  const KB = [
    { k: ['who', 'about', 'yourself', 'vikas', 'you', 'intro'], a: 'I’m Vikas, an AI engineer in Copenhagen with a PhD in computational biology. I build AI products end to end: the models, the agents, the cloud platform they run on, and the conversations with the people who use them.' },
    { k: ['mcp', 'model context protocol', 'connector', 'connectors'], a: 'MCP (Model Context Protocol) is a standard way to plug tools and data into a language model. I build MCP servers and reusable skills so models can reach internal and licensed data securely. Scroll up to artefact 05 and plug a few in.' },
    { k: ['agent', 'agents', 'agentic', 'tool', 'tools', 'human'], a: 'Agents that call tools, retrieve the right data, and check with a person before anything important. Most of the work is making them dependable: schemas, tracing, evals, and good fallbacks.' },
    { k: ['biology', 'phd', 'protein', 'molecule', 'molecular', 'science', 'why', 'switch'], a: 'A protein is a graph of atoms, and a market or an audience is a graph too. Simulating molecules taught me to look for structure in noise. Machine learning let me do that at a much bigger scale and closer to people.' },
    { k: ['graph', 'gnn', 'graphsage', 'identity', 'cohort'], a: 'Graph neural networks for identity resolution and audience cohorts, processing 5–10 million data points a week. Better matching lifted client KPIs by 25%.' },
    { k: ['llm', 'rag', 'fine', 'tune', 'lora', 'language', 'gpt', 'claude', 'gemini'], a: 'Claude, OpenAI and Gemini models, chosen per task. I use RAG that cites its sources, and LoRA fine-tuning when the voice has to be exact (artefact 03).' },
    { k: ['cloud', 'azure', 'gcp', 'google', 'aws', 'terraform', 'infra', 'infrastructure', 'kubernetes', 'clouds'], a: 'Mostly Azure today (AI Foundry, AI Search, Container Apps, AKS), with real projects on Google Cloud and AWS too. Everything as code with Terraform or Bicep.' },
    { k: ['due', 'diligence', 'invest', 'investor', 'finance', 'impact', 'result', 'results'], a: 'One research assistant I led cut due-diligence time by an estimated 90% and time to insight by 80%. It reads, cites, and flags the questions worth asking.' },
    { k: ['paper', 'papers', 'publication', 'publications', 'research'], a: 'Three papers, in PLOS Computational Biology, eLife and the Journal of Physical Chemistry B. They cover cholesterol binding, a potassium pump that switches on, and how membranes push back.' },
    { k: ['where', 'location', 'copenhagen', 'denmark', 'language', 'languages', 'danish', 'hindi'], a: 'Copenhagen, Denmark. English fluently, Danish getting there, Hindi natively. Hej, and नमस्ते.' },
    { k: ['contact', 'hire', 'work together', 'together', 'email', 'reach', 'collaborate', 'job'], a: 'Yes, let’s talk. The quickest way is email, linked at the bottom of the page.' },
    { k: ['stack', 'skills', 'tech', 'python', 'tools you use'], a: 'Python every day, with TypeScript, Go and SQL alongside. PyTorch, LangChain, MLflow, FastAPI, Docker, Kubernetes, Kafka and Databricks. The full constellation is just above.' },
  ];
  const form = $('#ask-form'), input = $('#ask-input'), answer = $('#ask-answer');
  function respond(q) {
    const text = q.toLowerCase();
    let best = null, score = 0;
    for (const item of KB) {
      const s = item.k.reduce((n, k) => n + (new RegExp(`\\b${k}`).test(text) ? k.length : 0), 0);
      if (s > score) { score = s; best = item; }
    }
    const reply = best ? best.a : 'That edge doesn’t exist yet. Try asking about agents, MCP, graphs, the biology years, clouds, or how to get in touch.';
    answer.innerHTML = '<span class="node" aria-hidden="true"></span><p></p>';
    const p = $('p', answer);
    if (reduce) { p.textContent = reply; return; }
    let i = 0;
    const type = () => { p.textContent = reply.slice(0, i += 2); if (i < reply.length) setTimeout(type, 14); };
    type();
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); if (input.value.trim()) respond(input.value); });
  $$('#ask-chips button').forEach((b) => b.addEventListener('click', () => { input.value = b.textContent; respond(b.textContent); }));

  // ---------- toast ----------
  let toastTimer = 0;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  // ---------- easter eggs ----------
  let buffer = '';
  window.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key.length !== 1) return;
    buffer = (buffer + e.key.toLowerCase()).slice(-12);
    if (buffer.endsWith('fold')) {
      if (reduce) { toast('folding skipped: reduced motion is on'); return; }
      document.body.classList.remove('folding');
      void document.body.offsetWidth;
      document.body.classList.add('folding');
      toast('folding… and unfolding');
      setTimeout(() => document.body.classList.remove('folding'), 2500);
    } else if (buffer.endsWith('hej')) {
      toast('Hej! Velkommen til. Kaffe?');
    } else if (buffer.endsWith('namaste')) {
      toast('नमस्ते, welcome');
    } else if (buffer.endsWith('graph')) {
      toast('everything is.');
    }
  });

  // ---------- sound: a very soft hum that follows the network ----------
  const soundBtn = $('#sound');
  let audio = null;
  soundBtn.addEventListener('click', () => {
    const on = soundBtn.getAttribute('aria-pressed') !== 'true';
    soundBtn.setAttribute('aria-pressed', on);
    $('span', soundBtn).textContent = on ? 'on' : 'off';
    if (on) {
      if (!audio) {
        const ac = new (window.AudioContext || window.webkitAudioContext)();
        const gain = ac.createGain(); gain.gain.value = 0;
        const filter = ac.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 600;
        const o1 = ac.createOscillator(), o2 = ac.createOscillator(), o3 = ac.createOscillator();
        o1.type = 'sine'; o2.type = 'sine'; o3.type = 'triangle';
        [o1, o2, o3].forEach((o) => { o.connect(filter); o.start(); });
        filter.connect(gain); gain.connect(ac.destination);
        audio = { ac, gain, o1, o2, o3 };
        const tune = () => {
          if (!audio) return;
          const p = window.Net ? window.Net.progress : 0;
          const base = 98 * Math.pow(2, p / 6);
          const now = ac.currentTime;
          o1.frequency.setTargetAtTime(base, now, 0.4);
          o2.frequency.setTargetAtTime(base * 1.5, now, 0.4);
          o3.frequency.setTargetAtTime(base * 2.002, now, 0.4);
          setTimeout(tune, 200);
        };
        tune();
      }
      audio.ac.resume();
      audio.gain.gain.setTargetAtTime(0.03, audio.ac.currentTime, 0.6);
    } else if (audio) {
      audio.gain.gain.setTargetAtTime(0, audio.ac.currentTime, 0.3);
    }
  });
})();

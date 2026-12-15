// Work projects come from Vikas's CV, side projects from his own repos. No invented metrics or clients,
// and keep employer detail light: no job duties or percentage KPIs.

export type Field = "Side projects" | "Agents" | "Machine learning" | "Platform" | "Science";

export type CoverKind =
  | "duet"
  | "photo"
  | "keys"
  | "shader"
  | "terminal"
  | "classify"
  | "documents"
  | "sockets"
  | "graph"
  | "type"
  | "signal"
  | "waveform"
  | "helix";

export type Project = {
  slug: string;
  title: string;
  short: string; // one line for the index
  field: Field;
  year: string;
  domain: string;
  cover: CoverKind;
  tone: "ink" | "green" | "mint" | "stone" | "paper" | "signal";
  summary: string;
  context: string;
  built: string[];
  outcome?: { figure: string; label: string }[];
  stack: string[];
  note?: string;
  videos?: { src: string; poster: string; caption: string; loop?: boolean }[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "keyglow-for-agents",
    title: "Keyglow, driven by agents",
    short: "A video studio that coding agents can operate end to end",
    field: "Agents",
    year: "2026",
    domain: "Music & video",
    cover: "terminal",
    tone: "stone",
    summary:
      "Every action in the Keyglow studio also exists as a command that takes and returns JSON. An agent like Claude Code can turn a phone recording and a MIDI file into a finished Reel, then hand the project to a person in the app.",
    context:
      "Apps are built for hands on a mouse. Agents need the same power as plain commands with predictable output, or they end up clicking through screens.",
    built: [
      "A command line that covers the whole studio: inspect a song, sync a recording to its MIDI, create a project, set any style, cut, and render stills or video in 16:9, 9:16, 1:1 or 4:5.",
      "JSON on stdout, progress on stderr and clear exit codes, plus a command that describes every style field with its type, range and choices, so an agent can discover what it may change.",
      "Agents and people share the same project folders. If the app has a project open, it reloads the agent's changes live.",
      "A house rule in AGENTS.md: no app feature ships without its command, so the two never drift apart.",
    ],
    outcome: [
      { figure: "4", label: "aspect ratios, from widescreen to Reels" },
      { figure: "JSON", label: "in and out of every command" },
    ],
    stack: ["Python", "CLI", "JSON", "Claude Code", "ffmpeg"],
  },
  {
    slug: "due-diligence-assistant",
    title: "Due diligence assistant",
    short: "A research assistant for investment teams",
    field: "Agents",
    year: "2025",
    domain: "Finance & life science",
    cover: "documents",
    tone: "green",
    summary:
      "An AI assistant that reads the material behind an investment, shows where every claim comes from, and hands the deal team the questions worth asking.",
    context:
      "Investment teams spend weeks reading filings, papers, data rooms and licensed databases before they can form a view. The work is careful, repetitive, and the deadline never moves.",
    built: [
      "Reads filings, papers and data rooms, and answers with the exact source behind every claim, so an investor can check it in a click.",
      "Retrieval over internal and licensed life-science data, built on Azure.",
      "Shaped together with the people who use it, from the first sketch to an everyday tool.",
    ],
    stack: ["Azure AI Foundry", "Azure OpenAI", "AI Search", "RAG", "Python", "TypeScript"],
  },
  {
    slug: "ai-platform-mcp",
    title: "AI platform & MCP skills",
    short: "Secure plumbing between models and company data",
    field: "Platform",
    year: "2025",
    domain: "Internal platform",
    cover: "sockets",
    tone: "ink",
    summary:
      "The platform underneath a set of AI products: infrastructure as code on Azure, MCP integrations, and reusable skills that let models reach internal and licensed data safely.",
    context:
      "Every new AI product needs the same things: identity, secrets, data access, observability, security review. Rebuilding them each time is slow and risky.",
    built: [
      "Infrastructure as code on Azure, so each new AI product starts from a secure, repeatable base.",
      "MCP integrations and reusable skills that connect language models to internal and licensed data, with access controlled in one place.",
    ],
    stack: ["Azure", "Terraform", "Bicep", "MCP", "Container Apps", "Entra ID"],
  },
  {
    slug: "identity-graph",
    title: "Identity graph",
    short: "Graph neural networks that find the person behind the devices",
    field: "Machine learning",
    year: "2023",
    domain: "Advertising",
    cover: "graph",
    tone: "mint",
    summary:
      "GraphSAGE models on Google Cloud that build user cohorts and work out which phones, laptops and browsers belong to the same person.",
    context:
      "Advertising data arrives as scattered signals: cookies, devices, page visits. Treating them as strangers wastes budget; linking them well makes targeting better.",
    built: [
      "A GraphSAGE model that groups signals into user cohorts, retrained on millions of data points every week.",
      "Identity resolution on graph neural networks, linking the devices and browsers that belong to one person.",
      "Pipelines in PySpark and PyTorch, running on Kubernetes on Google Cloud.",
    ],
    outcome: [{ figure: "5–10M", label: "data points through the graph each week" }],
    stack: ["PyTorch", "GraphSAGE", "PySpark", "GCP", "Kubernetes", "BigQuery"],
  },
  {
    slug: "llm-content-classification",
    title: "Classification on a CPU",
    short: "Small quantized LLMs that answer in strict JSON",
    field: "Machine learning",
    year: "2024",
    domain: "Open source",
    cover: "classify",
    tone: "paper",
    summary:
      "An open-source study of content classification with quantized language models on llama.cpp: URLs or text in, IAB categories, topics and audience out, on a laptop CPU.",
    context:
      "Classifying content with a hosted model is easy and costly at scale. The question was how far a small local model can go, and how to keep its answers strict and honest.",
    built: [
      "A classifier around quantized 7B models on llama.cpp, configured by which labels you want back.",
      "Prompts and parsing that force strict JSON with little variation between runs.",
      "Checks for answer quality and hallucinated labels, and a comparison of models for the balance of speed and accuracy.",
    ],
    stack: ["Python", "llama.cpp", "Mistral 7B", "GGUF", "Prompt engineering"],
    links: [{ label: "Code on GitHub", href: "https://github.com/Vikasdubey0551/LLM-content-classification" }],
  },
  {
    slug: "ad-copy-model",
    title: "Ad copy model",
    short: "A fine-tuned open model that writes and sorts ad copy",
    field: "Machine learning",
    year: "2023",
    domain: "Advertising",
    cover: "type",
    tone: "signal",
    summary:
      "Falcon 7B fine-tuned with LoRA for ad-copy generation and content classification, plus a RAG pipeline that reads web pages for demographics and keywords.",
    context:
      "Copy needs to stay on brand across thousands of variants, and every page an ad might sit next to needs to be understood first.",
    built: [
      "Fine-tuned Falcon 7B with LoRA to write ad copy and classify content with one model.",
      "A RAG pipeline on OpenAI and Gemini that pulls demographics and keywords out of web pages.",
    ],
    outcome: [
      { figure: "7B", label: "parameter open model, fine-tuned with LoRA" },
      { figure: "2", label: "jobs from one model: writing and classifying" },
    ],
    stack: ["Falcon 7B", "LoRA / PEFT", "PyTorch", "OpenAI", "Gemini", "RAG"],
  },
  {
    slug: "interest-prediction",
    title: "Real-time interest prediction",
    short: "Reading browsing behaviour as it happens",
    field: "Machine learning",
    year: "2022",
    domain: "Advertising",
    cover: "signal",
    tone: "stone",
    summary:
      "Sentence-transformer models that predict a visitor's interests from browsing behaviour in real time, deployed so they run on either AWS or GCP.",
    context: "Interests change during a session. A prediction that arrives tomorrow is already stale.",
    built: [
      "Real-time interest prediction from browsing behaviour with sentence transformers.",
      "A cloud-agnostic deployment on AWS and GCP with Kubernetes and Argo.",
    ],
    outcome: [
      { figure: "2", label: "clouds, one deployment" },
      { figure: "Live", label: "predictions during the session" },
    ],
    stack: ["Sentence transformers", "Kubernetes", "Argo CD", "AWS", "GCP", "Kafka"],
  },
  {
    slug: "call-scoring",
    title: "Customer call scoring",
    short: "Sentiment and quality scoring for service teams",
    field: "Machine learning",
    year: "2021",
    domain: "Customer service",
    cover: "waveform",
    tone: "paper",
    summary:
      "Transfer-learned BERT models that score customer-service texts and calls and read their sentiment automatically, in real time.",
    context: "Quality reviews of calls were manual and sampled. Most conversations were never looked at.",
    built: [
      "Real-time scoring and sentiment analysis of customer-service texts and calls with transfer-learned BERT models, on AWS.",
      "A Python package so the team could retrain and predict without touching the internals.",
    ],
    outcome: [
      { figure: "Real-time", label: "scoring of texts and calls" },
      { figure: "1", label: "reusable package for training and prediction" },
    ],
    stack: ["BERT", "Transformers", "Python", "AWS", "SageMaker"],
  },
  {
    slug: "protein-dynamics",
    title: "Protein dynamics & drug targets",
    short: "Molecular simulations in search of places a drug could bind",
    field: "Science",
    year: "2019",
    domain: "Computational biology",
    cover: "helix",
    tone: "ink",
    summary:
      "Molecular dynamics and unsupervised machine learning to understand how proteins move, how they bind cholesterol, and where new drug targets might be.",
    context:
      "Static protein structures hide most of what matters. Behaviour lives in motion: which parts flex, open and bind.",
    built: [
      "Simulations of complex biomolecules, checked against experimental structural data.",
      "Software to pull and clean experimental data from public databases.",
      "Molecular dynamics and unsupervised learning to find potential drug targets.",
    ],
    outcome: [
      { figure: "3", label: "peer-reviewed papers" },
      { figure: "PhD", label: "Computational & Mathematical Biology" },
    ],
    stack: ["Molecular dynamics", "Unsupervised learning", "Python", "HPC", "Linux"],
    note: "Published in PLOS Computational Biology, eLife and The Journal of Physical Chemistry B.",
  },  {
    slug: "piano-led-visualizer",
    title: "Piano LED Visualizer, with Jev",
    short: "A lit-up piano that plays along and coaches you through a score",
    field: "Side projects",
    year: "2026",
    domain: "Music",
    cover: "duet",
    tone: "green",
    summary:
      "Two features I built into Piano LED Visualizer, an open-source project that lights an LED strip above the keys from a Raspberry Pi. An AI duet partner that plays along with you, with TypeSafe's Jev deciding how it should feel, and a Score Coach that teaches you a piece from its sheet music.",
    context:
      "Practising alone is quiet, and learning a new piece from the page is slow. I wanted a partner I can predict, one that follows my key, tempo and energy without wandering off, and a coach that shows exactly which keys come next.",
    built: [
      "AI duet, a third MIDI mode next to Light show and Learning. Fugue answers each note a beat later, a diatonic fifth up, timed to your own tempo. Accompany plays an arpeggio, an Alberti bass or block chords under the harmony you are implying.",
      "Every few notes, Jev judges how energetic the reply should be and which pattern fits the phrase. It returns typed judgments, never notes, so the music itself stays in code. The duet's notes light up in their own colour, and without an API key it still plays, just with fixed dynamics.",
      "Score Coach opens a MusicXML score in the browser, lights the next keys on the strip, and can play the other hand for you, with tempo control and a loop over any bars.",
      "It tracks what you know: a note counts as learned after three right in a row, and its name fades from the score. The bars you miss most rise to a Trouble bars list.",
      "A MusicXML to MIDI converter written with the standard library and mido only, light enough for a Raspberry Pi Zero, so any score becomes a song for Learning mode.",
    ],
    outcome: [
      { figure: "2", label: "duet modes you can predict: Fugue and Accompany" },
      { figure: "0", label: "notes written by the model. It only judges." },
    ],
    stack: ["Python", "MIDI", "TypeSafe Jev", "MusicXML", "OpenSheetMusicDisplay", "Raspberry Pi"],
    note: "Built on a fork of Piano LED Visualizer by onlaj.",
  },
  {
    slug: "still-you",
    title: "Still You",
    short: "Keep the AI's edit, put the real people back",
    field: "Side projects",
    year: "2026",
    domain: "Photography",
    cover: "photo",
    tone: "mint",
    summary:
      "A photo tool for the age of AI editors. ChatGPT and Gemini are great at fixing light, backgrounds and clutter, but they quietly redraw the people too. Still You keeps the edit and puts the real faces back.",
    context:
      "After an AI edit, your friends look almost like themselves: a different smile, bigger hair, smoother skin. Almost is the problem.",
    built: [
      "Aligns the edit with the original using SIFT features and RANSAC, then fits each person separately, because the AI nudges people on their own.",
      "Cuts subjects out with BiRefNet and outlines each head with a face and hair parser, so it swaps back face and hair by default, or whole people if you ask.",
      "Blends along the seam to match the AI's skin tone and light, removes halos, and upscales the AI's smaller image with Real-ESRGAN to match the original's detail.",
      "Runs locally, as a command-line tool and a small editor where you can paint corrections.",
    ],
    outcome: [
      { figure: "~15 s", label: "for a typical image on an M-series Mac" },
      { figure: "3", label: "ways to swap: face and hair, face only, or whole people" },
    ],
    stack: ["Python", "OpenCV", "BiRefNet", "MediaPipe", "Real-ESRGAN"],
    note: "The code lives in a repo called fix-pics.",
  },
  {
    slug: "keyglow",
    title: "Keyglow",
    short: "Any MIDI file into a glowing piano video",
    field: "Side projects",
    year: "2026",
    domain: "Music & video",
    cover: "keys",
    tone: "ink",
    summary:
      "A GPU renderer and desktop app that turns a MIDI file, or whatever you play on a keyboard, into a piano video: glass note frames, drifting particles, and light that fans over the keys as notes land.",
    context:
      "Piano videos with falling notes are how many people learn songs today. Keyglow makes them from any MIDI file, with a look you can tune down to the last particle.",
    built: [
      "Wrote the renderer as OpenGL shaders: about 35 frames a second at 1080p on a laptop, and renders up to 4K.",
      "A style system for keys, notes, particles and the edge line, with a studio UI for live preview, presets and background renders.",
      "Packaged as a Mac app with its own ffmpeg and plug-and-play MIDI keyboards, plus a command line that scripts and agents can drive.",
    ],
    outcome: [
      { figure: "35 fps", label: "while rendering 1080p on an M1 Pro" },
      { figure: "4K", label: "maximum output, at up to 60 frames a second" },
    ],
    stack: ["Python", "GLSL", "moderngl", "ffmpeg", "MIDI"],
    videos: [
      { src: "/media/keyglow-styles.mp4", poster: "/media/keyglow-styles.jpg", caption: "Four styles: crystal, gold, sunset, spectrum", loop: true },
      { src: "/media/keyglow-demo.mp4", poster: "/media/keyglow-demo.jpg", caption: "A full render in the fire style, with sound" },
    ],
  },
  {
    slug: "music-video-in-code",
    title: "A music video in code",
    short: "An Assamese love song, shot entirely in shaders",
    field: "Side projects",
    year: "2026",
    domain: "Film & music",
    cover: "shader",
    tone: "green",
    summary:
      "A music video for an Assamese romantic song, শৰতৰ বতাহ (autumn wind), where there is no camera and no footage. Every shot is a GPU shader, graded and cut to the song by a small edit pipeline.",
    context:
      "No film crew, no actors and no AI video tools. The question was whether code alone could carry the feeling of a love song.",
    built: [
      "Each shot is a GLSL shader with its own colour grade, built from a shared library of light, sky, fabric and particle modules.",
      "An edit file places the shots on the song with handles, renders them, and assembles the cut, with fast previews while iterating.",
      "Code cannot do believable faces, so the close-ups were re-staged as silhouettes, backs, hands and fabric. The limit became the style.",
    ],
    stack: ["GLSL", "moderngl", "Python", "ffmpeg"],
    note: "Work in progress.",
  },
];

export const fields: Field[] = ["Agents", "Machine learning", "Platform", "Science", "Side projects"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

export const writing = [
  {
    slug: "agentic-ai-and-the-saas-market",
    title: "How agentic AI solutions are reshaping the SaaS market",
    venue: "LinkedIn",
    year: "2026",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7433072660185624576/",
    body: [
      "A short take on what's being called the \"SaaSpocalypse\": the growing fear that AI agents will replace traditional SaaS businesses.",
      "Claude Cowork and its plugins wiped nearly $300 billion off software stocks in a day. The market has decided: AI agents will eat SaaS. But here's what the headline misses. This is selective pressure, not extinction.",
      "Small single-purpose apps and thin AI wrappers? Genuinely at risk. But enterprise platforms sitting on proprietary data, compliance infrastructure and deeply embedded workflows? They're adapting, not disappearing.",
      "The right question for investors isn't whether AI will disrupt software. It will. The question is: what would still compel a customer to pay if an AI agent could do the same thing?",
      "I have been looking closely at what this shift means, both for how we evaluate external software exposure and for how organisations should build internal capabilities in an AI-first landscape.",
    ],
    summary:
      "On the \"SaaSpocalypse\": why AI agents put thin, single-purpose apps at risk while platforms with proprietary data and embedded workflows adapt, and the question investors should ask instead.",
  },
];

export function getWriting(slug: string) {
  return writing.find((w) => w.slug === slug);
}

export const papers = [
  {
    title: "Cholesterol binding to the sterol-sensing region of the Niemann Pick C1 protein confines dynamics of its N-terminal domain",
    venue: "PLOS Computational Biology",
    year: "2020",
    authors: "Dubey, Bozorg, Wüstner, Khandelia",
  },
  {
    title: "Serine phosphorylation regulates the P-type potassium pump KdpFABC",
    venue: "eLife",
    year: "2020",
    authors: "Sweet, Dubey, Zhang, … Stokes",
  },
  {
    title: "Estimating the lipophobic contributions in model membranes",
    venue: "The Journal of Physical Chemistry B",
    year: "2017",
    authors: "Dubey, Prasanna, Sengupta",
  },
];

export const background = [
  ["2017–2020", "PhD, Computational & Mathematical Biology", "University of Southern Denmark"],
  ["2011–2016", "Integrated BS-MS in Science", "IISER Pune, India"],
];

export const languages = [
  ["English", "Fluent"],
  ["Danish", "Intermediate"],
  ["Hindi", "Native"],
];

export const capabilities: { group: string; blurb: string; items: string[] }[] = [
  {
    group: "LLMs & generative AI",
    blurb: "Choosing, grounding and tuning models.",
    items: ["Claude", "OpenAI", "Gemini", "Open models", "RAG", "Vector search", "Fine-tuning (LoRA/PEFT)", "Structured outputs", "Local models (llama.cpp)"],
  },
  {
    group: "Agents & MCP",
    blurb: "Giving models tools, data and limits.",
    items: ["MCP servers & connectors", "Agent skills", "Tool calling", "Human-in-the-loop", "Agent-ready CLIs", "LangChain", "Copilot Studio", "TypeSafe Jev"],
  },
  {
    group: "Machine learning",
    blurb: "From graphs to faces to proteins.",
    items: ["PyTorch", "Graph neural networks", "Transformers & NLP", "Sentence embeddings", "Computer vision", "Segmentation", "Unsupervised learning", "Molecular dynamics"],
  },
  {
    group: "Cloud",
    blurb: "Three clouds, in production.",
    items: ["Azure AI Foundry", "Azure OpenAI", "AI Search", "Container Apps & AKS", "Vertex AI", "BigQuery", "Cloud Run & GKE", "AWS SageMaker & Lambda"],
  },
  {
    group: "Platform & MLOps",
    blurb: "Shipping it, and keeping it running.",
    items: ["Terraform", "Bicep", "Docker", "Kubernetes", "Argo CD", "MLflow", "FastAPI", "CI/CD", "Serverless functions"],
  },
  {
    group: "Quality & security",
    blurb: "Knowing it works, and that it is safe.",
    items: ["Langfuse tracing & evals", "Grafana", "Playwright", "Snyk", "JFrog", "Entra ID", "Key Vault"],
  },
  {
    group: "Data",
    blurb: "Pipelines that feed the models.",
    items: ["PySpark", "Databricks", "Kafka", "PostgreSQL", "MongoDB", "Supabase", "Power BI"],
  },
  {
    group: "Code & craft",
    blurb: "Front to back, and a bit of art.",
    items: ["Python", "TypeScript", "React & Next.js", "Vue & Nuxt", "Go", "SQL", "GLSL shaders", "MIDI & audio"],
  },
];

export const site = {
  name: "Vikas Dubey",
  role: "Senior AI engineer & technical leader",
  city: "Copenhagen",
  email: "vikasdubey0127@gmail.com",
  github: "https://github.com/Vikasdubey0551",
  linkedin: "https://www.linkedin.com/in/vikas-dubey-701026139/",
  scholar: "", // add the Google Scholar URL to show it
};

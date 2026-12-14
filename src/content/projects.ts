// Work projects come from Vikas's CV, side projects from his own repos. No invented metrics or clients,
// and keep employer detail light: no job duties or percentage KPIs.

export type Field = "Side projects" | "Agents" | "Machine learning" | "Platform" | "Science";

export type CoverKind =
  | "duet"
  | "photo"
  | "keys"
  | "shader"
  | "chat"
  | "terminal"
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
    slug: "portfolio-mcp",
    title: "A portfolio agents can read",
    short: "This site as an MCP server, a Claude skill and llms.txt",
    field: "Agents",
    year: "2026",
    domain: "Personal site",
    cover: "chat",
    tone: "paper",
    summary:
      "This website doubles as a data source for AI. Add vikas-dubey.com/mcp to Claude or ChatGPT and it looks up my projects and skills by itself. The same content ships as a Claude skill and as plain text.",
    context:
      "More and more people ask an assistant before they read a page. A portfolio should answer them too, and say only what is true.",
    built: [
      "A read-only MCP server on a Netlify Function, speaking the Streamable HTTP transport, with four tools: an overview, a project list, full write-ups, and how to request my CV.",
      "One content file feeds everything: the pages, /llms.txt, a downloadable Claude skill and the MCP server, so they never drift apart.",
      "Ask Claude and Ask ChatGPT buttons that open a chat already pointed at the profile.",
    ],
    outcome: [
      { figure: "4", label: "tools, all read-only" },
      { figure: "1", label: "source of truth for pages, skill and server" },
    ],
    stack: ["MCP", "Netlify Functions", "Next.js", "TypeScript", "Claude skills"],
    links: [
      { label: "Try it", href: "/#ask-ai" },
      { label: "Code on GitHub", href: "https://github.com/vikasd22/portfolio" },
    ],
  },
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
    cover: "terminal",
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
    tone: "green",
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
    slug: "ai-piano-duet",
    title: "AI piano duet",
    short: "A second pair of hands that plays along with you",
    field: "Side projects",
    year: "2026",
    domain: "Music",
    cover: "duet",
    tone: "signal",
    summary:
      "An accompanist for a real piano. It listens over MIDI, answers your melody or plays a left hand under it, and lights its own notes on an LED strip above the keys. TypeSafe's Jev model decides how it should feel.",
    context:
      "Practising alone is quiet. Generative music models improvise, but at the piano you want a partner you can predict: one that follows your key, your tempo and your energy without wandering off.",
    built: [
      "Two modes you pick up front. Fugue answers each note a beat later, a diatonic fifth up, timed to your own tempo. Accompany plays an arpeggio, an Alberti bass or block chords on the harmony you are implying.",
      "Every few notes, Jev judges how energetic the reply should be and which pattern fits the phrase. It returns typed judgments, never notes, so the music itself stays in code.",
      "Built into the open-source Piano LED Visualizer on a Raspberry Pi. The AI's notes light up in their own colour, and without an API key it still plays, just with fixed dynamics.",
    ],
    outcome: [
      { figure: "2", label: "modes you can predict: Fugue and Accompany" },
      { figure: "0", label: "notes written by the model. It only judges." },
    ],
    stack: ["Python", "MIDI", "TypeSafe Jev", "Raspberry Pi", "LED strip"],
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
  linkedin: "", // add the full URL to show it
  scholar: "", // add the Google Scholar URL to show it
};

// Every fact here comes from Vikas's CV. Keep it that way: no invented metrics or clients.

export type Field = "Agents" | "Machine learning" | "Platform" | "Science";

export type CoverKind = "documents" | "sockets" | "graph" | "type" | "signal" | "waveform" | "helix";

export type Project = {
  slug: string;
  title: string;
  short: string; // one line for the index
  field: Field;
  role: string;
  year: string;
  domain: string;
  cover: CoverKind;
  tone: "ink" | "green" | "mint" | "stone" | "paper" | "signal";
  summary: string;
  context: string;
  built: string[];
  outcome: { figure: string; label: string }[];
  stack: string[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "due-diligence-assistant",
    title: "Due diligence assistant",
    short: "A research assistant for investment teams",
    field: "Agents",
    role: "Tech lead",
    year: "2025",
    domain: "Finance & life science",
    cover: "documents",
    tone: "green",
    summary:
      "An AI product that reads the material behind an investment, cites where every claim comes from, and hands the deal team the questions worth asking.",
    context:
      "Investment teams spend weeks reading filings, papers, data rooms and licensed databases before they can form a view. The work is careful, repetitive, and the deadline never moves.",
    built: [
      "Took the product from first idea to production and formal business sign-off, working with the investment teams as design partners.",
      "Built it on the company's internal AI platform on Azure, with retrieval over internal and licensed life-science data.",
      "Kept every answer traceable to its source, so an investor can check the page a claim came from.",
      "Delivered AI due diligence directly for a deal team, and wrote a report on how AI is changing SaaS and what that means for a portfolio.",
    ],
    outcome: [
      { figure: "~90%", label: "less time on due diligence (estimated)" },
      { figure: "~80%", label: "faster time to insight" },
    ],
    stack: ["Azure AI Foundry", "Azure OpenAI", "AI Search", "RAG", "Python", "TypeScript"],
  },
  {
    slug: "ai-platform-mcp",
    title: "AI platform & MCP skills",
    short: "Secure plumbing between models and company data",
    field: "Platform",
    role: "Owner",
    year: "2025",
    domain: "Internal platform",
    cover: "sockets",
    tone: "ink",
    summary:
      "The platform underneath the company's AI products: infrastructure as code on Azure, MCP integrations, and reusable skills that let models reach internal and licensed data safely.",
    context:
      "Every new AI product needs the same things: identity, secrets, data access, observability, security review. Rebuilding them each time is slow and risky.",
    built: [
      "Own the Azure platform and its infrastructure as code.",
      "Introduced MCP-based integrations and reusable AI skills that connect language models securely to internal and licensed data.",
      "Led the adoption of application-security scanning with Corporate IT, and supported the move to GitHub Enterprise and Linux servers.",
      "Led the evaluation of 10+ life-science data providers, wrote the business case for the Digital Board, and negotiated a multi-year licence.",
    ],
    outcome: [
      { figure: "10+", label: "data providers evaluated" },
      { figure: "1", label: "multi-year data licence negotiated" },
    ],
    stack: ["Azure", "Terraform", "Bicep", "MCP", "Container Apps", "AKS", "Entra ID", "Key Vault", "Snyk", "JFrog"],
  },
  {
    slug: "identity-graph",
    title: "Identity graph",
    short: "Graph neural networks that find the person behind the devices",
    field: "Machine learning",
    role: "Lead",
    year: "2023",
    domain: "Advertising",
    cover: "graph",
    tone: "mint",
    summary:
      "GraphSAGE models on Google Cloud that build user cohorts and resolve which phones, laptops and browsers belong to the same person.",
    context:
      "Advertising data arrives as scattered signals: cookies, devices, page visits. Treating them as strangers wastes budget; linking them well makes targeting better.",
    built: [
      "Led development of a GraphSAGE model that builds user cohorts, processing 5–10 million data points every week.",
      "Built identity resolution on graph neural networks to link signals that belong to one person.",
      "Ran the pipeline with PySpark, PyTorch and Kubernetes on GCP.",
    ],
    outcome: [
      { figure: "+25%", label: "client KPIs, through better ad targeting" },
      { figure: "5–10M", label: "data points processed each week" },
    ],
    stack: ["PyTorch", "GraphSAGE", "PySpark", "GCP", "Kubernetes", "BigQuery"],
  },
  {
    slug: "ad-copy-model",
    title: "Ad copy model",
    short: "A fine-tuned open model that writes and sorts ad copy",
    field: "Machine learning",
    role: "Senior data scientist",
    year: "2023",
    domain: "Advertising",
    cover: "type",
    tone: "signal",
    summary:
      "Falcon 7B fine-tuned with LoRA for ad-copy generation and content classification, plus a RAG pipeline that reads web pages for demographics and keywords.",
    context:
      "Copy needs to stay on brand across thousands of variants, and every page an ad might sit next to needs to be understood first.",
    built: [
      "Fine-tuned Falcon 7B with LoRA for ad-copy generation and content classification.",
      "Designed a scalable RAG solution on OpenAI and Gemini that extracts demographics and keywords from web pages.",
      "Scoped the work with stakeholders and demoed it to clients.",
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
    role: "Senior data scientist",
    year: "2022",
    domain: "Advertising",
    cover: "signal",
    tone: "stone",
    summary:
      "Sentence-transformer models that predict a visitor's interests from browsing behaviour in real time, deployed so they run on either AWS or GCP.",
    context:
      "Interests change during a session. A prediction that arrives tomorrow is already stale.",
    built: [
      "Built real-time interest prediction from browsing behaviour with sentence transformers.",
      "Deployed it cloud-agnostically on AWS and GCP with Kubernetes and Argo.",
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
    role: "Data scientist",
    year: "2021",
    domain: "Customer service",
    cover: "waveform",
    tone: "paper",
    summary:
      "Transfer-learned BERT models that score customer-service texts and calls and read their sentiment automatically, in real time.",
    context:
      "Quality reviews of calls were manual and sampled. Most conversations were never looked at.",
    built: [
      "Automated real-time scoring and sentiment analysis of customer-service texts and calls with transfer-learned BERT models.",
      "Deployed the models on AWS.",
      "Built a Python package so the team could retrain and predict without touching the internals.",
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
    role: "PhD & postdoc",
    year: "2019",
    domain: "Computational biology",
    cover: "helix",
    tone: "green",
    summary:
      "Molecular dynamics and unsupervised machine learning to understand how proteins move, how they bind cholesterol, and where new drug targets might be.",
    context:
      "Static protein structures hide most of what matters. Behaviour lives in motion: which parts flex, open and bind.",
    built: [
      "Ran computational simulations of complex biomolecules and validated protein structural data.",
      "Wrote software to extract and preprocess experimental data from public databases.",
      "Used molecular dynamics and unsupervised learning to find potential drug targets.",
    ],
    outcome: [
      { figure: "3", label: "peer-reviewed papers" },
      { figure: "PhD", label: "Computational & Mathematical Biology" },
    ],
    stack: ["Molecular dynamics", "Unsupervised learning", "Python", "HPC", "Linux"],
    note: "Published in PLOS Computational Biology, eLife and The Journal of Physical Chemistry B.",
  },
];

export const fields: Field[] = ["Agents", "Machine learning", "Platform", "Science"];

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

export const capabilities = [
  { group: "AI & ML", items: ["LLMs (Claude, OpenAI, Gemini)", "RAG", "Fine-tuning (LoRA/PEFT)", "Graph neural networks", "NLP", "PyTorch"] },
  { group: "Agents", items: ["MCP servers & connectors", "Agent skills", "Tool calling", "Human-in-the-loop", "LangChain", "Langfuse evals"] },
  { group: "Platform", items: ["Azure", "Google Cloud", "AWS", "Terraform & Bicep", "Kubernetes", "MLflow, FastAPI, CI/CD"] },
  { group: "Data", items: ["PySpark", "Databricks", "Kafka", "PostgreSQL", "BigQuery", "Power BI"] },
];

export const site = {
  name: "Vikas Dubey",
  role: "AI engineer & tech lead",
  city: "Copenhagen",
  email: "vikasdubey0127@gmail.com",
  github: "https://github.com/vikasd22",
  linkedin: "", // add the full URL to show it
  scholar: "", // add the Google Scholar URL to show it
};

import type { CoverKind, Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/*
 * Flat, poster-like figures drawn in SVG, one per kind of project.
 * Deterministic (seeded) so server and client render the same thing.
 */

const TONES: Record<Project["tone"], { bg: string; fg: string; accent: string }> = {
  ink: { bg: "#121211", fg: "#ecebe6", accent: "#e5482b" },
  green: { bg: "#1f4a38", fg: "#cfe6d6", accent: "#ecebe6" },
  mint: { bg: "#cfe6d6", fg: "#121211", accent: "#1f4a38" },
  stone: { bg: "#d4d1c8", fg: "#121211", accent: "#e5482b" },
  paper: { bg: "#e3e2dc", fg: "#121211", accent: "#e5482b" },
  signal: { bg: "#e5482b", fg: "#ecebe6", accent: "#121211" },
};

/** Round so server and browser produce identical attribute strings (Math.sin differs across engines). */
const q = (v: number) => Math.round(v * 100) / 100;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const W = 800;
const H = 600;

function Documents({ fg, accent }: { fg: string; accent: string }) {
  const r = rng(7);
  const pages = Array.from({ length: 7 }, (_, i) => i);
  return (
    <g>
      {pages.map((i) => {
        const x = 110 + i * 34;
        const y = 70 + i * 26;
        return (
          <g key={i} opacity={0.25 + i * 0.1}>
            <rect x={x} y={y} width={230} height={300} fill="none" stroke={fg} strokeWidth={1.5} />
            {Array.from({ length: 9 }, (_, k) => (
              <line key={k} x1={x + 22} x2={q(x + 22 + 120 + r() * 70)} y1={y + 40 + k * 26} y2={y + 40 + k * 26} stroke={fg} strokeWidth={1.5} />
            ))}
          </g>
        );
      })}
      {/* the answer: three cited lines */}
      <g transform="translate(470 300)">
        <rect width={250} height={190} fill={fg} />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <line x1={24} x2={170 - k * 30} y1={46 + k * 48} y2={46 + k * 48} stroke={accent === "#ecebe6" ? "#1f4a38" : accent} strokeWidth={10} />
            <text x={196 - k * 30} y={51 + k * 48} fontSize={18} fill="#1f4a38" fontFamily="inherit">
              [{k + 1}]
            </text>
          </g>
        ))}
      </g>
    </g>
  );
}

function Sockets({ fg, accent }: { fg: string; accent: string }) {
  const cols = 9;
  const rows = 6;
  const on = new Set([3, 11, 14, 22, 30, 38, 41, 49]);
  const cx = W / 2;
  const cy = H / 2;
  return (
    <g>
      {Array.from({ length: cols * rows }, (_, i) => {
        const x = 100 + (i % cols) * 75;
        const y = 110 + Math.floor(i / cols) * 76;
        const lit = on.has(i);
        return (
          <g key={i}>
            {lit && <path d={`M${x} ${y} V${cy} H${cx}`} fill="none" stroke={fg} strokeWidth={1.5} opacity={0.55} />}
            <circle cx={x} cy={y} r={lit ? 9 : 6} fill={lit ? fg : "none"} stroke={fg} strokeWidth={1.5} opacity={lit ? 1 : 0.4} />
          </g>
        );
      })}
      <rect x={cx - 52} y={cy - 52} width={104} height={104} fill={accent} />
      <text x={cx} y={cy + 7} textAnchor="middle" fontSize={20} fill={fg} fontFamily="inherit">
        MCP
      </text>
    </g>
  );
}

function Graph({ fg, accent }: { fg: string; accent: string }) {
  const r = rng(23);
  const hubs = [
    [210, 210],
    [560, 170],
    [300, 430],
    [610, 420],
  ];
  const devices = Array.from({ length: 36 }, (_, i) => {
    const h = hubs[i % 4];
    const a = r() * Math.PI * 2;
    const d = 50 + r() * 75;
    return { x: q(h[0] + Math.cos(a) * d), y: q(h[1] + Math.sin(a) * d), h, k: i % 3 };
  });
  return (
    <g>
      {devices.map((d, i) => (
        <line key={`l${i}`} x1={d.h[0]} y1={d.h[1]} x2={d.x} y2={d.y} stroke={fg} strokeWidth={1.2} opacity={0.5} />
      ))}
      {devices.map((d, i) =>
        d.k === 0 ? (
          <circle key={i} cx={d.x} cy={d.y} r={6} fill={fg} />
        ) : d.k === 1 ? (
          <rect key={i} x={d.x - 6} y={d.y - 6} width={12} height={12} fill={fg} />
        ) : (
          <path key={i} d={`M${d.x} ${d.y - 7} L${d.x + 7} ${d.y + 6} L${d.x - 7} ${d.y + 6} Z`} fill={fg} />
        ),
      )}
      {hubs.map(([x, y], i) => (
        <circle key={`h${i}`} cx={x} cy={y} r={18} fill={accent} />
      ))}
    </g>
  );
}

function TypeSpecimen({ fg }: { fg: string }) {
  const lines = ["Warm. Light. Quiet.", "Snow? Bring it.", "Made for cold mornings.", "Last call before frost."];
  return (
    <g fontFamily="inherit" fill={fg}>
      <text x={60} y={330} fontSize={300} fontWeight={500} letterSpacing={-18}>
        Aa
      </text>
      {lines.map((l, i) => (
        <text key={i} x={470} y={150 + i * 46} fontSize={26} fontWeight={i === 0 ? 600 : 400} opacity={1 - i * 0.18}>
          {l}
        </text>
      ))}
      <line x1={60} x2={740} y1={420} y2={420} stroke={fg} strokeWidth={1.5} />
      <text x={60} y={470} fontSize={22}>
        brief: winter jacket
      </text>
      <text x={740} y={470} fontSize={22} textAnchor="end">
        voices ×4
      </text>
    </g>
  );
}

function Signal({ fg, accent }: { fg: string; accent: string }) {
  const cols = 32;
  const rows = 18;
  const dots = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = q(40 + i * 23.2);
      const y = 60 + j * 28;
      const wave = Math.sin(i / 4.2) * 4 + 9;
      const d = Math.abs(j - wave);
      const r = q(Math.max(0.8, 7 - d * 1.4));
      dots.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={r} fill={i > 24 && d < 1.2 ? accent : fg} />);
    }
  }
  return <g>{dots}</g>;
}

function Waveform({ fg, accent }: { fg: string; accent: string }) {
  const r = rng(41);
  const bars = Array.from({ length: 64 }, (_, i) => {
    const env = Math.sin((i / 64) * Math.PI) * 0.8 + 0.2;
    const burst = i > 26 && i < 38 ? 1.5 : 1;
    return q(Math.min(250, (40 + r() * 170) * env * burst));
  });
  return (
    <g>
      {bars.map((h, i) => (
        <rect key={i} x={q(48 + i * 11.2)} y={q(300 - h / 2)} width={6} height={h} fill={i > 26 && i < 38 ? accent : fg} />
      ))}
      <line x1={40} x2={760} y1={300} y2={300} stroke={fg} strokeWidth={1} opacity={0.4} />
    </g>
  );
}

function Helix({ fg, accent }: { fg: string; accent: string }) {
  const pts = 120;
  const a: string[] = [];
  const b: string[] = [];
  const rungs = [];
  for (let i = 0; i <= pts; i++) {
    const x = q(60 + (i / pts) * 680);
    const t = i / 5.5;
    const y1 = q(300 + Math.sin(t) * 120);
    const y2 = q(300 + Math.sin(t + Math.PI) * 120);
    a.push(`${i ? "L" : "M"}${x.toFixed(1)} ${y1.toFixed(1)}`);
    b.push(`${i ? "L" : "M"}${x.toFixed(1)} ${y2.toFixed(1)}`);
    if (i % 4 === 0) rungs.push(<line key={i} x1={x} x2={x} y1={y1} y2={y2} stroke={fg} strokeWidth={1.2} opacity={0.45} />);
  }
  return (
    <g>
      {rungs}
      <path d={a.join(" ")} fill="none" stroke={fg} strokeWidth={3} />
      <path d={b.join(" ")} fill="none" stroke={fg} strokeWidth={3} opacity={0.6} />
      <circle cx={470} cy={300} r={34} fill={accent} />
    </g>
  );
}

const FIGURES: Record<CoverKind, (p: { fg: string; accent: string }) => React.ReactNode> = {
  documents: Documents,
  sockets: Sockets,
  graph: Graph,
  type: TypeSpecimen,
  signal: Signal,
  waveform: Waveform,
  helix: Helix,
};

export function ProjectCover({ project, className }: { project: Pick<Project, "cover" | "tone" | "title">; className?: string }) {
  const t = TONES[project.tone];
  const Figure = FIGURES[project.cover];
  return (
    <div className={cn("relative overflow-hidden", className)} style={{ background: t.bg }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        role="img"
        aria-label={`Illustration for ${project.title}`}
      >
        <Figure fg={t.fg} accent={t.accent} />
      </svg>
    </div>
  );
}

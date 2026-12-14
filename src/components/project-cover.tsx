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

/* A three-octave keyboard along the bottom; `lit` maps white-key index to a fill. */
const KX = 60;
const KW = 680 / 21;
const KY = 430;
function Keyboard({ fg, lit = {} }: { fg: string; lit?: Record<number, string> }) {
  return (
    <g>
      {Array.from({ length: 21 }, (_, i) => (
        <rect key={i} x={q(KX + i * KW)} y={KY} width={q(KW)} height={140} fill={lit[i] ?? "none"} stroke={fg} strokeWidth={1.5} />
      ))}
      {Array.from({ length: 21 }, (_, i) =>
        [0, 1, 3, 4, 5].includes(i % 7) && i < 20 ? (
          <rect key={`b${i}`} x={q(KX + (i + 1) * KW - KW * 0.3)} y={KY} width={q(KW * 0.6)} height={86} fill={fg} />
        ) : null,
      )}
    </g>
  );
}

function Duet({ fg, accent }: { fg: string; accent: string }) {
  // the player's melody, and the same shape answered a beat later, a fifth up
  const melody = [2, 4, 5, 4, 7, 6, 4, 2];
  const step = 44;
  const bar = (k: number, i: number, fill: string, key: string) => (
    <rect key={key} x={q(KX + k * KW + 5)} y={q(KY - 18 - (i + 1) * step)} width={q(KW - 10)} height={step - 10} rx={4} fill={fill} />
  );
  return (
    <g>
      {melody.map((k, i) => bar(k, i, fg, `p${i}`))}
      {melody.map((k, i) => bar(k + 4, i + 1, accent, `a${i}`))}
      <Keyboard fg={fg} lit={{ [melody[0]]: fg, [melody[0] + 4]: accent }} />
    </g>
  );
}

function Keys({ fg, accent }: { fg: string; accent: string }) {
  const r = rng(5);
  const notes = Array.from({ length: 14 }, () => ({ k: Math.floor(r() * 20), y: q(40 + r() * 300), h: q(40 + r() * 120) }));
  const sparks = Array.from({ length: 70 }, () => ({ x: q(KX + r() * 680), y: q(KY - 6 - Math.pow(r(), 2) * 90), s: q(1 + r() * 2.6) }));
  const hit = [3, 9, 15];
  return (
    <g>
      {notes.map((n, i) => (
        <rect key={i} x={q(KX + n.k * KW + 4)} y={n.y} width={q(KW - 8)} height={n.h} rx={6} fill="none" stroke={fg} strokeWidth={2} opacity={0.75} />
      ))}
      {hit.map((k) => (
        <rect key={`h${k}`} x={q(KX + k * KW + 4)} y={KY - 120} width={q(KW - 8)} height={114} rx={6} fill={accent} />
      ))}
      {sparks.map((s, i) => (
        <circle key={`s${i}`} cx={s.x} cy={s.y} r={s.s} fill={fg} opacity={0.7} />
      ))}
      <line x1={KX} x2={KX + 680} y1={KY - 4} y2={KY - 4} stroke={accent} strokeWidth={4} />
      <Keyboard fg={fg} lit={Object.fromEntries(hit.map((k) => [k, accent]))} />
    </g>
  );
}

function Person({ x, y, fill, stroke, dash }: { x: number; y: number; fill: string; stroke?: string; dash?: boolean }) {
  return (
    <g fill={fill} stroke={stroke} strokeWidth={stroke ? 2.5 : 0} strokeDasharray={dash ? "8 7" : undefined}>
      <circle cx={x} cy={y} r={52} />
      <path d={`M${x - 110} ${y + 190} C${x - 100} ${y + 90} ${x + 100} ${y + 90} ${x + 110} ${y + 190} Z`} />
    </g>
  );
}

function Photo({ fg, accent }: { fg: string; accent: string }) {
  const r = rng(13);
  const clutter = Array.from({ length: 26 }, () => ({ x: q(110 + r() * 250), y: q(130 + r() * 120), s: q(3 + r() * 6) }));
  return (
    <g>
      {/* the original: the real person, a cluttered background */}
      <rect x={80} y={100} width={300} height={400} fill="none" stroke={fg} strokeWidth={1.5} />
      {clutter.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width={c.s} height={c.s} fill={fg} opacity={0.5} />
      ))}
      <clipPath id="fp-a">
        <rect x={80} y={100} width={300} height={400} />
      </clipPath>
      <g clipPath="url(#fp-a)">
        <Person x={230} y={330} fill={fg} />
      </g>
      {/* the AI edit: a clean sky, its redrawn person dashed, the real one put back */}
      <rect x={420} y={100} width={300} height={400} fill="#ecebe6" stroke={fg} strokeWidth={1.5} />
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1={420} x2={720} y1={130 + i * 22} y2={130 + i * 22} stroke={accent} strokeWidth={1.5} opacity={0.35} />
      ))}
      <clipPath id="fp-b">
        <rect x={420} y={100} width={300} height={400} />
      </clipPath>
      <g clipPath="url(#fp-b)">
        <Person x={582} y={316} fill="none" stroke={accent} dash />
        <Person x={570} y={330} fill={fg} />
      </g>
      <path d="M388 300 H410 M402 292 L410 300 L402 308" fill="none" stroke={fg} strokeWidth={2} />
    </g>
  );
}

function Shader({ fg, accent }: { fg: string; accent: string }) {
  const lines = [];
  for (let j = 0; j < 22; j++) {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = 20 + i * 9.5;
      const y = 150 + j * 19 + Math.sin(x / 85 + j * 0.42) * (8 + j * 1.6) + Math.sin(x / 31 + j) * 3;
      pts.push(`${i ? "L" : "M"}${q(x)} ${q(y)}`);
    }
    lines.push(<path key={j} d={pts.join(" ")} fill="none" stroke={fg} strokeWidth={1.6} opacity={q(0.25 + (j / 22) * 0.7)} />);
  }
  return (
    <g>
      <circle cx={560} cy={170} r={78} fill={accent} />
      {lines}
    </g>
  );
}

function Chat({ fg, accent }: { fg: string; accent: string }) {
  // a question, two tool calls, an answer
  const tools = ["about_vikas()", "get_project(…)"];
  return (
    <g fontFamily="inherit">
      <rect x={380} y={70} width={340} height={70} rx={35} fill={fg} />
      <rect x={420} y={98} width={220} height={14} rx={7} fill="#ecebe6" />
      {tools.map((t, i) => (
        <g key={t} transform={`translate(${110 + i * 40} ${185 + i * 78})`}>
          <rect width={300} height={56} rx={28} fill="none" stroke={fg} strokeWidth={2} strokeDasharray="7 6" />
          <circle cx={30} cy={28} r={9} fill={accent} />
          <text x={52} y={36} fontSize={22} fill={fg}>
            {t}
          </text>
        </g>
      ))}
      <rect x={80} y={370} width={460} height={160} rx={30} fill="none" stroke={fg} strokeWidth={2} />
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={115} y={405 + k * 28} width={[380, 320, 350, 210][k]} height={12} rx={6} fill={fg} opacity={0.8} />
      ))}
    </g>
  );
}

function Terminal({ fg, accent }: { fg: string; accent: string }) {
  const lines: [string, boolean][] = [
    ["$ keyglow project new --song take.mid", true],
    ['{ "id": "nocturne", "notes": 412 }', false],
    ["$ keyglow project set nocturne palette=ember", true],
    ['{ "ok": true }', false],
    ["$ keyglow project render nocturne --aspect 9:16", true],
    ['{ "out": "nocturne.mp4" }', false],
  ];
  return (
    <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
      <rect x={70} y={70} width={660} height={460} rx={14} fill="none" stroke={fg} strokeWidth={2} />
      <line x1={70} x2={730} y1={116} y2={116} stroke={fg} strokeWidth={1.5} opacity={0.5} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={100 + i * 26} cy={93} r={7} fill={i === 0 ? accent : "none"} stroke={fg} strokeWidth={1.5} />
      ))}
      {lines.map(([t, cmd], i) => (
        <text key={i} x={100} y={170 + i * 58} fontSize={21} fill={cmd ? fg : accent} opacity={cmd ? 1 : 0.95}>
          {t}
        </text>
      ))}
      <rect x={100} y={490} width={14} height={24} fill={fg} />
    </g>
  );
}

const FIGURES: Record<CoverKind, (p: { fg: string; accent: string }) => React.ReactNode> = {
  chat: Chat,
  terminal: Terminal,
  duet: Duet,
  photo: Photo,
  keys: Keys,
  shader: Shader,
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

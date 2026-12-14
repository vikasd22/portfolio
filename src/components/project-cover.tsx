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
  // many devices (left) resolve into a few people (right); one person's links highlighted
  const owner = [0, 1, 0, 2, 1, 3, 0, 2, 1, 3, 2, 0, 3, 1, 2, 0, 3, 2, 1, 0, 2, 3, 1, 2];
  const people = [195, 275, 355, 435];
  const hi = 1;
  const dy = 330 / (owner.length - 1);
  return (
    <g>
      {owner.map((o, i) => {
        const y = q(145 + i * dy);
        return (
          <path
            key={`l${i}`}
            d={`M170 ${y} C410 ${y} 400 ${people[o]} 610 ${people[o]}`}
            fill="none"
            stroke={o === hi ? accent : fg}
            strokeWidth={o === hi ? 2 : 1.1}
            opacity={o === hi ? 1 : 0.32}
          />
        );
      })}
      {owner.map((o, i) => {
        const y = q(145 + i * dy);
        const c = o === hi ? accent : fg;
        return i % 3 === 0 ? (
          <circle key={i} cx={156} cy={y} r={5.5} fill={c} />
        ) : i % 3 === 1 ? (
          <rect key={i} x={150.5} y={q(y - 5.5)} width={11} height={11} fill={c} />
        ) : (
          <path key={i} d={`M156 ${q(y - 6.5)} L162.5 ${q(y + 5.5)} L149.5 ${q(y + 5.5)} Z`} fill={c} />
        );
      })}
      {people.map((y, i) => (
        <g key={`p${i}`}>
          <circle cx={636} cy={y} r={26} fill={i === hi ? accent : "none"} stroke={i === hi ? accent : fg} strokeWidth={2} />
          <circle cx={636} cy={y - 6} r={7} fill={i === hi ? "#cfe6d6" : fg} />
          <path d={`M623 ${y + 13} Q636 ${y - 2} 649 ${y + 13}`} fill="none" stroke={i === hi ? "#cfe6d6" : fg} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      <g fontFamily="inherit" fontSize={18} fill={fg} opacity={0.6}>
        <text x={150} y={122}>24 devices</text>
        <text x={662} y={122} textAnchor="end">4 people</text>
      </g>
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

/* A solid three-octave keyboard. `lit` maps white-key index to a fill. */
const KX = 60;
const KW = 680 / 21;
const BLACK = [0, 1, 3, 4, 5];
function SolidKeyboard({ y, h, white, black, gap, lit = {} }: { y: number; h: number; white: string; black: string; gap: string; lit?: Record<number, string> }) {
  return (
    <g>
      {Array.from({ length: 21 }, (_, i) => (
        <rect key={i} x={q(KX + i * KW)} y={y} width={q(KW)} height={h} rx={3} fill={lit[i] ?? white} stroke={gap} strokeWidth={3} />
      ))}
      {Array.from({ length: 20 }, (_, i) =>
        BLACK.includes(i % 7) ? <rect key={`b${i}`} x={q(KX + (i + 1) * KW - KW * 0.3)} y={y} width={q(KW * 0.6)} height={q(h * 0.6)} rx={2} fill={black} /> : null,
      )}
    </g>
  );
}

const keyX = (k: number) => q(KX + k * KW + KW / 2);

function Duet() {
  // Piano LED Visualizer: a score above, the LED strip lighting the player's note (white) and the AI's answer (red)
  const bg = "#1f4a38";
  const light = "#ecebe6";
  const red = "#e5482b";
  const staffTop = 120;
  const sp = 22;
  const melody = [0, 2, 3, 2, 4, 3, 1, 0];
  const noteY = (step: number) => staffTop + 4 * sp - step * (sp / 2);
  const playerKey = 7;
  const aiKey = 11;
  return (
    <g>
      <defs>
        <radialGradient id="duet-w">
          <stop offset="0" stopColor={light} stopOpacity={0.9} />
          <stop offset="1" stopColor={light} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="duet-beam-w" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={light} stopOpacity={0.7} />
          <stop offset="1" stopColor={light} stopOpacity={0} />
        </linearGradient>
        <linearGradient id="duet-beam-r" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={red} stopOpacity={0.8} />
          <stop offset="1" stopColor={red} stopOpacity={0} />
        </linearGradient>
        <radialGradient id="duet-r">
          <stop offset="0" stopColor={red} stopOpacity={0.95} />
          <stop offset="1" stopColor={red} stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* the score */}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`s${i}`} x1={80} x2={720} y1={staffTop + i * sp} y2={staffTop + i * sp} stroke="#cfe6d6" strokeWidth={1.5} opacity={0.5} />
      ))}
      {[80, 400, 720].map((x) => (
        <line key={`bar${x}`} x1={x} x2={x} y1={staffTop} y2={staffTop + 4 * sp} stroke="#cfe6d6" strokeWidth={1.3} opacity={0.55} />
      ))}
      {melody.map((st, i) => {
        const x = 112 + i * 80;
        const y = noteY(st);
        const ay = noteY(st + 4);
        return (
          <g key={`n${i}`}>
            <ellipse cx={x} cy={y} rx={12} ry={8.5} transform={`rotate(-20 ${x} ${y})`} fill={light} />
            <line x1={x + 10.5} x2={x + 10.5} y1={y - 3} y2={y - 54} stroke={light} strokeWidth={2.4} />
            {i < melody.length - 1 && (
              <g>
                <ellipse cx={x + 40} cy={ay} rx={12} ry={8.5} transform={`rotate(-20 ${x + 40} ${ay})`} fill={red} />
                <line x1={x + 29.5} x2={x + 29.5} y1={ay + 3} y2={ay + 54} stroke={red} strokeWidth={2.4} />
              </g>
            )}
          </g>
        );
      })}
      {/* the LED strip */}
      <rect x={KX} y={262} width={680} height={14} rx={7} fill="#0f2a1f" />
      <rect x={q(KX + playerKey * KW + 3)} y={276} width={q(KW - 6)} height={24} fill="url(#duet-beam-w)" />
      <rect x={q(KX + aiKey * KW + 3)} y={276} width={q(KW - 6)} height={24} fill="url(#duet-beam-r)" />
      {Array.from({ length: 42 }, (_, i) => (
        <circle key={`led${i}`} cx={q(KX + 8 + i * (664 / 41))} cy={269} r={2.6} fill="#cfe6d6" opacity={0.25} />
      ))}
      <circle cx={keyX(playerKey)} cy={269} r={46} fill="url(#duet-w)" />
      <circle cx={keyX(aiKey)} cy={269} r={46} fill="url(#duet-r)" />
      <circle cx={keyX(playerKey)} cy={269} r={5} fill={light} />
      <circle cx={keyX(aiKey)} cy={269} r={5} fill={red} />
      <SolidKeyboard y={300} h={190} white="#9fbfab" black="#0f2a1f" gap={bg} lit={{ [playerKey]: "#ffffff", [aiKey]: red }} />
    </g>
  );
}

function Keys({ fg, accent }: { fg: string; accent: string }) {
  // Keyglow: glass notes falling onto the keys, light fanning up where they land
  const KY = 392;
  const notes = [
    { k: 1, y: 30, h: 110 }, { k: 3, y: 10, h: 70 }, { k: 5, y: 150, h: 90 }, { k: 7, y: 20, h: 60 },
    { k: 10, y: 10, h: 150 }, { k: 12, y: 200, h: 70 }, { k: 14, y: 40, h: 100 }, { k: 17, y: 130, h: 120 }, { k: 19, y: 10, h: 80 },
  ];
  const hits = [
    { k: 4, y: 250, h: KY - 256 }, { k: 9, y: 210, h: KY - 216 }, { k: 15, y: 280, h: KY - 286 },
  ];
  const r = rng(5);
  const sparks = Array.from({ length: 46 }, () => {
    const hk = hits[Math.floor(r() * hits.length)].k;
    return { x: q(keyX(hk) + (r() - 0.5) * 90), y: q(KY - 10 - Math.pow(r(), 1.6) * 120), s: q(0.8 + r() * 2.2), o: q(0.35 + r() * 0.6) };
  });
  return (
    <g>
      <defs>
        <linearGradient id="keys-glass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={fg} stopOpacity={0.02} />
          <stop offset="1" stopColor={fg} stopOpacity={0.22} />
        </linearGradient>
        <linearGradient id="keys-hot" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity={0.15} />
          <stop offset="1" stopColor={accent} stopOpacity={1} />
        </linearGradient>
        <linearGradient id="keys-fan" x1="0" x2="0" y1="1" y2="0">
          <stop offset="0" stopColor={accent} stopOpacity={0.45} />
          <stop offset="1" stopColor={accent} stopOpacity={0} />
        </linearGradient>
        <filter id="keys-blur" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {hits.map((n) => (
        <path key={`f${n.k}`} d={`M${q(keyX(n.k) - 22)} ${KY - 4} L${q(keyX(n.k) + 22)} ${KY - 4} L${q(keyX(n.k) + 70)} ${KY - 190} L${q(keyX(n.k) - 70)} ${KY - 190} Z`} fill="url(#keys-fan)" />
      ))}
      {notes.map((n, i) => (
        <rect key={i} x={q(KX + n.k * KW + 4)} y={n.y} width={q(KW - 8)} height={n.h} rx={7} fill="url(#keys-glass)" stroke={fg} strokeWidth={1.4} strokeOpacity={0.55} />
      ))}
      {hits.map((n) => (
        <rect key={`h${n.k}`} x={q(KX + n.k * KW + 4)} y={n.y} width={q(KW - 8)} height={n.h} rx={7} fill="url(#keys-hot)" />
      ))}
      <line x1={KX} x2={KX + 680} y1={KY - 4} y2={KY - 4} stroke={accent} strokeWidth={8} filter="url(#keys-blur)" />
      <line x1={KX} x2={KX + 680} y1={KY - 4} y2={KY - 4} stroke={accent} strokeWidth={2} />
      {sparks.map((s, i) => (
        <circle key={`s${i}`} cx={s.x} cy={s.y} r={s.s} fill={i % 3 ? fg : accent} opacity={s.o} />
      ))}
      <SolidKeyboard y={KY} h={128} white={fg} black="#121211" gap="#121211" lit={Object.fromEntries(hits.map((n) => [n.k, accent]))} />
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

function Classify({ fg, accent }: { fg: string; accent: string }) {
  // text in, a small local model on a CPU, a strict JSON label out
  const widths = [170, 130, 185, 110, 160, 140, 120];
  const labels = ["finance", "health", "sport"];
  const pick = 1;
  const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
  return (
    <g>
      {widths.map((w, i) => {
        const y = 150 + i * 50;
        return (
          <g key={i}>
            <rect x={70} y={y - 5} width={w} height={10} rx={5} fill={fg} opacity={0.75} />
            <path d={`M${70 + w + 14} ${y} C300 ${y} 270 300 318 300`} fill="none" stroke={fg} strokeWidth={1.1} opacity={0.3} />
          </g>
        );
      })}
      {/* the chip */}
      {Array.from({ length: 6 }, (_, i) => (
        <g key={`pin${i}`} stroke={fg} strokeWidth={2}>
          <line x1={355 + i * 18} x2={355 + i * 18} y1={206} y2={222} />
          <line x1={355 + i * 18} x2={355 + i * 18} y1={378} y2={394} />
          <line x1={306} x2={322} y1={255 + i * 18} y2={255 + i * 18} />
          <line x1={478} x2={494} y1={255 + i * 18} y2={255 + i * 18} />
        </g>
      ))}
      <rect x={322} y={222} width={156} height={156} rx={10} fill={fg} />
      <text x={400} y={296} textAnchor="middle" fontSize={30} fontFamily={mono} fill="#e3e2dc">CPU</text>
      <text x={400} y={326} textAnchor="middle" fontSize={15} fontFamily={mono} fill="#e3e2dc" opacity={0.7}>small LLM</text>
      {labels.map((l, i) => {
        const y = 220 + i * 80;
        const on = i === pick;
        return (
          <g key={l}>
            <path d={`M494 300 C525 300 515 ${y} 548 ${y}`} fill="none" stroke={on ? accent : fg} strokeWidth={on ? 2 : 1.1} opacity={on ? 1 : 0.3} />
            <rect x={548} y={y - 24} width={212} height={48} rx={24} fill={on ? accent : "none"} stroke={on ? accent : fg} strokeWidth={1.5} opacity={on ? 1 : 0.5} />
            <text x={654} y={y + 6} textAnchor="middle" fontSize={16} fontFamily={mono} fill={on ? "#ecebe6" : fg} opacity={on ? 1 : 0.6}>
              {`"label": "${l}"`}
            </text>
          </g>
        );
      })}
    </g>
  );
}

const FIGURES: Record<CoverKind, (p: { fg: string; accent: string }) => React.ReactNode> = {
  terminal: Terminal,
  classify: Classify,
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

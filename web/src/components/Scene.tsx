import { useId } from "react";
import type { SceneKind } from "@/content/site";

// Our own artwork, drawn in code. It stands in for a photograph until a licensed one is in place,
// so the page never shows an empty box or a borrowed picture.

type Palette = { sky: string[]; sun: string; snow: [string, string]; ridges: string[]; ground: string; glow: string };

const palettes: Record<"dawn" | "gold" | "dusk" | "day", Palette> = {
  dawn: {
    sky: ["#1E2A4A", "#4A3F6B", "#C9788A", "#F2C48D"],
    sun: "#FFE2AE",
    snow: ["#FFF6EC", "#C9B8D6"],
    ridges: ["#6E6A99", "#4A4A78", "#2F3560", "#1B2333"],
    ground: "#141A2B",
    glow: "#F7C98B",
  },
  gold: {
    sky: ["#2B3358", "#A8577A", "#F0A65E", "#FBE3B0"],
    sun: "#FFF1CC",
    snow: ["#FFF3DF", "#E2B39A"],
    ridges: ["#9A6A7C", "#70485F", "#4A3049", "#2A1F33"],
    ground: "#1F1826",
    glow: "#FFD08A",
  },
  dusk: {
    sky: ["#141B33", "#3A2F5C", "#8F4A6B", "#E39A5B"],
    sun: "#FFD7A1",
    snow: ["#F3E4E4", "#A99BC4"],
    ridges: ["#5A4F82", "#3D3765", "#272848", "#151A2E"],
    ground: "#0E1322",
    glow: "#F2A65A",
  },
  day: {
    sky: ["#27406E", "#5F86B8", "#A9C7DF", "#E9EEF0"],
    sun: "#FFFFFF",
    snow: ["#FFFFFF", "#B9CCE2"],
    ridges: ["#6F8FA8", "#4B6C84", "#2F4C62", "#1D3344"],
    ground: "#152838",
    glow: "#FFFFFF",
  },
};

const sceneSetup: Record<SceneKind, { palette: keyof typeof palettes; peakScale: number; peakY: number; sunX: number }> = {
  basecamp: { palette: "dawn", peakScale: 1.45, peakY: -210, sunX: 1180 },
  village: { palette: "dawn", peakScale: 1, peakY: 0, sunX: 1080 },
  stupa: { palette: "dusk", peakScale: 0.8, peakY: 150, sunX: 520 },
  courtyard: { palette: "gold", peakScale: 0.7, peakY: 210, sunX: 800 },
  valley: { palette: "dusk", peakScale: 0.95, peakY: 40, sunX: 400 },
  ridge: { palette: "day", peakScale: 1.3, peakY: -150, sunX: 1300 },
};

function ridgePath(seed: number, base: number, amp: number, rough: number) {
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const y =
      base -
      amp * (0.55 * Math.sin(t * 5.1 + seed) + 0.3 * Math.sin(t * 11.3 + seed * 1.7) + 0.15 * Math.sin(t * 23.7 + seed * 2.9)) -
      rough * Math.abs(Math.sin(t * 41 + seed * 5));
    pts.push(`${i * 40} ${y.toFixed(1)}`);
  }
  return `M0 1000 L${pts.join(" L")} L1600 1000 Z`;
}

const flagColours = ["#3D6CB3", "#F4F1EA", "#C23B4E", "#3E8B6A", "#E0A21B"];

function flags(x1: number, y1: number, x2: number, y2: number, sag: number, count: number, key: string) {
  const items = [];
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + sag * 4 * t * (1 - t);
    items.push(<rect key={`${key}-${i}`} x={x - 7} y={y} width={14} height={18} fill={flagColours[i % 5]} opacity={0.92} />);
  }
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag * 2;
  return (
    <g key={key}>
      <path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} stroke="#F4F1EA" strokeOpacity={0.55} strokeWidth={1.5} fill="none" />
      {items}
    </g>
  );
}

function house(x: number, y: number, w: number, h: number, wall: string, roof: string, lit: string, key: string) {
  return (
    <g key={key}>
      <rect x={x} y={y - h} width={w} height={h} fill={wall} />
      <path d={`M${x - 8} ${y - h} L${x + w / 2} ${y - h - w * 0.34} L${x + w + 8} ${y - h} Z`} fill={roof} />
      <rect x={x + w * 0.2} y={y - h * 0.62} width={w * 0.16} height={h * 0.26} fill={lit} />
      <rect x={x + w * 0.62} y={y - h * 0.62} width={w * 0.16} height={h * 0.26} fill={lit} opacity={0.75} />
    </g>
  );
}

function pagoda(cx: number, baseY: number, width: number, tiers: number, fill: string, key: string) {
  const parts = [];
  let y = baseY;
  parts.push(<rect key="plinth" x={cx - width * 0.62} y={y - 18} width={width * 1.24} height={18} fill={fill} />);
  y -= 18;
  for (let i = 0; i < tiers; i++) {
    const k = 1 - 0.24 * i;
    const bw = width * 0.5 * k;
    const bh = 58 * (1 - 0.1 * i);
    parts.push(<rect key={`b${i}`} x={cx - bw / 2} y={y - bh} width={bw} height={bh} fill={fill} />);
    y -= bh;
    const rw = width * k;
    const rh = 30;
    parts.push(
      <path
        key={`r${i}`}
        d={`M${cx - rw / 2 - 16} ${y + 8} Q${cx - rw / 2 + 4} ${y - 4} ${cx - rw / 2 + 22} ${y - rh} L${cx + rw / 2 - 22} ${y - rh} Q${cx + rw / 2 - 4} ${y - 4} ${cx + rw / 2 + 16} ${y + 8} Z`}
        fill={fill}
      />,
    );
    y -= rh;
  }
  parts.push(<path key="tip" d={`M${cx - 7} ${y} L${cx} ${y - 46} L${cx + 7} ${y} Z`} fill={fill} />);
  return <g key={key}>{parts}</g>;
}

function stupa(cx: number, baseY: number, s: number, fill: string, accent: string, key: string) {
  return (
    <g key={key}>
      <rect x={cx - 210 * s} y={baseY - 26 * s} width={420 * s} height={26 * s} fill={fill} />
      <rect x={cx - 170 * s} y={baseY - 52 * s} width={340 * s} height={26 * s} fill={fill} />
      <rect x={cx - 132 * s} y={baseY - 76 * s} width={264 * s} height={24 * s} fill={fill} />
      <path d={`M${cx - 120 * s} ${baseY - 76 * s} A${120 * s} ${112 * s} 0 0 1 ${cx + 120 * s} ${baseY - 76 * s} Z`} fill={fill} />
      <rect x={cx - 34 * s} y={baseY - 226 * s} width={68 * s} height={44 * s} fill={accent} />
      <path d={`M${cx - 30 * s} ${baseY - 226 * s} L${cx} ${baseY - 344 * s} L${cx + 30 * s} ${baseY - 226 * s} Z`} fill={accent} />
      <ellipse cx={cx} cy={baseY - 346 * s} rx={18 * s} ry={6 * s} fill={accent} />
      <path d={`M${cx - 3 * s} ${baseY - 346 * s} L${cx} ${baseY - 378 * s} L${cx + 3 * s} ${baseY - 346 * s} Z`} fill={accent} />
    </g>
  );
}

export function Scene({ kind, label }: { kind: SceneKind; label: string }) {
  const id = useId().replace(/:/g, "");
  const setup = sceneSetup[kind];
  const p = palettes[setup.palette];
  const horizon = 600;

  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="scene">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="0.38" stopColor={p.sky[1]} />
          <stop offset="0.6" stopColor={p.sky[2]} />
          <stop offset="0.78" stopColor={p.sky[3]} />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={p.sun} stopOpacity="0.95" />
          <stop offset="0.25" stopColor={p.glow} stopOpacity="0.55" />
          <stop offset="1" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-snow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.snow[0]} />
          <stop offset="0.55" stopColor={p.snow[1]} />
          <stop offset="1" stopColor={p.ridges[0]} />
        </linearGradient>
        <linearGradient id={`${id}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.glow} stopOpacity="0" />
          <stop offset="1" stopColor={p.glow} stopOpacity="0.28" />
        </linearGradient>
      </defs>

      <rect width="1600" height="1000" fill={`url(#${id}-sky)`} />
      <circle cx={setup.sunX} cy={horizon - 40} r="520" fill={`url(#${id}-sun)`} />

      <g transform={`translate(${800 - 800 * setup.peakScale} ${setup.peakY}) scale(${setup.peakScale})`}>
        <path
          d="M0 590 L120 520 L210 548 L330 408 L420 476 L520 336 L600 424 L700 252 L760 334 L820 296 L900 384 L1010 304 L1090 394 L1200 344 L1300 452 L1400 414 L1500 502 L1600 474 L1600 1000 L0 1000 Z"
          fill={`url(#${id}-snow)`}
        />
        <g fill={p.sky[0]} opacity="0.2">
          <path d="M700 252 L760 334 L742 430 L690 540 L676 392 Z" />
          <path d="M520 336 L600 424 L584 530 L514 476 Z" />
          <path d="M330 408 L420 476 L402 570 L334 512 Z" />
          <path d="M1010 304 L1090 394 L1076 490 L1004 438 Z" />
          <path d="M1200 344 L1300 452 L1272 530 L1194 448 Z" />
          <path d="M820 296 L900 384 L884 470 L816 404 Z" />
        </g>
        <g fill="#FFFFFF" opacity="0.5">
          <path d="M700 252 L676 392 L640 356 Z" />
          <path d="M520 336 L514 476 L470 410 Z" />
          <path d="M1010 304 L1004 438 L960 350 Z" />
        </g>
      </g>

      <path d={ridgePath(1.3, 640, 70, 26)} fill={p.ridges[0]} />
      <rect x="0" y="520" width="1600" height="200" fill={`url(#${id}-haze)`} />
      <path d={ridgePath(2.9, 720, 64, 20)} fill={p.ridges[1]} />
      <rect x="0" y="620" width="1600" height="170" fill={`url(#${id}-haze)`} opacity="0.7" />
      <path d={ridgePath(4.4, 800, 58, 14)} fill={p.ridges[2]} />

      {kind === "village" && (
        <g>
          <path d="M0 1000 L0 800 Q260 760 520 820 T1040 860 Q1320 800 1600 760 L1600 1000 Z" fill={p.ridges[3]} />
          <g stroke={p.ridges[2]} strokeWidth="3" fill="none" opacity="0.7">
            <path d="M0 850 Q300 810 560 868 T1100 900" />
            <path d="M0 900 Q320 866 600 916 T1180 944" />
            <path d="M900 900 Q1250 850 1600 812" />
          </g>
          {[
            [1010, 860, 92, 60],
            [1120, 838, 110, 70],
            [1252, 820, 96, 62],
            [1366, 800, 120, 76],
            [1500, 786, 100, 64],
            [1180, 910, 104, 62],
            [1320, 890, 116, 70],
            [1460, 872, 124, 74],
          ].map(([x, y, w, h], i) => house(x, y, w, h, p.ground, "#0B101D", p.glow, `h${i}`))}
          {flags(940, 760, 1240, 700, 30, 14, "f1")}
          <rect x="938" y="760" width="3" height="110" fill={p.ground} />
        </g>
      )}

      {kind === "basecamp" && (
        <g>
          <path d="M0 1000 L0 860 Q300 800 620 850 T1200 880 Q1420 850 1600 820 L1600 1000 Z" fill={p.snow[1]} opacity="0.92" />
          <path d="M0 1000 L0 920 Q380 870 760 920 T1600 900 L1600 1000 Z" fill={p.snow[0]} opacity="0.85" />
          <g fill={p.ridges[3]}>
            <rect x="286" y="800" width="52" height="16" />
            <rect x="294" y="778" width="36" height="22" />
            <path d="M300 778 L312 740 L324 778 Z" />
            <rect x="310" y="690" width="3" height="52" />
          </g>
          {flags(312, 692, 620, 860, 34, 16, "f1")}
          {flags(312, 692, 70, 846, 30, 12, "f2")}
        </g>
      )}

      {kind === "ridge" && (
        <g>
          <path d="M0 1000 L0 840 L180 800 L360 830 L560 770 L780 820 L980 780 L1200 840 L1400 800 L1600 850 L1600 1000 Z" fill={p.ridges[3]} />
          <g fill={p.ground}>
            <rect x="520" y="752" width="70" height="20" />
            <rect x="532" y="724" width="46" height="28" />
            <path d="M540 724 L555 676 L570 724 Z" />
            <rect x="553" y="620" width="3" height="58" />
          </g>
          {flags(555, 622, 900, 792, 36, 18, "f1")}
          {flags(555, 622, 250, 812, 30, 14, "f2")}
        </g>
      )}

      {kind === "stupa" && (
        <g>
          <rect x="0" y="880" width="1600" height="120" fill={p.ground} />
          {stupa(1060, 884, 1.25, p.ground, "#1E2540", "s")}
          {flags(1060, 420, 520, 860, 40, 22, "f1")}
          {flags(1060, 420, 1560, 840, 40, 20, "f2")}
          {flags(1060, 420, 760, 880, 20, 14, "f3")}
          {Array.from({ length: 26 }, (_, i) => (
            <g key={`lamp${i}`}>
              <circle cx={90 + i * 56} cy={938 + (i % 2) * 18} r="16" fill={p.glow} opacity="0.16" />
              <circle cx={90 + i * 56} cy={938 + (i % 2) * 18} r="4.5" fill={p.sun} />
            </g>
          ))}
        </g>
      )}

      {kind === "courtyard" && (
        <g>
          <rect x="0" y="870" width="1600" height="130" fill={p.ground} />
          {pagoda(330, 872, 330, 3, p.ground, "p1")}
          {pagoda(1240, 872, 400, 3, p.ground, "p2")}
          {pagoda(760, 872, 220, 2, p.ridges[3], "p3")}
          <g fill={p.ground}>
            <rect x="560" y="800" width="14" height="72" />
            <rect x="548" y="786" width="38" height="16" />
            <rect x="952" y="812" width="12" height="60" />
            <rect x="942" y="800" width="32" height="14" />
          </g>
          <g stroke="#3A2A3D" strokeWidth="2" opacity="0.6">
            <path d="M0 910 H1600 M0 950 H1600" />
          </g>
        </g>
      )}

      {kind === "valley" && (
        <g>
          <path d="M0 1000 L0 830 Q240 770 520 820 T1040 800 Q1340 760 1600 820 L1600 1000 Z" fill={p.ridges[3]} />
          <path d="M0 1000 L0 930 Q420 880 800 940 T1600 910 L1600 1000 Z" fill={p.ground} />
          <g fill={p.ground}>
            {[180, 230, 300, 1180, 1250, 1330, 1400].map((x, i) => (
              <path key={`t${i}`} d={`M${x} 872 L${x + 14} ${812 - (i % 3) * 10} L${x + 28} 872 Z`} />
            ))}
          </g>
        </g>
      )}
    </svg>
  );
}

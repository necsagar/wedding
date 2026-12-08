import { useId } from "react";
import type { SceneKind, SceneTone } from "@/content/site";

// Our own artwork, drawn in code. It stands in for a photograph until a licensed one is in place,
// so the page never shows an empty box or a borrowed picture.

type Palette = {
  sky: [string, string, string, string];
  sun: string;
  glow: string;
  snow: [string, string];
  ridges: [string, string, string, string];
  ground: string;
  stars: number;
};

const palettes: Record<SceneTone, Palette> = {
  dawn: {
    sky: ["#131A33", "#3F3A68", "#C2718A", "#F4C690"],
    sun: "#FFE7BA",
    glow: "#F7C98B",
    snow: ["#FFF4E8", "#BFAED2"],
    ridges: ["#6B6797", "#474777", "#2C325C", "#181F36"],
    ground: "#10162A",
    stars: 0.7,
  },
  rose: {
    sky: ["#2A2550", "#7A4C7E", "#E08A8C", "#FAD3A6"],
    sun: "#FFF0D2",
    glow: "#FFC9A0",
    snow: ["#FFEFE6", "#D69BB0"],
    ridges: ["#8C6390", "#634670", "#402F55", "#221B38"],
    ground: "#18132A",
    stars: 0.35,
  },
  gold: {
    sky: ["#2B3358", "#A8577A", "#F0A65E", "#FBE3B0"],
    sun: "#FFF1CC",
    glow: "#FFD08A",
    snow: ["#FFF3DF", "#E2B39A"],
    ridges: ["#9A6A7C", "#70485F", "#4A3049", "#2A1F33"],
    ground: "#1F1826",
    stars: 0,
  },
  dusk: {
    sky: ["#0F1530", "#33295A", "#8A4770", "#E59A5E"],
    sun: "#FFD7A1",
    glow: "#F2A65A",
    snow: ["#F3E1E4", "#A596C4"],
    ridges: ["#574C82", "#3A3464", "#242646", "#12172B"],
    ground: "#0C1120",
    stars: 0.9,
  },
  night: {
    sky: ["#070B1C", "#111A3A", "#27305F", "#5A4C7E"],
    sun: "#FFF6DC",
    glow: "#C9B6E8",
    snow: ["#D9DDF2", "#7F86B8"],
    ridges: ["#353C6E", "#252B55", "#171C3C", "#0C1026"],
    ground: "#070A18",
    stars: 1,
  },
  day: {
    sky: ["#1F3765", "#4F7CB4", "#A3C4E0", "#EAF0F2"],
    sun: "#FFFFFF",
    glow: "#FFFFFF",
    snow: ["#FFFFFF", "#B4C9E2"],
    ridges: ["#6C8DA8", "#486A84", "#2C4A61", "#1A3043"],
    ground: "#132536",
    stars: 0,
  },
};

type PeakSet = { outline: string; shade: string[]; light: string[]; rock?: string[] };

const peakSets: Record<"range" | "fishtail" | "everest", PeakSet> = {
  range: {
    outline:
      "M0 590 L120 520 L210 548 L330 408 L420 476 L520 336 L600 424 L700 252 L760 334 L820 296 L900 384 L1010 304 L1090 394 L1200 344 L1300 452 L1400 414 L1500 502 L1600 474 L1600 1000 L0 1000 Z",
    shade: [
      "M700 252 L760 334 L742 430 L690 540 L676 392 Z",
      "M520 336 L600 424 L584 530 L514 476 Z",
      "M330 408 L420 476 L402 570 L334 512 Z",
      "M1010 304 L1090 394 L1076 490 L1004 438 Z",
      "M1200 344 L1300 452 L1272 530 L1194 448 Z",
      "M820 296 L900 384 L884 470 L816 404 Z",
    ],
    light: ["M700 252 L676 392 L640 356 Z", "M520 336 L514 476 L470 410 Z", "M1010 304 L1004 438 L960 350 Z"],
  },
  fishtail: {
    outline:
      "M0 640 L130 586 L250 606 L370 520 L460 552 L560 470 L640 492 L712 330 L752 214 L784 262 L812 196 L862 336 L940 430 L1024 392 L1120 478 L1220 444 L1330 528 L1450 494 L1600 566 L1600 1000 L0 1000 Z",
    shade: [
      "M812 196 L862 336 L940 430 L904 566 L806 486 L790 300 Z",
      "M560 470 L640 492 L628 590 L556 560 Z",
      "M1024 392 L1120 478 L1100 566 L1018 506 Z",
      "M370 520 L460 552 L448 622 L374 596 Z",
      "M1220 444 L1330 528 L1308 596 L1216 534 Z",
    ],
    light: ["M752 214 L784 262 L772 430 L700 372 L712 330 Z", "M1024 392 L1018 506 L968 440 Z", "M560 470 L556 560 L510 520 Z"],
  },
  everest: {
    outline:
      "M0 650 L110 606 L220 624 L330 544 L430 572 L520 486 L600 504 L680 446 L760 424 L820 304 L880 216 L930 284 L985 332 L1040 292 L1100 382 L1160 474 L1230 522 L1290 432 L1335 330 L1380 422 L1412 440 L1470 542 L1540 582 L1600 562 L1600 1000 L0 1000 Z",
    shade: [
      "M880 216 L930 284 L985 332 L962 446 L892 404 L872 300 Z",
      "M1040 292 L1100 382 L1160 474 L1122 544 L1040 446 Z",
      "M1335 330 L1380 422 L1412 440 L1400 544 L1330 504 Z",
      "M520 486 L600 504 L590 584 L516 562 Z",
      "M330 544 L430 572 L420 634 L334 612 Z",
    ],
    light: ["M1335 330 L1330 504 L1272 474 L1290 432 Z", "M1040 292 L1040 446 L992 404 L985 332 Z", "M680 446 L760 424 L750 524 L690 540 Z"],
    rock: ["M820 304 L880 216 L872 300 L852 424 L790 404 Z", "M760 424 L820 304 L790 404 L770 470 Z"],
  },
};

type Setup = { tone: SceneTone; peaks: keyof typeof peakSets; scale: number; y: number; sunX: number; sunY: number };

const sceneSetup: Record<SceneKind, Setup> = {
  panorama: { tone: "dawn", peaks: "range", scale: 1.12, y: -70, sunX: 1120, sunY: 540 },
  basecamp: { tone: "dawn", peaks: "range", scale: 1.5, y: -230, sunX: 1180, sunY: 560 },
  village: { tone: "gold", peaks: "fishtail", scale: 1.08, y: -40, sunX: 420, sunY: 560 },
  stupa: { tone: "night", peaks: "range", scale: 0.62, y: 250, sunX: 1400, sunY: 190 },
  courtyard: { tone: "gold", peaks: "range", scale: 0.6, y: 270, sunX: 800, sunY: 600 },
  valley: { tone: "dusk", peaks: "fishtail", scale: 0.92, y: 40, sunX: 1180, sunY: 600 },
  ridge: { tone: "day", peaks: "everest", scale: 1.22, y: -120, sunX: 1320, sunY: 420 },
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

// A fixed scatter, so the server and the browser draw the same sky.
function stars(strength: number) {
  const items = [];
  let s = 7;
  for (let i = 0; i < 110; i++) {
    s = (s * 16807) % 2147483647;
    const x = s % 1600;
    s = (s * 16807) % 2147483647;
    const y = s % 460;
    s = (s * 16807) % 2147483647;
    const r = 0.6 + (s % 14) / 10;
    const o = strength * (1 - y / 520) * (0.35 + (s % 7) / 10);
    items.push(<circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={Number(o.toFixed(2))} />);
  }
  return <g>{items}</g>;
}

const flagColours = ["#3D6CB3", "#F4F1EA", "#C23B4E", "#3E8B6A", "#E0A21B"];

function flags(x1: number, y1: number, x2: number, y2: number, sag: number, count: number, key: string, size = 1) {
  const items = [];
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + sag * 4 * t * (1 - t);
    items.push(
      <path
        key={`${key}-${i}`}
        d={`M${x - 7 * size} ${y} h${14 * size} v${15 * size} l${-7 * size} ${4 * size} l${-7 * size} ${-4 * size} Z`}
        fill={flagColours[i % 5]}
        opacity={0.94}
      />,
    );
  }
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag * 2;
  return (
    <g key={key}>
      <path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} stroke="#F4F1EA" strokeOpacity={0.5} strokeWidth={1.4} fill="none" />
      {items}
    </g>
  );
}

function house(x: number, y: number, w: number, h: number, wall: string, roof: string, lit: string, key: string) {
  return (
    <g key={key}>
      <rect x={x} y={y - h} width={w} height={h} fill={wall} />
      <path d={`M${x - 9} ${y - h + 2} L${x + w / 2} ${y - h - w * 0.36} L${x + w + 9} ${y - h + 2} Z`} fill={roof} />
      <rect x={x + w * 0.18} y={y - h * 0.64} width={w * 0.15} height={h * 0.28} fill={lit} />
      <rect x={x + w * 0.44} y={y - h * 0.64} width={w * 0.15} height={h * 0.28} fill={lit} opacity={0.55} />
      <rect x={x + w * 0.7} y={y - h * 0.64} width={w * 0.15} height={h * 0.28} fill={lit} opacity={0.8} />
    </g>
  );
}

function pagoda(cx: number, baseY: number, width: number, tiers: number, fill: string, lit: string, key: string) {
  const parts = [];
  let y = baseY;
  parts.push(<rect key="plinth2" x={cx - width * 0.78} y={y - 14} width={width * 1.56} height={14} fill={fill} />);
  parts.push(<rect key="plinth" x={cx - width * 0.62} y={y - 34} width={width * 1.24} height={20} fill={fill} />);
  y -= 34;
  for (let i = 0; i < tiers; i++) {
    const k = 1 - 0.24 * i;
    const bw = width * 0.5 * k;
    const bh = 62 * (1 - 0.1 * i);
    parts.push(<rect key={`b${i}`} x={cx - bw / 2} y={y - bh} width={bw} height={bh} fill={fill} />);
    if (i === 0) {
      parts.push(<rect key="door" x={cx - bw * 0.12} y={y - bh * 0.7} width={bw * 0.24} height={bh * 0.7} fill={lit} opacity={0.85} />);
    } else {
      parts.push(<rect key={`w${i}`} x={cx - bw * 0.3} y={y - bh * 0.62} width={bw * 0.6} height={bh * 0.3} fill={lit} opacity={0.5} />);
    }
    y -= bh;
    const rw = width * k;
    const rh = 32;
    parts.push(
      <path
        key={`r${i}`}
        d={`M${cx - rw / 2 - 22} ${y + 10} Q${cx - rw / 2 + 2} ${y - 2} ${cx - rw / 2 + 24} ${y - rh} L${cx + rw / 2 - 24} ${y - rh} Q${cx + rw / 2 - 2} ${y - 2} ${cx + rw / 2 + 22} ${y + 10} Z`}
        fill={fill}
      />,
    );
    y -= rh;
  }
  parts.push(<path key="tip" d={`M${cx - 8} ${y} L${cx} ${y - 54} L${cx + 8} ${y} Z`} fill={fill} />);
  return <g key={key}>{parts}</g>;
}

function stupa(cx: number, baseY: number, s: number, fill: string, accent: string, gold: string, key: string) {
  return (
    <g key={key}>
      <rect x={cx - 250 * s} y={baseY - 22 * s} width={500 * s} height={22 * s} fill={fill} />
      <rect x={cx - 210 * s} y={baseY - 46 * s} width={420 * s} height={24 * s} fill={fill} />
      <rect x={cx - 170 * s} y={baseY - 70 * s} width={340 * s} height={24 * s} fill={fill} />
      <path d={`M${cx - 150 * s} ${baseY - 70 * s} A${150 * s} ${132 * s} 0 0 1 ${cx + 150 * s} ${baseY - 70 * s} Z`} fill={accent} />
      <rect x={cx - 36 * s} y={baseY - 248 * s} width={72 * s} height={50 * s} fill={fill} />
      <path d={`M${cx - 30 * s} ${baseY - 248 * s} L${cx} ${baseY - 372 * s} L${cx + 30 * s} ${baseY - 248 * s} Z`} fill={gold} />
      <ellipse cx={cx} cy={baseY - 374 * s} rx={20 * s} ry={6 * s} fill={gold} />
      <path d={`M${cx - 3 * s} ${baseY - 374 * s} L${cx} ${baseY - 410 * s} L${cx + 3 * s} ${baseY - 374 * s} Z`} fill={gold} />
    </g>
  );
}

function couple(x: number, y: number, s: number, fill: string) {
  return (
    <g fill={fill}>
      <circle cx={x} cy={y - 37 * s} r={4.6 * s} />
      <path d={`M${x - 6 * s} ${y} L${x - 4.5 * s} ${y - 31 * s} L${x + 4.5 * s} ${y - 31 * s} L${x + 6 * s} ${y} Z`} />
      <circle cx={x + 15 * s} cy={y - 34 * s} r={4.4 * s} />
      <path d={`M${x + 5 * s} ${y} L${x + 12 * s} ${y - 29 * s} L${x + 18 * s} ${y - 29 * s} L${x + 27 * s} ${y} Z`} />
    </g>
  );
}

export function Scene({
  kind,
  label,
  tone,
  flip = false,
  crop,
}: {
  kind: SceneKind;
  label: string;
  tone?: SceneTone;
  flip?: boolean;
  crop?: [number, number];
}) {
  const id = useId().replace(/:/g, "");
  const setup = sceneSetup[kind];
  const p = palettes[tone ?? setup.tone];
  const peaks = peakSets[setup.peaks];
  const isNight = (tone ?? setup.tone) === "night";

  return (
    <svg viewBox={crop ? `${crop[0]} 0 ${crop[1]} 1000` : "0 0 1600 1000"} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="scene">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="0.36" stopColor={p.sky[1]} />
          <stop offset="0.58" stopColor={p.sky[2]} />
          <stop offset="0.76" stopColor={p.sky[3]} />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={p.sun} stopOpacity="0.95" />
          <stop offset="0.22" stopColor={p.glow} stopOpacity="0.5" />
          <stop offset="1" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-snow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.snow[0]} />
          <stop offset="0.5" stopColor={p.snow[1]} />
          <stop offset="1" stopColor={p.ridges[0]} />
        </linearGradient>
        <linearGradient id={`${id}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.glow} stopOpacity="0" />
          <stop offset="1" stopColor={p.glow} stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id={`${id}-fall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.ground} stopOpacity="0" />
          <stop offset="1" stopColor={p.ground} stopOpacity="0.85" />
        </linearGradient>
        <filter id={`${id}-mist`} x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>

      <g transform={flip ? "translate(1600 0) scale(-1 1)" : undefined}>
        <rect width="1600" height="1000" fill={`url(#${id}-sky)`} />
        {p.stars > 0 ? stars(p.stars) : null}
        <circle cx={setup.sunX} cy={setup.sunY} r={isNight ? 300 : 540} fill={`url(#${id}-sun)`} />
        {isNight ? <circle cx={setup.sunX} cy={setup.sunY} r="30" fill={p.sun} /> : null}

        <g transform={`translate(${800 - 800 * setup.scale} ${setup.y}) scale(${setup.scale})`}>
          <path d={peaks.outline} fill={`url(#${id}-snow)`} />
          {peaks.rock ? (
            <g fill={p.ridges[3]} opacity="0.5">
              {peaks.rock.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          ) : null}
          <g fill={p.sky[0]} opacity="0.22">
            {peaks.shade.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g fill="#FFFFFF" opacity="0.55">
            {peaks.light.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>

        <g filter={`url(#${id}-mist)`} fill="#FFFFFF">
          <ellipse cx="420" cy="640" rx="520" ry="34" opacity="0.3" />
          <ellipse cx="1240" cy="610" rx="460" ry="28" opacity="0.26" />
        </g>
        <path d={ridgePath(1.3, 650, 70, 26)} fill={p.ridges[0]} />
        <rect x="0" y="530" width="1600" height="200" fill={`url(#${id}-haze)`} />
        <path d={ridgePath(2.9, 730, 64, 20)} fill={p.ridges[1]} />
        <g filter={`url(#${id}-mist)`} fill="#FFFFFF">
          <ellipse cx="900" cy="770" rx="620" ry="26" opacity="0.22" />
        </g>
        <rect x="0" y="630" width="1600" height="170" fill={`url(#${id}-haze)`} opacity="0.7" />
        <path d={ridgePath(4.4, 806, 58, 14)} fill={p.ridges[2]} />

        <rect x="0" y="700" width="1600" height="300" fill={`url(#${id}-fall)`} opacity="0.5" />

        {kind === "panorama" && (
          <g>
            <path d="M0 1000 L0 850 Q260 800 540 856 T1060 880 Q1340 830 1600 790 L1600 1000 Z" fill={p.ridges[3]} />
            {[
              [1130, 868, 96, 58],
              [1250, 846, 112, 66],
              [1384, 826, 104, 62],
              [1500, 806, 120, 70],
              [1210, 930, 108, 60],
              [1350, 908, 120, 68],
              [1492, 890, 128, 72],
            ].map(([x, y, w, h], i) => house(x, y, w, h, p.ground, "#090D1A", p.glow, `h${i}`))}
            {flags(1070, 760, 1380, 700, 30, 16, "f1")}
            <rect x="1068" y="760" width="3" height="120" fill={p.ground} />
          </g>
        )}

        {kind === "village" && (
          <g>
            <path d="M0 1000 L0 800 Q220 752 480 800 T980 850 Q1300 810 1600 770 L1600 1000 Z" fill={p.ridges[3]} />
            <g stroke={p.ridges[1]} strokeWidth="2.5" fill="none" opacity="0.55">
              <path d="M620 850 Q900 836 1180 880 T1600 850" />
              <path d="M560 900 Q900 880 1220 926 T1600 900" />
              <path d="M520 950 Q900 930 1260 968 T1600 950" />
            </g>
            {[
              [70, 826, 112, 66],
              [204, 806, 128, 76],
              [356, 818, 104, 64],
              [484, 842, 116, 68],
              [120, 912, 128, 72],
              [280, 904, 140, 80],
              [452, 928, 124, 70],
            ].map(([x, y, w, h], i) => house(x, y, w, h, p.ground, "#120D18", p.sun, `h${i}`))}
            {flags(620, 760, 300, 690, 26, 16, "f1")}
            <rect x="619" y="760" width="3" height="100" fill={p.ground} />
          </g>
        )}

        {kind === "basecamp" && (
          <g>
            <path d="M0 1000 L0 850 Q300 792 620 842 T1200 872 Q1420 842 1600 812 L1600 1000 Z" fill={p.snow[1]} opacity="0.94" />
            <path d="M0 1000 L0 916 Q380 866 760 916 T1600 896 L1600 1000 Z" fill={p.snow[0]} opacity="0.9" />
            <g fill={p.ridges[3]}>
              <rect x="282" y="800" width="60" height="14" />
              <rect x="292" y="778" width="40" height="22" />
              <path d="M298 778 L312 736 L326 778 Z" />
              <rect x="310.5" y="684" width="3" height="54" />
            </g>
            {flags(312, 686, 640, 856, 34, 18, "f1")}
            {flags(312, 686, 60, 842, 30, 13, "f2")}
            {couple(590, 880, 1.5, p.ridges[3])}
          </g>
        )}

        {kind === "ridge" && (
          <g>
            <path d="M0 1000 L0 846 L180 806 L360 836 L560 776 L780 826 L980 786 L1200 846 L1400 806 L1600 856 L1600 1000 Z" fill={p.ridges[3]} />
            <g fill={p.ground}>
              <rect x="516" y="760" width="78" height="18" />
              <rect x="530" y="730" width="50" height="30" />
              <path d="M538 730 L555 678 L572 730 Z" />
              <rect x="553.5" y="620" width="3" height="60" />
            </g>
            {flags(555, 622, 920, 798, 36, 20, "f1")}
            {flags(555, 622, 230, 818, 30, 15, "f2")}
          </g>
        )}

        {kind === "stupa" && (
          <g>
            <rect x="0" y="872" width="1600" height="128" fill={p.ground} />
            {stupa(1080, 876, 1.22, "#0B0F22", "#C9CDE4", "#E0A21B", "s")}
            {flags(1080, 384, 470, 852, 40, 24, "f1", 1.1)}
            {flags(1080, 384, 1590, 820, 40, 22, "f2", 1.1)}
            {flags(1080, 384, 760, 872, 18, 15, "f3", 1.1)}
            {flags(1080, 384, 1380, 872, 18, 15, "f4", 1.1)}
            {Array.from({ length: 30 }, (_, i) => (
              <g key={`lamp${i}`}>
                <circle cx={60 + i * 52} cy={932 + (i % 2) * 20} r="22" fill="#F2A65A" opacity="0.28" />
                <circle cx={60 + i * 52} cy={932 + (i % 2) * 20} r="5.2" fill="#FFE9BF" />
              </g>
            ))}
          </g>
        )}

        {kind === "courtyard" && (
          <g>
            <rect x="0" y="872" width="1600" height="128" fill={p.ground} />
            {pagoda(1150, 874, 470, 3, p.ground, p.glow, "p1")}
            {pagoda(420, 874, 330, 2, p.ground, p.glow, "p2")}
            {pagoda(760, 874, 200, 2, p.ridges[3], p.glow, "p3")}
            <g fill={p.ground}>
              <rect x="604" y="790" width="14" height="84" />
              <rect x="590" y="774" width="42" height="18" />
              <rect x="150" y="806" width="12" height="68" />
              <rect x="138" y="792" width="36" height="16" />
            </g>
            <g stroke="#3A2A3D" strokeWidth="2" opacity="0.6">
              <path d="M0 912 H1600 M0 954 H1600" />
            </g>
          </g>
        )}

        {kind === "valley" && (
          <g>
            <path d="M0 1000 L0 836 Q240 776 520 826 T1040 806 Q1340 766 1600 826 L1600 1000 Z" fill={p.ridges[3]} />
            <path d="M0 1000 L0 930 Q420 880 800 940 T1600 910 L1600 1000 Z" fill={p.ground} />
            <g fill={p.ground}>
              {[150, 196, 262, 318, 1196, 1250, 1318, 1380, 1440].map((x, i) => (
                <path key={`t${i}`} d={`M${x} 880 L${x + 15} ${806 - (i % 3) * 14} L${x + 30} 880 Z`} />
              ))}
            </g>
            {couple(770, 846, 1.3, p.ground)}
          </g>
        )}

      </g>
    </svg>
  );
}

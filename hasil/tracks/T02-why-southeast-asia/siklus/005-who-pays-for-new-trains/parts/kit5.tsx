// Pustaka bersama adegan 005 (s02-s09, s14-s38): latar bersuasana, kereta tampak samping, dan benda berulang.
// Bentuk kereta bergaya CLI-225 (perak, oranye-merah; C45, C46); tempat dan susunan adalah perumpamaan.
import React from "react";
import { Easing } from "remotion";
import { Frame, Glow, Layer, SANS, mix, seg, useShot, type Cam } from "@r3";
import { Cloud, FarCity, Shade, Tree, rr, type Tones } from "@r3/art";
import { R } from "@r3/kit";
import { BRICK, CREAM, GOLD, L, RED, SLATE, STEEL, TEAL, WOOD, Coin } from "./money";

export const io = Easing.inOut(Easing.cubic);
export const back = Easing.out(Easing.back(1.6));
export const tw = (x: number, fb: number) => (Number.isFinite(x) ? x : fb);
/** Detik kata (dengan cadangan) dan kemajuan 0..1 mulai dari kata itu. */
export const useBeat = () => {
  const s = useShot();
  const at = (w: string, fb: number) => tw(s.word(w), fb);
  const on = (w: string, fb: number, d = 0.55, e = io, pre = 0.1) => seg(s.t, at(w, fb) - pre, at(w, fb) - pre + d, e);
  return { ...s, at, on };
};
export const PAPER: Tones = ["#b8a8c0", "#dccfd8", "#fff4e6", "#ffffff"];
export const ORANGE: Tones = ["#8a3010", "#b8481a", "#f2762f", "#ffbe80"];
export const DARK: Tones = ["#0c0a1c", "#17132e", "#262248", "#6a5a8a"];
export const GREEN: Tones = ["#14402c", "#1f6a44", "#35995f", "#a9e6bb"];

export type Mood = "day" | "warm" | "faded" | "dusk" | "night" | "cool";
const MOOD: Record<Mood, { sky: string[]; city: string; ground: string[]; sun: string; cloud: [string, string, string] }> = {
  day: { sky: ["#bfe3df", "#d8ece0", "#f4eed2", "#fff6dc"], city: "#b9c9c4", ground: ["#e9c59c", "#dfb391", "#c9968a"], sun: "#fff8d8", cloud: ["#fff6e8", "#ffffff", "#cfdcdc"] },
  warm: { sky: ["#f6b98a", "#f9cf9c", "#fbe0b0", "#ffeec8"], city: "#e0a48f", ground: ["#e6bd94", "#d9a887", "#bd8780"], sun: "#fff3c4", cloud: ["#ffe6cc", "#fff8e8", "#e0a8a0"] },
  faded: { sky: ["#b9a9bc", "#cbbbc4", "#dccdc8", "#e9dccd"], city: "#ac99ad", ground: ["#cbb0a4", "#bb9f99", "#9f858c"], sun: "#f3e8d8", cloud: ["#ded0d0", "#f2e8e2", "#b5a3b0"] },
  dusk: { sky: ["#4a2768", "#8a4a7c", "#d06c72", "#f3a15f"], city: "#9a5a86", ground: ["#b97e84", "#a66d80", "#8e5c76"], sun: "#ffe3a8", cloud: ["#8a4a84", "#ffbe8a", "#5e3576"] },
  night: { sky: ["#12143a", "#1c1f4a", "#2c2a60", "#4a3a72"], city: "#34306a", ground: ["#4a3c6a", "#40335f", "#33284f"], sun: "#e8ecff", cloud: ["#3a3670", "#6a62a0", "#26224e"] },
  cool: { sky: ["#3f5f8a", "#5f86a8", "#8fb4c0", "#c4dcd4"], city: "#6f8ea8", ground: ["#a8a4b0", "#9290a2", "#767590"], sun: "#eef8f4", cloud: ["#c8dce0", "#eef8f6", "#8aa8b8"] },
};

/** Latar bersuasana: pita langit, matahari atau bulan, kota jauh, awan, dan tanah berlapis dengan kerikil. */
export const Back: React.FC<{ mood: Mood; t: number; horizon?: number; city?: boolean; sunX?: number }> = ({ mood, t, horizon = 520, city = true, sunX = 1630 }) => {
  const m = MOOD[mood];
  return (
    <g>
      <rect x={-500} y={-400} width={2920} height={1900} fill={m.sky[0]} />
      {m.sky.slice(1).map((c, i) => { const y = horizon - 380 + i * 120; return <path key={i} d={`M-500 ${y}C300 ${y - 34} 900 ${y + 30} 1500 ${y - 18}S2300 ${y} 2420 ${y}V1500H-500Z`} fill={c} />; })}
      <circle cx={sunX} cy={170} r={150} fill={m.sun} opacity={0.25} /><circle cx={sunX} cy={170} r={mood === "night" ? 54 : 78} fill={m.sun} />
      {mood === "night" && Array.from({ length: 50 }, (_, i) => <circle key={i} cx={R(i, 2) * 1920} cy={R(i, 3) * 330} r={1.5 + R(i, 4) * 2} fill="#fff6dc" opacity={0.4 + 0.5 * Math.sin(t * 2 + i)} />)}
      <g transform={`translate(${Math.sin(t * 0.12) * 40} 0)`}><Cloud x={330} y={180} s={84} seed={5} base={m.cloud[0]} lit={m.cloud[1]} shadow={m.cloud[2]} /><Cloud x={1120} y={110} s={56} seed={11} base={m.cloud[0]} lit={m.cloud[1]} shadow={m.cloud[2]} /><Cloud x={1800} y={330} s={70} seed={8} base={m.cloud[0]} lit={m.cloud[1]} shadow={m.cloud[2]} /></g>
      {city && <FarCity x0={-300} x1={2220} base={horizon + 8} seed={41} fill={m.city} hi="#ffe0b8" t={t} lights={mood === "night" || mood === "dusk" ? 0.08 : 0.01} />}
      <path d={`M-500 ${horizon}Q400 ${horizon - 26} 1100 ${horizon}T2420 ${horizon - 4}V1500H-500Z`} fill={m.ground[0]} />
      <path d={`M-500 ${horizon + 120}Q300 ${horizon + 92} 1000 ${horizon + 126}T2420 ${horizon + 110}V1500H-500Z`} fill={m.ground[1]} />
      <path d={`M-500 950Q300 905 1000 958T2420 935V1500H-500Z`} fill={m.ground[2]} />
      {Array.from({ length: 80 }, (_, i) => { const x = R(i, 21) * 1900, y = horizon + 40 + R(i, 22) * (1040 - horizon); return i % 5 === 0 ? <path key={i} d={`M${x - 11} ${y}q4 -16 8 -2q3 -20 8 0q5 -12 8 2Z`} fill="#5f8a6a" opacity={0.7} /> : <ellipse key={i} cx={x} cy={y} rx={3 + R(i, 23) * 5} ry={2 + R(i, 24) * 2} fill={i % 2 ? "#5a3c68" : "#fff0d4"} opacity={0.3} />; })}
    </g>
  );
};

/** Bingkai adegan: latar, kamera dolly pelan, latar depan opsional. */
export const Scene: React.FC<{ mood: Mood; z?: [number, number]; at?: [number, number]; horizon?: number; city?: boolean; sunX?: number; fg?: "leaves" | "fence" | "rail" | "none"; children: React.ReactNode }> = ({ mood, z = [1, 1.05], at = [960, 540], horizon, city, sunX, fg = "none", children }) => {
  const { t, dur } = useShot();
  const cam: Cam = { x: at[0] + Math.sin(t * 0.33) * 6, y: at[1] + Math.cos(t * 0.27) * 3, z: mix(z[0], z[1], seg(t, 0, Math.max(4, dur), Easing.inOut(Easing.sin))) };
  return (
    <Frame vignette={0.36}>
      <Layer cam={cam} d={0.25}><Back mood={mood} t={t} horizon={horizon} city={city} sunX={sunX} /></Layer>
      <Layer cam={cam} d={1}>{children}</Layer>
      {fg !== "none" && <Layer cam={cam} d={1.3}><g filter="url(#r3b3)">
        {fg === "leaves" && <><Tree x={-30} base={1200} s={2.1} seed={201} t={t} /><Tree x={1990} base={1230} s={1.8} seed={207} t={t} /></>}
        {fg === "fence" && <>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-70 + i * 66} 1130V${950 + (i % 2) * 16}`} stroke="#3b2258" strokeWidth={19} strokeLinecap="round" />)}<path d="M-100 1000H240" stroke="#3b2258" strokeWidth={16} /><path d={rr(1760, 950, 230, 180, 30)} fill="#5a3424" /><path d="M1780 990h180" stroke="#f0c284" strokeWidth={12} /></>}
        {fg === "rail" && <><path d="M-200 1060H2100" stroke="#3a2250" strokeWidth={56} /><path d="M-200 1036H2100" stroke="#d6dee3" strokeWidth={12} /></>}
      </g></Layer>}
      <Layer cam={cam} d={1.15}>{Array.from({ length: 36 }, (_, i) => <circle key={i} cx={((R(i, 41) * 2000 - t * (6 + R(i, 42) * 16)) % 2000 + 2000) % 2000 - 40} cy={90 + R(i, 43) * 760 + Math.sin(t + i) * 8} r={1.5 + R(i, 44) * 3} fill="#fff4d6" opacity={0.4} />)}</Layer>
    </Frame>
  );
};

/** Jalur rel mendatar bertebal. */
export const Rail: React.FC<{ y: number; x0?: number; x1?: number; dashed?: boolean; glow?: boolean }> = ({ y, x0 = -300, x1 = 2220, dashed, glow }) => dashed ? (
  <g fill="none" stroke="#fff6dc" strokeWidth={7} strokeDasharray="22 18" strokeLinecap="round"><path d={`M${x0} ${y - 11}H${x1}M${x0} ${y + 11}H${x1}`} /></g>
) : (
  <g fill="none">
    <path d={`M${x0} ${y + 12}H${x1}`} stroke="#6d3f6a" strokeWidth={54} /><path d={`M${x0} ${y}H${x1}`} stroke="#d8b496" strokeWidth={54} />
    <path d={`M${x0} ${y}H${x1}`} stroke="#7a4c4c" strokeWidth={34} strokeDasharray="9 17" />
    {[-11, 11].map((o) => <g key={o}><path d={`M${x0} ${y + o}H${x1}`} stroke="#4a3458" strokeWidth={8} /><path d={`M${x0} ${y + o - 2}H${x1}`} stroke={glow ? "#fff2a8" : "#fff2d8"} strokeWidth={3} /></g>)}
  </g>
);

/** Rangkaian tampak samping: n kereta, kabin di ujung kanan. y = tinggi rel. off 0..1 = hantu (belum ada). */
export const SideTrain: React.FC<{ x: number; y: number; s?: number; n?: number; t: number; ghost?: boolean; old?: boolean; moving?: boolean; open?: boolean; num?: string }> = ({ x, y, s = 1, n = 3, t, ghost, old, moving, open, num }) => {
  const W = 212, total = n * W;
  const body: Tones = old ? ["#8a6a30", "#c0962e", "#f2c63e", "#fff0a0"] : STEEL;
  const stripe = old ? "#c8322a" : "#dc4430";
  return (
    <g transform={`translate(${x} ${y + (moving ? Math.sin(t * 15 + x * 0.02) * 1.2 : 0)}) scale(${s})`}>
      <ellipse cx={14} cy={6} rx={total / 2 + 30} ry={15} fill="#2c1a4a" opacity={ghost ? 0.15 : 0.42} />
      {Array.from({ length: n }, (_, i) => {
        const a = -total / 2 + i * W, head = i === n - 1;
        const d = head ? `M${a + 6} -126Q${a + 6} -142 ${a + 24} -142H${a + 158}Q${a + 200} -138 ${a + 214} -70L${a + 218} -34Q${a + 218} -22 ${a + 204} -22H${a + 18}Q${a + 6} -22 ${a + 6} -34Z` : rr(a + 6, -142, W - 12, 120, 20, 10);
        if (ghost) return <g key={i}><path d={d} fill="#c8fbf2" fillOpacity={0.42} stroke="#0f4a46" strokeWidth={13} strokeDasharray="19 12" strokeLinecap="round" /><path d={d} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="19 12" strokeLinecap="round" />{[40, 150].map((w) => <g key={w} fill="none" strokeDasharray="7 7"><circle cx={a + w} cy={-12} r={12} stroke="#14524f" strokeWidth={9} /><circle cx={a + w} cy={-12} r={12} stroke="#e4fffb" strokeWidth={4} /></g>)}</g>;
        return (
          <g key={i}>
            <Shade d={d} tones={body} L={L} s={[4, 14, 8]}>
              <path d={`M${a} -64H${a + 230}v15H${a}Z`} fill={stripe} /><path d={`M${a} -44H${a + 230}v7H${a}Z`} fill={old ? "#2f7a62" : "#f0602c"} />
              {head && <path d={`M${a + 168} -142H${a + 230}V-20H${a + 196}Z`} fill={stripe} />}
            </Shade>
            {[20, 62, 130].map((w, k) => <g key={w}><path d={rr(a + w, -122, 34, 46, 9)} fill="#2a3566" /><path d={`M${a + w + 6} -84l16 -30`} stroke="#9aa6dc" strokeWidth={6} strokeLinecap="round" opacity={0.6} />{k === 1 && <path d={rr(a + 102, -118, 22, 94, 6, 2)} fill={open ? "#ffd98f" : "#8d96ac"} stroke="#58607c" strokeWidth={3} />}</g>)}
            {head && <><path d={`M${a + 172} -122Q${a + 194} -116 ${a + 203} -76H${a + 172}Z`} fill="#17132e" /><circle cx={a + 205} cy={-38} r={7} fill="#fff4d2" /></>}
            <path d={`M${a + 50} -148h96`} stroke="#58607c" strokeWidth={10} strokeLinecap="round" />
            <path d={rr(a + 18, -24, W - 36, 14, 4)} fill="#463b72" />
            {[34, 62, 148, 176].map((w) => <g key={w}><circle cx={a + w} cy={-8} r={12} fill="#2c2456" /><circle cx={a + w} cy={-8} r={5} fill="#b7a8d8" /></g>)}
          </g>
        );
      })}
      {num && <g><circle cx={-total / 2 + 80} cy={-176} r={27} fill="#fff6dc" stroke="#4a3458" strokeWidth={5} /><text x={-total / 2 + 80} y={-165} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={32} fill="#2c2456">{num}</text></g>}
    </g>
  );
};

/** Palang batas harga (teal): perkiraan pembeli. y = alas, h = tinggi batas. */
export const PriceLine: React.FC<{ x0: number; x1: number; y: number; h: number; p?: number }> = ({ x0, x1, y, h, p = 1 }) => p <= 0 ? null : (
  <g transform={`translate(0 ${(1 - p) * 60})`} opacity={Math.min(1, p)}>
    {[x0, x1].map((x) => <g key={x}><ellipse cx={x + 10} cy={y + 4} rx={30} ry={8} fill="#2c1a4a" opacity={0.35} /><Shade d={rr(x - 12, y - h, 24, h + 4, 8, 3)} tones={TEAL} L={L} s={[2, 7, 4]} /></g>)}
    <Shade d={rr(x0 - 28, y - h - 14, x1 - x0 + 56, 28, 14)} tones={TEAL} L={L} s={[3, 9, 6]} />
    <path d={`M${x0} ${y - h - 5}H${x1}`} stroke="#dffff8" strokeWidth={4} strokeDasharray="28 18" strokeLinecap="round" />
  </g>
);

/** Balok nilai tiga muka, tumbuh dari alas. */
export const Bar: React.FC<{ x: number; y: number; w?: number; h: number; tones: Tones; dashed?: boolean }> = ({ x, y, w = 150, h, tones, dashed }) => h <= 1 ? null : dashed ? (
  <path d={`M${x - w / 2} ${y - h}l30 -24h${w}v${h}l-30 24h${-w}ZM${x - w / 2} ${y - h}h${w}v${h}M${x + w / 2} ${y - h}l30 -24`} fill={tones[2]} fillOpacity={0.32} stroke={tones[3]} strokeWidth={6} strokeDasharray="18 13" strokeLinejoin="round" />
) : (
  <g>
    <ellipse cx={x + 30} cy={y + 6} rx={w * 0.75} ry={14} fill="#2c1a4a" opacity={0.35} />
    <path d={`M${x - w / 2} ${y - h}l30 -24h${w}l-30 24Z`} fill={tones[3]} /><path d={`M${x + w / 2} ${y - h}l30 -24v${h}l-30 24Z`} fill={tones[0]} />
    <Shade d={rr(x - w / 2, y - h, w, h, 5, 3)} tones={tones} L={L} s={[4, 12, 8]}>{Array.from({ length: Math.floor(h / 46) }, (_, i) => <path key={i} d={`M${x - w / 2 + 14} ${y - 36 - i * 46}h${w - 40 - R(i, 5) * 30}`} stroke={tones[1]} strokeWidth={4} strokeLinecap="round" />)}</Shade>
  </g>
);

/** Map dokumen tertutup atau terbuka. color: audit (karton jingga) atau jawaban (teal). */
export const Folder: React.FC<{ x: number; y: number; s?: number; kind?: "audit" | "reply" | "contract" | "bid"; open?: number; stamp?: boolean; rot?: number }> = ({ x, y, s = 1, kind = "audit", open = 1, stamp, rot = 0 }) => {
  const T: Tones = kind === "reply" ? TEAL : kind === "contract" ? SLATE : kind === "bid" ? BRICK : WOOD;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={14} cy={6} rx={150} ry={17} fill="#2c1a4a" opacity={0.35} />
      <Shade d="M-120 -290Q-120 -312 -98 -312H-30L-6 -286H98Q120 -286 120 -264V-22Q120 0 98 0H-98Q-120 0 -120 -22Z" tones={T} L={L} s={[5, 15, 9]} />
      <g transform={`translate(0 ${-open * 28}) rotate(${open * 3})`}><Shade d={rr(-96, -268, 190, 240, 10)} tones={PAPER} L={L} s={[3, 9, 6]}>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-74 ${-232 + i * 27}h${70 + R(i, 7) * 80}`} stroke={i === 2 ? (kind === "audit" ? "#e2682f" : "#2c8c86") : "#a894b0"} strokeWidth={i === 2 ? 12 : 7} strokeLinecap="round" />)}</Shade></g>
      <path d={`M-120 ${-150 + open * 40}Q0 ${-178 + open * 40} 120 ${-150 + open * 40}V-22Q120 0 98 0H-98Q-120 0 -120 -22Z`} fill={T[2]} />
      <path d={`M-100 ${-132 + open * 40}Q0 ${-158 + open * 40} 100 ${-132 + open * 40}`} stroke={T[3]} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="110 22 60" />
      {stamp && <g transform="translate(46 -56) rotate(-10)"><circle r={36} fill="#9c2126" /><circle r={23} fill="#dc4430" /><path d="M-12 1l9 10l17 -21" stroke="#fff6dc" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};

/** Bendera penanda temuan. */
export const Flag: React.FC<{ x: number; y: number; p: number; t: number; s?: number }> = ({ x, y, p, t, s = 1 }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={8} cy={4} rx={32} ry={8} fill="#2c1a4a" opacity={0.4} />
    <path d={`M0 0V${-210 * p}`} stroke="#4a3458" strokeWidth={13} strokeLinecap="round" />
    <g transform={`translate(6 ${-206 * p}) scale(${p})`}><Shade d={`M0 0Q50 ${-18 + Math.sin(t * 5) * 9} 104 4Q130 14 150 ${6 + Math.sin(t * 5 + 1) * 8}L142 82Q100 ${100 + Math.sin(t * 5) * 8} 60 80Q30 68 0 84Z`} tones={ORANGE} L={L} s={[4, 12, 8]} /></g>
    <circle cy={-210 * p} r={11} fill="#ffc233" />
  </g>
);

/** Kaca pembesar. */
export const Glass: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M52 52L132 132" stroke="#5a3424" strokeWidth={34} strokeLinecap="round" /><path d="M56 50L128 122" stroke="#b97c46" strokeWidth={12} strokeLinecap="round" />
    <circle r={78} fill="#d8fbff" opacity={0.28} /><circle r={78} fill="none" stroke="#8a5410" strokeWidth={22} /><circle r={78} fill="none" stroke="#ffc233" strokeWidth={13} />
    <path d="M-52 -22Q-38 -52 -6 -56" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>
);

/** Timbangan dua piring; tilt -1..1. Kosong = tidak ada vonis. */
export const Balance: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={14} cy={6} rx={110} ry={14} fill="#2c1a4a" opacity={0.35} />
    <Shade d={rr(-80, -28, 160, 30, 12)} tones={SLATE} L={L} s={[3, 9, 5]} /><Shade d={rr(-13, -250, 26, 226, 10)} tones={SLATE} L={L} s={[2, 8, 5]} />
    <g transform={`translate(0 -246) rotate(${tilt * 8})`}><path d="M-150 0H150" stroke="#463b72" strokeWidth={17} strokeLinecap="round" /><path d="M-140 -4H140" stroke="#b7a8d8" strokeWidth={5} strokeLinecap="round" />
      {[-140, 140].map((a) => <g key={a} transform={`translate(${a} 0) rotate(${-tilt * 8})`}><path d="M0 0L-58 104M0 0L58 104" stroke="#8d96ac" strokeWidth={5} /><path d="M-72 104H72Q60 146 0 146Q-60 146 -72 104Z" fill="#ffc233" /><path d="M-72 104H72" stroke="#fff0b0" strokeWidth={8} strokeLinecap="round" /></g>)}
    </g>
    <circle cy={-246} r={17} fill="#ffc233" />
  </g>
);

/** Jam dinding besar. */
export const Clock5: React.FC<{ x: number; y: number; r?: number; t: number; speed?: number }> = ({ x, y, r = 90, t, speed = 40 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={10} cy={12} r={r} fill="#2c1a4a" opacity={0.3} /><circle r={r} fill="#2c8c86" /><circle r={r * 0.82} fill="#fff6dc" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${-r * 0.74}v${r * 0.1}`} stroke="#2c2456" strokeWidth={5} transform={`rotate(${i * 30})`} />)}
    <path d={`M0 0V${-r * 0.6}`} stroke="#e2682f" strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * speed})`} /><path d={`M0 0V${-r * 0.4}`} stroke="#2c2456" strokeWidth={12} strokeLinecap="round" transform={`rotate(${t * speed / 12 + 80})`} /><circle r={11} fill="#2c2456" />
  </g>
);

/** Gerbang pintu bengkel (shed) dengan lampu kerja. door 0 = terbuka, 1 = tertutup. */
export const Shed: React.FC<{ x: number; y: number; w?: number; door?: number; lamp?: number; t: number }> = ({ x, y, w = 600, door = 0, lamp = 1, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={40} cy={14} rx={w * 0.66} ry={26} fill="#2c1a4a" opacity={0.35} />
    <path d={`M${w / 2 + 30} -370l60 -30V-30l-60 30Z`} fill="#463b72" />
    <Shade d={rr(-w / 2 - 40, -370, w + 70, 372, 14, 3)} tones={SLATE} L={L} s={[6, 18, 10]}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-w / 2 - 20 + i * (w / 13)} -370V0`} stroke="#463b72" strokeWidth={4} />)}</Shade>
    <path d={rr(-w / 2 + 20, -250, w - 70, 252, 18, 2)} fill="#1a1438" />
    <Glow x={-10} y={-190} r={230} color="#ffd98f" p={0.8 * lamp} t={t} />
    {[-w / 4, w / 5].map((a, i) => <g key={a}><path d={`M${a} -250v40`} stroke="#8d96ac" strokeWidth={5} /><path d={`M${a - 26} -196Q${a} -228 ${a + 26} -196Z`} fill="#ffc233" /><circle cx={a} cy={-192} r={10} fill="#fff6c8" opacity={0.5 + 0.5 * lamp * Math.abs(Math.sin(t * 5 + i * 2))} /></g>)}
    {door > 0 && <g><Shade d={rr(-w / 2 + 20, -250, w - 70, 252 * door, 8, 2)} tones={TEAL} L={L} s={[3, 9, 5]} />{Array.from({ length: Math.floor((252 * door) / 30) }, (_, i) => <path key={i} d={`M${-w / 2 + 24} ${-220 + i * 30}h${w - 80}`} stroke="#17605c" strokeWidth={5} />)}</g>}
    <Shade d={`M${-w / 2 - 70} -362Q0 -490 ${w / 2 + 70} -362Z`} tones={BRICK} L={L} s={[6, 20, 10]} />
    <path d={`M${-w / 2 - 70} -362H${w / 2 + 70}`} stroke="#fff6dc" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Peron berkanopi dengan penumpang. crowd = jumlah orang. */
export const Platform: React.FC<{ y: number; x0?: number; x1?: number; crowd?: number; t: number; tired?: boolean; roof?: boolean }> = ({ y, x0 = -200, x1 = 2120, crowd = 22, t, tired, roof = true }) => (
  <g>
    {roof && <g>{[160, 620, 1080, 1540].map((x) => <Shade key={x} d={rr(x - 11, y - 330, 22, 332, 8, 3)} tones={SLATE} L={L} s={[2, 7, 4]} />)}<Shade d={`M${x0} ${y - 372}H${x1}V${y - 326}H${x0}Z`} tones={TEAL} L={L} s={[4, 14, 8]} />{Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${x0 + i * 80} ${y - 326}q40 26 80 0`} fill="#17605c" />)}</g>}
    <path d={`M${x0} ${y - 12}H${x1}V${y + 34}H${x0}Z`} fill="#ead3ab" /><path d={`M${x0} ${y + 34}H${x1}V${y + 60}H${x0}Z`} fill="#8a5a6a" />
    <path d={`M${x0} ${y + 24}H${x1}`} stroke="#ff9f43" strokeWidth={9} strokeDasharray="28 14" />
    {Array.from({ length: crowd }, (_, i) => { const x = 120 + (i * 1650) / Math.max(1, crowd - 1) + (R(i, 51) - 0.5) * 50, s = 0.85 + R(i, 52) * 0.35, c = ["#dc4430", "#2c8c86", "#6a5e98", "#f2762f", "#17605c", "#c4624e"][i % 6], sk = ["#cd8c66", "#a8694c", "#e4ac84"][i % 3]; return (
      <g key={i} transform={`translate(${x} ${y + (i % 3) * 8}) scale(${s})`}>
        <ellipse cx={8} cy={2} rx={28} ry={6} fill="#2c1a4a" opacity={0.35} />
        <path d="M-12 0v-30M10 0v-30" stroke="#2c2456" strokeWidth={10} strokeLinecap="round" />
        <g transform={`translate(0 ${Math.sin(t * 2 + i) * 1.5}) rotate(${tired ? 5 : 0} 0 -30)`}><path d="M-22 -28V-76Q-22 -98 0 -98Q22 -98 22 -76V-28Z" fill={c} /><path d="M12 -92Q22 -84 22 -66V-28H12Z" fill="#2c1a4a" opacity={0.22} />
          <g transform={`translate(${tired ? 4 : 0} ${tired ? 6 : 0})`}><circle cy={-118} r={19} fill={sk} />{i % 3 === 1 ? <path d="M-21 -112Q-24 -144 0 -142Q24 -144 21 -112L24 -86Q0 -78 -24 -86Z M-12 -118a12 13 0 1 0 24 0a12 13 0 1 0 -24 0Z" fill={c} fillRule="evenodd" /> : <path d="M-19 -120Q-18 -142 2 -138Q22 -138 19 -116Q4 -130 -19 -120Z" fill="#1c0c26" />}</g>
          {i % 4 === 0 && <path d={rr(18, -58, 18, 26, 5)} fill="#ffc233" />}
        </g>
      </g>
    ); })}
  </g>
);

/** Tanda tanya mengambang. */
export const Quest: React.FC<{ x: number; y: number; p: number; t: number; s?: number }> = ({ x, y, p, t, s = 1 }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.4 + x) * 8}) scale(${p * s})`}>
    <circle r={52} fill="#fff6dc" stroke="#4a3458" strokeWidth={7} /><path d="M-18 -14Q-16 -34 4 -32Q24 -28 18 -8Q14 0 4 5Q0 8 0 17" stroke="#e2682f" strokeWidth={11} fill="none" strokeLinecap="round" /><circle cy={32} r={7.5} fill="#e2682f" />
  </g>
);

/** Dompet kain pabrik; full 0 = kempis. */
export const Purse: React.FC<{ x: number; y: number; s?: number; full?: number; t: number }> = ({ x, y, s = 1, full = 0, t }) => {
  const w = mix(112, 158, full), h = mix(110, 220, full), sag = Math.sin(t * 2) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={16} cy={6} rx={w + 20} ry={18} fill="#2c1a4a" opacity={0.38} />
      <Shade d={`M${-w * 0.5} ${-h}Q${-w * 1.2} ${-h * 0.2 + sag} ${-w * 0.8} 0Q0 22 ${w * 0.8} 0Q${w * 1.2} ${-h * 0.2 - sag} ${w * 0.5} ${-h}Z`} tones={WOOD} L={L} s={[6, 20, 11]}>
        {[-0.34, 0.05, 0.4].map((k) => <path key={k} d={`M${w * k * 0.7} ${-h + 16}Q${w * k * 1.4} ${-h * 0.5} ${w * k} -14`} stroke="#84502f" strokeWidth={5} fill="none" strokeDasharray={full < 0.5 ? "40 10" : "90 30"} />)}
      </Shade>
      <path d={`M${-w * 0.56} ${-h}Q0 ${-h + 26} ${w * 0.56} ${-h}L${w * 0.7} ${-h - 46}Q0 ${-h - 20} ${-w * 0.7} ${-h - 46}Z`} fill="#b97c46" />
      <path d={`M${-w * 0.56} ${-h}Q0 ${-h + 26} ${w * 0.56} ${-h}`} stroke="#dc4430" strokeWidth={15} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${-h * 0.4})`}><circle r={30} fill="#ffc233" opacity={0.35 + 0.65 * full} /><circle r={18} fill="none" stroke="#c9861c" strokeWidth={6} /></g>
    </g>
  );
};

/** Rak bahan dengan isian 0..1 (roda, pelat, gulungan). */
export const Rack: React.FC<{ x: number; y: number; fill: number; s?: number }> = ({ x, y, fill, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={14} cy={6} rx={140} ry={15} fill="#2c1a4a" opacity={0.35} />
    {[-122, 122].map((a) => <path key={a} d={`M${a} 0V-250`} stroke="#463b72" strokeWidth={15} strokeLinecap="round" />)}
    {[-12, -92, -172].map((b, row) => <g key={b}><path d={`M-134 ${b}H134`} stroke="#6a5e98" strokeWidth={13} strokeLinecap="round" />{[0, 1, 2].map((c) => { const k = (2 - row) * 3 + c; return k / 9 < fill ? <g key={c} transform={`translate(${-78 + c * 78} ${b - 8})`}>{row === 0 ? <><path d={rr(-28, -46, 56, 46, 8)} fill="#cfd6df" /><path d="M-28 -18h56" stroke="#dc4430" strokeWidth={9} /></> : row === 1 ? <><circle cy={-30} r={30} fill="#2c2456" /><circle cy={-30} r={15} fill="#b7a8d8" /></> : <><path d={rr(-30, -40, 60, 40, 18)} fill="#f2762f" /><path d="M-8 -40v40M10 -40v40" stroke="#b8481a" strokeWidth={5} /></>}</g> : <path key={c} d={rr(-106 + c * 78, b - 54, 56, 46, 8)} fill="none" stroke="#fff6dc" strokeWidth={3.5} strokeDasharray="8 8" />; })}</g>)}
  </g>
);

/** Truk pemasok dengan peti. */
export const Truck: React.FC<{ x: number; y: number; s?: number; t: number; load?: boolean }> = ({ x, y, s = 1, t, load = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={14} cy={6} rx={150} ry={15} fill="#2c1a4a" opacity={0.38} />
    <g transform={`translate(0 ${Math.sin(t * 11) * 1})`}>
      {load && [-92, -26, 36].map((a, i) => <Shade key={a} d={rr(a, -122 - (i % 2) * 18, 58, 62 + (i % 2) * 18, 7)} tones={WOOD} L={L} s={[3, 9, 5]} />)}
      <Shade d={rr(-118, -62, 232, 34, 8)} tones={SLATE} L={L} s={[3, 9, 5]} />
      <Shade d="M118 -28V-128Q118 -142 132 -142H168Q190 -140 200 -104L210 -72V-28Z" tones={ORANGE} L={L} s={[4, 12, 7]} /><path d="M134 -128H166Q180 -124 188 -94H134Z" fill="#2a3566" />
    </g>
    {[-76, 40, 168].map((a) => <g key={a}><circle cx={a} cy={-20} r={25} fill="#2c2456" /><circle cx={a} cy={-20} r={10} fill="#b7a8d8" /></g>)}
  </g>
);

/** Centang bundar. */
export const Tick: React.FC<{ x: number; y: number; p: number; s?: number }> = ({ x, y, p, s = 1 }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p * s})`}><circle r={36} fill="#35995f" stroke="#fff6dc" strokeWidth={6} /><path d="M-17 1L-4 15L19 -13" stroke="#fff6dc" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
);

/** Tiang penanda tanggal di rel garis waktu. */
export const Post: React.FC<{ x: number; y: number; text: string; p?: number; dashed?: boolean; t: number }> = ({ x, y, text, p = 1, dashed, t }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={10} cy={4} rx={26} ry={7} fill="#2c1a4a" opacity={0.35} />
    <path d={`M0 0V${-110 * p}`} stroke="#4a3458" strokeWidth={11} strokeLinecap="round" />
    <g transform={`translate(0 ${-110 * p}) scale(${p})`}><path d={rr(-Math.max(84, text.length * 12), -62, Math.max(84, text.length * 12) * 2, 64, 16)} fill={dashed ? "#2c8c86" : "#fff6dc"} fillOpacity={dashed ? 0.55 : 1} stroke={dashed ? "#e4fffb" : "#4a3458"} strokeWidth={5} strokeDasharray={dashed ? "13 9" : undefined} /><text x={0} y={-19} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={33} fill={dashed ? "#ffffff" : "#2c2456"}>{text}</text></g>
    <circle cy={0} r={9} fill="#ff9f43" opacity={0.7 + 0.3 * Math.sin(t * 4 + x)} />
  </g>
);

export { BRICK, CREAM, GOLD, L, RED, SLATE, STEEL, TEAL, WOOD, Coin };

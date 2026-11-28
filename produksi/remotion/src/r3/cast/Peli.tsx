// Maskot T01: Peli (disetujui kreator 2026-11-28; produksi/STYLE.md bagian pemeran). Gambar datar bertingkat (STYLE.md T1).
// (0,0) = telapak kaki, menghadap kanan (`flip` membalik). Slot kostum: `hat`, `prop`. Gerak (kedip, napas, kepak, jalan) fungsi `t`.
import React from "react";
import { SANS } from "../kit";
import { Shade, Tones, rr } from "../art";

const L: [number, number] = [0.8, -0.6];
const INK = "#241440";
const BODY: Tones = ["#b9a6dc", "#dccdf0", "#fff4e2", "#ffffff"];
const WING: Tones = ["#7a62b0", "#a08ccc", "#cdbdec", "#f0e8ff"];
const BILL: Tones = ["#b85a1c", "#e0861c", "#ffb42a", "#ffe07a"];
const POUCH: Tones = ["#8a2430", "#cc4a2c", "#ff7a38", "#ffac68"];
const GOLD: Tones = ["#a85a28", "#e09a2c", "#ffd23f", "#fff0a0"];
const RED: Tones = ["#7a2440", "#b83a34", "#e4572e", "#ff9a68"];
const BLUE: Tones = ["#1c2870", "#2745a8", "#3b6fd8", "#7fb4ff"];
const DARK: Tones = ["#0c0a28", "#1c1848", "#2e2868", "#6a62b0"];
const BROWN: Tones = ["#3c1d3e", "#6a3340", "#98523e", "#d98a56"];
const CREAM: Tones = ["#c9a98c", "#ead3ad", "#fff6dc", "#fffdf4"];

const line = (d: string, c: string, w: number) => <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
const circ = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`;
const Txt: React.FC<{ x: number; y: number; s?: number; c?: string; children: React.ReactNode }> = ({ x, y, s = 34, c = "#fff", children }) => <text x={x} y={y} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={s} fill={c}>{children}</text>;

export type Expr = "neutral" | "calm" | "happy" | "shock" | "sad" | "angry" | "stern" | "smug" | "tired" | "busy" | "confused" | "idea";
export type Pose = "idle" | "cheer" | "walk";
export type Hat = "tambang" | "bankir" | "warung" | "detektif";
export type Prop = "koin" | "ponsel" | "kaca" | "kartu";

/** mata: tutup = bagian atas tertutup kelopak (0..1); miring = sudut alis */
const Eye: React.FC<{ x: number; y: number; r: number; pr: number; tutup?: number; look?: [number, number]; happy?: boolean; lid: string }> = ({ x, y, r, pr, tutup = 0, look = [4, 0], happy, lid }) => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  if (happy) return <g>{line(`M${x - r} ${y + 6}Q${x} ${y - r * 1.1} ${x + r} ${y + 6}`, INK, 10)}</g>;
  return (
    <g>
      <clipPath id={`e${id}`}><path d={circ(x, y, r)} /></clipPath>
      <path d={circ(x, y, r + 4)} fill={INK} /><path d={circ(x, y, r)} fill="#fff" />
      <path d={circ(x + look[0], y + look[1], pr)} fill={INK} /><path d={circ(x + look[0] + pr * 0.35, y + look[1] - pr * 0.4, pr * 0.3)} fill="#fff" />
      {tutup > 0 && <g clipPath={`url(#e${id})`}><rect x={x - r} y={y - r} width={r * 2} height={r * 2 * tutup} fill={lid} />{line(`M${x - r} ${y - r + r * 2 * tutup}H${x + r}`, INK, 6)}</g>}
    </g>
  );
};

const HatArt: React.FC<{ k: Hat }> = ({ k }) => {
  if (k === "tambang") return <g><path d="M-8 -52L260 -120V40Z" fill="#fff0a0" opacity={0.22} /><Shade d="M-70 8Q-72 -78 4 -82Q76 -78 72 8Z" tones={GOLD} L={L} s={[6, 18, 9]} /><Shade d={rr(-84, -4, 176, 22, 11)} tones={GOLD} L={L} s={[3, 8, 5]} /><Shade d={circ(26, -42, 24)} tones={CREAM} L={L} s={[3, 8, 5]} /><path d={circ(30, -42, 12)} fill="#fff7b0" /></g>;
  if (k === "bankir") return <g><Shade d={rr(-48, -120, 100, 124, 14)} tones={DARK} L={L} s={[5, 16, 8]}><rect x={-60} y={-32} width={130} height={18} fill="#e4572e" /></Shade><Shade d={rr(-82, -8, 170, 22, 11)} tones={DARK} L={L} s={[3, 8, 5]} /></g>;
  if (k === "warung") return <g><Shade d="M-66 10Q-70 -50 0 -56Q70 -52 66 10Z" tones={RED} L={L} s={[5, 15, 8]} /><Shade d="M48 -4Q110 -8 122 18Q84 22 52 12Z" tones={RED} L={L} s={[3, 8, 5]} /><path d={circ(0, -56, 11)} fill="#ffd23f" /></g>;
  return <g><Shade d="M-62 6Q-60 -72 4 -74Q66 -70 64 6Z" tones={BROWN} L={L} s={[5, 16, 8]}>{line("M-30 -66Q-44 -30 -40 4M36 -66Q48 -30 44 4", "#6a3340", 6)}</Shade><Shade d="M-110 12Q-70 -18 -40 -6L-44 14Z" tones={BROWN} L={L} s={[3, 8, 5]} /><Shade d="M44 -6Q86 -18 124 14L46 14Z" tones={BROWN} L={L} s={[3, 8, 5]} /><path d={circ(2, -76, 10)} fill="#d98a56" /></g>;
};
const PropArt: React.FC<{ k: Prop }> = ({ k }) => {
  if (k === "koin") return <g><Shade d={circ(0, 0, 62)} tones={GOLD} L={L} s={[5, 15, 9]} /><path d={circ(0, 0, 42)} fill="none" stroke="#e09a2c" strokeWidth={8} /><Txt x={0} y={20} s={56} c="#a85a28">$</Txt></g>;
  if (k === "ponsel") return <g transform="rotate(12)"><Shade d={rr(-52, -92, 104, 184, 24)} tones={BLUE} L={L} s={[4, 12, 7]} /><path d={rr(-40, -76, 80, 150, 12)} fill="#fff6dc" />{[[-28, -50], [6, -50], [-28, -16]].map(([a, b], i) => <g key={i}><path d={rr(a, b, 24, 24, 4)} fill={INK} /><path d={rr(a + 7, b + 7, 10, 10, 2)} fill="#fff6dc" /></g>)}{[[8, -12], [18, 4], [4, 18], [-24, 22], [-6, 34], [20, 30]].map(([a, b], i) => <rect key={i} x={a} y={b} width={10} height={10} fill={INK} />)}</g>;
  if (k === "kaca") return <g>{line("M-34 34L-92 100", "#6a3340", 30)}<path d={circ(10, -10, 70)} fill="#bfe8ff" opacity={0.45} /><path d={circ(10, -10, 70)} fill="none" stroke="#e09a2c" strokeWidth={20} />{line("M-28 -38Q-6 -62 24 -56", "#fff", 10)}</g>;
  return <g transform="rotate(-14)"><Shade d={rr(-86, -56, 172, 112, 18)} tones={BLUE} L={L} s={[4, 12, 7]}><rect x={-90} y={-36} width={190} height={24} fill="#0c0a28" /></Shade><path d={rr(-64, 8, 40, 30, 7)} fill="#ffd23f" />{line("M4 30H64", "#bfe8ff", 9)}</g>;
};

/** Peli tampak samping 3/4. */
export const Peli: React.FC<{ x: number; y: number; s?: number; t?: number; expr?: Expr; pose?: Pose; talk?: number; flip?: boolean; hat?: Hat; prop?: Prop }> = ({ x, y, s = 1, t = 0, expr = "neutral", pose = "idle", talk = 0, flip, hat, prop }) => {
  const body = "M-150 -128C-152 -196 -92 -230 -36 -222C-30 -270 -88 -384 22 -406C104 -418 142 -346 108 -300C78 -270 66 -236 84 -200C146 -168 150 -86 82 -54C10 -22 -144 -42 -150 -128Z";
  const blinking = ((t + 0.9) % 3.3) < 0.12;
  const open = Math.max(talk * 0.8, expr === "shock" ? 1 : expr === "happy" ? 0.55 : expr === "angry" ? 0.35 : 0);
  const up = !prop && (pose === "cheer" || expr === "shock" || expr === "happy");
  const walk = pose === "walk", ph = t * 8;
  const breath = 1 + Math.sin(t * 2.2) * 0.012, bob = walk ? -Math.abs(Math.sin(ph)) * 12 : 0, flap = Math.sin(t * 5) * 4;
  const calmEye = { r: 25, pr: 11, tutup: 0.22 };
  const eyes: Record<Expr, { r: number; pr: number; tutup?: number; look?: [number, number]; happy?: boolean }> = {
    neutral: calmEye, calm: calmEye, happy: { r: 26, pr: 11, happy: true }, shock: { r: 34, pr: 7 },
    confused: { r: 27, pr: 9, look: [-8, -8] }, smug: { r: 26, pr: 10, tutup: 0.55, look: [12, 4] }, sad: { r: 27, pr: 14, tutup: 0.25, look: [0, 9] },
    angry: { r: 25, pr: 9, tutup: 0.36 }, stern: { r: 25, pr: 10, tutup: 0.42 }, tired: { r: 25, pr: 10, tutup: 0.66, look: [2, 6] },
    busy: { r: 26, pr: 11, tutup: 0.15, look: [Math.sin(t * 6) * 9, 2] }, idea: { r: 30, pr: 15, look: [4, -4] },
  };
  const eye = { ...eyes[expr], ...(blinking && expr !== "happy" ? { tutup: 1 } : {}) };
  const brow = (expr === "angry" || expr === "stern") ? "M16 -398L84 -366" : expr === "sad" ? "M18 -372L78 -396" : expr === "confused" ? "M22 -400Q50 -416 78 -394" : null;
  const droop = expr === "sad" ? 14 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cy={4} rx={150} ry={18} fill="#0c0628" opacity={0.35} />
      {[-52, 26].map((a, i) => <g key={a} transform={walk ? `translate(${Math.sin(ph + i * Math.PI) * 24} ${-Math.max(0, Math.cos(ph + i * Math.PI)) * 18})` : undefined}>{line(`M${a} -62L${a - 4} -8`, "#e0741c", 20)}<Shade d={`M${a - 18} 4Q${a - 14} -18 ${a} -16L${a + 46} -4Q${a + 50} 8 ${a + 30} 6Z`} tones={BILL} L={L} s={[2, 6, 4]} /></g>)}
      <g transform={`translate(0 ${bob}) scale(1 ${breath})`}>
      <Shade d="M-138 -150L-214 -176Q-196 -132 -216 -104L-130 -98Z" tones={WING} L={L} s={[4, 12, 7]} />
      <g transform={`translate(0 ${droop})`}>
        <Shade d="M0 -398Q-34 -452 -82 -436Q-46 -424 -44 -384Z" tones={BODY} L={L} s={[3, 8, 5]} />
      </g>
      <Shade d={body} tones={BODY} L={L} s={[12, 36, 18]} />
      {/* paruh bawah dan kantong */}
      <g transform={`translate(0 ${droop}) rotate(${open * 16} 86 -318)`}><Shade d={`M84 -334L276 -300Q228 ${-196 + open * 14} 130 -214Q76 -238 84 -334Z`} tones={POUCH} L={L} s={[6, 20, 10]} /></g>
      {open > 0.3 && <path d={`M90 -334L262 -306L232 ${-306 + open * 52}Q150 ${-300 + open * 40} 96 -318Z`} fill="#4a0c28" />}
      <g transform={`translate(0 ${droop}) rotate(${-open * 8} 86 -350)`}><Shade d="M74 -376Q96 -380 112 -370L278 -322Q300 -310 290 -288Q274 -282 270 -304L84 -322Z" tones={BILL} L={L} s={[3, 10, 6]} /></g>
      <Eye x={48} y={-346} lid={BODY[1]} {...eye} />
      {brow && line(brow, INK, 11)}
      {/* sayap: terangkat, memegang benda, atau istirahat */}
      {prop ? (<g><Shade d="M-78 -188Q-10 -190 60 -158Q112 -150 168 -176Q180 -150 150 -128Q110 -96 38 -94Q-52 -98 -78 -188Z" tones={WING} L={L} s={[5, 16, 9]} /><g transform="translate(196 -150)"><PropArt k={prop} /></g><Shade d="M120 -140Q160 -150 182 -128Q168 -102 128 -108Z" tones={WING} L={L} s={[3, 8, 5]} /></g>)
        : up ? <g transform={`rotate(${flap} -40 -190)`}><Shade d="M-50 -164C-110 -178 -176 -220 -232 -300L-192 -288L-204 -328L-158 -298L-154 -336C-90 -286 -34 -236 -10 -206Q4 -168 -50 -164Z" tones={WING} L={L} s={[5, 16, 9]} /></g>
          : <Shade d="M-96 -180Q-12 -206 52 -158Q10 -92 -70 -90L-132 -74L-112 -100L-148 -102Q-130 -156 -96 -180Z" tones={WING} L={L} s={[6, 18, 9]} />}
      {hat && <g transform="translate(26 -402) rotate(-6)"><HatArt k={hat} /></g>}
      {expr === "shock" && line("M-130 -380L-172 -404M-110 -426L-136 -466M-140 -330L-186 -334", "#ff5a6e", 13)}
      {expr === "confused" && <Txt x={170} y={-390} s={104} c="#ffd23f">?</Txt>}
      {expr === "idea" && <g transform="translate(170 -428)"><path d={circ(0, 0, 70)} fill="#fff0a0" opacity={0.25} /><Shade d={circ(0, -6, 34)} tones={GOLD} L={L} s={[3, 10, 6]} /><path d={rr(-16, 26, 32, 22, 5)} fill="#6a62b0" /></g>}
      {expr === "angry" && line("M-120 -408l30 14M-104 -432l12 32M-128 -380l32 -4", "#ff5a6e", 11)}
      {expr === "sad" && <path d="M84 -330Q104 -300 86 -290Q68 -300 84 -330Z" fill="#7fd4ff" />}
      </g>
    </g>
  );
};
/** Peli tampak depan. */
export const PeliFront: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={4} rx={150} ry={18} fill="#0c0628" opacity={0.35} />
    {[-56, 56].map((a) => <g key={a}>{line(`M${a} -62V-8`, "#e0741c", 20)}<Shade d={`M${a - 34} 6Q${a - 26} -18 ${a} -16Q${a + 28} -16 ${a + 34} 6Z`} tones={BILL} L={L} s={[2, 6, 4]} /></g>)}
    {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><Shade d="M92 -200Q166 -164 150 -74Q110 -84 96 -112Z" tones={WING} L={[0.8 * k, -0.6]} s={[4, 12, 7]} /></g>)}
    <Shade d="M0 -418Q88 -416 90 -334Q90 -290 70 -246Q136 -206 130 -128Q122 -46 0 -44Q-122 -46 -130 -128Q-136 -206 -70 -246Q-90 -290 -90 -334Q-88 -416 0 -418Z" tones={BODY} L={L} s={[12, 36, 18]} />
    <Shade d="M0 -406Q-8 -456 -48 -460Q-20 -440 -26 -404Z" tones={BODY} L={L} s={[3, 8, 5]} />
    <Shade d="M-44 -320Q-66 -190 0 -154Q66 -190 44 -320Z" tones={POUCH} L={L} s={[6, 20, 10]} />
    <Shade d="M-40 -334Q0 -352 40 -334L18 -190Q0 -164 -18 -190Z" tones={BILL} L={L} s={[4, 12, 7]} />
    <Eye x={-48} y={-358} r={23} pr={10} tutup={((t + 0.9) % 3.3) < 0.12 ? 1 : 0.22} look={[5, 0]} lid={BODY[1]} /><Eye x={48} y={-358} r={23} pr={10} tutup={((t + 0.9) % 3.3) < 0.12 ? 1 : 0.22} look={[-5, 0]} lid={BODY[1]} />
  </g>
);

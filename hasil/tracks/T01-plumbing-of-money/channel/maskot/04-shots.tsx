// Lembar karakter Peli (pelikan), usulan maskot T01. Gambar orisinal, rendering datar bertingkat (STYLE.md T1).
// (0,0) = telapak kaki, menghadap kanan. Slot kostum: hat (puncak kepala), neck (leher), prop (di ujung sayap).
import React from "react";
import { defineShots, Frame, SANS } from "@r3";
import { Shade, Tones, rr } from "@r3/art";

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

export type Expr = "santai" | "senang" | "kaget" | "bingung" | "curiga" | "sedih" | "marah" | "ide";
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
export const Peli: React.FC<{ x: number; y: number; s?: number; expr?: Expr; hat?: Hat; prop?: Prop }> = ({ x, y, s = 1, expr = "santai", hat, prop }) => {
  const body = "M-150 -128C-152 -196 -92 -230 -36 -222C-30 -270 -88 -384 22 -406C104 -418 142 -346 108 -300C78 -270 66 -236 84 -200C146 -168 150 -86 82 -54C10 -22 -144 -42 -150 -128Z";
  const open = expr === "kaget" ? 1 : expr === "senang" ? 0.55 : expr === "marah" ? 0.35 : 0;
  const up = expr === "kaget" || expr === "senang";
  const eye = { santai: { r: 25, pr: 11, tutup: 0.22 }, senang: { r: 26, pr: 11, happy: true }, kaget: { r: 34, pr: 7 }, bingung: { r: 27, pr: 9, look: [-8, -8] as [number, number] }, curiga: { r: 26, pr: 10, tutup: 0.55, look: [12, 4] as [number, number] }, sedih: { r: 27, pr: 14, tutup: 0.25, look: [0, 9] as [number, number] }, marah: { r: 25, pr: 9, tutup: 0.36 }, ide: { r: 30, pr: 15, look: [4, -4] as [number, number] } }[expr];
  const brow = expr === "marah" ? "M16 -398L84 -366" : expr === "sedih" ? "M18 -372L78 -396" : expr === "bingung" ? "M22 -400Q50 -416 78 -394" : null;
  const droop = expr === "sedih" ? 14 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={4} rx={150} ry={18} fill="#0c0628" opacity={0.35} />
      {[-52, 26].map((a) => <g key={a}>{line(`M${a} -62L${a - 4} -8`, "#e0741c", 20)}<Shade d={`M${a - 18} 4Q${a - 14} -18 ${a} -16L${a + 46} -4Q${a + 50} 8 ${a + 30} 6Z`} tones={BILL} L={L} s={[2, 6, 4]} /></g>)}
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
        : up ? <Shade d="M-50 -164C-110 -178 -176 -220 -232 -300L-192 -288L-204 -328L-158 -298L-154 -336C-90 -286 -34 -236 -10 -206Q4 -168 -50 -164Z" tones={WING} L={L} s={[5, 16, 9]} />
          : <Shade d="M-96 -180Q-12 -206 52 -158Q10 -92 -70 -90L-132 -74L-112 -100L-148 -102Q-130 -156 -96 -180Z" tones={WING} L={L} s={[6, 18, 9]} />}
      {hat && <g transform="translate(26 -402) rotate(-6)"><HatArt k={hat} /></g>}
      {expr === "kaget" && line("M-130 -380L-172 -404M-110 -426L-136 -466M-140 -330L-186 -334", "#ff5a6e", 13)}
      {expr === "bingung" && <Txt x={170} y={-390} s={104} c="#ffd23f">?</Txt>}
      {expr === "ide" && <g transform="translate(170 -428)"><path d={circ(0, 0, 70)} fill="#fff0a0" opacity={0.25} /><Shade d={circ(0, -6, 34)} tones={GOLD} L={L} s={[3, 10, 6]} /><path d={rr(-16, 26, 32, 22, 5)} fill="#6a62b0" /></g>}
      {expr === "marah" && line("M-120 -408l30 14M-104 -432l12 32M-128 -380l32 -4", "#ff5a6e", 11)}
      {expr === "sedih" && <path d="M84 -330Q104 -300 86 -290Q68 -300 84 -330Z" fill="#7fd4ff" />}
    </g>
  );
};
/** Peli tampak depan. */
export const PeliFront: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={4} rx={150} ry={18} fill="#0c0628" opacity={0.35} />
    {[-56, 56].map((a) => <g key={a}>{line(`M${a} -62V-8`, "#e0741c", 20)}<Shade d={`M${a - 34} 6Q${a - 26} -18 ${a} -16Q${a + 28} -16 ${a + 34} 6Z`} tones={BILL} L={L} s={[2, 6, 4]} /></g>)}
    {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><Shade d="M92 -200Q166 -164 150 -74Q110 -84 96 -112Z" tones={WING} L={[0.8 * k, -0.6]} s={[4, 12, 7]} /></g>)}
    <Shade d="M0 -418Q88 -416 90 -334Q90 -290 70 -246Q136 -206 130 -128Q122 -46 0 -44Q-122 -46 -130 -128Q-136 -206 -70 -246Q-90 -290 -90 -334Q-88 -416 0 -418Z" tones={BODY} L={L} s={[12, 36, 18]} />
    <Shade d="M0 -406Q-8 -456 -48 -460Q-20 -440 -26 -404Z" tones={BODY} L={L} s={[3, 8, 5]} />
    <Shade d="M-44 -320Q-66 -190 0 -154Q66 -190 44 -320Z" tones={POUCH} L={L} s={[6, 20, 10]} />
    <Shade d="M-40 -334Q0 -352 40 -334L18 -190Q0 -164 -18 -190Z" tones={BILL} L={L} s={[4, 12, 7]} />
    <Eye x={-48} y={-358} r={23} pr={10} tutup={0.22} look={[5, 0]} lid={BODY[1]} /><Eye x={48} y={-358} r={23} pr={10} tutup={0.22} look={[-5, 0]} lid={BODY[1]} />
  </g>
);

const Bg: React.FC<{ id: string; title: string }> = ({ id, title }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#160f4a" /><stop offset={1} stopColor="#46248c" /></linearGradient></defs><rect width={1920} height={1080} fill={`url(#${id})`} />
    <text x={50} y={66} fontFamily={SANS} fontWeight={900} fontSize={46} fill="#ffd23f">{title}</text></g>
);
const Card: React.FC<{ x: number; y: number; w: number; h: number; label: string }> = ({ x, y, w, h, label }) => (
  <g><path d={rr(x, y, w, h, 28)} fill="#ffffff" opacity={0.07} /><Txt x={x + w / 2} y={y + h - 18} s={30} c="#d8ccff">{label}</Txt></g>
);
const Lembar: React.FC = () => {
  const ex: Expr[] = ["santai", "senang", "kaget", "bingung", "curiga", "sedih", "marah", "ide"];
  return (
    <Frame vignette={0.2}>
      <Bg id="peliL" title="Peli (Money Plumbing): tampak, ekspresi, ukuran kecil" />
      <Card x={40} y={100} w={440} h={470} label="samping" /><Peli x={230} y={515} s={0.82} />
      <Card x={500} y={100} w={380} h={470} label="depan" /><PeliFront x={690} y={515} s={0.82} />
      <Card x={900} y={100} w={980} h={470} label="foto profil: besar, sedang, kecil" />
      {([[1130, 190], [1500, 110], [1740, 52]] as [number, number][]).map(([cx, r], i) => (
        <g key={i}><clipPath id={`pav${i}`}><circle cx={cx} cy={320} r={r} /></clipPath><circle cx={cx} cy={320} r={r} fill="#14a8b8" /><g clipPath={`url(#pav${i})`}><Peli x={cx - r * 0.5} y={320 + r * 1.84} s={r / 196} /></g></g>
      ))}
      {ex.map((e, i) => { const x = 40 + (i % 4) * 465, y = 582 + Math.floor(i / 4) * 238; return <g key={e}><Card x={x} y={y} w={445} h={230} label="" /><Peli x={x + 200} y={y + 220} s={0.42} expr={e} /><Txt x={x + 370} y={y + 205} s={30} c="#d8ccff">{e}</Txt></g>; })}
    </Frame>
  );
};
const Kostum: React.FC = () => {
  const k: [Hat, Prop, Expr, string][] = [["tambang", "koin", "santai", "penelusur jalur uang"], ["bankir", "kartu", "curiga", "biaya kartu"], ["warung", "ponsel", "senang", "bayar QR di warung"], ["detektif", "kaca", "bingung", "siapa yang dapat potongan"]];
  return (
    <Frame vignette={0.2}>
      <Bg id="peliK" title="Peli: kostum dan benda per topik" />
      {k.map(([h, p, e, label], i) => { const x = 40 + (i % 2) * 930, y = 100 + Math.floor(i / 2) * 485; return <g key={h}><Card x={x} y={y} w={910} h={470} label={label} /><Peli x={x + 390} y={y + 415} s={0.74} expr={e} hat={h} prop={p} /></g>; })}
    </Frame>
  );
};
export default defineShots({ lembar: [Lembar], kostum: [Kostum] });

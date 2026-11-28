// Lembar karakter Enggang, maskot T02. Gambar orisinal, rendering datar bertingkat (STYLE.md T1).
// (0,0) = telapak kaki, menghadap kanan. Slot kostum: hat (puncak kepala), neck (leher), prop (di ujung sayap).
import React from "react";
import { defineShots, Frame, SANS } from "@r3";
import { Shade, Tones, rr } from "@r3/art";

const L: [number, number] = [0.8, -0.6];
const INK = "#241440";
const BODY: Tones = ["#14103a", "#231c58", "#352c7a", "#7a6cc8"];
const WING: Tones = ["#1c1650", "#3a2f86", "#5246a8", "#9a8ce0"];
const WHITE: Tones = ["#b9a6dc", "#dccdf0", "#fff4e2", "#ffffff"];
const BILL: Tones = ["#b85a1c", "#e0861c", "#ffb42a", "#ffe07a"];
const TEAL: Tones = ["#133f58", "#1b6678", "#2c9c96", "#6fe0d0"];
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
export type Hat = "penjelajah" | "pemadam" | "masinis" | "gamer";
export type Prop = "peta" | "selang" | "kereta" | "stik";

const Eye: React.FC<{ x: number; y: number; r: number; pr: number; tutup?: number; look?: [number, number]; happy?: boolean; lid: string }> = ({ x, y, r, pr, tutup = 0, look = [4, 0], happy, lid }) => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  if (happy) return <g>{line(`M${x - r} ${y + 6}Q${x} ${y - r * 1.1} ${x + r} ${y + 6}`, "#fff4e2", 11)}</g>;
  return (
    <g>
      <clipPath id={`e${id}`}><path d={circ(x, y, r)} /></clipPath>
      <path d={circ(x, y, r + 5)} fill="#ff6a54" /><path d={circ(x, y, r)} fill="#fff" />
      <path d={circ(x + look[0], y + look[1], pr)} fill={INK} /><path d={circ(x + look[0] + pr * 0.35, y + look[1] - pr * 0.4, pr * 0.3)} fill="#fff" />
      {tutup > 0 && <g clipPath={`url(#e${id})`}><rect x={x - r} y={y - r} width={r * 2} height={r * 2 * tutup} fill={lid} />{line(`M${x - r} ${y - r + r * 2 * tutup}H${x + r}`, INK, 6)}</g>}
    </g>
  );
};
const HatArt: React.FC<{ k: Hat }> = ({ k }) => {
  if (k === "penjelajah") return <g><Shade d="M-52 4Q-50 -68 6 -70Q60 -66 60 4Z" tones={CREAM} L={L} s={[5, 15, 8]}><rect x={-60} y={-20} width={130} height={14} fill="#98523e" /></Shade><Shade d="M-96 8Q0 -24 104 8Q52 28 0 22Q-52 28 -96 8Z" tones={CREAM} L={L} s={[3, 9, 5]} /></g>;
  if (k === "pemadam") return <g><Shade d="M-60 4Q-62 -72 4 -76Q68 -70 66 4Z" tones={RED} L={L} s={[6, 18, 9]} /><Shade d="M-104 12Q-60 -20 76 -6Q96 16 70 16Z" tones={RED} L={L} s={[3, 8, 5]} /><Shade d="M-6 -62L28 -54L24 -24L8 -12L-10 -26Z" tones={GOLD} L={L} s={[2, 6, 4]} /></g>;
  if (k === "masinis") return <g><Shade d="M-62 -8Q-84 -66 6 -68Q86 -62 62 -8Z" tones={BLUE} L={L} s={[5, 15, 8]} /><Shade d={rr(-60, -18, 120, 26, 8)} tones={DARK} L={L} s={[3, 8, 5]} /><Shade d="M40 4Q100 -2 108 22Q70 24 40 10Z" tones={DARK} L={L} s={[2, 6, 4]} /><path d={circ(8, -40, 14)} fill="#ffd23f" /></g>;
  return <g>{line("M-62 54Q-76 -56 4 -52Q70 -50 62 20", "#2c9c96", 20)}<Shade d={rr(-90, 26, 46, 70, 20)} tones={TEAL} L={L} s={[3, 10, 6]} />{line("M-60 88Q-20 128 40 108", "#133f58", 10)}<path d={circ(44, 106, 12)} fill="#ff6a54" /></g>;
};
const PropArt: React.FC<{ k: Prop }> = ({ k }) => {
  if (k === "peta") return <g transform="rotate(8)"><path d="M-90 -50L-30 -70L30 -50L90 -70V54L30 74L-30 54L-90 74Z" fill="#bff5d0" /><path d="M-30 -70L30 -50V74L-30 54Z" fill="#8fe0b8" />{line("M-62 30Q-30 -34 4 8T62 -26", "#e4572e", 8)}<path d={circ(62, -26, 13)} fill="#e4572e" /></g>;
  if (k === "selang") return <g>{line("M-150 110Q-40 120 -20 30", "#98523e", 34)}<Shade d="M-48 10L40 -34L66 4L-16 44Z" tones={GOLD} L={L} s={[3, 10, 6]} />{[0, 1, 2].map((i) => <g key={i}>{line(`M66 ${-20 + i * 10}Q${130 + i * 8} ${-70 + i * 40} ${200 + i * 6} ${-40 + i * 66}`, "#7fd4ff", 16 - i * 2)}</g>)}</g>;
  if (k === "kereta") return <g><Shade d="M-96 -50H40Q96 -44 100 14V44H-96Z" tones={TEAL} L={L} s={[4, 14, 8]}><rect x={-110} y={8} width={230} height={14} fill="#ffd23f" /></Shade>{[-70, -20, 30].map((a) => <path key={a} d={rr(a, -32, 36, 28, 6)} fill="#fff6c4" />)}{[-58, 0, 58].map((a) => <g key={a}><path d={circ(a, 50, 18)} fill={INK} /><path d={circ(a, 50, 7)} fill="#a08ccc" /></g>)}</g>;
  return <g transform="rotate(-8)"><Shade d="M-92 -30Q-40 -56 0 -40Q40 -56 92 -30Q112 54 70 52Q44 24 0 26Q-44 24 -70 52Q-112 54 -92 -30Z" tones={DARK} L={L} s={[4, 14, 8]} />{line("M-60 -6H-30M-45 -21V9", "#fff", 11)}<path d={circ(40, -16, 10)} fill="#ff6a54" /><path d={circ(62, 2, 10)} fill="#7dffd0" /></g>;
};

/** Enggang tampak samping 3/4. */
export const Enggang: React.FC<{ x: number; y: number; s?: number; expr?: Expr; hat?: Hat; prop?: Prop }> = ({ x, y, s = 1, expr = "santai", hat, prop }) => {
  const body = "M-112 -140C-118 -216 -58 -240 -60 -296C-86 -420 92 -450 108 -322C112 -286 82 -268 86 -236C156 -160 126 -46 4 -40C-70 -38 -108 -78 -112 -140Z";
  const open = expr === "kaget" ? 1 : expr === "senang" ? 0.6 : expr === "marah" ? 0.4 : 0;
  const up = expr === "kaget" || expr === "senang";
  const eye = { santai: { r: 25, pr: 11, tutup: 0.22 }, senang: { r: 26, pr: 11, happy: true }, kaget: { r: 34, pr: 7 }, bingung: { r: 27, pr: 9, look: [-8, -8] as [number, number] }, curiga: { r: 26, pr: 10, tutup: 0.55, look: [12, 4] as [number, number] }, sedih: { r: 27, pr: 14, tutup: 0.25, look: [0, 9] as [number, number] }, marah: { r: 25, pr: 9, tutup: 0.36 }, ide: { r: 30, pr: 15, look: [4, -4] as [number, number] } }[expr];
  const brow = expr === "marah" ? "M-2 -386L64 -358" : expr === "sedih" ? "M0 -362L58 -386" : expr === "bingung" ? "M4 -390Q32 -406 60 -384" : null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={4} rx={140} ry={18} fill="#0c0628" opacity={0.35} />
      {[-40, 28].map((a) => <g key={a}>{line(`M${a} -52L${a - 2} -8`, "#e09a2c", 20)}<Shade d={`M${a - 20} 4Q${a - 16} -18 ${a - 2} -16L${a + 44} -4Q${a + 48} 8 ${a + 28} 6Z`} tones={GOLD} L={L} s={[2, 6, 4]} /></g>)}
      <Shade d="M-86 -120L-232 -34Q-232 -4 -198 -6L-52 -70Z" tones={WHITE} L={L} s={[4, 12, 7]}><path d="M-196 -80L-150 -12L-190 6L-236 -40Z" fill="#14103a" /></Shade>
      <Shade d={body} tones={BODY} L={L} s={[12, 36, 16]} />
      <Shade d="M-4 -44C-34 -130 18 -210 86 -236C150 -164 124 -52 -4 -44Z" tones={WHITE} L={L} s={[8, 22, 10]} />
      <g transform={`rotate(${open * 17} 80 -300)`}><Shade d="M78 -316Q200 -300 282 -226Q176 -250 76 -268Z" tones={["#8a3a1c", "#cc5a1c", "#f28a28", "#ffbc60"]} L={L} s={[4, 12, 7]} /></g>
      {open > 0.3 && <path d={`M82 -318L258 -250L236 ${-250 + open * 46}Q150 ${-268 + open * 40} 84 -290Z`} fill="#4a0c28" />}
      <g transform={`rotate(${-open * 6} 80 -340)`}>
        <Shade d="M70 -378Q250 -396 292 -222Q214 -306 76 -306Z" tones={GOLD} L={L} s={[5, 16, 9]} />
        <Shade d="M30 -404Q80 -492 250 -418Q272 -394 230 -394Q160 -400 130 -362Q86 -382 40 -372Z" tones={RED} L={L} s={[5, 16, 9]} />
      </g>
      <Eye x={30} y={-334} lid={BODY[2]} {...eye} />
      {brow && line(brow, "#fff4e2", 11)}
      {prop ? (<g><Shade d="M-80 -186Q-10 -188 60 -156Q110 -148 166 -170Q178 -146 148 -126Q108 -94 36 -92Q-54 -98 -80 -186Z" tones={WING} L={L} s={[5, 16, 9]} /><g transform="translate(192 -146)"><PropArt k={prop} /></g><Shade d="M118 -136Q158 -146 180 -124Q166 -98 126 -104Z" tones={WING} L={L} s={[3, 8, 5]} /></g>)
        : up ? <Shade d="M-20 -200C-80 -214 -150 -250 -206 -326L-168 -314L-180 -350L-134 -320L-132 -356C-70 -310 -20 -270 4 -236Q16 -208 -20 -200Z" tones={WING} L={L} s={[5, 16, 9]} />
          : <Shade d="M-80 -196Q16 -212 56 -150Q14 -86 -60 -84L-116 -60L-100 -90L-136 -86Q-124 -160 -80 -196Z" tones={WING} L={L} s={[6, 18, 9]} />}
      {hat && <g transform={hat === "gamer" ? "translate(2 -380) scale(0.95)" : hat === "masinis" ? "translate(-6 -392) rotate(-14)" : "translate(-14 -404) rotate(-14)"}><HatArt k={hat} /></g>}
      {expr === "kaget" && line("M-120 -400L-162 -424M-96 -442L-122 -482M-134 -348L-180 -354", "#ff6a54", 13)}
      {expr === "bingung" && <Txt x={-130} y={-390} s={104} c="#ffd23f">?</Txt>}
      {expr === "ide" && <g transform="translate(-140 -400)"><path d={circ(0, 0, 70)} fill="#fff0a0" opacity={0.25} /><Shade d={circ(0, -6, 34)} tones={GOLD} L={L} s={[3, 10, 6]} /><path d={rr(-16, 26, 32, 22, 5)} fill="#a08ccc" /></g>}
      {expr === "marah" && line("M-116 -396l30 14M-100 -420l12 32M-124 -368l32 -4", "#ff6a54", 11)}
      {expr === "sedih" && <path d="M64 -300Q84 -270 66 -260Q48 -270 64 -300Z" fill="#7fd4ff" />}
    </g>
  );
};
/** Enggang tampak depan: balung dan paruh menjadi satu bentuk di tengah wajah. */
export const EnggangFront: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={4} rx={140} ry={18} fill="#0c0628" opacity={0.35} />
    {[-48, 48].map((a) => <g key={a}>{line(`M${a} -56V-8`, "#e09a2c", 20)}<Shade d={`M${a - 32} 6Q${a - 24} -18 ${a} -16Q${a + 26} -16 ${a + 32} 6Z`} tones={GOLD} L={L} s={[2, 6, 4]} /></g>)}
    {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><Shade d="M84 -206Q166 -166 138 -70Q100 -82 86 -110Z" tones={WING} L={[0.8 * k, -0.6]} s={[4, 12, 7]} /></g>)}
    <Shade d="M0 -424Q94 -420 94 -330Q94 -286 72 -250Q130 -204 122 -128Q112 -42 0 -40Q-112 -42 -122 -128Q-130 -204 -72 -250Q-94 -286 -94 -330Q-94 -420 0 -424Z" tones={BODY} L={L} s={[12, 36, 16]} />
    <Shade d="M0 -232Q94 -170 84 -100Q70 -46 0 -44Q-70 -46 -84 -100Q-94 -170 0 -232Z" tones={WHITE} L={L} s={[8, 22, 10]} />
    <Shade d="M-36 -336Q0 -356 36 -336Q34 -244 0 -160Q-34 -244 -36 -336Z" tones={GOLD} L={L} s={[4, 14, 8]} />
    <Shade d="M0 -474Q42 -462 38 -392Q34 -354 0 -348Q-34 -354 -38 -392Q-42 -462 0 -474Z" tones={RED} L={L} s={[4, 14, 8]} />
    <Eye x={-62} y={-338} r={21} pr={9} tutup={0.22} look={[5, 0]} lid={BODY[2]} /><Eye x={62} y={-338} r={21} pr={9} tutup={0.22} look={[-5, 0]} lid={BODY[2]} />
  </g>
);

const Bg: React.FC<{ id: string; title: string }> = ({ id, title }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#ff8a48" /><stop offset={1} stopColor="#b0308a" /></linearGradient></defs><rect width={1920} height={1080} fill={`url(#${id})`} />
    <text x={50} y={66} fontFamily={SANS} fontWeight={900} fontSize={46} fill="#fff">{title}</text></g>
);
const Card: React.FC<{ x: number; y: number; w: number; h: number; label: string }> = ({ x, y, w, h, label }) => (
  <g><path d={rr(x, y, w, h, 28)} fill="#ffffff" opacity={0.16} /><Txt x={x + w / 2} y={y + h - 18} s={30}>{label}</Txt></g>
);
const Lembar: React.FC = () => {
  const ex: Expr[] = ["santai", "senang", "kaget", "bingung", "curiga", "sedih", "marah", "ide"];
  return (
    <Frame vignette={0.2}>
      <Bg id="engL" title="Enggang (Equator Logic): tampak, ekspresi, ukuran kecil" />
      <Card x={40} y={100} w={440} h={470} label="samping" /><Enggang x={240} y={515} s={0.82} />
      <Card x={500} y={100} w={380} h={470} label="depan" /><EnggangFront x={690} y={515} s={0.82} />
      <Card x={900} y={100} w={980} h={470} label="foto profil: besar, sedang, kecil" />
      {([[1130, 190], [1500, 110], [1740, 52]] as [number, number][]).map(([cx, r], i) => (
        <g key={i}><clipPath id={`eav${i}`}><circle cx={cx} cy={320} r={r} /></clipPath><circle cx={cx} cy={320} r={r} fill="#35d0c0" /><g clipPath={`url(#eav${i})`}><Enggang x={cx - r * 0.5} y={320 + r * 1.78} s={r / 196} /></g></g>
      ))}
      {ex.map((e, i) => { const x = 40 + (i % 4) * 465, y = 582 + Math.floor(i / 4) * 238; return <g key={e}><Card x={x} y={y} w={445} h={230} label="" /><Enggang x={x + 200} y={y + 220} s={0.42} expr={e} /><Txt x={x + 370} y={y + 205} s={30}>{e}</Txt></g>; })}
    </Frame>
  );
};
const Kostum: React.FC = () => {
  const k: [Hat, Prop, Expr, string][] = [["penjelajah", "peta", "santai", "geografi dan pulau"], ["pemadam", "selang", "curiga", "kebakaran hutan"], ["masinis", "kereta", "senang", "kereta dan infrastruktur"], ["gamer", "stik", "bingung", "internet dan unduhan game"]];
  return (
    <Frame vignette={0.2}>
      <Bg id="engK" title="Enggang: kostum dan benda per topik" />
      {k.map(([h, p, e, label], i) => { const x = 40 + (i % 2) * 930, y = 100 + Math.floor(i / 2) * 485; return <g key={h}><Card x={x} y={y} w={910} h={470} label={label} /><Enggang x={x + 400} y={y + 415} s={0.72} expr={e} hat={h} prop={p} /></g>; })}
    </Frame>
  );
};
export default defineShots({ lembar: [Lembar], kostum: [Kostum] });

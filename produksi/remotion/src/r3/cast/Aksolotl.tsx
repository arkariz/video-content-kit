// Maskot T07 (Microcosm): aksolotl (konsep A, lembar disetujui kreator 2026-12-03; produksi/STYLE.md bagian pemeran). Gambar datar bertingkat (STYLE.md T1), distilisasi.
// Ciri tetap: tiga pasang insang luar berbulu, kepala lebar, mata kecil berjauhan, ekor bersirip.
// Badan tampak depan, (0,0) = tengah dasar badan, `flip` membalik. Gerak (kedip, napas, insang, ekor) fungsi `t`.
// Maskot, bukan subjek ilmiah: tidak dipakai di adegan mekanisme literal.
import React from "react";
import { Shade, Tones, V2, rr } from "../art";

export const L: V2 = [-0.62, -0.78];
export const BODY: Tones = ["#a8628e", "#e29ab4", "#ffd9d6", "#fff4ee"];
export const GILL: Tones = ["#6a1450", "#a82468", "#e8488c", "#ff9cc0"];
export const TEAL: Tones = ["#0a4650", "#128a8c", "#3ed6c4", "#b8fff0"];
export const INK = "#2a1240";

export const line = (d: string, c: string, w: number, o = 1, dash?: string) => <path d={d} stroke={c} strokeWidth={w} opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />;
export const circ = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`;
export const oval = (x: number, y: number, a: number, b: number) => `M${x - a} ${y}A${a} ${b} 0 1 0 ${x + a} ${y}A${a} ${b} 0 1 0 ${x - a} ${y}Z`;

/** nama ekspresi mesin (sama dengan maskot lain), dipetakan ke delapan wajah lembar yang disetujui */
export type Expr = "neutral" | "calm" | "happy" | "shock" | "sad" | "angry" | "stern" | "smug" | "tired" | "busy" | "confused" | "idea";
type Wajah = "santai" | "senang" | "kaget" | "bingung" | "curiga" | "sedih" | "serius" | "ide";
const WAJAH: Record<Expr, Wajah> = { neutral: "santai", calm: "santai", happy: "senang", shock: "kaget", confused: "bingung", smug: "curiga", tired: "curiga", sad: "sedih", angry: "serius", stern: "serius", busy: "serius", idea: "ide" };
export type Prop = "kaca" | "sel" | "pipet";

/** satu insang: tangkai meruncing + jumbai di sisi bawah */
const Gill: React.FC<{ x: number; y: number; a: number; len: number; t: number; i: number }> = ({ x, y, a, len, t, i }) => (
  <g transform={`translate(${x} ${y}) rotate(${a + Math.sin(t * 2.4 + i) * 3})`}>
    {[0.3, 0.46, 0.62, 0.78, 0.92].map((k, j) => <g key={j}>
      {line(`M${len * k} -4q10 -18 ${22 - j * 2} -${30 - j * 3}`, GILL[2], 13 - j)}
      {line(`M${len * k} 4q10 18 ${22 - j * 2} ${30 - j * 3}`, GILL[1], 13 - j)}
    </g>)}
    <Shade d={`M-10 -17Q${len * 0.6} -15 ${len + 6} -4Q${len + 14} 2 ${len + 4} 6Q${len * 0.55} 17 -10 18Z`} tones={GILL} L={L} s={[3, 9, 5]} />
  </g>);

const head = "M-150 -4C-156 -70 -92 -112 0 -112C92 -112 156 -70 150 -4C144 56 82 86 0 86C-82 86 -144 56 -150 -4Z";

/** Kepala tampak depan, pusat (0,0), lebar 300. */
export const AksolotlHead: React.FC<{ t?: number; expr?: Expr; talk?: number }> = ({ t = 0, expr = "neutral", talk = 0 }) => {
  const wajah = WAJAH[expr];
  const kedip = (t + 0.9) % 3.3 < 0.12;
  const mata = (s: 1 | -1) => {
    const x = s * 76, y = -14;
    if (wajah === "senang") return line(`M${x - 17} ${y + 7}Q${x} ${y - 18} ${x + 17} ${y + 7}`, INK, 10);
    const r = wajah === "kaget" ? 22 : wajah === "ide" ? 21 : 17;
    if (kedip) return line(`M${x - r} ${y + 2}Q${x} ${y + 8} ${x + r} ${y + 2}`, INK, 7);
    return <g><circle cx={x} cy={y} r={r} fill={INK} /><circle cx={x - r * 0.3} cy={y - r * 0.36} r={r * 0.32} fill="#fff" />
      {wajah === "curiga" && <path d={`M${x - 24} ${y - 24}H${x + 24}V${y - 3}H${x - 24}Z`} fill={BODY[2]} />}
      {wajah === "curiga" && line(`M${x - 20} ${y - 3}H${x + 20}`, INK, 6)}</g>;
  };
  const alis = wajah === "ide" ? "M-102 -52Q-76 -70 -50 -54M50 -54Q76 -70 102 -52" : wajah === "serius" ? "M-104 -56L-52 -40M104 -56L52 -40" : wajah === "sedih" ? "M-104 -40L-54 -56M104 -40L54 -56" : wajah === "bingung" ? "M-104 -48L-52 -48M52 -52Q80 -78 104 -58" : null;
  const mulut = wajah === "kaget" ? null : wajah === "sedih" ? "M-34 40Q0 18 34 40" : wajah === "curiga" || wajah === "serius" ? "M-34 32L34 28" : wajah === "bingung" ? "M-34 34q17 -14 34 0t34 -2" : "M-46 24Q0 54 46 24";
  return (
    <g>
      {([[-118, -62, -142, 104, 0], [-136, -14, -178, 118, 1], [-126, 34, 150, 96, 2], [118, -62, -38, 104, 3], [136, -14, -2, 118, 4], [126, 34, 30, 96, 5]] as number[][]).map(([x, y, a, len, i]) => <Gill key={i} x={x} y={y} a={a} len={len} t={t} i={i} />)}
      <Shade d={head} tones={BODY} L={L} s={[9, 30, 14]}>
        <path d={oval(0, 74, 104, 34)} fill={BODY[3]} opacity={0.55} />
        {[[-46, -82, 7], [-18, -92, 5], [34, -84, 8], [58, -70, 4]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={BODY[1]} />)}
      </Shade>
      <path d={oval(-96, 24, 24, 13)} fill={GILL[2]} opacity={0.45} /><path d={oval(96, 24, 24, 13)} fill={GILL[2]} opacity={0.45} />
      {mata(-1)}{mata(1)}
      {alis && line(alis, INK, 10)}
      {wajah === "ide" && <path d="M0 -190Q0 -158 32 -158Q0 -158 0 -126Q0 -158 -32 -158Q0 -158 0 -190Z" fill="#3ed6c4" />}
      {!mulut ? <path d={oval(0, 36, 20, 25 + talk * 5)} fill={INK} /> : talk > 0.08 ? <path d={oval(0, 34, 22 + talk * 6, 5 + Math.min(talk, 1) * 19)} fill={INK} /> : line(mulut, INK, 9)}
    </g>);
};

const Tangan: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {[-19, -6, 7, 20].map((a, i) => <g key={i}>{line(`M0 0L${a} ${i === 0 || i === 3 ? 21 : 27}`, BODY[1], 13)}{line(`M-2 -2L${a - 2} ${i === 0 || i === 3 ? 18 : 24}`, BODY[2], 8)}</g>)}
    <Shade d={circ(0, -2, 19)} tones={BODY} L={L} s={[3, 8, 4]} />
  </g>);

export const Lensa: React.FC<{ r: number; children?: React.ReactNode }> = ({ r, children }) => (
  <g>
    {line(`M${r * 0.7} ${r * 0.7}L${r * 1.65} ${r * 1.65}`, "#8a5a7c", r * 0.4)}{line(`M${r * 0.72} ${r * 0.66}L${r * 1.6} ${r * 1.54}`, "#fff1d6", r * 0.24)}
    <circle r={r} fill="#8ff0e6" opacity={0.3} />
    {children}
    <circle r={r} fill="none" stroke={TEAL[1]} strokeWidth={r * 0.26} />
    <circle cx={-r * 0.03} cy={-r * 0.04} r={r} fill="none" stroke={TEAL[2]} strokeWidth={r * 0.15} />
    {line(`M${-r * 0.7} ${-r * 0.2}A${r * 0.72} ${r * 0.72} 0 0 1 ${-r * 0.2} ${-r * 0.7}`, "#fff", r * 0.11)}
  </g>);

/** Badan penuh tampak depan, kaki di y=0. */
export const Aksolotl: React.FC<{ x: number; y: number; s?: number; t?: number; expr?: Expr; talk?: number; prop?: Prop; flip?: boolean }> = ({ x, y, s = 1, t = 0, expr = "neutral", talk = 0, prop, flip }) => {
  const napas = 1 + Math.sin(t * 2.2) * 0.012;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={30} cy={2} rx={170} ry={20} fill="#0c0418" opacity={0.4} />
      {/* ekor bersirip, berayun pelan dari pangkalnya */}
      <g transform={`rotate(${Math.sin(t * 1.7) * 2.5} 50 -60)`}>
      <Shade d="M50 -92C120 -130 196 -120 262 -168C298 -128 286 -52 214 -26C160 -8 94 -16 50 -34Z" tones={GILL} L={L} s={[5, 18, 9]} />
      <Shade d="M40 -92C112 -108 188 -92 250 -112C238 -66 170 -34 40 -30Z" tones={BODY} L={L} s={[4, 14, 7]} />
      </g>
      <g transform={`scale(1 ${napas})`}>
        {[-1, 1].map((k) => <g key={k}>{line(`M${k * 62} -54L${k * 84} -20`, BODY[1], 36)}<Tangan x={k * 88} y={-24} rot={-k * 12} /></g>)}
        <Shade d="M-80 -190C-104 -120 -102 -22 0 -20C102 -22 104 -120 80 -190Z" tones={BODY} L={L} s={[7, 24, 11]}><path d={oval(0, -84, 48, 56)} fill={BODY[3]} opacity={0.6} /></Shade>
        <g transform="translate(0 -250)"><AksolotlHead t={t} expr={expr} talk={talk} /></g>
        {!prop && [-1, 1].map((k) => <g key={k}>{line(`M${k * 62} -142Q${k * 106} -128 ${k * 104} -94`, BODY[1], 30)}<Tangan x={k * 104} y={-92} rot={-k * 8} /></g>)}
        {prop && <g>
          {line("M62 -142Q104 -128 118 -108", BODY[1], 30)}<Tangan x={122} y={-108} rot={-60} />
          {line("M-64 -144Q-116 -128 -124 -150", BODY[1], 30)}
          {prop === "kaca" && <g transform="translate(-170 -214) scale(-1 1)"><Lensa r={60} /></g>}
          {prop === "sel" && <g transform="translate(-142 -192)"><Sel r={56} /></g>}
          {prop === "pipet" && <g transform="translate(-134 -170) rotate(-24)"><path d={rr(-11, -96, 22, 130, 11)} fill="#b8fff0" opacity={0.75} /><path d={rr(-7, -22, 14, 50, 7)} fill="#ff6b6b" /><Shade d={rr(-22, -128, 44, 44, 22)} tones={TEAL} L={L} s={[3, 9, 5]} /></g>}
          <Tangan x={-124} y={-150} rot={150} />
        </g>}
      </g>
    </g>);
};

export const SEL: Tones = ["#7a1438", "#c42c4c", "#ff6b6b", "#ffb8a8"];
/** sel protagonis: cakram dengan cekungan di tengah (bentuk sel darah merah; tanpa inti). (0,0) = pusat. */
export const Sel: React.FC<{ r: number; tones?: Tones; rinci?: boolean; sx?: number; sy?: number; rot?: number }> = ({ r, tones = SEL, rinci = true, sy = 0.9, sx = 1, rot = -18 }) => {
  const [core, sh, base, lt] = tones;
  return (
    <g transform={`rotate(${rot}) scale(${sx} ${sy})`}>
      <Shade d={circ(0, 0, r)} tones={tones} L={L} s={[r * 0.07, r * 0.22, r * 0.09]}>
        {/* cekungan dangkal (bukan lubang): bertingkat, arah terang terbalik dari kubah luar */}
        <path d={oval(r * 0.02, r * 0.03, r * 0.58, r * 0.55)} fill={lt} opacity={0.3} />
        <Shade d={oval(0, 0, r * 0.54, r * 0.51)} tones={[sh, sh, base, base]} L={[-L[0], -L[1]]} s={[r * 0.1, r * 0.26, 0]}>
          <path d={oval(-r * 0.05, -r * 0.06, r * 0.3, r * 0.27)} fill={sh} opacity={0.38} />
          <path d={oval(r * 0.08, r * 0.11, r * 0.26, r * 0.22)} fill={base} />
        </Shade>
        {rinci && line(`M${r * 0.12} ${r * 0.37}Q${r * 0.33} ${r * 0.3} ${r * 0.39} ${r * 0.1}`, lt, r * 0.045, 0.85)}
        {rinci && <path d={oval(r * 0.34, r * 0.6, r * 0.3, r * 0.14)} fill={base} opacity={0.7} />}
        {rinci && Array.from({ length: 22 }, (_, i) => { const a = (i * 2.4) % (Math.PI * 2), d = r * (0.62 + ((i * 7) % 10) / 33), k = r * (0.018 + ((i * 3) % 5) / 190), x = Math.cos(a) * d, y = Math.sin(a) * d; return i % 3 ? <circle key={i} cx={x} cy={y} r={k} fill={core} opacity={0.55} /> : <path key={i} d={`M${x} ${y}l${k * 3} ${k}`} stroke={core} strokeWidth={k * 1.5} strokeLinecap="round" opacity={0.55} />; })}
      </Shade>
      {rinci && <g>
        {line(`M${r * 0.84} ${r * 0.28}Q${r * 0.7} ${r * 0.7} ${r * 0.26} ${r * 0.85}`, "#ffd0a0", r * 0.055, 1, `${r * 0.42} ${r * 0.13}`)}
        <path d={`M${-r * 0.82} ${-r * 0.14}Q${-r * 0.7} ${-r * 0.72} ${-r * 0.12} ${-r * 0.83}Q${-r * 0.56} ${-r * 0.55} ${-r * 0.68} ${-r * 0.08}Z`} fill="#fff1d6" opacity={0.92} />
        <circle cx={r * 0.04} cy={-r * 0.77} r={r * 0.055} fill="#fff1d6" />
      </g>}
    </g>);
};

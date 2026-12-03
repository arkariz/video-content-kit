// Benda dunia identitas T07: rendering datar bertingkat dengan kekayaan setara contoh kreator (aset T02 v3). Skala distilisasi.
import React from "react";
import { R } from "@r3";
import { Shade, Tones, rr, useSid } from "@r3/art";
import { L, Sel, TEAL, circ, line, oval } from "@r3/cast/T07";

export const WALL: Tones = ["#5c0f5e", "#962478", "#e0508c", "#ffb0c4"];
export const CREAM: Tones = ["#7a62b8", "#b9a6e8", "#f2ecff", "#ffffff"];
export const GOLD: Tones = ["#a8420c", "#e8821a", "#ffc52e", "#fff0a0"];
export const VIOL: Tones = ["#2a0f5c", "#4a1c80", "#76309c", "#c862b0"];
export const LEAFY: Tones = ["#0a3558", "#0d6470", "#18a67c", "#a4f078"];
export const PAD: Tones = ["#0b4f66", "#0f8a82", "#2fd0b4", "#d6ffb0"];
export const BIRU: Tones = ["#141a6e", "#1c3fa8", "#1488d8", "#6fe6f0"];

export const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.6 }) => { const id = useSid(); return (
  <g><defs><radialGradient id={`g${id}`}><stop offset={0} stopColor={c} stopOpacity={o} /><stop offset={0.45} stopColor={c} stopOpacity={o * 0.35} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#g${id})`} /></g>); };
export const Spark: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = "#fff6d0" }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} opacity={0.14} /><path d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`} fill={c} /></g>);
export const Confetti: React.FC<{ n: number; seed: number; box: [number, number, number, number]; c: string; s: number; o?: number }> = ({ n, seed, box: [x, y, w, h], c, s, o = 0.5 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const px = x + R(seed + i, 2) * w, py = y + R(seed + i, 3) * h, k = s * (0.5 + R(seed + i, 4));
    return i % 3 ? <circle key={i} cx={px} cy={py} r={k * 0.55} fill={c} /> : <path key={i} d={`M${px} ${py}l${k * 2} ${(R(seed + i, 5) - 0.5) * k * 1.6}`} stroke={c} strokeWidth={k} strokeLinecap="round" />; })}</g>);
export const Arcs: React.FC<{ cx: number; cy: number; r0: number; n: number; c: string[]; w?: number }> = ({ cx, cy, r0, n, c, w = 5 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const r = r0 + i * 17 + R(i, 3) * 8; return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={c[i % c.length]} strokeWidth={w * (0.4 + R(i, 4))} strokeLinecap="round" strokeDasharray={`${30 + R(i, 5) * 150} ${50 + R(i, 6) * 170}`} opacity={0.38 + R(i, 7) * 0.35} transform={`rotate(${R(i, 8) * 360} ${cx} ${cy})`} />; })}</g>);
export const Rays: React.FC<{ x: number; y: number; r0: number; r1: number; w: number }> = ({ x, y, r0, r1, w }) => (
  <g>{[-150, -120, -90, -60, -30].map((a) => { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180); return <g key={a}>{line(`M${x + c * r0} ${y + s * r0}L${x + c * r1} ${y + s * r1}`, "#fff2f4", w)}</g>; })}</g>);
export const Lobes: React.FC<{ x: number; y: number; s: number; tones?: Tones; seed?: number }> = ({ x, y, s, tones = LEAFY, seed = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {([[-52, -30, 38], [46, -38, 42], [-8, -66, 48], [-30, -14, 34], [26, -10, 40]] as number[][]).map(([a, b, r], i) => (
      <g key={i}><Shade d={circ(a, b, r)} tones={tones} L={L} s={[r * 0.1, r * 0.34, r * 0.14]}><Confetti n={6} seed={seed * 9 + i} box={[a - r * 0.2, b, r, r * 0.8]} c={tones[0]} s={5} o={0.55} /></Shade></g>))}
  </g>);

/** sel darah merah kecil dengan bayangan jatuh */
export const Darah: React.FC<{ x: number; y: number; r: number; rot?: number; sy?: number; tones?: Tones; rinci?: boolean }> = ({ x, y, r, rot = -18, sy = 0.82, tones, rinci = true }) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={r * 0.16} cy={r * 0.34} rx={r} ry={r * sy} fill="#0a0434" opacity={0.3} /><Sel r={r} rot={rot} sy={sy} tones={tones} rinci={rinci} /></g>);
/** keping darah: pecahan kecil tak beraturan, tanpa inti */
export const Keping: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {/* siluet bertonjolan runcing supaya tidak terbaca remah atau biskuit */}
    <Shade d="M-18 -8Q-30 -18 -36 -28Q-22 -24 -10 -17Q-2 -22 2 -34Q6 -22 12 -15Q24 -18 36 -22Q28 -12 22 -4Q30 4 38 14Q24 12 14 12Q10 22 10 33Q2 22 -6 15Q-18 18 -30 26Q-24 14 -20 6Q-30 2 -40 0Q-28 -4 -18 -8Z" tones={["#8a4a9c", "#c878b8", "#ffc8d8", "#fff4f0"]} L={L} s={[3, 8, 4]}>{[[-6, -3, 5], [8, 3, 4], [-2, 8, 3]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8a4a9c" />)}</Shade>
  </g>);
/** sel darah putih (neutrofil): inti berlobus tersambung, butiran */
export const Putih: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={12} cy={30} rx={104} ry={88} fill="#0a0434" opacity={0.3} />
    <Shade d="M-96 -10C-104 -62 -56 -100 -8 -92C34 -110 92 -74 94 -28C112 14 84 72 36 84C-6 106 -66 86 -80 50C-104 36 -94 8 -96 -10Z" tones={CREAM} L={L} s={[7, 24, 11]}>
      <Confetti n={46} seed={9} box={[-80, -70, 160, 140]} c="#b9a6e8" s={7} o={0.95} />
      {/* inti: beberapa lobus lonjong yang tersambung leher tipis, melengkung seperti huruf C */}
      {line("M26 -44C-14 -52 -46 -24 -42 6C-40 36 -8 48 28 38", "#4a1c80", 13)}
      {([[26, -43, 27, 20, 14], [-36, -15, 20, 28, 20], [-24, 28, 27, 19, 38], [29, 38, 22, 18, -12]] as number[][]).map(([x, y, rx, ry, rot], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}><Shade d={oval(0, 0, rx, ry)} tones={VIOL} L={L} s={[3, 9, 5]}><circle cx={5} cy={4} r={5} fill="#2a0f5c" /></Shade></g>)}
    </Shade>
    {line("M-76 -34A84 84 0 0 1 -30 -78", "#ffffff", 8)}
  </g>);
export const Mito: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Shade d={rr(-34, -17, 68, 34, 17)} tones={GOLD} L={L} s={[3, 9, 4]}>{line("M-24 3l8 -11l7 15l9 -16l8 16l8 -14l7 8", "#fff0a0", 4)}</Shade>
  </g>);
/** sel jaringan: membran, inti, mitokondria, gelembung */
export const Jaringan: React.FC<{ x: number; y: number; s: number; tones?: Tones; seed?: number }> = ({ x, y, s, tones = WALL, seed = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shade d="M-88 0C-94 -44 -50 -72 -6 -66C38 -82 90 -46 86 -6C98 34 54 66 10 60C-34 74 -90 44 -88 0Z" tones={tones} L={L} s={[6, 20, 9]}>
      <Confetti n={28} seed={seed * 7} box={[-70, -50, 140, 100]} c={tones[0]} s={5} o={0.6} />
      <Shade d={oval(-18, -4, 31, 28)} tones={VIOL} L={L} s={[3, 10, 5]}><circle cx={-10} cy={3} r={9} fill="#2a0f5c" /></Shade>
      <Mito x={40} y={-24} s={0.7} rot={30} /><Mito x={30} y={28} s={0.62} rot={-18} />
      {[[-56, 24, 7], [-2, 38, 5], [58, 4, 6]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#8ff0e6" opacity={0.85} />)}
    </Shade>
  </g>);
/** sel saraf: badan berinti, dendrit bercabang, satu akson; (0,0) = dasar */
export const Saraf: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const cabang = ["M0 -110C-30 -150 -66 -150 -82 -196M-52 -150C-80 -146 -96 -156 -124 -150M-70 -170C-66 -192 -72 -208 -62 -232", "M6 -118C2 -160 22 -186 12 -236M14 -184C34 -196 40 -216 60 -222M8 -208C-12 -222 -16 -238 -32 -246", "M16 -104C52 -130 82 -120 108 -154M70 -126C96 -112 112 -116 138 -102M90 -138C92 -162 82 -176 88 -198", "M-16 -86C-54 -90 -76 -72 -120 -90", "M4 -60C8 -36 -10 -20 -2 10"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {cabang.map((d, i) => <g key={i}>{line(d, "#8a2c8c", i === 4 ? 24 : 16)}{line(d, "#d85cb0", i === 4 ? 14 : 9)}<g transform="translate(-3 -3)">{line(d, "#ffc0e0", 3, 0.9, "26 14")}</g></g>)}
      {[[-82, -196], [-124, -150], [-62, -232], [12, -236], [60, -222], [-32, -246], [108, -154], [138, -102], [88, -198], [-120, -90]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={8} fill="#8ff0e6" />)}
      <Shade d="M-42 -84C-52 -116 -20 -140 6 -132C38 -142 54 -106 40 -84C48 -56 16 -44 -2 -52C-26 -42 -48 -58 -42 -84Z" tones={["#6a1c80", "#a8349c", "#e868b8", "#ffc0e0"]} L={L} s={[5, 16, 8]}><Shade d={circ(0, -92, 20)} tones={VIOL} L={L} s={[2, 7, 4]} /></Shade>
    </g>);
};
/** deret sel epitel silindris bermikrovili; (0,0) = tengah dasar */
export const Epitel: React.FC = () => (
  <g>{([[-128, 106, 50, 0], [-78, 152, 54, 1], [-22, 118, 56, 2], [36, 176, 50, 0], [88, 96, 52, 1]] as number[][]).map(([x, h, w, k], i) => { const tn = [WALL, PAD, CREAM][k]; return (
    <g key={i}>{[0, 1, 2, 3, 4].map((j) => <g key={j}>{line(`M${x + 8 + j * (w - 16) / 4} ${-h + 6}v-${15 + (j % 2) * 5}`, tn[2], 7)}</g>)}
      <Shade d={rr(x, -h, w, h + 8, 20, 6)} tones={tn} L={L} s={[3, 12, 6]}><Confetti n={9} seed={i * 11 + 2} box={[x + 8, -h + 20, w - 16, h * 0.5]} c={tn[0]} s={5} o={0.7} />
        <Shade d={oval(x + w / 2, -h * 0.32, w * 0.27, w * 0.34)} tones={VIOL} L={L} s={[2, 7, 4]} /><circle cx={x + w / 2 + 4} cy={-h * 0.3} r={5} fill="#2a0f5c" /></Shade>
      <circle cx={x + w * 0.32} cy={-h + 24} r={6} fill="#ffe680" /></g>); })}</g>);
/** bantalan jaringan terapung dengan riak; (x,y) = tengah permukaan */
export const Pulau: React.FC<{ x: number; y: number; s: number; seed: number; children?: React.ReactNode }> = ({ x, y, s, seed, children }) => {
  const top = "M-200 4C-196 -30 -130 -26 -104 -44C-60 -70 10 -40 52 -50C110 -62 196 -30 202 2C206 34 140 36 100 46C40 62 -30 40 -80 48C-140 56 -206 36 -200 4Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={62} rx={262} ry={52} fill="#8f7cff" opacity={0.3} /><ellipse cy={60} rx={232} ry={40} fill="#0a0a50" opacity={0.45} />
      <Shade d="M-200 4C-190 50 -150 66 -96 80C-40 96 30 70 84 78C150 78 196 44 202 2Z" tones={VIOL} L={L} s={[6, 22, 8]}><Confetti n={34} seed={seed} box={[-190, 30, 380, 55]} c="#2a0f5c" s={7} o={0.75} />{line("M-150 40q60 22 110 8t120 10", "#c862b0", 6, 0.8)}</Shade>
      <g transform="translate(0 10)"><path d={top} fill="#c05c90" /></g>
      <Shade d={top} tones={PAD} L={L} s={[4, 14, 7]}><Confetti n={40} seed={seed + 50} box={[-180, -40, 360, 80]} c="#d6ffb0" s={5} o={0.7} />{line("M-170 18q70 -24 130 -4t150 -10t70 4", "#0f8a82", 7, 0.9)}</Shade>
      {line("M-188 -6C-170 -26 -130 -24 -102 -40C-66 -60 -20 -50 8 -47", "#f0ffd0", 6)}
      {line("M-262 74q22 -9 44 0t44 0M150 90q22 -9 44 0t44 0M-60 112h54M30 112h12", "#c8b8ff", 7, 0.85)}
      {children}
    </g>);
};
/** kapiler: dinding sel pipih tersambung, rongga gelap, inti sel dinding */
export const Kapiler: React.FC<{ d: string; w: number; children?: React.ReactNode }> = ({ d, w, children }) => (
  <g>
    <g transform={`translate(${w * 0.08} ${w * 0.42})`}>{line(d, "#0a0640", w * 1.08, 0.34)}</g>
    {line(d, "#ff8ab0", w * 1.6, 0.13)}
    {line(d, WALL[0], w * 1.1)}<g transform={`translate(0 ${-w * 0.04})`}>{line(d, WALL[2], w)}</g>
    <g transform={`translate(0 ${-w * 0.42})`}>{line(d, WALL[3], w * 0.08, 0.95, `${w * 1.5} ${w * 0.22}`)}</g>
    <g transform={`translate(0 ${w * 0.41})`}>{line(d, WALL[1], w * 0.14, 1, `${w * 0.9} ${w * 0.16}`)}</g>
    {line(d, "#7a1458", w * 0.68)}<g transform={`translate(0 ${w * 0.03})`}>{line(d, "#4a0c4c", w * 0.58)}</g>
    {line(d, "#c8487c", w * 0.05, 0.85, `${w * 0.5} ${w * 0.6} ${w * 0.1} ${w * 0.7}`)}
    {children}
  </g>);
export const Serat: React.FC<{ n: number; seed: number; y: number; h: number; c: string }> = ({ n, seed, y, h, c }) => (
  <g>{Array.from({ length: n }, (_, i) => <g key={i}>{line(`M${R(seed + i, 31) * 1960 - 20} ${y + R(seed + i, 32) * h}h${14 + R(seed + i, 33) * 54}`, c, 4 + R(seed + i, 34) * 3, 0.5)}</g>)}</g>);
export { Shade, rr, TEAL, Sel };

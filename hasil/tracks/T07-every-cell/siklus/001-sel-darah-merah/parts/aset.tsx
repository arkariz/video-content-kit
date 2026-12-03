// Aset adegan T07 001 (selain sel di biologi.tsx dan penghuni.tsx). Nada datar bertingkat tanpa garis tepi.
// Benda perumpamaan (buku, peta putaran, alas dugaan, timbangan, cincin hari) ditandai `metaphor` di 03-visual.json.
import React from "react";
import { R, clamp, mix, pop, seg } from "@r3";
import { V2 } from "@r3/art";
import { DARAH, Eritrosit } from "./biologi";
import { bulat, garis, gumpal, tirus } from "./dunia";
import { Buram, Cahaya, Organ, W, Warna, pudar, sabit } from "./sinema";

const f = (n: number) => n.toFixed(1);
export const SANS_ = "'Avenir Next','Helvetica Neue',sans-serif";
export const kotak = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

/** sel darah merah protagonis: cakram biasa dengan penanda rim kuning yang sama sepanjang video */
export const Protagonis: React.FC<{ x: number; y: number; r: number; S: V2; t: number; tilt?: number; rot?: number }> = ({ x, y, r, S, t, tilt = 0.3, rot = -16 }) => {
  const dy = Math.sin(t * 0.9 + 1) * r * 0.04, ry = r * (1 - 0.6 * tilt);
  return (
    <g>
      <Cahaya x={x} y={y} r={r * 1.8} c="#ffcf4a" o={0.28} />
      <Eritrosit x={x} y={y} r={r} tilt={tilt} rot={rot} S={S} t={t} seed={1} />
      <g transform={`translate(${x} ${y + dy}) rotate(${rot})`}><path d={sabit(0, 0, r * 1.02, ry * 1.04, 8, 150, 0.045)} fill="#ffe24a" /><path d={sabit(0, 0, r * 1.02, ry * 1.04, 200, 232, 0.035)} fill="#ffe24a" /></g>
    </g>);
};

/** bayangan sel buku sekolah: lingkaran putus-putus berinti, sebagai pembanding yang diingat (metaphor) */
export const SelBukuSekolah: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => (
  <g opacity={p * 0.95}>
    <circle cx={x} cy={y} r={r} fill="#fff" opacity={0.08} />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#fff3d0" strokeWidth={7} strokeDasharray="26 20" strokeLinecap="round" />
    <circle cx={x} cy={y} r={r * 0.36} fill="#8f7aff" opacity={0.55} /><circle cx={x} cy={y} r={r * 0.36} fill="none" stroke="#fff3d0" strokeWidth={6} strokeDasharray="14 14" strokeLinecap="round" />
  </g>);

/** butir oksigen (toska terang) atau karbon dioksida (abu kebiruan) */
export const Butiran: React.FC<{ x: number; y: number; r: number; co2?: boolean; o?: number }> = ({ x, y, r, co2, o = 1 }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r * 2.2} fill={co2 ? "#8a92c8" : "#7ffff0"} opacity={0.18} /><circle cx={x} cy={y} r={r} fill={co2 ? "#8f96bc" : "#4fe8d8"} /><circle cx={x - r * 0.3} cy={y - r * 0.34} r={r * 0.34} fill="#eafffb" /></g>);

/** hemoglobin disederhanakan: empat lobus dengan kursi besi; isi 0..4 butir oksigen duduk (C07, C45) */
export const Hemoglobin: React.FC<{ x: number; y: number; s: number; S: V2; t: number; isi?: number; seed?: number; k?: number }> = ({ x, y, s, S, t, isi = 0, seed = 1, k = 0 }) => {
  const w = pudar(["#4a0620", "#8e1238", "#d02e50", "#ff8a6a"], "#34145c", k), a = Math.sin(t * 0.7 + seed) * 7 + R(seed, 2) * 40 - 20;
  const lob: V2[] = [[-0.52, -0.46], [0.5, -0.5], [-0.48, 0.5], [0.54, 0.46]];
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 0.9 + seed) * s * 0.05}) rotate(${a})`}>
      {lob.map(([lx, ly], i) => { const on = clamp(isi - i);
        return <g key={i}><Organ d={gumpal(lx * s, ly * s, s * 0.6, s * 0.56, seed + i, 0.07, 8)} x={lx * s} y={ly * s} r={s * 0.6} w={w} S={[S[0] - x, S[1] - y]} />
          <circle cx={lx * s * 1.1} cy={ly * s * 1.1} r={s * 0.17} fill={pudar(["#ffb347", "#ffb347", "#ffb347", "#ffb347"], "#34145c", k)[0]} />
          {on > 0 && <g transform={`translate(${lx * s * (1.1 + (1 - on) * 2.2)} ${ly * s * (1.1 + (1 - on) * 2.2)})`}><Butiran x={0} y={0} r={s * 0.2} /></g>}</g>; })}
    </g>);
};

/** buku petunjuk: perumpamaan DNA di dalam inti (C37, C49). buka 0..1 */
export const Buku: React.FC<{ x: number; y: number; s: number; S: V2; t: number; buka?: number }> = ({ x, y, s, S, t, buka = 0 }) => {
  const ungu: Warna = ["#1c0a52", "#34188c", "#5a38c8", "#a88cff"], kertas: Warna = ["#8c7ab8", "#c4b4e4", "#f2ecff", "#ffffff"], L: V2 = [S[0] - x, S[1] - y];
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 0.8) * s * 0.02})`}>
      <ellipse cx={0} cy={s * 0.72} rx={s * (0.75 + buka * 0.4)} ry={s * 0.1} fill="#07021c" opacity={0.45} />
      {buka < 0.02 ? <g>
        <Organ d={kotak(-s * 0.52, -s * 0.66, s * 1.08, s * 1.34, s * 0.1)} x={0} y={0} r={s * 0.7} w={kertas} S={L} />
        <Organ d={kotak(-s * 0.6, -s * 0.72, s * 1.08, s * 1.34, s * 0.12)} x={-s * 0.06} y={-s * 0.05} r={s * 0.7} w={ungu} S={L} terang><path d={kotak(-s * 0.6, -s * 0.72, s * 0.16, s * 1.34, s * 0.06)} fill={ungu[0]} /><path d={bulat(s * 0.02, -s * 0.08, s * 0.24)} fill={ungu[3]} opacity={0.55} /><path d={bulat(s * 0.02, -s * 0.08, s * 0.12)} fill="#ffe24a" /></Organ>
        <path d={kotak(s * 0.14, -s * 0.74, s * 0.12, s * 0.5, 4)} fill="#3ed6c4" />
      </g> : <g>
        {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}>
          <Organ d={`M0 ${-s * 0.5}Q${s * 0.5 * buka} ${-s * (0.5 + 0.28 * buka)} ${s * (0.3 + 0.75 * buka)} ${-s * 0.6}L${s * (0.3 + 0.75 * buka)} ${s * 0.56}Q${s * 0.5 * buka} ${s * 0.4} 0 ${s * 0.66}Z`} x={s * 0.4} y={0} r={s * 0.7} w={ungu} S={L} />
          <Organ d={`M0 ${-s * 0.44}Q${s * 0.45 * buka} ${-s * (0.46 + 0.24 * buka)} ${s * (0.24 + 0.7 * buka)} ${-s * 0.54}L${s * (0.24 + 0.7 * buka)} ${s * 0.46}Q${s * 0.45 * buka} ${s * 0.32} 0 ${s * 0.56}Z`} x={s * 0.4} y={0} r={s * 0.7} w={kertas} S={L} terang>
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={kotak(s * 0.12, -s * 0.38 + i * s * 0.13, s * (0.3 + R(i, d + 4) * 0.3) * buka, s * 0.045, s * 0.02)} fill="#7a62c8" opacity={0.8} />)}
          </Organ></g>)}
      </g>}
    </g>);
};

/** pita DNA sebagai heliks dua warna dari bidang terisi */
export const PitaDNA: React.FC<{ x: number; y: number; panjang: number; amp: number; t: number; p?: number; rot?: number }> = ({ x, y, panjang, amp, t, p = 1, rot = 0 }) => {
  const n = 26;
  return <g transform={`translate(${x} ${y}) rotate(${rot})`}>{Array.from({ length: Math.floor(n * p) }, (_, i) => { const u = (i / n) * panjang, a = i * 0.55 + t * 1.6, y1 = Math.sin(a) * amp, k = 0.75 + Math.cos(a) * 0.25;
    return <g key={i}><path d={kotak(u - 3, -Math.abs(y1), 7, Math.abs(y1) * 2 + 1, 3)} fill="#c8b8ff" opacity={0.55} /><circle cx={u} cy={y1} r={amp * 0.2 * k} fill="#8fe8ff" /><circle cx={u} cy={-y1} r={amp * 0.2 * (1.5 - k)} fill="#a878ff" /></g>; })}</g>;
};

/** protein sebagai alat kecil beraneka siluet (C49) */
export const Protein: React.FC<{ x: number; y: number; s: number; jenis: number; S: V2; t: number; p?: number; retak?: number }> = ({ x, y, s, jenis, S, t, p = 1, retak = 0 }) => {
  const w: Warna = [W.zamrud, W.sian, W.magenta, ["#6a3408", "#b4680e", "#f0a828", "#ffe690"] as Warna][jenis % 4];
  const d = [gumpal(0, 0, s, s * 0.7, 3 + jenis, 0.22, 7), `M${-s} ${-s * 0.3}Q0 ${-s * 1.1} ${s} ${-s * 0.3}L${s * 0.55} ${s * 0.7}Q0 ${s * 0.1} ${-s * 0.55} ${s * 0.7}Z`, kotak(-s * 0.8, -s * 0.55, s * 1.6, s * 1.1, s * 0.45), gumpal(0, 0, s * 0.85, s * 0.85, 40 + jenis, 0.3, 6)][jenis % 4];
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 1.1 + jenis) * 4}) scale(${p}) rotate(${Math.sin(t * 0.5 + jenis * 2) * 8})`}>
      <g transform={`translate(${-retak * s * 0.28} 0) rotate(${-retak * 14})`}><clipPath id={`pk${jenis}${Math.round(x)}`}><path d={`M${-s * 2} ${-s * 2}H0L${s * 0.16} ${-s * 0.2}L${-s * 0.14} ${s * 0.2}L${s * 0.05} ${s * 2}H${-s * 2}Z`} /></clipPath><g clipPath={`url(#pk${jenis}${Math.round(x)})`}><Organ d={d} x={0} y={0} r={s} w={w} S={[S[0] - x, S[1] - y]} terang /></g></g>
      <g transform={`translate(${retak * s * 0.28} ${retak * s * 0.12}) rotate(${retak * 18})`}><clipPath id={`pn${jenis}${Math.round(x)}`}><path d={`M${s * 2} ${-s * 2}H0L${s * 0.16} ${-s * 0.2}L${-s * 0.14} ${s * 0.2}L${s * 0.05} ${s * 2}H${s * 2}Z`} /></clipPath><g clipPath={`url(#pn${jenis}${Math.round(x)})`}><Organ d={d} x={0} y={0} r={s} w={w} S={[S[0] - x, S[1] - y]} terang /></g></g>
    </g>);
};

/** perakit protein: dua bagian membulat yang membuka-menutup (ribosom, C49) */
export const Perakit: React.FC<{ x: number; y: number; s: number; S: V2; t: number; kerja?: number; k?: number }> = ({ x, y, s, S, t, kerja = 1, k = 0 }) => {
  const w = pudar(["#4a1648", "#7c2c74", "#c05aa8", "#ffb4dc"], "#2c145c", k), g = (Math.sin(t * 6 + x) * 0.5 + 0.5) * s * 0.18 * kerja;
  return <g><Organ d={gumpal(x, y - s * 0.32 - g, s, s * 0.6, 21, 0.1, 8)} x={x} y={y - s * 0.32} r={s} w={w} S={S} /><Organ d={gumpal(x, y + s * 0.36 + g, s * 0.8, s * 0.42, 33, 0.1, 8)} x={x} y={y + s * 0.36} r={s * 0.8} w={w} S={S} /></g>;
};

/** inti sebagai ruang kendali yang menyala (perumpamaan C54); nyala 0..1 */
export const RuangInti: React.FC<{ x: number; y: number; r: number; S: V2; t: number; nyala?: number; children?: React.ReactNode }> = ({ x, y, r, S, t, nyala = 1, children }) => (
  <g>
    <Cahaya x={x} y={y} r={r * 1.7} c="#8a6cff" o={0.25 + nyala * 0.4} />
    <Organ d={gumpal(x, y, r, r * 0.96, 71, 0.03, 12, t)} x={x} y={y} r={r} w={W.inti} S={S} terang>
      <path d={bulat(x, y + r * 0.04, r * 0.76, r * 0.72)} fill="#120640" opacity={0.85} />
      <Cahaya x={x} y={y - r * 0.2} r={r * 0.85} c="#b8a4ff" o={0.25 + nyala * 0.55} />
      {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 6.283; return <circle key={i} cx={x + Math.cos(a) * r * 0.88} cy={y + Math.sin(a) * r * 0.85} r={r * 0.035} fill={(Math.sin(t * 3 + i * 1.7) > -0.4 ? 1 : 0.35) * nyala > 0.5 ? "#ffe24a" : "#4a34a0"} />; })}
      {children}
    </Organ>
  </g>);

/** kantong udara paru dengan dinding tipis (C45) */
export const KantongParu: React.FC<{ x: number; y: number; r: number; S: V2; t: number; fase?: number }> = ({ x, y, r, S, t, fase = 0 }) => {
  const k = 1 + Math.sin(t * 1.5 + fase) * 0.035;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
      <Organ d={gumpal(x, y, r, r * 0.95, 90 + Math.round(fase * 7), 0.07, 10)} x={x} y={y} r={r} w={["#6a2458", "#b04a7c", "#e884a0", "#ffd0c8"]} S={S}>
        <path d={gumpal(x, y, r * 0.84, r * 0.8, 91 + Math.round(fase * 7), 0.07, 10)} fill="#451a58" />
        <Cahaya x={x - r * 0.15} y={y - r * 0.2} r={r * 0.9} c="#cfeaff" o={0.5} />
        {Array.from({ length: 9 }, (_, i) => <Butiran key={i} x={x + Math.cos(i * 2.4 + t * 0.6) * r * (0.2 + (i % 4) * 0.13)} y={y + Math.sin(i * 2.4 + t * 0.5) * r * (0.2 + (i % 4) * 0.13)} r={r * 0.035} />)}
      </Organ>
    </g>);
};

/** serat otot bergaris yang memendek dan mengendur (C46) */
export const SeratOtot: React.FC<{ y: number; h: number; S: V2; t: number; kuat?: number; x0?: number; x1?: number; terang?: number }> = ({ y, h, S, t, kuat = 1, x0 = -160, x1 = 2080, terang = 0 }) => {
  const k = Math.max(0, Math.sin(t * 2.6)) * kuat, hh = h * (1 + k * 0.1), L = x1 - x0, n = 3, th = hh / n;
  return (
    <g>
      {[0, 1, 2].map((j) => { const cy = y - hh / 2 + th * (j + 0.5) + Math.sin(j * 2.3 + x0) * th * 0.1, a = x0 + Math.abs(Math.sin(j * 3.1 + y)) * L * 0.05, b = x1 - Math.abs(Math.cos(j * 1.7 + y)) * L * 0.05, w = th * (0.57 + 0.05 * Math.sin(j + y));
        const d = `M${a} ${cy}C${a} ${cy - w * 0.9} ${a + L * 0.1} ${cy - w} ${a + L * 0.3} ${cy - w * (1 + k * 0.12)}S${b - L * 0.2} ${cy - w * 0.72} ${b - L * 0.08} ${cy - w * 0.82}S${b} ${cy - w * 0.5} ${b} ${cy}C${b} ${cy + w * 0.7} ${b - L * 0.1} ${cy + w * 0.9} ${b - L * 0.3} ${cy + w * (1 + k * 0.1)}S${a + L * 0.2} ${cy + w * 0.78} ${a + L * 0.08} ${cy + w * 0.9}S${a} ${cy + w * 0.6} ${a} ${cy}Z`;
        return <Organ key={j} d={d} x={(a + b) / 2} y={cy} r={w * 0.9} w={j % 2 ? ["#4c0a24", "#8a1a38", "#c23a4a", "#f87c60"] : ["#42061e", "#7c1232", "#b02a44", "#ee6c58"]} S={S} terang>
          {Array.from({ length: Math.max(4, Math.round(L / 150)) }, (_, i, ) => { const m = Math.max(4, Math.round(L / 150)), x = a + ((i + 0.5 + 0.2 * Math.sin(i * 5 + j)) / m) * (b - a) + k * 14 * Math.sin(i), q = th * 0.13; return <path key={i} d={`M${x} ${cy - w}q${q * 2} ${w} 0 ${w * 2}q${-q * 0.6} ${-w} 0 ${-w * 2}Z`} fill="#5c0a28" opacity={0.3} />; })}
          {Array.from({ length: Math.max(2, Math.round(L / 520)) }, (_, i) => { const m = Math.max(2, Math.round(L / 520)), x = a + ((i + 0.35 + 0.3 * ((i + j) % 2)) / m) * (b - a), yy = cy + (i % 2 ? 1 : -1) * w * 0.52; return <path key={`n${i}`} d={bulat(x, yy, th * 0.36, th * 0.1)} fill="#6a3ab0" opacity={0.85} />; })}
        </Organ>; })}
      {terang > 0 && <Cahaya x={960} y={y} r={700} c="#ffb060" o={terang * 0.45} />}
    </g>);
};

/** jantung terpotong: dua serambi, dua bilik gelap bersekat, pembuluh besar di atas (C12); tidak pernah biru */
export const Jantung: React.FC<{ x: number; y: number; r: number; S: V2; remas: number }> = ({ x, y, r, S, remas }) => {
  const k = 1 - remas * 0.1, w: Warna = ["#4a0620", "#8a1036", "#c8304e", "#ff8a6c"], vena: Warna = ["#24061e", "#481038", "#74204e", "#c06478"];
  const L: V2 = [S[0] - x, S[1] - y];
  const badan = "M-8 -52C30 -92 106 -84 114 -24C122 46 48 98 -40 122C-92 94 -122 34 -114 -28C-106 -86 -44 -94 -8 -52Z";
  const pipa = (d: string, lw: number, wn: Warna) => <g><path d={d} fill="none" stroke={wn[0]} strokeWidth={lw} strokeLinecap="round" /><path d={d} fill="none" stroke={wn[2]} strokeWidth={lw * 0.72} strokeLinecap="round" transform="translate(-2 -3)" /><path d={d} fill="none" stroke={wn[3]} strokeWidth={lw * 0.16} strokeLinecap="round" transform="translate(-6 -8)" opacity={0.7} /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
      <Cahaya x={0} y={0} r={190} c="#ff5a6a" o={0.28 + remas * 0.2} />
      {pipa("M-70 -50C-82 -92 -76 -112 -74 -136", 34, vena)}
      {pipa("M-70 66C-86 104 -92 120 -96 146", 30, vena)}
      {pipa("M4 -54C-2 -118 40 -138 66 -112C80 -96 82 -80 82 -62", 40, w)}
      {pipa("M6 -118L2 -146", 15, w)}{pipa("M32 -128L38 -150", 15, w)}
      {pipa("M-26 -50C-24 -86 4 -92 28 -84C58 -74 98 -80 128 -72", 30, vena)}
      <g transform={`scale(${k})`}>
        <Organ d={badan} x={0} y={8} r={104} w={w} S={[L[0] * 100 / r, L[1] * 100 / r]} terang>
          <path d={`M-6 -24C-22 -52 -70 -52 -82 -16C-90 22 -70 60 -42 ${86 - remas * 10}C-20 62 -8 28 -6 -24Z`} fill="#34021a" />
          <path d={`M14 -22C34 -50 80 -46 84 -8C86 30 48 62 -2 ${82 - remas * 10}C16 52 20 22 14 -22Z`} fill="#34021a" />
          <path d="M-74 -30C-52 -18 -34 -20 -18 -32C-30 -10 -54 -6 -74 -14Z" fill={w[3]} opacity={0.9} />
          <path d="M26 -30C44 -18 62 -20 76 -30C68 -8 42 -6 26 -16Z" fill={w[3]} opacity={0.9} />
        </Organ>
        <path d={sabit(0, 12, 96, 90, -168, -112, 0.06)} fill="#ffdcc4" opacity={0.8} />
      </g>
    </g>);
};

/** jalinan rangka protein lentur di bawah membran (C09), disederhanakan menjadi simpul heksagon */
export const JaringRangka: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 1 }) => {
  const titik: V2[] = [];
  for (let j = -4; j <= 4; j++) for (let i = -6; i <= 6; i++) { const u = (i + (j % 2) * 0.5) / 6.4, v = j / 4.6; if (u * u + v * v < 0.88) titik.push([x + u * rx, y + v * ry]); }
  return <g opacity={o * 0.9}>{titik.map(([a, b], i) => titik.slice(i + 1).filter(([c, d]) => Math.hypot((c - a) / rx, (d - b) / ry) < 0.27).map(([c, d], j) => { const jauh = 1 - Math.min(1, Math.hypot((a - x) / rx, (b - y) / ry)); return <g key={`${i}-${j}`}>{garis(`M${f(a)} ${f(b)}Q${f((a + c) / 2 + 7)} ${f((b + d) / 2 - 7)} ${f(c)} ${f(d)}`, "#ffb49a", 3.5, 0.2 + jauh * 0.45)}</g>; }))}{titik.map(([a, b], i) => <circle key={`t${i}`} cx={a} cy={b} r={6} fill="#ffdcc0" opacity={0.35 + 0.5 * (1 - Math.min(1, Math.hypot((a - x) / rx, (b - y) / ry)))} />)}</g>;
};

/** burung kecil bertengger (pembanding C30, C41) */
export const Burung: React.FC<{ x: number; y: number; s: number; S: V2; t: number }> = ({ x, y, s, S, t }) => {
  const hop = Math.max(0, Math.sin(t * 2.1)) ** 6 * s * 0.18, w: Warna = ["#0a3a5c", "#10648a", "#1ea6c4", "#a8f0e0"], dada: Warna = ["#8a3410", "#d06418", "#ffa032", "#ffe090"], L: V2 = [S[0] - x, S[1] - y];
  return (
    <g transform={`translate(${x} ${y - hop})`}>
      <Organ d={`M${-s * 0.5} ${-s * 0.2}Q${-s * 1.45} ${s * 0.12} ${-s * 1.5} ${s * 0.44}Q${-s * 0.9} ${s * 0.2} ${-s * 0.3} ${s * 0.3}Z`} x={-s} y={s * 0.2} r={s * 0.5} w={w} S={L} />
      <Organ d={gumpal(0, 0, s * 0.74, s * 0.6, 12, 0.04, 10)} x={0} y={0} r={s * 0.7} w={w} S={L} terang><path d={gumpal(s * 0.22, s * 0.26, s * 0.5, s * 0.36, 4, 0.05)} fill={dada[2]} /></Organ>
      <Organ d={bulat(s * 0.52, -s * 0.55, s * 0.38)} x={s * 0.52} y={-s * 0.55} r={s * 0.38} w={w} S={L} terang />
      <path d={`M${s * 0.84} ${-s * 0.62}L${s * 1.2} ${-s * 0.5}L${s * 0.84} ${-s * 0.4}Z`} fill={dada[2]} />
      <circle cx={s * 0.63} cy={-s * 0.62} r={s * 0.085} fill="#0a0426" /><circle cx={s * 0.65} cy={-s * 0.645} r={s * 0.03} fill="#fff" />
      <g transform={`rotate(${Math.sin(t * 9) * (hop > 2 ? 16 : 0)} ${-s * 0.1} ${-s * 0.1})`}><Organ d={`M${-s * 0.34} ${-s * 0.14}Q${s * 0.14} ${-s * 0.34} ${s * 0.3} ${s * 0.04}Q${-s * 0.24} ${s * 0.4} ${-s * 0.76} ${s * 0.2}Z`} x={-s * 0.2} y={0} r={s * 0.45} w={[w[0], w[0], w[1], w[2]]} S={L} /></g>
      {[-0.12, 0.26].map((a) => <path key={a} d={kotak(s * a, s * 0.54 - hop * 0, s * 0.07, s * 0.24, 4)} fill={dada[1]} />)}
    </g>);
};

/** sel darah merah burung: lonjong, berinti (C30, C41); hbInti 0..1 menaruh hemoglobin di inti (dugaan, C32) */
export const SelBurung: React.FC<{ x: number; y: number; r: number; S: V2; t: number; rot?: number; seed?: number; hbInti?: number }> = ({ x, y, r, S, t, rot = 0, seed = 1, hbInti = 0 }) => {
  const dy = Math.sin(t * 0.8 + seed) * r * 0.05, L: V2 = [S[0] - x, S[1] - y];
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${rot})`}>
      <Organ d={bulat(0, 0, r, r * 0.62)} x={0} y={0} r={r * 0.75} w={DARAH} S={L} terang>
        <Organ d={bulat(0, 0, r * 0.42, r * 0.25)} x={0} y={0} r={r * 0.3} w={W.inti} S={L}>
          {hbInti > 0 && [0, 1, 2, 3].map((i) => <circle key={i} cx={(i - 1.5) * r * 0.16} cy={(i % 2 ? 1 : -1) * r * 0.07} r={r * 0.055 * clamp(hbInti * 4 - i)} fill="#ff5a6e" />)}
        </Organ>
      </Organ>
      <path d={sabit(0, 0, r * 0.82, r * 0.5, -136, -78, 0.08)} fill="#ffdcc4" opacity={0.85} />
    </g>);
};

/** siluet kelompok hewan untuk rak perbandingan */
export const Hewan: React.FC<{ x: number; y: number; jenis: "burung" | "kadal" | "katak" | "ikan" | "mamalia"; s?: number }> = ({ x, y, jenis, s = 1 }) => {
  const d = {
    burung: "M-70 6Q-96 -4 -104 -24Q-76 -12 -50 -22Q-26 -56 18 -50Q22 -84 52 -82Q74 -78 76 -62L98 -56L76 -48Q78 -4 32 22Q-8 40 -44 26ZM-8 28h10v34h-10zM22 24h10v38h-10z",
    kadal: "M-112 36Q-70 14 -44 6Q-52 -18 -78 -22L-70 -32Q-40 -28 -30 -6Q6 -22 44 -14Q46 -34 76 -40L72 -28Q60 -22 60 -10Q92 -24 108 -8Q104 8 76 8Q74 28 96 40L82 46Q60 34 52 14Q18 22 -14 20Q-18 40 -40 48L-46 38Q-30 30 -30 22Q-72 34 -112 36Z",
    katak: "M-84 52Q-92 34 -64 28Q-66 -18 -30 -32Q-34 -60 -10 -58Q6 -56 8 -40Q22 -44 34 -40Q40 -60 60 -52Q74 -40 62 -24Q92 -2 70 30Q98 36 88 54L44 54Q52 40 36 34Q8 50 -24 36Q-40 44 -34 54Z",
    ikan: "M-100 -34Q-72 -16 -58 -6Q-26 -48 30 -42Q82 -34 104 0Q82 34 30 42Q-26 48 -58 8Q-72 18 -100 36Q-86 0 -100 -34Z",
    mamalia: "M-8 -78a20 20 0 1 1 0.1 0ZM-34 -34Q-8 -52 20 -34Q40 -4 34 22L20 20L16 -8L16 62L2 62L0 22L-8 22L-10 62L-24 62L-26 -8L-30 20L-46 22Q-52 -6 -34 -34Z",
  }[jenis];
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={d} fill="#b49ce8" /><path d={d} fill="#4a2c86" transform="translate(5 5) scale(0.93)" opacity={0.65} />{jenis !== "mamalia" && jenis !== "burung" && <circle cx={jenis === "ikan" ? 62 : jenis === "katak" ? 48 : 66} cy={jenis === "ikan" ? -10 : jenis === "katak" ? -42 : -26} r={6} fill="#12062e" />}</g>;
};

/** alas batu bertebal (T15), dengan kain penutup tutup 0..1 untuk dugaan yang belum dibuktikan */
export const Alas: React.FC<{ x: number; y: number; w: number; S: V2; tutup?: number; tinggi?: number; t?: number }> = ({ x, y, w, S, tutup = 0, tinggi = 150, t = 0 }) => {
  const batu: Warna = ["#2a1454", "#4a2c7c", "#7a56a8", "#d8b0d8"];
  return (
    <g>
      <ellipse cx={x} cy={y + tinggi + 18} rx={w * 0.72} ry={w * 0.12} fill="#06021a" opacity={0.5} />
      <Organ d={kotak(x - w * 0.42, y, w * 0.84, tinggi, 26)} x={x} y={y + tinggi / 2} r={w * 0.42} w={batu} S={S} />
      <Organ d={bulat(x, y, w / 2, w * 0.11)} x={x} y={y} r={w * 0.3} w={batu} S={S} terang />
      {tutup > 0 && <g opacity={clamp(tutup * 1.5)} transform={`translate(0 ${(1 - tutup) * -120})`}><Organ d={`M${x - w * 0.5} ${y + 26}Q${x - w * 0.46} ${y - 210} ${x} ${y - 236}Q${x + w * 0.46} ${y - 210} ${x + w * 0.5} ${y + 26}Q${x + w * 0.34} ${y + 58 + Math.sin(t * 2) * 7} ${x + w * 0.18} ${y + 30}Q${x} ${y + 62} ${x - w * 0.18} ${y + 30}Q${x - w * 0.34} ${y + 60 - Math.sin(t * 2.3) * 7} ${x - w * 0.5} ${y + 26}Z`} x={x} y={y - 90} r={w * 0.45} w={["#38104e", "#6c2878", "#a8529c", "#ffb0b0"]} S={S}><path d={tirus([-30, 100], [-w * 0.2, 240], 30, 6)} transform={`translate(${x} ${y - 215})`} fill="#4c1a60" /><path d={tirus([24, 110], [w * 0.24, 235], 26, 6)} transform={`translate(${x} ${y - 215})`} fill="#4c1a60" /></Organ></g>}
    </g>);
};

/** timbangan batu dua piring; isi 0..1 (perumpamaan C32) */
export const Timbangan: React.FC<{ x: number; y: number; S: V2; t: number; isi: number }> = ({ x, y, S, t, isi }) => {
  const batu: Warna = ["#2a1454", "#4a2c7c", "#7a56a8", "#d8b0d8"], miring = Math.sin(t * 2.4) * 4 * (1 - isi);
  return (
    <g>
      <Organ d={`M${x - 40} ${y}L${x + 40} ${y}L${x + 90} ${y + 300}L${x - 90} ${y + 300}Z`} x={x} y={y + 150} r={80} w={batu} S={S} />
      <g transform={`rotate(${miring} ${x} ${y})`}>
        <Organ d={kotak(x - 520, y - 26, 1040, 52, 26)} x={x} y={y} r={60} w={batu} S={S} terang />
        {[-1, 1].map((d) => <g key={d}>
          <Organ d={bulat(x + d * 450, y - 36, 190, 46)} x={x + d * 450} y={y - 36} r={100} w={batu} S={S} terang />
          {Array.from({ length: Math.floor(isi * (d < 0 ? 15 : 14)) }, (_, i) => <Hemoglobin key={i} x={x + d * 450 - 128 + (i % 5) * 64 + (Math.floor(i / 5) % 2) * 20} y={y - 76 - Math.floor(i / 5) * 56} s={30} S={S} t={t} seed={i + (d > 0 ? 40 : 0)} />)}
        </g>)}
      </g>
      <g transform={`translate(${x - 450} ${y + 100})`}><Hewan x={0} y={0} jenis="burung" /></g><g transform={`translate(${x + 450} ${y + 100})`}><Hewan x={0} y={0} jenis="mamalia" /></g>
    </g>);
};

/** cincin hari di tanah: pasak menyala sampai penanda (perumpamaan C25, C42) */
export const CincinHari: React.FC<{ x: number; y: number; rx: number; ry: number; n: number; p: number; t: number }> = ({ x, y, rx, ry, n, p, t }) => (
  <g>
    {Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2, on = i / n <= p, px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry, h = 34 + Math.sin(a) * 10;
      return <g key={i}><ellipse cx={px} cy={py + 4} rx={13} ry={6} fill="#07021c" opacity={0.5} /><path d={kotak(px - 8, py - h, 16, h, 8)} fill={on ? "#ffd23f" : "#4c347c"} />{on && <circle cx={px} cy={py - h} r={22} fill="#ffe24a" opacity={0.18 + Math.sin(t * 4 + i) * 0.05} />}<circle cx={px} cy={py - h + 6} r={5} fill={on ? "#fff6c8" : "#7c62ac"} /></g>; })}
  </g>);

/** coretan tolak pada tebakan yang salah (metaphor) */
export const Coret: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => p <= 0 ? null : (
  <g>{garis(`M${x - r} ${y + r * 0.7}L${x - r + 2 * r * p} ${y + r * 0.7 - 1.4 * r * p}`, "#ff4f6e", r * 0.16)}</g>);

/** angka besar penghitung */
export const Angka: React.FC<{ x: number; y: number; teks: string; s?: number; p?: number; c?: string }> = ({ x, y, teks, s = 92, p = 1, c = "#fff" }) => (
  <g transform={`translate(${x} ${y}) scale(${p})`}><text textAnchor="middle" fontFamily={SANS_} fontWeight={800} fontSize={s} fill="#0a0426" opacity={0.55} x={5} y={6}>{teks}</text><text textAnchor="middle" fontFamily={SANS_} fontWeight={800} fontSize={s} fill={c}>{teks}</text></g>);

/** tulang paha sederhana: batang dengan dua ujung gemuk, bagian ujung terbuka memperlihatkan spons (C43) */
export const TulangUtuh: React.FC<{ x: number; y: number; s: number; S: V2; buka: number; children?: React.ReactNode }> = ({ x, y, s, S, buka, children }) => {
  const d = "M-120 -440C-40 -520 130 -500 150 -400C168 -320 90 -290 80 -200C66 -60 66 120 90 240C108 330 190 330 176 420C160 520 30 500 0 450C-40 506 -170 500 -176 408C-182 316 -96 320 -86 236C-66 100 -66 -80 -80 -214C-94 -300 -190 -296 -184 -380C-180 -430 -150 -448 -120 -440Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Organ d={d} x={0} y={0} r={150} w={["#4c2c44", "#9a7060", "#e0bc98", "#fff2d0"]} S={[(S[0] - x) / s, (S[1] - y) / s]} terang />
      {buka > 0 && <g opacity={buka}><clipPath id="tu"><path d="M-130 -420C-30 -480 120 -470 128 -390C134 -310 50 -270 40 -190C30 -100 -30 -100 -42 -190C-54 -280 -150 -290 -152 -370C-154 -400 -146 -414 -130 -420Z" /></clipPath><g clipPath="url(#tu)"><rect x={-220} y={-520} width={440} height={460} fill="#5c0a2c" />{children}{Array.from({ length: 60 }, (_, i) => <path key={i} d={gumpal(-150 + R(i, 3) * 300, -470 + R(i, 4) * 360, 14 + R(i, 5) * 22, 10 + R(i, 6) * 14, i, 0.3, 6)} fill={i % 4 === 0 ? "#b02048" : "#e8ccaa"} opacity={0.92} />)}</g></g>}
    </g>);
};

/** organ sebagai bukit: hati lebar dan limpa berbentuk kacang (tengara, C27, C44) */
export const OrganBukit: React.FC<{ x: number; y: number; s: number; jenis: "hati" | "limpa"; S: V2; t: number }> = ({ x, y, s, jenis, S, t }) => {
  const d = jenis === "hati" ? "M-330 90C-340 -60 -210 -170 -20 -180C180 -190 330 -110 336 -20C340 50 250 70 150 66C60 64 10 150 -110 160C-220 168 -322 160 -330 90Z" : "M-190 30C-210 -110 -60 -180 70 -150C200 -120 220 20 160 100C110 164 20 130 -6 76C-40 20 -86 80 -140 100C-176 112 -186 76 -190 30Z";
  const w: Warna = jenis === "hati" ? ["#3c0e1c", "#702030", "#a83c3c", "#f08a64"] : ["#220420", "#4a0c38", "#84184c", "#e0607c"];
  return <g transform={`translate(${x} ${y}) scale(${s * (1 + Math.sin(t * 1.2 + x) * 0.006)})`}><Organ d={d} x={0} y={0} r={190} w={w} S={[(S[0] - x) / s, (S[1] - y) / s]} terang>{Array.from({ length: 30 }, (_, i) => <path key={i} d={gumpal(-300 + R(i, 7) * 600, -150 + R(i, 8) * 290, 8 + R(i, 9) * 18, 6 + R(i, 10) * 10, i, 0.3, 6)} fill={w[0]} opacity={0.45} />)}</Organ></g>;
};

export { Buram, Cahaya, Organ, W, bulat, garis, gumpal, mix, pop, pudar, sabit, seg, tirus };

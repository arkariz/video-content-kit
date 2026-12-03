// Render sinematik T07 (STYLE.md T07, REFERENSI-GAYA.md T21-T28): cahaya pusat emas, bayangan ungu-biru,
// garis tepi sewarna, bloom, tabung dan membran penuntun. Semua fungsi dari t (deterministik).
import React from "react";
import { R, lerpColor } from "@r3";
import { V2, useSid } from "@r3/art";
import { bulat, garis, gumpal, tirus } from "./dunia";

export type Warna = [string, string, string, string]; // dalam, bayang, dasar, sorot
export const W = {
  koral: ["#33052f", "#9a1250", "#f2485a", "#ffc866"] as Warna,
  inti: ["#0f0640", "#33189e", "#7253ff", "#b6f1ff"] as Warna,
  toska: ["#042038", "#047a80", "#17d6bc", "#e6ffa0"] as Warna,
  zamrud: ["#032a30", "#087a56", "#2fdc78", "#fbff8a"] as Warna,
  magenta: ["#22043a", "#6e0f74", "#dc3796", "#ffb978"] as Warna,
  nila: ["#080522", "#1b1156", "#46309c", "#ffae62"] as Warna,
  sian: ["#041a40", "#0862a0", "#18c2ee", "#d4fff0"] as Warna,
  anggur: ["#16031c", "#450a38", "#8e1a52", "#ff8a5e"] as Warna,
};
const f = (n: number) => n.toFixed(1);
const arahKe = (x: number, y: number, S: V2): V2 => { const dx = S[0] - x, dy = S[1] - y, l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
export const pudar = (w: Warna, c: string, k: number): Warna => w.map((v) => lerpColor(v, c, k)) as Warna;
export const Buram: React.FC<{ b: number; children: React.ReactNode; o?: number; layar?: boolean }> = ({ b, children, o = 1, layar }) => { const id = useSid(); return (
  <g opacity={o} style={layar ? { mixBlendMode: "screen" } : undefined}><defs><filter id={`b${id}`} x="-80%" y="-80%" width="260%" height="260%" filterUnits="objectBoundingBox"><feGaussianBlur stdDeviation={b} /></filter></defs><g filter={`url(#b${id})`}>{children}</g></g>); };
export const Cahaya: React.FC<{ x: number; y: number; r: number; c: string; o?: number; layar?: boolean }> = ({ x, y, r, c, o = 0.8, layar = true }) => { const id = useSid(); return (
  <g style={layar ? { mixBlendMode: "screen" } : undefined}><defs><radialGradient id={`c${id}`}><stop offset={0} stopColor={c} stopOpacity={o} /><stop offset={0.3} stopColor={c} stopOpacity={o * 0.55} /><stop offset={0.65} stopColor={c} stopOpacity={o * 0.16} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#c${id})`} /></g>); };

/**
 * Badan organik berlukis: gradien menuju sumber cahaya, bayangan dalam lembut, pantulan hangat,
 * garis tepi sewarna, rim terang di sisi cahaya dan rim dingin di sisi jauh (T25, T27).
 */
export const Organ: React.FC<{ d: string; x: number; y: number; r: number; w: Warna; S: V2; children?: React.ReactNode; tepi?: number; rim?: number; dingin?: string; op?: number; terang?: boolean }> = ({ d, x, y, r, w, S, children, tepi = 0.05, rim = 1, dingin = "#4fd8ff", op = 1, terang }) => {
  const id = useSid(), [lx, ly] = arahKe(x, y, S);
  const a: V2 = [x + lx * r, y + ly * r], b: V2 = [x - lx * r, y - ly * r];
  const g = (n: string, stops: [number, string, number][]) => <linearGradient id={`${n}${id}`} gradientUnits="userSpaceOnUse" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}>{stops.map(([o, c, q], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={q} />)}</linearGradient>;
  return (
    <g opacity={op}>
      <defs>
        <clipPath id={`k${id}`}><path d={d} /></clipPath>
        {g("i", terang ? [[0, "#ffe08a", 1], [0.14, w[3], 1], [0.42, w[2], 1], [0.74, w[1], 1], [1, w[0], 1]] : [[0, w[3], 1], [0.2, w[2], 1], [0.56, w[1], 1], [1, w[0], 1]])}
        {g("m", [[0, "#fff2c0", 1], [0.2, w[3], 0.95], [0.46, w[3], 0]])}
        {g("n", [[0.62, dingin, 0], [0.86, dingin, 0.75], [1, dingin, 0.95]])}
        <radialGradient id={`s${id}`} gradientUnits="userSpaceOnUse" cx={x - lx * r * 0.5} cy={y - ly * r * 0.5} r={r * 1.15}><stop offset={0} stopColor={w[0]} stopOpacity={terang ? 0.6 : 0.85} /><stop offset={0.55} stopColor={w[0]} stopOpacity={terang ? 0.18 : 0.35} /><stop offset={1} stopColor={w[0]} stopOpacity={0} /></radialGradient>
        <radialGradient id={`h${id}`} gradientUnits="userSpaceOnUse" cx={x + lx * r * 0.72} cy={y + ly * r * 0.72} r={r * 0.82}><stop offset={0} stopColor="#fff0b4" stopOpacity={0.9} /><stop offset={0.45} stopColor={w[3]} stopOpacity={0.45} /><stop offset={1} stopColor={w[3]} stopOpacity={0} /></radialGradient>
      </defs>
      <path d={d} fill={`url(#i${id})`} />
      <g clipPath={`url(#k${id})`}>
        <path d={d} fill={`url(#s${id})`} />
        {children}
        <path d={d} fill={`url(#h${id})`} style={{ mixBlendMode: "screen" }} opacity={(terang ? 1 : 0.75) * rim} />
        <path d={d} fill="none" stroke={`url(#m${id})`} strokeWidth={r * 0.17} opacity={0.75 * rim} />
        <path d={d} fill="none" stroke={`url(#n${id})`} strokeWidth={r * 0.1} opacity={0.8} />
      </g>
      {tepi > 0 && <path d={d} fill="none" stroke={w[0]} strokeWidth={r * tepi} strokeLinejoin="round" />}
      <path d={d} fill="none" stroke={`url(#m${id})`} strokeWidth={r * 0.028} opacity={rim} />
    </g>);
};

/** mitokondria berbentuk kacang dengan lipatan dalam */
export const Mito: React.FC<{ x: number; y: number; s: number; rot: number; S: V2; w?: Warna }> = ({ x, y, s, rot, S, w = W.zamrud }) => {
  const d = `M${-s} ${-s * 0.12}C${-s} ${-s * 0.62} ${-s * 0.42} ${-s * 0.6} 0 ${-s * 0.42}C${s * 0.45} ${-s * 0.64} ${s} ${-s * 0.46} ${s} ${s * 0.06}C${s} ${s * 0.58} ${s * 0.44} ${s * 0.62} 0 ${s * 0.46}C${-s * 0.46} ${s * 0.66} ${-s} ${s * 0.42} ${-s} ${-s * 0.12}Z`;
  const a = (-rot * Math.PI) / 180, dx = S[0] - x, dy = S[1] - y; // sumber dalam koordinat lokal
  const lok: V2 = [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)];
  return <g transform={`translate(${x} ${y}) rotate(${rot})`}><Organ d={d} x={0} y={0} r={s} w={w} S={lok} tepi={0.12}>{garis(`M${-s * 0.72} ${s * 0.06}l${s * 0.2} ${-s * 0.3}l${s * 0.18} ${s * 0.44}l${s * 0.22} ${-s * 0.46}l${s * 0.2} ${s * 0.46}l${s * 0.22} ${-s * 0.42}l${s * 0.18} ${s * 0.26}`, w[3], s * 0.11, 0.9)}</Organ></g>;
};

export type JenisSel = "inti" | "lemak" | "granul" | "lobus" | "cakram";
/** sel dengan siluet, membran berlapis, dan isi menurut jenisnya */
export const SelKaya: React.FC<{ x: number; y: number; r: number; jenis: JenisSel; w: Warna; S: V2; t: number; seed: number; rot?: number }> = ({ x, y, r, jenis, w, S, t, seed, rot = 0 }) => {
  const dy = Math.sin(t * (0.6 + R(seed, 2) * 0.5) + seed) * r * 0.07, Y = y + dy;
  const gy = jenis === "cakram" ? 0.66 : jenis === "lemak" ? 0.96 : 0.9;
  const d = gumpal(x, Y, r, r * gy, seed, jenis === "granul" ? 0.12 : jenis === "lobus" ? 0.13 : 0.045, jenis === "lobus" ? 11 : jenis === "granul" ? 8 : 9, t);
  const n = Math.round(Math.min(40, Math.max(14, r * 0.22)));
  return (
    <g transform={rot ? `rotate(${rot} ${x} ${Y})` : undefined}>
      <Organ d={d} x={x} y={Y} r={r} w={w} S={S} tepi={0.055}>
        {/* membran dalam bergerigi: deret kepala lipid (T27) */}
        {jenis !== "cakram" && Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283; return <circle key={i} cx={x + Math.cos(a) * r * 0.86} cy={Y + Math.sin(a) * r * gy * 0.86} r={r * 0.032} fill={w[3]} opacity={0.22 + R(seed + i, 5) * 0.3} />; })}
        {jenis !== "cakram" && garis(bulat(x, Y, r * 0.8, r * gy * 0.8), w[0], r * 0.022, 0.55)}
        {jenis === "inti" && <>
          <Organ d={gumpal(x - r * 0.16, Y + r * 0.1, r * 0.45, r * 0.42, seed + 7, 0.05, 8, t)} x={x - r * 0.16} y={Y + r * 0.1} r={r * 0.45} w={W.inti} S={S} tepi={0.1}>{Array.from({ length: 7 }, (_, i) => <path key={i} d={gumpal(x - r * 0.16 + (R(seed + i, 8) - 0.5) * r * 0.62, Y + r * 0.1 + (R(seed + i, 9) - 0.5) * r * 0.56, r * 0.09, r * 0.065, i + seed, 0.25, 6)} fill={W.inti[0]} opacity={0.85} />)}</Organ>
          <Mito x={x + r * 0.42} y={Y - r * 0.2} s={r * 0.17} rot={40 + R(seed, 4) * 60} S={S} w={W.magenta} /><Mito x={x + r * 0.2} y={Y + r * 0.5} s={r * 0.14} rot={-25} S={S} />
          {[0, 1, 2].map((i) => <g key={i}>{garis(`M${x + r * (0.06 + i * 0.09)} ${Y - r * (0.5 - i * 0.04)}q${r * 0.3} ${r * (0.16 + i * 0.05)} ${r * (0.22 - i * 0.03)} ${r * (0.52 - i * 0.05)}`, w[3], r * 0.03, 0.55)}</g>)}
        </>}
        {jenis === "lemak" && <>
          <Organ d={gumpal(x + r * 0.07, Y - r * 0.05, r * 0.68, r * 0.64, seed + 3, 0.03, 9)} x={x + r * 0.07} y={Y - r * 0.05} r={r * 0.68} w={pudar(W.nila, "#b0508a", 0.35)} S={S} tepi={0.035} />
          <path d={gumpal(x - r * 0.68, Y + r * 0.34, r * 0.2, r * 0.13, seed + 9, 0.1, 7)} fill={W.inti[2]} stroke={W.inti[0]} strokeWidth={r * 0.03} />
        </>}
        {jenis === "granul" && Array.from({ length: 24 }, (_, i) => { const a = i * 2.4, q = r * Math.sqrt((i + 1) / 28) * 0.74, k = r * (0.05 + R(seed + i, 6) * 0.07); return <g key={i}><circle cx={x + Math.cos(a) * q} cy={Y + Math.sin(a) * q} r={k} fill={i % 3 ? w[0] : W.zamrud[2]} /><circle cx={x + Math.cos(a) * q + k * 0.25} cy={Y + Math.sin(a) * q - k * 0.3} r={k * 0.42} fill={i % 3 ? w[2] : W.zamrud[3]} /></g>; })}
        {jenis === "lobus" && <>
          {garis(`M${x - r * 0.42} ${Y + r * 0.1}C${x - r * 0.3} ${Y - r * 0.55} ${x + r * 0.45} ${Y - r * 0.42} ${x + r * 0.34} ${Y + r * 0.26}`, W.inti[1], r * 0.12)}
          {[[-0.42, 0.14, 0.22], [-0.12, -0.36, 0.2], [0.34, -0.14, 0.23], [0.3, 0.3, 0.18]].map(([a, b, k], i) => <Organ key={i} d={gumpal(x + a * r, Y + b * r, k * r, k * r * 0.88, seed + i * 5, 0.08, 7, t)} x={x + a * r} y={Y + b * r} r={k * r} w={W.inti} S={S} tepi={0.12} />)}
        </>}
        {jenis === "cakram" && <>
          <path d={bulat(x, Y, r * 0.56, r * gy * 0.5)} fill={w[1]} opacity={0.7} /><path d={bulat(x + r * 0.05, Y + r * 0.04, r * 0.4, r * gy * 0.34)} fill={w[2]} opacity={0.8} />
        </>}
        {Array.from({ length: jenis === "cakram" ? 10 : 18 }, (_, i) => { const a = R(seed + i, 21) * 6.283, q = r * (0.45 + R(seed + i, 22) * 0.45), k = r * (0.012 + R(seed + i, 23) * 0.025); return <circle key={i} cx={x + Math.cos(a) * q} cy={Y + Math.sin(a) * q * gy} r={k} fill={i % 2 ? w[3] : w[0]} opacity={0.65} />; })}
      </Organ>
    </g>);
};

type Bz = [V2, V2, V2, V2];
const titik = ([a, b, c, d]: Bz, q: number): [number, number, number, number] => { const v = 1 - q;
  const x = v ** 3 * a[0] + 3 * v * v * q * b[0] + 3 * v * q * q * c[0] + q ** 3 * d[0], y = v ** 3 * a[1] + 3 * v * v * q * b[1] + 3 * v * q * q * c[1] + q ** 3 * d[1];
  const dx = 3 * v * v * (b[0] - a[0]) + 6 * v * q * (c[0] - b[0]) + 3 * q * q * (d[0] - c[0]), dy = 3 * v * v * (b[1] - a[1]) + 6 * v * q * (c[1] - b[1]) + 3 * q * q * (d[1] - c[1]), l = Math.hypot(dx, dy) || 1;
  return [x, y, -dy / l, dx / l]; };
const pita = (p: Bz, w: (q: number) => number, geser = 0, n = 36) => { const a: string[] = [], b: string[] = [];
  for (let i = 0; i <= n; i++) { const q = i / n, [x, y, nx, ny] = titik(p, q), h = w(q) / 2, g = geser * h;
    a.push(`${f(x + nx * (g + h))} ${f(y + ny * (g + h))}`); b.unshift(`${f(x + nx * (g - h))} ${f(y + ny * (g - h))}`); }
  return `M${a.join("L")}L${b.join("L")}Z`; };

/** tabung organik meruncing (pembuluh, cabang) dengan cincin segmen, jendela isi, dan sorot dari sumber (T28) */
export const Tabung: React.FC<{ p: Bz; w0: number; w1: number; w: Warna; S: V2; t: number; seed: number; isi?: boolean; cincin?: number }> = ({ p, w0, w1, w: c, S, t, seed, isi, cincin = 11 }) => {
  const lebar = (q: number) => (w0 + (w1 - w0) * q) * (1 + Math.sin(q * 23 + seed) * 0.055 + Math.sin(q * 9 + seed * 3) * 0.05);
  const [mx, my, nx, ny] = titik(p, 0.5), sisi = (S[0] - mx) * nx + (S[1] - my) * ny > 0 ? 1 : -1;
  const luar = pita(p, lebar);
  return (
    <g>
      <g transform={`translate(${-sisi * nx * 18} ${-sisi * ny * 18})`}><path d={luar} fill="#05021a" opacity={0.45} /></g>
      <path d={luar} fill={c[0]} />
      <path d={pita(p, (q) => lebar(q) * 0.88, sisi * 0.1)} fill={c[1]} />
      <path d={pita(p, (q) => lebar(q) * 0.52, sisi * 0.6)} fill={c[2]} />
      <Buram b={Math.max(3, w0 * 0.035)}><path d={pita(p, (q) => lebar(q) * 0.16, sisi * 2.9)} fill={c[3]} opacity={0.9} /></Buram>
      <path d={pita(p, (q) => lebar(q) * 0.035, sisi * 25)} fill="#fff0bc" opacity={0.85} />
      <path d={pita(p, (q) => lebar(q) * 0.05, -sisi * 15)} fill="#4fd8ff" opacity={0.55} />
      {isi && <>
        <path d={pita(p, (q) => lebar(q) * 0.42, -sisi * 0.1)} fill="#12021c" opacity={0.82} />
        {Array.from({ length: 11 }, (_, i) => { const q = (i / 11 + t * 0.045 + R(seed + i, 4) * 0.05) % 1, [x, y] = titik(p, q), r = lebar(q) * 0.17; return <SelKaya key={i} x={x - sisi * nx * lebar(q) * 0.05} y={y - sisi * ny * lebar(q) * 0.05} r={r} jenis="cakram" w={W.koral} S={S} t={t} seed={seed + i} rot={R(seed + i, 6) * 180} />; })}
      </>}
      {Array.from({ length: cincin }, (_, i) => { const q = (i + 0.7) / (cincin + 0.6), [x, y, ax, ay] = titik(p, q), h = lebar(q) * 0.47, tx = ay, ty = -ax, k = h * 0.34;
        const d = `M${f(x + ax * h)} ${f(y + ay * h)}Q${f(x + tx * k)} ${f(y + ty * k)} ${f(x - ax * h)} ${f(y - ay * h)}`;
        return <g key={i}>{garis(d, c[0], lebar(q) * 0.045, 0.75)}<g transform={`translate(${f(-tx * lebar(q) * 0.04)} ${f(-ty * lebar(q) * 0.04)})`}>{garis(d, c[3], lebar(q) * 0.016, 0.55, `${h * 0.5} ${h * 0.35}`)}</g></g>; })}
      {Array.from({ length: Math.round(cincin * 2.4) }, (_, i) => { const q = R(seed + i, 12), [x, y, ax, ay] = titik(p, q), g = (R(seed + i, 13) - 0.5) * 0.82 * lebar(q), k = lebar(q) * (0.012 + R(seed + i, 14) * 0.026); return <g key={i}><circle cx={x + ax * g} cy={y + ay * g} r={k} fill={c[0]} opacity={0.8} /><circle cx={x + ax * g + sisi * ax * k * 0.4} cy={y + ay * g + sisi * ay * k * 0.4} r={k * 0.45} fill={c[3]} opacity={0.75} /></g>; })}
      <path d={luar} fill="none" stroke={c[0]} strokeWidth={Math.max(3, w0 * 0.028)} />
    </g>);
};

/** latar: ruang malam dengan inti cahaya emas di S, hamburan, dan sinar lebar (T25, T26) */
export const Langit: React.FC<{ S: V2; t: number; kuat?: number }> = ({ S, t, kuat = 1 }) => { const id = useSid(); return (
  <g>
    <defs>
      <radialGradient id={`l${id}`} gradientUnits="userSpaceOnUse" cx={S[0]} cy={S[1]} r={1450}>
        <stop offset={0} stopColor="#fff2b8" /><stop offset={0.06} stopColor="#ffc23a" /><stop offset={0.13} stopColor="#f25a22" /><stop offset={0.22} stopColor="#8e1a56" /><stop offset={0.34} stopColor="#36106a" /><stop offset={0.55} stopColor="#0f0b44" /><stop offset={1} stopColor="#03021a" />
      </radialGradient>
      <radialGradient id={`s${id}`} gradientUnits="userSpaceOnUse" cx={S[0]} cy={S[1]} r={1300}><stop offset={0} stopColor="#ffe6a0" stopOpacity={0.55} /><stop offset={0.4} stopColor="#ff8a4a" stopOpacity={0.18} /><stop offset={1} stopColor="#ff8a4a" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-1200} y={-700} width={4320} height={2480} fill={`url(#l${id})`} />
    <Buram b={14} layar o={kuat}>
      <g transform={`translate(${S[0]} ${S[1]}) rotate(${t * 1.4})`}>{Array.from({ length: 15 }, (_, i) => { const a = (i / 15) * 6.283 + R(i, 3) * 0.3, h = 0.025 + R(i, 4) * 0.085;
        return <path key={i} d={`M0 0L${f(Math.cos(a - h) * 1700)} ${f(Math.sin(a - h) * 1700)}L${f(Math.cos(a + h) * 1700)} ${f(Math.sin(a + h) * 1700)}Z`} fill="#ffd27a" opacity={0.07 + R(i, 5) * 0.16} />; })}</g>
    </Buram>
    <circle cx={S[0]} cy={S[1]} r={1300} fill={`url(#s${id})`} style={{ mixBlendMode: "screen" }} />
  </g>); };

/** jalinan rumit di kejauhan: serat dan balok berpori saling tersambung mengelilingi sumber */
export const Jalinan: React.FC<{ S: V2; seed: number; rMin: number; rMax: number; n: number; tebal: number; w: Warna; o?: number }> = ({ S, seed, rMin, rMax, n, tebal, w, o = 1 }) => {
  const simpul = Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283 * 2.0 + R(seed + i, 2) * 0.5, q = i % 2 ? rMin + R(seed + i, 3) * (rMax - rMin) * 0.45 : rMin + (0.45 + R(seed + i, 3) * 0.55) * (rMax - rMin); return [S[0] + Math.cos(a) * q * 1.35, S[1] + Math.sin(a) * q * 0.86]; });
  const sisi: [number, number][] = [];
  simpul.forEach((p, i) => { simpul.map((q, j) => [j, Math.hypot(p[0] - q[0], p[1] - q[1])]).filter(([j]) => j > i).sort((a, b) => a[1] - b[1]).slice(0, 2).forEach(([j, d]) => { if (d < (rMax - rMin) * 1.25) sisi.push([i, j]); }); });
  const jalur = sisi.map(([i, j], k) => { const p = simpul[i], q = simpul[j], mx = (p[0] + q[0]) / 2 + (R(seed + k, 7) - 0.5) * 150, my = (p[1] + q[1]) / 2 + (R(seed + k, 8) - 0.5) * 150; return { d: `M${f(p[0])} ${f(p[1])}Q${f(mx)} ${f(my)} ${f(q[0])} ${f(q[1])}`, k: tebal * (0.45 + R(seed + k, 9)), ke: arahKe(mx, my, S) }; });
  return (
    <g opacity={o}>
      {jalur.map((j, i) => <g key={i}>{garis(j.d, w[0], j.k)}<g transform={`translate(${f(j.ke[0] * j.k * 0.18)} ${f(j.ke[1] * j.k * 0.18)})`}>{garis(j.d, w[1], j.k * 0.62)}</g><g transform={`translate(${f(j.ke[0] * j.k * 0.38)} ${f(j.ke[1] * j.k * 0.38)})`}>{garis(j.d, w[3], j.k * 0.1, 0.8)}</g></g>)}
      {simpul.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={tebal * (0.5 + R(seed + i, 11) * 0.6)} fill={w[0]} /><circle cx={x + arahKe(x, y, S)[0] * tebal * 0.2} cy={y + arahKe(x, y, S)[1] * tebal * 0.2} r={tebal * 0.36} fill={w[1]} /><circle cx={x + arahKe(x, y, S)[0] * tebal * 0.34} cy={y + arahKe(x, y, S)[1] * tebal * 0.34} r={tebal * 0.12} fill={w[3]} /></g>)}
    </g>);
};

/** membran raksasa latar depan: lembaran melengkung bertepi deret kepala lipid dan lipatan dalam */
export const Membran: React.FC<{ p: Bz; tutup: string; w: Warna; S: V2; seed: number; t: number; butir?: number }> = ({ p, tutup, w, S, seed, t, butir = 30 }) => {
  const tepi = `M${p[0].join(" ")}C${p[1].join(" ")} ${p[2].join(" ")} ${p[3].join(" ")}`, d = tepi + tutup + "Z";
  const [mx, my] = titik(p, 0.5), L = arahKe(mx, my, S);
  return (
    <g>
      <Buram b={26} layar o={0.55}>{garis(tepi, w[3], 60)}</Buram>
      <path d={d} fill={w[0]} />
      {[1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${f(-L[0] * k * 62)} ${f(-L[1] * k * 62)})`}>{garis(tepi, lerpColor(w[1], w[0], k / 4.6), 46 - k * 6, 1)}<g transform="translate(0 -9)">{garis(tepi, w[2], 5, 0.5 - k * 0.08, `${60 + k * 30} ${50 + k * 22}`)}</g></g>)}
      {garis(tepi, w[0], 58)}{garis(tepi, w[1], 44)}
      {Array.from({ length: butir }, (_, i) => { const q = (i + 0.5) / butir, [x, y] = titik(p, q), r = 21 + R(seed + i, 3) * 9 + Math.sin(t * 2 + i) * 1.2, l = arahKe(x, y, S);
        return <g key={i}><circle cx={x + l[0] * 20} cy={y + l[1] * 20} r={r} fill={w[1]} stroke={w[0]} strokeWidth={4} /><circle cx={x + l[0] * 27} cy={y + l[1] * 27} r={r * 0.62} fill={w[2]} /><circle cx={x + l[0] * 33} cy={y + l[1] * 33} r={r * 0.26} fill={w[3]} /></g>; })}
      {Array.from({ length: 34 }, (_, i) => { const q = R(seed + i, 11), [x, y] = titik(p, q), j = 100 + R(seed + i, 12) * 260; return <path key={i} d={gumpal(x - L[0] * j + (R(seed + i, 13) - 0.5) * 90, y - L[1] * j, 9 + R(seed + i, 14) * 26, 7 + R(seed + i, 15) * 17, seed + i, 0.25, 7)} fill={i % 4 ? w[1] : w[2]} opacity={0.55} />; })}
    </g>);
};

/** butir bercahaya: emas di dekat sumber, sian di jauh; sebagian bokeh besar buram */
export const Butir: React.FC<{ S: V2; n: number; seed: number; t: number; r?: [number, number]; bokeh?: boolean; o?: number }> = ({ S, n, seed, t, r = [2, 8], bokeh, o = 1 }) => {
  const isi = Array.from({ length: n }, (_, i) => { const x = R(seed + i, 2) * 2100 - 90 + Math.sin(t * 0.5 + i) * 14, y = ((R(seed + i, 3) * 1250 - 90 - t * (8 + R(seed + i, 4) * 20)) % 1250 + 1250) % 1250 - 90;
    const jauh = Math.min(1, Math.hypot(x - S[0], y - S[1]) / 900), c = jauh < 0.45 ? "#ffe08a" : i % 3 ? "#5ff0e0" : "#ff6fae", k = r[0] + (r[1] - r[0]) * R(seed + i, 5) ** 2;
    return <g key={i} opacity={(0.45 + R(seed + i, 6) * 0.55) * o}>{!bokeh && <circle cx={x} cy={y} r={k * 3} fill={c} opacity={0.16} />}<circle cx={x} cy={y} r={k} fill={c} />{!bokeh && <circle cx={x} cy={y} r={k * 0.4} fill="#fffbe6" />}</g>; });
  return bokeh ? <Buram b={12} layar>{isi}</Buram> : <g style={{ mixBlendMode: "screen" }}>{isi}</g>;
};

/** butiran halus seperti sapuan kuas di seluruh bingkai */
export const Tekstur: React.FC<{ o?: number }> = ({ o = 0.2 }) => { const id = useSid(); return (
  <g style={{ mixBlendMode: "soft-light" }} opacity={o}><defs><filter id={`t${id}`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={3} seed={7} /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="linear" slope="1.4" /></feComponentTransfer></filter></defs><rect x={-400} y={-200} width={2720} height={1480} filter={`url(#t${id})`} /></g>); };

/** makrofag: badan besar tak beraturan, juluran bercabang, vakuola berisi sisa yang ditelan (C38, C39) */
export const MakrofagKaya: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed?: number; lengan: [number, number, number][] }> = ({ x, y, r, S, t, seed = 5, lengan }) => {
  const c = W.toska;
  return (
    <g>
      <Cahaya x={x} y={y} r={r * 2.1} c="#18e8c4" o={0.5} />
      {lengan.map(([a, p, bk], i) => { const an = ((a + Math.sin(t * 0.8 + i * 1.9) * 3.5) * Math.PI) / 180, cs = Math.cos(an), sn = Math.sin(an), L = r * p;
        const awal: V2 = [x + cs * r * 0.55, y + sn * r * 0.55], ujung: V2 = [x + cs * (r * 0.6 + L), y + sn * (r * 0.6 + L)];
        const k1: V2 = [awal[0] + cs * L * 0.35 - sn * r * bk, awal[1] + sn * L * 0.35 + cs * r * bk], k2: V2 = [awal[0] + cs * L * 0.75 - sn * r * bk * 0.35, awal[1] + sn * L * 0.75 + cs * r * bk * 0.35];
        const cab: V2 = [ujung[0] - cs * L * 0.12 + sn * r * bk * 0.75, ujung[1] - sn * L * 0.12 - cs * r * bk * 0.75];
        return <g key={i}>
          <Tabung p={[k2, [k2[0] + (cab[0] - k2[0]) * 0.4, k2[1] + (cab[1] - k2[1]) * 0.15], [cab[0] - cs * 20, cab[1] - sn * 20], cab]} w0={r * 0.17} w1={r * 0.05} w={c} S={S} t={t} seed={seed + i + 40} cincin={2} />
          <Tabung p={[awal, k1, k2, ujung]} w0={r * 0.46} w1={r * 0.08} w={c} S={S} t={t} seed={seed + i} cincin={5} />
        </g>; })}
      <Organ d={gumpal(x, y, r, r * 0.9, seed, 0.15, 13, t)} x={x} y={y} r={r} w={c} S={S} tepi={0.04} terang>
        {Array.from({ length: 10 }, (_, i) => { const a = i * 2.4 + 0.5, q = r * Math.sqrt((i + 1.5) / 13) * 0.76, k = r * (0.09 + R(seed + i, 31) * 0.1), px = x + Math.cos(a) * q, py = y + Math.sin(a) * q;
          return <g key={i}><path d={gumpal(px, py, k, k * 0.9, seed + i, 0.09, 8, t)} fill={c[0]} opacity={0.92} /><path d={gumpal(px + k * 0.1, py + k * 0.08, k * 0.72, k * 0.62, seed + i + 3, 0.18, 7)} fill={[W.inti[2], W.zamrud[2], W.magenta[2], c[1]][i % 4]} /><circle cx={px + k * 0.3} cy={py - k * 0.3} r={k * 0.2} fill={c[3]} opacity={0.9} />{garis(bulat(px, py, k * 1.06, k), c[3], k * 0.07, 0.6, `${k * 1.4} ${k * 4}`)}</g>; })}
        <Organ d={gumpal(x - r * 0.22, y + r * 0.1, r * 0.3, r * 0.24, seed + 77, 0.12, 8, t)} x={x - r * 0.22} y={y + r * 0.1} r={r * 0.3} w={W.inti} S={S} tepi={0.09} />
        {[[0.3, -0.42, 30], [-0.48, -0.3, -40], [0.34, 0.46, -12]].map(([a, b, rot], i) => <Mito key={i} x={x + a * r} y={y + b * r} s={r * 0.12} rot={rot} S={S} w={W.zamrud} />)}
        {Array.from({ length: 70 }, (_, i) => { const a = R(seed + i, 41) * 6.283, q = Math.sqrt(R(seed + i, 42)) * r * 0.92; return <circle key={i} cx={x + Math.cos(a) * q} cy={y + Math.sin(a) * q} r={r * (0.007 + R(seed + i, 43) * 0.014)} fill={c[3]} opacity={0.7} />; })}
      </Organ>
    </g>);
};

/**
 * Hero: sel muda mendorong intinya keluar (C18, C19, C48, C22). (x,y) badan, (ix,iy) pusat inti.
 * Disorot dari sumber S; tanpa wajah.
 */
export const HeroLontar: React.FC<{ x: number; y: number; r: number; ix: number; iy: number; S: V2; t: number }> = ({ x, y, r, ix, iy, S, t }) => {
  const dx = ix - x, dy = iy - y, jarak = Math.hypot(dx, dy), c = dx / jarak, s = dy / jarak, nx = -s, ny = c, rn = r * 0.43;
  const di = (u: number, v: number) => `${f(x + c * u + nx * v)} ${f(y + s * u + ny * v)}`;
  const ujung = jarak - rn * 0.5, tengah = (r * 0.92 + ujung) / 2, pinch = r * 0.135;
  const leher = `M${di(r * 0.52, r * 0.6)}C${di(r * 0.98, r * 0.42)} ${di(tengah - r * 0.14, pinch)} ${di(tengah, pinch)}C${di(tengah + r * 0.14, pinch)} ${di(ujung - r * 0.14, rn * 0.84)} ${di(ujung, rn * 0.98)}L${di(ujung, -rn * 0.98)}C${di(ujung - r * 0.14, -rn * 0.84)} ${di(tengah + r * 0.14, -pinch)} ${di(tengah, -pinch)}C${di(tengah - r * 0.14, -pinch)} ${di(r * 0.98, -r * 0.42)} ${di(r * 0.52, -r * 0.6)}Z`;
  const badan = gumpal(x, y, r, r * 0.94, 41, 0.065, 11, t);
  const nb = Math.round(r * 0.2), tx = x + c * tengah, ty = y + s * tengah, sudut = (Math.atan2(s, c) * 180) / Math.PI;
  return (
    <g>
      <Cahaya x={x} y={y} r={r * 2} c="#ff3f6e" o={0.5} />
      <Cahaya x={ix} y={iy} r={rn * 3.4} c="#6a52ff" o={0.75} />
      {/* leher membran yang meregang */}
      <Organ d={leher} x={tx} y={ty} r={r * 0.62} w={W.koral} S={S} tepi={0.045}>
        {[-0.62, -0.22, 0.2, 0.58].map((v, i) => <g key={i}>{garis(`M${di(r * 0.72, r * v * 0.72)}Q${di(tengah, pinch * v * 0.55)} ${di(ujung, rn * v * 0.9)}`, i % 2 ? "#ffd08a" : W.koral[0], r * 0.02, 0.8, `${r * 0.22} ${r * 0.07}`)}</g>)}
      </Organ>
      {/* bungkus membran dan inti padat */}
      <Organ d={gumpal(ix, iy, rn * 1.17, rn * 1.12, 57, 0.05, 10, t)} x={ix} y={iy} r={rn * 1.17} w={W.koral} S={S} tepi={0.05}>
        {Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * 6.283; return <circle key={i} cx={ix + Math.cos(a) * rn * 1.045} cy={iy + Math.sin(a) * rn} r={rn * 0.035} fill="#ffd9a0" opacity={0.85} />; })}
      </Organ>
      <Organ d={gumpal(ix + c * rn * 0.04, iy + s * rn * 0.04, rn * 0.9, rn * 0.86, 63, 0.045, 10, t)} x={ix} y={iy} r={rn * 0.92} w={W.inti} S={S} tepi={0.06} dingin="#e070ff">
        {Array.from({ length: 19 }, (_, i) => { const a = i * 2.4, q = rn * Math.sqrt((i + 0.6) / 20) * 0.74, k = rn * (0.1 + R(i, 73) * 0.12), px = ix + Math.cos(a) * q, py = iy + Math.sin(a) * q; return <g key={i}><path d={gumpal(px, py, k, k * 0.76, 80 + i, 0.24, 7)} fill={i % 3 ? W.inti[0] : "#4a2ac0"} opacity={0.92} /><circle cx={px + k * 0.34} cy={py - k * 0.3} r={k * 0.19} fill="#9fb8ff" opacity={0.75} /></g>; })}
        {[0, 1, 2, 3].map((i) => <g key={i}>{garis(`M${ix - rn * 0.66} ${iy + rn * (-0.4 + i * 0.28)}c${rn * 0.24} ${-rn * 0.3} ${rn * 0.4} ${rn * 0.24} ${rn * 0.66} ${-rn * 0.04}s${rn * 0.36} ${rn * 0.18} ${rn * 0.62} ${-rn * 0.14}`, i % 2 ? "#a8ecff" : "#c08cff", rn * 0.032, 0.72)}</g>)}
        {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283 + 0.2; return <g key={i}><circle cx={ix + Math.cos(a) * rn * 0.81} cy={iy + Math.sin(a) * rn * 0.77} r={rn * 0.042} fill={W.inti[0]} /><circle cx={ix + Math.cos(a) * rn * 0.81} cy={iy + Math.sin(a) * rn * 0.77} r={rn * 0.017} fill="#b6f1ff" /></g>; })}
      </Organ>
      {/* badan sel */}
      <Organ d={badan} x={x} y={y} r={r} w={["#4a0640", "#c8164e", "#ff5a52", "#ffb458"]} S={S} tepi={0.04} dingin="#58e4ff" terang>
        {/* ceruk bekas inti dengan pantulan ungu */}
        <Buram b={r * 0.055}><path d={gumpal(x + c * r * 0.46, y + s * r * 0.46, r * 0.5, r * 0.45, 9, 0.08, 9, t)} fill={W.koral[0]} opacity={0.7} /></Buram>
        <Cahaya x={x + c * r * 0.9} y={y + s * r * 0.9} r={r * 0.72} c="#8a5cff" o={0.85} />
        {/* hemoglobin menumpuk sebagai awan bercak lembut beragam (C48) */}
        <Buram b={r * 0.028}>{Array.from({ length: 13 }, (_, i) => { const a = i * 2.4 + 1, q = r * Math.sqrt((i + 1.2) / 15) * 0.78, px = x + Math.cos(a) * q, py = y + Math.sin(a) * q, k = r * (0.07 + R(i, 91) ** 1.5 * 0.17);
          return <path key={i} d={gumpal(px, py, k, k * (0.55 + R(i, 94) * 0.4), 140 + i, 0.3, 7, t)} fill={["#ff8a4e", "#a80c4a", "#ffb866", "#e83468"][i % 4]} opacity={0.5 + R(i, 93) * 0.3} />; })}</Buram>
        {Array.from({ length: 16 }, (_, i) => { const a = i * 2.4 + 0.3, q = r * Math.sqrt((i + 2) / 20) * 0.76, px = x + Math.cos(a) * q, py = y + Math.sin(a) * q, k = r * (0.014 + R(i, 111) ** 2 * 0.062);
          return <g key={i}><circle cx={px} cy={py} r={k} fill={i % 3 ? "#ffc27a" : "#7a0840"} opacity={0.72} /><circle cx={px} cy={py} r={k} fill="none" stroke="#ffe2b0" strokeWidth={r * 0.006} opacity={0.8} /><circle cx={px + k * 0.34} cy={py - k * 0.34} r={k * 0.26} fill="#fff4d8" opacity={0.9} /></g>; })}
        {/* organel yang masih ada pada sel muda (C22) */}
        <Mito x={x - r * 0.08} y={y - r * 0.58} s={r * 0.145} rot={-18} S={S} w={W.zamrud} /><Mito x={x + r * 0.55} y={y - r * 0.08} s={r * 0.13} rot={64} S={S} w={W.magenta} /><Mito x={x + r * 0.16} y={y + r * 0.6} s={r * 0.12} rot={14} S={S} w={W.toska} />
        {/* lipatan membran dalam di tepi, arah dan panjang berbeda (hindari susunan mirip wajah) */}
        {([[-0.66, -0.16, 0.46, 104, 3], [0.2, 0.34, 0.34, -38, 2], [-0.26, 0.58, 0.26, 12, 3]] as number[][]).map(([a, b, k, rot, m], i) => <g key={i} transform={`translate(${x + a * r} ${y + b * r}) rotate(${rot})`}>{Array.from({ length: m }, (_, j) => <g key={j}>{garis(`M${-k * r * (0.5 - j * 0.06)} ${j * r * 0.055}c${k * r * 0.28} ${-r * 0.09} ${k * r * 0.42} ${r * 0.075} ${k * r * (0.86 - j * 0.1)} ${-r * 0.012}`, j % 2 ? "#ffc07a" : W.koral[0], r * 0.019, 0.75)}</g>)}</g>)}
        {Array.from({ length: 70 }, (_, i) => { const a = R(i, 101) * 6.283, q = Math.sqrt(R(i, 102)) * r * 0.86; return <circle key={i} cx={x + Math.cos(a) * q} cy={y + Math.sin(a) * q} r={r * (0.004 + R(i, 103) * 0.011)} fill={i % 3 ? "#ffd08a" : W.koral[0]} opacity={0.75} />; })}
        {/* membran berlapis */}
        {Array.from({ length: nb }, (_, i) => { const a = (i / nb) * 6.283; return <circle key={i} cx={x + Math.cos(a) * r * 0.9} cy={y + Math.sin(a) * r * 0.845} r={r * (0.006 + R(i, 121) * 0.01)} fill="#ffd9a0" opacity={0.6} />; })}
        {garis(bulat(x, y, r * 0.85, r * 0.8), W.koral[0], r * 0.012, 0.6, `${r * 0.8} ${r * 0.16}`)}
      </Organ>
      <path d={`M${x - r * 0.1} ${y - r * 0.87}Q${x + r * 0.5} ${y - r * 0.84} ${x + r * 0.76} ${y - r * 0.46}`} stroke="#fff2cc" strokeWidth={r * 0.042} strokeLinecap="round" strokeDasharray={`${r * 0.52} ${r * 0.1}`} fill="none" opacity={0.92} />
      <circle cx={x - r * 0.26} cy={y - r * 0.84} r={r * 0.028} fill="#fff2cc" />
      {/* cincin benang yang mengencang di leher (C18, C19; disederhanakan) */}
      <g transform={`translate(${f(tx)} ${f(ty)}) rotate(${f(sudut)})`}>
        <Buram b={9} layar><ellipse rx={r * 0.07} ry={pinch + r * 0.07} fill="none" stroke="#ffd23f" strokeWidth={r * 0.11} /></Buram>
        {[-0.075, 0, 0.082].map((g, i) => <g key={i}><ellipse cx={r * g} rx={r * 0.036} ry={pinch + r * (0.036 + (i === 1 ? 0.024 : 0))} fill="none" stroke={i === 1 ? "#fff3a8" : "#ffc42e"} strokeWidth={r * (i === 1 ? 0.034 : 0.021)} /></g>)}
        {/* gelombang kejut, serpih membran, percikan */}
        <g style={{ mixBlendMode: "screen" }}>{[0.46, 0.68, 0.96].map((k, i) => <g key={i}>
          {garis(`M${r * 0.06 * i} ${-r * k}Q${r * 0.26} ${-r * k * 0.74} ${r * 0.22} ${-r * k * 0.4}`, "#fff0b0", r * (0.026 - i * 0.006), 0.95 - i * 0.24)}
          {garis(`M${r * 0.06 * i} ${r * k}Q${r * 0.26} ${r * k * 0.74} ${r * 0.22} ${r * k * 0.4}`, "#fff0b0", r * (0.026 - i * 0.006), 0.95 - i * 0.24)}</g>)}</g>
        {Array.from({ length: 46 }, (_, i) => { const sisi = i % 2 ? 1 : -1, an = sisi * (0.55 + R(i, 95) * 1.9), q = r * (0.26 + R(i, 96) * 1.02 + ((t * 0.12 + R(i, 97)) % 0.15)), k = r * (0.007 + R(i, 98) ** 2 * 0.036), px = Math.cos(an) * q, py = Math.sin(an) * q;
          return i % 3 ? <path key={i} d={`M${f(px)} ${f(py)}l${f(Math.cos(an) * k * 4)} ${f(Math.sin(an) * k * 4)}`} stroke={["#ffd27a", "#ff7a62", "#fff3c2", "#7ff4ff"][i % 4]} strokeWidth={k * 1.2} strokeLinecap="round" /> : <path key={i} d={gumpal(px, py, k * 2, k * 1.6, i, 0.3, 6)} fill={W.koral[2]} stroke={W.koral[3]} strokeWidth={k * 0.35} />; })}
        <Cahaya x={0} y={-pinch - r * 0.03} r={r * 0.36} c="#fff0a8" o={0.95} /><Cahaya x={0} y={pinch + r * 0.03} r={r * 0.27} c="#fff0a8" o={0.9} />
      </g>
    </g>);
};

/** tekan tepi bingkai ke biru malam di sekitar sumber (bayangan dalam) */
export const Gelap: React.FC<{ S: V2; o?: number }> = ({ S, o = 0.88 }) => { const id = useSid(); return (
  <g style={{ mixBlendMode: "multiply" }}><defs><radialGradient id={`g${id}`} gradientUnits="userSpaceOnUse" cx={S[0] + 90} cy={S[1] + 80} r={1250}><stop offset={0.2} stopColor="#ffffff" /><stop offset={0.52} stopColor="#7e5cc0" /><stop offset={1} stopColor="#171052" /></radialGradient></defs><rect x={-1200} y={-700} width={4320} height={2480} fill={`url(#g${id})`} opacity={o} /></g>); };

/** sel darah merah menerobos celah limpa (C04, C28, C29), disorot dari balik celah. (0,0) = tengah celah. */
export const SelTerobosKaya: React.FC<{ r: number; gap: number; p: number; t: number; S: V2 }> = ({ r, gap, p, t, S }) => {
  const h = gap * 0.46, ujung = r * (0.25 + 1.35 * p), kepala = r * (0.1 + 0.36 * p), w = Math.sin(t * 9) * r * 0.012;
  const d = `M${-r * 1.72} ${w}C${-r * 1.8} ${-r * 0.94} ${-r * 0.86} ${-r * 1.1} ${-r * 0.5} ${-r * 0.72}C${-r * 0.3} ${-r * 0.48} ${-r * 0.2} ${-h} 0 ${-h}C${r * 0.24} ${-h} ${ujung - kepala * 1.5} ${-kepala} ${ujung - kepala * 0.5} ${-kepala}C${ujung + kepala * 0.5} ${-kepala} ${ujung + kepala * 0.5} ${kepala} ${ujung - kepala * 0.5} ${kepala}C${ujung - kepala * 1.5} ${kepala} ${r * 0.24} ${h} 0 ${h}C${-r * 0.2} ${h} ${-r * 0.3} ${r * 0.5} ${-r * 0.52} ${r * 0.74}C${-r * 0.9} ${r * 1.1} ${-r * 1.8} ${r * 0.92} ${-r * 1.72} ${w}Z`;
  return (
    <g>
      <Cahaya x={-r * 0.8} y={0} r={r * 2} c="#ff3f6e" o={0.45} />
      <Organ d={d} x={-r * 0.45} y={0} r={r * 1.3} w={["#4a0640", "#c8164e", "#ff5a52", "#ffb458"]} S={S} tepi={0.028} dingin="#58e4ff" terang>
        {/* cekungan bikonkaf yang tertarik memanjang (C04) */}
        <Buram b={r * 0.11}><path d={bulat(-r * 1.0, r * 0.03, r * 0.46, r * 0.36)} fill="#70043a" opacity={0.86} /></Buram>
        <Buram b={r * 0.028}><path d={`M${-r * 1.06} ${-r * 0.34}C${-r * 1.56} ${-r * 0.32} ${-r * 1.56} ${r * 0.38} ${-r * 1.04} ${r * 0.4}C${-r * 1.36} ${r * 0.2} ${-r * 1.37} ${-r * 0.16} ${-r * 1.06} ${-r * 0.34}Z`} fill="#ff7a66" opacity={0.95} /></Buram>
        {garis(`M${-r * 0.82} ${-r * 0.3}C${-r * 0.52} ${-r * 0.16} ${-r * 0.52} ${r * 0.24} ${-r * 0.8} ${r * 0.34}`, "#4a0230", r * 0.036, 0.8)}
        {garis(`M${-r * 1.44} ${r * 0.1}C${-r * 1.4} ${r * 0.32} ${-r * 1.24} ${r * 0.42} ${-r * 1.04} ${r * 0.42}`, "#ffd08a", r * 0.022, 0.9)}
        <Buram b={r * 0.07}><path d={`M${-r * 1.38} ${r * 0.12}Q${-r * 1.02} ${r * 0.5} ${-r * 0.62} ${r * 0.2}Q${-r * 1.0} ${r * 0.33} ${-r * 1.38} ${r * 0.12}Z`} fill="#ff9a66" opacity={0.85} /></Buram>
        {/* garis regangan membran mengikuti aliran masuk celah */}
        {[-0.56, -0.24, 0.3, 0.6].map((k, i) => <g key={i}>{garis(`M${-r * 1.45} ${r * k}C${-r * 0.7} ${r * k * 0.82} ${-r * 0.25} ${h * k * 1.4} ${r * 0.05} ${h * k * 1.3}S${ujung - kepala} ${kepala * k} ${ujung - kepala * 0.35} ${kepala * k * 0.9}`, i < 2 ? "#ffd08a" : "#7a0840", r * 0.022, 0.75, `${r * (0.3 + i * 0.06)} ${r * 0.11}`)}</g>)}
        {Array.from({ length: 46 }, (_, i) => { const x = -r * 1.65 + R(i, 131) * (ujung + r * 1.5), y = (R(i, 132) - 0.5) * (x < -r * 0.3 ? r * 1.45 : h * 1.5), k = r * (0.007 + R(i, 133) ** 2 * 0.028); return <g key={i}><circle cx={x} cy={y} r={k} fill={i % 3 ? "#ffc27a" : "#7a0840"} opacity={0.75} /><circle cx={x + k * 0.3} cy={y - k * 0.3} r={k * 0.3} fill="#fff4d8" opacity={0.8} /></g>; })}
      </Organ>
      <path d={`M${-r * 1.38} ${-r * 0.74}Q${-r * 0.96} ${-r * 1.0} ${-r * 0.6} ${-r * 0.76}`} stroke="#fff2cc" strokeWidth={r * 0.045} strokeLinecap="round" strokeDasharray={`${r * 0.42} ${r * 0.09}`} fill="none" />
      <circle cx={ujung - kepala * 0.42} cy={-kepala * 0.5} r={kepala * 0.15} fill="#fff4d8" />
      <Cahaya x={ujung} y={0} r={r * 0.5} c="#fff0b0" o={0.65} />
    </g>);
};

/** dua bibir dinding sinus yang hampir bertemu di y = 0 (C28), dilukis dan disorot dari balik celah. */
export const BibirKaya: React.FC<{ gap: number; t: number; lebar: number; S: V2; w: Warna; polos?: boolean }> = ({ gap, t, lebar: l, S, w, polos }) => {
  const g = gap / 2, T = 1000;
  const bentuk = (s: 1 | -1) => `M${-l * (s < 0 ? 2.3 : 2.4)} ${s * T}C${-l * 1.52} ${s * T * 0.62} ${-l * 1.38} ${s * (g + 305)} ${-l * 0.98} ${s * (g + 152)}C${-l * 0.78} ${s * (g + 30)} ${-l * 0.36} ${s * g} 0 ${s * g}C${l * 0.43} ${s * g} ${l * 0.96} ${s * (g + 37)} ${l * 1.09} ${s * (g + 172)}C${l * 1.35} ${s * (g + 335)} ${l * 1.39} ${s * T * 0.62} ${l * 2.22} ${s * T}Z`;
  return (
    <g>{([-1, 1] as const).map((s) => (
      <g key={s}>
        <Buram b={20} layar o={0.5}>{garis(bentuk(s), w[3], 26)}</Buram>
        <Organ d={bentuk(s)} x={0} y={s * (g + 250)} r={300} w={w} S={S} tepi={0.035} dingin="#6a8cff">
          {[0, 1, 2, 3, 4].map((k) => { const y = s * (g + 74 + k * 92), d2 = `M${-l * (1.0 + k * 0.14)} ${y + s * 66}C${-l * 0.62} ${y - s * 30} ${l * 0.6} ${y - s * 36} ${l * (1.08 + k * 0.13)} ${y + s * 78}`; return <g key={k}>{garis(d2, w[0], 17 - k, 0.8)}<g transform={`translate(0 ${s * 12})`}>{garis(d2, w[2], 8, 0.75, `${150 + k * 37} ${34 + k * 11}`)}</g><g transform={`translate(0 ${-s * 10})`}>{garis(d2, w[3], 3.5, 0.65, `${60 + k * 23} ${90 + k * 17}`)}</g></g>; })}
          <Organ d={gumpal(l * (s < 0 ? -0.14 : 0.18), s * (g + 220 + Math.sin(t + s) * 3), l * (s < 0 ? 0.44 : 0.52), s < 0 ? 78 : 62, 40 + s, 0.1, 9, t)} x={l * (s < 0 ? -0.14 : 0.18)} y={s * (g + 220)} r={l * 0.5} w={W.inti} S={S} tepi={0.06} />
          {!polos && null}
          <Mito x={l * 0.5 * s} y={s * (g + 108)} s={34} rot={s * 24} S={S} w={W.zamrud} /><Mito x={-l * 0.52 * s} y={s * (g + 390)} s={40} rot={-s * 40} S={S} w={W.magenta} /><Mito x={l * 0.62} y={s * (g + 330)} s={27} rot={72} S={S} w={W.toska} />
          {Array.from({ length: 52 }, (_, i) => { const x = (R(i + s * 60, 141) - 0.5) * l * 2.3, y = s * (g + 44 + R(i + s * 60, 142) * 520), k = 3 + R(i, 143) ** 2 * 15; return <g key={i}><circle cx={x} cy={y} r={k} fill={i % 3 ? w[0] : w[2]} opacity={0.8} /><circle cx={x + k * 0.3} cy={y - s * k * 0.1} r={k * 0.36} fill={w[3]} opacity={0.7} /></g>; })}
        </Organ>
        {Array.from({ length: 13 }, (_, i) => { const q = (i + 0.5) / 13, x = -l * 0.82 + q * l * 1.7, y = s * (g + 17 + (Math.abs(q - 0.48) * 2) ** 2.2 * 72), k = 8 + R(i + s * 9, 151) * 7; return <g key={i}><circle cx={x} cy={y} r={k} fill={w[2]} stroke={w[0]} strokeWidth={2.5} /><circle cx={x + k * 0.28} cy={y - s * k * 0.3} r={k * 0.42} fill={w[3]} /></g>; })}
      </g>))}
    </g>);
};

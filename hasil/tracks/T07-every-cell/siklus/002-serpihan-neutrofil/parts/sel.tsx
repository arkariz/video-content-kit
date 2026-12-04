// T07 siklus 002: aset subjek L1 dan L2 (03-visual.json). Rendering datar bertingkat seperti 001 (Organ, cahaya pusat S),
// tanpa garis tepi. Acuan rupa: 04-kunci-visual/acuan-subjek/ dengan koreksi di catatan.md. Semua gerak fungsi dari t.
import React from "react";
import { R } from "@r3";
import type { V2 } from "@r3/art";
import { Cahaya, Organ, pudar, sabit, type PaletLangit, type Warna } from "../../001-sel-darah-merah/parts/sinema";
import { bulat, gumpal, tirus } from "../../001-sel-darah-merah/parts/dunia";

const f = (n: number) => n.toFixed(1);

/** palet langit 002: plum dan nila dengan inti emas (jaringan), koral gelap (di dalam pembuluh), hangat (luar jari) */
export const LANGIT_JARINGAN: PaletLangit = { stops: ["#fff0c4", "#ffc45a", "#ee7448", "#9c2c6c", "#541a76", "#22125a", "#090626"], sinar: "#ffd27a", gelap: ["#140a46", "#1c0e52", "#0a0630"] };
export const LANGIT_PEMBULUH: PaletLangit = { stops: ["#ffe8b8", "#ffb05e", "#ec5e48", "#a82452", "#5e1250", "#2a0a3a", "#0e0418"], sinar: "#ffcc80", gelap: ["#2a0628", "#200620", "#0c0212"] };
export const LANGIT_LUAR: PaletLangit = { stops: ["#fff4d0", "#ffd078", "#f49050", "#b8406a", "#62206e", "#28124e", "#0c0622"], sinar: "#ffe0a0", gelap: ["#1a0c3a", "#160a36", "#08041a"] };

/** keluarga warna 002 (03-visual.json palette.families) */
export const N_BADAN: Warna = ["#4a389e", "#8c7ae0", "#cbbefa", "#ffffff"]; // neutrofil: lilac pucat tembus
export const N_INTI: Warna = ["#1a0660", "#3414b4", "#5a36ec", "#b4a4ff"]; // inti berlobus ungu
export const STAPH: Warna = ["#4a2c00", "#a8780e", "#ffcc34", "#fff3b4"];
export const ENDO: Warna = ["#06283a", "#0f6476", "#2fb8b0", "#b8fff0"]; // sel dinding venula, toska
export const KAYU: Warna = ["#2e1608", "#6a3a18", "#b8783a", "#ffd494"];
export const KULIT: Warna = ["#3a1024", "#8a3848", "#dc8474", "#ffd2b4"];
export const RIM = "#ffe24a";

/** potongan cincin (busur tebal) mengikuti kontur elips: dipakai untuk rim protagonis */
const busur = (rx: number, ry: number, a: number, b: number, tebal: number) => {
  const p = (q: number, s: number) => { const an = (q * Math.PI) / 180; return `${f(Math.cos(an) * rx * s)} ${f(Math.sin(an) * ry * s)}`; }, big = b - a > 180 ? 1 : 0, s1 = 1 + tebal;
  return `M${p(a, 1)}A${f(rx)} ${f(ry)} 0 ${big} 1 ${p(b, 1)}L${p(b, s1)}A${f(rx * s1)} ${f(ry * s1)} 0 ${big} 0 ${p(a, s1)}Z`;
};

/** palet neutrofil hidup (acuan 07-neutrofil.jpg): membran kaca biru-lilac, isi menyala merah muda ke jingga, inti nila mengilap */
export type GayaNeutrofil = { membran: string; tepi: string; isi: [string, string, string, string]; inti: Warna; benang: string; butir: string[]; kilau: string; halo: string };
export const NEUTROFIL_HIDUP: GayaNeutrofil = { membran: "#b4d0ff", tepi: "#eef6ff", isi: ["#ffbe8c", "#ff8cb0", "#e690e6", "#b4a8ff"], inti: ["#120c3c", "#221c62", "#3a3492", "#8a84e0"], benang: "#2a2470", butir: ["#ff7a4a", "#ff5c9a", "#b46ae0", "#ffd8ec", "#ff9a5e", "#8c5ce0"], kilau: "#ffffff", halo: "#b4c4ff" };
/** apusan darah yang diwarnai (s08b): sitoplasma pucat, inti ungu tua, butiran merah muda keunguan */
export const NEUTROFIL_APUS: GayaNeutrofil = { membran: "#d8c8ea", tepi: "#f4ecfa", isi: ["#f6e4f0", "#eedaee", "#e2d0ec", "#d4c4e6"], inti: ["#240850", "#3a1478", "#5a2aa6", "#9a72d8"], benang: "#3a1478", butir: ["#c48ad8", "#b070c8", "#d8a4e4"], kilau: "#ffffff", halo: "#000000" };

type Lobus = [number, number, number, number]; // x, y, jari-jari, sudut (derajat)
/** isi neutrofil untuk sembarang bentuk badan d (koordinat lokal): membran, sitoplasma menyala, butiran, lobus inti + benang */
export const BadanNeutrofil: React.FC<{ d: string; cx: number; cy: number; r: number; S: V2; t: number; lob: Lobus[]; seed: number; g: GayaNeutrofil; redam?: number; nyala?: number; nButir?: number; area?: [number, number, number, number][] }> = ({ d, cx, cy, r, S, t, lob, seed, g, redam = 0, nyala = 1, nButir = 80, area }) => {
  const id = React.useId().replace(/:/g, "");
  const tutup = (c: string) => (redam ? pudar([c, c, c, c], "#3a1a5a", redam)[0] : c);
  const zona = area ?? [[cx, cy, r, r]];
  return (<g>
    {nyala > 0 && <Cahaya x={cx} y={cy} r={r * 1.6} c={g.halo} o={0.38 * nyala} />}
    <defs>
      <radialGradient id={`gi${id}`} gradientUnits="userSpaceOnUse" cx={cx + r * 0.05} cy={cy + r * 0.05} r={r * 1.05}>
        <stop offset="0" stopColor={tutup(g.isi[0])} /><stop offset="0.42" stopColor={tutup(g.isi[1])} /><stop offset="0.78" stopColor={tutup(g.isi[2])} /><stop offset="1" stopColor={tutup(g.isi[3])} />
      </radialGradient>
      <clipPath id={`gc${id}`}><path d={d} /></clipPath>
    </defs>
    <path d={d} fill={`url(#gi${id})`} opacity={0.96} />
    <g clipPath={`url(#gc${id})`}>
      {/* bayangan lembut di sisi jauh dari cahaya, tanpa garis tepi */}
      <Cahaya x={cx + (cx - S[0] > 0 ? 1 : -1) * r * 0.8} y={cy + r * 0.8} r={r * 0.9} c="#3a1a8a" o={0.16} />
      <Cahaya x={cx} y={cy + r * 0.05} r={r * 0.6} c="#ffd0a8" o={0.35 * (1 - redam)} />
      {Array.from({ length: nButir }, (_, i) => { const z = zona[i % zona.length], a = i * 2.399 + seed, q = Math.sqrt(R(seed + i, 9)) * 0.86, k = r * (0.018 + R(seed + i, 11) * 0.03);
        return <circle key={i} cx={f(z[0] + Math.cos(a) * q * z[2])} cy={f(z[1] + Math.sin(a) * q * z[3])} r={f(k)} fill={tutup(g.butir[i % g.butir.length])} opacity={0.88} />; })}
      {/* benang kromatin: dua sampai tiga untai tipis melengkung antar lobus */}
      {lob.slice(1).map((p, i) => [0, 1, 2].map((j) => { const a = lob[i], mx = (a[0] + p[0]) / 2, my = (a[1] + p[1]) / 2, nx = -(p[1] - a[1]), ny = p[0] - a[0], h = Math.hypot(nx, ny) || 1, o = (j - 1) * 0.22 + Math.sin(t * 0.8 + i + j) * 0.03;
        return <path key={`${i}-${j}`} d={`M${f(a[0])} ${f(a[1])}Q${f(mx + (nx / h) * r * o)} ${f(my + (ny / h) * r * o)} ${f(p[0])} ${f(p[1])}`} stroke={tutup(g.benang)} strokeWidth={r * 0.016} fill="none" strokeLinecap="round" opacity={0.85} />; }))}
      {lob.map(([px, py, k, a], i) => { const an = (a * Math.PI) / 180, kc = Math.cos(an), ks = Math.sin(an);
        // lobus bentuk kacang: elips dengan lekuk di satu sisi
        const P = (u: number, v: number) => `${f(px + u * kc - v * ks)} ${f(py + u * ks + v * kc)}`;
        const kd = `M${P(-k, 0)}C${P(-k, -k * 0.85)} ${P(k, -k * 0.85)} ${P(k, 0)}C${P(k, k * 0.8)} ${P(k * 0.3, k * 0.75)} ${P(0, k * 0.45)}C${P(-k * 0.3, k * 0.75)} ${P(-k, k * 0.8)} ${P(-k, 0)}Z`;
        return (<g key={i}>
          <Organ d={kd} x={px} y={py} r={k} w={redam ? pudar(g.inti, "#3a1a5a", redam) : g.inti} S={S}>
            <ellipse cx={px - k * 0.25} cy={py - k * 0.3} rx={k * 0.42} ry={k * 0.22} fill={g.inti[3]} opacity={0.45} transform={`rotate(${a - 20} ${px - k * 0.25} ${py - k * 0.3})`} />
          </Organ>
          <ellipse cx={px - k * 0.4} cy={py - k * 0.42} rx={k * 0.14} ry={k * 0.07} fill="#ffffff" opacity={0.55} transform={`rotate(${a - 25} ${px - k * 0.4} ${py - k * 0.42})`} />
        </g>); })}
      {/* pita membran: lebih terang di tepi, isi terlihat lewat kaca */}
      <path d={d} fill="none" stroke={tutup(g.membran)} strokeWidth={r * 0.18} opacity={0.55} />
      <path d={d} fill="none" stroke={tutup(g.tepi)} strokeWidth={r * 0.05} opacity={0.9} />
    </g>
  </g>);
};

/** tata letak lobus: 2 sampai 5 lobus mengelilingi pusat, seperti acuan (empat kacang besar membentuk cincin) */
export const tataLobus = (n: number, r: number, seed: number, t: number, sx = 1, sy = 1): Lobus[] =>
  Array.from({ length: n }, (_, i) => { const a = (-135 + i * (n > 1 ? 360 / n : 0) + Math.sin(t * 0.6 + i) * 3) * Math.PI / 180, q = r * (n > 2 ? 0.37 : 0.26);
    return [Math.cos(a) * q * sx + r * 0.05, Math.sin(a) * q * sy, r * (0.27 + R(seed + i, 7) * 0.03), (a * 180) / Math.PI + 90 + (R(seed + i, 8) - 0.5) * 40]; });

/** neutrofil (C06, C13): protagonis. rim = cincin kuning tipis di luar kontur bawah (penanda protagonis, 03-visual.json) */
export const Neutrofil: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed?: number; sx?: number; sy?: number; rot?: number; lobus?: number; rim?: boolean; redam?: number; nyala?: number; gaya?: GayaNeutrofil }> = ({ x, y, r, S, t, seed = 3, sx = 1, sy = 1, rot = 0, lobus = 4, rim = false, redam = 0, nyala = 1, gaya = NEUTROFIL_HIDUP }) => {
  const badan = gumpal(0, 0, r * sx, r * sy, seed, 0.05, 12, t);
  const Sx: V2 = [S[0] - x, S[1] - y];
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${rot})`}>
      <BadanNeutrofil d={badan} cx={0} cy={0} r={r} S={Sx} t={t} lob={tataLobus(lobus, r, seed, t, sx, sy)} seed={seed} g={gaya} redam={redam} nyala={nyala} />
      <path d={sabit(0, 0, r * sx * 0.86, r * sy * 0.86, -75, -25, 0.06)} fill={gaya.kilau} opacity={0.75} />
      <ellipse cx={f(r * sx * 0.42)} cy={f(-r * sy * 0.6)} rx={f(r * 0.12)} ry={f(r * 0.05)} fill="#fff" opacity={0.6} transform={`rotate(-40 ${f(r * sx * 0.42)} ${f(-r * sy * 0.6)})`} />
      {rim && <path d={busur(r * sx * 0.99, r * sy * 0.99, 30, 150, 0.04)} fill={RIM} opacity={0.95} />}
    </g>);
};

/** Neutrofil menyelinap lewat sambungan dinding (C10): satu badan jam pasir, bagian atas di pembuluh, leher di celah (y0), bagian bawah di jaringan. k 0..1 = seberapa jauh keluar. */
export const NeutrofilJamPasir: React.FC<{ x: number; y0: number; r: number; k: number; S: V2; t: number; celah: number }> = ({ x, y0, r, k, S, t, celah }) => {
  const A = r * Math.sqrt(1 - 0.75 * k), B = r * Math.sqrt(0.2 + 0.75 * k), ya = y0 - A * 0.92, yb = y0 + B * 0.92, c = celah * 0.55;
  const w = Math.sin(t * 2) * 2;
  const d = `M${f(-c)} ${f(y0)}C${f(-c)} ${f(y0 - A * 0.35)} ${f(-A * 0.96)} ${f(ya + A * 0.55)} ${f(-A)} ${f(ya)}A${f(A)} ${f(A * 0.96 + w)} 0 1 1 ${f(A)} ${f(ya)}C${f(A * 0.96)} ${f(ya + A * 0.55)} ${f(c)} ${f(y0 - A * 0.35)} ${f(c)} ${f(y0)}C${f(c)} ${f(y0 + B * 0.35)} ${f(B * 0.96)} ${f(yb - B * 0.55)} ${f(B)} ${f(yb)}A${f(B)} ${f(B * 0.94 - w)} 0 1 1 ${f(-B)} ${f(yb)}C${f(-B * 0.96)} ${f(yb - B * 0.55)} ${f(-c)} ${f(y0 + B * 0.35)} ${f(-c)} ${f(y0)}Z`;
  const Sx: V2 = [S[0] - x, S[1]];
  // lobus pindah satu per satu: posisi tiap lobus bergerak dari bulatan atas lewat leher ke bulatan bawah
  const lob: Lobus[] = Array.from({ length: 4 }, (_, i) => { const u = Math.min(1, Math.max(0, k * 4 - (3 - i) * 0.75)), atas: V2 = [(i % 2 ? 1 : -1) * A * 0.38, ya + (i < 2 ? -A * 0.3 : A * 0.25)], bawah: V2 = [(i % 2 ? 1 : -1) * B * 0.38, yb + (i < 2 ? B * 0.3 : -B * 0.25)];
    const e = u * u * (3 - 2 * u), py = atas[1] + (bawah[1] - atas[1]) * e, lebar = Math.abs(py - y0) < r * 0.3 ? 0.35 : 1;
    return [(atas[0] + (bawah[0] - atas[0]) * e) * lebar, py, r * 0.21 * (lebar < 1 ? 0.75 : 1), (i % 2 ? 30 : -30) + (lebar < 1 ? 90 : 0)]; });
  return (
    <g transform={`translate(${f(x)} 0)`}>
      <BadanNeutrofil d={d} cx={0} cy={y0} r={r} S={Sx} t={t} lob={lob} seed={7} g={NEUTROFIL_HIDUP} nButir={90} area={[[0, ya, A, A], [0, yb, B, B]]} />
      <path d={sabit(0, ya, A * 0.86, A * 0.84, -80, -25, 0.06)} fill="#fff" opacity={0.75} />
      <path d={`M${f(0)} ${f(yb)}`} />
      <g transform={`translate(0 ${f(yb)})`}><path d={busur(B * 1.03, B * 1.0, 30, 150, 0.06)} fill={RIM} opacity={0.95} /></g>
    </g>);
};

/** gerombolan Staphylococcus (C27): bola keemasan berdempet seperti anggur, bukan batang */
export const Staph: React.FC<{ x: number; y: number; r: number; n: number; S: V2; t: number; seed?: number; redam?: number }> = ({ x, y, r, n, S, t, seed = 1, redam = 0 }) => {
  const w = redam ? pudar(STAPH, "#3a1a5a", redam) : STAPH;
  const p = Array.from({ length: n }, (_, i) => { const a = i * 2.399 + seed, q = r * 1.75 * Math.sqrt(i / n); return [x + Math.cos(a) * q + Math.sin(t * 1.3 + i) * r * 0.05, y + Math.sin(a) * q * 0.85] as V2; }).sort((a, b) => a[1] - b[1]);
  return (<g>
    <Cahaya x={x} y={y} r={r * 4} c="#ffd23a" o={0.18 * (1 - redam)} />
    {p.map(([px, py], i) => <g key={i}>
      <Organ d={bulat(px, py, r)} x={px} y={py} r={r} w={w} S={S} terang />
      <path d={sabit(px, py, r * 0.8, r * 0.8, -140, -60, 0.08)} fill="#fffbe0" opacity={0.85} />
    </g>)}
  </g>);
};

/**
 * Dinding venula (C10, C30): satu lapis sel endotel pipih seperti ubin, bersambung rapat; sambungan lebih terang.
 * Pita mendatar dari x0 ke x1 di y, tebal h, lengkung b (piksel di tengah). celahX = posisi sambungan yang dilewati.
 */
export const DindingVenula: React.FC<{ x0: number; x1: number; y: number; h: number; S: V2; t: number; n?: number; b?: number; celahX?: number; buka?: number; nyala?: number; seed?: number }> = ({ x0, x1, y, h, S, t, n = 7, b = 0, celahX, buka = 0, nyala = 0, seed = 2 }) => {
  const xs = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n + (i > 0 && i < n ? (R(seed + i, 3) - 0.5) * (x1 - x0) / n * 0.3 : 0));
  if (celahX !== undefined) { let j = 1, d = 1e9; xs.forEach((v, i) => { if (i > 0 && i < n && Math.abs(v - celahX) < d) { d = Math.abs(v - celahX); j = i; } }); xs[j] = celahX; }
  const yy = (x: number) => y + b * (1 - ((x - (x0 + x1) / 2) / ((x1 - x0) / 2)) ** 2);
  const w = nyala ? (ENDO.map((c, i) => i === 3 ? "#e8fff8" : c) as Warna) : ENDO;
  return (<g>
    {xs.slice(0, -1).map((a, i) => { const z = xs[i + 1], g = (celahX !== undefined && Math.abs(z - celahX) < 1 ? buka : 0) + 3, g0 = (celahX !== undefined && Math.abs(a - celahX) < 1 ? buka : 0) + 3;
      const A = a + g0, Z = z - g, ya = yy(A), yz = yy(Z), tb = h * (0.42 + 0.08 * Math.sin(i * 1.7 + seed)), mid = (A + Z) / 2, ym = yy(mid);
      const d = `M${f(A)} ${f(ya - h * 0.3)}Q${f(mid)} ${f(ym - tb - h * 0.12)} ${f(Z)} ${f(yz - h * 0.3)}L${f(Z)} ${f(yz + h * 0.3)}Q${f(mid)} ${f(ym + tb + h * 0.06)} ${f(A)} ${f(ya + h * 0.3)}Z`;
      return <g key={i}>
        <Organ d={d} x={mid} y={ym} r={h * 1.4} w={w} S={S}>
          <path d={`M${f(A)} ${f(ya + h * 0.12)}Q${f(mid)} ${f(ym + tb * 0.5)} ${f(Z)} ${f(yz + h * 0.12)}L${f(Z)} ${f(yz + h * 0.4)}Q${f(mid)} ${f(ym + tb + h * 0.1)} ${f(A)} ${f(ya + h * 0.4)}Z`} fill={ENDO[1]} opacity={0.8} />
          <Organ d={gumpal(mid + Math.sin(i) * h * 0.4, ym - h * 0.08, h * 0.8, h * 0.3, seed + i, 0.1, 8, t)} x={mid} y={ym} r={h * 0.6} w={["#04303e", "#0a5868", "#1a8a92", "#6ad8d0"]} S={S} />
        </Organ>
        <path d={`M${f(A + 6)} ${f(ya - h * 0.36)}Q${f(mid)} ${f(ym - tb - h * 0.1)} ${f(Z - 6)} ${f(yz - h * 0.36)}`} stroke={ENDO[3]} strokeWidth={h * 0.07} fill="none" strokeLinecap="round" opacity={0.55 + 0.3 * nyala} />
      </g>; })}
    {nyala > 0 && <Cahaya x={(x0 + x1) / 2} y={y} r={(x1 - x0) * 0.4} c="#6ff0dc" o={0.25 * nyala} layar />}
  </g>);
};

/** serpihan kayu (C20): baji panjang berserat, ujung runcing, pangkal patah. Arah dari pangkal (x,y) ke ujung sudut a (derajat). */
export const SerpihKayu: React.FC<{ x: number; y: number; len: number; w: number; a: number; S: V2; seed?: number }> = ({ x, y, len, w, a, S, seed = 4 }) => {
  const d = `M0 ${f(-w / 2)}L${f(w * 0.15)} ${f(-w * 0.62)}L${f(w * 0.32)} ${f(-w * 0.48)}L${f(len * 0.55)} ${f(-w * 0.36)}L${f(len)} 0L${f(len * 0.6)} ${f(w * 0.4)}L${f(w * 0.28)} ${f(w * 0.52)}L${f(w * 0.08)} ${f(w * 0.6)}Z`;
  const an = (a * Math.PI) / 180, L: V2 = [(S[0] - x) * Math.cos(an) + (S[1] - y) * Math.sin(an), -(S[0] - x) * Math.sin(an) + (S[1] - y) * Math.cos(an)];
  return (<g transform={`translate(${f(x)} ${f(y)}) rotate(${a})`}>
    <Organ d={d} x={len * 0.4} y={0} r={w * 1.2} w={KAYU} S={L}>
      {Array.from({ length: 7 }, (_, i) => { const yy = -w * 0.42 + (i / 6) * w * 0.84; return <path key={i} d={`M${f(w * 0.2)} ${f(yy)}Q${f(len * 0.5)} ${f(yy * 0.75 + (R(seed + i, 2) - 0.5) * w * 0.12)} ${f(len * (0.8 + R(seed + i, 3) * 0.15))} ${f(yy * 0.15)}`} stroke={i % 2 ? KAYU[1] : KAYU[3]} strokeWidth={w * 0.045} fill="none" opacity={i % 2 ? 0.6 : 0.4} strokeLinecap="round" />; })}
    </Organ>
  </g>);
};

/** ujung jari dari samping (luar), condong: (x, y) pusat lengkung ujung, a = arah dari ujung ke pangkal (derajat).
 *  Bantalan di sisi v positif, kuku di sisi v negatif dekat ujung, lipatan kulit melengkung di bantalan. Anak digambar di dalam kulit. */
export const jariTitik = (x: number, y: number, a: number) => { const an = (a * Math.PI) / 180, c = Math.cos(an), s = Math.sin(an); return (u: number, v: number): V2 => [x + u * c - v * s, y + u * s + v * c]; };
export const UjungJari: React.FC<{ x: number; y: number; r: number; a?: number; L?: number; S: V2; t: number; merah?: number; kuku?: boolean; children?: React.ReactNode }> = ({ x, y, r, a = 0, L = 2200, S, t, merah = 0, kuku = true, children }) => {
  const P = jariTitik(x, y, a), q = (u: number, v: number) => { const [X, Y] = P(u, v); return `${f(X)} ${f(Y)}`; }, K = 0.5523;
  const d = `M${q(L, -r * 1.06)}C${q(L * 0.5, -r * 1.04)} ${q(r * 0.6, -r)} ${q(0, -r)}C${q(-r * K, -r)} ${q(-r, -r * K)} ${q(-r, 0)}C${q(-r, r * K)} ${q(-r * K, r)} ${q(0, r)}C${q(r * 0.8, r * 1.02)} ${q(L * 0.5, r * 1.1)} ${q(L, r * 1.14)}Z`;
  const w: Warna = merah ? (KULIT.map((c, i) => i === 2 ? "#e8705e" : c) as Warna) : KULIT;
  const lip = (rr: number, a0: number, a1: number) => { const p = (th: number, m = 1) => q(rr * m * Math.cos((th * Math.PI) / 180), rr * m * Math.sin((th * Math.PI) / 180)); return `M${p(a0)}Q${p((a0 + a1) / 2, 1.12)} ${p(a1)}`; };
  const kd = `M${q(r * 0.05, -r * 0.97)}C${q(r * 0.5, -r * 1.06)} ${q(r * 1.3, -r * 1.1)} ${q(r * 1.75, -r * 1.06)}L${q(r * 1.8, -r * 0.8)}C${q(r * 1.2, -r * 0.84)} ${q(r * 0.5, -r * 0.8)} ${q(r * 0.12, -r * 0.7)}Z`;
  return (<g>
    <Organ d={d} x={x} y={y} r={r * 1.3} w={w} S={S}>
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={lip(r * (0.92 - i * 0.07), 105 + i * 3, 205 - i * 4)} stroke={KULIT[1]} strokeWidth={r * 0.018} fill="none" opacity={0.3} strokeLinecap="round" />)}
      {merah > 0 && <Cahaya x={P(-r * 0.4, r * 0.5)[0]} y={P(-r * 0.4, r * 0.5)[1]} r={r * 0.7} c="#ff4a4a" o={0.45 * merah} />}
      {children}
    </Organ>
    {kuku && <Organ d={kd} x={P(r, -r * 0.9)[0]} y={P(r, -r * 0.9)[1]} r={r * 0.7} w={["#8a4a5a", "#d8909a", "#f6c4c0", "#fff4ee"]} S={S} terang>
      <path d={`M${q(r * 0.12, -r * 0.74)}C${q(r * 0.5, -r * 0.82)} ${q(r * 1.2, -r * 0.86)} ${q(r * 1.8, -r * 0.82)}`} stroke="#fff4ee" strokeWidth={r * 0.05} fill="none" opacity={0.6} strokeLinecap="round" />
    </Organ>}
    <path d={sabit(x, y, r * 1.0, r * 1.0, a + 200, a + 250, 0.04)} fill="#ffe8d4" opacity={0.7} />
  </g>);
};

/** papan kayu kasar sumber serpihan (landmark s01): bilah berserat dengan tepi patah */
export const PapanKayu: React.FC<{ x: number; y: number; w: number; h: number; a: number; S: V2; seed?: number }> = ({ x, y, w, h, a, S, seed = 9 }) => {
  const an = (a * Math.PI) / 180, L: V2 = [(S[0] - x) * Math.cos(an) + (S[1] - y) * Math.sin(an), -(S[0] - x) * Math.sin(an) + (S[1] - y) * Math.cos(an)];
  const pat = Array.from({ length: 9 }, (_, i) => `${f(w * (0.55 + i * 0.05))} ${f(-h / 2 + (i % 2 ? h * 0.1 : 0) + R(seed + i, 1) * h * 0.06)}`).join("L");
  return (<g transform={`translate(${f(x)} ${f(y)}) rotate(${a})`}>
    <Organ d={`M${f(-w)} ${f(-h / 2)}L${pat}L${f(w)} ${f(-h / 2)}L${f(w)} ${f(h / 2)}L${f(-w)} ${f(h / 2)}Z`} x={0} y={0} r={h * 2} w={KAYU} S={L}>
      {Array.from({ length: 11 }, (_, i) => { const yy = -h * 0.42 + (i / 10) * h * 0.84; return <path key={i} d={`M${f(-w)} ${f(yy)}C${f(-w * 0.3)} ${f(yy + (R(seed + i, 2) - 0.5) * h * 0.2)} ${f(w * 0.3)} ${f(yy - (R(seed + i, 3) - 0.5) * h * 0.2)} ${f(w)} ${f(yy)}`} stroke={i % 2 ? KAYU[0] : KAYU[3]} strokeWidth={h * 0.025} fill="none" opacity={i % 2 ? 0.5 : 0.3} />; })}
      <ellipse cx={-w * 0.3} cy={h * 0.05} rx={h * 0.2} ry={h * 0.09} fill={KAYU[0]} opacity={0.5} />
    </Organ>
  </g>);
};

/** jaringan dermis: serat kolagen bergelombang menyilang (L2/L3) */
export const Serat: React.FC<{ n: number; seed: number; box: [number, number, number, number]; c: string; t: number; w?: number; o?: number }> = ({ n, seed, box, c, t, w = 10, o = 0.6 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const y = box[1] + R(seed + i, 1) * box[3], x = box[0] + R(seed + i, 2) * box[2] * 0.95, L = box[2] * (0.12 + R(seed + i, 3) * 0.2), a = (R(seed + i, 4) - 0.5) * 0.5;
    const pts = Array.from({ length: 9 }, (_, k) => { const u = k / 8; return `${f(x + Math.cos(a) * L * u)} ${f(y + Math.sin(a) * L * u + Math.sin(u * 9 + i + t * 0.6) * w * 1.2)}`; });
    return <path key={i} d={`M${pts.join("L")}`} stroke={c} strokeWidth={w * (0.6 + R(seed + i, 5))} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.5 + R(seed + i, 6) * 0.5} />; })}</g>);

/** trombosit (C29): keping kecil tanpa inti, sepertiga sampai setengah diameter sel darah merah */
export const Trombosit: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed: number; o?: number }> = ({ x, y, r, S, t, seed, o = 1 }) => (
  <g opacity={o}><Organ d={gumpal(x, y, r, r * 0.62, seed, 0.18, 7, t)} x={x} y={y} r={r} w={["#5a2a4a", "#a8608a", "#e8a8c8", "#fff0f6"]} S={S} terang>
    {[0, 1, 2].map((i) => <circle key={i} cx={x + (R(seed + i, 2) - 0.5) * r} cy={y + (R(seed + i, 3) - 0.5) * r * 0.5} r={r * 0.12} fill="#8a3a6a" opacity={0.6} />)}
  </Organ></g>);

export { pudar, Cahaya, Organ, sabit, bulat, gumpal, tirus };
export type { Warna };

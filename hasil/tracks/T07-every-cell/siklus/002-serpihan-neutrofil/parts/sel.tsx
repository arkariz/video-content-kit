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
export const N_BADAN: Warna = ["#2c1a62", "#5e48b4", "#a894ec", "#f2ecff"]; // neutrofil: lilac pucat tembus
export const N_INTI: Warna = ["#140848", "#2a1890", "#4a34c8", "#9c8cff"]; // inti berlobus ungu
export const STAPH: Warna = ["#4a2c00", "#a8780e", "#ffcc34", "#fff3b4"];
export const ENDO: Warna = ["#06283a", "#0f6476", "#2fb8b0", "#b8fff0"]; // sel dinding venula, toska
export const KAYU: Warna = ["#2e1608", "#6a3a18", "#b8783a", "#ffd494"];
export const KULIT: Warna = ["#3a1024", "#8a3848", "#dc8474", "#ffd2b4"];
export const RIM = "#ffe24a";

/**
 * Neutrofil (C06): sel bulat lunak, inti 2-5 lobus tersambung benang, sitoplasma penuh butiran halus.
 * sx/sy meregang badan (memipih saat menempel), lobus = jumlah lobus, rim = protagonis berim kuning.
 */
export const Neutrofil: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed?: number; sx?: number; sy?: number; rot?: number; lobus?: number; rim?: boolean; redam?: number; nyala?: number; wb?: Warna; wi?: Warna; butir?: string }> = ({ x, y, r, S, t, seed = 3, sx = 1, sy = 1, rot = 0, lobus = 4, rim = false, redam = 0, nyala = 1, wb = N_BADAN, wi = N_INTI, butir = "#f3a6dc" }) => {
  const b = redam ? pudar(wb, "#3a1a5a", redam) : wb, n = redam ? pudar(wi, "#3a1a5a", redam) : wi;
  const badan = gumpal(0, 0, r * sx, r * sy, seed, 0.06, 12, t);
  // lobus inti melengkung seperti huruf C, tersambung benang
  const L = Array.from({ length: lobus }, (_, i) => { const a = (-150 + (i / Math.max(1, lobus - 1)) * 200 + Math.sin(t * 0.7 + i) * 4) * Math.PI / 180, q = r * 0.34;
    return [Math.cos(a) * q * sx, Math.sin(a) * q * sy + r * 0.04, r * (0.19 + R(seed + i, 7) * 0.05)] as [number, number, number]; });
  const Sx: V2 = [S[0] - x, S[1] - y];
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${rot})`}>
      <Cahaya x={0} y={0} r={r * 1.75} c="#b49cff" o={0.32 * nyala} />
      <Organ d={badan} x={0} y={0} r={r} w={b} S={Sx} terang>
        {/* butiran halus: senjata (C14), lebih rapat di tepi */}
        {Array.from({ length: 46 }, (_, i) => { const a = i * 2.399 + seed, q = Math.sqrt((i + 0.5) / 46) * r * 0.86, k = r * (0.018 + R(seed + i, 11) * 0.022);
          return <circle key={i} cx={f(Math.cos(a) * q * sx)} cy={f(Math.sin(a) * q * sy)} r={f(k)} fill={i % 4 ? butir : "#ffd9f0"} opacity={0.75} />; })}
        {/* benang penghubung lobus */}
        {L.slice(1).map((p, i) => <path key={i} d={`M${f(L[i][0])} ${f(L[i][1])}Q${f((L[i][0] + p[0]) / 2 + r * 0.06)} ${f((L[i][1] + p[1]) / 2 + r * 0.05)} ${f(p[0])} ${f(p[1])}`} stroke={n[1]} strokeWidth={r * 0.045} fill="none" strokeLinecap="round" />)}
        {L.map(([px, py, k], i) => <Organ key={i} d={gumpal(px, py, k, k * 0.82, seed + 20 + i, 0.12, 8, t)} x={px} y={py} r={k} w={n} S={Sx}>
          <path d={gumpal(px + k * 0.15, py + k * 0.1, k * 0.38, k * 0.3, seed + 40 + i, 0.2, 7)} fill={n[0]} opacity={0.45} /></Organ>)}
      </Organ>
      {/* sabit highlight membran dan titik kilap */}
      <path d={sabit(0, 0, r * sx * 0.9, r * sy * 0.88, -125, -55, 0.05)} fill="#ffffff" opacity={0.7} />
      <circle cx={f(-r * sx * 0.36)} cy={f(-r * sy * 0.7)} r={f(r * 0.035)} fill="#fff" opacity={0.85} />
      {rim && <path d={sabit(0, 0, r * sx * 1.02, r * sy * 1.02, 20, 150, 0.035)} fill={RIM} opacity={0.95} />}
    </g>);
};

/** Neutrofil menyelinap lewat sambungan dinding (C10): bagian atas di pembuluh, leher di celah (y0), bagian bawah di jaringan. k 0..1 = seberapa jauh keluar. */
export const NeutrofilJamPasir: React.FC<{ x: number; y0: number; r: number; k: number; S: V2; t: number; celah: number }> = ({ x, y0, r, k, S, t, celah }) => {
  const atas = r * (1 - 0.55 * k), bawah = r * (0.25 + 0.75 * k), ya = y0 - atas * 0.85, yb = y0 + bawah * 0.85;
  const Sx: V2 = [S[0] - x, S[1]];
  const inti = (px: number, py: number, kk: number, i: number) => <Organ key={i} d={gumpal(px, py, kk, kk * 0.8, 60 + i, 0.12, 8, t)} x={px} y={py} r={kk} w={N_INTI} S={Sx} />;
  return (
    <g transform={`translate(${f(x)} 0)`}>
      <Cahaya x={0} y={y0} r={r * 1.9} c="#b49cff" o={0.34} />
      <Organ d={gumpal(0, ya, atas, atas * 0.92, 5, 0.06, 12, t)} x={0} y={ya} r={atas} w={N_BADAN} S={Sx} terang>
        {Array.from({ length: Math.round(30 * (1 - k * 0.6)), }, (_, i) => { const a = i * 2.399, q = Math.sqrt((i + 0.5) / 30) * atas * 0.85; return <circle key={i} cx={f(Math.cos(a) * q)} cy={f(ya + Math.sin(a) * q)} r={f(r * 0.026)} fill="#f3a6dc" opacity={0.75} />; })}
        {k < 0.75 && inti(-atas * 0.25, ya + atas * 0.15, r * 0.2, 1)}
      </Organ>
      <g transform={`translate(0 ${f(ya)})`}><Organ d={tirus([0, (yb - ya) * 0.5], [0, yb - ya], celah * 1.6, celah * 1.6)} x={0} y={(yb - ya) / 2} r={celah} w={N_BADAN} S={[Sx[0], Sx[1] - ya]} terang /></g>
      <Organ d={gumpal(0, yb, bawah, bawah * 0.9, 9, 0.07, 12, t)} x={0} y={yb} r={bawah} w={N_BADAN} S={Sx} terang>
        {Array.from({ length: Math.round(12 + 30 * k) }, (_, i) => { const a = i * 2.399 + 1, q = Math.sqrt((i + 0.5) / (12 + 30 * k)) * bawah * 0.85; return <circle key={i} cx={f(Math.cos(a) * q)} cy={f(yb + Math.sin(a) * q)} r={f(r * 0.026)} fill="#f3a6dc" opacity={0.75} />; })}
        {[0, 1, 2].map((i) => inti((i - 1) * bawah * 0.34, yb + (i === 1 ? -bawah * 0.12 : bawah * 0.08), r * (0.17 + 0.03 * k), 2 + i))}
        {k >= 0.75 && inti(bawah * 0.1, yb + bawah * 0.4, r * 0.16, 9)}
      </Organ>
      <path d={sabit(0, yb, bawah * 0.88, bawah * 0.82, -130, -60, 0.05)} fill="#fff" opacity={0.65} />
      <path d={sabit(0, ya, atas * 0.88, atas * 0.82, -130, -60, 0.05)} fill="#fff" opacity={0.6} />
      <path d={sabit(0, yb, bawah * 1.02, bawah * 0.94, 20, 150, 0.035)} fill={RIM} opacity={0.95} />
      <path d={sabit(0, ya, atas * 1.02, atas * 0.94, -200, -120, 0.035)} fill={RIM} opacity={0.8} />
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
          <path d={gumpal(mid + Math.sin(i) * h * 0.4, ym, h * 0.75, h * 0.2, seed + i, 0.1, 8, t)} fill={ENDO[0]} opacity={0.6} />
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

/** ujung jari dari samping (luar): kubah kulit dengan alur sidik jari; anak digambar di atas kulit */
export const UjungJari: React.FC<{ x: number; y: number; r: number; S: V2; t: number; merah?: number; children?: React.ReactNode }> = ({ x, y, r, S, t, merah = 0, children }) => {
  const d = `M${f(x - r * 1.5)} ${f(y + r * 1.4)}C${f(x - r * 1.45)} ${f(y - r * 0.2)} ${f(x - r * 0.9)} ${f(y - r)} ${f(x + r * 0.05)} ${f(y - r)}C${f(x + r * 0.95)} ${f(y - r)} ${f(x + r * 1.5)} ${f(y - r * 0.15)} ${f(x + r * 1.55)} ${f(y + r * 1.4)}Z`;
  const w: Warna = merah ? (KULIT.map((c, i) => i === 2 ? "#e8705e" : c) as Warna) : KULIT;
  return (<g>
    <Organ d={d} x={x} y={y} r={r * 1.3} w={w} S={S}>
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${f(x - r * (0.25 + i * 0.09))} ${f(y + r * 1.4)}C${f(x - r * (0.25 + i * 0.09))} ${f(y - r * (0.55 - i * 0.02))} ${f(x + r * (0.25 + i * 0.09))} ${f(y - r * (0.55 - i * 0.02))} ${f(x + r * (0.25 + i * 0.09))} ${f(y + r * 1.4)}`} stroke={KULIT[1]} strokeWidth={r * 0.016} fill="none" opacity={0.32} />)}
      {merah > 0 && <Cahaya x={x - r * 0.1} y={y - r * 0.75} r={r * 0.6} c="#ff4a4a" o={0.45 * merah} />}
      {children}
    </Organ>
    <path d={sabit(x, y + r * 0.1, r * 1.38, r * 1.1, -150, -95, 0.035)} fill="#ffe8d4" opacity={0.75} />
  </g>);
};

/** jaringan dermis: serat kolagen bergelombang menyilang (L2/L3) */
export const Serat: React.FC<{ n: number; seed: number; box: [number, number, number, number]; c: string; t: number; w?: number; o?: number }> = ({ n, seed, box, c, t, w = 10, o = 0.6 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const y = box[1] + R(seed + i, 1) * box[3], x = box[0] + R(seed + i, 2) * box[2] * 0.3, L = box[2] * (0.5 + R(seed + i, 3) * 0.6), a = (R(seed + i, 4) - 0.5) * 0.5;
    const pts = Array.from({ length: 9 }, (_, k) => { const u = k / 8; return `${f(x + Math.cos(a) * L * u)} ${f(y + Math.sin(a) * L * u + Math.sin(u * 9 + i + t * 0.6) * w * 1.2)}`; });
    return <path key={i} d={`M${pts.join("L")}`} stroke={c} strokeWidth={w * (0.6 + R(seed + i, 5))} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.5 + R(seed + i, 6) * 0.5} />; })}</g>);

/** trombosit (C29): keping kecil tanpa inti, sepertiga sampai setengah diameter sel darah merah */
export const Trombosit: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed: number; o?: number }> = ({ x, y, r, S, t, seed, o = 1 }) => (
  <g opacity={o}><Organ d={gumpal(x, y, r, r * 0.62, seed, 0.18, 7, t)} x={x} y={y} r={r} w={["#5a2a4a", "#a8608a", "#e8a8c8", "#fff0f6"]} S={S} terang>
    {[0, 1, 2].map((i) => <circle key={i} cx={x + (R(seed + i, 2) - 0.5) * r} cy={y + (R(seed + i, 3) - 0.5) * r * 0.5} r={r * 0.12} fill="#8a3a6a" opacity={0.6} />)}
  </Organ></g>);

export { pudar, Cahaya, Organ, sabit, bulat, gumpal, tirus };
export type { Warna };

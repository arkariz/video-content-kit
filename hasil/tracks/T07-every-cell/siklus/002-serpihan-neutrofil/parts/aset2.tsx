// T07 siklus 002: aset kelompok 1 (s02 sampai s11). Rendering datar bertingkat (Organ, cahaya pusat S), tanpa garis tepi.
// PotonganKulit = penampang kulit ujung jari (C32, C01): epidermis berlapis tanpa pembuluh, dermis berserat dengan venula.
// Kulit ujung jari tidak berambut (kulit telapak), jadi akar rambut dari 03-visual.json sengaja tidak digambar.
// Irisan = jangkar video (irisan di atas alas bercahaya + cincin waktu). Makrofag jingga, sel mast, dial hari dan metafora.
import React from "react";
import { R } from "@r3";
import type { V2 } from "@r3/art";
import { Cahaya, Organ, bulat, gumpal, pudar, sabit, tirus, type Warna, KULIT, ENDO, Serat, SerpihKayu, Staph } from "./sel";
import { Eritrosit } from "../../001-sel-darah-merah/parts/biologi";

const f = (n: number) => n.toFixed(1);
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export const MAKRO: Warna = ["#3a1406", "#b4501a", "#ff9a4a", "#ffd9a0"];
export const MAST: Warna = ["#34082e", "#8a2466", "#d8589a", "#ffc4e0"];
const EPI: Warna[] = [["#4a1a30", "#a04c5a", "#e6987e", "#ffd8bc"], ["#4a1a30", "#9a4658", "#e08c78", "#ffd2b4"], ["#521c34", "#b0606a", "#f0aa8e", "#ffe4c8"]];
const DERMIS = ["#2a0c30", "#4a1640", "#6a2450"]; // jauh ke dekat

/** buat path persegi tumpul */
export const kotakT = (x: number, y: number, w: number, h: number, r: number) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + r)}V${f(y + h - r)}Q${f(x + w)} ${f(y + h)} ${f(x + w - r)} ${f(y + h)}H${f(x + r)}Q${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - r)}V${f(y + r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Z`;

/** venula di dermis dilihat samping: tabung toska berisi aliran sel merah. p = titik [x,y] polyline, nyala 0..1 = terisi/bercahaya */
/** kurva halus lewat titik p (Catmull-Rom ke bezier) */
export const halus = (p: V2[]) => { if (p.length < 3) return `M${p.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}`; let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return d; };
export const Venula: React.FC<{ p: V2[]; w: number; t: number; nyala?: number; laju?: number; lebar?: number }> = ({ p, w, t, nyala = 1, laju = 1, lebar = 1 }) => {
  const d = halus(p), W = w * lebar;
  return (<g>
    <path d={d} stroke="#12051e" strokeWidth={W * 1.25} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} transform={`translate(0 ${f(w * 0.25)})`} />
    <path d={d} stroke={ENDO[1]} strokeWidth={W * 1.1} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={ENDO[2]} strokeWidth={W * 1.1} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + 0.4 * nyala} transform={`translate(0 ${f(-w * 0.12)})`} />
    <path d={d} stroke="#5a0a24" strokeWidth={W * 0.78} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#c8163e" strokeWidth={W * 0.6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.3 + 0.7 * nyala} />
    <path d={d} stroke="#ff6b5a" strokeWidth={W * 0.34} fill="none" strokeLinecap="round" strokeDasharray={`${f(W * 0.5)} ${f(W * 0.55)}`} strokeDashoffset={f(-t * 90 * laju)} opacity={0.85 * nyala} />
    <path d={d} stroke={ENDO[3]} strokeWidth={W * 0.08} fill="none" strokeLinecap="round" opacity={0.55} transform={`translate(0 ${f(-W * 0.46)})`} />
  </g>);
};

/**
 * Penampang kulit ujung jari (C32): kotak [x, y] kiri atas, lebar w, tinggi h. Permukaan bergelombang alur sidik jari,
 * epidermis 22% (sel berlapis yang makin pipih ke atas, tanpa pembuluh), dermis berserat dengan venula bercabang dan saraf.
 * serpih: ujung serpihan di (ux, uy) dengan sudut a dan panjang yang terlihat len (pangkal keluar di atas permukaan).
 */
export type Serpih = { ux: number; uy: number; a: number; len: number; w: number };
export const PotonganKulit: React.FC<{ x: number; y: number; w: number; h: number; S: V2; t: number; serpih?: Serpih; sorotEpi?: number; sorotDermis?: number; isiPembuluh?: number; saraf?: number; merah?: number; children?: React.ReactNode; atas?: React.ReactNode; seed?: number }> = ({ x, y, w, h, S, t, serpih, sorotEpi = 0, sorotDermis = 0, isiPembuluh = 1, saraf = 0, merah = 0, children, atas, seed = 3 }) => {
  const eh = h * 0.22, top = (X: number) => y + Math.sin((X - x) * 0.045) * h * 0.012, batas = (X: number) => y + eh + Math.sin((X - x) * 0.018 + 0.6) * h * 0.035;
  const N = 60, xs = Array.from({ length: N + 1 }, (_, i) => x + (w * i) / N);
  const atasP = xs.map((X) => `${f(X)} ${f(top(X))}`).join("L"), batasP = xs.map((X) => `${f(X)} ${f(batas(X))}`).join("L"), batasR = [...xs].reverse().map((X) => `${f(X)} ${f(batas(X))}`).join("L");
  const epiD = `M${atasP}L${batasR}Z`, derD = `M${batasP}L${f(x + w)} ${f(y + h)}L${f(x)} ${f(y + h)}Z`;
  const id = React.useId().replace(/:/g, "");
  // venula bercabang di dermis (posisi relatif kotak)
  const V = (u: number, v: number): V2 => [x + u * w, y + v * h];
  const pembuluh: V2[][] = [[V(-0.05, 0.64), V(0.1, 0.6), V(0.24, 0.6), V(0.42, 0.67), V(0.6, 0.61), V(0.8, 0.68), V(1.05, 0.62)], [V(0.42, 0.665), V(0.47, 0.55), V(0.53, 0.46), V(0.6, 0.4)], [V(0.8, 0.68), V(0.84, 0.8), V(0.93, 0.9)], [V(0.24, 0.6), V(0.2, 0.5), V(0.23, 0.4)]];
  // sel epidermis: baris dari bawah (bulat) ke atas (pipih, pucat)
  const baris = 6;
  return (<g>
    <defs><clipPath id={`pk${id}`}><path d={`M${atasP}L${f(x + w)} ${f(y + h)}L${f(x)} ${f(y + h)}Z`} /></clipPath></defs>
    <g clipPath={`url(#pk${id})`}>
      {/* dermis: tiga nada plum, serat kolagen bergelombang, sel jaringan kecil */}
      <path d={derD} fill={DERMIS[1]} />
      <path d={derD} fill={DERMIS[2]} opacity={0.55} transform={`translate(0 ${f(-h * 0.02)})`} />
      <Cahaya x={S[0]} y={y + h * 0.35} r={w * 0.45} c="#ff8a5a" o={0.22 + 0.3 * sorotDermis} />
      {merah > 0 && <Cahaya x={serpih ? serpih.ux : x + w / 2} y={serpih ? serpih.uy : y + h * 0.5} r={w * 0.35} c="#ff3a4a" o={0.45 * merah} />}
      <Serat n={26} seed={seed + 5} box={[x - w * 0.05, y + eh + h * 0.08, w * 1.05, h * 0.68]} c="#a04a80" t={t} w={h * 0.008} o={0.5 + 0.3 * sorotDermis} />
      <Serat n={14} seed={seed + 9} box={[x - w * 0.05, y + eh + h * 0.12, w * 1.05, h * 0.6]} c="#d8789a" t={t + 1} w={h * 0.005} o={0.35} />
      {Array.from({ length: 16 }, (_, i) => { const cx = x + R(seed + i, 21) * w, cy = y + eh + h * 0.12 + R(seed + i, 22) * h * 0.62, rr = h * 0.014; return <ellipse key={i} cx={f(cx)} cy={f(cy)} rx={f(rr * 2.2)} ry={f(rr)} fill="#3a1050" opacity={0.7} transform={`rotate(${f(R(seed + i, 23) * 40 - 20)} ${f(cx)} ${f(cy)})`} />; })}
      {/* saraf: benda pucat bercabang (C32 dermis), menyala saat ditekan */}
      <path d={`M${f(x - 10)} ${f(y + h * 0.86)}C${f(x + w * 0.25)} ${f(y + h * 0.8)} ${f(x + w * 0.4)} ${f(y + h * 0.95)} ${f(x + w * 0.7)} ${f(y + h * 0.78)}S${f(x + w * 0.85)} ${f(y + h * 0.5)} ${f(x + w * 0.9)} ${f(y + h * 0.42)}`} stroke="#ffe8a8" strokeWidth={h * (0.008 + 0.008 * saraf)} fill="none" opacity={0.45 + 0.5 * saraf} strokeLinecap="round" />
      {saraf > 0 && <Cahaya x={x + w * 0.7} y={y + h * 0.78} r={h * 0.18} c="#fff0a0" o={0.7 * saraf} />}
      {pembuluh.map((p, i) => <Venula key={i} p={p} w={h * (i === 0 ? 0.055 : 0.03)} t={t} nyala={isiPembuluh} laju={i ? 0.6 : 1} />)}
      {isiPembuluh > 0.5 && <Cahaya x={x + w * 0.42} y={y + h * 0.62} r={w * 0.4} c="#ff4a5a" o={0.18 * isiPembuluh} />}
      {/* epidermis: sel bertumpuk tanpa pembuluh */}
      <path d={epiD} fill={EPI[0][1]} />
      {Array.from({ length: baris }, (_, b) => { const u = b / (baris - 1), cw = h * (0.05 + u * 0.06), chh = eh * (0.2 - u * 0.11), n = Math.ceil(w / cw) + 2, tone = EPI[b % 3];
        return <g key={b}>{Array.from({ length: n }, (_, i) => { const X = x - cw + i * cw + (b % 2) * cw * 0.5, yb = batas(X) + (top(X) - batas(X)) * (u * 0.9 + 0.06), c = u > 0.75 ? "#ffd8c0" : tone[2];
          return <path key={i} d={kotakT(X + 2, yb - chh / 2, cw - 4, chh, Math.min(chh, cw) * 0.45)} fill={c} opacity={0.7 + 0.25 * u} />; })}</g>; })}
      {Array.from({ length: Math.ceil(w / (h * 0.06)) }, (_, i) => { const X = x + i * h * 0.06 + h * 0.03, Y = batas(X) - eh * 0.12; return <circle key={i} cx={f(X)} cy={f(Y)} r={f(h * 0.009)} fill="#6a2440" opacity={0.6} />; })}
      {sorotEpi > 0 && <path d={epiD} fill="#ffe7a8" opacity={0.28 * sorotEpi} />}
      {sorotDermis > 0 && <path d={derD} fill="#ff9a6a" opacity={0.08 * sorotDermis} />}
      {children}
      {/* lapisan tanduk paling atas: pita tipis pucat, alur sidik jari */}
      <path d={`M${atasP}L${[...xs].reverse().map((X) => `${f(X)} ${f(top(X) + eh * 0.13)}`).join("L")}Z`} fill="#ffe4cc" opacity={0.85} />
      {xs.filter((_, i) => i % 3 === 0).map((X, i) => <path key={i} d={`M${f(X - 6)} ${f(top(X) + 3)}Q${f(X + h * 0.012)} ${f(top(X) - h * 0.01)} ${f(X + h * 0.035)} ${f(top(X) + 3)}`} stroke="#fff6ea" strokeWidth={h * 0.006} fill="none" opacity={0.7} strokeLinecap="round" />)}
    </g>
    {serpih && <SerpihKayu x={serpih.ux - Math.cos((serpih.a * Math.PI) / 180) * serpih.len} y={serpih.uy - Math.sin((serpih.a * Math.PI) / 180) * serpih.len} len={serpih.len} w={serpih.w} a={serpih.a} S={S} />}
    {atas}
  </g>);
};

/** sel mast (C sel alarm): bulat lonjong padat berisi butiran besar gelap. lepas 0..1 = butiran disemburkan keluar */
export const SelMast: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed?: number; lepas?: number; redam?: number; nyala?: number }> = ({ x, y, r, S, t, seed = 8, lepas = 0, redam = 0, nyala = 0 }) => {
  const w = redam ? pudar(MAST, "#2a0e40", redam) : MAST, n = 34;
  return (<g>
    {nyala > 0 && <Cahaya x={x} y={y} r={r * 2} c="#ff7ab8" o={0.4 * nyala} />}
    <Organ d={gumpal(x, y, r * 1.12, r * 0.92, seed, 0.08, 11, t)} x={x} y={y} r={r} w={w} S={S} terang>
      <Organ d={bulat(x - r * 0.18, y + r * 0.08, r * 0.3, r * 0.26)} x={x - r * 0.18} y={y + r * 0.08} r={r * 0.3} w={pudar(["#1a0430", "#3a0c5c", "#6a2a90", "#b890e0"], "#2a0e40", redam)} S={S} />
      {Array.from({ length: Math.round(n * (1 - lepas * 0.85)) }, (_, i) => { const a = i * 2.399 + seed, q = r * 0.92 * Math.sqrt((i + 0.5) / n), px = x + Math.cos(a) * q * 1.05, py = y + Math.sin(a) * q * 0.85, k = r * (0.075 + R(seed + i, 3) * 0.04);
        return <g key={i}><circle cx={f(px)} cy={f(py)} r={f(k)} fill={redam ? pudar(["#3a0838", "#3a0838", "#3a0838", "#3a0838"], "#2a0e40", redam)[0] : "#3a0838"} /><circle cx={f(px - k * 0.3)} cy={f(py - k * 0.3)} r={f(k * 0.35)} fill="#ff9ad0" opacity={0.5} /></g>; })}
    </Organ>
    <path d={sabit(x, y, r * 1.0, r * 0.82, -150, -70, 0.08)} fill="#ffe0f0" opacity={0.7 * (1 - redam)} />
    {lepas > 0 && Array.from({ length: 26 }, (_, i) => { const a = i * 2.399 + seed, q = r * (1.05 + lepas * (0.6 + R(seed + i, 5) * 1.6)), k = r * 0.08 * (1 - lepas * 0.4);
      return <g key={`l${i}`} opacity={clamp(1.4 - lepas)}><Cahaya x={x + Math.cos(a) * q} y={y + Math.sin(a) * q} r={k * 3} c="#ff7ab8" o={0.5} /><circle cx={f(x + Math.cos(a) * q)} cy={f(y + Math.sin(a) * q)} r={f(k)} fill="#5a1450" /></g>; })}
  </g>);
};

/** makrofag jaringan (jingga, palet 002): badan besar tak beraturan, lengan lunak, inti berlekuk ginjal, kantong berisi sisa telanan */
export const Makrofag: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed?: number; redam?: number; nyala?: number; lengan?: [number, number][]; raih?: number }> = ({ x, y, r, S, t, seed = 5, redam = 0, nyala = 0, lengan = [[-160, 0.8], [-30, 0.7], [70, 0.9], [150, 0.6]], raih = 0 }) => {
  const w = redam ? pudar(MAKRO, "#2a0e40", redam) : MAKRO;
  const inti: Warna = pudar(["#1e0a3a", "#3c1a6a", "#6a3aa0", "#c0a0ff"], "#2a0e40", redam);
  const ki = `M${f(x - r * 0.42)} ${f(y - r * 0.05)}C${f(x - r * 0.42)} ${f(y - r * 0.38)} ${f(x + r * 0.15)} ${f(y - r * 0.42)} ${f(x + r * 0.2)} ${f(y - r * 0.12)}C${f(x + r * 0.05)} ${f(y - r * 0.02)} ${f(x + r * 0.05)} ${f(y + r * 0.12)} ${f(x + r * 0.2)} ${f(y + r * 0.22)}C${f(x + r * 0.12)} ${f(y + r * 0.45)} ${f(x - r * 0.42)} ${f(y + r * 0.35)} ${f(x - r * 0.42)} ${f(y - r * 0.05)}Z`;
  return (<g>
    {nyala > 0 && <Cahaya x={x} y={y} r={r * 2.2} c="#ffae5a" o={0.38 * nyala} />}
    {lengan.map(([a, p], i) => { const an = ((a + Math.sin(t * 0.7 + i * 1.7) * 6) * Math.PI) / 180, cs = Math.cos(an), sn = Math.sin(an), L = r * (p + (i === 2 ? raih : 0) + Math.sin(t * 0.9 + i) * 0.05), bk = (i % 2 ? 1 : -1) * 0.25;
      const awal: V2 = [x + cs * r * 0.45, y + sn * r * 0.45], m: V2 = [cs * L * 0.55 - sn * r * bk, sn * L * 0.55 + cs * r * bk], u: V2 = [cs * (r * 0.3 + L), sn * (r * 0.3 + L)];
      return <g key={i} transform={`translate(${f(awal[0])} ${f(awal[1])})`}><Organ d={tirus(m, u, r * 0.55, r * 0.12)} x={m[0]} y={m[1]} r={r * 0.35} w={w} S={[S[0] - awal[0], S[1] - awal[1]]} /><circle cx={f(u[0])} cy={f(u[1])} r={f(r * 0.07)} fill={w[2]} /></g>; })}
    <Organ d={gumpal(x, y, r, r * 0.86, seed, 0.13, 12, t)} x={x} y={y} r={r} w={w} S={S} terang>
      {Array.from({ length: 5 }, (_, i) => { const a = i * 1.9 + 2.2, q = r * 0.55, px = x + Math.cos(a) * q, py = y + Math.sin(a) * q * 0.8, k = r * (0.12 + R(seed + i, 7) * 0.06);
        return <g key={i}><circle cx={f(px)} cy={f(py)} r={f(k)} fill={w[0]} opacity={0.55} /><circle cx={f(px + k * 0.15)} cy={f(py + k * 0.1)} r={f(k * 0.45)} fill={pudar(["#8a5a20", "#8a5a20", "#8a5a20", "#8a5a20"], "#2a0e40", redam)[0]} opacity={0.8} /></g>; })}
      <Organ d={ki} x={x - r * 0.1} y={y} r={r * 0.45} w={inti} S={S} />
      {Array.from({ length: 20 }, (_, i) => { const a = R(seed + i, 11) * 6.283, q = Math.sqrt(R(seed + i, 12)) * r * 0.85; return <circle key={i} cx={f(x + Math.cos(a) * q)} cy={f(y + Math.sin(a) * q * 0.86)} r={f(r * 0.018)} fill={w[3]} opacity={0.55} />; })}
    </Organ>
    <path d={sabit(x, y, r * 0.92, r * 0.8, -150, -80, 0.08)} fill="#fff0d8" opacity={0.7 * (1 - redam)} />
  </g>);
};

/** sel darah putih lain (bukan protagonis): bulat lilac redup, tanpa rim */
export { Eritrosit };

/** Jangkar: irisan ujung jari di atas alas batu bercahaya. Irisan digambar sebagai muka depan (PotonganKulit) + muka atas miring berdesain sidik jari. */
export const Irisan: React.FC<{ cx: number; cy: number; s: number; S: V2; t: number; serpih?: boolean; sorotEpi?: number; sorotDermis?: number; isiPembuluh?: number; cincin?: number; jam?: number; radang?: number; children?: React.ReactNode; atasIris?: React.ReactNode }> = ({ cx, cy, s, S, t, serpih = true, sorotEpi = 0, sorotDermis = 0, isiPembuluh = 1, cincin = 0, jam = 0, radang = 0, children, atasIris }) => {
  const w = 1100 * s, h = 380 * s, x = cx - w / 2, y = cy - h / 2, dz = 70 * s; // dz = kedalaman irisan ke belakang (miring ke atas kanan)
  const batu: Warna = ["#1c0c44", "#36206a", "#5a3a92", "#b090d8"];
  const atas = `M${f(x)} ${f(y)}L${f(x + dz * 0.9)} ${f(y - dz)}L${f(x + w + dz * 0.9)} ${f(y - dz)}L${f(x + w)} ${f(y)}Z`;
  const kanan = `M${f(x + w)} ${f(y)}L${f(x + w + dz * 0.9)} ${f(y - dz)}L${f(x + w + dz * 0.9)} ${f(y + h - dz)}L${f(x + w)} ${f(y + h)}Z`;
  const sx = x + w * 0.56, sy = y; // titik masuk serpihan
  return (<g>
    {/* alas: lempeng batu elips dengan tepi emas menyala */}
    <Cahaya x={cx} y={cy + h * 0.2} r={w * 0.85} c="#ffb84a" o={0.32} />
    <ellipse cx={f(cx + dz * 0.4)} cy={f(y + h + 150 * s)} rx={f(w * 0.78)} ry={f(120 * s)} fill="#06021a" opacity={0.55} />
    <Organ d={`M${f(cx - w * 0.72)} ${f(y + h + 40 * s)}L${f(cx - w * 0.72)} ${f(y + h + 120 * s)}A${f(w * 0.72)} ${f(110 * s)} 0 0 0 ${f(cx + w * 0.72 + dz * 0.5)} ${f(y + h + 120 * s)}L${f(cx + w * 0.72 + dz * 0.5)} ${f(y + h + 40 * s)}Z`} x={cx} y={y + h + 100 * s} r={w * 0.6} w={batu} S={S} />
    <Organ d={bulat(cx + dz * 0.25, y + h + 40 * s, w * 0.72 + dz * 0.25, 110 * s)} x={cx} y={y + h + 40 * s} r={w * 0.5} w={batu} S={S} terang />
    <ellipse cx={f(cx + dz * 0.25)} cy={f(y + h + 40 * s)} rx={f(w * 0.72 + dz * 0.25)} ry={f(110 * s)} fill="none" stroke="#ffc23a" strokeWidth={5 * s} opacity={0.55} />
    {/* cincin waktu di permukaan alas: 4 penanda (menit 0, jam awal, hari 1-3, hari 4) */}
    {cincin > 0 && <CincinWaktu cx={cx + dz * 0.25} cy={y + h + 40 * s} rx={(w * 0.72 + dz * 0.25) * 0.92} ry={110 * s * 0.92} p={jam} t={t} gambar={cincin} s={s} />}
    {/* muka kanan dan atas irisan */}
    <Organ d={kanan} x={x + w + dz * 0.45} y={y + h * 0.45} r={h * 0.6} w={["#1a0628", "#34103c", "#4a1a4c", "#8a4a7a"]} S={S}>
      <path d={`M${f(x + w)} ${f(y)}L${f(x + w + dz * 0.9)} ${f(y - dz)}L${f(x + w + dz * 0.9)} ${f(y - dz + h * 0.22)}L${f(x + w)} ${f(y + h * 0.22)}Z`} fill="#a04c5a" />
    </Organ>
    <Organ d={atas} x={x + w / 2} y={y - dz / 2} r={w * 0.4} w={KULIT} S={S} terang>
      {Array.from({ length: 9 }, (_, i) => { const rx = w * (0.08 + i * 0.07), ry = dz * (0.12 + i * 0.1), mx = x + w * 0.5 + dz * 0.45, my = y - dz * 0.5; return <ellipse key={i} cx={f(mx)} cy={f(my)} rx={f(rx)} ry={f(ry)} stroke="#b0606a" strokeWidth={3 * s} fill="none" opacity={0.45} />; })}
      {radang > 0 && <Cahaya x={sx + dz * 0.4} y={y - dz * 0.5} r={w * 0.22} c="#ff4a4a" o={0.55 * radang} />}
    </Organ>
    <PotonganKulit x={x} y={y} w={w} h={h} S={S} t={t} sorotEpi={sorotEpi} sorotDermis={sorotDermis} isiPembuluh={isiPembuluh} merah={radang}
      serpih={serpih ? { ux: sx + 110 * s, uy: y + h * 0.5, a: 62, len: 330 * s, w: 30 * s } : undefined}>{children}</PotonganKulit>
    {/* tepi atas irisan menyala dari sumber emas */}
    <path d={`M${f(x)} ${f(y)}L${f(x + w)} ${f(y)}`} stroke="#ffd890" strokeWidth={4 * s} opacity={0.7} />
    {atasIris}
  </g>);
};

/** cincin waktu di alas (penanda waktu, kuning #ffe24a): empat titik tahap, jarum p 0..3 (0 menit, 1 jam awal, 2 hari 1-3, 3 hari 4). gambar 0..1 = cincin menggambar diri */
export const CincinWaktu: React.FC<{ cx: number; cy: number; rx: number; ry: number; p: number; t: number; gambar?: number; s?: number }> = ({ cx, cy, rx, ry, p, t, gambar = 1, s = 1 }) => {
  const L = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
  const titik = (k: number): V2 => { const a = -Math.PI / 2 + (k / 4) * Math.PI * 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
  const jarum = titik(p);
  return (<g>
    <ellipse cx={f(cx)} cy={f(cy)} rx={f(rx)} ry={f(ry)} fill="none" stroke="#4a2c10" strokeWidth={14 * s} opacity={0.6 * gambar} />
    <path d={`M${f(cx)} ${f(cy - ry)}A${f(rx)} ${f(ry)} 0 0 1 ${f(cx)} ${f(cy + ry)}A${f(rx)} ${f(ry)} 0 0 1 ${f(cx)} ${f(cy - ry)}`} fill="none" stroke="#ffe24a" strokeWidth={7 * s} strokeDasharray={`${f(L * gambar)} ${f(L * 1.1)}`} opacity={0.9} />
    {[0, 1, 2, 3].map((k) => { const [px, py] = titik(k), on = k <= p + 0.01; return gambar > k / 4 ? <g key={k}><circle cx={f(px)} cy={f(py)} r={f(14 * s)} fill={on ? "#ffe24a" : "#5a3a1a"} /><circle cx={f(px - 4 * s)} cy={f(py - 4 * s)} r={f(5 * s)} fill="#fff6c8" opacity={on ? 0.9 : 0.3} /></g> : null; })}
    {gambar > 0.9 && <g><Cahaya x={jarum[0]} y={jarum[1]} r={60 * s} c="#ffe24a" o={0.6 + Math.sin(t * 4) * 0.1} /><circle cx={f(jarum[0])} cy={f(jarum[1])} r={f(20 * s)} fill="#fff3a0" /></g>}
  </g>);
};

/** dial hari (metaphor): piringan jam emas, jarum menyapu p (0..1 = satu putaran = satu hari) */
export const DialHari: React.FC<{ x: number; y: number; r: number; p: number; t: number; o?: number }> = ({ x, y, r, p, t, o = 1 }) => {
  const a = -Math.PI / 2 + p * Math.PI * 2;
  const sapu = p > 0.001 ? `M${f(x)} ${f(y)}L${f(x)} ${f(y - r * 0.82)}A${f(r * 0.82)} ${f(r * 0.82)} 0 ${p > 0.5 ? 1 : 0} 1 ${f(x + Math.cos(a) * r * 0.82)} ${f(y + Math.sin(a) * r * 0.82)}Z` : "";
  return (<g opacity={o}>
    <Cahaya x={x} y={y} r={r * 1.7} c="#ffc23a" o={0.3} />
    <circle cx={x} cy={y + r * 0.06} r={r * 1.04} fill="#1a0828" opacity={0.6} />
    <Organ d={bulat(x, y, r)} x={x} y={y} r={r} w={["#5a3a08", "#b07a14", "#ffc23a", "#fff0b0"]} S={[x - r, y - r * 2]} terang />
    <circle cx={x} cy={y} r={r * 0.86} fill="#2a1240" />
    {sapu && <path d={sapu} fill="#ffe24a" opacity={0.3} />}
    {Array.from({ length: 24 }, (_, i) => { const b = -Math.PI / 2 + (i / 24) * Math.PI * 2, k = i % 6 ? 0.08 : 0.16; return <path key={i} d={`M${f(x + Math.cos(b) * r * 0.84)} ${f(y + Math.sin(b) * r * 0.84)}L${f(x + Math.cos(b) * r * (0.84 - k))} ${f(y + Math.sin(b) * r * (0.84 - k))}`} stroke="#ffd870" strokeWidth={r * (i % 6 ? 0.02 : 0.04)} strokeLinecap="round" />; })}
    <path d={`M${f(x)} ${f(y)}L${f(x + Math.cos(a) * r * 0.72)} ${f(y + Math.sin(a) * r * 0.72)}`} stroke="#fff3a0" strokeWidth={r * 0.07} strokeLinecap="round" />
    <circle cx={x} cy={y} r={r * 0.09} fill="#ffe24a" />
    <path d={sabit(x, y, r * 0.98, r * 0.98, -150, -70, 0.06)} fill="#fff" opacity={0.5} />
  </g>);
};

/** bola sepak di rumput malam (metaphor C10 skala): panel segi lima gelap */
export const BolaSepak: React.FC<{ x: number; y: number; r: number; S: V2; t: number }> = ({ x, y, r, S }) => {
  const pent = (cx: number, cy: number, k: number, rot: number) => `M${Array.from({ length: 5 }, (_, i) => { const a = rot + (i / 5) * Math.PI * 2; return `${f(cx + Math.cos(a) * k)} ${f(cy + Math.sin(a) * k)}`; }).join("L")}Z`;
  const id = React.useId().replace(/:/g, "");
  return (<g>
    <ellipse cx={x} cy={y + r * 0.95} rx={r * 1.05} ry={r * 0.18} fill="#04020e" opacity={0.6} />
    <defs><clipPath id={`bola${id}`}><circle cx={x} cy={y} r={r} /></clipPath></defs>
    <Organ d={bulat(x, y, r)} x={x} y={y} r={r} w={["#3a3a5a", "#8a8aaa", "#e4e4f0", "#ffffff"]} S={S} terang />
    <g clipPath={`url(#bola${id})`}>
      <path d={pent(x - r * 0.08, y - r * 0.05, r * 0.3, -1.57)} fill="#1a1630" />
      {[0, 1, 2, 3, 4].map((i) => { const a = -1.57 + 0.63 + (i / 5) * Math.PI * 2; return <path key={i} d={pent(x - r * 0.08 + Math.cos(a) * r * 0.82, y - r * 0.05 + Math.sin(a) * r * 0.82, r * 0.26, a)} fill="#1a1630" opacity={0.92} />; })}
      <Cahaya x={x + r * 0.6} y={y + r * 0.6} r={r} c="#0a0820" o={0.45} />
    </g>
    <path d={sabit(x, y, r * 0.95, r * 0.95, -150, -80, 0.07)} fill="#fff" opacity={0.75} />
  </g>);
};

/** sebutir anggur kuning (metaphor = satu sel staph) */
export const Anggur: React.FC<{ x: number; y: number; r: number; S: V2 }> = ({ x, y, r, S }) => (<g>
  <ellipse cx={x} cy={y + r * 0.95} rx={r * 1.1} ry={r * 0.25} fill="#04020e" opacity={0.6} />
  <Organ d={bulat(x, y, r * 0.92, r)} x={x} y={y} r={r} w={["#4a2c00", "#a8780e", "#ffcc34", "#fff3b4"]} S={S} terang />
  <Cahaya x={x} y={y} r={r * 3} c="#ffd23a" o={0.35} />
  <path d={sabit(x, y, r * 0.8, r * 0.85, -140, -60, 0.1)} fill="#fffbe0" opacity={0.85} />
  <path d={`M${f(x)} ${f(y - r)}l${f(r * 0.12)} ${f(-r * 0.3)}`} stroke="#5a3a10" strokeWidth={r * 0.12} strokeLinecap="round" />
</g>);

/** rumput malam (latar depan metafora bola) */
export const Rumput: React.FC<{ y: number; t: number; seed?: number; n?: number }> = ({ y, t, seed = 2, n = 160 }) => (<g>
  <path d={`M-300 ${y}L2300 ${y}L2300 1400L-300 1400Z`} fill="#0e1a2a" />
  {Array.from({ length: n }, (_, i) => { const x = -200 + R(seed + i, 1) * 2400, h = 20 + R(seed + i, 2) * 60, yy = y + R(seed + i, 3) * 380, sw = Math.sin(t * 1.2 + i) * 4;
    return <path key={i} d={`M${f(x)} ${f(yy)}Q${f(x + sw)} ${f(yy - h * 0.6)} ${f(x + sw * 2 + 6)} ${f(yy - h)}`} stroke={i % 3 ? "#1e3a44" : "#2e5a56"} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
</g>);

/** benteng metafora (s11): tembok batu di atas irisan dengan celah di titik serpihan, penjaga jingga di celah, jalan dengan barisan lilac */
export const Benteng: React.FC<{ x0: number; x1: number; y: number; h: number; celah: number; S: V2; t: number; o?: number; maju?: number }> = ({ x0, x1, y, h, celah, S, t, o = 1, maju = 0 }) => {
  const batu: Warna = ["#2a1a3a", "#5a4470", "#9a84a8", "#e4d4e8"], n = 9, bw = (x1 - x0) / n;
  return (<g opacity={o}>
    {Array.from({ length: n }, (_, i) => { const bx = x0 + i * bw; if (Math.abs(bx + bw / 2 - celah) < bw * 0.7) return null;
      return <g key={i}>
        <Organ d={kotakT(bx + 3, y - h, bw - 6, h, 6)} x={bx + bw / 2} y={y - h / 2} r={bw} w={batu} S={S} terang>
          {[0.3, 0.62].map((v, j) => <path key={j} d={`M${f(bx + 3)} ${f(y - h * v)}H${f(bx + bw - 3)}`} stroke={batu[0]} strokeWidth={3} opacity={0.5} />)}
        </Organ>
        <Organ d={kotakT(bx + bw * 0.15, y - h - bw * 0.35, bw * 0.3, bw * 0.38, 4)} x={bx + bw * 0.3} y={y - h} r={bw * 0.3} w={batu} S={S} terang />
        <Organ d={kotakT(bx + bw * 0.58, y - h - bw * 0.35, bw * 0.3, bw * 0.38, 4)} x={bx + bw * 0.73} y={y - h} r={bw * 0.3} w={batu} S={S} terang />
      </g>; })}
    {/* reruntuhan di celah */}
    {Array.from({ length: 7 }, (_, i) => <Organ key={i} d={gumpal(celah + (i - 3) * bw * 0.25, y - 8 - (i % 2) * 14, bw * 0.16, bw * 0.11, i, 0.2, 6)} x={celah} y={y} r={bw * 0.3} w={batu} S={S} />)}
    <Cahaya x={celah} y={y - h * 0.4} r={h * 1.2} c="#ff7a3a" o={0.5} />
    {/* penjaga di celah: figur jingga berbahu bulat (warna makrofag) */}
    {[-1, 1].map((d) => <Penjaga key={d} x={celah + d * bw * 0.55} y={y - 4} s={h * 0.012} S={S} t={t + d} warna={MAKRO} />)}
  </g>);
};
/** figur prajurit sederhana tanpa wajah: kepala bulat, badan tirus, perisai (metaphor) */
export const Penjaga: React.FC<{ x: number; y: number; s: number; S: V2; t: number; warna: Warna }> = ({ x, y, s, S, t, warna }) => {
  const g = Math.sin(t * 3) * 2 * s;
  return (<g transform={`translate(${f(x)} ${f(y + g)}) scale(${f(s)})`}>
    <ellipse cx={0} cy={2} rx={22} ry={6} fill="#06021a" opacity={0.5} />
    <Organ d="M-16 0C-18 -30 -14 -52 0 -56C14 -52 18 -30 16 0Z" x={0} y={-28} r={30} w={warna} S={[S[0] - x, S[1] - y]} terang />
    <Organ d={bulat(0, -68, 13)} x={0} y={-68} r={13} w={warna} S={[S[0] - x, S[1] - y]} terang />
    <Organ d="M6 -48L26 -44L24 -14L8 -10Z" x={16} y={-30} r={16} w={["#1a1030", "#3a2c5a", "#6a5a8a", "#c4b4e0"]} S={[S[0] - x, S[1] - y]} />
  </g>);
};

export { Staph, sabit, Cahaya, Organ, bulat, gumpal, pudar };

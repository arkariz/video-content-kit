// T07 siklus 002: aset kelompok 1 (s02 sampai s11). Rendering datar bertingkat (Organ, cahaya pusat S), tanpa garis tepi.
// PotonganKulit = penampang kulit ujung jari (C32, C01): epidermis berlapis tanpa pembuluh, dermis berserat dengan venula.
// Kulit ujung jari tidak berambut (kulit telapak), jadi akar rambut dari 03-visual.json sengaja tidak digambar.
// Irisan = jangkar video: penampang ujung jari berbentuk jari (bukan balok) di atas cakram cahaya + cincin waktu.
// Makrofag mengikuti acuan 04-kunci-visual/acuan-subjek/01-makrofag.jpg. Sel mast, dial hari, bola dan anggur.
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
  const epiD = `M${atasP}L${batasR}Z`, derD = `M${batasP}L${f(x + w)} ${f(y + h * 1.8)}L${f(x)} ${f(y + h * 1.8)}Z`; // dermis berlanjut keluar bingkai bawah
  const id = React.useId().replace(/:/g, "");
  // venula bercabang di dermis (posisi relatif kotak)
  const V = (u: number, v: number): V2 => [x + u * w, y + v * h];
  const pembuluh: V2[][] = [[V(-0.05, 0.64), V(0.05, 0.6), V(0.14, 0.63), V(0.24, 0.58), V(0.33, 0.62), V(0.42, 0.67), V(0.51, 0.62), V(0.6, 0.6), V(0.7, 0.66), V(0.8, 0.68), V(0.92, 0.63), V(1.05, 0.65)], [V(0.42, 0.665), V(0.45, 0.58), V(0.5, 0.53), V(0.52, 0.46), V(0.58, 0.42), V(0.6, 0.38)], [V(0.8, 0.68), V(0.84, 0.8), V(0.93, 0.9)], [V(0.24, 0.6), V(0.2, 0.5), V(0.23, 0.4)]];
  // sel epidermis: baris dari bawah (bulat) ke atas (pipih, pucat)
  const baris = 6;
  return (<g>
    <defs><clipPath id={`pk${id}`}><path d={`M${atasP}L${f(x + w)} ${f(y + h * 1.8)}L${f(x)} ${f(y + h * 1.8)}Z`} /></clipPath></defs>
    <g clipPath={`url(#pk${id})`}>
      {/* dermis: tiga nada plum, serat kolagen bergelombang, sel jaringan kecil */}
      <path d={derD} fill={DERMIS[1]} />
      <path d={derD} fill={DERMIS[2]} opacity={0.55} transform={`translate(0 ${f(-h * 0.02)})`} />
      <Cahaya x={S[0]} y={y + h * 0.35} r={w * 0.45} c="#ff8a5a" o={0.22 + 0.3 * sorotDermis} />
      {merah > 0 && <Cahaya x={serpih ? serpih.ux : x + w / 2} y={serpih ? serpih.uy : y + h * 0.5} r={w * 0.35} c="#ff3a4a" o={0.45 * merah} />}
      <Serat n={26} seed={seed + 5} box={[x - w * 0.05, y + eh + h * 0.08, w * 1.05, h * 0.68]} c="#a04a80" t={t} w={h * 0.008} o={0.5 + 0.3 * sorotDermis} />
      <Serat n={14} seed={seed + 9} box={[x - w * 0.05, y + eh + h * 0.12, w * 1.05, h * 0.6]} c="#d8789a" t={t + 1} w={h * 0.005} o={0.35} />
      {Array.from({ length: 36 }, (_, i) => { const px = x + R(seed + i, 31) * w, py = y + eh + h * (0.08 + R(seed + i, 32) * 0.85), rr = h * (0.028 + R(seed + i, 33) * 0.024); return <g key={`c${i}`}><path d={gumpal(px, py, rr * 1.3, rr, i, 0.15, 8, t * 0.3)} fill="#5a1a52" opacity={0.55} /><circle cx={f(px)} cy={f(py)} r={f(rr * 0.35)} fill="#7a3a8a" opacity={0.5} /></g>; })}
      <Cahaya x={x + w * 0.6} y={y + eh + h * 0.12} r={w * 0.35} c="#b8587e" o={0.45} />
      {Array.from({ length: 16 }, (_, i) => { const cx = x + R(seed + i, 21) * w, cy = y + eh + h * 0.12 + R(seed + i, 22) * h * 0.62, rr = h * 0.014; return <ellipse key={i} cx={f(cx)} cy={f(cy)} rx={f(rr * 2.2)} ry={f(rr)} fill="#3a1050" opacity={0.7} transform={`rotate(${f(R(seed + i, 23) * 40 - 20)} ${f(cx)} ${f(cy)})`} />; })}
      {/* saraf: benda pucat bercabang (C32 dermis), menyala saat ditekan */}
      <path d={`M${f(x - 10)} ${f(y + h * 0.86)}C${f(x + w * 0.25)} ${f(y + h * 0.8)} ${f(x + w * 0.4)} ${f(y + h * 0.95)} ${f(x + w * 0.7)} ${f(y + h * 0.78)}S${f(x + w * 0.85)} ${f(y + h * 0.5)} ${f(x + w * 0.9)} ${f(y + h * 0.42)}`} stroke="#ffe8a8" strokeWidth={h * (0.008 + 0.008 * saraf)} fill="none" opacity={0.45 + 0.5 * saraf} strokeLinecap="round" />
      {saraf > 0 && <Cahaya x={x + w * 0.7} y={y + h * 0.78} r={h * 0.18} c="#fff0a0" o={0.7 * saraf} />}
      {pembuluh.map((p, i) => <Venula key={i} p={p} w={h * (i === 0 ? 0.055 : 0.03)} t={t} nyala={isiPembuluh} laju={i ? 0.6 : 1} />)}
      {isiPembuluh > 0.5 && <Cahaya x={x + w * 0.42} y={y + h * 0.62} r={w * 0.4} c="#ff4a5a" o={0.18 * isiPembuluh} />}
      {/* kedalaman: dermis makin gelap ke bawah, bayangan kontak di bawah epidermis */}
      <defs><linearGradient id={`pg${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12021e" stopOpacity={0} /><stop offset="0.45" stopColor="#12021e" stopOpacity={0.12} /><stop offset="1" stopColor="#12021e" stopOpacity={0.55} /></linearGradient></defs>
      <rect x={f(x - 20)} y={f(y + eh)} width={f(w + 40)} height={f(h * 1.1)} fill={`url(#pg${id})`} />
      <path d={`M${batasP}`} stroke="#1a0420" strokeWidth={h * 0.07} fill="none" opacity={0.28} transform={`translate(0 ${f(h * 0.022)})`} />
      {/* epidermis: sel bertumpuk tanpa pembuluh */}
      <path d={epiD} fill={EPI[0][1]} />
      {Array.from({ length: baris }, (_, b) => { const u = b / (baris - 1), cw = h * (0.05 + u * 0.06), chh = eh * (0.2 - u * 0.11), n = Math.ceil(w / cw) + 2, tone = EPI[b % 3];
        return <g key={b}>{Array.from({ length: n }, (_, i) => { const X = x - cw + i * cw + (b % 2) * cw * 0.5, yb = batas(X) + (top(X) - batas(X)) * (u * 0.9 + 0.06), c = u > 0.75 ? "#ffd8c0" : tone[2];
          return <g key={i}><path d={kotakT(X + 2, yb - chh / 2, cw - 4, chh, Math.min(chh, cw) * 0.45)} fill={c} opacity={0.7 + 0.25 * u} />
            <path d={kotakT(X + 2 + cw * 0.14, yb - chh * 0.38, (cw - 4) * 0.55, chh * 0.32, chh * 0.16)} fill="#fff4ea" opacity={0.22 + 0.25 * u} />
            {u < 0.6 && <circle cx={f(X + cw * 0.5)} cy={f(yb + chh * 0.05)} r={f(Math.min(chh, cw) * 0.16)} fill="#9a4a5a" opacity={0.45} />}</g>; })}</g>; })}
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

/** makrofag jaringan (acuan 01-makrofag.jpg): badan jingga menyala dengan tonjolan pendek runcing di sekeliling tepi,
 *  inti satu berbentuk ginjal biru mengilap, fagosom bening berisi sisa telanan (bakteri = bola staph, C27), butiran halus.
 *  raih 0..1: satu tonjolan memanjang; mangkuk 0..1: lekuk menelan di sisi kiri. Tanpa garis tepi. */
const MAK_BADAN: Warna = ["#b8360a", "#f07414", "#ffa526", "#ffe27a"];
const MAK_INTI: Warna = ["#0a1e7a", "#1648d0", "#2e8cff", "#bfe8ff"];
const badanMak = (r: number, seed: number, t: number, raih: number, mangkuk: number, ma: number) => {
  const n = 12, sp = Array.from({ length: n }, (_, i) => ({ a: (i / n) * Math.PI * 2 + (R(seed + i, 1) - 0.5) * 0.4, L: 0.24 + R(seed + i, 2) * 0.2 + (i === 2 ? raih * 0.35 : 0), w: 0.06 + R(seed + i, 3) * 0.025, ph: R(seed + i, 4) * 6 }));
  const ad = (a: number, b: number) => { let d = a - b; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };
  const N = 160;
  return `M${Array.from({ length: N }, (_, k) => { const th = (k / N) * Math.PI * 2; let q = 1 + 0.03 * Math.sin(3 * th + seed) + 0.025 * Math.sin(5 * th + t * 0.8 + seed);
    for (const s of sp) { const d = ad(th, s.a) / s.w; q += s.L * (1 + 0.15 * Math.sin(t * 1.2 + s.ph)) * Math.exp(-d * d * d * d); }
    if (mangkuk > 0) { const d = ad(th, ma) / 0.32; q -= 0.38 * mangkuk * Math.exp(-d * d); }
    return `${f(Math.cos(th) * r * q)} ${f(Math.sin(th) * r * q * 0.92)}`; }).join("L")}Z`;
};
export const Makrofag: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed?: number; redam?: number; nyala?: number; lengan?: [number, number][]; raih?: number; mangkuk?: number; isi?: boolean }> = ({ x, y, r, S, t, seed = 5, redam = 0, nyala = 0.5, raih = 0, mangkuk = 0, isi = true }) => {
  const rd = (w: Warna) => (redam ? pudar(w, "#2a0e40", redam) : w), c = (s: string) => (redam ? pudar([s, s, s, s], "#2a0e40", redam)[0] : s);
  const d = badanMak(r, seed, t, raih, mangkuk, Math.PI * 0.95), L: V2 = [S[0] - x, S[1] - y];
  const ki = `M${f(-r * 0.2)} ${f(-r * 0.02)}C${f(-r * 0.24)} ${f(-r * 0.3)} ${f(r * 0.2)} ${f(-r * 0.42)} ${f(r * 0.38)} ${f(-r * 0.22)}C${f(r * 0.5)} ${f(-r * 0.08)} ${f(r * 0.46)} ${f(r * 0.16)} ${f(r * 0.28)} ${f(r * 0.2)}C${f(r * 0.14)} ${f(r * 0.24)} ${f(r * 0.1)} ${f(r * 0.06)} ${f(-r * 0.02)} ${f(r * 0.08)}C${f(-r * 0.12)} ${f(r * 0.12)} ${f(-r * 0.18)} ${f(r * 0.08)} ${f(-r * 0.2)} ${f(-r * 0.02)}Z`;
  const fago: [number, number, number, number][] = [[-r * 0.42, r * 0.12, r * 0.19, 0], [-r * 0.02, r * 0.4, r * 0.17, 1], [r * 0.38, r * 0.38, r * 0.14, 2]];
  return (<g transform={`translate(${f(x)} ${f(y)})`}>
    <Cahaya x={0} y={0} r={r * 2.5} c={c("#ff8a1a")} o={(0.4 + 0.35 * nyala) * (1 - redam * 0.7)} />
    <Organ d={d} x={0} y={0} r={r} w={rd(MAK_BADAN)} S={L} terang>
      {/* cahaya dalam: badan menyala dari tengah, lebih terang ke arah sumber */}
      <Cahaya x={L[0] > 0 ? r * 0.15 : -r * 0.15} y={-r * 0.1} r={r * 1.05} c={c("#fff4b0")} o={0.75 * (1 - redam)} />
      {Array.from({ length: 46 }, (_, i) => { const a = i * 2.399 + seed, q = r * 0.92 * Math.sqrt((i + 0.5) / 46), k = r * (0.016 + R(seed + i, 9) * 0.022);
        return <circle key={i} cx={f(Math.cos(a) * q)} cy={f(Math.sin(a) * q * 0.9)} r={f(k)} fill={c(["#ff5a2a", "#ffd84a", "#b85ad8", "#ff8ac0", "#ff9a3a"][i % 5])} opacity={0.85} />; })}
      {/* fagosom: gelembung bening bertepi terang berisi sisa telanan */}
      {isi && fago.map(([px, py, k, j]) => <g key={j}>
        <circle cx={f(px)} cy={f(py)} r={f(k)} fill={c("#ffcf6a")} />
        <circle cx={f(px)} cy={f(py)} r={f(k * 0.84)} fill={c("#ffeaa8")} opacity={0.9} />
        {j === 0 && Array.from({ length: 6 }, (_, i) => { const a = i * 2.4, q = k * 0.42 * Math.sqrt((i + 0.5) / 6); return <g key={i}><circle cx={f(px + Math.cos(a) * q)} cy={f(py + Math.sin(a) * q)} r={f(k * 0.2)} fill={c("#c8900e")} /><circle cx={f(px + Math.cos(a) * q - k * 0.06)} cy={f(py + Math.sin(a) * q - k * 0.06)} r={f(k * 0.08)} fill={c("#fff3b4")} /></g>; })}
        {j === 1 && <g><ellipse cx={f(px)} cy={f(py)} rx={f(k * 0.55)} ry={f(k * 0.45)} fill={c("#b8a8d8")} />{[[-0.2, -0.1], [0.18, 0.05], [-0.02, 0.2]].map(([u, v], i) => <circle key={i} cx={f(px + u * k)} cy={f(py + v * k)} r={f(k * 0.15)} fill={c("#3a2a7a")} />)}</g>}
        {j === 2 && Array.from({ length: 4 }, (_, i) => <circle key={i} cx={f(px + (R(seed + i, 21) - 0.5) * k)} cy={f(py + (R(seed + i, 22) - 0.5) * k)} r={f(k * 0.12)} fill={c("#c06a2a")} opacity={0.8} />)}
        <path d={sabit(px, py, k * 0.8, k * 0.8, -150, -80, 0.14)} fill="#ffffff" opacity={0.6 * (1 - redam)} />
      </g>)}
      {/* inti ginjal biru mengilap */}
      <Cahaya x={r * 0.14} y={-r * 0.12} r={r * 0.6} c={c("#6ac8ff")} o={0.45 * (1 - redam)} />
      <g transform={`translate(${f(r * 0.12)} ${f(-r * 0.1)}) scale(1.35) translate(${f(-r * 0.12)} ${f(r * 0.1)})`}>
        <Organ d={ki} x={r * 0.14} y={-r * 0.1} r={r * 0.4} w={rd(MAK_INTI)} S={L} terang>
          <path d={sabit(r * 0.14, -r * 0.14, r * 0.26, r * 0.18, -170, -70, 0.18)} fill={c("#e4f6ff")} opacity={0.75} />
        </Organ>
      </g>
      {/* tepi membran lebih terang dan tembus */}
      <path d={d} fill="none" stroke={c("#ffd25a")} strokeWidth={r * 0.06} opacity={0.6} />
    </Organ>
    <path d={sabit(0, 0, r * 0.9, r * 0.8, -150, -95, 0.06)} fill="#fff6d8" opacity={0.55 * (1 - redam)} />
  </g>);
};

/** sel darah putih lain (bukan protagonis): bulat lilac redup, tanpa rim */
export { Eritrosit };

/** Geometri jangkar: penampang membujur ujung jari (bantalan menghadap ke atas, kuku di sisi bawah dekat ujung).
 *  Kulit mengikuti lengkung permukaan; ujung kiri adalah potongan yang memudar ke gelap. */
const bez = (a: V2, b: V2, c: V2, d: V2, u: number): V2 => { const v = 1 - u; return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]]; };
export const irisanGeo = (cx: number, cy: number, s: number) => {
  const w = 1060 * s, h = 520 * s, x = cx - w / 2, y = cy - h / 2;
  const P = (u: number, v: number): V2 => [x + u * w, y + v * h];
  const seg: [V2, V2, V2, V2][] = [
    [P(0, 0.2), P(0.22, 0.02), P(0.48, -0.06), P(0.7, 0.0)],
    [P(0.7, 0.0), P(0.92, 0.06), P(1.0, 0.3), P(1.0, 0.52)],
    [P(1.0, 0.52), P(1.0, 0.76), P(0.9, 0.95), P(0.72, 0.98)],
    [P(0.72, 0.98), P(0.5, 1.01), P(0.2, 1.0), P(0, 1.0)],
  ];
  const kulit = `M${f(seg[0][0][0])} ${f(seg[0][0][1])}${seg.map((q) => `C${q.slice(1).map((p) => `${f(p[0])} ${f(p[1])}`).join(" ")}`).join("")}`;
  const garis = `${kulit}Z`;
  /** titik permukaan bantalan, u 0..1 sepanjang dua ruas atas */
  const atas = (u: number): V2 => (u < 0.5 ? bez(...seg[0], u * 2) : bez(...seg[1], (u - 0.5) * 2));
  const E = bez(...seg[0], 0.82); // titik masuk serpihan
  const vena: V2[][] = [
    [P(-0.04, 0.44), P(0.1, 0.36), P(0.22, 0.33), P(0.35, 0.27), P(0.47, 0.29), P(0.6, 0.24), P(0.74, 0.29), P(0.86, 0.42), P(0.88, 0.62)],
    [P(-0.04, 0.76), P(0.14, 0.7), P(0.3, 0.73), P(0.5, 0.66), P(0.64, 0.7), P(0.76, 0.76), P(0.84, 0.86)],
    [P(0.35, 0.29), P(0.38, 0.2), P(0.42, 0.15)], [P(0.74, 0.31), P(0.78, 0.22), P(0.82, 0.2)], [P(0.5, 0.66), P(0.54, 0.5), P(0.6, 0.29)],
  ];
  return { w, h, x, y, s, cx, cy, P, kulit, garis, atas, E, vena, sx: E[0] };
};

/** Jangkar: penampang ujung jari di atas cakram cahaya dengan cincin waktu (C32, C01). Bukan balok: tepi mengikuti bentuk jari. */
export const Irisan: React.FC<{ cx: number; cy: number; s: number; S: V2; t: number; serpih?: boolean; sorotEpi?: number; sorotDermis?: number; isiPembuluh?: number; cincin?: number; jam?: number; radang?: number; children?: React.ReactNode; atasIris?: React.ReactNode }> = ({ cx, cy, s, S, t, serpih = true, sorotEpi = 0, sorotDermis = 0, isiPembuluh = 1, cincin = 0, jam = 0, radang = 0, children, atasIris }) => {
  const g = irisanGeo(cx, cy, s), { w, h, x, y, E } = g, id = React.useId().replace(/:/g, ""), eh = 72 * s;
  const dy = y + h + 60 * s; // permukaan cakram
  const sa = 62, sr = (sa * Math.PI) / 180, len = 330 * s, dalam = 170 * s;
  return (<g>
    {/* cakram cahaya tipis: bukan batu, hanya bidang bercahaya tempat irisan diletakkan */}
    <Cahaya x={cx} y={dy} r={w * 0.75} c="#ffb84a" o={0.3} />
    <ellipse cx={f(cx)} cy={f(dy + 14 * s)} rx={f(w * 0.62)} ry={f(96 * s)} fill="#0c0626" opacity={0.85} />
    <ellipse cx={f(cx)} cy={f(dy)} rx={f(w * 0.62)} ry={f(92 * s)} fill="#2a1656" />
    <ellipse cx={f(cx)} cy={f(dy - 6 * s)} rx={f(w * 0.56)} ry={f(78 * s)} fill="#3a2270" />
    <ellipse cx={f(cx)} cy={f(dy)} rx={f(w * 0.62)} ry={f(92 * s)} fill="none" stroke="#ffc23a" strokeWidth={4 * s} opacity={0.5} />
    {cincin > 0 && <CincinWaktu cx={cx} cy={dy} rx={w * 0.58} ry={86 * s} p={jam} t={t} gambar={cincin} s={s} />}
    <ellipse cx={f(cx + 20 * s)} cy={f(y + h + 34 * s)} rx={f(w * 0.46)} ry={f(30 * s)} fill="#06021a" opacity={0.6} />
    <defs><clipPath id={`ir${id}`}><path d={g.garis} /></clipPath></defs>
    <g clipPath={`url(#ir${id})`}>
      {/* dermis: plum bertingkat, lebih gelap ke dalam */}
      <path d={g.garis} fill={DERMIS[1]} />
      <Cahaya x={x + w * 0.6} y={y + h * 0.25} r={w * 0.6} c="#b8587e" o={0.7} />
      {Array.from({ length: 30 }, (_, i) => { const px = x + R(i, 31) * w, py = y + h * (0.15 + R(i, 32) * 0.8), rr = (16 + R(i, 33) * 14) * s; return <g key={`c${i}`}><path d={gumpal(px, py, rr * 1.3, rr, i, 0.15, 8, t * 0.3)} fill="#5a1a52" opacity={0.55} /><circle cx={f(px)} cy={f(py)} r={f(rr * 0.35)} fill="#7a3a8a" opacity={0.5} /></g>; })}
      <Cahaya x={x + w * 0.45} y={y + h * 0.95} r={w * 0.4} c="#12041e" o={0.6} />
      <Cahaya x={x + w * 0.6} y={y + h * 0.3} r={w * 0.4} c="#ff8a5a" o={0.15 + 0.3 * sorotDermis} />
      {radang > 0 && <Cahaya x={E[0] + 40 * s} y={E[1] + 60 * s} r={w * 0.28} c="#ff3a4a" o={0.55 * radang} />}
      <Serat n={22} seed={11} box={[x, y + h * 0.18, w, h * 0.8]} c="#b0508a" t={t} w={4 * s} o={0.45} />
      {Array.from({ length: 22 }, (_, i) => { const px = x + R(i, 21) * w, py = y + h * (0.25 + R(i, 22) * 0.7), rr = 7 * s; return <ellipse key={i} cx={f(px)} cy={f(py)} rx={f(rr * 2)} ry={f(rr)} fill="#3a1050" opacity={0.65} transform={`rotate(${f(R(i, 23) * 50 - 25)} ${f(px)} ${f(py)})`} />; })}
      <path d={halus([g.P(0.1, 0.92), g.P(0.3, 0.8), g.P(0.55, 0.86), g.P(0.8, 0.62), g.P(0.9, 0.4)])} stroke="#ffe8a8" strokeWidth={4 * s} fill="none" opacity={0.5} />
      {g.vena.map((p, i) => <Venula key={i} p={p} w={(i < 2 ? 18 : 10) * s} t={t} nyala={isiPembuluh} laju={i ? 0.6 : 1} />)}
      {/* epidermis: pita berlapis mengikuti permukaan (garis dalam klip = pita di sisi dalam) */}
      <path d={g.kulit} stroke={EPI[0][1]} strokeWidth={eh * 2} fill="none" />
      <path d={g.kulit} stroke={EPI[1][1]} strokeWidth={eh * 1.75} fill="none" />
      <path d={g.kulit} stroke={EPI[1][2]} strokeWidth={eh * 0.36} fill="none" strokeLinecap="round" strokeDasharray={`0.1 ${f(eh * 0.5)}`} transform={`translate(0 ${f(eh * 0.02)})`} />
      <path d={g.kulit} stroke={EPI[0][2]} strokeWidth={eh * 1.5} fill="none" opacity={0.35} />
      <path d={g.kulit} stroke={EPI[2][2]} strokeWidth={eh * 1.2} fill="none" strokeLinecap="round" strokeDasharray={`${f(eh * 0.15)} ${f(eh * 0.42)}`} strokeDashoffset={f(eh * 0.25)} />
      <path d={g.kulit} stroke="#ffcfb4" strokeWidth={eh * 0.75} fill="none" strokeLinecap="round" strokeDasharray={`${f(eh * 0.45)} ${f(eh * 0.25)}`} />
      <path d={g.kulit} stroke="#ffe8d8" strokeWidth={eh * 0.42} fill="none" />
      <path d={g.kulit} stroke="#fff6ee" strokeWidth={eh * 0.14} fill="none" />
      {sorotEpi > 0 && <path d={g.kulit} stroke="#ffe7a8" strokeWidth={eh * 2} fill="none" opacity={0.35 * sorotEpi} />}
      {/* ujung kiri adalah bidang potong: memudar ke gelap */}
      <Cahaya x={x - w * 0.02} y={y + h * 0.6} r={w * 0.22} c="#0a0420" o={0.85} />
      {children}
    </g>
    {/* alur sidik jari di bantalan: tonjolan kecil di permukaan */}
    {Array.from({ length: 26 }, (_, i) => { const u = 0.04 + i * 0.026, [px, py] = g.atas(u); return <circle key={i} cx={f(px)} cy={f(py + 2 * s)} r={f(5 * s)} fill="#fff0e2" opacity={0.75} />; })}
    {/* kuku di sisi bawah dekat ujung */}
    <path d={`M${f(x + w * 0.44)} ${f(y + h * 0.985)}C${f(x + w * 0.62)} ${f(y + h * 0.99)} ${f(x + w * 0.8)} ${f(y + h * 0.975)} ${f(x + w * 0.9)} ${f(y + h * 0.9)}`} stroke="#d88a94" strokeWidth={24 * s} fill="none" strokeLinecap="round" />
    <path d={`M${f(x + w * 0.46)} ${f(y + h * 0.978)}C${f(x + w * 0.62)} ${f(y + h * 0.984)} ${f(x + w * 0.79)} ${f(y + h * 0.97)} ${f(x + w * 0.88)} ${f(y + h * 0.9)}`} stroke="#ffe4e2" strokeWidth={7 * s} fill="none" strokeLinecap="round" opacity={0.85} />
    {/* rim cahaya emas di bantalan */}
    <path d={g.kulit.split("C").slice(0, 3).join("C")} stroke="#ffd890" strokeWidth={4 * s} fill="none" opacity={0.6} strokeLinecap="round" />
    {serpih && <SerpihKayu x={E[0] + 40 * s - Math.cos(sr) * (len - dalam)} y={E[1] + 6 * s - Math.sin(sr) * (len - dalam)} len={len} w={30 * s} a={sa} S={S} />}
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

export { Staph, sabit, Cahaya, Organ, bulat, gumpal, pudar };

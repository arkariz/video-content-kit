// Penghuni latar T07 001: membuat sumsum dan limpa padat seperti aslinya. Semua punya nama dan klaim (C56, C57).
// Nada datar bertingkat tanpa garis; yang jauh digeser ke warna latar. Gerak fungsi dari t.
import React from "react";
import { R } from "@r3";
import { V2 } from "@r3/art";
import { bulat, gumpal, tirus } from "./dunia";
import { Organ, W, Warna, pudar, sabit } from "./sinema";

const LATAR = "#3a1c66";
const jauh = (w: Warna, k: number) => pudar(w, LATAR, k);
const SUMSUM: Warna[] = [W.magenta, ["#4a0e3a", "#8c2458", "#cc4c72", "#ffa090"], ["#2e145c", "#5a2c90", "#8c52bc", "#d8a8e8"], ["#52102a", "#962840", "#d25458", "#ffb088"]];

/**
 * Hamparan sel sumsum yang berdesakan (C13, C43): sel muda berbagai ukuran dengan inti berbeda bentuk, dalam gerombol.
 * kosong = lingkaran yang dibiarkan lega (sekitar sumber cahaya dan subjek).
 */
export const Hamparan: React.FC<{ S: V2; t: number; seed: number; n: number; kosong: [number, number, number][]; k?: number; r?: [number, number]; box?: [number, number, number, number] }> = ({ S, t, seed, n, kosong, k = 0.56, r = [20, 46], box = [-80, -60, 2080, 1200] }) => {
  const sel: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    // gerombol: titik pusat gerombol lalu sebaran di sekitarnya
    const g = Math.floor(i / 5), gx = box[0] + R(seed + g * 31, 2) * box[2], gy = box[1] + R(seed + g * 31, 3) * box[3];
    const x = gx + (R(seed + i, 4) - 0.5) * 190, y = gy + (R(seed + i, 5) - 0.5) * 150, q = r[0] + (r[1] - r[0]) * R(seed + i, 6);
    if (kosong.some(([a, b, c]) => Math.hypot(x - a, y - b) < c + q)) continue;
    const w = jauh(SUMSUM[i % SUMSUM.length], k + R(seed + i, 7) * 0.14), inti = jauh(W.inti, k + 0.06), jenis = i % 3, dy = Math.sin(t * 0.6 + i) * 3;
    const Y = y + dy, ix = x - q * 0.1, iy = Y + q * 0.08;
    sel.push(<g key={i} transform={`rotate(${R(seed + i, 8) * 360} ${x} ${Y})`}>
      <ellipse cx={x} cy={Y} rx={q} ry={q * 0.9} fill={w[1]} />
      <ellipse cx={x + q * 0.1} cy={Y - q * 0.12} rx={q * 0.84} ry={q * 0.74} fill={w[2]} />
      {jenis === 0 && <circle cx={ix} cy={iy} r={q * 0.5} fill={inti[1]} />}
      {jenis === 1 && <path d={tirus([q * 0.1, -q * 0.85], [q * 0.75, -q * 0.15], q * 0.42, q * 0.34)} transform={`translate(${x - q * 0.4} ${Y + q * 0.28})`} fill={inti[1]} />}
      {jenis === 2 && <><circle cx={x - q * 0.2} cy={Y} r={q * 0.3} fill={inti[1]} />{[0, 1, 2].map((j) => <circle key={j} cx={x + q * (0.2 + R(i, j + 9) * 0.4)} cy={Y + (R(i, j + 14) - 0.5) * q} r={q * 0.09} fill={w[3]} opacity={0.7} />)}</>}
    </g>);
  }
  return <g>{sel}</g>;
};

/** megakariosit: sel raksasa sumsum berinti banyak lobus yang tersambung (C56) */
export const Megakariosit: React.FC<{ x: number; y: number; r: number; S: V2; t: number; k?: number }> = ({ x, y, r, S, t, k = 0.24 }) => {
  const w = jauh(["#47123e", "#86285a", "#c0527c", "#f2a498"], k), inti = jauh(W.inti, k * 0.7);
  const lobus: [number, number, number, number][] = [[-0.26, -0.2, 0.25, 0.22], [0.08, -0.32, 0.23, 0.2], [0.3, -0.04, 0.22, 0.26], [0.1, 0.24, 0.27, 0.22], [-0.24, 0.18, 0.2, 0.23]];
  return (
    <Organ d={gumpal(x, y, r, r * 0.92, 211, 0.09, 12, t)} x={x} y={y} r={r} w={w} S={S}>
      {Array.from({ length: 46 }, (_, i) => { const a = i * 2.4, q = r * Math.sqrt((i + 4) / 52) * 0.9; return <circle key={i} cx={x + Math.cos(a) * q} cy={y + Math.sin(a) * q} r={r * (0.014 + R(i, 212) * 0.024)} fill={i % 3 ? w[3] : w[0]} opacity={0.6} />; })}
      {lobus.map(([a, b, c, d], i) => { const n = lobus[(i + 1) % lobus.length]; return <path key={`h${i}`} d={tirus([(n[0] - a) * r * 0.5, (n[1] - b) * r * 0.5], [(n[0] - a) * r, (n[1] - b) * r], r * 0.15, r * 0.15)} transform={`translate(${x + a * r} ${y + b * r})`} fill={inti[1]} opacity={c * d > 0 ? 1 : 0} />; })}
      {lobus.map(([a, b, c, d], i) => <Organ key={i} d={gumpal(x + a * r, y + b * r, c * r, d * r, 220 + i, 0.1, 8)} x={x + a * r} y={y + b * r} r={c * r} w={inti} S={S} />)}
    </Organ>);
};

/** sel darah putih muda: inti memanjang berbentuk tapal kuda dan butiran (C56) */
export const PutihMuda: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed: number; k?: number }> = ({ x, y, r, S, t, seed, k = 0.2 }) => {
  const w = jauh(["#3a2468", "#6e4c9c", "#ae90c8", "#f0dcec"], k), inti = jauh(W.inti, k * 0.6), Y = y + Math.sin(t * 0.8 + seed) * 4;
  return (
    <g transform={`rotate(${(R(seed, 2) - 0.5) * 70} ${x} ${Y})`}>
      <Organ d={gumpal(x, Y, r, r * 0.93, seed, 0.05, 9, t)} x={x} y={Y} r={r} w={w} S={S}>
        {Array.from({ length: 20 }, (_, i) => { const a = i * 2.4, q = r * Math.sqrt((i + 3) / 24) * 0.84; return <circle key={i} cx={x + Math.cos(a) * q} cy={Y + Math.sin(a) * q} r={r * 0.035} fill={w[0]} opacity={0.55} />; })}
        <path d={`M${x - r * 0.52} ${Y + r * 0.3}C${x - r * 0.7} ${Y - r * 0.62} ${x + r * 0.62} ${Y - r * 0.72} ${x + r * 0.5} ${Y + r * 0.26}C${x + r * 0.44} ${Y + r * 0.46} ${x + r * 0.18} ${Y + r * 0.38} ${x + r * 0.2} ${Y + r * 0.16}C${x + r * 0.24} ${Y - r * 0.24} ${x - r * 0.28} ${Y - r * 0.22} ${x - r * 0.22} ${Y + r * 0.22}C${x - r * 0.18} ${Y + r * 0.44} ${x - r * 0.48} ${Y + r * 0.5} ${x - r * 0.52} ${Y + r * 0.3}Z`} fill={inti[1]} />
        <path d={sabit(x, Y - r * 0.04, r * 0.4, r * 0.36, -150, -40, 0.12)} fill={inti[3]} opacity={0.6} />
      </Organ>
    </g>);
};

/** limfosit: sel kecil bulat dengan inti besar yang hampir memenuhi badan (C57) */
export const Limfosit: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed: number; k?: number }> = ({ x, y, r, S, t, seed, k = 0.2 }) => {
  const w = jauh(W.sian, k), inti = jauh(W.inti, k * 0.6), Y = y + Math.sin(t * 0.7 + seed) * 4;
  return (
    <Organ d={gumpal(x, Y, r, r * 0.95, seed, 0.04, 9, t)} x={x} y={Y} r={r} w={w} S={S}>
      <Organ d={gumpal(x - r * 0.08, Y + r * 0.06, r * 0.7, r * 0.67, seed + 3, 0.04, 8)} x={x} y={Y} r={r * 0.7} w={inti} S={S}>
        {[[-0.3, -0.05, 0.18], [0.16, 0.22, 0.14], [0.05, -0.3, 0.11]].map(([a, b, c], i) => <path key={i} d={gumpal(x + a * r, Y + b * r, c * r, c * r * 0.8, seed + i, 0.25, 6)} fill={inti[0]} opacity={0.8} />)}
      </Organ>
    </Organ>);
};

/** keping darah: pecahan kecil tak beraturan tanpa inti (C57) */
export const Keping: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed: number; k?: number }> = ({ x, y, r, S, t, seed, k = 0.18 }) => {
  const w = jauh(["#5a2060", "#a04c88", "#e89ab4", "#fff0e8"], k), Y = y + Math.sin(t * 1.1 + seed) * 5;
  return <Organ d={gumpal(x, Y, r, r * 0.68, seed, 0.3, 7, t)} x={x} y={Y} r={r} w={w} S={S}>{[0, 1, 2].map((i) => <circle key={i} cx={x + (R(seed, i + 3) - 0.5) * r} cy={Y + (R(seed, i + 7) - 0.5) * r * 0.6} r={r * 0.13} fill={w[0]} />)}</Organ>;
};

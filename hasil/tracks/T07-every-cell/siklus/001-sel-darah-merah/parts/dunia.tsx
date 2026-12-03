// Bentuk dasar T07 siklus 001 (gumpal, pita meruncing, arus butir) dipakai parts/sinema.tsx.
// Semua gerak fungsi dari t (deterministik).
import React from "react";
import { R } from "@r3";
import type { V2 } from "@r3/art";


export const garis = (d: string, c: string, w: number, o = 1, dash?: string) => <path d={d} stroke={c} strokeWidth={w} opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />;
const f = (n: number) => n.toFixed(1);
export const bulat = (x: number, y: number, a: number, b = a) => `M${f(x - a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x + a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x - a)} ${f(y)}Z`;
/** gumpalan tak rata: n titik kontrol, jari-jari r ± goyang */
export const gumpal = (x: number, y: number, rx: number, ry: number, seed: number, goyang = 0.1, n = 9, t = 0) => {
  const p = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 + (R(seed + i, 2) - 0.5) * 2 * goyang + Math.sin(t * 1.6 + i * 2.1) * goyang * 0.18; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; });
  const mid = (i: number) => [(p[i][0] + p[(i + 1) % n][0]) / 2, (p[i][1] + p[(i + 1) % n][1]) / 2];
  return `M${f(mid(n - 1)[0])} ${f(mid(n - 1)[1])}` + p.map((q, i) => `Q${f(q[0])} ${f(q[1])} ${f(mid(i)[0])} ${f(mid(i)[1])}`).join("") + "Z";
};
/** pita meruncing sepanjang kurva kuadrat dari (0,0) lewat m ke u: lebar w0 di pangkal, w1 di ujung */
export const tirus = (m: V2, u: V2, w0: number, w1: number, n = 14) => {
  const a: string[] = [], b: string[] = [];
  for (let i = 0; i <= n; i++) { const q = i / n, v = 1 - q, x = 2 * v * q * m[0] + q * q * u[0], y = 2 * v * q * m[1] + q * q * u[1];
    const dx = 2 * v * m[0] + 2 * q * (u[0] - m[0]), dy = 2 * v * m[1] + 2 * q * (u[1] - m[1]), l = Math.hypot(dx, dy) || 1, w = (w1 + (w0 - w1) * (1 - q) ** 1.6) / 2;
    a.push(`${f(x - (dy / l) * w)} ${f(y + (dx / l) * w)}`); b.unshift(`${f(x + (dy / l) * w)} ${f(y - (dx / l) * w)}`); }
  return `M${a.join("L")}L${b.join("L")}Z`;
};

/** arus bintik rapat sepanjang kurva kuadrat, mengecil ke ujung (T22) */
export const Arus: React.FC<{ a: V2; k: V2; b: V2; n: number; seed: number; c: string[]; lebar: number; t: number; o?: number; s?: number }> = ({ a, k, b, n, seed, c, lebar, t, o = 0.85, s = 7 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = (R(seed + i, 2) + t * 0.035) % 1, v = 1 - u; const x = v * v * a[0] + 2 * v * u * k[0] + u * u * b[0], y = v * v * a[1] + 2 * v * u * k[1] + u * u * b[1];
    const g = (R(seed + i, 3) - 0.5) * (R(seed + i, 4) + 0.15) * lebar * 1.5, r = s * (0.25 + R(seed + i, 5)) * (1 - u * 0.55);
    return i % 9 ? <circle key={i} cx={x + g * 0.35} cy={y + g} r={r} fill={c[i % c.length]} /> : <path key={i} d={`M${f(x)} ${f(y + g)}l${f(r * 2.6)} ${f(r * (R(seed + i, 6) - 0.5) * 3)}`} stroke={c[i % c.length]} strokeWidth={r * 1.1} strokeLinecap="round" />; })}</g>);

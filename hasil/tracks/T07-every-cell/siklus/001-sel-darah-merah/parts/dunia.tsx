// Bentuk dasar T07 siklus 001 (gumpal, pita meruncing, arus butir) dan dinding sinus limpa (C28).
// Semua gerak fungsi dari t (deterministik).
import React from "react";
import { R, lerpColor } from "@r3";
import { Shade, Tones, V2, useSid } from "@r3/art";

export const KUNCI: V2 = [0.56, -0.83]; // cahaya hangat dari kanan atas
export const GELAP = "#0a0520";
export const LIMPA: Tones = ["#1d041a", "#4a0a30", "#851a48", "#e0527a"];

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
export const redup = (t: Tones, k: number): Tones => t.map((c) => lerpColor(c, GELAP, k)) as Tones;

export const Pendar: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.7 }) => { const id = useSid(); return (
  <g><defs><radialGradient id={`p${id}`}><stop offset={0} stopColor={c} stopOpacity={o} /><stop offset={0.42} stopColor={c} stopOpacity={o * 0.38} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#p${id})`} /></g>); };

export const Kilau: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = "#fff4d0", o = 1 }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r * 0.9} fill={c} opacity={0.16} /><path d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`} fill={c} /></g>);

/** arus bintik rapat sepanjang kurva kuadrat, mengecil ke ujung (T22) */
export const Arus: React.FC<{ a: V2; k: V2; b: V2; n: number; seed: number; c: string[]; lebar: number; t: number; o?: number; s?: number }> = ({ a, k, b, n, seed, c, lebar, t, o = 0.85, s = 7 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = (R(seed + i, 2) + t * 0.035) % 1, v = 1 - u; const x = v * v * a[0] + 2 * v * u * k[0] + u * u * b[0], y = v * v * a[1] + 2 * v * u * k[1] + u * u * b[1];
    const g = (R(seed + i, 3) - 0.5) * (R(seed + i, 4) + 0.15) * lebar * 1.5, r = s * (0.25 + R(seed + i, 5)) * (1 - u * 0.55);
    return i % 9 ? <circle key={i} cx={x + g * 0.35} cy={y + g} r={r} fill={c[i % c.length]} /> : <path key={i} d={`M${f(x)} ${f(y + g)}l${f(r * 2.6)} ${f(r * (R(seed + i, 6) - 0.5) * 3)}`} stroke={c[i % c.length]} strokeWidth={r * 1.1} strokeLinecap="round" />; })}</g>);

/** dua bibir dinding sinus yang hampir bertemu di y=0 (C28). x = tengah celah. */
export const Bibir: React.FC<{ gap: number; t: number; lebar?: number; tinggi?: number; tones?: Tones; polos?: boolean }> = ({ gap, t, lebar = 200, tinggi = 900, tones = LIMPA, polos = false }) => {
  const g = gap / 2, w = lebar;
  const atas = `M${-w * 2.3} ${-tinggi}C${-w * 1.5} ${-tinggi * 0.62} ${-w * 1.35} ${-g - 300} ${-w * 0.95} ${-g - 150}C${-w * 0.75} ${-g - 30} ${-w * 0.35} ${-g} 0 ${-g}C${w * 0.42} ${-g} ${w * 0.98} ${-g - 36} ${w * 1.1} ${-g - 170}C${w * 1.36} ${-g - 330} ${w * 1.4} ${-tinggi * 0.62} ${w * 2.2} ${-tinggi}Z`;
  const bawah = `M${-w * 2.4} ${tinggi}C${-w * 1.55} ${tinggi * 0.62} ${-w * 1.4} ${g + 310} ${-w} ${g + 156}C${-w * 0.8} ${g + 32} ${-w * 0.38} ${g} 0 ${g}C${w * 0.44} ${g} ${w * 0.94} ${g + 38} ${w * 1.08} ${g + 174}C${w * 1.34} ${g + 340} ${w * 1.38} ${tinggi * 0.62} ${w * 2.25} ${tinggi}Z`;
  return (
    <g>{[atas, bawah].map((d, i) => { const s = i ? 1 : -1; return (
      <g key={i}>
        {garis(d, "#ff4f86", 30, 0.18)}
        <Shade d={d} tones={tones} L={KUNCI} s={[14, 46, 18]}>
          {[1, 2, 3, 4].map((k) => <g key={k}>{garis(`M${-w * (1.15 - k * 0.05)} ${s * (g + 96 * k + 40)}C${-w * 0.7} ${s * (g + 96 * k - 40)} ${w * 0.6} ${s * (g + 96 * k - 48)} ${w * 1.12} ${s * (g + 96 * k + 50)}`, k % 2 ? "#c03468" : "#2c0622", 20 - k * 2, 0.9, `${120 + k * 40} ${26 + k * 6}`)}</g>)}
          {Array.from({ length: 40 }, (_, j) => <circle key={j} cx={(R(j + i * 50, 3) - 0.5) * w * 2.3} cy={s * (g + 50 + R(j + i * 50, 4) * 520)} r={4 + R(j, 5) * 11} fill={j % 3 ? "#2c0622" : "#e0527a"} opacity={0.75} />)}
          <path d={bulat(w * 0.1, s * (g + 215 + Math.sin(t + i) * 3), w * 0.46, 66)} fill="#2a1070" /><path d={bulat(w * 0.16, s * (g + 205), w * 0.24, 34)} fill="#7452e0" />
        </Shade>
        {!polos && [0, 1].map((k) => { const y = s * (g + 190 + k * 230), d2 = `M${-w * 2.1} ${y + s * 60}C${-w * 0.9} ${y - s * 26} ${w * 0.9} ${y - s * 20} ${w * 2.1} ${y + s * 74}`; return <g key={k}>{garis(d2, "#1a0318", 40 - k * 8, 0.95)}{garis(d2, "#8e2358", 24 - k * 6)}{garis(d2, "#ff6f9c", 5, 0.8, "90 70 30 120")}</g>; })}
        {garis(`M${-w * 0.78} ${s * (g + 30)}C${-w * 0.45} ${s * (g + 9)} ${w * 0.46} ${s * (g + 9)} ${w * 0.86} ${s * (g + 48)}`, "#ffb0b8", 11, 0.95, "150 22 46 20")}
      </g>); })}
    </g>);
};


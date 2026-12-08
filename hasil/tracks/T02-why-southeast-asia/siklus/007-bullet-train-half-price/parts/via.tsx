// T02-007 s12: jalur layang yang sedang dibangun. Dek bertumpu pada pilar; pengangkut 18 gandar dan mesin peluncur bekerja di ujungnya.
import React from "react";
import { R, mix } from "@r3";
import { Shade, Tones, f1 } from "@r3/art";
import { CONC_FRONT, CONC_TOP, Girder, LIGHT, STEEL, STEEL_DK, YEL, lerp2, poly, proj } from "./pabrik";

const PIER: Tones = ["#3f382f", "#5e5446", "#8c8070", "#c9bba0"];
const PIER_SIDE: Tones = ["#2e2820", "#3f382f", "#5e5446", "#8c8070"];

/** Pilar: kolom dengan kepala lebar. x = pusat (meter), dek atas z=0, dasar di z=-gh. */
export const Pier: React.FC<{ ox: number; oy: number; u: number; x: number; gh?: number; head?: boolean }> = ({ ox, oy, u, x, gh = 12, head = true }) => {
  const p = proj(ox, oy, u);
  return (
    <g>
      <Shade d={poly([p(x - 1.6, 4, -3.6), p(x + 1.6, 4, -3.6), p(x + 1.6, 4, -gh), p(x - 1.6, 4, -gh)])} tones={PIER} L={LIGHT} s={[2, 4, 3]} />
      <Shade d={poly([p(x + 1.6, 4, -3.6), p(x + 1.6, 8, -3.6), p(x + 1.6, 8, -gh), p(x + 1.6, 4, -gh)])} tones={PIER_SIDE} L={LIGHT} s={[1, 2, 0]} />
      {head && (
        <g>
          <Shade d={poly([p(x - 2.6, 2, -3), p(x + 2.6, 2, -3), p(x + 2.6, 2, -3.7), p(x - 2.6, 2, -3.7)])} tones={PIER} L={LIGHT} s={[2, 3, 2]} />
          <Shade d={poly([p(x - 2.6, 2, -3), p(x + 2.6, 2, -3), p(x + 2.6, 10, -3), p(x - 2.6, 10, -3)])} tones={CONC_TOP} L={LIGHT} s={[2, 4, 0]} />
          <Shade d={poly([p(x + 2.6, 2, -3), p(x + 2.6, 10, -3), p(x + 2.6, 10, -3.7), p(x + 2.6, 2, -3.7)])} tones={PIER_SIDE} L={LIGHT} s={[1, 2, 0]} />
        </g>
      )}
    </g>
  );
};

/** Pengangkut 18 gandar: rangka kuning rendah, dua kabin, deret roda. x0 = ujung kiri (m), z0 = permukaan tempat berdiri. */
export const Carrier: React.FC<{ ox: number; oy: number; u: number; x0: number; z0?: number; t: number; run?: number }> = ({ ox, oy, u, x0, z0 = 0, t, run = 1 }) => {
  const p = proj(ox, oy, u), L = 34, spin = t * 90 * run;
  const frame = poly([p(x0, 1, z0 + 1.5), p(x0 + L, 1, z0 + 1.5), p(x0 + L, 1, z0 + 0.6), p(x0, 1, z0 + 0.6)]);
  const top = poly([p(x0, 1, z0 + 1.5), p(x0 + L, 1, z0 + 1.5), p(x0 + L, 11, z0 + 1.5), p(x0, 11, z0 + 1.5)]);
  const cab = (cx: number) => (
    <g>
      <Shade d={poly([p(cx, 1, z0 + 1.5), p(cx + 3, 1, z0 + 1.5), p(cx + 3, 1, z0 + 3.6), p(cx, 1, z0 + 3.6)])} tones={YEL} L={LIGHT} s={[2, 3, 2]}>
        <path d={poly([p(cx + 0.4, 1, z0 + 2.2), p(cx + 2.6, 1, z0 + 2.2), p(cx + 2.6, 1, z0 + 3.3), p(cx + 0.4, 1, z0 + 3.3)])} fill="#2b3a52" />
      </Shade>
      <Shade d={poly([p(cx, 1, z0 + 3.6), p(cx + 3, 1, z0 + 3.6), p(cx + 3, 4, z0 + 3.6), p(cx, 4, z0 + 3.6)])} tones={YEL} L={LIGHT} s={[1, 2, 0]} />
    </g>
  );
  const beacon = p(x0 + L - 1.5, 2.5, z0 + 4.0);
  return (
    <g>
      <Shade d={top} tones={YEL} L={LIGHT} s={[2, 4, 0]} />
      <Shade d={frame} tones={YEL} L={LIGHT} s={[2, 4, 3]} />
      {Array.from({ length: 18 }, (_, i) => {
        const q = p(x0 + 1 + i * (L - 2) / 17, 0.2, z0 + 0.6);
        return <g key={i} transform={`translate(${f1(q[0])} ${f1(q[1])})`}><circle r={u * 0.62} fill="#23232c" /><circle r={u * 0.3} fill="#8d97a6" /><path d={`M0 0L${f1(Math.cos(spin * 0.1 + i) * u * 0.28)} ${f1(Math.sin(spin * 0.1 + i) * u * 0.28)}`} stroke="#23232c" strokeWidth={2} /></g>;
      })}
      {cab(x0 + 0.4)}{cab(x0 + L - 3.4)}
      <circle cx={beacon[0]} cy={beacon[1]} r={u * 0.28} fill="#ff9f43" opacity={0.6 + 0.4 * Math.sin(t * 6)} />
    </g>
  );
};

/** Mesin peluncur: dua balok rangka kisi di atas dek, tiga kaki, dua troli dengan kabel. trolleyX = pusat troli (m); cable = panjang kabel (m). */
export const Launcher: React.FC<{ ox: number; oy: number; u: number; x0: number; x1: number; zb?: number; trolleyX: number; cable: number; frontLeg: number; t: number }> = ({ ox, oy, u, x0, x1, zb = 7, trolleyX, cable, frontLeg, t }) => {
  const p = proj(ox, oy, u), zt = zb + 2.4, n = Math.max(6, Math.round((x1 - x0) / 3));
  const beam = (y: number, dark: boolean) => (
    <g opacity={dark ? 0.7 : 1}>
      <path d={poly([p(x0, y, zb), p(x1, y, zb), p(x1, y, zt), p(x0, y, zt)])} fill={dark ? "#1d2129" : "#3a3f4a"} opacity={0.35} />
      {Array.from({ length: n }, (_, i) => { const a = x0 + (i * (x1 - x0)) / n, b = x0 + ((i + 1) * (x1 - x0)) / n; const A = i % 2 ? p(a, y, zt) : p(a, y, zb), B = i % 2 ? p(b, y, zb) : p(b, y, zt);
        return <path key={i} d={`M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}`} stroke={dark ? "#a5741f" : "#d9a33c"} strokeWidth={u * 0.2} />; })}
      <path d={`M${f1(p(x0, y, zt)[0])} ${f1(p(x0, y, zt)[1])}L${f1(p(x1, y, zt)[0])} ${f1(p(x1, y, zt)[1])}`} stroke={dark ? "#a5741f" : "#ffe29a"} strokeWidth={u * 0.36} strokeLinecap="round" />
      <path d={`M${f1(p(x0, y, zb)[0])} ${f1(p(x0, y, zb)[1])}L${f1(p(x1, y, zb)[0])} ${f1(p(x1, y, zb)[1])}`} stroke={dark ? "#6e4a10" : "#a5741f"} strokeWidth={u * 0.36} strokeLinecap="round" />
    </g>
  );
  const leg = (x: number, zlow: number, y: number) => <Shade d={poly([p(x - 0.7, y, zlow), p(x + 0.7, y, zlow), p(x + 0.7, y, zb), p(x - 0.7, y, zb)])} tones={YEL} L={LIGHT} s={[1.5, 3, 2]} />;
  const tr = (x: number, y: number) => {
    const a = p(x - 2.2, y, zt + 0.1), b = p(x + 2.2, y, zt + 0.9);
    return <rect x={a[0]} y={b[1]} width={b[0] - a[0]} height={a[1] - b[1]} rx={3} fill="#3a3f4a" stroke="#d9a33c" strokeWidth={2} />;
  };
  const gz = (x: number, y: number) => { const a = p(x, y, zt + 0.1), b = p(x, y, zt - cable); return <path d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke="#1d2129" strokeWidth={3} />; };
  return (
    <g>
      {beam(10, true)}
      {/* pagar atas, tangga, lampu putar */}
      <path d={`M${f1(p(x0, 2, zt + 1.2)[0])} ${f1(p(x0, 2, zt + 1.2)[1])}L${f1(p(x1, 2, zt + 1.2)[0])} ${f1(p(x1, 2, zt + 1.2)[1])}`} stroke="#ffe29a" strokeWidth={2.5} />
      {Array.from({ length: 14 }, (_, i) => { const x = x0 + 2 + (i * (x1 - x0 - 4)) / 13; const a = p(x, 2, zt), b = p(x, 2, zt + 1.2); return <path key={i} d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke="#d9a33c" strokeWidth={2} />; })}
      {(() => { const a = p(x0 + 8, 2, zb - 0.2), b = p(x0 + 8, 2, 0.2); return <g>{[0, 1].map((k) => <path key={k} d={`M${f1(a[0] + k * 10)} ${f1(a[1])}L${f1(b[0] + k * 10)} ${f1(b[1])}`} stroke="#6f7e8c" strokeWidth={2.4} />)}{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${f1(mix(a[0], b[0], i / 11))} ${f1(mix(a[1], b[1], i / 11))}h10`} stroke="#6f7e8c" strokeWidth={2} />)}</g>; })()}
      {(() => { const q = p(x0 + 3, 2, zt + 1.5); return <circle cx={q[0]} cy={q[1]} r={u * 0.35} fill="#ff9f43" opacity={0.55 + 0.45 * Math.sin(t * 7)} />; })()}
      {leg(x1 - 3, frontLeg, 10)}{leg(x0 + 4, 0, 10)}
      {beam(2, false)}
      {leg(x1 - 3, frontLeg, 2)}{leg((x0 + x1) / 2 - 10, 0, 2)}{leg(x0 + 4, 0, 2)}
      {[trolleyX - 12, trolleyX + 12].map((x, i) => <g key={i}>{gz(x, 2)}{gz(x, 10)}{tr(x, 2)}{tr(x, 10)}</g>)}
    </g>
  );
};

export const Plain: React.FC<{ t: number; horizon: number }> = ({ t, horizon }) => (
  <g>
    <defs>
      <linearGradient id="sky12" gradientUnits="userSpaceOnUse" x1={0} y1={-300} x2={0} y2={horizon}><stop offset={0} stopColor="#ffe9b8" /><stop offset={0.6} stopColor="#fff1c9" /><stop offset={1} stopColor="#fff6dc" /></linearGradient>
      <linearGradient id="gnd12" gradientUnits="userSpaceOnUse" x1={0} y1={horizon} x2={0} y2={horizon + 700}><stop offset={0} stopColor="#efe0b8" /><stop offset={1} stopColor="#d8bb80" /></linearGradient>
    </defs>
    <rect x={-800} y={-700} width={3600} height={horizon + 700} fill="url(#sky12)" />
    <circle cx={260} cy={120} r={90} fill="#fffaf0" opacity={0.85} /><circle cx={260} cy={120} r={180} fill="#fff6dc" opacity={0.3} />
    <rect x={-800} y={horizon} width={3600} height={1200} fill="url(#gnd12)" />
    {Array.from({ length: 26 }, (_, i) => { const x = -1600 + i * 190; return <path key={i} d={`M${x} ${horizon + 900}L${960 + (x - 960) * 0.06} ${horizon}`} stroke={i % 2 ? "#b88a44" : "#f3e2ae"} strokeWidth={26 - (i % 3) * 4} opacity={0.35} />; })}
    {[60, 150, 270, 420].map((d, i) => <path key={i} d={`M-800 ${horizon + d}H2800`} stroke="#b88a44" strokeWidth={2 + i} opacity={0.22} />)}
    <rect x={-800} y={horizon - 6} width={3600} height={70} fill="#bfe0d6" opacity={0.45} />
    <rect x={-800} y={horizon + 64} width={3600} height={90} fill="#bfe0d6" opacity={0.18} />
    {/* deret pilar jauh */}
    {Array.from({ length: 16 }, (_, i) => <g key={i} opacity={0.75 - i * 0.02}><rect x={760 + i * 70} y={horizon - 40 + i * 0.5} width={6} height={38} fill="#d9c294" /><rect x={745 + i * 70} y={horizon - 44 + i * 0.5} width={36} height={6} fill="#cdb488" /></g>)}
    {[0, 1, 2].map((i) => { const x = ((t * (14 + i * 6) + i * 520) % 2600) - 300; return <path key={i} d={`M${f1(x)} ${120 + i * 50}q10 -10 20 0q10 -10 20 0`} stroke="#6b6050" strokeWidth={3} fill="none" />; })}
  </g>
);

export { lerp2, mix, R, STEEL, STEEL_DK, CONC_FRONT, Girder };

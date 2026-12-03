// Aset biologi T07 001 yang harus langsung dikenali. Tiap benda punya nama dan klaim (01-riset-viral.md):
// sel darah merah bikonkaf (C04, C05), sel muda berinti (C17, C40, C48), tulang spons dan pembuluh sumsum (C13, C43),
// dinding sinus limpa dari sel panjang sejajar bersimpai serat (C55), celah antar-selnya (C28, C29).
import React from "react";
import { R } from "@r3";
import { V2, useSid } from "@r3/art";
import { bulat, garis, gumpal } from "./dunia";
import { Buram, Cahaya, Organ, W, Warna, pudar } from "./sinema";

const f = (n: number) => n.toFixed(1);
/** sumber cahaya dalam koordinat lokal benda yang digeser ke (x,y) dan diputar rot derajat */
const lokal = (x: number, y: number, rot: number, S: V2): V2 => { const a = (-rot * Math.PI) / 180, dx = S[0] - x, dy = S[1] - y; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)]; };
export const DARAH: Warna = ["#46020f", "#a8081f", "#ea2430", "#ff8a3c"];
export const DARAH_TUA: Warna = ["#23030e", "#561026", "#8e2438", "#c8685a"];

/**
 * Sel darah merah: cakram dengan cekungan di kedua sisi, tanpa inti (C04). tilt 0 = tampak muka, 0.85 = hampir samping.
 */
export const Eritrosit: React.FC<{ x: number; y: number; r: number; S: V2; tilt?: number; rot?: number; w?: Warna; t?: number; seed?: number }> = ({ x, y, r, S, tilt = 0.35, rot = 0, w = DARAH, t = 0, seed = 1 }) => {
  const id = useSid(), dy = Math.sin(t * 0.9 + seed) * r * 0.04, ry = r * (1 - 0.6 * tilt), th = r * 0.36 * tilt;
  const L = lokal(x, y + dy, rot, S), l = Math.hypot(L[0], L[1]) || 1, ux = L[0] / l, uy = L[1] / l;
  const badan = `M${f(-r)} 0A${f(r)} ${f(ry)} 0 0 1 ${f(r)} 0L${f(r)} ${f(th)}A${f(r)} ${f(ry)} 0 0 1 ${f(-r)} ${f(th)}Z`;
  const muka = bulat(0, 0, r, ry), cx = r * 0.56, cy = ry * 0.54;
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${rot})`}>
      {th > 0 && <Organ d={badan} x={0} y={th / 2} r={r} w={[w[0], w[0], w[1], w[2]]} S={L} tepi={0.06} />}
      <Organ d={muka} x={0} y={0} r={r} w={w} S={L} tepi={0.055} terang>
        <defs>
          {/* cekungan: dinding dalam di sisi cahaya gelap, dinding seberang menangkap cahaya */}
          <linearGradient id={`d${id}`} gradientUnits="userSpaceOnUse" x1={ux * cx} y1={uy * cy} x2={-ux * cx} y2={-uy * cy}><stop offset={0} stopColor={w[0]} stopOpacity={0.95} /><stop offset={0.42} stopColor={w[1]} stopOpacity={0.95} /><stop offset={0.8} stopColor={w[2]} /><stop offset={1} stopColor={w[3]} /></linearGradient>
        </defs>
        <Buram b={r * 0.035}><path d={bulat(0, ry * 0.02, cx * 1.12, cy * 1.12)} fill={w[1]} opacity={0.65} /></Buram>
        <path d={bulat(0, ry * 0.02, cx, cy)} fill={`url(#d${id})`} />
        <path d={bulat(-ux * cx * 0.12, -uy * cy * 0.12, cx * 0.5, cy * 0.46)} fill={w[2]} opacity={0.55} />
        {garis(`M${f(-cx * 0.84)} ${f(cy * 0.36)}Q0 ${f(cy * 1.2)} ${f(cx * 0.84)} ${f(cy * 0.36)}`, w[3], r * 0.045, 0.75)}
        {Array.from({ length: 9 }, (_, i) => { const a = R(seed + i, 3) * 6.283, q = 0.68 + R(seed + i, 4) * 0.2; return <circle key={i} cx={Math.cos(a) * r * q} cy={Math.sin(a) * ry * q} r={r * (0.012 + R(seed + i, 5) * 0.018)} fill={w[3]} opacity={0.5} />; })}
      </Organ>
      <path d={`M${f(-r * 0.74)} ${f(-ry * 0.42)}Q${f(-r * 0.5)} ${f(-ry * 0.84)} ${f(r * 0.02)} ${f(-ry * 0.87)}`} stroke="#ffd9c0" strokeWidth={r * 0.075} strokeLinecap="round" fill="none" opacity={ux < 0 || uy < 0 ? 0.85 : 0.45} />
      <circle cx={r * 0.24} cy={-ry * 0.84} r={r * 0.04} fill="#ffd9c0" opacity={0.8} />
    </g>);
};

type Bz = [V2, V2, V2, V2];
const titik = ([a, b, c, d]: Bz, q: number): [number, number, number, number] => { const v = 1 - q;
  const x = v ** 3 * a[0] + 3 * v * v * q * b[0] + 3 * v * q * q * c[0] + q ** 3 * d[0], y = v ** 3 * a[1] + 3 * v * v * q * b[1] + 3 * v * q * q * c[1] + q ** 3 * d[1];
  const dx = 3 * v * v * (b[0] - a[0]) + 6 * v * q * (c[0] - b[0]) + 3 * q * q * (d[0] - c[0]), dy = 3 * v * v * (b[1] - a[1]) + 6 * v * q * (c[1] - b[1]) + 3 * q * q * (d[1] - c[1]), l = Math.hypot(dx, dy) || 1;
  return [x, y, -dy / l, dx / l]; };
const pita = (p: Bz, w: (q: number) => number, n = 40) => { const a: string[] = [], b: string[] = [];
  for (let i = 0; i <= n; i++) { const q = i / n, [x, y, nx, ny] = titik(p, q), h = w(q) / 2; a.push(`${f(x + nx * h)} ${f(y + ny * h)}`); b.unshift(`${f(x - nx * h)} ${f(y - ny * h)}`); }
  return `M${a.join("L")}L${b.join("L")}Z`; };

export const GADING: Warna = ["#3a1c3c", "#8a5c62", "#d9b393", "#fff0c8"];
/** balok tulang spons: gading, berpori, tepi tak rata (C43) */
export const TulangSpons: React.FC<{ p: Bz; w0: number; w1: number; S: V2; seed: number; w?: Warna; pori?: number }> = ({ p, w0, w1, S, seed, w = GADING, pori = 26 }) => {
  const lebar = (q: number) => (w0 + (w1 - w0) * q) * (1 + Math.sin(q * 11 + seed) * 0.14 + Math.sin(q * 27 + seed * 2) * 0.07 + Math.pow(Math.abs(q - 0.5) * 2, 3) * 0.35);
  const d = pita(p, lebar), [mx, my] = titik(p, 0.5);
  return (
    <Organ d={d} x={mx} y={my} r={Math.max(w0, w1) * 1.5} w={w} S={S} tepi={0.025} dingin="#8a7cff">
      {Array.from({ length: pori }, (_, i) => { const q = (i + 0.2 + R(seed + i, 2) * 0.6) / pori, [x, y, nx, ny] = titik(p, q), g = (R(seed + i, 3) - 0.5) * 0.68 * lebar(q), k = lebar(q) * (0.045 + R(seed + i, 4) ** 2 * 0.13), px = x + nx * g, py = y + ny * g, rot = (Math.atan2(-nx, ny) * 180) / Math.PI;
        return <g key={i} transform={`rotate(${f(rot)} ${f(px)} ${f(py)})`}>
          <path d={gumpal(px, py, k * 1.25, k * 0.82, seed + i, 0.2, 7)} fill={w[1]} />
          <path d={gumpal(px + k * 0.08, py - k * 0.1, k * 0.95, k * 0.58, seed + i + 4, 0.22, 7)} fill={w[0]} />
          {garis(`M${f(px - k * 1.05)} ${f(py + k * 0.34)}Q${f(px)} ${f(py + k * 1.08)} ${f(px + k * 1.05)} ${f(py + k * 0.34)}`, w[3], k * 0.17, 0.85)}</g>; })}
      {Array.from({ length: pori * 2 }, (_, i) => { const q = R(seed + i, 12), [x, y, nx, ny] = titik(p, q), g = (R(seed + i, 13) - 0.5) * 0.9 * lebar(q); return <circle key={i} cx={x + nx * g} cy={y + ny * g} r={2 + R(seed + i, 14) * 5} fill={i % 3 ? w[1] : w[3]} opacity={0.7} />; })}
    </Organ>);
};

/** pembuluh sumsum dipotong membujur: dinding sel pipih berinti, rongga berisi plasma dan sel darah merah (C13, C21) */
export const Pembuluh: React.FC<{ p: Bz; lebar: number; S: V2; t: number; seed: number; n?: number; sel?: number }> = ({ p, lebar, S, t, seed, n = 7, sel = 0.27 }) => {
  const w = (q: number) => lebar * (1 + Math.sin(q * 8 + seed) * 0.05), [mx, my] = titik(p, 0.5);
  const tepi = (s: 1 | -1, h: number) => { const a: string[] = []; for (let i = 0; i <= 40; i++) { const q = i / 40, [x, y, nx, ny] = titik(p, q); a.push(`${f(x + nx * s * w(q) * h)} ${f(y + ny * s * w(q) * h)}`); } return `M${a.join("L")}`; };
  return (
    <g>
      <g transform={`translate(0 ${lebar * 0.09})`}><path d={pita(p, (q) => w(q) * 1.04)} fill="#08011c" opacity={0.5} /></g>
      <Organ d={pita(p, w)} x={mx} y={my} r={lebar * 2} w={["#33062c", "#80145c", "#d63a7c", "#ffa86e"]} S={S} tepi={0.012} />
      <path d={pita(p, (q) => w(q) * 0.72)} fill="#2a0214" />
      <path d={pita(p, (q) => w(q) * 0.6)} fill="#4e0620" />
      {Array.from({ length: n }, (_, i) => { const q = ((i + 0.5) / n + t * 0.03) % 1, [x, y, nx, ny] = titik(p, q), g = (R(seed + i, 21) - 0.5) * lebar * 0.2;
        return <Eritrosit key={i} x={x + nx * g} y={y + ny * g} r={lebar * sel * (0.86 + R(seed + i, 22) * 0.24)} tilt={[0.2, 0.62, 0.36, 0.78, 0.1][i % 5]} rot={(Math.atan2(-nx, ny) * 180) / Math.PI + (R(seed + i, 23) - 0.5) * 70} S={S} t={t} seed={seed + i} />; })}
      {([-1, 1] as const).map((s) => <g key={s}>
        {garis(tepi(s, 0.43), "#2c0426", lebar * 0.15)}{garis(tepi(s, 0.43), "#b8286c", lebar * 0.115)}
        {garis(tepi(s, 0.465), "#ffa07a", lebar * 0.018, 0.9)}
        {/* batas antar-sel dinding dan inti pipih tiap sel */}
        {Array.from({ length: 6 }, (_, i) => { const q = (i + 0.28 + (s > 0 ? 0.4 : 0)) / 6.4, [x, y, nx, ny] = titik(p, q), c: V2 = [x + nx * s * w(q) * 0.43, y + ny * s * w(q) * 0.43], rot = (Math.atan2(-nx, ny) * 180) / Math.PI;
          const [x2, y2, ax, ay] = titik(p, Math.min(1, q + 0.078)), b: V2 = [x2 + ax * s * w(q) * 0.43, y2 + ay * s * w(q) * 0.43];
          return <g key={i}><g transform={`rotate(${f(rot)} ${f(c[0])} ${f(c[1])})`}><path d={bulat(c[0], c[1], lebar * 0.13, lebar * 0.043)} fill="#3a1478" stroke="#1c0640" strokeWidth={3} /><path d={bulat(c[0] + 6, c[1] - 3, lebar * 0.06, lebar * 0.018)} fill="#9a7cff" /></g>{garis(`M${f(b[0] - ax * lebar * 0.068)} ${f(b[1] - ay * lebar * 0.068)}L${f(b[0] + ax * lebar * 0.068)} ${f(b[1] + ay * lebar * 0.068)}`, "#33062c", 7)}</g>; })}
      </g>)}
    </g>);
};

/** sel darah merah muda berinti pada tiga tahap: 0 besar berinti besar, 1 sedang, 2 inti kecil padat (C17, C40, C48) */
export const SelMuda: React.FC<{ x: number; y: number; r: number; tahap: 0 | 1 | 2; S: V2; t: number; seed: number }> = ({ x, y, r, tahap, S, t, seed }) => {
  const dy = Math.sin(t * 0.8 + seed) * r * 0.04, Y = y + dy, ri = r * [0.66, 0.52, 0.38][tahap];
  const badan: Warna = ([["#2c0c52", "#6c2486", "#b848a0", "#ffb0a0"], ["#3e0640", "#92186a", "#dc3c70", "#ffa874"], ["#46041e", "#a60e38", "#ee3844", "#ff9a52"]] as Warna[])[tahap];
  const ix = x - r * [0.04, 0.12, 0.26][tahap], iy = Y + r * [0.04, 0.1, 0.16][tahap];
  const inti: Warna = tahap === 0 ? ["#241066", "#4a34b0", "#9478ee", "#e0d4ff"] : W.inti;
  return (
    <g>
      <Organ d={gumpal(x, Y, r, r * 0.95, seed, 0.045, 10, t)} x={x} y={Y} r={r} w={badan} S={S} tepi={0.055} terang>
        <Organ d={gumpal(ix, iy, ri, ri * 0.94, seed + 5, 0.04, 9, t)} x={ix} y={iy} r={ri} w={inti} S={S} tepi={0.08}>
          {Array.from({ length: tahap === 0 ? 11 : 8 }, (_, i) => { const a = i * 2.4, q = ri * Math.sqrt((i + 0.7) / 12) * 0.82, k = ri * (tahap === 0 ? 0.1 : 0.2); return <path key={i} d={gumpal(ix + Math.cos(a) * q, iy + Math.sin(a) * q, k, k * 0.75, seed + i, 0.3, 6)} fill={inti[0]} opacity={tahap === 0 ? 0.6 : 0.9} />; })}
        </Organ>
        {tahap > 0 && Array.from({ length: 14 }, (_, i) => { const a = R(seed + i, 31) * 6.283, q = r * (0.62 + R(seed + i, 32) * 0.24); return <circle key={i} cx={x + Math.cos(a) * q} cy={Y + Math.sin(a) * q} r={r * (0.02 + R(seed + i, 33) * 0.035)} fill={badan[3]} opacity={0.6} />; })}
      </Organ>
    </g>);
};

/**
 * Dinding sinus limpa (C55): sel endotel panjang sejajar, dilihat terpotong (muka potong di depan, memanjang ke belakang),
 * disimpai serat melingkar; celah di antaranya. baris = daftar [y pusat, tinggi]; x = bidang potong; (vx, vy) arah memanjang.
 */
export const DindingSinus: React.FC<{ x: number; baris: [number, number][]; lebar: number; vx: number; vy: number; S: V2; t: number; simpai?: number[] }> = ({ x, baris, lebar, vx, vy, S, t, simpai = [0.34, 0.74] }) => {
  const W_: Warna = ["#2a0430", "#741058", "#c42c70", "#ffb066"];
  const urut = [...baris].sort((a, b) => (vy < 0 ? b[0] - a[0] : a[0] - b[0]));
  const atas = Math.min(...baris.map((b) => b[0] - b[1] / 2)), bawah = Math.max(...baris.map((b) => b[0] + b[1] / 2));
  return (
    <g>
      {urut.map(([y, h], i) => { const a = h / 2, rx = lebar / 2, e = `C${f(x - rx * 1.05)} ${f(y - a * 0.55)} ${f(x - rx * 0.62)} ${f(y - a)} ${f(x)} ${f(y - a)}`;
        const badan = `M${f(x - rx)} ${f(y)}${e}L${f(x + vx)} ${f(y + vy - a * 0.8)}C${f(x + vx + rx)} ${f(y + vy - a * 0.8)} ${f(x + vx + rx)} ${f(y + vy + a * 0.8)} ${f(x + vx)} ${f(y + vy + a * 0.8)}L${f(x)} ${f(y + a)}C${f(x - rx * 0.62)} ${f(y + a)} ${f(x - rx * 1.05)} ${f(y + a * 0.55)} ${f(x - rx)} ${f(y)}Z`;
        const muka = gumpal(x, y, rx, a, 60 + i, 0.025, 10, t);
        return <g key={i}>
          <Organ d={badan} x={x + vx / 2} y={y + vy / 2} r={Math.hypot(vx, vy) * 0.62} w={W_} S={S} tepi={0.012}>
            {[-0.5, 0.06, 0.55].map((k, j) => <g key={j}>{garis(`M${f(x + rx * 0.3)} ${f(y + a * k)}L${f(x + vx)} ${f(y + vy + a * k * 0.8)}`, j % 2 ? W_[3] : W_[0], 7, 0.65, `${110 + j * 40} ${30 + j * 13}`)}</g>)}
          </Organ>
          <Organ d={muka} x={x} y={y} r={Math.max(a, rx)} w={W_} S={S} tepi={0.045} terang>
            <path d={gumpal(x, y, rx * 0.74, a * 0.74, 90 + i, 0.05, 9)} fill={W_[1]} opacity={0.75} />
            <Organ d={gumpal(x + rx * 0.06, y + a * 0.06, rx * 0.46, a * 0.4, 31 + i, 0.07, 8, t)} x={x} y={y} r={rx * 0.5} w={W.inti} S={S} tepi={0.1} />
            {Array.from({ length: 16 }, (_, j) => { const an = R(i * 40 + j, 41) * 6.283, q = 0.56 + R(i * 40 + j, 42) * 0.34; return <circle key={j} cx={x + Math.cos(an) * rx * q} cy={y + Math.sin(an) * a * q} r={3 + R(i * 40 + j, 43) * 6} fill={j % 2 ? W_[3] : W_[0]} opacity={0.75} />; })}
          </Organ>
        </g>; })}
      {/* simpai serat melingkari dinding seperti simpai tong */}
      {simpai.map((k, i) => { const px = x + vx * k, py = vy * k, d = `M${f(px - 30)} ${f(atas + py - 30)}C${f(px + 66)} ${f(atas + py + (bawah - atas) * 0.28)} ${f(px + 66)} ${f(atas + py + (bawah - atas) * 0.72)} ${f(px - 30)} ${f(bawah + py + 30)}`, s = 1 - k * 0.28;
        return <g key={i}>{garis(d, "#150228", 44 * s)}{garis(d, "#5a2c88", 30 * s)}<g transform="translate(7 -4)">{garis(d, "#ffc27a", 7 * s, 0.95)}</g></g>; })}
    </g>);
};

/** sel darah merah tua: kehilangan permukaan, kaku, tersangkut (C26, C29) */
export const SelTua: React.FC<{ x: number; y: number; r: number; S: V2; t: number; rot?: number }> = ({ x, y, r, S, t, rot = 0 }) => {
  const g = Math.sin(t * 7) * r * 0.012, L = lokal(x, y, rot, S);
  return (
    <g transform={`translate(${x + g} ${y}) rotate(${rot})`}>
      <Organ d={gumpal(0, 0, r, r * 0.8, 17, 0.13, 11)} x={0} y={0} r={r} w={DARAH_TUA} S={L} tepi={0.065} terang>
        <path d={gumpal(-r * 0.06, r * 0.03, r * 0.46, r * 0.34, 23, 0.14, 8)} fill={DARAH_TUA[0]} opacity={0.7} />
        {garis(`M${-r * 0.7} ${r * 0.28}l${r * 0.34} ${-r * 0.13}l${r * 0.2} ${r * 0.2}`, DARAH_TUA[0], r * 0.05)}{garis(`M${r * 0.18} ${-r * 0.5}l${r * 0.16} ${r * 0.24}l${r * 0.3} ${r * 0.04}`, DARAH_TUA[0], r * 0.05)}
      </Organ>
    </g>);
};

/** label penunjuk untuk memeriksa keterbacaan (dan contoh label video) */
export const Penanda: React.FC<{ dari: V2; ke: V2; teks: string }> = ({ dari, ke, teks }) => {
  const lbr = teks.length * 19.5 + 44;
  return (
    <g>
      {garis(`M${dari[0]} ${dari[1]}L${ke[0]} ${ke[1]}`, "#0a0426", 9, 0.8)}{garis(`M${dari[0]} ${dari[1]}L${ke[0]} ${ke[1]}`, "#ffffff", 4)}
      <circle cx={ke[0]} cy={ke[1]} r={10} fill="#ffffff" stroke="#0a0426" strokeWidth={4} />
      <rect x={dari[0] - lbr / 2} y={dari[1] - 30} width={lbr} height={60} rx={30} fill="#0a0426" opacity={0.92} />
      <text x={dari[0]} y={dari[1] + 11} textAnchor="middle" fontFamily="'Avenir Next','Helvetica Neue',sans-serif" fontWeight={600} fontSize={31} fill="#ffffff">{teks}</text>
    </g>);
};
export { Cahaya, pudar };

/** jala serat retikuler pulpa merah limpa: serat tipis bercabang yang tersambung, di sisi korda (C44) */
export const SeratPulpa: React.FC<{ S: V2; seed: number; vertical?: boolean }> = ({ S, seed, vertical }) => {
  const kol = vertical ? 3 : 5, brs = 5, x0 = vertical ? 660 : -120, x1 = vertical ? 980 : 1010;
  const simpul = Array.from({ length: kol * brs }, (_, i) => [x0 + ((i % kol) + 0.1 + R(seed + i, 2) * 0.8) * ((x1 - x0) / kol), -80 + (Math.floor(i / kol) + 0.1 + R(seed + i, 3) * 0.8) * 260] as V2);
  const sisi: [V2, V2][] = [];
  simpul.forEach((p, i) => { if (i % kol < kol - 1) sisi.push([p, simpul[i + 1]]); if (i + kol < simpul.length) sisi.push([p, simpul[i + kol]]); });
  return (
    <g>{sisi.map(([p, q], i) => { const mx = (p[0] + q[0]) / 2 + (R(seed + i, 5) - 0.5) * 110, my = (p[1] + q[1]) / 2 + (R(seed + i, 6) - 0.5) * 110, d = `M${f(p[0])} ${f(p[1])}Q${f(mx)} ${f(my)} ${f(q[0])} ${f(q[1])}`, k = 8 + R(seed + i, 7) * 12;
      const dx = S[0] - mx, dy = S[1] - my, l = Math.hypot(dx, dy) || 1;
      return <g key={i}>{garis(d, "#1c0430", k * 1.5)}{garis(d, "#722260", k)}<g transform={`translate(${f((dx / l) * k * 0.3)} ${f((dy / l) * k * 0.3)})`}>{garis(d, "#ff9a70", k * 0.17, 0.75)}</g></g>; })}
      {simpul.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={13} fill="#1c0430" /><circle cx={x + 3} cy={y - 3} r={8} fill="#8a2c68" /></g>)}</g>);
};

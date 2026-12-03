// Render T07: rendering datar bertingkat seperti contoh P01b (STYLE.md 2.2, T1), TANPA garis tepi, diterangi sumber
// cahaya pusat emas dengan bayangan ungu-biru (T25, T26). Bentuk dipisahkan oleh nada dan warna, bukan garis.
// Semua fungsi dari t (deterministik).
import React from "react";
import { R, lerpColor } from "@r3";
import { Shade, V2, useSid } from "@r3/art";
import { bulat, gumpal, tirus } from "./dunia";

export type Warna = [string, string, string, string]; // inti bayangan, bayangan, dasar, highlight
export const W = {
  koral: ["#5a0d34", "#a81c48", "#ee4450", "#ff9660"] as Warna,
  inti: ["#1c0e58", "#3522a0", "#6247e4", "#9fc4ff"] as Warna,
  nila: ["#0e0a30", "#201660", "#3d2c8a", "#8a6cc8"] as Warna,
  toska: ["#06384c", "#0b6a74", "#19b3a4", "#8cf0c4"] as Warna,
  zamrud: ["#05403a", "#0e7458", "#2cc27c", "#c4f59a"] as Warna,
  magenta: ["#35094e", "#74177a", "#d0408c", "#ff9c88"] as Warna,
  sian: ["#0a2c58", "#12648e", "#22aad2", "#a8f4ee"] as Warna,
};
const f = (n: number) => n.toFixed(1);
const arahKe = (x: number, y: number, S: V2): V2 => { const dx = S[0] - x, dy = S[1] - y, l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
export const pudar = (w: Warna, c: string, k: number): Warna => w.map((v) => lerpColor(v, c, k)) as Warna;
export const Buram: React.FC<{ b: number; children: React.ReactNode; o?: number; layar?: boolean }> = ({ b, children, o = 1, layar }) => { const id = useSid(); return (
  <g opacity={o} style={layar ? { mixBlendMode: "screen" } : undefined}><defs><filter id={`b${id}`} x="-80%" y="-80%" width="260%" height="260%" filterUnits="objectBoundingBox"><feGaussianBlur stdDeviation={b} /></filter></defs><g filter={`url(#b${id})`}>{children}</g></g>); };
export const Cahaya: React.FC<{ x: number; y: number; r: number; c: string; o?: number; layar?: boolean }> = ({ x, y, r, c, o = 0.8, layar = false }) => { const id = useSid(); return (
  <g style={layar ? { mixBlendMode: "screen" } : undefined}><defs><radialGradient id={`c${id}`}><stop offset={0} stopColor={c} stopOpacity={o} /><stop offset={0.3} stopColor={c} stopOpacity={o * 0.55} /><stop offset={0.65} stopColor={c} stopOpacity={o * 0.16} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#c${id})`} /></g>); };

/**
 * Badan datar bertingkat seperti contoh P01b: inti bayangan, bayangan, dasar, lalu peralihan highlight lembut menghadap
 * sumber S. Tanpa stroke, tanpa masker, dan tanpa campuran lapisan (supaya render video ringan). r = jari-jari setempat.
 */
export const Organ: React.FC<{ d: string; x: number; y: number; r: number; w: Warna; S: V2; children?: React.ReactNode; op?: number; terang?: boolean }> = ({ d, x, y, r, w, S, children, op = 1, terang }) => {
  const id = useSid(), L = arahKe(x, y, S), s0 = r * (terang ? 0.055 : 0.085), s1 = r * (terang ? 0.19 : 0.28);
  return (
    <g opacity={op}>
      <clipPath id={`o${id}`}><path d={d} /></clipPath>
      <path d={d} fill={w[0]} />
      <g clipPath={`url(#o${id})`}>
        <path d={d} transform={`translate(${f(L[0] * s0)} ${f(L[1] * s0)})`} fill={w[1]} />
        <path d={d} transform={`translate(${f(L[0] * s1)} ${f(L[1] * s1)})`} fill={w[2]} />
        <radialGradient id={`h${id}`} gradientUnits="userSpaceOnUse" cx={x + L[0] * r * 0.72} cy={y + L[1] * r * 0.72} r={r}><stop offset={0} stopColor={w[3]} stopOpacity={terang ? 0.85 : 0.6} /><stop offset={0.55} stopColor={w[3]} stopOpacity={terang ? 0.3 : 0.18} /><stop offset={1} stopColor={w[3]} stopOpacity={0} /></radialGradient>
        <path d={d} fill={`url(#h${id})`} />
        {children}
      </g>
    </g>);
};
/** sabit highlight terisi (pengganti garis highlight): busur dari sudut a ke b (derajat) pada elips rx, ry, tebal k */
export const sabit = (x: number, y: number, rx: number, ry: number, a: number, b: number, k: number) => {
  const p = (q: number, s: number) => { const an = (q * Math.PI) / 180; return `${f(x + Math.cos(an) * rx * s)} ${f(y + Math.sin(an) * ry * s)}`; };
  const m = (a + b) / 2;
  return `M${p(a, 1)}Q${p(m, 1.1)} ${p(b, 1)}Q${p(m, 1.1 - k * 2)} ${p(a, 1)}Z`;
};

/** latar: langit dalam dengan inti cahaya emas di S dan sinar lebar lembut (T25, T26) */
/**
 * Palet langit per adegan (produksi ulang gaya sinema 2026-12-03, 04-rencana-sinema.md): 7 henti gradien dari sumber cahaya
 * ke tepi, warna sinar, dan warna bayangan tepi (Gelap). Bawaan = palet sumsum lama (bab B), jadi adegan yang belum ditulis ulang tidak berubah.
 */
export type PaletLangit = { stops: [string, string, string, string, string, string, string]; sinar: string; gelap: [string, string, string] };
export const PALET_SUMSUM: PaletLangit = { stops: ["#ffeab0", "#ffbb52", "#e8683c", "#8c2a66", "#461c72", "#1c1458", "#080628"], sinar: "#ffd27a", gelap: ["#120a46", "#1a0e52", "#0a0630"] };
const PaletCtx = React.createContext<PaletLangit>(PALET_SUMSUM);
export const Palet: React.FC<{ p: PaletLangit; children: React.ReactNode }> = ({ p, children }) => <PaletCtx.Provider value={p}>{children}</PaletCtx.Provider>;
export const usePalet = () => React.useContext(PaletCtx);
export const Langit: React.FC<{ S: V2; t: number; kuat?: number }> = ({ S, t, kuat = 1 }) => { const id = useSid(); const P = usePalet(); return (
  <g>
    <defs>
      <radialGradient id={`l${id}`} gradientUnits="userSpaceOnUse" cx={S[0]} cy={S[1]} r={1450}>
        {[0, 0.07, 0.15, 0.25, 0.38, 0.6, 1].map((o, i) => <stop key={i} offset={o} stopColor={P.stops[i]} />)}
      </radialGradient>
    </defs>
    <rect x={-1200} y={-700} width={4320} height={2480} fill={`url(#l${id})`} />
    <g opacity={kuat * 0.55}>
      <g transform={`translate(${S[0]} ${S[1]}) rotate(${t * 1.4})`}>{Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * 6.283 + R(i, 3) * 0.3, h = 0.03 + R(i, 4) * 0.08;
        return <path key={i} d={`M0 0L${f(Math.cos(a - h) * 1700)} ${f(Math.sin(a - h) * 1700)}L${f(Math.cos(a + h) * 1700)} ${f(Math.sin(a + h) * 1700)}Z`} fill={P.sinar} opacity={0.04 + R(i, 5) * 0.07} />; })}</g>
    </g>
  </g>); };

/** butir bercahaya kecil, sedikit saja */
export const Butir: React.FC<{ S: V2; n: number; seed: number; t: number; r?: [number, number]; o?: number }> = ({ S, n, seed, t, r = [2, 7], o = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = R(seed + i, 2) * 2100 - 90 + Math.sin(t * 0.5 + i) * 14, y = ((R(seed + i, 3) * 1250 - 90 - t * (8 + R(seed + i, 4) * 20)) % 1250 + 1250) % 1250 - 90;
    const jauh = Math.min(1, Math.hypot(x - S[0], y - S[1]) / 900), c = jauh < 0.45 ? "#ffe08a" : i % 3 ? "#8fe8e4" : "#ff8fbe", k = r[0] + (r[1] - r[0]) * R(seed + i, 5) ** 2;
    return <g key={i} opacity={(0.35 + R(seed + i, 6) * 0.45) * o}><circle cx={x} cy={y} r={k * 2.6} fill={c} opacity={0.14} /><circle cx={x} cy={y} r={k} fill={c} /></g>; })}</g>);

/** butiran kertas dimatikan: terlalu mahal per frame untuk video */
export const Tekstur: React.FC<{ o?: number }> = () => null;

/** tekan tepi bingkai ke biru malam di sekitar sumber (bayangan dalam) */
export const Gelap: React.FC<{ S: V2; o?: number }> = ({ S, o = 0.88 }) => { const id = useSid(); const G = usePalet().gelap; return (
  <g><radialGradient id={`g${id}`} gradientUnits="userSpaceOnUse" cx={S[0] + 90} cy={S[1] + 80} r={1250}><stop offset={0.2} stopColor={G[0]} stopOpacity={0} /><stop offset={0.55} stopColor={G[1]} stopOpacity={0.34} /><stop offset={1} stopColor={G[2]} stopOpacity={0.82} /></radialGradient><rect x={-1200} y={-700} width={4320} height={2480} fill={`url(#g${id})`} opacity={o} /></g>); };

/** makrofag: badan besar tak beraturan, juluran meruncing, vakuola berisi (C38, C39); bidang datar bertingkat */
export const MakrofagKaya: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed?: number; redam?: number; lengan: [number, number, number][] }> = ({ x, y, r, S, t, seed = 5, redam = 0.34, lengan }) => {
  const c = pudar(W.toska, "#3c2470", redam);
  return (
    <g>
      <Cahaya x={x} y={y} r={r * 1.7} c="#2ab8b4" o={0.13} />
      {lengan.map(([a, p, bk], i) => { const an = ((a + Math.sin(t * 0.8 + i * 1.9) * 3.5) * Math.PI) / 180, cs = Math.cos(an), sn = Math.sin(an), L = r * p;
        const awal: V2 = [x + cs * r * 0.5, y + sn * r * 0.5];
        const m: V2 = [cs * L * 0.62 - sn * r * bk * 0.9, sn * L * 0.62 + cs * r * bk * 0.9], u: V2 = [cs * (r * 0.15 + L), sn * (r * 0.15 + L)];
        return <g key={i} transform={`translate(${f(awal[0])} ${f(awal[1])})`}><Organ d={tirus(m, u, r * 0.62, r * 0.11)} x={m[0]} y={m[1]} r={r * 0.3} w={c} S={[S[0] - awal[0], S[1] - awal[1]]} /><circle cx={u[0]} cy={u[1]} r={r * 0.075} fill={c[2]} /></g>; })}
      <Organ d={gumpal(x, y, r, r * 0.9, seed, 0.14, 13, t)} x={x} y={y} r={r} w={c} S={S} terang>
        {Array.from({ length: 8 }, (_, i) => { const a = i * 2.4 + 0.5, q = r * Math.sqrt((i + 1.5) / 11) * 0.74, k = r * (0.09 + R(seed + i, 31) * 0.1), px = x + Math.cos(a) * q, py = y + Math.sin(a) * q, isi: Warna = pudar([W.inti, W.zamrud, W.magenta, W.sian][i % 4], "#3c2470", redam * 0.8);
          return <g key={i}><path d={gumpal(px, py, k, k * 0.9, seed + i, 0.09, 8, t)} fill={c[0]} opacity={0.85} /><Organ d={gumpal(px + k * 0.08, py + k * 0.06, k * 0.7, k * 0.62, seed + i + 3, 0.16, 7)} x={px} y={py} r={k * 0.7} w={isi} S={S} /></g>; })}
        <Organ d={gumpal(x - r * 0.2, y + r * 0.1, r * 0.29, r * 0.23, seed + 77, 0.1, 8, t)} x={x - r * 0.2} y={y + r * 0.1} r={r * 0.3} w={W.inti} S={S} />
        {Array.from({ length: 26 }, (_, i) => { const a = R(seed + i, 41) * 6.283, q = Math.sqrt(R(seed + i, 42)) * r * 0.9; return <circle key={i} cx={x + Math.cos(a) * q} cy={y + Math.sin(a) * q} r={r * (0.008 + R(seed + i, 43) * 0.016)} fill={c[3]} opacity={0.55} />; })}
      </Organ>
    </g>);
};

const BADAN: Warna = ["#57041a", "#a50e2a", "#ea3038", "#ff8e48"];
/** Hero: sel muda mendorong intinya keluar (C18, C19, C48). (x,y) badan, (ix,iy) pusat inti. Tanpa wajah, tanpa garis. */
export const HeroLontar: React.FC<{ x: number; y: number; r: number; ix: number; iy: number; S: V2; t: number }> = ({ x, y, r, ix, iy, S, t }) => {
  const dx = ix - x, dy = iy - y, jarak = Math.hypot(dx, dy), c = dx / jarak, s = dy / jarak, nx = -s, ny = c, rn = r * 0.43;
  const di = (u: number, v: number) => `${f(x + c * u + nx * v)} ${f(y + s * u + ny * v)}`;
  const ujung = jarak - rn * 0.5, tengah = (r * 0.92 + ujung) / 2, pinch = r * 0.135;
  const leher = `M${di(r * 0.52, r * 0.6)}C${di(r * 0.98, r * 0.42)} ${di(tengah - r * 0.14, pinch)} ${di(tengah, pinch)}C${di(tengah + r * 0.14, pinch)} ${di(ujung - r * 0.14, rn * 0.84)} ${di(ujung, rn * 0.98)}L${di(ujung, -rn * 0.98)}C${di(ujung - r * 0.14, -rn * 0.84)} ${di(tengah + r * 0.14, -pinch)} ${di(tengah, -pinch)}C${di(tengah - r * 0.14, -pinch)} ${di(r * 0.98, -r * 0.42)} ${di(r * 0.52, -r * 0.6)}Z`;
  const badan = gumpal(x, y, r, r * 0.94, 41, 0.055, 11, t);
  const tx = x + c * tengah, ty = y + s * tengah, sudut = (Math.atan2(s, c) * 180) / Math.PI;
  return (
    <g>
      <Cahaya x={x} y={y} r={r * 1.9} c="#ff4a62" o={0.38} />
      <Cahaya x={ix} y={iy} r={rn * 3.1} c="#6a52ff" o={0.6} />
      <Organ d={leher} x={tx} y={ty} r={r * 0.34} w={BADAN} S={S} terang />
      {/* bungkus membran dan inti padat */}
      <Organ d={gumpal(ix, iy, rn * 1.17, rn * 1.12, 57, 0.045, 10, t)} x={ix} y={iy} r={rn * 1.17} w={BADAN} S={S} terang />
      <Organ d={gumpal(ix + c * rn * 0.04, iy + s * rn * 0.04, rn * 0.9, rn * 0.86, 63, 0.045, 10, t)} x={ix} y={iy} r={rn * 0.92} w={W.inti} S={S}>
        {Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, q = rn * Math.sqrt((i + 0.6) / 12) * 0.68, k = rn * (0.13 + R(i, 73) * 0.13), px = ix + Math.cos(a) * q, py = iy + Math.sin(a) * q; return <path key={i} d={gumpal(px, py, k, k * 0.74, 80 + i, 0.22, 7)} fill={i % 3 ? W.inti[0] : W.inti[2]} opacity={0.6} />; })}
      </Organ>
      <path d={sabit(ix, iy, rn * 0.99, rn * 0.95, -78, -18, 0.07)} fill="#ffe0c8" opacity={0.9} />
      {/* badan sel */}
      <Organ d={badan} x={x} y={y} r={r} w={BADAN} S={S} terang>
        <path d={gumpal(x + c * r * 0.46, y + s * r * 0.46, r * 0.44, r * 0.4, 9, 0.07, 9, t)} fill={BADAN[1]} opacity={0.36} />
        <Cahaya x={x + c * r * 0.92} y={y + s * r * 0.92} r={r * 0.66} c="#8a5cff" o={0.7} />
        {/* hemoglobin menumpuk sebagai bidang-bidang datar beragam (C48) */}
        {Array.from({ length: 10 }, (_, i) => { const a = i * 2.4 + 1, q = r * Math.sqrt((i + 1.2) / 12) * 0.72, px = x + Math.cos(a) * q, py = y + Math.sin(a) * q, k = r * (0.055 + R(i, 91) ** 1.5 * 0.13);
          return <path key={i} d={gumpal(px, py, k, k * (0.6 + R(i, 94) * 0.35), 140 + i, 0.22, 7, t)} fill={i % 2 ? "#ff6a48" : "#c01834"} opacity={0.55} />; })}
        {Array.from({ length: 16 }, (_, i) => { const a = i * 2.4 + 0.3, q = r * Math.sqrt((i + 2) / 20) * 0.78, k = r * (0.011 + R(i, 111) ** 2 * 0.034); return <circle key={i} cx={x + Math.cos(a) * q} cy={y + Math.sin(a) * q} r={k} fill="#ffb27a" opacity={0.65} />; })}
      </Organ>
      <path d={sabit(x, y, r * 0.84, r * 0.79, -112, -46, 0.065)} fill="#ffe4cc" opacity={0.92} />
      <circle cx={x - r * 0.44} cy={y - r * 0.66} r={r * 0.032} fill="#ffe4cc" />
      {/* rim hangat sebagian di sisi sumber cahaya, bidang terisi (T19) */}
      {(() => { const h = (Math.atan2(S[1] - y, S[0] - x) * 180) / Math.PI; return <g><path d={sabit(x, y, r * 0.95, r * 0.89, h - 44, h - 6, 0.04)} fill="#ffc060" /><path d={sabit(x, y, r * 0.95, r * 0.89, h + 6, h + 28, 0.035)} fill="#ffc060" opacity={0.85} /></g>; })()}
      {/* cincin benang yang mengencang di leher (C18, C19): satu pita terisi dengan pendar */}
      <g transform={`translate(${f(tx)} ${f(ty)}) rotate(${f(sudut)})`}>
        <Cahaya x={0} y={0} r={r * 0.44} c="#ffd860" o={0.85} />
        <path d={`${bulat(0, 0, r * 0.075, pinch + r * 0.05)}${bulat(0, 0, r * 0.032, pinch - r * 0.004)}`} fill="#ffd23f" fillRule="evenodd" opacity={0.92} />
        {Array.from({ length: 16 }, (_, i) => { const sisi = i % 2 ? 1 : -1, an = sisi * (0.7 + R(i, 95) * 1.6), q = r * (0.3 + R(i, 96) * 0.78 + ((t * 0.12 + R(i, 97)) % 0.15)), k = r * (0.012 + R(i, 98) ** 2 * 0.03);
          return <path key={i} d={gumpal(Math.cos(an) * q, Math.sin(an) * q, k * 1.6, k, i, 0.25, 6)} fill={["#ffd27a", "#ff7a62", "#fff3c2"][i % 3]} opacity={0.85} />; })}
      </g>
    </g>);
};

/** sel darah merah menerobos celah limpa (C04, C28, C29), disorot dari balik celah. (0,0) = tengah celah. */
export const SelTerobosKaya: React.FC<{ r: number; gap: number; p: number; t: number; S: V2 }> = ({ r, gap, p, t, S }) => {
  const h = gap * 0.46, ujung = r * (0.25 + 1.35 * p), kepala = r * (0.1 + 0.36 * p), w = Math.sin(t * 9) * r * 0.012;
  const d = `M${-r * 1.72} ${w}C${-r * 1.8} ${-r * 0.94} ${-r * 0.86} ${-r * 1.1} ${-r * 0.5} ${-r * 0.72}C${-r * 0.3} ${-r * 0.48} ${-r * 0.2} ${-h} 0 ${-h}C${r * 0.24} ${-h} ${ujung - kepala * 1.5} ${-kepala} ${ujung - kepala * 0.5} ${-kepala}C${ujung + kepala * 0.5} ${-kepala} ${ujung + kepala * 0.5} ${kepala} ${ujung - kepala * 0.5} ${kepala}C${ujung - kepala * 1.5} ${kepala} ${r * 0.24} ${h} 0 ${h}C${-r * 0.2} ${h} ${-r * 0.3} ${r * 0.5} ${-r * 0.52} ${r * 0.74}C${-r * 0.9} ${r * 1.1} ${-r * 1.8} ${r * 0.92} ${-r * 1.72} ${w}Z`;
  return (
    <g>
      <Cahaya x={-r * 0.8} y={0} r={r * 2} c="#ff4a62" o={0.38} />
      <Organ d={d} x={-r * 0.45} y={0} r={r} w={BADAN} S={S} terang>
        {/* cekungan bikonkaf dangkal (C04): nada tipis, pusat tetap terisi (bukan lubang) */}
        <path d={bulat(-r * 1.0, r * 0.03, r * 0.46, r * 0.37)} fill={BADAN[1]} opacity={0.5} />
        <path d={sabit(-r * 1.0, r * 0.03, r * 0.44, r * 0.35, -60, 62, 0.14)} fill={BADAN[1]} opacity={0.85} />
        <path d={sabit(-r * 1.0, r * 0.03, r * 0.43, r * 0.34, 122, 238, 0.12)} fill="#ff7a56" opacity={0.75} />
        <path d={bulat(-r * 1.04, r * 0.02, r * 0.28, r * 0.22)} fill={BADAN[2]} opacity={0.75} />
        <Cahaya x={ujung - kepala * 0.4} y={0} r={r * 0.95} c="#ffc868" o={0.8} />
        {Array.from({ length: 14 }, (_, i) => { const x = -r * 1.6 + R(i, 131) * (ujung + r * 1.4), y = (R(i, 132) - 0.5) * (x < -r * 0.3 ? r * 1.4 : h * 1.4), k = r * (0.01 + R(i, 133) ** 2 * 0.028); return <circle key={i} cx={x} cy={y} r={k} fill="#ffb27a" opacity={0.6} />; })}
      </Organ>
      <path d={sabit(-r * 1.0, -r * 0.04, r * 0.66, r * 0.84, -128, -62, 0.07)} fill="#ffe4cc" opacity={0.9} />
    </g>);
};

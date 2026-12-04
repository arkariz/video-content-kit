// T07 siklus 002, kelompok 3: s23 sampai s34. Arah: 03-visual.json, gaya hero dan kelompok 1-2.
// Klaim: C11 dan C35 (jejak kimia), C12 (10-20 µm/menit, kerumunan), C13 (menelan ke gelembung), C14 (enzim, protein pelubang,
// oksidan di dalam gelembung), C16 (enzim hijau), C15 (jaring DNA, tidak semua sel, sel mati), C07 dan C18 (umur singkat, mati rapi,
// dimakan makrofag), C24 (senjata merusak jaringan sendiri), C08 dan C31 (pembersihan menggeser ke perbaikan).
// Metafora: asap dan api di hutan malam (s23c, naskah versi nada perang menggantikan dapur), jaring di atas pasukan (s29c), dial hari (s31b).
import React from "react";
import { Easing } from "remotion";
import { Frame, Lapis, R, mix, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Buram, Gelap, Langit, Palet } from "../../001-sel-darah-merah/parts/sinema";
import { BadanNeutrofil, Cahaya, JaringanLatar, LANGIT_JARINGAN, NEUTROFIL_HIDUP, Neutrofil, RIM, SerpihKayu, Serat, Staph, tataLobus } from "./sel";
import { k } from "./hero";
import { DialHari, Irisan, Makrofag, Organ, gumpal, kotakT, pudar, sabit } from "./aset2";
import { Dermis, Panggung, PutihLain, W, geo } from "./k1";

const f = (n: number) => n.toFixed(1);
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const L = (x: number, y: number): [number, number, "none"] => [x, y, "none"];
const SANS = "'Avenir Next','Helvetica Neue',Arial,sans-serif";
const bintang = (x: number, y: number, a: number, b: number) => `M${f(x)} ${f(y - a)}L${f(x + b)} ${f(y - b)}L${f(x + a)} ${f(y)}L${f(x + b)} ${f(y + b)}L${f(x)} ${f(y + a)}L${f(x - b)} ${f(y + b)}L${f(x - a)} ${f(y)}L${f(x - b)} ${f(y - b)}Z`;
/** titik luka di dermis: pangkal tebing serpihan (Dermis tebing di x 1700, 9:16 di x 1240) */
const luka = (vertical: boolean): V2 => (vertical ? [1090, 470] : [1440, 470]);

/* ---------------- aset kelompok 3 ---------------- */

/** jejak kimia (C11, C35): kabut berlapis dari sumber ke arah sel, makin pekat makin dekat sumber; pita sinyal mengalir keluar */
export const Jejak: React.FC<{ src: V2; ke: V2; t: number; p: number; c: string; c2: string }> = ({ src, ke, t, p, c, c2 }) => {
  const dx = ke[0] - src[0], dy = ke[1] - src[1], len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
  const titik = (u: number, j: number): V2 => [src[0] + dx * u + nx * Math.sin(u * 5 + t * 0.9 + j * 2) * 60 * u + nx * (j - 1) * 70 * u, src[1] + dy * u + ny * Math.sin(u * 5 + t * 0.9 + j * 2) * 60 * u + ny * (j - 1) * 70 * u];
  return (<g opacity={p}>
    {Array.from({ length: 11 }, (_, i) => { const u = i / 10, [x, y] = titik(u, 1); return <Cahaya key={i} x={x} y={y} r={140 + u * 300} c={i % 2 ? c2 : c} o={0.85 * Math.pow(1 - u, 1.1) + 0.08} />; })}
    {[0, 1, 2].map((j) => Array.from({ length: 12 }, (_, i) => { const u0 = i / 12, u1 = (i + 1) / 12, a = titik(u0, j), b = titik(u1, j);
      return <path key={`${j}-${i}`} d={`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`} stroke={j === 1 ? c : c2} strokeWidth={mix(38, 4, u0)} strokeLinecap="round" opacity={0.7 * (1 - u0) + 0.1} />; }))}
    {/* butir sinyal yang hanyut keluar dari sumber */}
    {Array.from({ length: 16 }, (_, i) => { const u = ((t * 0.18 + i / 16) % 1), [x, y] = titik(u, i % 3); return <circle key={`d${i}`} cx={f(x)} cy={f(y)} r={mix(9, 4, u)} fill={i % 2 ? c2 : c} opacity={0.85 * (1 - u)} />; })}
    <Cahaya x={src[0]} y={src[1]} r={180} c={c} o={0.6 + 0.15 * Math.sin(t * 3)} />
  </g>);
};

/** badan neutrofil yang menelan (C13): mangkuk di depan yang menutup lalu gelembung tercubit ke dalam. arah radian, maju 0..1, tutup 0..1 */
const badanTelan = (r: number, seed: number, t: number, arah: number, maju: number, tutup: number) => {
  const ad = (a: number) => { let d = a - arah; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };
  const lebar = mix(0.42, 0.1, tutup), dalam = 0.62 * maju * (1 - tutup), N = 150;
  return `M${Array.from({ length: N }, (_, i) => { const th = (i / N) * Math.PI * 2, d = ad(th);
    let q = 1 + 0.03 * Math.sin(3 * th + seed + t * 0.7) + 0.02 * Math.sin(5 * th + t);
    q += 0.55 * maju * Math.exp(-((d / 0.75) ** 2));
    q -= dalam * Math.exp(-((d / lebar) ** 4));
    return `${f(Math.cos(th) * r * q)} ${f(Math.sin(th) * r * q * 0.94)}`; }).join("L")}Z`;
};
/** gelembung telan (fagosom): membran bening bertepi terang berisi satu bakteri; hijau 0..1 = enzim hijau (C16) */
export const Gelembung: React.FC<{ x: number; y: number; r: number; t: number; isi?: number; hijau?: number; ledak?: number; S: V2; kb?: number; sobek?: number }> = ({ x, y, r, t, isi = 1, hijau = 0, ledak = 0, S, kb = 0.48, sobek = 0 }) => (<g>
  <circle cx={f(x)} cy={f(y)} r={f(r)} fill="#2a1a6a" opacity={0.45 * (1 - hijau)} />
  {hijau > 0 && <><Cahaya x={x} y={y} r={r * 1.9} c="#5aff9a" o={0.85 * hijau} /><circle cx={f(x)} cy={f(y)} r={f(r * 0.98)} fill="#18c06a" opacity={0.95 * hijau} /><circle cx={f(x - r * 0.12)} cy={f(y - r * 0.12)} r={f(r * 0.7)} fill="#52f09a" opacity={0.85 * hijau} /><circle cx={f(x - r * 0.25)} cy={f(y - r * 0.25)} r={f(r * 0.32)} fill="#c0ffd8" opacity={0.75 * hijau} /></>}
  {ledak > 0 && <Cahaya x={x} y={y} r={r * 1.2} c="#fff0a0" o={0.6 * ledak} />}
  {isi > 0 && <GigitStaph x={x} y={y} r={r} kb={kb} isi={isi} sobek={sobek} S={S} t={t} />}
  <circle cx={f(x)} cy={f(y)} r={f(r)} fill="none" stroke="#e8e0ff" strokeWidth={Math.max(3, r * 0.07)} opacity={0.85} />
  <path d={sabit(x, y, r * 0.86, r * 0.86, -150, -80, 0.1)} fill="#ffffff" opacity={0.55} />
</g>);

/** bakteri di dalam gelembung; protein pelubang (C14) memakan takik di tepi dinding, protein merah muda duduk di tiap takik */
const GigitStaph: React.FC<{ x: number; y: number; r: number; kb: number; isi: number; sobek: number; S: V2; t: number }> = ({ x, y, r, kb, isi, sobek, S, t }) => {
  const id = React.useId().replace(/:/g, ""), rb = r * kb, gigit = Array.from({ length: 4 }, (_, i) => { const a = i * 1.57 + 0.4; return { a, cx: x + Math.cos(a) * rb * 1.02, cy: y + Math.sin(a) * rb * 1.02, rr: rb * 0.3 * sobek }; });
  return (<g opacity={isi}>
    {sobek > 0 && <defs><mask id={`gg${id}`} maskUnits="userSpaceOnUse" x={x - rb * 2} y={y - rb * 2} width={rb * 4} height={rb * 4}><rect x={x - rb * 2} y={y - rb * 2} width={rb * 4} height={rb * 4} fill="#fff" />{gigit.map((g, i) => <circle key={i} cx={f(g.cx)} cy={f(g.cy)} r={f(g.rr)} fill="#000" />)}</mask></defs>}
    <g mask={sobek > 0 ? `url(#gg${id})` : undefined}><Staph x={x} y={y} r={rb} n={1} S={S} t={t} redam={0.4 * (1 - isi)} /></g>
    {sobek > 0 && gigit.map((g, i) => <g key={i}>
      <circle cx={f(g.cx)} cy={f(g.cy)} r={f(g.rr)} fill="none" stroke="#8a5a20" strokeWidth={Math.max(1.5, rb * 0.05)} opacity={0.6} strokeDasharray={`${f(g.rr * 1.6)} ${f(g.rr * 6)}`} transform={`rotate(${f((g.a * 180) / Math.PI + 110)} ${f(g.cx)} ${f(g.cy)})`} />
      <circle cx={f(x + Math.cos(g.a) * rb * 1.32)} cy={f(y + Math.sin(g.a) * rb * 1.32)} r={f(rb * 0.13 * sobek)} fill="#ff5c9a" />
      <circle cx={f(x + Math.cos(g.a) * rb * 1.32 - rb * 0.04)} cy={f(y + Math.sin(g.a) * rb * 1.32 - rb * 0.04)} r={f(rb * 0.04 * sobek)} fill="#ffe0ee" />
    </g>)}
  </g>);
};

/** neutrofil yang sedang menelan: badan mangkuk, lobus bergeser ke belakang, rim protagonis opsional, gelembung di dalam */
export const Telan: React.FC<{ x: number; y: number; r: number; S: V2; t: number; arah: number; maju: number; tutup: number; seed?: number; rim?: boolean; redam?: number; nyala?: number; dalam?: React.ReactNode }> = ({ x, y, r, S, t, arah, maju, tutup, seed = 3, rim = false, redam = 0, nyala = 1, dalam }) => {
  const d = badanTelan(r, seed, t, arah, maju, tutup), id = React.useId().replace(/:/g, "");
  const bx = -Math.cos(arah) * r * 0.3, by = -Math.sin(arah) * r * 0.3;
  const lob = tataLobus(4, r, seed, t).map(([px, py, kk, a]) => [px * 0.7 + bx, py * 0.7 + by, kk * 0.78, a] as [number, number, number, number]);
  return (<g transform={`translate(${f(x)} ${f(y)})`}>
    <BadanNeutrofil d={d} cx={0} cy={0} r={r} S={[S[0] - x, S[1] - y]} t={t} lob={lob} seed={seed} g={NEUTROFIL_HIDUP} redam={redam} nyala={nyala} area={[[bx, by, r * 0.85, r * 0.8]]} />
    {dalam}
    <path d={sabit(0, 0, r * 0.88, r * 0.84, -80, -15, 0.09)} fill="#fff" opacity={0.7} />
    {rim && <g><defs><clipPath id={`tr${id}`}><path d={`M0 0L${f(r * 3)} ${f(r * 1.2)}L0 ${f(r * 3)}L${f(-r * 3)} ${f(r * 1.2)}Z`} /></clipPath></defs>
      <path d={d} fill="none" stroke={RIM} strokeWidth={r * 0.07} clipPath={`url(#tr${id})`} opacity={0.95} /></g>}
  </g>);
};

/** jaring DNA (C15): untai bercabang dari pusat sel yang pecah, protein antibakteri sebagai butir di untai; buka 0..1 */
const untai = (C: V2, i: number, n: number, panjang: number, kipas: [number, number], t: number) => {
  const a = mix(kipas[0], kipas[1], (i + 0.5) / n) + (R(i, 41) - 0.5) * 0.2, L0 = panjang * (0.6 + R(i, 42) * 0.5), c = Math.cos(a), s = Math.sin(a);
  return (u: number): V2 => { const w = (Math.sin(u * 4 + i * 1.7 + t * 0.6) * 0.12 + Math.sin(u * 9 + i) * 0.04) * L0 * u; return [C[0] + c * L0 * u - s * w, C[1] + s * L0 * u + c * w]; };
};
export const Jaring: React.FC<{ C: V2; buka: number; t: number; panjang: number; kipas?: [number, number]; n?: number; o?: number }> = ({ C, buka, t, panjang, kipas = [-1.3, 1.3], n = 15, o = 1 }) => {
  const U = Array.from({ length: n }, (_, i) => untai(C, i, n, panjang, kipas, t)), uu = Easing.out(Easing.cubic)(buka);
  const garis = (P: (u: number) => V2, a: number, b: number) => `M${Array.from({ length: 13 }, (_, j) => { const p = P(mix(a, b, j / 12)); return `${f(p[0])} ${f(p[1])}`; }).join("L")}`;
  return (<g opacity={o}>
    <Cahaya x={C[0] + panjang * 0.3} y={C[1]} r={panjang * 0.9 * uu} c="#a8b0ff" o={0.35 * uu} />
    {U.map((P, i) => <g key={i}>
      <path d={garis(P, 0, uu)} stroke="#6a6ad8" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.45} />
      <path d={garis(P, 0, uu)} stroke="#d8dcff" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* cabang di tengah untai */}
      {uu > 0.45 && (() => { const p = P(0.45), q = P(Math.min(uu, 0.75)), a = (R(i, 43) - 0.5) * 0.9; return <path d={`M${f(p[0])} ${f(p[1])}Q${f((p[0] + q[0]) / 2 + Math.cos(a) * 40)} ${f((p[1] + q[1]) / 2 + Math.sin(a) * 60)} ${f(q[0] + Math.cos(a) * 30)} ${f(q[1] + 50 * Math.sin(a))}`} stroke="#c8ccff" strokeWidth={2.5} fill="none" opacity={0.85} />; })()}
      {/* protein antibakteri: butir merah muda di sepanjang untai */}
      {Array.from({ length: 5 }, (_, j) => { const u = 0.18 + j * 0.17; if (u > uu) return null; const [px, py] = P(u); return <circle key={j} cx={f(px)} cy={f(py)} r={5} fill={j % 2 ? "#ff8ac8" : "#ffd0ec"} />; })}
    </g>)}
    {/* simpul silang antar untai: terbaca sebagai jaring */}
    {[0.35, 0.6, 0.85].map((u) => u < uu ? U.slice(0, -1).map((P, i) => { const a = P(u), b = U[i + 1](u + 0.04); return <path key={`${u}-${i}`} d={`M${f(a[0])} ${f(a[1])}Q${f((a[0] + b[0]) / 2 + 8)} ${f((a[1] + b[1]) / 2 + 10)} ${f(b[0])} ${f(b[1])}`} stroke="#b8bcff" strokeWidth={2} fill="none" opacity={0.7} />; }) : null)}
  </g>);
};
/** bakteri yang terjerat: hanyut sampai untai terbuka di titik u, lalu menempel */
export const Tersangkut: React.FC<{ C: V2; buka: number; t: number; panjang: number; S: V2; kipas?: [number, number]; n?: number; r: number }> = ({ C, buka, t, panjang, S, kipas = [-1.3, 1.3], n = 15, r }) => (<g>
  {Array.from({ length: 9 }, (_, j) => { const i = (j * 5 + 2) % n, u = 0.4 + R(j, 51) * 0.5, P = untai(C, i, n, panjang, kipas, t), kena = clamp((Easing.out(Easing.cubic)(buka) - u) * 6);
    const [px, py] = P(u), lx = px + (1 - kena) * (60 + Math.sin(t * 1.4 + j) * 40), ly = py + (1 - kena) * Math.cos(t * 1.2 + j) * 50;
    return <Staph key={j} x={lx} y={ly} r={r} n={j % 3 ? 1 : 3} S={S} t={t * (1 - kena)} seed={j + 2} />; })}
</g>);

/** sel jaringan sehat (lingkungan s32): bulat plum berinti; rusak 0..1 menggelap ke coklat hangus, mengerut, retak */
const SEHAT: [string, string, string, string] = ["#3a1240", "#7a2a6a", "#b04a8e", "#f2a8d4"];
export const SelSehat: React.FC<{ x: number; y: number; r: number; t: number; seed: number; rusak: number; S: V2 }> = ({ x, y, r, t, seed, rusak, S }) => {
  const k = 1 - 0.18 * rusak, w = pudar(SEHAT, "#2a1608", rusak * 0.85);
  return (<g>
    <Organ d={gumpal(x, y, r * 1.15 * k, r * 0.9 * k, seed, 0.14 + 0.1 * rusak, 9, t * 0.3)} x={x} y={y} r={r} w={w} S={S} terang>
      <ellipse cx={f(x + r * 0.1)} cy={f(y)} rx={f(r * 0.36 * k)} ry={f(r * 0.28 * k)} fill={rusak > 0.5 ? "#2a1a14" : "#2a9ad0"} opacity={0.85} />
      <circle cx={f(x + r * 0.02)} cy={f(y - r * 0.06)} r={f(r * 0.1)} fill="#bfefff" opacity={0.6 * (1 - rusak)} />
    </Organ>
    {rusak > 0.4 && [0, 1].map((i) => <path key={i} d={`M${f(x - r * 0.6 + i * r * 0.5)} ${f(y - r * 0.4)}l${f(r * 0.25)} ${f(r * 0.3)}l${f(-r * 0.1)} ${f(r * 0.35)}`} stroke="#140a06" strokeWidth={r * 0.06} fill="none" opacity={(rusak - 0.4) * 1.5} strokeLinecap="round" />)}
  </g>);
};

/** jam dinding kecil (bukan dial hari): satu putaran jarum panjang = satu jam */
const Jam: React.FC<{ x: number; y: number; r: number; p: number; t: number }> = ({ x, y, r, p }) => {
  const am = -Math.PI / 2 + p * Math.PI * 2, aj = -Math.PI / 2 + p * Math.PI / 6;
  return (<g>
    <Cahaya x={x} y={y} r={r * 1.8} c="#ffe8a0" o={0.35} />
    <circle cx={x} cy={y + r * 0.08} r={r * 1.06} fill="#0a0420" opacity={0.6} />
    <Organ d={gumpal(x, y, r, r, 3, 0, 24, 0)} x={x} y={y} r={r} w={["#4a2c10", "#a06a20", "#e8b84a", "#fff0c0"]} S={[x - r, y - r * 2]} terang />
    <circle cx={x} cy={y} r={r * 0.84} fill="#fbf1dc" />
    <circle cx={x + r * 0.08} cy={y + r * 0.08} r={r * 0.84} fill="#e8d6b8" opacity={0.5} />
    {p > 0.001 && <path d={`M${f(x)} ${f(y)}L${f(x)} ${f(y - r * 0.8)}A${f(r * 0.8)} ${f(r * 0.8)} 0 ${p % 1 > 0.5 ? 1 : 0} 1 ${f(x + Math.cos(am) * r * 0.8)} ${f(y + Math.sin(am) * r * 0.8)}Z`} fill="#ffc23a" opacity={0.35} />}
    {Array.from({ length: 12 }, (_, i) => { const b = (i / 12) * Math.PI * 2; return <circle key={i} cx={f(x + Math.cos(b) * r * 0.7)} cy={f(y + Math.sin(b) * r * 0.7)} r={f(r * (i % 3 ? 0.035 : 0.06))} fill="#3a2410" />; })}
    <path d={`M${f(x)} ${f(y)}L${f(x + Math.cos(aj) * r * 0.42)} ${f(y + Math.sin(aj) * r * 0.42)}`} stroke="#2a1a3a" strokeWidth={r * 0.09} strokeLinecap="round" />
    <path d={`M${f(x)} ${f(y)}L${f(x + Math.cos(am) * r * 0.66)} ${f(y + Math.sin(am) * r * 0.66)}`} stroke="#c8202a" strokeWidth={r * 0.05} strokeLinecap="round" />
    <circle cx={x} cy={y} r={r * 0.07} fill="#2a1a3a" />
    <path d={sabit(x, y, r * 0.98, r * 0.98, -150, -70, 0.06)} fill="#fff" opacity={0.55} />
  </g>);
};

/** keping pembacaan kecil yang menempel di sel (bukan label naskah) */
const Pembacaan: React.FC<{ x: number; y: number; teks: string; o?: number }> = ({ x, y, teks, o = 1 }) => (<g opacity={o}>
  <path d={kotakT(x - 110, y - 32, 220, 64, 30)} fill="#140a30" opacity={0.85} />
  <path d={kotakT(x - 110, y - 32, 220, 64, 30)} fill="none" stroke="#ffe24a" strokeWidth={3} opacity={0.8} />
  <text x={x} y={y + 12} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={34} fill="#fff6d0">{teks}</text>
  <path d={`M${x - 12} ${y + 32}L${x} ${y + 50}L${x + 12} ${y + 32}Z`} fill="#140a30" opacity={0.85} />
</g>);

/* ---------------- s23 ---------------- */
const S23a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = luka(vertical), x = (vertical ? 900 : 760) - t * 8, napas = Math.sin(t * 1.6) * 0.03;
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} laju={0.04}>
    <Neutrofil x={x} y={vertical ? 560 : 520} r={vertical ? 120 : 150} sx={1 + napas} sy={1 - napas} S={S} t={t} rim />
  </Dermis>);
};
const S23b: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const tr = W(word, "trail", 1.4), src = luka(vertical), r = vertical ? 110 : 140;
  const kabut = seg(t, 0, tr + 0.4), belok = seg(t, tr - 0.3, tr + 0.6, Easing.inOut(Easing.cubic)), lari = seg(t, tr + 0.2, Math.max(tr + 1.5, dur), Easing.in(Easing.quad));
  const x0 = vertical ? 860 : 620, x = x0 - (1 - belok) * t * 14 + lari * (vertical ? 100 : 380), y = (vertical ? 600 : 590) - lari * (vertical ? 50 : 60);
  const ang = (Math.atan2(src[1] - y, src[0] - x) * 180) / Math.PI;
  return (<Dermis S={src} t={t} cam={cam} vertical={vertical} laju={0.04}>
    <Jejak src={src} ke={[x0 - 200, 640]} t={t} p={kabut} c="#3ed6c4" c2="#ff9ac8" />
    <Staph x={src[0] - 30} y={src[1] + 60} r={vertical ? 13 : 16} n={12} S={src} t={t} seed={5} />
    <g transform={`rotate(${f(ang * belok)} ${f(x)} ${f(y)})`}>
      <Neutrofil x={x} y={y} r={r} sx={mix(1, 1.3, belok)} sy={mix(1, 0.82, belok)} S={src} t={t} rim />
    </g>
  </Dermis>);
};
/** metafora: hutan malam, pita asap menebal ke arah api di puncak bukit, satu sosok mengikutinya */
const Pinus: React.FC<{ x: number; base: number; h: number; c: string; hi?: string; s?: number }> = ({ x, base, h, c, hi }) => {
  const w = h * 0.36;
  const d = [0, 1, 2].map((i) => { const y0 = base - h * (0.2 + i * 0.27), y1 = y0 - h * 0.42, ww = w * (1 - i * 0.24); return `M${f(x - ww)} ${f(y0)}Q${f(x - ww * 0.4)} ${f(y0 - h * 0.08)} ${f(x)} ${f(y1)}Q${f(x + ww * 0.4)} ${f(y0 - h * 0.08)} ${f(x + ww)} ${f(y0)}Z`; }).join("");
  return (<g><path d={`M${f(x - h * 0.03)} ${f(base)}L${f(x - h * 0.02)} ${f(base - h * 0.25)}L${f(x + h * 0.02)} ${f(base - h * 0.25)}L${f(x + h * 0.03)} ${f(base)}Z`} fill={c} /><path d={d} fill={c} />
    {hi && <g><path d={d} fill={hi} opacity={0.55} /><path d={d} fill={c} transform={`translate(${f(-h * 0.03)} 0)`} /></g>}</g>);
};
const Api: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (<g>
  <Cahaya x={x} y={y - 40 * s} r={520 * s} c="#ff8a2a" o={0.55} />
  <Cahaya x={x} y={y - 30 * s} r={200 * s} c="#ffd27a" o={0.8} />
  {[["#c82a10", 1], ["#ff6a1a", 0.78], ["#ffb43a", 0.55], ["#fff0b0", 0.3]].map(([c, k], i) => { const kk = Number(k), h = 170 * s * kk * (1 + 0.08 * Math.sin(t * 9 + i)), w = 70 * s * kk;
    return <path key={i} d={`M${f(x - w)} ${f(y)}C${f(x - w)} ${f(y - h * 0.5)} ${f(x - w * 0.2 + Math.sin(t * 7 + i) * 8)} ${f(y - h * 0.7)} ${f(x + Math.sin(t * 5 + i) * 10 * s)} ${f(y - h)}C${f(x + w * 0.3)} ${f(y - h * 0.6)} ${f(x + w)} ${f(y - h * 0.45)} ${f(x + w)} ${f(y)}Z`} fill={String(c)} />; })}
  {[-1, 0, 1].map((i) => <path key={`k${i}`} d={kotakT(x - 70 * s + i * 30 * s, y - 10 * s, 140 * s, 22 * s, 10 * s)} fill="#3a1a0a" transform={`rotate(${i * 18} ${x} ${y})`} />)}
</g>);
const Sosok: React.FC<{ x: number; y: number; s: number; t: number; jalan: number }> = ({ x, y, s, t, jalan }) => {
  const ay = Math.sin(t * 5 * jalan) * 14 * s;
  return (<g transform={`translate(${f(x)} ${f(y)}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={46} ry={10} fill="#02010a" opacity={0.6} />
    <path d={`M-10 -70L${-14 - ay * 0.6} 0L${-4 - ay * 0.6} 0L0 -60Z`} fill="#0a0818" />
    <path d={`M8 -70L${10 + ay * 0.6} 0L${20 + ay * 0.6} 0L16 -64Z`} fill="#0a0818" />
    <path d="M-26 -70C-30 -110 -22 -150 0 -158C22 -150 30 -110 26 -70Z" fill="#141028" />
    <path d="M0 -158C20 -150 28 -112 26 -70L18 -70C20 -110 14 -146 0 -152Z" fill="#ff9a4a" opacity={0.8} />
    <circle cx={2} cy={-176} r={20} fill="#141028" />
    <path d="M2 -196A20 20 0 0 1 22 -176L16 -176A16 16 0 0 0 2 -190Z" fill="#ffb46a" opacity={0.85} />
  </g>);
};
const S23c: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const sm = W(word, "smoke", 1.2), tebal = seg(t, sm - 0.8, Math.max(sm + 1, dur), Easing.inOut(Easing.cubic));
  const fx = vertical ? 1120 : 1480, fy = vertical ? 420 : 390, px = vertical ? 820 : 520, py = vertical ? 800 : 820;
  const bukit = `M-400 ${vertical ? 980 : 1000}C${px} ${py + 40} ${fx - 300} ${fy + 140} ${fx} ${fy + 20}C${fx + 200} ${fy - 20} ${fx + 500} ${fy + 60} 2400 ${fy + 120}L2400 1500L-400 1500Z`;
  const asap = Array.from({ length: 14 }, (_, i) => { const u = i / 13; return [mix(fx, px + 80, u) + Math.sin(u * 7 + t * 0.8) * 50 * u, mix(fy - 120, py - 180, u) - Math.sin(u * Math.PI) * 140] as V2; });
  return (<Palet p={{ ...LANGIT_JARINGAN, stops: ["#ffd8a0", "#ff9a4a", "#8a3a5a", "#3a2060", "#1a1640", "#0c0c2a", "#05051a"] }}>
    <Frame vignette={0.6}>
      <Lapis cam={cam} d={0.15}><Langit S={[fx, fy]} t={t} kuat={0.55} />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={R(i, 61) * 2000 - 40} cy={R(i, 62) * 420} r={1.5 + R(i, 63) * 2.5} fill="#e8e0ff" opacity={0.4 + 0.3 * Math.sin(t * 2 + i)} />)}
      </Lapis>
      <Lapis cam={cam} d={0.35}>{Array.from({ length: 22 }, (_, i) => <Pinus key={i} x={i * 100 - 100 + R(i, 64) * 40} base={560 + R(i, 65) * 60} h={220 + R(i, 66) * 120} c="#2a2a5a" />)}</Lapis>
      <Lapis cam={cam} d={0.6}>{Array.from({ length: 14 }, (_, i) => <Pinus key={i} x={i * 160 - 120 + R(i, 67) * 60} base={720 + R(i, 68) * 80} h={360 + R(i, 69) * 160} c="#121232" hi={i * 160 > fx - 400 ? "#ff8a3a" : undefined} />)}</Lapis>
      <Lapis cam={cam} d={1}>
        <path d={bukit} fill="#0e0c24" />
        <path d={bukit} fill="none" stroke="#ff9a4a" strokeWidth={5} opacity={0.35} />
        {/* pita asap: tipis di dekat sosok, tebal di dekat api */}
        {asap.slice(0, -1).map((a, i) => { const b = asap[i + 1], u = i / 13, w = mix(150, 16, u) * (0.6 + 0.4 * tebal);
          return <g key={i}><path d={`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`} stroke="#8a7aa8" strokeWidth={w} strokeLinecap="round" opacity={0.35 + 0.3 * (1 - u)} /><path d={`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`} stroke="#d8c8e8" strokeWidth={w * 0.35} strokeLinecap="round" opacity={0.35 * (1 - u)} transform="translate(0 -6)" /></g>; })}
        <Api x={fx} y={fy} s={vertical ? 1 : 1.3} t={t} />
        <Cahaya x={px + t * 12} y={py - 90} r={vertical ? 200 : 260} c="#ffb46a" o={0.35} /><Sosok x={px + t * 12} y={py - t * 6} s={vertical ? 1.6 : 2.2} t={t} jalan={1} />
      </Lapis>
      <Lapis cam={cam} d={1.3}><Pinus x={vertical ? 640 : -40} base={1180} h={900} c="#05040f" /><Pinus x={vertical ? 1320 : 1900} base={1200} h={760} c="#05040f" /></Lapis>
      <Gelap S={[fx, fy]} o={0.4} />
    </Frame>
  </Palet>);
};

/* ---------------- s24 ---------------- */
const S24a: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const mi = W(word, "minute", 2.6), src = luka(vertical), u = t / Math.max(dur, 1);
  const baris = vertical ? [[0, 520, 95], [-140, 380, 70], [-120, 700, 70]] : [[0, 520, 120], [-210, 330, 90], [-170, 730, 90]];
  const lead = mix(vertical ? 760 : 420, vertical ? 920 : 980, u);
  const angka = Math.round(mix(10, 20, seg(t, mi - 1.6, mi + 0.2)));
  return (<Dermis S={src} t={t} cam={cam} vertical={vertical} laju={0.3}>
    <Cahaya x={src[0]} y={src[1]} r={260} c="#ffd23a" o={0.55} />
    <Staph x={src[0] - 20} y={src[1] + 50} r={vertical ? 12 : 15} n={10} S={src} t={t} seed={8} />
    {baris.map(([dx, y, r], i) => { const x = lead + dx;
      return <g key={i}>
        <path d={`M${f(x - 700)} ${y}L${f(x - r)} ${y}`} stroke="#ffe24a" strokeWidth={4} strokeDasharray="10 18" opacity={0.4} strokeLinecap="round" />
        {i ? <PutihLain x={x} y={y} r={r} S={src} t={t} seed={20 + i} nyala={0.5} /> : <Neutrofil x={x} y={y} r={r} sx={1.18} sy={0.86} S={src} t={t} rim />}
      </g>; })}
    <Pembacaan x={lead} y={520 - (vertical ? 95 : 120) - 70} teks={`${angka} µm/min`} o={seg(t, 0.3, 0.8)} />
  </Dermis>);
};
const S24b: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const ln = W(word, "lengths", 1.6), src = luka(vertical), r = vertical ? 80 : 110, y = 540;
  const x = mix(vertical ? 1000 : 900, vertical ? 1100 : 1120, t / Math.max(dur, 1));
  const g1 = seg(t, ln - 0.9, ln - 0.6, Easing.out(Easing.back(1.6))), g2 = seg(t, ln - 0.2, ln + 0.1, Easing.out(Easing.back(1.6)));
  const hantu = (gx: number, p: number, i: number) => p > 0 ? <g key={i} opacity={p} transform={`translate(${f(gx)} ${y}) scale(${f(0.9 + 0.1 * p)})`}>
    <path d={gumpal(0, 0, r * 1.18, r * 0.86, 3, 0.05, 12, 0)} fill="#b4c4ff" opacity={0.18} />
    <path d={gumpal(0, 0, r * 1.18, r * 0.86, 3, 0.05, 12, 0)} fill="none" stroke="#dce4ff" strokeWidth={5} strokeDasharray="16 12" />
  </g> : null;
  return (<Dermis S={src} t={t} cam={cam} vertical={vertical} laju={0.3}>
    <Cahaya x={src[0]} y={src[1]} r={240} c="#ffd23a" o={0.45} />
    {hantu(x - r * 2.36, g1, 1)}{hantu(x - r * 4.72, g2, 2)}
    {/* braket dua panjang badan */}
    <g opacity={g2}>
      <path d={`M${f(x - r * 4.72)} ${y + r + 40}V${y + r + 70}H${f(x)}V${y + r + 40}`} stroke="#ffe24a" strokeWidth={6} fill="none" strokeLinejoin="round" />
      <path d={`M${f(x - r * 2.36)} ${y + r + 52}V${y + r + 70}`} stroke="#ffe24a" strokeWidth={6} />
    </g>
    <Neutrofil x={x} y={y} r={r} sx={1.18} sy={0.86} S={src} t={t} rim />
  </Dermis>);
};
const S24c: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const g = geo(vertical), S: V2 = [g.cx, g.y - 40], z = g.s, E = g.E, mm = W(word, "millimeter", 1.2), hr = W(word, "hour", 2.4);
  const by = E[1] + 190 * z, bx0 = E[0] - 300 * z, bx1 = E[0] - 20 * z, bar = seg(t, mm - 0.5, mm + 0.3, Easing.out(Easing.cubic));
  const nx = mix(bx0, bx0 + (bx1 - bx0) * 0.18, seg(t, mm, Math.max(mm + 1, dur)));
  const jam = seg(t, hr - 0.8, Math.max(hr + 1.2, dur), Easing.inOut(Easing.sin)) * 1.15;
  return (<Panggung S={S} t={t} cam={cam} vertical={vertical}>
    <Irisan cx={g.cx} cy={g.cy} s={z} S={S} t={t} radang={0.6} cincin={1} jam={1}>
      <Cahaya x={E[0]} y={E[1] + 60 * z} r={140 * z} c="#ffd23a" o={0.6} />
      <g opacity={bar}>
        <path d={kotakT(bx0 - 6 * z, by - 14 * z, (bx1 - bx0) * bar + 12 * z, 28 * z, 12 * z)} fill="#140a30" opacity={0.85} />
        <path d={kotakT(bx0, by - 7 * z, (bx1 - bx0) * bar, 14 * z, 7 * z)} fill="#ffe24a" />
        {[0, 1].map((i) => <path key={i} d={`M${f(i ? bx1 : bx0)} ${f(by - 26 * z)}V${f(by + 26 * z)}`} stroke="#ffe24a" strokeWidth={6 * z} strokeLinecap="round" opacity={i ? bar : 1} />)}
      </g>
      <Neutrofil x={nx} y={by - 34 * z} r={20 * z} S={S} t={t} seed={3} lobus={3} rim nyala={0.9} />
    </Irisan>
    <g opacity={seg(t, hr - 1, hr - 0.4)}><Jam x={vertical ? 1100 : 1540} y={vertical ? 250 : 300} r={vertical ? 80 : 110} p={jam} t={t} /></g>
  </Panggung>);
};

/* ---------------- s25 ---------------- */
/** kerumunan (C12): neutrofil masuk dari dua sisi, cincin relai berpindah dari sel ke sel, berkumpul di pusat luka */
const tempat = (i: number, n: number, W0: V2, vertical: boolean) => {
  const kiri = i % 2 === 0, a = (i / n) * Math.PI * 2 + 0.4, q = (vertical ? 90 : 120) + (i % 3) * (vertical ? 45 : 60);
  const awal: V2 = [kiri ? (vertical ? 520 : -160) : (vertical ? 1400 : 2080), 220 + ((i * 137) % 640)];
  const tengah: V2 = [mix(awal[0], W0[0], 0.55), mix(awal[1], W0[1], 0.4)];
  return { awal, tengah, akhir: [W0[0] + Math.cos(a) * q * 1.2, W0[1] + Math.sin(a) * q * 0.85] as V2 };
};
const Kerumunan: React.FC<{ tahap: 0 | 1 | 2 }> = ({ tahap }) => {
  const { t, word, vertical, cam } = useShot();
  const sw = W(word, "swarm", 1.6), bu = W(word, "backup", 2), W0: V2 = vertical ? [960, 540] : [1080, 520], n = 12, r = vertical ? 62 : 78;
  return (<Dermis S={W0} t={t} cam={cam} vertical={vertical} tebing={!vertical}>
    <Cahaya x={W0[0]} y={W0[1]} r={360} c="#ffd23a" o={0.4 + 0.25 * (tahap === 2 ? 1 : seg(t, sw - 0.5, sw + 1))} />
    <Staph x={W0[0] + 10} y={W0[1] + 10} r={vertical ? 12 : 15} n={11} S={W0} t={t} seed={9} />
    {Array.from({ length: n }, (_, i) => {
      const { awal, tengah, akhir } = tempat(i, n, W0, vertical);
      const masuk = tahap === 0 ? seg(t, 0.1 + i * 0.12, 1.5 + i * 0.12, Easing.out(Easing.cubic)) : 1;
      const kumpul = tahap === 0 ? 0 : tahap === 2 ? 1 : seg(t, sw - 1.4 + i * 0.1, sw + 0.7 + i * 0.1, Easing.inOut(Easing.cubic));
      const x = kumpul > 0 ? mix(tengah[0], akhir[0], kumpul) : mix(awal[0], tengah[0], masuk), y = kumpul > 0 ? mix(tengah[1], akhir[1], kumpul) : mix(awal[1], tengah[1], masuk);
      const ti = (tahap === 1 ? sw - 1.2 : bu - 0.8) + i * 0.16, u = clamp((t - ti) / 1.1), depan = i < 4;
      const cincin = tahap === 1 || (tahap === 2 && depan) ? u : 0;
      const nyala = tahap === 2 && depan ? 0.7 + 0.3 * Math.sin(t * 5 + i) : 0.25 + 0.5 * kumpul;
      return <g key={i}>
        {cincin > 0 && cincin < 1 && <circle cx={f(x)} cy={f(y)} r={f(r * (1.2 + cincin * 3))} fill="none" stroke="#ffe27a" strokeWidth={6} opacity={0.75 * (1 - cincin)} />}
        {tahap === 2 && depan && [0, 1].map((j) => { const v = ((t * 0.6 + j * 0.5 + i * 0.13) % 1); return <circle key={j} cx={f(x)} cy={f(y)} r={f(r * (1.2 + v * 4))} fill="none" stroke="#ffe27a" strokeWidth={4} opacity={0.5 * (1 - v)} />; })}
        {i === 0 ? <Neutrofil x={x} y={y} r={r * 1.15} S={W0} t={t} rim nyala={0.8} /> : <g transform={`translate(${f(x)} ${f(y)}) rotate(${f((R(i, 201) - 0.5) * 80)}) scale(${f(0.9 + R(i, 202) * 0.2)} ${f(0.82 + R(i, 203) * 0.3)}) translate(${f(-x)} ${f(-y)})`}><PutihLain x={x} y={y} r={r * (0.78 + R(i, 204) * 0.4)} S={W0} t={t} seed={i + 50} nyala={nyala} /></g>}
      </g>; })}
  </Dermis>);
};
const S25 = (tahap: 0 | 1 | 2): React.FC => () => <Kerumunan tahap={tahap} />;

/* ---------------- s26 ---------------- */
const S26a: React.FC = () => {
  const { t, dur, vertical, cam } = useShot();
  const c: V2 = vertical ? [1070, 600] : [1260, 560], r = vertical ? 150 : 200, u = seg(t, 0, Math.max(1.5, dur * 0.8), Easing.out(Easing.cubic));
  const x = mix(c[0] - r * 2.6, c[0] - r * 1.25, u);
  return (<Dermis S={c} t={t} cam={cam} vertical={vertical}>
    <Staph x={c[0] + r * 0.2} y={c[1]} r={r * 0.11} n={12} S={c} t={t} seed={4} />
    <Telan x={x} y={c[1] - 10} r={r} S={c} t={t} arah={0} maju={0.35 * u} tutup={0} rim />
  </Dermis>);
};
const S26b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const sw = W(word, "swallows", 1.2), bb = W(word, "bubble", 2.6), c: V2 = vertical ? [1070, 600] : [1260, 560], r = vertical ? 150 : 200, rs = r * 0.11;
  const maju = seg(t, 0, sw - 0.2, Easing.out(Easing.cubic)), tutup = seg(t, sw - 0.3, sw + 0.4, Easing.inOut(Easing.cubic)), masuk = seg(t, sw + 0.4, bb + 0.5, Easing.inOut(Easing.cubic));
  const x = c[0] - r * 1.25, y = c[1] - 10, tgt = mix(r * 1.18, r * 0.42, masuk);
  return (<Dermis S={c} t={t} cam={cam} vertical={vertical}>
    <Staph x={c[0] + r * 0.55} y={c[1] + r * 0.1} r={rs} n={10} S={c} t={t} seed={4} />
    <Telan x={x} y={y} r={r} S={c} t={t} arah={0} maju={maju * (1 - 0.7 * masuk)} tutup={tutup} rim
      dalam={<Gelembung x={tgt} y={0} r={mix(rs * 1.05, rs * 1.9, tutup)} t={t} S={[c[0] - x, c[1] - y]} />} />
  </Dermis>);
};
const S26c: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const nx = W(word, "next", 0.8), c: V2 = vertical ? [1070, 600] : [1260, 560], r = vertical ? 150 : 200, rs = r * 0.11, x = c[0] - r * 1.25, y = c[1] - 10;
  const arah = 0.5, raih = seg(t, nx - 0.8, nx + 0.4, Easing.out(Easing.cubic));
  return (<Dermis S={c} t={t} cam={cam} vertical={vertical}>
    <Staph x={x + Math.cos(arah) * r * 1.22} y={y + Math.sin(arah) * r * 1.22} r={rs} n={1} S={c} t={t} seed={6} />
    <Staph x={x + Math.cos(arah) * r * 1.22 + rs * 2.6} y={y + Math.sin(arah) * r * 1.22 - rs * 1.6} r={rs} n={1} S={c} t={t} seed={7} />
    <Staph x={c[0] + r * 0.75} y={c[1] - r * 0.35} r={rs} n={6} S={c} t={t} seed={4} />
    <Telan x={x} y={y} r={r} S={c} t={t} arah={arah} maju={mix(0.1, 1, raih)} tutup={0} rim
      dalam={<Gelembung x={-r * 0.1} y={-r * 0.38} r={rs * 1.9} t={t} S={[c[0] - x, c[1] - y]} />} />
  </Dermis>);
};

/* ---------------- s27, s28 ---------------- */
/** di dalam neutrofil (potongan): sitoplasma lilac, lobus inti di belakang, butiran, gelembung telan di depan, tepi membran gelap */
const DalamSel: React.FC<{ tahap: "senjata" | "ledak" | "hijau"; }> = ({ tahap }) => {
  const { t, word, dur, vertical, cam } = useShot();
  const en = W(word, "enzymes", 1.4), ox = W(word, "oxidants", 3.6), ex = W(word, "explosion", 1.2), se = W(word, "sealed", 2.6), gr = W(word, "green", 1.2);
  const B: V2 = vertical ? [960, 560] : [1000, 520], S: V2 = [B[0] + 120, B[1] - 160];
  const susut = tahap === "ledak" ? seg(t, se - 0.4, Math.max(se + 1, dur), Easing.inOut(Easing.cubic)) : 0, rb = (vertical ? 170 : 230) * (1 - 0.22 * susut);
  const hijau = tahap === "hijau" ? seg(t, gr - 0.2, gr + 1.4) : 0;
  const lubang = tahap === "senjata" ? seg(t, en - 0.2, ox) : 1, pudarB = tahap === "senjata" ? seg(t, ox - 0.3, ox + 1.4) * 0.6 : tahap === "ledak" ? 0.6 + 0.3 * susut : 0.92;
  const ledak = tahap === "ledak" ? 0.5 + 0.5 * Math.abs(Math.sin(t * 6)) * seg(t, ex - 0.4, ex + 0.2) : tahap === "senjata" ? 0.4 * seg(t, ox - 0.3, ox + 0.4) : 0.1;
  const BUTIR = ["#ff7a4a", "#ff5c9a", "#b46ae0", "#ffd8ec", "#ff9a5e", "#8c5ce0"];
  // butiran yang menuju gelembung: waktu tiba per butir
  const datang = tahap === "senjata" ? Array.from({ length: 7 }, (_, i) => en - 0.6 + i * (Math.max(0.6, dur - en + 0.8) / 6)) : tahap === "hijau" ? [gr - 0.2, Math.max(gr + 1.5, dur + 0.4)] : [];
  return (<Palet p={{ ...LANGIT_JARINGAN, stops: ["#fff0d0", "#ffc46a", "#e07aa8", "#8a4ac0", "#4a2a8a", "#2a1660", "#120a36"] }}>
    <Frame vignette={0.5}>
      <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.5} /></Lapis>
      {/* lobus inti besar di belakang (tengara), buram */}
      <Lapis cam={cam} d={0.45}><Buram b={6} o={0.95}>
        {[[vertical ? 700 : 340, 300, 230, -30], [vertical ? 760 : 560, 760, 200, 40], [vertical ? 1250 : 1640, 260, 210, 120]].map(([x, y, rr, a], i) => (
          <g key={i} transform={`rotate(${a} ${x} ${y})`}><Organ d={gumpal(x, y, rr * 1.25, rr * 0.85, i + 4, 0.1, 10, t * 0.2)} x={x} y={y} r={rr} w={["#120c3c", "#221c62", "#3a3492", "#8a84e0"]} S={S} terang /></g>))}
        <path d={`M${vertical ? 700 : 340} 300Q${vertical ? 640 : 380} 560 ${vertical ? 760 : 560} 760`} stroke="#2a2470" strokeWidth={22} fill="none" />
      </Buram></Lapis>
      <Lapis cam={cam} d={0.7}>
        {Array.from({ length: 90 }, (_, i) => { const x = R(i, 71) * 2200 - 140, y = R(i, 72) * 1180 - 50 + Math.sin(t * 0.5 + i) * 10; if (Math.hypot(x - B[0], y - B[1]) < rb * 1.3) return null;
          return <g key={i}><circle cx={f(x)} cy={f(y)} r={f(7 + R(i, 73) * 9)} fill={BUTIR[i % 6]} opacity={0.75} /><circle cx={f(x - 2)} cy={f(y - 3)} r={f(2.5)} fill="#fff" opacity={0.6} /></g>; })}
      </Lapis>
      <Lapis cam={cam} d={1}>
        <Cahaya x={B[0] + 80} y={B[1] - 60} r={rb * 2.6} c="#ffc23a" o={0.4} />
        {/* butiran yang menyatu dengan gelembung: bergerak masuk, kilat kecil di titik menyatu */}
        {datang.map((ti, i) => { const a = -2.4 + i * 0.75 + (tahap === "hijau" ? 1.6 : 0), u = seg(t, ti - 1.2, ti, Easing.in(Easing.quad)), q = mix(rb * 2.1, rb, u);
          const hj = tahap === "hijau", c = hj ? "#3aff8a" : BUTIR[i % 6], x = B[0] + Math.cos(a) * q, y = B[1] + Math.sin(a) * q, kilat = clamp(1 - Math.abs(t - ti) / 0.35);
          return <g key={i}>
            {t < ti && <><circle cx={f(x)} cy={f(y)} r={hj ? 26 : 18} fill={c} />{hj && <Cahaya x={x} y={y} r={90} c="#5aff9a" o={0.8} />}<circle cx={f(x - 5)} cy={f(y - 5)} r={6} fill="#fff" opacity={0.7} /></>}
            {kilat > 0 && <><Cahaya x={B[0] + Math.cos(a) * rb} y={B[1] + Math.sin(a) * rb} r={80} c={hj ? "#7affb0" : "#fff2b0"} o={kilat} /><path d={bintang(B[0] + Math.cos(a) * rb, B[1] + Math.sin(a) * rb, 34 * kilat, 9 * kilat)} fill="#fffbe0" /></>}
          </g>; })}
        <Gelembung x={B[0]} y={B[1]} r={rb} t={t} S={S} isi={1 - pudarB} hijau={hijau} ledak={ledak} kb={0.36} sobek={lubang} />
        {/* kilat oksidan di dalam gelembung saja */}
        {ledak > 0.15 && Array.from({ length: 7 }, (_, i) => { const ph = (t * 2.3 + i * 0.37) % 1, a = R(i, 74) * 6.28 + Math.floor(t * 2.3 + i * 0.37) * 1.7, q = rb * (0.2 + 0.55 * R(i + Math.floor(t * 2.3), 75)), s = Math.sin(ph * Math.PI);
          return <path key={i} d={bintang(B[0] + Math.cos(a) * q, B[1] + Math.sin(a) * q, rb * 0.22 * s, rb * 0.05 * s)} fill={i % 2 ? "#fff6c0" : "#ffd23a"} opacity={ledak} />; })}
        {tahap === "ledak" && <circle cx={B[0]} cy={B[1]} r={rb * 1.02} fill="none" stroke="#fff0a0" strokeWidth={8} opacity={0.5 * ledak} />}
      </Lapis>
      {/* tepi membran sel di latar depan, keluar bingkai */}
      <Lapis cam={cam} d={1.3}>
        <path d={`M${vertical ? 560 : -200} 1240C${vertical ? 700 : 300} 980 ${vertical ? 1100 : 1200} 1000 ${vertical ? 1500 : 2200} ${vertical ? 1100 : 1180}`} stroke="#0c0628" strokeWidth={140} fill="none" />
        <path d={`M${vertical ? 560 : -200} 1170C${vertical ? 700 : 300} 910 ${vertical ? 1100 : 1200} 930 ${vertical ? 1500 : 2200} ${vertical ? 1030 : 1110}`} stroke="#b4d0ff" strokeWidth={10} fill="none" opacity={0.55} />
      </Lapis>
      <Gelap S={S} o={0.4} />
    </Frame>
  </Palet>);
};
const S27a: React.FC = () => <DalamSel tahap="senjata" />;
const S27b: React.FC = () => <DalamSel tahap="ledak" />;
const S28a: React.FC = () => <DalamSel tahap="hijau" />;
const S28b: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = luka(vertical), r = vertical ? 150 : 200, x = (vertical ? 900 : 760) + t * 14, y = 540;
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical}>
    <Neutrofil x={x} y={y} r={r} S={S} t={t} rim />
    <Gelembung x={x + r * 0.32} y={y + r * 0.12} r={r * 0.24} t={t} S={S} isi={0.35} hijau={1} />
  </Dermis>);
};

/* ---------------- s29, s30 ---------------- */
/** neutrofil kedua (tanpa rim) yang intinya mengurai: lobus membengkak, menyebar, buram */
const SelUrai: React.FC<{ x: number; y: number; r: number; S: V2; t: number; urai: number }> = ({ x, y, r, S, t, urai }) => {
  const lob = tataLobus(4, r, 9, t).map(([px, py, kk, a]) => [px * (1 + 0.35 * urai), py * (1 + 0.35 * urai), kk * (1 + 0.9 * urai), a] as [number, number, number, number]);
  return (<g transform={`translate(${f(x)} ${f(y)}) scale(${f(1 + 0.08 * urai)})`}>
    <BadanNeutrofil d={gumpal(0, 0, r, r, 9, 0.05 + 0.05 * urai, 12, t)} cx={0} cy={0} r={r} S={[S[0] - x, S[1] - y]} t={t} lob={lob} seed={9} g={NEUTROFIL_HIDUP} redam={0.2} nyala={0.6} />
    <Cahaya x={0} y={0} r={r * 0.8} c="#8a7aff" o={0.55 * urai} />
    <path d={sabit(0, 0, r * 0.88, r * 0.88, -80, -15, 0.09)} fill="#fff" opacity={0.6} />
  </g>);
};
const S29 = (tahap: 0 | 1): React.FC => () => {
  const { t, word, vertical, cam } = useShot();
  const dn = W(word, "DNA", 1.4), nt = W(word, "net", 3.2), C: V2 = vertical ? [860, 540] : [700, 540], r = vertical ? 140 : 180, S: V2 = luka(vertical);
  const urai = tahap === 0 ? seg(t, 0.3, 2.6) : 1, pecah = tahap === 1 ? seg(t, dn - 0.6, dn - 0.1) : 0, buka = tahap === 1 ? seg(t, dn - 0.2, nt + 0.6) : 0, panjang = vertical ? 400 : 620;
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical}>
    {tahap === 0 && <Staph x={C[0] + r * 2} y={C[1] + 20} r={r * 0.09} n={12} S={S} t={t} seed={4} />}
    {pecah < 1 && <g opacity={1 - pecah}><SelUrai x={C[0]} y={C[1]} r={r} S={S} t={t} urai={urai} /></g>}
    {pecah > 0 && <g>
      {/* serpih membran yang terlempar */}
      {Array.from({ length: 6 }, (_, i) => { const a = i * 1.05 + 0.4, q = r * (1 + 0.5 * pecah); return <path key={i} d={`M${f(C[0] + Math.cos(a - 0.3) * q)} ${f(C[1] + Math.sin(a - 0.3) * q)}A${f(q)} ${f(q)} 0 0 1 ${f(C[0] + Math.cos(a + 0.3) * q)} ${f(C[1] + Math.sin(a + 0.3) * q)}`} stroke="#d4dcff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7 * (1 - buka * 0.5)} />; })}
      <Jaring C={C} buka={buka} t={t} panjang={panjang} kipas={[-1.25, 1.25]} />
      <Tersangkut C={C} buka={buka} t={t} panjang={panjang} S={S} kipas={[-1.25, 1.25]} r={r * 0.09} />
    </g>}
  </Dermis>);
};
/** metafora: jaring berat dilempar di gelap ke barisan pasukan kecil yang sedang maju */
const Prajurit: React.FC<{ x: number; y: number; s: number; t: number; jalan: number }> = ({ x, y, s, t, jalan }) => {
  const ay = Math.sin(t * 7 * jalan + x * 0.01) * 10 * jalan;
  return (<g transform={`translate(${f(x)} ${f(y)}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={30} ry={7} fill="#02010a" opacity={0.6} />
    <path d={`M-8 -44L${-10 - ay} 0L${-2 - ay} 0L0 -40ZM6 -44L${8 + ay} 0L${16 + ay} 0L12 -40Z`} fill="#0e0a20" />
    <path d={kotakT(-16, -92, 32, 52, 12)} fill="#1a1434" />
    <path d="M10 -92Q18 -70 14 -42" stroke="#ffb46a" strokeWidth={4} fill="none" opacity={0.7} />
    <path d="M-15 -104A16 14 0 0 1 17 -104L19 -98L-17 -98Z" fill="#2a2450" />
    <circle cx={1} cy={-96} r={11} fill="#1a1434" />
    <path d="M22 -140L22 -20" stroke="#3a2a40" strokeWidth={4} /><path d="M22 -150L27 -138L17 -138Z" fill="#c8b8a0" />
  </g>);
};
const S29c: React.FC = () => {
  const { t, word, dur, vertical } = useShot();
  const nt = W(word, "net", 1), jatuh = seg(t, nt - 0.5, Math.max(nt + 1.2, dur * 0.85), Easing.out(Easing.cubic));
  const tanah = vertical ? 780 : 820, x0 = vertical ? 700 : 420, x1 = vertical ? 1220 : 1520, cols = 15, rows = 8, tinggi = vertical ? 200 : 250;
  // jaring jatuh lalu menutup barisan: tepi atas melengkung di atas kepala, tepi bawah menyentuh tanah
  const jaring = (i: number, j: number): V2 => { const u = i / (cols - 1), v = j / (rows - 1), xx = mix(x0 - 160, x1 + 160, u);
    const atas = tanah - tinggi * Math.pow(Math.sin(Math.PI * clamp(mix(-0.08, 1.08, u))), 0.6) * (0.62 + 0.38 * Math.abs(Math.sin(u * Math.PI * 6.5))), akhir = mix(atas, tanah + 6, v * v * 0.9 + v * 0.1) + (R(i * 31 + j, 205) - 0.5) * 22 * jatuh;
    const awal = mix(tanah - 720, tanah - 420, v) + Math.sin(u * Math.PI) * 50;
    return [xx + Math.sin(t * 1.3 + j) * 6 * (1 - jatuh) + (u - 0.5) * 60 * (1 - jatuh), mix(awal, akhir, jatuh) + Math.sin(t * 2 + u * 6) * 6 * (1 - jatuh)]; };
  return (<Frame vignette={0.65}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#0b0c24" />
    <Cahaya x={vertical ? 1180 : 1560} y={140} r={700} c="#8a9ae8" o={0.25} />
    <circle cx={vertical ? 1180 : 1560} cy={140} r={54} fill="#e8ecff" /><circle cx={vertical ? 1196 : 1576} cy={130} r={48} fill="#0b0c24" opacity={0.25} />
    <Cahaya x={vertical ? 640 : 220} y={tanah - 120} r={340} c="#ff9a3a" o={0.4} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-400 + i * 300} ${tanah}L${i * 700 + 200} ${tanah - 160 - i * 40}L${i * 700 + 900} ${tanah}Z`} fill={["#141634", "#181a3c", "#121430"][i]} />)}
    <path d={`M-400 ${tanah}L2400 ${tanah}L2400 1500L-400 1500Z`} fill="#12102a" />
    <path d={`M-400 ${tanah}L2400 ${tanah}`} stroke="#3a3a6a" strokeWidth={4} />
    {Array.from({ length: 2 }, (_, row) => Array.from({ length: 7 }, (_, i) => { const jalan = 1 - 0.9 * jatuh, x = x0 + 30 + i * ((x1 - x0 - 60) / 6) + t * 40 * jalan + (row % 2) * 60, miring = jatuh * Math.sin(i * 2.3 + row) * 10;
      return <g key={`${row}-${i}`} transform={`rotate(${f(miring)} ${f(x)} ${tanah + 10 + row * 50})`}><Prajurit x={x} y={tanah + 10 + row * 50} s={(vertical ? 1.15 : 1.5) * (0.9 + R(i + row * 7, 91) * 0.2) * (0.92 + row * 0.08)} t={t} jalan={jalan} /></g>; }))}
    {/* jaring: tali menyilang, simpul, pemberat di tepi bawah */}
    {/* jaring ikan: mata jala belah ketupat (tali diagonal), simpul tak beraturan, tali tepi atas tebal */}
    {(() => { const J = (i: number, j: number): V2 => { const [x, y] = jaring(i, j), g = i > 0 && i < cols - 1 && j > 0 && j < rows - 1 ? 1 : 0.3; return [x + (R(i * 17 + j, 206) - 0.5) * 26 * g, y + (R(i * 13 + j, 207) - 0.5) * 18 * g]; };
      const seg2: React.ReactNode[] = [];
      for (let i = 0; i < cols - 1; i++) for (let j = 0; j < rows - 1; j++) { if ((i + j) % 2) continue; const a = J(i, j), b = J(i + 1, j + 1), c = J(i + 1, j), e = J(i, j + 1);
        seg2.push(<path key={`d${i}-${j}`} d={`M${f(a[0])} ${f(a[1])}Q${f((a[0] + b[0]) / 2 + 4)} ${f((a[1] + b[1]) / 2 + 6)} ${f(b[0])} ${f(b[1])}M${f(c[0])} ${f(c[1])}Q${f((c[0] + e[0]) / 2 - 4)} ${f((c[1] + e[1]) / 2 + 6)} ${f(e[0])} ${f(e[1])}`} stroke="#c8a878" strokeWidth={3} fill="none" opacity={0.9} />); }
      const atas = Array.from({ length: cols }, (_, i) => J(i, 0));
      return <g>{seg2}<path d={`M${atas.map((p) => p.map(f).join(" ")).join("L")}`} stroke="#8a6a40" strokeWidth={8} fill="none" strokeLinejoin="round" /><path d={`M${atas.map((p) => p.map(f).join(" ")).join("L")}`} stroke="#e8d0a0" strokeWidth={3} fill="none" strokeLinejoin="round" />
        {Array.from({ length: cols }, (_, i) => Array.from({ length: rows }, (_, j) => { if ((i + j) % 2) return null; const [x, y] = J(i, j); return <circle key={`k${i}-${j}`} cx={f(x)} cy={f(y)} r={5} fill="#f0dcb0" stroke="#6a4a28" strokeWidth={1.5} />; }))}</g>; })()}
    {Array.from({ length: cols }, (_, i) => { const [x, y] = jaring(i, rows - 1); return <circle key={`b${i}`} cx={f(x)} cy={f(y + 6)} r={12} fill="#6a6a7a" />; })}
    <Gelap S={[960, 200]} o={0.3} />
  </Frame>);
};
const S30: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = luka(vertical), C: V2 = vertical ? [820, 520] : [620, 500], panjang = vertical ? 360 : 640;
  const kerja = vertical ? [[1100, 380], [1080, 720]] : [[1260, 330], [1380, 680], [1000, 760]];
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical}>
    <Jaring C={C} buka={1} t={t} panjang={panjang} kipas={[-1.2, 1.2]} o={0.9} />
    <Tersangkut C={C} buka={1} t={t} panjang={panjang} S={S} kipas={[-1.2, 1.2]} r={vertical ? 11 : 15} />
    {/* sisa membran kosong: kantong pucat berkerut tanpa inti, tempat jaring berasal */}
    <g transform={`translate(${C[0] - 40} ${C[1]}) rotate(${Math.sin(t) * 4})`}>
      <path d={gumpal(0, 0, 140, 105, 12, 0.32, 13, t * 0.2)} fill="#b4b8e8" opacity={0.22} />
      <path d={gumpal(0, 0, 140, 105, 12, 0.32, 13, t * 0.2)} fill="none" stroke="#dce0ff" strokeWidth={6} opacity={0.75} />
      {[-1, 0, 1].map((i) => <path key={i} d={`M${-60 + i * 40} ${-30 + i * 20}q30 ${20 - i * 10} 60 0`} stroke="#c8ccf0" strokeWidth={4} fill="none" opacity={0.6} />)}
    </g>
    {kerja.map(([x, y], i) => { const r = vertical ? 80 : 100, ph = (t * 0.35 + i * 0.33) % 1;
      return <g key={i}>
        <Staph x={x + r * 1.35} y={y} r={r * 0.11} n={2} S={S} t={t} seed={i + 30} />
        <Telan x={x} y={y} r={r} S={S} t={t} arah={0} maju={0.4 + 0.4 * Math.sin(ph * Math.PI)} tutup={0} seed={i + 40} redam={0.15} nyala={0.5}
          dalam={<Gelembung x={-r * 0.15} y={r * 0.3} r={r * 0.2} t={t} S={[S[0] - x, S[1] - y]} />} />
      </g>; })}
  </Dermis>);
};

/* ---------------- s31 ---------------- */
/** kerumunan di luka dilihat dari atas: serpihan sebagai papan kayu diagonal, sel menyala berkumpul di ujungnya */
const Atas: React.FC<{ dial: boolean }> = ({ dial }) => {
  const { t, word, dur, vertical, cam } = useShot();
  const br = W(word, "briefly", 1.6), U: V2 = vertical ? [960, 600] : [980, 580], S: V2 = [U[0], U[1] - 60];
  const sapu = dial ? Math.min(0.78, 0.78 * seg(t, 0.2, br + 0.2, Easing.out(Easing.cubic))) : 0;
  return (<Palet p={LANGIT_JARINGAN}><Frame vignette={0.6}>
    <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.5} /></Lapis>
    <Lapis cam={cam} d={0.5}><Buram b={7} o={0.7}><JaringanLatar box={[-300, -100, 2500, 1300]} n={30} seed={77} t={t} r={[50, 90]} bintik={40} /></Buram></Lapis>
    <Lapis cam={cam} d={0.75}><Serat n={16} seed={23} box={[-300, -50, 2500, 1200]} c="#8a3ab0" t={t} w={8} o={0.45} /></Lapis>
    <Lapis cam={cam} d={1}>
      <SerpihKayu x={U[0] - (vertical ? 820 : 1100)} y={U[1] - (vertical ? 480 : 620)} len={vertical ? 900 : 1260} w={vertical ? 150 : 200} a={30} S={S} />
      <Cahaya x={U[0]} y={U[1]} r={480} c="#ffd23a" o={0.45} />
      {Array.from({ length: 26 }, (_, i) => { const a = i * 2.399, q = (vertical ? 260 : 340) * Math.sqrt((i + 0.5) / 26), x = U[0] + Math.cos(a) * q * 1.25, y = U[1] + Math.sin(a) * q * 0.85;
        return i === 3 ? <Neutrofil key={i} x={x} y={y} r={vertical ? 46 : 58} S={S} t={t} seed={3} lobus={4} rim nyala={1} /> : <PutihLain key={i} x={x} y={y} r={(vertical ? 38 : 48) + (i % 3) * 5} S={S} t={t} seed={i + 60} nyala={0.6 + 0.3 * Math.sin(t * 2 + i)} />; })}
    </Lapis>
    {dial && <Lapis cam={cam} d={1.1}><g opacity={seg(t, 0, 0.5)}><DialHari x={vertical ? 960 : 1520} y={vertical ? 230 : 280} r={vertical ? 100 : 130} p={sapu} t={t} /></g></Lapis>}
    <Gelap S={S} o={0.45} />
  </Frame></Palet>);
};
const S31a: React.FC = () => <Atas dial={false} />;
const S31b: React.FC = () => <Atas dial />;

/* ---------------- s32 ---------------- */
const S32a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = luka(vertical), x = vertical ? 960 : 900, y = 540, r = vertical ? 240 : 330;
  return (<Dermis S={S} t={t * 0.5} cam={cam} vertical={vertical}>
    <Neutrofil x={x} y={y} r={r} S={S} t={t} rim />
    {/* butiran senjata berdenyut */}
    {Array.from({ length: 16 }, (_, i) => { const a = i * 2.399 + 0.5, q = r * 0.78 * Math.sqrt((i + 0.5) / 16), gx = x + Math.cos(a) * q, gy = y + Math.sin(a) * q * 0.92, p = 0.5 + 0.5 * Math.sin(t * 3.2 + i * 0.9);
      return <g key={i}><Cahaya x={gx} y={gy} r={r * 0.12} c={i % 2 ? "#ffd23a" : "#ff6ab0"} o={0.5 * p} /><circle cx={f(gx)} cy={f(gy)} r={f(r * (0.035 + 0.01 * p))} fill={i % 2 ? "#ffe27a" : "#ff8ac0"} /><circle cx={f(gx - r * 0.01)} cy={f(gy - r * 0.01)} r={f(r * 0.012)} fill="#fff" /></g>; })}
  </Dermis>);
};
/** grid sel jaringan sehat di sekitar titik, dengan fungsi kerusakan per sel */
const grid = (vertical: boolean) => { const out: V2[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) out.push([(vertical ? 560 : -60) + i * (vertical ? 80 : 180) + (j % 2) * (vertical ? 40 : 90) + (R(i + j * 12, 93) - 0.5) * (vertical ? 40 : 90), 120 + j * 150 + (R(i + j * 12, 94) - 0.5) * 70]); return out; };
const S32b: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const ti = W(word, "tissue", 2), nx = vertical ? 740 : 520, ny = 560, r = vertical ? 120 : 160, S: V2 = [nx, ny - 200];
  const front = mix(nx + r, vertical ? 1240 : 1500, seg(t, ti - 1.2, Math.max(ti + 1, dur), Easing.out(Easing.cubic)));
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} tebing={false}>
    {grid(vertical).filter(([x]) => x > nx + r * 0.6).map(([x, y], i) => <SelSehat key={i} x={x} y={y} r={(vertical ? 30 : 46) * (0.8 + R(i, 95) * 0.4)} t={t} seed={i} S={S} rusak={clamp((front - x) / 260) * clamp(1 - Math.abs(y - ny) / 600)} />)}
    <Serat n={10} seed={41} box={[nx, 100, 1500, 900]} c="#d080c8" t={t} w={6} o={0.5} />
    {/* tumpahan oksidan: kilat putih emas menyebar ke kanan */}
    {Array.from({ length: 22 }, (_, i) => { const u = ((t * 0.5 + i / 22) % 1), x = mix(nx + r * 0.7, front, u), y = ny + (R(i, 81) - 0.5) * 520 * u, s = Math.sin(u * Math.PI);
      return x < front ? <g key={i}><Cahaya x={x} y={y} r={40} c="#fff0a0" o={0.5 * s} /><path d={bintang(x, y, 22 * s, 6 * s)} fill="#fff6c8" /></g> : null; })}
    <Cahaya x={front} y={ny} r={300} c="#ff8a3a" o={0.25} />
    <Neutrofil x={nx} y={ny} r={r} S={S} t={t} rim />
  </Dermis>);
};
const S32c: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const he = W(word, "healthy", 1.6), x = vertical ? 960 : 900, y = 540, r = vertical ? 90 : 110, S: V2 = [x, y - 300];
  const langkah = Math.floor(t / 0.9), sisa = Easing.inOut(Easing.cubic)(clamp(((t / 0.9) % 1) * 2)), R0 = (vertical ? 140 : 190) + (langkah + sisa) * (vertical ? 50 : 75);
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} tebing={false}>
    {grid(vertical).map(([gx, gy], i) => { const d = Math.hypot((gx - x) / 1.25, gy - y); return d < r * 1.1 ? null : <SelSehat key={i} x={gx} y={gy} r={(vertical ? 30 : 46) * (0.8 + R(i, 95) * 0.4)} t={t} seed={i} S={S} rusak={clamp((R0 - d) / 90 + 0.5)} />; })}
    <ellipse cx={x} cy={y} rx={R0 * 1.25} ry={R0} fill="none" stroke="#ff7a2a" strokeWidth={10} opacity={0.5} />
    <ellipse cx={x} cy={y} rx={R0 * 1.25} ry={R0} fill="none" stroke="#ffd27a" strokeWidth={3} opacity={0.7} />
    <g opacity={seg(t, he - 0.4, he + 0.3)}><ellipse cx={x} cy={y} rx={R0 * 1.25 + 70} ry={R0 + 60} fill="none" stroke="#3ed6c4" strokeWidth={5} strokeDasharray="18 14" opacity={0.8} /></g>
    {Array.from({ length: 10 }, (_, i) => { const a = i * 0.63 + t * 0.8, q = r * (1.2 + ((t * 0.7 + i * 0.1) % 1) * 1.6); return <path key={i} d={bintang(x + Math.cos(a) * q * 1.25, y + Math.sin(a) * q, 16, 4)} fill="#fff6c8" opacity={0.8} />; })}
    <Neutrofil x={x} y={y} r={r} S={S} t={t} rim />
  </Dermis>);
};

/* ---------------- s33 ---------------- */
/** neutrofil yang mati rapi (apoptosis, C18): mengerut, cahaya padam, inti memadat, jadi paket bulat */
export const Paket: React.FC<{ x: number; y: number; r: number; S: V2; t: number; p: number }> = ({ x, y, r, S, t, p }) => (<g>
  <Neutrofil x={x} y={y} r={r * (1 - 0.32 * p)} sx={1 + 0.06 * Math.sin(p * Math.PI)} sy={1 - 0.08 * Math.sin(p * Math.PI)} S={S} t={t * (1 - p)} lobus={p > 0.6 ? 3 : 4} rim redam={0.65 * p} nyala={1 - p} />
  {p > 0.5 && [0, 1].map((i) => <path key={i} d={`M${f(x - r * 0.45 * (1 - 0.32 * p))} ${f(y + (i ? 0.2 : -0.15) * r)}Q${f(x)} ${f(y + (i ? 0.35 : 0) * r)} ${f(x + r * 0.45 * (1 - 0.32 * p))} ${f(y + (i ? 0.15 : -0.2) * r)}`} stroke="#c8b8e8" strokeWidth={4} fill="none" opacity={(p - 0.5) * 1.4} />)}
</g>);
const S33a: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const en = W(word, "ending", 1.4), p = seg(t, en - 0.6, Math.max(en + 1.4, dur - 0.2), Easing.inOut(Easing.cubic)), S: V2 = luka(vertical);
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical}>
    <Paket x={vertical ? 900 : 820} y={540} r={vertical ? 150 : 190} S={S} t={t} p={p} />
  </Dermis>);
};
const S33b: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const ma = W(word, "macrophages", 2.2), S: V2 = luka(vertical), px = vertical ? 860 : 700, py = 560, pr = vertical ? 150 : 190, mr = vertical ? 170 : 230;
  const datang = seg(t, 0, ma - 0.1, Easing.out(Easing.cubic)), telan = seg(t, ma - 0.2, Math.min(dur, ma + 1.2), Easing.inOut(Easing.cubic));
  const mx = mix(vertical ? 1400 : 1720, px + mr * 0.95, datang) - telan * mr * 0.35, mangkuk = Math.sin(clamp(datang * 1.2) * Math.PI * 0.5) * (1 - telan);
  const kx = mix(px, mx - mr * 0.12, telan), ky = mix(py, py + mr * 0.22, telan), ks = mix(1, 0.6, telan);
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical}>
    {telan < 0.5 && <g opacity={1 - telan * 2}><Paket x={kx} y={ky} r={pr * ks} S={S} t={t} p={1} /></g>}
    <Makrofag x={mx} y={py} r={mr} S={S} t={t} mangkuk={mangkuk} nyala={0.6} />
    {telan > 0.3 && <g opacity={clamp((telan - 0.3) * 2)}>
      <circle cx={kx} cy={ky} r={pr * ks * 0.9} fill="#fff2c8" opacity={0.6} />
      <g opacity={1}><Paket x={kx} y={ky} r={pr * ks * 0.96} S={S} t={t} p={1} /></g>
      <circle cx={kx} cy={ky} r={pr * ks * 0.8} fill="none" stroke="#ffe8b0" strokeWidth={6} opacity={0.9} />
    </g>}
  </Dermis>);
};

/* ---------------- s34 ---------------- */
const S34 = (tahap: 0 | 1): React.FC => () => {
  const { t, word, dur, vertical, cam } = useShot();
  const g = geo(vertical), S: V2 = [g.cx, g.y - 40], z = g.s, E = g.E;
  const rp = W(word, "repair", 2), sd = W(word, "stand", 2.2);
  const dingin = tahap === 0 ? seg(t, 0.2, Math.max(rp + 0.6, dur - 0.3), Easing.inOut(Easing.sin)) : 1;
  const sisa = tahap === 1 ? 1 - seg(t, sd - 1.6, sd + 0.6, Easing.inOut(Easing.cubic)) : 1;
  const jalan = g.vena[0], pos = (u: number): V2 => { const n = jalan.length - 1, q = Math.min(n - 1e-6, Math.max(0, u) * n), i = Math.floor(q), r = q - i; return [jalan[i][0] + (jalan[i + 1][0] - jalan[i][0]) * r, jalan[i][1] + (jalan[i + 1][1] - jalan[i][1]) * r]; };
  return (<Panggung S={S} t={t} cam={cam} vertical={vertical}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#0a3448" opacity={0.42 * dingin} />
    <Cahaya x={E[0]} y={g.y - 40 * z} r={g.w * 0.7} c="#2ab8b0" o={0.55 * dingin} />
    <Irisan cx={g.cx} cy={g.cy} s={z} S={S} t={t} radang={mix(0.95, 0.1, dingin)} cincin={1} jam={2}>
      <Cahaya x={E[0] + 20 * z} y={E[1] + 120 * z} r={g.w * 0.42} c="#3ed6c4" o={0.95 * dingin} /><Cahaya x={E[0] - 120 * z} y={E[1] + 200 * z} r={g.w * 0.3} c="#7affe8" o={0.5 * dingin} />
      {/* aliran neutrofil dari venula ke luka yang menipis lalu berhenti */}
      {Array.from({ length: 9 }, (_, i) => { if (i >= Math.round(9 * sisa)) return null; const u = ((i / 9) + t * 0.05) % 0.85, [px, py] = pos(u);
        return <Neutrofil key={i} x={px} y={py - 6 * z} r={14 * z} S={S} t={t} seed={i + 3} lobus={3} nyala={0.7} />; })}
      {/* makrofag kecil di luka, kantongnya terisi neutrofil yang gugur */}
      {[[-90, 120], [60, 170], [150, 90]].map(([dx, dy], i) => { const mx = E[0] + dx * z, my = E[1] + dy * z, isi = Math.round(mix(0, 3, dingin));
        return <g key={i}><Makrofag x={mx} y={my} r={34 * z} S={S} t={t} seed={i + 5} nyala={0.5} isi={false} />
          {Array.from({ length: isi }, (_, j) => <circle key={j} cx={mx + (j - 1) * 12 * z} cy={my + 10 * z} r={7 * z} fill="#8a7ad8" stroke="#e8e0ff" strokeWidth={2 * z} />)}</g>; })}
    </Irisan>
  </Panggung>);
};

/* ---------------- ekspor ---------------- */
export const k3 = {
  s23: [
    shot(S23a, k({ focus: 900 }, [{ at: 0, x: 860, y: 540, z: 1.06 }, { at: "akhir", x: 840, y: 540, z: 1.12 }])),
    shot(S23b, k({ labels: { "CHEMICAL TRAIL": L(560, 170) }, focus: 900 }, [{ at: 0, x: 900, y: 540, z: 1.04 }, { at: "trail", x: 960, y: 520, z: 1.06 }, { at: "akhir", x: 1060, y: 500, z: 1.14 }])),
    shot(S23c, k({ labels: { SMOKE: L(560, 170) }, focus: 900 }, [{ at: 0, x: 900, y: 600, z: 1.0 }, { at: "akhir", x: 1000, y: 560, z: 1.08 }])),
  ],
  s24: [
    shot(S24a, k({ labels: { "10-20 µM/MIN": L(560, 140) }, focus: 900 }, [{ at: 0, x: 760, y: 540, z: 1.04 }, { at: "akhir", x: 1060, y: 540, z: 1.08 }])),
    shot(S24b, k({ labels: { "2 BODY LENGTHS": L(560, 170) }, focus: 900 }, [{ at: 0, x: 900, y: 560, z: 1.08 }, { at: "akhir", x: 960, y: 560, z: 1.12 }])),
    shot(S24c, k({ labels: { "1 MM": L(560, 200), "1 HOUR+": L(1300, 200) }, focus: 920 }, [{ at: 0, x: 960, y: 560, z: 1.04 }, { at: "millimeter", x: 1040, y: 540, z: 1.14 }, { at: "akhir", x: 1060, y: 540, z: 1.18 }])),
  ],
  s25: [
    shot(S25(0), k({ focus: 1000 }, [{ at: 0, x: 1000, y: 540, z: 1.12 }, { at: "akhir", x: 1000, y: 540, z: 1.0 }])),
    shot(S25(1), k({ labels: { SWARM: L(560, 140) }, focus: 1040 }, [{ at: 0, x: 1000, y: 540, z: 1.0 }, { at: "akhir", x: 1060, y: 520, z: 1.12 }])),
    shot(S25(2), k({ labels: { BACKUP: L(560, 140) }, focus: 1040 }, [{ at: 0, x: 1060, y: 520, z: 1.3 }, { at: "akhir", x: 1060, y: 520, z: 1.18 }])),
  ],
  s26: [
    shot(S26a, k({ focus: 900 }, [{ at: 0, x: 860, y: 540, z: 1.04 }, { at: "akhir", x: 1000, y: 540, z: 1.12 }])),
    shot(S26b, k({ labels: { SWALLOWS: L(560, 200), BUBBLE: L(560, 290) }, focus: 900 }, [{ at: 0, x: 1000, y: 540, z: 1.06 }, { at: "swallows", x: 1000, y: 540, z: 1.14 }, { at: "akhir", x: 980, y: 540, z: 1.2 }])),
    shot(S26c, k({ labels: { NEXT: L(560, 140) }, focus: 940 }, [{ at: 0, x: 1000, y: 560, z: 1.12 }, { at: "akhir", x: 1060, y: 580, z: 1.18 }])),
  ],
  s27: [
    shot(S27a, k({ labels: { ENZYMES: L(1500, 140), OXIDANTS: L(1500, 230) }, focus: 1000 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 1000, y: 520, z: 1.1 }])),
    shot(S27b, k({ labels: { EXPLOSION: L(1500, 140), SEALED: L(1500, 230) }, focus: 1000 }, [{ at: 0, x: 1000, y: 520, z: 1.1 }, { at: "akhir", x: 1000, y: 520, z: 1.22 }])),
  ],
  s28: [
    shot(S28a, k({ labels: { GREEN: L(1500, 140) }, focus: 1000 }, [{ at: 0, x: 960, y: 540, z: 1.06 }, { at: "akhir", x: 1000, y: 520, z: 1.16 }])),
    shot(S28b, k({ focus: 900 }, [{ at: 0, x: 820, y: 540, z: 1.1 }, { at: "akhir", x: 900, y: 540, z: 1.14 }])),
  ],
  s29: [
    shot(S29(0), k({ focus: 900 }, [{ at: 0, x: 820, y: 540, z: 1.1 }, { at: "akhir", x: 780, y: 540, z: 1.22 }])),
    shot(S29(1), k({ labels: { DNA: L(1500, 140), NET: L(1500, 230) }, focus: 960 }, [{ at: 0, x: 800, y: 540, z: 1.2 }, { at: "net", x: 960, y: 540, z: 1.02 }, { at: "akhir", x: 960, y: 540, z: 1.0 }])),
    shot(S29c, { labels: { NET: L(560, 140) }, drift: false, focus: 960 }),
  ],
  s30: [shot(S30, k({ labels: { "NOT EVERY": L(960, 110), "LAST STAND": L(960, 200) }, focus: 900 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "stand", x: 800, y: 540, z: 1.12 }, { at: "akhir", x: 760, y: 540, z: 1.16 }]))],
  s31: [
    shot(S31a, k({ focus: 980 }, [{ at: 0, x: 980, y: 580, z: 1.28 }, { at: "akhir", x: 980, y: 560, z: 1.02 }])),
    shot(S31b, k({ labels: { "SO BRIEFLY": L(560, 140) }, focus: 980 }, [{ at: 0, x: 980, y: 560, z: 1.0 }, { at: "akhir", x: 1040, y: 520, z: 0.98 }])),
  ],
  s32: [
    shot(S32a, k({ focus: 920 }, [{ at: 0, x: 900, y: 540, z: 1.0 }, { at: "akhir", x: 900, y: 540, z: 1.1 }])),
    shot(S32b, k({ labels: { "YOUR TISSUE": L(1300, 110) }, focus: 900 }, [{ at: 0, x: 860, y: 540, z: 1.08 }, { at: "akhir", x: 1000, y: 540, z: 1.04 }])),
    shot(S32c, k({ labels: { "HEALTHY TISSUE": L(560, 110) }, focus: 940 }, [{ at: 0, x: 920, y: 540, z: 1.2 }, { at: "akhir", x: 920, y: 540, z: 1.0 }])),
  ],
  s33: [
    shot(S33a, k({ labels: { "BUILT-IN ENDING": L(560, 140) }, focus: 930 }, [{ at: 0, x: 840, y: 540, z: 1.08 }, { at: "akhir", x: 840, y: 540, z: 1.2 }])),
    shot(S33b, k({ labels: { MACROPHAGES: L(560, 140) }, focus: 960 }, [{ at: 0, x: 1000, y: 540, z: 1.0 }, { at: "macrophages", x: 900, y: 540, z: 1.08 }, { at: "akhir", x: 880, y: 540, z: 1.14 }])),
  ],
  s34: [
    shot(S34(0), k({ labels: { REPAIR: L(960, 120) }, focus: 1000 }, [{ at: 0, x: 960, y: 560, z: 1.04 }, { at: "akhir", x: 1040, y: 540, z: 1.14 }])),
    shot(S34(1), k({ labels: { "STAND DOWN": L(960, 120) }, focus: 960 }, [{ at: 0, x: 1000, y: 540, z: 1.12 }, { at: "akhir", x: 960, y: 560, z: 1.0 }])),
  ],
};

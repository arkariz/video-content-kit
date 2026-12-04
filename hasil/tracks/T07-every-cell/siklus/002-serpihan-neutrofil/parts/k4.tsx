// T07 siklus 002, kelompok 4: s35 sampai s45. Arah: 03-visual.json, gaya kelompok 1-3.
// Klaim: C28 dan C27 (bakteri bertahan, gelombang neutrofil), C17 (isi nanah: neutrofil hidup dan mati, jaringan, fibrin, bakteri),
// C04 (titik putih di kulit), C16 (enzim hijau), C22 (kapsul), C21 (serpihan dangkal lepas bersama kulit; mitos "nanah mendorong
// serpihan keluar" tidak ditemukan sumbernya), C23 dan C24 (luka bersih bisa sembuh tanpa neutrofil, kerusakan sampingan),
// C19 (gelombang kedua makrofag, sel pembangun), rekap C09-C19, C10 dan C30 (sambungan venula kosong).
// Maskot aksolotl (metaphor, STYLE.md 9.4) hanya di s40, s41b, s45; pose baru belum ada, jadi gerak = ekspresi + goyang badan.
import React from "react";
import { Easing } from "remotion";
import { Frame, Lapis, R, mix, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Aksolotl } from "@r3/cast/T07";
import { Gelap, Langit, Palet } from "../../001-sel-darah-merah/parts/sinema";
import { Cahaya, LANGIT_JARINGAN, LANGIT_LUAR, Neutrofil, SerpihKayu, Serat, Staph, Trombosit, jariTitik } from "./sel";
import { DalamVenula, k } from "./hero";
import { CincinWaktu, Irisan, Makrofag, Organ, PotonganKulit, Venula, gumpal, kotakT, sabit } from "./aset2";
import { Dermis, JariSerpih, LuarJari, Panggung, PutihLain, W, geo } from "./k1";
import { Gelembung, Jaring, Jejak, Paket, SelSehat, Telan } from "./k3";

const f = (n: number) => n.toFixed(1);
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const L = (x: number, y: number): [number, number, "none"] => [x, y, "none"];
const SANS = "'Avenir Next','Helvetica Neue',Arial,sans-serif";
const NANAH = "#f2e2a4";

/* ---------------- aset kelompok 4 ---------------- */

/** panel terpotong bertepi gelap; isi digambar di koordinat 0..960 x 0..1080 lalu diskalakan ke panel */
const Panel: React.FC<{ x: number; y: number; w: number; h: number; o?: number; children: React.ReactNode }> = ({ x, y, w, h, o = 1, children }) => {
  const id = React.useId().replace(/:/g, ""), sc = h / 1080;
  return (<g opacity={o}>
    <defs><clipPath id={`p4${id}`}><path d={kotakT(x, y, w, h, 22)} /></clipPath></defs>
    <g clipPath={`url(#p4${id})`}><rect x={x} y={y} width={w} height={h} fill="#1a0a30" /><g transform={`translate(${f(x + w / 2 - 480 * sc)} ${f(y)}) scale(${f(sc)})`}>{children}</g></g>
    <path d={kotakT(x, y, w, h, 22)} fill="none" stroke="#0a0420" strokeWidth={10} />
  </g>);
};
const DuaPanel = (vertical: boolean) => (vertical ? { a: [680, 60, 560, 470], b: [680, 560, 560, 470] } : { a: [40, 60, 900, 960], b: [980, 60, 900, 960] });

/** kantung nanah (C17): neutrofil hidup bulat, yang mati kempis, serpih jaringan, benang fibrin, gerombol staph, dalam cairan pucat */
const Nanah: React.FC<{ x: number; y: number; rx: number; ry: number; t: number; p: number; S: V2; sc?: number; hijau?: number }> = ({ x, y, rx, ry, t, p, S, sc = 1, hijau = 0 }) => {
  const n = Math.round(30 * p), ex = rx * (0.4 + 0.6 * p), ey = ry * (0.4 + 0.6 * p);
  const isi = Array.from({ length: 30 }, (_, i) => { const a = i * 2.399, q = Math.sqrt((i + 0.5) / 30); return { i, x: x + Math.cos(a) * q * ex * 0.85, y: y + Math.sin(a) * q * ey * 0.8, jenis: i % 6 }; }).slice(0, n).sort((a, b) => a.y - b.y);
  const r0 = 46 * sc;
  return (<g>
    <Cahaya x={x} y={y} r={Math.max(ex, ey) * 1.4} c="#ffe8a0" o={0.45 * p} />
    {hijau > 0 && <Cahaya x={x} y={y} r={Math.max(ex, ey) * 1.3} c="#7aff9a" o={0.35 * hijau} />}
    <path d={gumpal(x, y, ex, ey, 21, 0.12, 11, t * 0.3)} fill={NANAH} opacity={0.4} />
    <path d={gumpal(x - ex * 0.08, y - ey * 0.1, ex * 0.8, ey * 0.7, 22, 0.12, 11, t * 0.3)} fill="#fff4cc" opacity={0.25} />
    {/* benang fibrin */}
    {Array.from({ length: 10 }, (_, i) => { const a = R(i, 101) * 6.28, b = a + 2 + R(i, 102); if (i >= n / 2) return null;
      return <path key={`f${i}`} d={`M${f(x + Math.cos(a) * ex * 0.8)} ${f(y + Math.sin(a) * ey * 0.8)}Q${f(x + (R(i, 103) - 0.5) * ex)} ${f(y + (R(i, 104) - 0.5) * ey)} ${f(x + Math.cos(b) * ex * 0.8)} ${f(y + Math.sin(b) * ey * 0.8)}`} stroke="#fff6d0" strokeWidth={3 * sc} fill="none" opacity={0.7} />; })}
    {isi.map(({ i, x: px, y: py, jenis }) => {
      const r = r0 * (0.8 + R(i, 105) * 0.4);
      if (jenis === 0 || jenis === 3) return <PutihLain key={i} x={px} y={py} r={r} S={S} t={t} seed={i + 70} nyala={0.2} />;
      if (jenis === 1 || jenis === 4) return <g key={i} transform={`translate(${f(px)} ${f(py)}) scale(1 0.72) translate(${f(-px)} ${f(-py)})`}><Paket x={px} y={py} r={r} S={S} t={t} p={1} /></g>;
      if (jenis === 2) return <g key={i} opacity={0.9}><SelSehat x={px} y={py} r={r * 0.6} t={t} seed={i} rusak={1} S={S} /></g>;
      return <Staph key={i} x={px} y={py} r={r * 0.16} n={6} S={S} t={t} seed={i} />; })}
    {hijau > 0 && <path d={gumpal(x, y, ex * 0.9, ey * 0.85, 23, 0.1, 11, 0)} fill="#6ae890" opacity={0.18 * hijau} />}
  </g>);
};

/** titik nanah di kulit, di samping titik masuk serpihan (dilihat dari luar) */
const titikJari = (vertical: boolean) => { const jx = vertical ? 900 : 860, jy = vertical ? 470 : 440, jr = vertical ? 230 : 260, P = jariTitik(jx, jy, -18), a = (118 * Math.PI) / 180; return { P, jr, D: P(jr * Math.cos(a) * 0.93, jr * Math.sin(a) * 0.93) }; };
const TitikNanah: React.FC<{ x: number; y: number; r: number; p: number; hijau?: number }> = ({ x, y, r, p, hijau = 0 }) => p <= 0 ? null : (<g opacity={p}>
  <Cahaya x={x} y={y} r={r * 4.2} c="#ff4a3a" o={0.6} />
  <ellipse cx={x} cy={y} rx={r * 2.3} ry={r * 1.8} fill="#e0443a" opacity={0.28} />
  <ellipse cx={x} cy={y} rx={r * 1.25 * p} ry={r * p} fill="#e8c878" />
  <ellipse cx={x - r * 0.08} cy={y - r * 0.08} rx={r * 1.05 * p} ry={r * 0.82 * p} fill={hijau ? `rgb(${f(255 - 40 * hijau)},${f(245)},${f(200 - 50 * hijau)})` : "#fff4c8"} />
  <ellipse cx={x - r * 0.4} cy={y - r * 0.4} rx={r * 0.3 * p} ry={r * 0.16 * p} fill="#ffffff" opacity={0.85} />
</g>);

/** sel pembangun jaringan (fibroblas, C19): gelendong dengan inti lonjong, menarik serat baru di belakangnya */
const Fibroblas: React.FC<{ x: number; y: number; r: number; a: number; t: number; serat: number; S: V2 }> = ({ x, y, r, a, t, serat, S }) => {
  const d = `M${f(-r * 1.9)} 0C${f(-r * 0.9)} ${f(-r * 0.62)} ${f(r * 0.9)} ${f(-r * 0.62)} ${f(r * 1.9)} 0C${f(r * 0.9)} ${f(r * 0.62)} ${f(-r * 0.9)} ${f(r * 0.62)} ${f(-r * 1.9)} 0Z`;
  return (<g transform={`translate(${f(x)} ${f(y)}) rotate(${a})`}>
    {[-0.25, 0, 0.25].map((v, i) => <path key={i} d={`M${f(-r * 1.7)} ${f(v * r)}C${f(-r * 3)} ${f(v * r + Math.sin(t + i) * 8)} ${f(-r * 4.5)} ${f(v * r * 2)} ${f(-r * (1.8 + 4.5 * serat))} ${f(v * r * 2.5)}`} stroke="#ffc8d8" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" opacity={0.85} />)}
    <Organ d={d} x={0} y={0} r={r * 1.5} w={["#5a2a3a", "#b0607a", "#e8a0a8", "#ffe4e0"]} S={[S[0] - x, S[1] - y]} terang>
      <ellipse cx={0} cy={0} rx={r * 0.55} ry={r * 0.28} fill="#4a2a8a" />
      <ellipse cx={-r * 0.12} cy={-r * 0.08} rx={r * 0.2} ry={r * 0.08} fill="#9a8ae0" opacity={0.7} />
    </Organ>
  </g>);
};

/** isi panel kecil: penampang kulit dengan serpihan; tumpukan nanah tumbuh (infeksi) atau tidak sama sekali (bersih) */
const PanelKulit: React.FC<{ t: number; nanah: number; bersih: boolean; hangus?: number; alarm?: number; nTelan?: number }> = ({ t, nanah, bersih, hangus = 0, alarm = 0, nTelan = 0 }) => {
  const S: V2 = [520, 80];
  return (<Palet p={LANGIT_LUAR}>
    <Langit S={S} t={t} kuat={0.7} />
    <PotonganKulit x={-100} y={180} w={1200} h={800} S={S} t={t} merah={0.3 + 0.4 * alarm} serpih={bersih ? undefined : { ux: 560, uy: 520, a: 64, len: 600, w: 70 }}>
      {bersih && <path d="M380 205Q480 230 580 210" stroke="#8a2838" strokeWidth={14} fill="none" strokeLinecap="round" />}
      {alarm > 0 && <Cahaya x={480} y={520} r={360} c="#3ed6c4" o={0.4 * alarm} />}
      {Array.from({ length: bersih ? 2 : 4 }, (_, i) => <PutihLain key={i} x={300 + i * 150} y={640 - (i % 2) * 90} r={42} S={S} t={t} seed={i + 80} nyala={0.4} />)}
      {hangus > 0 && Array.from({ length: 6 }, (_, i) => <SelSehat key={i} x={520 + (i % 3) * 90} y={430 + Math.floor(i / 3) * 90} r={30} t={t} seed={i} rusak={hangus * (i < 3 ? 1 : 0.4)} S={S} />)}
      {nTelan > 0 && Array.from({ length: nTelan }, (_, i) => <g key={i}><Staph x={660 + i * 40} y={560 + i * 70} r={7} n={4} S={S} t={t} seed={i} /></g>)}
      {nanah > 0 && <Nanah x={520} y={560} rx={170} ry={120} t={t} p={nanah} S={S} sc={0.7} />}
    </PotonganKulit>
  </Palet>);
};

/* ---------------- s35 ---------------- */
const S35a: React.FC = () => {
  const { t, dur, vertical, cam } = useShot();
  const g = geo(vertical), S: V2 = [g.cx, g.y - 40], E = g.E, z = g.s, panas = seg(t, 0.2, Math.max(1.2, dur - 0.3));
  return (<Panggung S={S} t={t} cam={cam} vertical={vertical}>
    <Irisan cx={g.cx} cy={g.cy} s={z} S={S} t={t} radang={mix(0.15, 1, panas)} cincin={1} jam={2}>
      <Cahaya x={E[0] + 20 * z} y={E[1] + 120 * z} r={g.w * 0.4} c="#3ed6c4" o={0.8 * (1 - panas)} />
      <Cahaya x={E[0] + 20 * z} y={E[1] + 100 * z} r={g.w * 0.3} c="#ff6a2a" o={0.7 * panas} />
    </Irisan>
  </Panggung>);
};
const S35b: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const wa = W(word, "wave", 1.4), di = W(word, "die", 3.4), S: V2 = vertical ? [1100, 380] : [1440, 420];
  const ganda = seg(t, 0, wa + 0.5), tumpuk = seg(t, di - 1.2, Math.max(di + 0.8, dur));
  const vy = 880, keluar = (i: number) => { const u = ((t * 0.32 + i / 7) % 1), x0 = (vertical ? 760 : 380) + i * (vertical ? 70 : 150); return { u, x: mix(x0, S[0] - (vertical ? 120 : 220), u * u), y: mix(vy - 30, S[1] + 140, u) }; };
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} laju={1.4} tebing={!vertical}>
    <Staph x={S[0] - 40} y={S[1] - 30} r={vertical ? 13 : 16} n={Math.round(mix(8, 18, ganda))} S={S} t={t} seed={4} />
    {ganda > 0.4 && <Staph x={S[0] - (vertical ? 150 : 200)} y={S[1] + 60} r={vertical ? 13 : 16} n={Math.round(mix(3, 14, ganda))} S={S} t={t} seed={9} />}
    {Array.from({ length: 7 }, (_, i) => { const { u, x, y } = keluar(i); return <g key={i} opacity={clamp(u * 6) * clamp((1 - u) * 5)}><PutihLain x={x} y={y} r={vertical ? 46 : 58} S={S} t={t} seed={i + 90} nyala={0.5} /></g>; })}
    {/* tumpukan sel yang gugur di samping serpihan */}
    {tumpuk > 0 && <Cahaya x={S[0] - (vertical ? 260 : 680)} y={S[1] + (vertical ? 170 : 300)} r={vertical ? 220 : 320} c="#c8b8ff" o={0.45 * tumpuk} />}
    {Array.from({ length: Math.round(11 * tumpuk) }, (_, i) => { const px = S[0] - (vertical ? 170 : 520) - (i % 4) * (vertical ? 52 : 78) - Math.floor(i / 4) * (vertical ? 22 : 36), py = S[1] + (vertical ? 200 : 340) - Math.floor(i / 4) * (vertical ? 44 : 58) + (R(i, 131) - 0.5) * 16, rr = (vertical ? 40 : 54) * (0.85 + R(i, 132) * 0.3); return <g key={`m${i}`} transform={`translate(${f(px)} ${f(py)}) rotate(${f((R(i, 133) - 0.5) * 50)}) scale(1 0.66) translate(${f(-px)} ${f(-py)})`}><Paket x={px} y={py} r={rr} S={S} t={t} p={1} /></g>; })}
    <Neutrofil x={S[0] - (vertical ? 260 : 420)} y={S[1] + 20} r={vertical ? 80 : 100} S={S} t={t} rim />
  </Dermis>);
};

/* ---------------- s36 ---------------- */
const S36a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = vertical ? [1150, 360] : [1500, 380], cx = vertical ? 960 : 960;
  return (<Dermis S={S} t={t * 0.5} cam={cam} vertical={vertical} tebing={!vertical}>
    <Nanah x={cx} y={560} rx={vertical ? 330 : 640} ry={vertical ? 300 : 320} t={t} p={1} S={S} sc={vertical ? 1 : 1.25} />
  </Dermis>);
};
const S36b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const pu = W(word, "pus", 0.6), S: V2 = [1050, 160], { D, jr } = titikJari(vertical);
  return (<LuarJari S={S} t={t} cam={cam} vertical={vertical}>
    <JariSerpih t={t} vertical={vertical} S={S} merah={0.7} />
    <TitikNanah x={D[0]} y={D[1]} r={jr * 0.15} p={seg(t, pu - 0.5, pu + 0.3, Easing.out(Easing.back(1.4)))} />
  </LuarJari>);
};
const S36c: React.FC = () => {
  const { t, word, dur, vertical } = useShot();
  const ba = W(word, "bacteria", 1.4), P = DuaPanel(vertical), tumbuh = seg(t, ba - 1, Math.max(ba + 1, dur));
  return (<Frame vignette={0.35}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#0a0420" />
    <Panel x={P.a[0]} y={P.a[1]} w={P.a[2]} h={P.a[3]}><PanelKulit t={t} nanah={0} bersih /></Panel>
    <Panel x={P.b[0]} y={P.b[1]} w={P.b[2]} h={P.b[3]}><PanelKulit t={t} nanah={0.25 + 0.75 * tumbuh} bersih={false} nTelan={3} /></Panel>
  </Frame>);
};

/* ---------------- s37 ---------------- */
/** isi panel tebakan: butiran kotoran coklat; panel nyata: titik yang dibesarkan = sel pucat berdesakan */
const Kotoran: React.FC<{ t: number; coret?: number }> = ({ t, coret = 0 }) => (<g>
  <rect x={-100} y={-100} width={1200} height={1300} fill="#8a6a48" />
  <Cahaya x={480} y={420} r={720} c="#ffd8a0" o={0.55} />
  {Array.from({ length: 44 }, (_, i) => { const x = 80 + R(i, 111) * 820, y = 200 + R(i, 112) * 760, a = 22 + R(i, 113) * 34, b = 16 + R(i, 114) * 22;
    return <g key={i}><path d={gumpal(x + 5, y + 8, a, b, i, 0.35, 7, 0)} fill="#2a180c" opacity={0.45} /><path d={gumpal(x, y, a, b, i, 0.35, 7, 0)} fill={["#5a3a20", "#7a5030", "#4a2c16"][i % 3]} /><path d={gumpal(x - a * 0.25, y - b * 0.3, a * 0.4, b * 0.3, i + 5, 0.3, 6, 0)} fill="#c8a070" opacity={0.6} /></g>; })}
  {coret > 0 && <path d={`M150 250L${f(150 + 660 * coret)} ${f(250 + 660 * coret)}M810 250L${f(810 - 660 * coret)} ${f(250 + 660 * coret)}`} stroke="#ff4a3a" strokeWidth={34} strokeLinecap="round" />}
  <text x={480} y={300} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={180} fill="#ffe24a" opacity={0.85}>?</text>
</g>);
const SelPucat: React.FC<{ t: number; hijau?: number }> = ({ t, hijau = 0 }) => {
  const S: V2 = [480, 100];
  return (<g>
    <rect x={-100} y={-100} width={1200} height={1300} fill="#3a2a1a" />
    <Cahaya x={480} y={500} r={700} c="#ffe8a0" o={0.5} />
    {Array.from({ length: 34 }, (_, i) => { const x = 40 + (i % 6) * 175 + (Math.floor(i / 6) % 2) * 85 + (R(i, 121) - 0.5) * 90, y = 140 + Math.floor(i / 6) * 160 + (R(i, 122) - 0.5) * 80, r = 62 + R(i, 123) * 48, sy = 0.62 + R(i, 124) * 0.35, rot = (R(i, 125) - 0.5) * 70;
      return <g key={i} transform={`translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(1 ${f(sy)}) translate(${f(-x)} ${f(-y)})`}><Paket x={x} y={y} r={r} S={S} t={t} p={1} /><circle cx={f(x)} cy={f(y)} r={f(r * 0.95)} fill={["#fff0b0", "#ffe8c8", "#f8f0d8"][i % 3]} opacity={0.18 + R(i, 126) * 0.3} /></g>; })}
    <rect x={-100} y={-100} width={1200} height={1300} fill="#fff0c0" opacity={0.25} />
    {hijau > 0 && <rect x={-100} y={-100} width={1200} height={1300} fill="#7aff9a" opacity={0.2 * hijau} />}
  </g>);
};
const S37a: React.FC = () => {
  const { t, word, vertical } = useShot();
  const ce = W(word, "cells", 2.2), P = DuaPanel(vertical), ganti = seg(t, ce - 1.2, ce + 0.4);
  return (<Frame vignette={0.35}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#0a0420" />
    <Panel x={P.a[0]} y={P.a[1]} w={P.a[2]} h={P.a[3]} o={1 - 0.35 * ganti}><Kotoran t={t} coret={ganti} /></Panel>
    <Panel x={P.b[0]} y={P.b[1]} w={P.b[2]} h={P.b[3]} o={0.5 + 0.5 * ganti}><SelPucat t={t} /></Panel>
  </Frame>);
};
const S37b: React.FC = () => {
  const { t, dur, vertical, cam } = useShot();
  const S: V2 = [1050, 160], { D, jr } = titikJari(vertical), hijau = seg(t, 0.2, Math.max(1, dur));
  return (<LuarJari S={S} t={t} cam={cam} vertical={vertical}>
    <JariSerpih t={t} vertical={vertical} S={S} merah={0.7} />
    <TitikNanah x={D[0]} y={D[1]} r={jr * 0.15} p={1} hijau={hijau} />
  </LuarJari>);
};
const S37c: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const en = W(word, "enzyme", 1.2), S: V2 = vertical ? [1100, 300] : [1400, 300], x = vertical ? 960 : 900, y = 560, r = vertical ? 200 : 280, nyala = seg(t, en - 0.8, en + 0.4);
  return (<Dermis S={S} t={t * 0.4} cam={cam} vertical={vertical} tebing={false}>
    <Nanah x={x} y={y} rx={900} ry={600} t={t} p={0.6} S={S} sc={0.8} />
    <rect x={-400} y={-400} width={2800} height={1900} fill="#140a20" opacity={0.45} />
    <Paket x={x} y={y} r={r} S={S} t={t} p={1} />
    <Cahaya x={x + r * 0.2} y={y + r * 0.1} r={r * 0.9} c="#5aff9a" o={0.7 * nyala} />
    <circle cx={x + r * 0.2} cy={y + r * 0.1} r={r * 0.13} fill="#2ad07a" />
    <circle cx={x + r * 0.2} cy={y + r * 0.1} r={r * 0.1} fill="#7affb0" />
    <circle cx={x + r * 0.16} cy={y + r * 0.06} r={r * 0.035} fill="#ffffff" opacity={0.85} />
  </Dermis>);
};

/* ---------------- s38 ---------------- */
const S38: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const ca = W(word, "capsule", 1.6), tutup = seg(t, 0.2, Math.max(ca + 0.8, dur - 0.2), Easing.inOut(Easing.cubic));
  const S: V2 = vertical ? [1150, 300] : [1500, 300], x = 960, y = 560, rx = vertical ? 260 : 420, ry = vertical ? 240 : 270;
  return (<Dermis S={S} t={t * 0.5} cam={cam} vertical={vertical} tebing={!vertical}>
    <Nanah x={x} y={y} rx={rx} ry={ry} t={t} p={1} S={S} sc={vertical ? 0.75 : 1} />
    {/* kapsul: lapisan serat tumbuh melingkar, berlapis dari dalam ke luar */}
    {(() => { const tb = 0.06 + 0.3 * tutup, luar = gumpal(x, y, rx * (1.06 + tb), ry * (1.06 + tb), 31, 0.04, 14, 0), dalam = gumpal(x, y, rx * 1.04, ry * 1.04, 31, 0.04, 14, 0);
      return <g>
        <path d={gumpal(x + 14, y + 22, rx * (1.06 + tb), ry * (1.06 + tb), 31, 0.04, 14, 0)} fill="#2a0a2a" opacity={0.35} />
        <path d={`${luar}${dalam}`} fill="#c87888" fillRule="evenodd" />
        <path d={`${gumpal(x - rx * 0.03, y - ry * 0.05, rx * (1.05 + tb * 0.9), ry * (1.05 + tb * 0.9), 31, 0.04, 14, 0)}${dalam}`} fill="#e8a8b0" fillRule="evenodd" opacity={0.75} />
        {[0.25, 0.5, 0.75].map((q, j) => <path key={j} d={gumpal(x, y, rx * (1.05 + tb * q), ry * (1.05 + tb * q), 31, 0.04, 14, 0)} fill="none" stroke="#fff0f0" strokeWidth={vertical ? 3 : 4} opacity={0.5 * clamp(tutup * 3 - j * 0.6)} strokeDasharray="60 26" />)}
        <path d={dalam} fill="none" stroke="#7a3a58" strokeWidth={vertical ? 5 : 7} opacity={0.8} />
        <path d={luar} fill="none" stroke="#fff0f0" strokeWidth={vertical ? 4 : 5} opacity={0.6} />
      </g>; })()}
    {[[-2.6, -0.6], [0.3, 1.9]].map(([a0, a1], i) => { const kk = 1.5, n = 24, pts = Array.from({ length: n + 1 }, (_, j) => { const a = a0 + (a1 - a0) * j / n; return `${j ? "L" : "M"}${f(x + Math.cos(a) * rx * kk)} ${f(y + Math.sin(a) * ry * kk)}`; }).join(""), o = clamp(tutup * 2 - 0.3);
      return <g key={i} opacity={o}><path d={pts} stroke="#7a1428" strokeWidth={vertical ? 22 : 28} fill="none" strokeLinecap="round" /><path d={pts} stroke="#d8303a" strokeWidth={vertical ? 15 : 20} fill="none" strokeLinecap="round" /><path d={pts} stroke="#ff8a8a" strokeWidth={vertical ? 4 : 5} fill="none" strokeLinecap="round" strokeDasharray="22 30" /></g>; })}
  </Dermis>);
};

/* ---------------- s39 ---------------- */
const S39a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const g = geo(vertical), S: V2 = [g.cx, g.y - 40], E = g.E, z = g.s;
  return (<Panggung S={S} t={t} cam={cam} vertical={vertical}>
    <Irisan cx={g.cx} cy={g.cy} s={z} S={S} t={t} radang={0.4} cincin={1} jam={2.5}>
      <Cahaya x={E[0]} y={E[1]} r={120 * z} c="#ffd23a" o={0.5} />
    </Irisan>
  </Panggung>);
};
const S39b: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const sh = W(word, "shallow", 1), naik = seg(t, sh - 0.2, Math.max(sh + 1.5, dur), Easing.inOut(Easing.cubic));
  const S: V2 = vertical ? [1100, 100] : [1300, 100], x0 = vertical ? 560 : -120, w = vertical ? 840 : 2160, y0 = vertical ? 440 : 400, h = vertical ? 560 : 640, cx = vertical ? 960 : 900;
  return (<Palet p={LANGIT_LUAR}><Frame vignette={0.55}>
    <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.7} /></Lapis>
    <PotonganKulit x={x0} y={y0} w={w} h={h} S={S} t={t} isiPembuluh={0.7} sorotEpi={0.3} />
    {/* lapisan terluar terangkat dan mengelupas, membawa serpihan kecil */}
    {Array.from({ length: 5 }, (_, i) => { const px = cx - 400 + i * 200, lepas = clamp(naik * 1.4 - Math.abs(i - 2) * 0.15), dy = -lepas * 220, rot = (i - 2) * 9 * lepas, ku = 18 * lepas;
      return <g key={i} transform={`translate(${f(px)} ${f(y0 + 8 + dy)}) rotate(${f(rot)})`} opacity={1 - 0.35 * lepas}>
        <path d={`M-104 ${f(-ku)}Q0 ${f(ku * 0.6 - 22)} 104 ${f(-ku)}L104 ${f(18 - ku)}Q0 ${f(ku * 0.6 + 14)} -104 ${f(18 - ku)}Z`} fill="#2a0a2a" opacity={0.3} transform="translate(6 14)" />
        <path d={`M-104 ${f(-ku)}Q0 ${f(ku * 0.6 - 22)} 104 ${f(-ku)}L104 ${f(18 - ku)}Q0 ${f(ku * 0.6 + 14)} -104 ${f(18 - ku)}Z`} fill="#f2c8b0" />
        <path d={`M-100 ${f(-ku - 2)}Q0 ${f(ku * 0.6 - 24)} 100 ${f(-ku - 2)}L100 ${f(6 - ku)}Q0 ${f(ku * 0.6 - 14)} -100 ${f(6 - ku)}Z`} fill="#fff2e8" />
        {i === 2 && <g transform="translate(-110 -10)"><SerpihKayu x={0} y={0} len={220} w={26} a={4} S={S} /></g>}
      </g>; })}
    <Gelap S={S} o={0.45} />
  </Frame></Palet>);
};
const S39c: React.FC = () => {
  const { t, word, dur, vertical } = useShot();
  const fi = W(word, "find", 2.6), gambar = seg(t, 0, fi - 0.6), hilang = seg(t, fi - 0.2, Math.max(fi + 1.2, dur - 0.2));
  const cx = vertical ? 960 : 960, cy = 600, L0 = 1600;
  const sk = (d: string, k = 1) => <path d={d} stroke="#e8e0ff" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`14 14`} opacity={0.85 * k} style={{}} />;
  const p = gambar * (1 - hilang);
  return (<Frame vignette={0.5}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#160c34" />
    <Cahaya x={cx} y={cy - 60} r={520} c="#8a7ad8" o={0.3} />
    <g opacity={p}>
      {/* sketsa: garis kulit, kantung nanah, serpihan, panah dorong ke atas */}
      {sk(`M${cx - 520} ${cy - 160}C${cx - 200} ${cy - 190} ${cx + 200} ${cy - 130} ${cx + 520} ${cy - 160}`)}
      {sk(`M${cx - 120} ${cy + 120}A150 110 0 1 0 ${cx + 180} ${cy + 120}A150 110 0 1 0 ${cx - 120} ${cy + 120}`)}
      {sk(`M${cx + 10} ${cy - 40}L${cx + 40} ${cy - 330}L${cx + 70} ${cy - 40}Z`)}
      {sk(`M${cx + 200} ${cy + 60}L${cx + 200} ${cy - 260}M${cx + 170} ${cy - 220}L${cx + 200} ${cy - 270}L${cx + 230} ${cy - 220}`)}
      <rect x={-400} y={-400} width={2800} height={1900} fill="none" strokeDasharray={`${L0 * gambar} ${L0}`} />
    </g>
    <g opacity={hilang * (1 - 0.3 * seg(t, dur - 0.5, dur))}><text x={cx + (vertical ? 180 : 360)} y={cy - 60} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={vertical ? 170 : 220} fill="#ffe24a">?</text></g>
  </Frame>);
};

/* ---------------- s40, s41 ---------------- */
/** maskot di tepi alas jangkar: ekspresi dan goyang badan (pose baru belum disetujui) */
const MaskotAlas: React.FC<{ expr: "confused" | "calm" | "happy" | "idea"; angkat?: number; angguk?: number }> = ({ expr, angkat = 0, angguk = 0 }) => {
  const { t, vertical, cam } = useShot();
  const g = geo(vertical), S: V2 = [g.cx, g.y - 40], z = g.s, dy = g.y + g.h + 60 * z, mx = vertical ? g.cx - g.w * 0.42 : g.cx - g.w * 0.52, ms = vertical ? 0.5 : 0.85;
  const miring = Math.sin(t * 0.9) * 3 - 6, bahu = Math.sin(clamp(angkat) * Math.PI) * 0.06, ang = Math.sin(clamp(angguk) * Math.PI * 2) * 4;
  return (<Panggung S={S} t={t} cam={cam} vertical={vertical}>
    <Irisan cx={g.cx} cy={g.cy} s={z} S={S} t={t} radang={0.8} cincin={1} jam={2} />
    <g transform={`translate(${f(mx)} ${f(dy + 30 * z + ang)}) rotate(${f(miring)}) scale(1 ${f(1 + bahu)}) translate(${f(-mx)} ${f(-(dy + 30 * z))})`}>
      <Aksolotl x={mx} y={dy + 30 * z} s={ms} t={t} expr={expr} />
    </g>
  </Panggung>);
};
const S40a: React.FC = () => <MaskotAlas expr="calm" />;
const S40b: React.FC = () => { const { t } = useShot(); return <MaskotAlas expr="confused" angkat={seg(t, 0.3, 1.3)} />; };
const S40c: React.FC = () => {
  const { t, vertical } = useShot();
  const P = DuaPanel(vertical);
  return (<Frame vignette={0.35}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#0a0420" />
    <Panel x={P.a[0]} y={P.a[1]} w={P.a[2]} h={P.a[3]}><PanelKulit t={t} nanah={0} bersih /></Panel>
    <Panel x={P.b[0]} y={P.b[1]} w={P.b[2]} h={P.b[3]}><PanelKulit t={t} nanah={0} bersih hangus={0.4 + 0.6 * seg(t, 0.2, 2.5)} /></Panel>
  </Frame>);
};
const S40d: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const al = W(word, "alarm", 1.6), S: V2 = vertical ? [1100, 300] : [1300, 300], src: V2 = vertical ? [1080, 360] : [1300, 360], lebar = mix(1, 1.5, seg(t, 0.3, al + 0.5));
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} tebing={false} vena={1300}>
    <Jejak src={src} ke={vertical ? [760, 760] : [420, 780]} t={t} p={seg(t, 0, al)} c="#3ed6c4" c2="#7af0e0" />
    {/* goresan bersih di atas, tanpa bakteri */}
    <path d={`M${src[0] - 200} 170Q${src[0]} 210 ${src[0] + 200} 160`} stroke="#ff6a5a" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.7} />
    <Venula p={[[-300, 760], [500, 700], [1200, 740], [2300, 690]]} w={110} t={t} lebar={lebar} />
    {Array.from({ length: 4 }, (_, i) => { const u = seg(t, 0.4 + i * 0.4, Math.max(2, dur) + i * 0.2); return <PutihLain key={i} x={mix((vertical ? 760 : 400) + i * (vertical ? 90 : 230), src[0] - 160 + i * 40, u * 0.6)} y={mix(720, 480, u)} r={vertical ? 50 : 64} S={S} t={t} seed={i + 120} nyala={0.5} />; })}
  </Dermis>);
};
const S41a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = vertical ? [1080, 320] : [1440, 380], pos: V2[] = vertical ? [[860, 420], [1060, 640]] : [[760, 360], [1080, 640], [600, 720]];
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} tebing={!vertical}>
    <Staph x={S[0] - 40} y={S[1] + 40} r={vertical ? 13 : 16} n={14} S={S} t={t} seed={5} />
    {pos.map(([x, y], i) => { const r = vertical ? 90 : 120, ph = (t * 0.9 + i * 0.37) % 1, tutup = seg(ph, 0.3, 0.6);
      return <g key={i}><Telan x={x} y={y} r={r} S={S} t={t} arah={0} maju={Math.sin(clamp(ph * 1.3) * Math.PI * 0.5)} tutup={tutup} seed={i + 3} rim={i === 0}
        dalam={<><Gelembung x={mix(r * 1.18, r * 0.4, seg(ph, 0.6, 1))} y={0} r={r * 0.2} t={t} S={[S[0] - x, S[1] - y]} /><Gelembung x={-r * 0.2} y={-r * 0.35} r={r * 0.18} t={t} S={[S[0] - x, S[1] - y]} isi={0.5} /></>} />
        {ph < 0.5 && <Staph x={x + r * 1.18} y={y} r={r * 0.11} n={1} S={S} t={t} seed={i} />}</g>; })}
  </Dermis>);
};
const S41b: React.FC = () => {
  const { t, word, vertical } = useShot();
  const pr = W(word, "price", 1.4), S: V2 = [960, 200];
  const pn = vertical ? [700, 90, 520, 430] : [760, 120, 1040, 800];
  return (<Palet p={LANGIT_JARINGAN}><Frame vignette={0.5}>
    <Langit S={S} t={t} kuat={0.5} />
    <Panel x={pn[0]} y={pn[1]} w={pn[2]} h={pn[3]}><PanelKulit t={t} nanah={0} bersih={false} hangus={0.6} nTelan={2} /></Panel>
    <g transform={`translate(0 ${f(Math.sin(clamp(seg(t, pr - 0.4, pr + 0.4)) * Math.PI * 2) * 10)})`}>
      <Aksolotl x={vertical ? 960 : 420} y={vertical ? 700 : 940} s={vertical ? 0.42 : 0.85} t={t} expr="happy" />
    </g>
    <Gelap S={S} o={0.35} />
  </Frame></Palet>);
};

/* ---------------- s42 ---------------- */
/** tepi kulit yang tumbuh menutup luka: lapisan dermis, sel epidermis berderet, lapisan tanduk; ujung membulat ke arah celah */
const TepiKulit: React.FC<{ dari: number; ke: number; kiri: boolean; t: number }> = ({ dari, ke, kiri, t }) => {
  const a = Math.min(dari, ke), b = Math.max(dari, ke), y0 = 130, ujung = kiri ? b : a, arah = kiri ? 1 : -1;
  const bentuk = (atas: number, bawah: number, m: number) => kiri
    ? `M${a} ${atas}L${f(b - m)} ${atas}Q${b} ${atas} ${b} ${f((atas + bawah) / 2)}Q${b} ${bawah} ${f(b - m * 1.6)} ${bawah}L${a} ${bawah}Z`
    : `M${b} ${atas}L${f(a + m)} ${atas}Q${a} ${atas} ${a} ${f((atas + bawah) / 2)}Q${a} ${bawah} ${f(a + m * 1.6)} ${bawah}L${b} ${bawah}Z`;
  const n = Math.max(0, Math.floor((b - a - 40) / 56));
  return (<g>
    <path d={bentuk(y0 + 18, y0 + 214, 70)} fill="#2a0a2a" opacity={0.35} transform="translate(0 16)" />
    <path d={bentuk(y0 + 120, y0 + 214, 60)} fill="#b8607a" />
    <path d={bentuk(y0 + 30, y0 + 150, 56)} fill="#f0b0a0" />
    {[0, 1].map((r) => Array.from({ length: n }, (_, i) => { const cx = kiri ? ujung - 60 - i * 56 - r * 28 : ujung + 60 + i * 56 + r * 28; return <ellipse key={`${r}-${i}`} cx={cx} cy={y0 + 70 + r * 44} rx={24} ry={17} fill="#f8c8b8" stroke="#c88078" strokeWidth={3} />; }))}
    <path d={bentuk(y0, y0 + 40, 30)} fill="#fff0e4" />
    <path d={bentuk(y0, y0 + 14, 16)} fill="#ffffff" opacity={0.6} />
    <Cahaya x={ujung + arah * 10} y={y0 + 100} r={90} c="#ffd0c0" o={0.35 + 0.1 * Math.sin(t * 2)} />
  </g>);
};
const S42a: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const da = W(word, "Days", 0.4), wa = W(word, "wave", 1.4), S: V2 = vertical ? [1100, 200] : [1300, 200], tutup = seg(t, 0.4, Math.max(2, dur), Easing.inOut(Easing.cubic)), serat = seg(t, 0.3, Math.max(2, dur));
  const tepiL = mix(vertical ? 760 : 420, 950, tutup), tepiR = mix(vertical ? 1160 : 1500, 970, tutup);
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} tebing={false}
    depan={<g><circle cx={vertical ? 1150 : 1660} cy={vertical ? 300 : 360} r={110} fill="#0a0420" opacity={0.7} /><CincinWaktu cx={vertical ? 1150 : 1660} cy={vertical ? 300 : 360} rx={80} ry={80} p={mix(2.2, 2.85, seg(t, da - 0.3, Math.max(da + 1.5, dur)))} t={t} s={0.75} /></g>}>
    {/* kulit baru menutup celah dari dua tepi */}
    <TepiKulit dari={-300} ke={tepiL} kiri t={t} />
    <TepiKulit dari={2400} ke={tepiR} kiri={false} t={t} />
    {/* sel pembangun menarik serat baru di bawah kulit */}
    {[[vertical ? 860 : 700, 360, 10], [vertical ? 1060 : 1150, 420, -8], [vertical ? 940 : 920, 560, 4]].map(([x, y, a], i) => <Fibroblas key={i} x={x} y={y} r={vertical ? 46 : 62} a={a} t={t} serat={serat} S={S} />)}
    {/* gelombang kedua makrofag membersihkan sisa */}
    <Makrofag x={vertical ? 820 : 520} y={700} r={vertical ? 90 : 120} S={S} t={t} nyala={0.6 + 0.3 * seg(t, wa - 0.5, wa + 0.3)} />
    <Makrofag x={vertical ? 1100 : 1400} y={680} r={vertical ? 80 : 105} S={S} t={t} seed={8} nyala={0.5} />
    {Array.from({ length: 4 }, (_, i) => { const u = seg(t, 0.5 + i * 0.6, 1.5 + i * 0.6), px = (vertical ? 900 : 760) + i * (vertical ? 40 : 90), py = 720; return u < 1 ? <g key={i} opacity={1 - u}><Paket x={mix(px, vertical ? 820 : 520, u)} y={py} r={vertical ? 22 : 30} S={S} t={t} p={1} /></g> : null; })}
  </Dermis>);
};
const S42b: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const fa = W(word, "fades", 1.4), dingin = seg(t, 0.2, Math.max(fa + 0.8, dur), Easing.inOut(Easing.cubic)), S: V2 = [1050, 160], { D, jr } = titikJari(vertical);
  return (<LuarJari S={S} t={t} cam={cam} vertical={vertical}>
    <JariSerpih t={t} vertical={vertical} S={S} merah={mix(0.8, 0, dingin)} tampak={mix(0.4, 0, dingin)} />
    <Cahaya x={D[0]} y={D[1]} r={jr * 0.95} c="#ff3a2a" o={0.75 * (1 - dingin)} />
    <TitikNanah x={D[0]} y={D[1]} r={jr * 0.15} p={1 - dingin} />
    <ellipse cx={D[0]} cy={D[1]} rx={jr * 0.08} ry={jr * 0.05} fill="#ffd8c8" opacity={0.6 * dingin} />
  </LuarJari>);
};

/* ---------------- s43 ---------------- */
type Tahap43 = "putar" | "menit" | "jam" | "jejak" | "nanah" | "hari";
const S43 = (tahap: Tahap43): React.FC => () => {
  const { t, dur, vertical, cam } = useShot();
  const g = geo(vertical), S: V2 = [g.cx, g.y - 40], z = g.s, E = g.E, u = seg(t, 0.1, Math.max(1, dur - 0.2));
  const jam = { putar: mix(3, 0, u), menit: 0, jam: 1, jejak: 1.5, nanah: 2, hari: mix(2.4, 3, u) }[tahap];
  const radang = { putar: mix(0.2, 0.4, u), menit: 0.3, jam: 0.6, jejak: 0.8, nanah: 1, hari: mix(0.8, 0.1, u) }[tahap];
  const jalan = g.vena[0], pos = (q: number): V2 => { const n = jalan.length - 1, qq = Math.min(n - 1e-6, Math.max(0, q) * n), i = Math.floor(qq), r = qq - i; return [jalan[i][0] + (jalan[i + 1][0] - jalan[i][0]) * r, jalan[i][1] + (jalan[i + 1][1] - jalan[i][1]) * r]; };
  return (<Panggung S={S} t={t} cam={cam} vertical={vertical}>
    <Irisan cx={g.cx} cy={g.cy} s={z} S={S} t={t} radang={radang} cincin={1} jam={jam}>
      {tahap === "menit" && <g>
        {Array.from({ length: Math.round(6 * u) }, (_, i) => <Trombosit key={i} x={E[0] + 10 * z + (i % 3) * 12 * z} y={E[1] + 40 * z + Math.floor(i / 3) * 10 * z} r={9 * z} S={S} t={t} seed={i} />)}
        {[0, 1].map((i) => { const v = ((t * 0.6 + i * 0.5) % 1); return <circle key={i} cx={E[0]} cy={E[1] + 50 * z} r={(30 + v * 160) * z} fill="none" stroke="#7af0e0" strokeWidth={11 * z} opacity={1 - v} />; })}
        <Cahaya x={E[0]} y={E[1] + 50 * z} r={150 * z} c="#3ed6c4" o={0.7} />
      </g>}
      {tahap === "jam" && Array.from({ length: 6 }, (_, i) => { const q = 0.5 + i * 0.06, [px, py] = pos(q), keluar = seg(u, i * 0.12, i * 0.12 + 0.4); return <Neutrofil key={i} x={px} y={py - keluar * 50 * z} r={14 * z} S={S} t={t} seed={i + 3} lobus={3} nyala={0.7} rim={i === 2} />; })}
      {tahap === "jejak" && <g>
        {Array.from({ length: 7 }, (_, i) => { const [px, py] = pos(0.55 + i * 0.04), v = seg(u, i * 0.08, 0.6 + i * 0.05); return <Neutrofil key={i} x={mix(px, E[0] - (20 - i * 8) * z, v)} y={mix(py - 40 * z, E[1] + (90 + (i % 3) * 20) * z, v)} r={13 * z} S={S} t={t} seed={i + 3} lobus={3} nyala={0.8} />; })}
        <g opacity={Math.sin(seg(u, 0.6, 1) * Math.PI)}><Jaring C={[E[0] + 40 * z, E[1] + 110 * z]} buka={1} t={t} panjang={70 * z} n={8} /></g>
      </g>}
      {tahap === "nanah" && <g><ellipse cx={E[0] - 10 * z} cy={E[1] + 100 * z} rx={86 * z * (0.3 + 0.7 * u)} ry={58 * z * (0.3 + 0.7 * u)} fill="#e0443a" opacity={0.35} /><Nanah x={E[0] - 10 * z} y={E[1] + 100 * z} rx={70 * z} ry={45 * z} t={t} p={0.3 + 0.7 * u} S={S} sc={0.22 * z} /></g>}
      {tahap === "hari" && <g>
        {u < 0.95 && <Nanah x={E[0] - 10 * z} y={E[1] + 100 * z} rx={70 * z} ry={45 * z} t={t} p={1 - u} S={S} sc={0.22 * z} />}
        <Cahaya x={E[0]} y={E[1] + 100 * z} r={g.w * 0.3} c="#3ed6c4" o={0.8 * u} />
        {[[-60, 110], [70, 140]].map(([dx, dy], i) => <Makrofag key={i} x={E[0] + dx * z} y={E[1] + dy * z} r={28 * z} S={S} t={t} seed={i + 5} nyala={0.5} />)}
      </g>}
    </Irisan>
  </Panggung>);
};

/* ---------------- s44 ---------------- */
const S44a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1050, 160], { D, jr } = titikJari(vertical);
  return (<LuarJari S={S} t={t} cam={cam} vertical={vertical}>
    <JariSerpih t={t} vertical={vertical} S={S} merah={0.6} />
    <TitikNanah x={D[0]} y={D[1]} r={jr * 0.15} p={1} />
  </LuarJari>);
};
const S44b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const sq = W(word, "squeezed", 1), celah = vertical ? 1000 : 1080, nyala = 0.5 + 0.5 * seg(t, sq - 0.4, sq + 0.4), S: V2 = [1300, 300], dd = vertical ? 600 : 790;
  return (<DalamVenula S={S} t={t} cam={cam} vertical={vertical} serpih nyala={0.3} celahX={celah} buka={2} dinding={dd}>
    <Cahaya x={celah} y={dd} r={180} c="#ffe24a" o={0.5 * nyala} />
    <path d={`M${celah} ${dd - 59}L${celah} ${dd + 55}`} stroke="#ffe24a" strokeWidth={8} strokeLinecap="round" opacity={0.9 * nyala} />
    <path d={`M${celah} ${dd - 59}L${celah} ${dd + 55}`} stroke="#fff8d0" strokeWidth={3} strokeLinecap="round" />
    {(() => { const u = seg(t, sq - 1, sq + 1.2, Easing.inOut(Easing.cubic)), cy = mix(dd - 90, dd + 110, u), pinch = Math.sin(u * Math.PI); return <g transform={`translate(${celah} ${f(cy)}) scale(${f(1 - 0.45 * pinch)} ${f(1 + 0.35 * pinch)}) translate(${-celah} ${f(-cy)})`}><Neutrofil x={celah} y={cy} r={vertical ? 62 : 70} S={S} t={t} rim nyala={0.8} /></g>; })()}
  </DalamVenula>);
};

/* ---------------- s45 ---------------- */
const S45: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const ma = W(word, "macrophage", 0.8), buka = seg(t, ma - 0.3, ma + 0.8, Easing.out(Easing.back(1.4))), S: V2 = vertical ? [960, 300] : [960, 280];
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} tebing={!vertical}
    depan={<g transform={`translate(0 ${f(Math.sin(t * 2) * 4)})`}><Aksolotl x={vertical ? 780 : 380} y={vertical ? 720 : 1010} s={vertical ? 0.38 : 0.75} t={t} expr="idea" prop="kaca" /></g>}>
    <Makrofag x={vertical ? 1030 : 1000} y={vertical ? 420 : 500} r={(vertical ? 160 : 250) * (0.92 + 0.08 * buka)} S={S} t={t} raih={0.4 * buka} nyala={0.7 + 0.3 * buka} />
  </Dermis>);
};

/* ---------------- ekspor ---------------- */
export const k4 = {
  s35: [
    shot(S35a, k({ focus: 1000 }, [{ at: 0, x: 960, y: 560, z: 1.0 }, { at: "akhir", x: 1040, y: 540, z: 1.1 }])),
    shot(S35b, k({ labels: { "WAVE AFTER WAVE": L(560, 170), "THEY DIE": L(560, 260) }, focus: 900 }, [{ at: 0, x: 960, y: 560, z: 1.02 }, { at: "akhir", x: 1100, y: 540, z: 1.1 }])),
  ],
  s36: [
    shot(S36a, k({ labels: { NEUTROPHILS: L(480, 140), TISSUE: L(960, 140), BACTERIA: L(1440, 140) }, focus: 960 }, [{ at: 0, x: 760, y: 560, z: 1.14 }, { at: "akhir", x: 1160, y: 560, z: 1.14 }])),
    shot(S36b, k({ labels: { PUS: L(560, 170) }, focus: 900 }, [{ at: 0, x: 880, y: 520, z: 1.5 }, { at: "pus", x: 880, y: 500, z: 1.12 }, { at: "akhir", x: 880, y: 500, z: 1.08 }])),
    shot(S36c, { labels: { "BACTERIA GET IN": L(1430, 110) }, drift: false, focus: 960 }),
  ],
  s37: [
    shot(S37a, { labels: { "YOUR OWN CELLS": L(1430, 110) }, drift: false, focus: 960 }),
    shot(S37b, k({ focus: 900 }, [{ at: 0, x: 880, y: 500, z: 1.1 }, { at: "akhir", x: 860, y: 480, z: 1.3 }])),
    shot(S37c, k({ labels: { "GREEN ENZYME": L(560, 170) }, focus: 920 }, [{ at: 0, x: 900, y: 560, z: 0.9 }, { at: "enzyme", x: 940, y: 580, z: 1.12 }, { at: "akhir", x: 960, y: 580, z: 1.2 }])),
  ],
  s38: [shot(S38, k({ labels: { CAPSULE: L(560, 140) }, focus: 960 }, [{ at: 0, x: 960, y: 560, z: 1.12 }, { at: "akhir", x: 960, y: 560, z: 1.0 }]))],
  s39: [
    shot(S39a, k({ focus: 1000 }, [{ at: 0, x: 960, y: 580, z: 1.0 }, { at: "akhir", x: 1060, y: 480, z: 1.16 }])),
    shot(S39b, k({ labels: { SHALLOW: L(560, 220) }, focus: 900 }, [{ at: 0, x: 900, y: 520, z: 1.1 }, { at: "akhir", x: 900, y: 440, z: 1.32 }])),
    shot(S39c, { labels: { "NOT FOUND": L(560, 140) }, drift: false, focus: 960 }),
  ],
  s40: [
    shot(S40a, k({ focus: 820 }, [{ at: 0, x: 900, y: 600, z: 1.04 }, { at: "akhir", x: 860, y: 620, z: 1.1 }])),
    shot(S40b, k({ focus: 820 }, [{ at: 0, x: 860, y: 620, z: 1.1 }, { at: "akhir", x: 840, y: 640, z: 1.14 }])),
    shot(S40c, { labels: { "CLEAN WOUNDS": L(490, 110) }, drift: false, focus: 960 }),
    shot(S40d, k({ labels: { "FULL ALARM": L(560, 300) }, focus: 1000 }, [{ at: 0, x: 960, y: 560, z: 1.0 }, { at: "akhir", x: 1000, y: 540, z: 1.08 }])),
  ],
  s41: [
    shot(S41a, k({ labels: { "BACTERIA GET IN": L(560, 140) }, focus: 960 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 960, y: 540, z: 1.08 }])),
    shot(S41b, { labels: { "FAIR PRICE": L(1280, 990) }, drift: false, focus: 960 }),
  ],
  s42: [
    shot(S42a, k({ labels: { "DAYS LATER": L(560, 300), "SECOND WAVE": L(560, 390) }, focus: 960 }, [{ at: 0, x: 960, y: 520, z: 1.0 }, { at: "akhir", x: 960, y: 500, z: 1.06 }])),
    shot(S42b, k({ labels: { "REDNESS FADES": L(560, 170) }, focus: 900 }, [{ at: 0, x: 880, y: 500, z: 1.2 }, { at: "akhir", x: 880, y: 520, z: 1.08 }])),
  ],
  s43: [
    shot(S43("putar"), k({ labels: { "THE CLOCK": L(960, 120) }, focus: 960 }, [{ at: 0, x: 960, y: 560, z: 1.0 }, { at: "akhir", x: 960, y: 580, z: 1.02 }])),
    shot(S43("menit"), k({ labels: { "MINUTE 0": L(960, 120) }, focus: 1040 }, [{ at: 0, x: 1000, y: 540, z: 1.08 }, { at: "akhir", x: 1040, y: 520, z: 1.16 }])),
    shot(S43("jam"), k({ labels: { "FIRST HOURS": L(960, 120) }, focus: 1000 }, [{ at: 0, x: 1000, y: 540, z: 1.12 }, { at: "akhir", x: 1020, y: 520, z: 1.16 }])),
    shot(S43("jejak"), k({ labels: { TRAIL: L(960, 120) }, focus: 1040 }, [{ at: 0, x: 1020, y: 520, z: 1.16 }, { at: "akhir", x: 1040, y: 500, z: 1.2 }])),
    shot(S43("nanah"), k({ labels: { PUS: L(960, 120) }, focus: 1040 }, [{ at: 0, x: 1040, y: 500, z: 1.18 }, { at: "akhir", x: 1040, y: 500, z: 1.2 }])),
    shot(S43("hari"), k({ labels: { "DAYS LATER": L(960, 120) }, focus: 1000 }, [{ at: 0, x: 1040, y: 520, z: 1.16 }, { at: "akhir", x: 960, y: 560, z: 1.0 }])),
  ],
  s44: [
    shot(S44a, k({ labels: { "WHITE DOT": L(560, 170) }, focus: 900 }, [{ at: 0, x: 960, y: 520, z: 1.1 }, { at: "akhir", x: 880, y: 500, z: 1.3 }])),
    shot(S44b, k({ labels: { "SQUEEZED OUT": L(560, 260) }, focus: 1060 }, [{ at: 0, x: 1020, y: 620, z: 1.16 }, { at: "akhir", x: 1060, y: 660, z: 1.1 }])),
  ],
  s45: [shot(S45, k({ labels: { MACROPHAGE: L(960, 120) }, focus: 960 }, [{ at: 0, x: 1000, y: 520, z: 1.16 }, { at: "akhir", x: 960, y: 560, z: 1.0 }]))],
};

// T07 siklus 003: adegan di dalam dinding bilik kiri (E2) dan pembuluh (E7): s15-s18, s20, s23, s24, s26, s29, s31, s33-s35, s38, s41, s42.
import React from "react";
import { Easing } from "remotion";
import { Debu, Frame, Lapis, R, mix, seg, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Aksolotl } from "@r3/cast/T07";
import { Gelap, Palet, type PaletLangit } from "../../001-sel-darah-merah/parts/sinema";
import { gumpal as gp } from "../../001-sel-darah-merah/parts/dunia";
import { ABU, BingkaiSel, Buram, Butir, Cahaya, IntiSel, KARBON, Kapiler, LAHIR, LANGIT_OTOT, LANGIT_PLUM, Langit, LatarJauh, OTOT, Organ, Pendukung, RIM, SelOtot, bulat, denyut, pudar, sabit, type PropSel, type Warna } from "./jantung";
import { Eritrosit } from "../../001-sel-darah-merah/parts/biologi";
import { Aula, Laut, Perahu, atau, posAula } from "./hero";

const f = (n: number) => n.toFixed(1);
export const PROTAGONIS: Warna = ["#4a0a28", "#c02c52", "#ff6a72", "#ffd0c0"];
export const AMBER: Warna = LAHIR;
export const TOSKA: Warna = KARBON;
const KELABU: Warna = ["#221a30", "#3e3450", "#665a74", "#a89cb4"];

/* ============================== RUANG DAN JARING ============================== */
export const Ruang: React.FC<{ t: number; cam: any; vertical: boolean; S?: V2; a?: number; peras?: number; palet?: PaletLangit; bingkai?: boolean; latar?: boolean; children: React.ReactNode; depan?: React.ReactNode }> = ({ t, cam, vertical, S: S0, a = -20, peras = 0, palet = LANGIT_OTOT, bingkai = true, latar = true, children, depan }) => {
  const S: V2 = S0 ?? [vertical ? 1120 : 1490, 230];
  return (
    <Palet p={palet}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.8} /></Lapis>
        {latar && <Lapis cam={cam} d={0.4}><LatarJauh S={S} t={t} a={vertical ? -62 : a} peras={peras} /></Lapis>}
        <Lapis cam={cam} d={0.65}><Butir S={S} n={vertical ? 18 : 30} seed={8} t={t} r={[2, 6]} /></Lapis>
        <Lapis cam={cam} d={1}>{children}</Lapis>
        <Lapis cam={cam} d={1.2}><Debu t={t} x={S[0]} y={S[1]} n={vertical ? 12 : 20} arah={150} sebar={50} warna="#ffd890" /></Lapis>
        {bingkai && <Lapis cam={cam} d={1.45}><BingkaiSel t={t} a={a} vertical={vertical} /></Lapis>}
        {depan}
        <Gelap S={S} o={0.55} />
      </Frame>
    </Palet>);
};

export type Ubah = Partial<PropSel> & { sembunyi?: boolean };
/** anyaman tengah dengan kendali per sel: baris -1..1, kolom -2..2. (0,0) = protagonis. kapiler di dua celah. */
export const Jaring: React.FC<{ t: number; S: V2; vertical: boolean; L?: number; a?: number; cx?: number; cy?: number; peras?: number; sel?: (b: number, i: number) => Ubah | void; kapiler?: boolean; rim?: boolean; atas?: React.ReactNode }> = ({ t, S, vertical, L: L0, a: a0, cx: cx0, cy: cy0, peras = 0, sel, kapiler = true, rim = true, atas }) => {
  const a = a0 ?? (vertical ? -62 : -20), cx = cx0 ?? (vertical ? 940 : 880), cy = cy0 ?? 520, L = L0 ?? (vertical ? 440 : 520);
  const ar = (-a * Math.PI) / 180, Sl: V2 = [(S[0] - cx) * Math.cos(ar) - (S[1] - cy) * Math.sin(ar), (S[0] - cx) * Math.sin(ar) + (S[1] - cy) * Math.cos(ar)];
  const off = [0.45, 0, 0.62];
  return (<g transform={`translate(${f(cx)} ${f(cy)}) rotate(${a})`}>
    {kapiler && [-0.34, 0.34].map((v, k) => <Kapiler key={v} y={v * L * 1.02} x0={-1500} x1={1500} h={L * 0.11} S={Sl} t={t + k} jepit={peras * 0.4} xj={0} lebarJepit={L} />)}
    {[-2, 2, -1, 1, 0].map((b) => [-3, -2, -1, 0, 1, 2, 3].map((i) => {
      const u: Ubah = (sel && sel(b, i)) || {}; if (u.sembunyi) return null;
      const p = u.peras ?? peras, x = (i + (off[b + 1] ?? 0.25)) * L * (1 - 0.14 * peras), y = b * L * 0.66, utama = b === 0 && i === 0;
      if (Math.abs(x) > 1600) return null;
      return <SelOtot key={`${b}:${i}`} L={L} S={Sl} t={t} seed={b * 11 + i + 30} haze={utama ? 0 : Math.abs(b) === 2 ? 0.55 : 0.3} rim={utama && rim} w={utama && rim ? PROTAGONIS : OTOT} {...u} x={x + (u.x ?? 0)} y={y + (u.y ?? 0)} peras={p} />;
    }))}
    {atas}
  </g>);
};
/** posisi layar sel (b,i) di Jaring bawaan */
export const posSel = (b: number, i: number, vertical: boolean, L = vertical ? 440 : 520, a = vertical ? -62 : -20, cx = vertical ? 940 : 880, cy = 520): V2 => {
  const off = [0.45, 0, 0.62], x = (i + (off[b + 1] ?? 0.25)) * L, y = b * L * 0.66, r = (a * Math.PI) / 180;
  return [cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)];
};

/** lapangan 100 sel (alat hitung): 10 x 10 dalam perspektif. warna(i) per sel, i = baris*10+kolom */
export const Lapangan: React.FC<{ t: number; S: V2; vertical: boolean; warna: (i: number) => { w: Warna; nyala?: number; skala?: number }; peras?: number }> = ({ t, S, vertical, warna, peras = 0 }) => {
  const cx = vertical ? 940 : 960, y0 = vertical ? 330 : 250;
  return (<g>
    <Buram b={20} o={0.75}><path d={`M${cx - (vertical ? 280 : 560)} ${y0 - 40}L${cx + (vertical ? 280 : 560)} ${y0 - 40}L${cx + (vertical ? 350 : 760)} ${y0 + 600}L${cx - (vertical ? 350 : 760)} ${y0 + 600}Z`} fill="#1a0d3d" /></Buram>
    {Array.from({ length: 100 }, (_, i) => {
      const b = Math.floor(i / 10), k = i % 10, q = 0.76 + b * 0.052, lebar = (vertical ? 60 : 124) * q;
      const x = cx + (k - 4.5 + (b % 2) * 0.12) * lebar, y = y0 + b * 52 + b * b * 1.5;
      const c = warna(i), L = lebar * 0.98 * (c.skala ?? 1), dn = denyut(t, 1.2, -k * 0.03) * peras;
      return <g key={i}>
        {(c.nyala ?? 0) > 0 && <Cahaya x={x} y={y} r={L * 0.8} c={c.w[2]} o={0.8 * (c.nyala ?? 0)} />}
        <SelOtot x={x} y={y} L={L} a={-20} S={S} t={t} w={c.w} peras={dn} lurik={0.35} haze={0.001} seed={i} />
      </g>;
    })}
  </g>);
};

/** inti besar dengan untai DNA; toska 0..1 = butir karbon bom menyala satu per satu; kedip untuk untai abu */
export const IntiBesar: React.FC<{ x: number; y: number; rx: number; ry: number; S: V2; t: number; toska?: number; kedip?: number }> = ({ x, y, rx, ry, S, t, toska = 0, kedip = 1 }) => {
  const pt = (q: number, g: number): V2 => [x - rx * 0.8 + q * rx * 1.6, y + Math.sin(q * Math.PI * 3.6 + t * 0.5 + g) * ry * 0.46 * (0.4 + 0.6 * Math.sin(q * Math.PI))];
  const jalur = (g: number) => "M" + Array.from({ length: 61 }, (_, i) => pt(i / 60, g).map(f).join(" ")).join("L");
  const pilih = [3, 10, 16, 24, 7, 19];
  return (<g>
    <Cahaya x={x} y={y} r={rx * 1.7} c="#8a6aff" o={0.4} />
    <Organ d={gp(x, y, rx, ry, 12, 0.025, 14, t * 0.4)} x={x} y={y} r={ry} w={["#10043a", "#261064", "#42248e", "#a890f0"]} S={S} terang>
      {Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 22) * 0.9; return <path key={i} d={gp(x + Math.cos(a) * q * rx, y + Math.sin(a) * q * ry, rx * 0.09, ry * 0.1, i + 40, 0.22, 7)} fill="#1c0a54" opacity={0.6} />; })}
      <g opacity={kedip}>
        <path d={jalur(0)} stroke="#9c8cc0" strokeWidth={ry * 0.055} fill="none" strokeLinecap="round" />
        <path d={jalur(2.4)} stroke="#6a5c8c" strokeWidth={ry * 0.055} fill="none" strokeLinecap="round" />
        {Array.from({ length: 28 }, (_, i) => { const [a, b] = pt((i + 0.5) / 28, i % 2 ? 2.4 : 0), k = pilih.indexOf(i), p = k < 0 ? 0 : Math.min(1, Math.max(0, toska * 7 - k));
          return <g key={i}><circle cx={a} cy={b} r={ry * 0.07} fill={ABU[3]} /><circle cx={a - ry * 0.02} cy={b - ry * 0.025} r={ry * 0.022} fill="#ffffff" opacity={0.6} />
            {p > 0 && <g><Cahaya x={a} y={b} r={ry * 0.36 * p} c={KARBON[2]} o={0.95} /><circle cx={a} cy={b} r={ry * 0.095 * Easing.out(Easing.back(2.4))(p)} fill={KARBON[2]} /><circle cx={a - ry * 0.025} cy={b - ry * 0.03} r={ry * 0.028} fill="#ffffff" /></g>}</g>; })}
      </g>
    </Organ>
    <path d={sabit(x, y, rx * 0.88, ry * 0.84, -150, -92, 0.05)} fill="#e8d8ff" opacity={0.8} />
  </g>);
};

/* ---------------- s15 ---------------- */
export const S15a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("bomb"), 1.8), S: V2 = [vertical ? 1120 : 1450, 200];
  const kedip = t < w - 0.3 ? 0.75 + 0.25 * Math.sign(Math.sin(t * 17)) * (Math.sin(t * 3) > 0.3 ? 1 : 0) : 1;
  return <Ruang t={t} cam={cam} vertical={vertical} palet={LANGIT_PLUM} S={S}><IntiBesar x={940} y={540} rx={vertical ? 300 : 530} ry={vertical ? 260 : 320} S={S} t={t} kedip={kedip} toska={seg(t, w - 0.15, w + 1.4)} /></Ruang>;
};
export const S15b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("after"), 1.2), S: V2 = [vertical ? 1120 : 1490, 230], p = denyut(t);
  const baru: Record<string, number> = { "0:1": 0, "-1:0": 0.25, "1:-1": 0.5 };
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p}><Jaring t={t} S={S} vertical={vertical} peras={p} rim={false} sel={(b, i) => { const d = baru[`${b}:${i}`]; if (d === undefined) return; const q = seg(t, w - 0.5 + d, w + 0.1 + d); return q > 0 ? { w: pudar(OTOT, "#2fc8b4", q) as Warna, haze: 0, rim: false } : { haze: 0 }; }} /></Ruang>;
};

/* ---------------- s16 ---------------- */
export const S16: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wr = atau(word("replaced"), 1.4), wp = atau(word("percent"), 4.4), ke = seg(t, wp - 1.7, wp - 1.0, Easing.inOut(Easing.sin));
  const S: V2 = [vertical ? 1120 : 1490, 200], p = denyut(t), muncul = seg(t, wr - 0.5, wr + 0.3, Easing.out(Easing.back(1.4)));
  const P = posSel(0, 1, vertical);
  const balik = seg(t, wp - 0.1, wp + 0.6);
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p} palet={ke > 0.5 ? LANGIT_PLUM : LANGIT_OTOT} latar={true}>
    {ke < 1 && <g opacity={1 - ke}><Jaring t={t} S={S} vertical={vertical} peras={p} rim={false} sel={(b, i) => (b === 0 && i === 1 ? (muncul <= 0 ? { sembunyi: true } : { w: pudar(AMBER, "#2fc8b4", 0.55) as Warna, haze: 0, L: (vertical ? 440 : 520) * muncul }) : { w: pudar(OTOT, "#f0a040", 0.42) as Warna })} />
      {muncul > 0 && Array.from({ length: 14 }, (_, i) => { const x = P[0] + (R(i, 5) - 0.5) * 360, y = P[1] + (R(i, 6) - 0.5) * 200 - Math.sin(t * 2 + i) * 8; return <g key={i} opacity={muncul}><Cahaya x={x} y={y} r={30} c={KARBON[2]} o={0.9} /><circle cx={x} cy={y} r={6} fill={KARBON[3]} /></g>; })}
    </g>}
    {ke > 0 && <g opacity={ke} transform={`translate(960 540) scale(${f(1.14 - 0.14 * ke)}) translate(-960 -540)`}><Lapangan t={t} S={S} vertical={vertical} warna={(i) => (i === 54 ? { w: pudar(AMBER, "#2fc8b4", balik) as Warna, nyala: balik * 0.9, skala: 1 - 0.35 * Math.sin(balik * Math.PI) } : { w: AMBER })} /></g>}
  </Ruang>;
};

/* ---------------- s17 ---------------- */
const urut = (i: number) => (i * 37 + 11) % 100;
export const S17a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("sixty"), 2.6), isi = seg(t, 0.2, w + 0.5, Easing.inOut(Easing.sin)), n = Math.round(60 * isi), S: V2 = [vertical ? 1120 : 1490, 180];
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} palet={LANGIT_PLUM}>
    <Lapangan t={t} S={S} vertical={vertical} peras={0.5} warna={(i) => { const baris = Math.floor(i / 10), amber = i < 60; return amber ? (i < n ? { w: AMBER, nyala: i >= n - 6 && n < 60 ? 0.6 : 0 } : { w: KELABU }) : { w: isi >= 1 - 0.001 || baris < 0 ? TOSKA : (pudar(KELABU, "#13897f", seg(t, w, w + 0.8)) as Warna) }; }} />
    <g transform={`translate(${vertical ? 940 : 1640} ${vertical ? 230 : 150})`}><rect x={-150} y={-62} width={300} height={124} rx={26} fill="#1a0d3d" opacity={0.9} /><rect x={-138} y={-50} width={276} height={100} rx={18} fill="#f6d6a0" /><text x={0} y={22} textAnchor="middle" fontSize={64} fontWeight={900} fill="#4a1c08" fontFamily="inherit">{n}/100</text></g>
  </Ruang>;
};
export const S17b: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1120 : 1490, 230], p = denyut(t, 1.1), q = seg(t, 0, 1.4, Easing.out(Easing.cubic));
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p}><g transform={`translate(960 540) scale(${f(1.35 - 0.35 * q)}) translate(-960 -540)`}><Jaring t={t} S={S} vertical={vertical} peras={p} rim={false} sel={(b, i) => ((b * 7 + i * 3 + 21) % 5 < 3 ? { w: AMBER, haze: Math.abs(b) === 2 ? 0.5 : 0.12 } : { haze: 0.42 })} /></g></Ruang>;
};

/* ---------------- s18 ---------------- */
export const S18: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wr = atau(word("red"), 1.2), wm = atau(word("months"), 4.6), S: V2 = [vertical ? 1100 : 1360, 260], p = denyut(t);
  const geser = vertical ? 0 : seg(t, 0.2, wr + 0.8, Easing.inOut(Easing.sin)) * -120, keluar = seg(t, wm - 0.9, wm + 1.1, Easing.inOut(Easing.sin));
  const rx = vertical ? 1180 : 1500, ry = vertical ? 800 : 820;
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} latar={false} bingkai={false} palet={LANGIT_OTOT}>
    <g transform={`translate(${f(geser)} 0)`}>
      {/* kiri: sel otot jantung amber berdenyut */}
      <path d="M-500 -200L860 -200C960 220 900 760 1040 1300L-500 1300Z" fill="#2a0c34" />
      <g transform="rotate(-20 430 540)">{[-2, -1, 0, 1, 2].map((b) => [-1, 0, 1].map((i) => <SelOtot key={`${b}${i}`} x={430 + (i + (b % 2) * 0.45) * 420 * (1 - 0.14 * p) - (vertical ? -250 : 130)} y={540 + b * 262} L={420} S={[1300, 200]} t={t} w={AMBER} peras={p} haze={b === 0 && i === 0 ? 0 : 0.28} seed={b * 5 + i} />))}</g>
      {/* kanan: sungai sel darah merah di pembuluh */}
      <path d="M860 -200C960 220 900 760 1040 1300L2500 1300L2500 -200Z" fill="#5a0e30" />
      <path d="M980 -200C1090 260 1030 760 1180 1300L2240 1300C2060 760 2160 260 2020 -200Z" fill="#8a1c3a" />
      <Cahaya x={1520} y={300} r={560} c="#ffb060" o={0.65} />
      <path d="M860 -200C960 220 900 760 1040 1300L1180 1300C1030 760 1090 260 980 -200Z" fill="#c8506a" />
      <path d="M860 -200C960 220 900 760 1040 1300L1072 1300C934 760 992 220 892 -200Z" fill="#ffb09a" />
      {Array.from({ length: 26 }, (_, i) => { const jauh = i % 3 === 0, u = (R(i, 21) + t * (jauh ? 0.07 : 0.13)) % 1, x = (vertical ? 1080 : 1260) + R(i, 22) * (vertical ? 280 : 620) + u * 120, y = -160 + u * 1400, r = jauh ? 34 + R(i, 23) * 14 : 56 + R(i, 23) * 26;
        return <Eritrosit key={i} x={x} y={y} r={r} S={S} tilt={0.2 + R(i, 24) * 0.55} rot={R(i, 25) * 120 - 60 + t * 20 * (i % 2 ? 1 : -1)} t={t} seed={i} w={jauh ? ["#2a0618", "#7a1430", "#b4304a", "#e87a6a"] : undefined} />; })}
      {/* satu cakram tua yang pucat menyimpang ke cahaya daur ulang */}
      <g opacity={keluar}><Cahaya x={rx + 190} y={ry + 40} r={220} c="#c8b8ff" o={0.75} />
        <g transform={`translate(${rx + 190} ${ry + 40}) rotate(${f(t * 70)})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -104A104 104 0 0 1 84 -60L100 -76L98 -28L50 -30L68 -44A82 82 0 0 0 0 -82Z" fill="#d8ccff" opacity={0.85} />)}</g></g>
      <g opacity={1 - 0.75 * seg(t, wm + 0.5, wm + 1.4)}><Eritrosit x={mix(rx - 120, rx + 190, keluar)} y={mix(ry - 420, ry + 40, keluar)} r={mix(82, 50, keluar)} S={S} tilt={0.25} rot={keluar * 200} t={t} seed={99} w={["#4a2a3a", "#9a6068", "#d09a9a", "#f4d8d0"]} /></g>
    </g>
  </Ruang>;
};

/* ---------------- s20 ---------------- */
const ribu = (n: number) => Math.round(n).toLocaleString("en-US");
export const S20: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wd = atau(word("day"), 3.2), wb = atau(word("billion"), 6.2), S: V2 = [vertical ? 1120 : 1490, 220], p = denyut(t, 0.8);
  const dial = seg(t, wd - 1.2, wd - 0.4, Easing.out(Easing.back(1.3))), hari = seg(t, wd - 1.1, wd + 0.2, Easing.inOut(Easing.sin)), hidup = seg(t, wb - 1.4, wb + 0.2, Easing.inOut(Easing.sin));
  const angka = hidup > 0 ? mix(100800, 2960000000, hidup ** 2.4) : mix(1, 100800, hari ** 1.5);
  const dx = vertical ? 940 : 1380, dy = vertical ? 420 : 470, dr = vertical ? 170 : 220;
  const lx = vertical ? 690 : 220, lw = vertical ? 500 : 1480;
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p}>
    <Jaring t={t} S={S} vertical={vertical} peras={p} />
    {dial > 0 && <g transform={`translate(${dx} ${dy}) scale(${f(dial)})`}>
      <Cahaya x={0} y={0} r={dr * 1.9} c="#1a0d3d" o={0.9} />
      <circle r={dr + 20} fill="#1a0d3d" /><path d={`M0 ${-dr}A${dr} ${dr} 0 0 1 0 ${dr}Z`} fill="#ffc86a" /><path d={`M0 ${dr}A${dr} ${dr} 0 0 1 0 ${-dr}Z`} fill="#33246e" />
      <circle cx={dr * 0.5} cy={0} r={dr * 0.2} fill="#fff4d0" /><path d={`M${-dr * 0.46} ${-dr * 0.2}A${dr * 0.2} ${dr * 0.2} 0 1 0 ${-dr * 0.46} ${dr * 0.2}A${dr * 0.15} ${dr * 0.2} 0 1 1 ${-dr * 0.46} ${-dr * 0.2}Z`} fill="#e8e0ff" />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={-4} y={-dr - 8} width={8} height={i % 6 ? 20 : 34} rx={4} fill="#fff0dc" opacity={0.85} transform={`rotate(${i * 15})`} />)}
      <g transform={`rotate(${f(hari * 360 + hidup * 2160)})`}><path d={`M-10 0L0 ${-dr * 0.86}L10 0Z`} fill="#ff5a6e" /></g><circle r={20} fill="#fff0dc" />
    </g>}
    {/* garis waktu seumur hidup menyala dari ujung ke ujung */}
    {hidup > 0 && <g><rect x={lx - 16} y={786} width={lw + 32} height={46} rx={23} fill="#1a0d3d" /><rect x={lx} y={800} width={Math.max(18, lw * hidup)} height={18} rx={9} fill="#ffe24a" /><Cahaya x={lx + lw * hidup} y={809} r={80} c="#ffe24a" o={0.95} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={lx + (lw * i) / 8} cy={809} r={i % 8 ? 6 : 12} fill={i / 8 <= hidup ? "#fffbe0" : "#6a5a8a"} />)}</g>}
    {/* pencacah denyut */}
    <g transform={`translate(${vertical ? 940 : 560} ${vertical ? 700 : 640})`}>
      <rect x={vertical ? -250 : -310} y={-70} width={vertical ? 500 : 620} height={132} rx={30} fill="#1a0d3d" opacity={0.92} />
      <g transform={`translate(${vertical ? -190 : -240} -4) scale(${f(1 + 0.22 * p)})`}><path d="M0 28C-42 4 -40 -34 -16 -34C-6 -34 0 -24 0 -18C0 -24 6 -34 16 -34C40 -34 42 4 0 28Z" fill="#ff5a6e" /></g>
      <text x={vertical ? 40 : 50} y={20} textAnchor="middle" fontSize={vertical ? 58 : 74} fontWeight={900} fill="#fff0dc" fontFamily="inherit" style={{ fontVariantNumeric: "tabular-nums" }}>{ribu(angka)}</text>
    </g>
  </Ruang>;
};

/* ---------------- s23 ---------------- */
const Sendiri: React.FC<{ t: number; cam: any; vertical: boolean; peras: number; beku?: boolean; children?: React.ReactNode; y?: number; L?: number; x?: number }> = ({ t, cam, vertical, peras, beku, children, y = 540, L, x = 920 }) => {
  const S: V2 = [vertical ? 1120 : 1460, 190], l = L ?? (vertical ? 520 : 720);
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} latar={false} bingkai={false} palet={LANGIT_PLUM}>
    <Cahaya x={x} y={y} r={l * 0.9} c={beku ? "#6a8aff" : "#ff7a5a"} o={0.26} />
    <SelOtot x={x + (beku ? Math.sin(t * 47) * 3 : 0)} y={y} L={l} a={vertical ? -62 : -20} S={S} t={t} peras={peras} rim w={beku ? (pudar(PROTAGONIS, "#6a5ac8", 0.35) as Warna) : PROTAGONIS} />
    {children}
  </Ruang>;
};
export const S23a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1120 : 1490, 230], p = denyut(t);
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p}><Jaring t={t} S={S} vertical={vertical} peras={p} /></Ruang>;
};
export const S23b: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const p = denyut(t, 0.75);
  return <Sendiri t={t} cam={cam} vertical={vertical} peras={p * 0.8}>{[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${920 + s * (vertical ? 230 : 450 + i * 46)} ${540 - s * 150 - 60 + i * 10}q${s * 34} 60 0 120`} stroke="#ffd8b0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={p * (0.7 - i * 0.2)} />))}</Sendiri>;
};
export const S23c: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const p = seg(t, 0, 0.45, Easing.out(Easing.back(2)));
  return <Sendiri t={t} cam={cam} vertical={vertical} peras={1.25 * p} beku={t > 0.45}>
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2, r = vertical ? 290 : 400, x = 920 + Math.cos(a) * r, y = 540 + Math.sin(a) * r * 0.72; return <path key={i} d={`M${f(x)} ${f(y)}l${f(Math.cos(a) * 54)} ${f(Math.sin(a) * 44)}`} stroke="#b8c8ff" strokeWidth={12} strokeLinecap="round" opacity={p * (0.55 + 0.35 * Math.sin(t * 20 + i))} />; })}
  </Sendiri>;
};
export const S23d: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1120 : 1460, 190], xj = vertical ? 940 : 960;
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} latar={false} bingkai={false} palet={LANGIT_PLUM}>
    <SelOtot x={920} y={370} L={vertical ? 520 : 720} a={-6} S={S} t={t} rim w={PROTAGONIS} peras={0.15} />
    <Kapiler y={740} x0={-300} x1={2220} h={150} S={S} t={t} jepit={0.88 - 0.1 * Math.sin(t * 3)} xj={xj} lebarJepit={420} laju={120} />
  </Ruang>;
};

/* ---------------- s24 ---------------- */
const Stadion: React.FC<{ x: number; y: number; w: number; t: number; angkat: number }> = ({ x, y, w, t, angkat }) => (
  <g transform={`translate(${x} ${y}) scale(${w / 520})`}>
    <rect x={-272} y={-192} width={544} height={384} rx={42} fill="#fff0dc" /><rect x={-258} y={-178} width={516} height={356} rx={32} fill="#1e1450" />
    {[-1, 1].map((s) => <g key={s}><rect x={s * 214 - 5} y={-168} width={10} height={70} fill="#6a6aa0" /><Cahaya x={s * 214} y={-160} r={74} c="#d8e8ff" o={0.9} /></g>)}
    {[0, 1, 2, 3].map((b) => <g key={b}><path d={`M-258 ${-66 + b * 62}Q0 ${-102 + b * 62} 258 ${-66 + b * 62}L258 ${-48 + b * 62}Q0 ${-84 + b * 62} -258 ${-48 + b * 62}Z`} fill="#4a4a8a" />
      {Array.from({ length: 12 }, (_, i) => { const sx = -236 + i * 43, sy = -66 + b * 62 - 34 * (1 - (sx / 258) ** 2); return <rect key={i} x={sx} y={sy - 22} width={28} height={28} rx={9} fill="#2e2a66" />; })}</g>)}
    {/* satu penonton mengangkat tangan sendirian */}
    <g transform="translate(6 26)"><Cahaya x={0} y={-20} r={110} c="#ffc86a" o={0.75} />
      {[-1, 1].map((s) => <path key={s} d={`M${s * 14} -22Q${s * 36} ${f(-22 - angkat * 14 + (1 - angkat) * 26)} ${s * f2(30 - (1 - angkat) * 6)} ${f(14 - angkat * 94)}`} stroke="#ffb09a" strokeWidth={12} fill="none" strokeLinecap="round" />)}
      <path d="M-24 30C-24 -14 -16 -32 0 -32C16 -32 24 -14 24 30Z" fill="#e8566e" /><circle cx={0} cy={-52} r={18} fill="#ffb09a" /></g>
  </g>);
const f2 = (n: number) => Number(n.toFixed(1));
export const S24a: React.FC = () => {
  const { t, word, vertical, cam, dur } = useShot();
  const w = atau(word("useless"), 1.8), p = denyut(t, 0.9) * 0.7, angkat = seg(t, 0.4, 1, Easing.out(Easing.back(2))) * (1 - seg(t, w + 0.3, w + 1.2));
  return <Sendiri t={t} cam={cam} vertical={vertical} peras={p} x={vertical ? 940 : 660} y={vertical ? 640 : 560} L={vertical ? 480 : 650}>
    <g opacity={seg(t, 0.9, 1.5)}><Stadion x={vertical ? 940 : 1440} y={vertical ? 330 : 420} w={vertical ? 440 : 580} t={t} angkat={angkat} /></g>
  </Sendiri>;
};
export const S24b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("end"), 1.6), S: V2 = [vertical ? 1120 : 1490, 230], masuk = seg(t, 0.2, w + 0.1, Easing.inOut(Easing.cubic)), klik = seg(t, w, w + 0.25) * (1 - seg(t, w + 0.4, w + 1.1)), p = t > w + 0.4 ? denyut(t - w - 0.4) : 0;
  const L = vertical ? 440 : 520, P = (s: number) => posSel(0, 0, vertical)[0] + s * L * 0.5 * Math.cos(((vertical ? -62 : -20) * Math.PI) / 180), Q = (s: number) => 520 + s * L * 0.5 * Math.sin(((vertical ? -62 : -20) * Math.PI) / 180);
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p}>
    <Jaring t={t} S={S} vertical={vertical} peras={p} kapiler={masuk > 0.8} sel={(b, i) => { if (b === 0 && i === 0) return; const jauh = 1 - masuk; return { x: i === 0 ? 0 : Math.sign(i) * jauh * 900, y: b * jauh * 620 }; }} />
    {klik > 0 && [-1, 1].map((s) => <Cahaya key={s} x={P(s)} y={Q(s)} r={190} c="#fff4a0" o={klik} />)}
  </Ruang>;
};

/* ---------------- s26 ---------------- */
export const S26a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1120 : 1490, 230], a = vertical ? -62 : -20, L = vertical ? 440 : 520;
  const muka = ((t * 0.9) % 2.4) - 1.2; // gelombang menyapu dari -1.2 ke 1.2 (satuan 1000 px sepanjang serat)
  const kena = (b: number, i: number) => { const x = (i + 0.2) * L + b * 60; return Math.exp(-(((x / 1000 - muka * 1.35) / 0.3) ** 2)); };
  return <Ruang t={t} cam={cam} vertical={vertical} S={S}>
    <Jaring t={t} S={S} vertical={vertical} sel={(b, i) => { const k = kena(b, i); return { peras: k, w: pudar(b === 0 && i === 0 ? PROTAGONIS : OTOT, "#ffd060", k * 0.55) as Warna, haze: Math.max(0, (b === 0 && i === 0 ? 0 : Math.abs(b) === 2 ? 0.55 : 0.3) - k * 0.4) }; }}
      atas={<g opacity={0.85}><Buram b={26}><rect x={muka * 1350 - 70} y={-900} width={140} height={1800} fill="#ffe24a" opacity={0.55} /></Buram></g>} />
  </Ruang>;
};
export const S26b: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const fase = t * 3;
  return <Laut t={t} cam={cam} vertical={vertical} dermaga={2600}><Perahu t={t} fase={fase} bahu x={940 + t * 20} y={(vertical ? 610 : 650) + Math.sin(fase + 1) * 4} skala={vertical ? 0.8 : 1.28} /></Laut>;
};

/* ---------------- s29 ---------------- */
export const S29a: React.FC = () => {
  const { t, word, vertical, cam, dur } = useShot();
  const w = atau(word("lock"), 3.6), kunci = seg(t, w - 0.15, w + 0.35, Easing.out(Easing.back(1.6)));
  const S: V2 = [vertical ? 1120 : 1490, 230];
  // denyut makin rapat lalu terkunci
  const fase = t * 0.9 + t * t * 0.34, p = mix(Math.max(0, Math.sin(fase * Math.PI * 2)) ** 2 * 0.8, 1.2, kunci);
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p}>
    <Jaring t={t} S={S} vertical={vertical} peras={p} sel={(b, i) => (b === 0 && i === 0 ? { w: pudar(PROTAGONIS, "#6a5ac8", 0.3 * kunci) as Warna } : { w: pudar(OTOT, "#4a3a9a", 0.45 * kunci) as Warna })} />
    {/* sinyal datang makin berdekatan */}
    <g transform={`translate(${posSel(0, 0, vertical)[0]} 520) rotate(${vertical ? -62 : -20})`}>
      {Array.from({ length: 9 }, (_, i) => { const lahir = Math.sqrt(i + 0.15) * w * 0.34, u = (t - lahir) / 1.0; if (u < 0 || u > 1) return null; const x = mix(-980, -170, u); return <g key={i} opacity={Math.min(1, u * 4) * (1 - seg(u, 0.85, 1))}><Cahaya x={x} y={0} r={120} c="#ffe24a" o={0.8} /><path d={`M${x} -130Q${x + 74} 0 ${x} 130Q${x + 40} 0 ${x} -130Z`} fill="#fff4a0" /></g>; })}
    </g>
  </Ruang>;
};
export const S29c: React.FC = () => {
  const { t, vertical, cam } = useShot();
  return <Aula t={t} cam={cam} vertical={vertical} nyala={0} peras={1.3} dingin={seg(t, 0, 0.6)} titik={0.6} />;
};

/* ---------------- s31 ---------------- */
/** tirai tembus di atas sel (perumpamaan periode refrakter, C09) */
const Tirai: React.FC<{ x: number; y: number; w: number; h: number; p: number }> = ({ x, y, w, h, p }) => (p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`translate(0 ${f((p - 1) * h)})`} opacity={0.82}>
      {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={-w / 2} y={-h / 2 + (i * h) / 8} width={w} height={h / 8 - 7} rx={12} fill="#8ac8ff" opacity={0.36} /><rect x={-w / 2 + 14} y={-h / 2 + (i * h) / 8 + 8} width={w - 28} height={7} rx={3.5} fill="#e8f6ff" opacity={0.5} /></g>)}
    </g>
    <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={30} rx={15} fill="#c8d8ff" /><rect x={-w / 2 - 14} y={-h / 2 - 20} width={w + 28} height={8} rx={4} fill="#ffffff" />
  </g>));
export const S31: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wi = atau(word("ignores"), 2.8), wr = atau(word("relax"), 5.2);
  const tutup = seg(t, 0.9, 1.35, Easing.out(Easing.back(1.4))) * (1 - seg(t, wr + 0.5, wr + 0.95));
  const p = seg(t, 0.35, 0.8) * (1 - seg(t, 1.9, wr + 0.3, Easing.inOut(Easing.sin))) + (t > wr + 1.2 ? denyut(t - wr - 1.2, 1.3) : 0);
  const x = vertical ? 940 : 960, y = 540, L = vertical ? 480 : 700, S: V2 = [vertical ? 1120 : 1460, 190];
  const W = vertical ? 470 : 880, H = vertical ? 600 : 520;
  const gel = (mulai: number, pantul: boolean) => { const u = (t - mulai) / 1.1; if (u < 0 || u > 1) return null; const tepi = x - W / 2 - 40, xx = pantul ? (u < 0.5 ? mix(tepi - 520, tepi, u * 2) : mix(tepi, tepi - 380, (u - 0.5) * 2)) : mix(tepi - 420, x - 80, u), arah = pantul && u > 0.5 ? -1 : 1;
    return <g opacity={pantul ? 1 - seg(u, 0.75, 1) : 1 - seg(u, 0.8, 1)}><Cahaya x={xx} y={y} r={150} c="#ffe24a" o={0.85} /><path d={`M${xx} ${y - 140}Q${xx + arah * 80} ${y} ${xx} ${y + 140}Q${xx + arah * 40} ${y} ${xx} ${y - 140}Z`} fill="#fff4a0" /></g>; };
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} palet={LANGIT_PLUM} bingkai={false}>
    {gel(0, false)}
    <SelOtot x={x} y={y} L={L} a={vertical ? -62 : -20} S={S} t={t} peras={p} rim w={PROTAGONIS} />
    <Tirai x={x} y={y} w={W} h={H} p={tutup} />
    {gel(wi - 0.75, true)}
    {gel(wr + 0.45, false)}
    {t > wi - 0.2 && t < wi + 0.5 && <Cahaya x={x - W / 2 - 40} y={y} r={190} c="#c8e8ff" o={Math.sin(((t - wi + 0.2) / 0.7) * Math.PI)} />}
  </Ruang>;
};

/* ---------------- s33 ---------------- */
export const S33: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("lunch"), 2.2), buka = seg(t, w - 1.2, w - 0.2, Easing.inOut(Easing.cubic)), S: V2 = [vertical ? 1120 : 1460, 190];
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={(1 - buka) * 0.8}>
    <SelOtot x={900} y={mix(420, 360, buka)} L={vertical ? 520 : 760} a={-8} S={S} t={t} peras={(1 - buka) * 0.9} rim w={PROTAGONIS} />
    <Kapiler y={730} x0={-300} x1={2220} h={170} S={S} t={t} jepit={(1 - buka) * 0.86} xj={940} lebarJepit={520} laju={190} />
    <SelOtot x={420} y={975} L={720} a={-4} S={S} t={t} peras={(1 - buka) * 0.7} haze={0.3} seed={8} />
    <SelOtot x={1460} y={985} L={720} a={5} S={S} t={t} peras={(1 - buka) * 0.7} haze={0.3} seed={9} />
    {buka > 0.5 && Array.from({ length: 12 }, (_, i) => { const u = (R(i, 31) + t * 0.55) % 1, x = 560 + R(i, 32) * 760, y = mix(690, mix(430, 360, buka) + R(i, 33) * 80, u); return <g key={i} opacity={Math.sin(Math.PI * u) * (buka - 0.5) * 2}><Cahaya x={x} y={y} r={26} c="#ffd060" o={0.95} /><circle cx={x} cy={y} r={6} fill="#fff4c0" /></g>; })}
  </Ruang>;
};

/* ---------------- s34, s35 ---------------- */
/** "pembangkit kecil": kapsul lonjong berlipat (mitokondria, tidak disebut), C11 */
export const Pembangkit: React.FC<{ x: number; y: number; w: number; h: number; S: V2; nyala: number; seed: number; t: number }> = ({ x, y, w, h, S, nyala, seed, t }) => {
  const d = `M${x - w / 2 + h / 2} ${y - h / 2}L${x + w / 2 - h / 2} ${y - h / 2}C${x + w / 2 + h * 0.16} ${y - h / 2} ${x + w / 2 + h * 0.16} ${y + h / 2} ${x + w / 2 - h / 2} ${y + h / 2}L${x - w / 2 + h / 2} ${y + h / 2}C${x - w / 2 - h * 0.16} ${y + h / 2} ${x - w / 2 - h * 0.16} ${y - h / 2} ${x - w / 2 + h / 2} ${y - h / 2}Z`;
  const n = 7;
  const lipat = "M" + Array.from({ length: n * 2 + 1 }, (_, i) => `${f(x - w * 0.38 + (i / (n * 2)) * w * 0.76)} ${f(y + (i % 2 ? -1 : 1) * h * (0.25 + R(seed + i, 3) * 0.06))}`).join("L");
  return (<g>
    {nyala > 0 && <Cahaya x={x} y={y} r={w * 0.72} c="#ffb040" o={0.7 * nyala} />}
    <Organ d={d} x={x} y={y} r={h} w={["#4a1000", "#a83c0c", "#f07a24", "#ffd08a"]} S={S} terang>
      <path d={lipat} stroke="#7a2408" strokeWidth={h * 0.2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={lipat} stroke="#ffd890" strokeWidth={h * 0.075} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.55 + 0.45 * nyala * (0.7 + 0.3 * Math.sin(t * 6 + seed))} />
    </Organ>
    <path d={`M${x - w * 0.38} ${y - h * 0.3}Q${x - w * 0.18} ${y - h * 0.44} ${x + w * 0.1} ${y - h * 0.38}Q${x - w * 0.18} ${y - h * 0.34} ${x - w * 0.38} ${y - h * 0.3}Z`} fill="#ffe8c8" />
  </g>);
};
export const Lemak: React.FC<{ x: number; y: number; r: number; S: V2 }> = ({ x, y, r, S }) => (<g><Cahaya x={x} y={y} r={r * 2.4} c="#ffd040" o={0.5} /><Organ d={bulat(x, y, r)} x={x} y={y} r={r} w={["#6a4a00", "#c89008", "#ffd23a", "#fff8c0"]} S={S} terang /><circle cx={x - r * 0.34} cy={y - r * 0.38} r={r * 0.24} fill="#fffef0" /></g>);
export const Gula: React.FC<{ x: number; y: number; r: number; rot: number }> = ({ x, y, r, rot }) => (<g transform={`translate(${f(x)} ${f(y)}) rotate(${f(rot)})`}><Cahaya x={0} y={0} r={r * 2.2} c="#d8f0ff" o={0.45} /><path d={`M${-r} ${-r * 0.5}L0 ${-r}L${r} ${-r * 0.5}L${r} ${r * 0.5}L0 ${r}L${-r} ${r * 0.5}Z`} fill="#c8d8f0" /><path d={`M${-r} ${-r * 0.5}L0 ${-r}L${r} ${-r * 0.5}L0 0Z`} fill="#ffffff" /><path d={`M0 0L0 ${r}L${-r} ${r * 0.5}L${-r} ${-r * 0.5}Z`} fill="#8aa0c8" /></g>);
/** irisan dalam sel: lurik tegak, baris pembangkit di antaranya, simpanan lemak dan gula (C11, C12) */
const DalamSel: React.FC<{ t: number; S: V2; vertical: boolean; nyala: number; peras: number; masuk: number; simpanan: number; fokus?: number }> = ({ t, S, vertical, nyala, peras, masuk, simpanan, fokus = 0 }) => {
  const k = 1 - 0.12 * peras, baris = [215, 420, 625, 830];
  return (<g transform={`translate(960 540) scale(${f(k)} ${f(1 + 0.08 * peras)}) translate(-960 -540)`}>
    <Organ d="M-500 70C200 20 900 110 1400 60C1800 20 2100 90 2420 60L2420 1020C1900 1060 1500 980 900 1030C400 1070 0 990 -500 1030Z" x={960} y={500} r={600} w={["#3a0a2a", "#7a1a42", "#b83a5e", "#ff9aa0"]} S={S}>
      {Array.from({ length: 26 }, (_, i) => { const x = -460 + i * 118; return <g key={i}><path d={`M${x} 0Q${x + 26} 540 ${x} 1100`} stroke="#4a0a30" strokeWidth={34} fill="none" opacity={0.5} /><path d={`M${x + 26} 0Q${x + 52} 540 ${x + 26} 1100`} stroke="#ffb3b8" strokeWidth={7} fill="none" opacity={0.28} /></g>; })}
    </Organ>
    <path d="M-500 82C200 32 900 122 1400 72C1800 32 2100 102 2420 72L2420 96C2100 126 1800 56 1400 96C900 146 200 56 -500 106Z" fill="#ffd8c8" opacity={0.7} />
    {baris.map((y, b) => Array.from({ length: 7 }, (_, i) => { const x = -120 + i * 355 + (b % 2) * 170 + Math.sin(t * 0.6 + b + i) * 7; if (vertical ? x < 520 || x > 1400 : x < -200 || x > 2150) return null; const v = 0.72 + 0.5 * R(b * 9 + i, 6), dim = b === 0 || b === 3 ? 0.7 : 1; return <g key={`${b}${i}`} opacity={dim * (1 - 0.6 * fokus)}><Pembangkit x={x + (R(b * 9 + i, 7) - 0.5) * 60} y={y + Math.sin(i * 2 + b) * 12} w={300 * v} h={104 * v} S={S} nyala={nyala * (0.55 + 0.45 * Math.sin(t * 3.4 + i + b * 2) ** 2)} seed={b * 9 + i} t={t} /></g>; }))}
    {fokus > 0 && <g opacity={fokus}><Pembangkit x={vertical ? 960 : 940} y={560} w={vertical ? 520 : 760} h={vertical ? 190 : 270} S={S} nyala={0.5 + 0.5 * Math.sin(t * 3) ** 2} seed={3} t={t} /></g>}
    {/* simpanan terselip di antara lurik dan pembangkit */}
    {simpanan > 0 && baris.slice(0, 3).map((y, b) => Array.from({ length: 11 }, (_, i) => { const x = -60 + i * 205 + (b % 2) * 90, yy = y + 102 + Math.sin(i * 3 + b) * 8, j = Math.sin(t * 5 + i * 2 + b) * 4 * (0.3 + peras); return (i + b) % 3 === 0 ? <g key={`s${b}${i}`} opacity={simpanan}><Gula x={x} y={yy + j} r={14} rot={t * 12 + i * 30} /><Gula x={x + 30} y={yy + 8 - j} r={11} rot={-t * 9 + i * 50} /></g> : <g key={`s${b}${i}`} opacity={simpanan}><Lemak x={x} y={yy + j} r={20 + R(i + b * 20, 3) * 9} S={S} /></g>; }))}
    {/* bahan bakar masuk dari tepi atas dan bawah */}
    {masuk > 0 && Array.from({ length: 22 }, (_, i) => { const u = (R(i, 41) + t * 0.2) % 1, atas = i % 2 === 0, x = (vertical ? 680 : 160) + R(i, 42) * (vertical ? 520 : 1600) + Math.sin(t * 2 + i) * 20, y = atas ? mix(-60, 300 + R(i, 43) * 180, u) : mix(1120, 760 - R(i, 43) * 160, u); return <g key={i} opacity={masuk * Math.min(1, Math.sin(Math.PI * u) * 1.8)}>{i % 3 === 0 ? <Gula x={x} y={y} r={19} rot={u * 300} /> : <Lemak x={x} y={y} r={24} S={S} />}</g>; })}
  </g>);
};
export const S34: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wf = atau(word("fat"), 2.6), wp = atau(word("power"), 5), S: V2 = [vertical ? 1120 : 1460, 190];
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} palet={LANGIT_PLUM} bingkai={false}><DalamSel t={t} S={S} vertical={vertical} peras={denyut(t, 1.5) * 0.5} masuk={seg(t, wf - 1, wf)} nyala={0.25 + 0.75 * seg(t, wp - 0.4, wp + 0.4)} simpanan={0} fokus={seg(t, wp - 0.6, wp + 0.3)} /></Ruang>;
};
export const S35: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const ws = atau(word("snacks"), 1.2), S: V2 = [vertical ? 1120 : 1460, 190];
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} palet={LANGIT_PLUM} bingkai={false}><DalamSel t={t} S={S} vertical={vertical} peras={denyut(t, 1.15)} masuk={0} nyala={0.2} simpanan={0.5 + 0.5 * seg(t, ws - 0.5, ws + 0.3)} fokus={0.35} /></Ruang>;
};

/* ---------------- s38 ---------------- */
export const S38: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wr = atau(word("relaxes"), 1.8), wb = atau(word("between"), 4.2), S: V2 = [vertical ? 1120 : 1500, 200];
  const periode = 1.3, mulai = wr + 0.7;
  const peras = t < mulai ? 1 - seg(t, wr - 0.35, wr + 0.2, Easing.out(Easing.back(1.5))) : denyut(t - mulai - 0.7, periode);
  const p = Math.max(0, Math.min(1, peras)), L = 780, gap = mix(335, 262, p), cy = 455, xj = 940;
  const grafik = seg(t, wb - 1.1, wb - 0.4);
  const x0 = vertical ? 690 : 330, lw = vertical ? 500 : 1260;
  const gelombang = (u: number) => { const tt = t - (1 - u) * 3.2 - mulai - 0.7; return denyut(tt, periode); };
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} a={-6} peras={p}>
    <Kapiler y={cy} x0={-300} x1={2220} h={190} S={S} t={t} jepit={p * 0.92} xj={xj} lebarJepit={560} laju={120 + (1 - p) * 150} />
    {[-1, 1].map((s) => <g key={s}>
      {[-1, 1].map((u) => <SelOtot key={u} x={xj + u * L * (1 - 0.14 * p * 0.85)} y={cy + s * gap} L={L} a={0} S={S} t={t} peras={p * 0.7} seed={55 + s * 5 + u} />)}
      <g transform={`translate(${xj} ${cy + s * gap}) scale(1 ${-s})`}><SelOtot x={0} y={0} L={L} a={0} S={[S[0] - xj, (S[1] - cy - s * gap) * -s]} t={t} peras={p} rim={s < 0} seed={70 + s} /></g>
    </g>)}
    {grafik > 0 && <g opacity={grafik}>
      <rect x={x0 - 30} y={668} width={lw + 60} height={160} rx={34} fill="#1a0d3d" opacity={0.93} />
      {/* celah di antara denyut menyala: saat darah mengalir */}
      {Array.from({ length: 80 }, (_, i) => { const u = i / 79, q = 1 - Math.min(1, gelombang(u) * 1.7); return <rect key={i} x={x0 + u * lw - lw / 160} y={806 - 8 - q * 26} width={lw / 80 - 3} height={8 + q * 26} rx={3} fill="#ff6a6a" opacity={0.25 + 0.7 * q} />; })}
      <path d={"M" + Array.from({ length: 121 }, (_, i) => `${f(x0 + (i / 120) * lw)} ${f(760 - Math.max(0, gelombang(i / 120)) * 76)}`).join("L")} stroke="#ffe24a" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <Cahaya x={x0 + lw} y={760 - p * 76} r={46} c="#ffe24a" o={1} />
    </g>}
  </Ruang>;
};

/* ---------------- s41 ---------------- */
export const S41a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const P = posAula(vertical), angkat = Math.sin(seg(t, 0.2, 1.1) * Math.PI);
  return <Aula t={t} cam={cam} vertical={vertical} titik={0.8} geser={vertical ? 0 : -150}>
    <Aksolotl x={vertical ? 1100 : 1330} y={(vertical ? 745 : 790) - angkat * 16} s={vertical ? 0.62 : 0.9} t={t} expr="smug" flip />
    {[-1, 1].map((s) => <path key={s} d={`M${(vertical ? 1100 : 1330) + s * (vertical ? 90 : 140)} ${(vertical ? 565 : 560) - angkat * 30}q${s * 26} -8 ${s * 38} -34`} stroke="#ffd0e0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={angkat} />)}
  </Aula>;
};
export const S41b: React.FC = () => {
  const { t, word, vertical, cam, dur } = useShot();
  const ws = atau(word("steady"), 1.6), wr = atau(word("refresh"), 4.2), S: V2 = [vertical ? 1120 : 1490, 180];
  const geser = seg(t, 0.3, Math.max(3, dur - 0.4), Easing.inOut(Easing.sin)), x0 = vertical ? 700 : 360, lw = vertical ? 480 : 1200;
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} palet={LANGIT_PLUM}>
    <Lapangan t={t} S={S} vertical={vertical} peras={0.55} warna={() => ({ w: OTOT })} />
    {/* sel pendukung kecil pucat di sela: hilang dan muncul berganti */}
    {Array.from({ length: vertical ? 14 : 26 }, (_, i) => { const u = (t * (0.55 + R(i, 3) * 0.3) + R(i, 4)) % 1, b = Math.floor(R(i, 5) * 9), q = 0.76 + b * 0.052, x = 960 + (R(i, 6) - 0.5) * (vertical ? 520 : 1180) * q, y = (vertical ? 356 : 276) + b * 52 + b * b * 1.5, k = Math.sin(Math.PI * u), baru = seg(t, wr - 0.6, wr);
      return <g key={i} opacity={k} transform={`translate(${f(x)} ${f(y)}) scale(${f(0.5 + 0.5 * k)})`}>{baru > 0 && u < 0.4 && <Cahaya x={0} y={0} r={52} c="#c8fff4" o={baru * (1 - u * 2.5)} />}<Pendukung x={0} y={0} r={27} a={R(i, 7) * 180} S={[S[0] - x, S[1] - y]} t={t} seed={i} /></g>; })}
    <rect x={x0 - 24} y={vertical ? 232 : 138} width={lw + 48} height={36} rx={18} fill="#1a0d3d" />
    <rect x={x0} y={vertical ? 244 : 150} width={lw * geser + 12} height={12} rx={6} fill="#ffe24a" />
    <g transform={`translate(${x0 + lw * geser} ${vertical ? 250 : 156})`}><Cahaya x={0} y={0} r={60} c="#ffe24a" o={0.95} /><circle r={20} fill="#fffbe0" /><circle r={9} fill="#f0a040" /></g>
  </Ruang>;
};

/* ---------------- s42 ---------------- */
export const S42: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wr = atau(word("repair"), 1.4), redup = seg(t, wr - 0.1, wr + 1.2), S: V2 = [vertical ? 1120 : 1490, 230], p = denyut(t);
  const masuk = seg(t, wr + 2.2, wr + 3, Easing.out(Easing.back(1.5)));
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p}>
    <Jaring t={t} S={S} vertical={vertical} peras={p} rim={false} sel={(b, i) => (b === 0 && i === 0 ? { w: pudar(OTOT, "#5a5266", redup) as Warna, peras: p * (1 - redup), haze: 0 } : undefined)} />
    <Cahaya x={posSel(0, 0, vertical)[0]} y={520} r={330} c="#0a0420" o={0.5 * redup} />
    {masuk > 0 && <g transform={`translate(${vertical ? 1130 : 1450} ${(vertical ? 880 : 1010) - masuk * 120})`}><Cahaya x={0} y={-160} r={300} c="#1a0d3d" o={0.8} /><Aksolotl x={0} y={0} s={vertical ? 0.6 : 0.86} t={t} expr="sad" flip /></g>}
  </Ruang>;
};

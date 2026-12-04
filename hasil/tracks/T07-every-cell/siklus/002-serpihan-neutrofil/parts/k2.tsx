// T07 siklus 002, kelompok 2: s12 sampai s22 (tanpa s21 di hero.tsx). Arah: 03-visual.json, gaya hero dan kelompok 1.
// Klaim: C29 (trombosit pecahan sel), C03 dan C09 (sel mast, histamin, pembuluh melebar dan bocor), C11 (sinyal luka),
// tanda radang (merah, panas, bengkak, nyeri), C10 dan C30 (menggelinding, menempel, merayap, keluar venula).
// Metafora: konvoi truk di bahu jalan (s18c). Panel "infected?" di s16c adalah tebakan yang ditolak.
import React from "react";
import { Easing } from "remotion";
import { Frame, Lapis, R, mix, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Eritrosit } from "../../001-sel-darah-merah/parts/biologi";
import { Gelap, Langit, Palet } from "../../001-sel-darah-merah/parts/sinema";
import { Cahaya, DindingVenula, SerpihKayu, LANGIT_LUAR, LANGIT_PEMBULUH, MosaikEndotel, Neutrofil, NeutrofilJamPasir, Staph, Trombosit, UjungJari, gumpal, jariTitik } from "./sel";
import { DalamVenula, k } from "./hero";
import { CincinWaktu, Irisan, Makrofag, PotonganKulit, SelMast, Venula, halus, kotakT } from "./aset2";
import { Dermis, JariSerpih, LuarJari, Panggung, PutihLain, W, geo } from "./k1";

const f = (n: number) => n.toFixed(1);
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const L = (x: number, y: number): [number, number, "none"] => [x, y, "none"];
const DIND = 790, ATAS = DIND - 55; // dinding bawah DalamVenula dan permukaan atas sel endotel

/** panel terpotong (layar terbelah / sisipan) dengan tepi gelap membulat */
const Panel: React.FC<{ x: number; y: number; w: number; h: number; o?: number; children: React.ReactNode }> = ({ x, y, w, h, o = 1, children }) => {
  const id = React.useId().replace(/:/g, "");
  return (<g opacity={o}>
    <defs><clipPath id={`pn${id}`}><path d={kotakT(x, y, w, h, 22)} /></clipPath></defs>
    <g clipPath={`url(#pn${id})`}>{children}</g>
    <path d={kotakT(x, y, w, h, 22)} fill="none" stroke="#0a0420" strokeWidth={10} />
  </g>);
};

/** gelang sinyal yang mengembang dari sumber (C11): cincin kabut berwarna, berdenyut */
const Sinyal: React.FC<{ x: number; y: number; t: number; t0: number; c: string; r: number; n?: number; o?: number }> = ({ x, y, t, t0, c, r, n = 3, o = 1 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const u = ((t - t0) * 0.45 + i / n) % 1; if (t < t0) return null; const rr = r * (0.15 + u);
    return <g key={i} opacity={(1 - u) * o}><circle cx={x} cy={y} r={rr} fill="none" stroke={c} strokeWidth={r * 0.06} opacity={0.6} /><Cahaya x={x} y={y} r={rr * 1.1} c={c} o={0.18} /></g>; })}
  {t >= t0 && <Cahaya x={x} y={y} r={r * 0.6} c={c} o={0.45 * o} />}
</g>);

/** sel jaringan yang robek: badan plum bertingkat dengan sobekan menghadap serpihan, isi sel bocor sebagai butir */
const SelRobek: React.FC<{ x: number; y: number; r: number; t: number; seed: number }> = ({ x, y, r, t, seed }) => (<g>
  <path d={gumpal(x, y, r * 1.2, r * 0.9, seed, 0.18, 9, t * 0.3)} fill="#7a2a6a" />
  <path d={gumpal(x - r * 0.08, y - r * 0.08, r * 1.0, r * 0.72, seed, 0.18, 9, t * 0.3)} fill="#a8488e" />
  <path d={gumpal(x - r * 0.2, y - r * 0.22, r * 0.6, r * 0.38, seed + 1, 0.2, 7, t * 0.3)} fill="#d27ab4" opacity={0.8} />
  <ellipse cx={x + r * 0.1} cy={y + r * 0.05} rx={r * 0.3} ry={r * 0.24} fill="#3a1a6a" />
  <ellipse cx={x + r * 0.02} cy={y - r * 0.02} rx={r * 0.12} ry={r * 0.08} fill="#8a6ad8" opacity={0.7} />
  {/* sobekan: celah gelap di sisi kiri, isi sel tercecer */}
  <path d={`M${x - r * 1.15} ${y - r * 0.25}L${x - r * 0.7} ${y}L${x - r * 1.15} ${y + r * 0.25}Z`} fill="#2a0a30" />
  {Array.from({ length: 7 }, (_, i) => { const u = ((t * 0.3 + i / 7) % 1); return <circle key={i} cx={x - r * (1.1 + u * 1.3)} cy={y + Math.sin(i * 2.1) * r * 0.5 * (0.4 + u)} r={r * 0.07} fill="#e8a0d0" opacity={0.8 * (1 - u)} />; })}
</g>);

/** pembuluh robek di dermis: dua ruas dengan celah, sel merah tumpah, trombosit menumpuk jadi sumbat (C29) */
const Robek: React.FC<{ S: V2; t: number; sumbat: number; vertical: boolean; cx: number; cy: number }> = ({ S, t, sumbat, vertical, cx, cy }) => {
  const s = vertical ? 0.8 : 1, gap = 90 * s;
  const n = Math.floor(sumbat * 14);
  return (<g>
    <Venula p={[[cx - 1400, cy + 40], [cx - 700, cy - 10], [cx - gap, cy]]} w={120 * s} t={t} />
    <Venula p={[[cx + gap, cy + 6], [cx + 700, cy + 30], [cx + 1400, cy - 20]]} w={120 * s} t={t} />
    <Cahaya x={cx} y={cy} r={260 * s} c="#ff3a4a" o={0.45 * (1 - sumbat * 0.6)} />
    {/* darah yang mengalir ke celah: sel merah tumpah, makin sedikit saat sumbat tumbuh */}
    {Array.from({ length: 9 }, (_, i) => { const u = ((t * 0.35 + i / 9) % 1) * (1 - sumbat * 0.7), a = -1.2 + i * 0.32;
      return <Eritrosit key={i} x={cx + Math.cos(a) * u * 380 * s} y={cy + Math.sin(a) * u * 300 * s + 40 * s} r={34 * s} S={S} tilt={0.4} rot={i * 40} t={t} seed={i} />; })}
    <Cahaya x={cx} y={cy} r={150 * s} c="#f0b8ff" o={0.5 * sumbat} />
    {/* trombosit: datang berguling lalu menumpuk di tepi robek */}
    {Array.from({ length: 14 }, (_, i) => { const on = i < n, a = (i * 2.4) % 6.28, q = (18 + (i % 5) * 14) * s, px = cx + Math.cos(a) * q * 1.4, py = cy + Math.sin(a) * q * 0.9;
      const dtg = clamp(sumbat * 14 - i), fx = mix(px - 400 * s, px, Easing.out(Easing.cubic)(dtg)), fy = mix(py - 260 * s, py, Easing.out(Easing.cubic)(dtg));
      return dtg > 0 || on ? <g key={i} transform={`translate(${fx} ${fy}) scale(${mix(1, 1.25, dtg)} ${mix(1, 0.7, dtg)}) translate(${-fx} ${-fy})`}><Trombosit x={fx} y={fy} r={32 * s} S={S} t={t} seed={i + 4} /></g> : null; })}
  </g>);
};

/* ---------------- s12 ---------------- */
const S12a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const z = W(word, "zero", 0.5), g = geo(vertical), S: V2 = [g.cx, g.y - 40], kilat = seg(t, z - 0.2, z + 0.2) * (1 - 0.5 * seg(t, z + 0.4, z + 2));
  return (
    <Panggung S={S} t={t} cam={cam} vertical={vertical}>
      <Irisan cx={g.cx} cy={g.cy} s={g.s} S={S} t={t} cincin={1} jam={0} radang={0.2}
        atasIris={<g><Cahaya x={g.cx} y={g.y + g.h + 60 * g.s + 86 * g.s} r={260 * g.s} c="#ffe24a" o={0.85 * kilat} /><circle cx={g.cx} cy={g.y + g.h + 60 * g.s + 86 * g.s} r={18 * g.s * (0.6 + kilat)} fill="#fff8d0" opacity={kilat} /><ellipse cx={g.cx} cy={g.y + g.h + 60 * g.s + 86 * g.s} rx={70 * g.s * kilat} ry={22 * g.s * kilat} fill="none" stroke="#fff3a0" strokeWidth={4 * g.s} opacity={kilat * 0.8} /></g>} />
    </Panggung>);
};
const S12b: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const fr = W(word, "fragments", 1.4), sumbat = seg(t, fr - 1, Math.max(fr + 1.5, dur - 0.3), Easing.inOut(Easing.cubic));
  const S: V2 = [vertical ? 1100 : 1200, 260];
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} vena={1300}><Robek S={S} t={t} sumbat={sumbat} vertical={vertical} cx={vertical ? 940 : 880} cy={560} /></Dermis>);
};

/* ---------------- s13 ---------------- */
const S13a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const d = W(word, "danger", 0.8), S: V2 = [vertical ? 1100 : 1200, 260], cx = vertical ? 940 : 880;
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} vena={1300}>
    <Robek S={S} t={t} sumbat={1} vertical={vertical} cx={cx} cy={560} />
    {/* sel jaringan robek di dekat serpihan */}
    {[[cx + 250, 360], [cx + 320, 720]].map(([x, y], i) => <SelRobek key={i} x={x} y={y} r={66} t={t} seed={i + 9} />)}
    <Sinyal x={cx} y={560} t={t} t0={d - 0.3} c="#3ed6c4" r={vertical ? 420 : 560} />
    <Sinyal x={cx + 290} y={520} t={t} t0={d} c="#ff8ab8" r={vertical ? 340 : 440} n={2} />
  </Dermis>);
};
const S13b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const c = W(word, "call", 0.8), sampai = seg(t, 0, c + 0.3, Easing.inOut(Easing.cubic)), S: V2 = [1300, 300];
  return (<DalamVenula S={S} t={t} cam={cam} vertical={vertical} serpih={false} nyala={0.2 + 0.8 * seg(t, c - 0.2, c + 0.8)}>
    {/* kabut toska naik dari jaringan ke dinding tempat neutrofil lewat */}
    {Array.from({ length: 7 }, (_, i) => <Cahaya key={i} x={(vertical ? 700 : 300) + i * (vertical ? 90 : 230)} y={mix(DIND + 80, 520, sampai) + Math.sin(t + i) * 30} r={200} c="#3ed6c4" o={0.5} />)}
    {[0, 1, 2].map((i) => <path key={`p${i}`} d={halus(Array.from({ length: 8 }, (_, j) => [(vertical ? 640 : 100) + j * (vertical ? 100 : 260), mix(DIND + 40, 470, sampai) + i * 60 + Math.sin(j * 1.3 + t * 1.5 + i) * 34] as V2))} stroke="#7af0e0" strokeWidth={10 - i * 2} fill="none" opacity={0.4 * sampai} strokeLinecap="round" />)}
    <PutihLain x={((t * 140) % 2200) - 100} y={600} r={vertical ? 80 : 95} S={S} t={t} seed={13} nyala={0.5 * seg(t, c, c + 0.8)} />
  </DalamVenula>);
};

/* ---------------- s14 ---------------- */
const S14: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wi = W(word, "widens", 1.6), le = W(word, "leaky", 2.6), lepas = seg(t, 0.1, Math.max(0.8, wi), Easing.out(Easing.cubic)), lebar = mix(1, 1.6, seg(t, wi - 0.3, wi + 0.8, Easing.out(Easing.back(1.3)))), bocor = seg(t, le - 0.4, le + 1);
  const S: V2 = [vertical ? 1100 : 1180, 260], vy = vertical ? 640 : 640, mx = vertical ? 860 : 640;
  const vp: V2[] = [[-300, vy + 60], [500, vy - 10], [1200, vy + 30], [2300, vy - 30]];
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} vena={1300}>
    <Venula p={vp} w={110} t={t} lebar={lebar} />
    {/* tetes cairan merembes lewat sambungan dinding */}
    {Array.from({ length: 12 }, (_, i) => { const x = 200 + i * 150, u = ((t * 0.5 + i * 0.37) % 1) * bocor, y = vy + (i % 2 ? -1 : 1) * (60 * lebar + u * 120);
      return <g key={i} opacity={bocor * (1 - u * 0.6)}><circle cx={x} cy={y} r={11} fill="#9ae8ff" opacity={0.7} /><circle cx={x - 3} cy={y - 3} r={4} fill="#fff" opacity={0.8} /></g>; })}
    <SelMast x={mx} y={vertical ? 420 : 380} r={vertical ? 80 : 100} S={S} t={t} lepas={lepas} nyala={0.5} />
    {/* awan granul ungu dari sel mast melayang ke pembuluh  */}
    {Array.from({ length: 22 }, (_, i) => { const my = vertical ? 420 : 380, u = ((t * 0.28 + R(i, 141)) % 1), a = (R(i, 142) - 0.5) * 2.2, x = mix(mx + a * 40, mx + (R(i, 144) - 0.35) * (vertical ? 360 : 640), u), y = mix(my + 50, vy - 40, u) + Math.sin(u * 6 + i) * 14, rr = 10 + R(i, 143) * 9;
      return <g key={`g${i}`} opacity={lepas * Math.sin(u * Math.PI)}><circle cx={f(x)} cy={f(y)} r={rr * 1.8} fill="#c87aff" opacity={0.25} /><circle cx={f(x)} cy={f(y)} r={rr} fill="#a04ae0" /><circle cx={f(x - rr * 0.3)} cy={f(y - rr * 0.3)} r={rr * 0.35} fill="#f0d8ff" /></g>; })}
  </Dermis>);
};

/* ---------------- s15 ---------------- */
/** saraf yang tertekan cairan (shot PAIN): berkas pucat tebal, gumpal cairan menjepit dari atas dan bawah, denyut cahaya berjalan */
const SARAF: V2[] = [[-120, 960], [300, 920], [700, 980], [1100, 880], [1500, 940], [1950, 900]];
const diSaraf = (u: number): V2 => { const n = SARAF.length - 1, k = Math.min(n - 1, Math.floor(u * n)), q = u * n - k; return [mix(SARAF[k][0], SARAF[k + 1][0], q), mix(SARAF[k][1], SARAF[k + 1][1], q)]; };
const Saraf: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const d = halus(SARAF), jepit = 0.6 + 0.4 * p;
  return (<g>
    {[[720, 880], [1100, 790], [880, 1070], [1300, 990]].map(([x, y], i) => <path key={i} d={gumpal(x, y, 150 * jepit, 70, i + 30, 0.25, 9, t * 0.5)} fill="#8ad8ff" opacity={0.42} />)}
    <path d={d} stroke="#6a3a2a" strokeWidth={40} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d={d} stroke="#e8c88a" strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d={d} stroke="#fff0c0" strokeWidth={12} fill="none" strokeLinecap="round" transform="translate(0 -6)" />
    {Array.from({ length: 4 }, (_, i) => { const u = (t * 0.35 + i / 4) % 1, [x, y] = diSaraf(u); return <g key={i}><Cahaya x={x} y={y} r={90} c="#fff6a0" o={0.5 + 0.4 * p} /><circle cx={x} cy={y} r={14} fill="#fffbe0" /></g>; })}
    <Cahaya x={900} y={930} r={260} c="#fff0a0" o={0.35 * p} />
  </g>);
};
/** layar terbelah luar (jari) dan dalam (penampang) */
const Belah: React.FC<{ luar: React.ReactNode; dalam: React.ReactNode; vertical: boolean }> = ({ luar, dalam, vertical }) => {
  const a = vertical ? [660, 20, 600, 520] : [20, 20, 930, 1040], b = vertical ? [660, 560, 600, 500] : [970, 20, 930, 1040];
  return (<Frame vignette={0.35}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#0a0420" />
    <Panel x={a[0]} y={a[1]} w={a[2]} h={a[3]}><g transform={vertical ? "translate(660 20) scale(0.62)" : "translate(20 20) scale(0.97)"}>{luar}</g></Panel>
    <Panel x={b[0]} y={b[1]} w={b[2]} h={b[3]}><g transform={vertical ? "translate(660 560) scale(0.62)" : "translate(970 20) scale(0.97)"}>{dalam}</g></Panel>
  </Frame>);
};
/** isi panel luar: jari dengan serpihan, merah dan bengkak */
const Luar: React.FC<{ t: number; merah: number; bengkak: number }> = ({ t, merah, bengkak }) => {
  const S: V2 = [700, 80];
  return (<Palet p={LANGIT_LUAR}>
    <Langit S={S} t={t} kuat={0.8} />
    <g transform={`translate(140 300) scale(${0.62 * (1 + bengkak * 0.06)})`}>
      <JariSerpih t={t} vertical={false} S={S} merah={merah} tampak={0.85} />
      {/* pangkal serpihan yang mencuat di luar kulit */}
      <Cahaya x={740} y={740} r={150} c="#ffd27a" o={0.45} />
      <SerpihKayu x={650} y={872} len={270} w={62} a={-58} S={S} />
      {merah > 0 && <g><Cahaya x={771} y={684} r={260} c="#ff2a2a" o={0.7 * merah} /><ellipse cx={771} cy={684} rx={110} ry={70} fill="#ff5a4a" opacity={0.35 * merah} /></g>}
    </g>
  </Palet>);
};
/** isi panel dalam: penampang dengan pembuluh lebar, cairan, saraf */
const Dalam: React.FC<{ t: number; panas: number; cairan: number; saraf: number }> = ({ t, panas, cairan, saraf }) => {
  const S: V2 = [500, 60];
  return (<Palet p={LANGIT_LUAR}>
    <Langit S={S} t={t} kuat={0.7} />
    <PotonganKulit x={-100} y={180} w={1200} h={800} S={S} t={t} merah={panas * 0.6} saraf={saraf} serpih={{ ux: 560, uy: 520, a: 64, len: 600, w: 70 }}>
      {panas > 0 && <Cahaya x={460} y={680} r={420} c="#ff6a3a" o={0.35 * panas} />}
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={gumpal(180 + (i % 5) * 190, 560 + Math.floor(i / 5) * 230, 60 * cairan + 4, 34 * cairan + 3, i, 0.3, 8, t * 0.4)} fill="#8ad8ff" opacity={0.28 * cairan} />)}
    </PotonganKulit>
  </Palet>);
};
const S15 = (tahap: 0 | 1 | 2): React.FC => () => {
  const { t, word, vertical } = useShot();
  const r = W(word, "redness", 0.6), sw = W(word, "swelling", 0.8), pa = W(word, "pain", 0.8);
  const merah = tahap === 0 ? seg(t, r - 0.3, r + 1) : 1, cairan = tahap === 0 ? 0 : tahap === 1 ? seg(t, sw - 0.6, sw + 0.8) : 1;
  const saraf = tahap === 2 ? 0.4 + 0.6 * seg(t, pa - 0.6, pa + 0.2) * (0.7 + 0.3 * Math.sin(t * 7)) : 0;
  if (tahap === 2) {
    const S: V2 = [vertical ? 1100 : 1300, 100];
    return (<Palet p={LANGIT_LUAR}><Frame vignette={0.5}>
      <Langit S={S} t={t} kuat={0.6} />
      <g transform={vertical ? "translate(560 -300) scale(0.9)" : "translate(-520 -560) scale(1.5)"}>
        <PotonganKulit x={-100} y={180} w={2000} h={900} S={[1300, 100]} t={t} merah={0.5} saraf={saraf}>
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={gumpal(200 + (i % 7) * 260, 560 + Math.floor(i / 7) * 260, 80, 46, i, 0.3, 8, t * 0.4)} fill="#8ad8ff" opacity={0.28} />)}
        </PotonganKulit>
        <Saraf t={t} p={saraf} />
      </g>
      <Gelap S={S} o={0.45} />
    </Frame></Palet>);
  }
  return <Belah vertical={vertical} luar={<Luar t={t} merah={merah} bengkak={cairan} />} dalam={<Dalam t={t} panas={merah} cairan={cairan} saraf={0} />} />;
};

/* ---------------- s16 ---------------- */
const S16a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const i0 = W(word, "inflammation", 1.2), g = geo(vertical), S: V2 = [g.cx, g.y - 40];
  return (<Panggung S={S} t={t} cam={cam} vertical={vertical}>
    <Irisan cx={g.cx} cy={g.cy} s={g.s} S={S} t={t} radang={mix(0.2, 1, seg(t, i0 - 0.4, i0 + 1))} cincin={1} jam={0.5} />
  </Panggung>);
};
/** rantai alarm tanpa bakteri: robek, sinyal, pembuluh melebar */
const S16b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const dm = W(word, "damage", 0.5), S: V2 = [vertical ? 1100 : 1200, 260], cx = vertical ? 940 : 880;
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} vena={1300}>
    <Robek S={S} t={t} sumbat={seg(t, 0, 1.2)} vertical={vertical} cx={cx} cy={560} />
    <Sinyal x={cx} y={560} t={t} t0={dm - 0.2} c="#3ed6c4" r={vertical ? 400 : 520} />
    <SelMast x={cx - (vertical ? 180 : 420)} y={300} r={vertical ? 60 : 80} S={S} t={t} lepas={seg(t, dm + 0.6, dm + 1.6)} nyala={0.4} />
  </Dermis>);
};
/** dua panel: tebakan "terinfeksi?" meredup dan bergeser keluar; panel pembuluh yang merespons tetap */
const S16c: React.FC = () => {
  const { t, word, vertical } = useShot();
  const m = W(word, "mobilizing", 1.2), pergi = seg(t, m - 0.3, m + 0.9, Easing.in(Easing.cubic));
  const a = vertical ? [660, 20, 600, 520] : [20, 20, 930, 1040], b = vertical ? [660, 560, 600, 500] : [970, 20, 930, 1040];
  return (<Frame vignette={0.35}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#0a0420" />
    <g transform={`translate(${-pergi * 700} 0)`}><Panel x={a[0]} y={a[1]} w={a[2]} h={a[3]} o={1 - pergi * 0.85}>
      <g transform={vertical ? "translate(660 20) scale(0.62)" : "translate(20 20) scale(0.97)"}>
        <Luar t={t} merah={1} bengkak={0.5} />
        <rect x={-100} y={-100} width={1200} height={1300} fill="#1a1030" opacity={0.45} />
        <Staph x={600} y={600} r={26} n={9} S={[700, 80]} t={0} redam={0.6} />
        <text x={700} y={560} fontFamily="'Avenir Next',sans-serif" fontWeight={800} fontSize={150} fill="#ffe24a" opacity={0.85}>?</text>
      </g>
    </Panel></g>
    <Panel x={b[0]} y={b[1]} w={b[2]} h={b[3]}><g transform={vertical ? "translate(660 560) scale(0.62)" : "translate(970 20) scale(0.97)"}><Dalam t={t} panas={1} cairan={0.5} saraf={0} /></g></Panel>
  </Frame>);
};
/** goresan bersih tanpa bakteri memerah pelan di tepinya */
const S16d: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const sc = W(word, "scratch", 0.6), merah = 0.25 + 0.75 * seg(t, sc - 0.6, Math.max(sc + 1, dur - 0.2)), S: V2 = [1050, 160];
  const jx = vertical ? 900 : 860, jy = vertical ? 470 : 440, jr = vertical ? 230 : 260, P = jariTitik(jx, jy, -18);
  const g = (u: number) => P(jr * (0.2 + u * 1.5), jr * (0.75 - u * 0.4));
  const d = `M${g(0).join(" ")}Q${P(jr * 0.9, jr * 0.62).join(" ")} ${g(1).join(" ")}`;
  return (<LuarJari S={S} t={t} cam={cam} vertical={vertical}>
    <UjungJari x={jx} y={jy} r={jr} a={-18} S={S} t={t}>
      <path d={d} stroke="#ff3a3a" strokeWidth={120} fill="none" strokeLinecap="round" opacity={0.4 * merah} />
      <path d={d} stroke="#ff6a5a" strokeWidth={48} fill="none" strokeLinecap="round" opacity={0.6 * (0.3 + 0.7 * merah)} />
      <path d={d} stroke="#8a2838" strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#ffd2c0" strokeWidth={4} fill="none" strokeLinecap="round" transform="translate(-3 -8)" />
    </UjungJari>
  </LuarJari>);
};

/* ---------------- s17 ---------------- */
const S17a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1100 : 1180, 260];
  return (<Dermis S={S} t={t * 0.6} cam={cam} vertical={vertical}>
    <Makrofag x={vertical ? 880 : 640} y={460} r={vertical ? 110 : 140} S={S} t={t} nyala={0.5} />
    <Staph x={vertical ? 1100 : 1280} y={520} r={vertical ? 14 : 18} n={11} S={S} t={t} seed={7} />
  </Dermis>);
};
const S17b: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1300, 300], x = ((t * 260) % 2600) - 300;
  return (<DalamVenula S={S} t={t * 2.4} cam={cam} vertical={vertical} serpih={false}>
    {[0, 1, 2].map((i) => <PutihLain key={i} x={((t * 300 + i * 700) % 2600) - 300} y={330 + i * 130} r={vertical ? 70 : 85} S={S} t={t} seed={i + 41} />)}
    <Neutrofil x={vertical ? 960 : x * 0 + 820 + Math.sin(t) * 20} y={470} r={vertical ? 120 : 140} S={S} t={t} rim rot={-t * 40} />
  </DalamVenula>);
};
/** dinding dilihat dari dalam pembuluh: permukaan ubin sel endotel melengkung, cahaya luka samar di baliknya */
const S17c: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1200, 500];
  return (<Palet p={LANGIT_PEMBULUH}><Frame vignette={0.6}>
    <Lapis cam={cam} d={0.3}><Langit S={S} t={t} kuat={0.5} /></Lapis>
    <Lapis cam={cam} d={0.6}><Cahaya x={vertical ? 1000 : 1250} y={560} r={600} c="#ff8a4a" o={0.55} /></Lapis>
    <Lapis cam={cam} d={1}>
      <g transform="translate(960 540) scale(1.25 1.05) translate(-960 -540)"><MosaikEndotel y0={-120} y1={1250} S={S} o={0.92} /></g>
      <Cahaya x={vertical ? 1000 : 1250} y={560} r={380} c="#ffb070" o={0.3} />
      {[0, 1, 2, 3, 4].map((i) => { const x = ((t * 200 + i * 520 + (i % 2) * 180) % 2400) - 200, y = 200 + (i % 3) * 290 + (i > 2 ? 120 : 0); return <g key={i}><Cahaya x={x + 30} y={y + 54} r={140} c="#2a0618" o={0.55} /><Eritrosit x={x} y={y} r={78 * (0.88 + (i % 3) * 0.1)} S={S} tilt={0.25 + i * 0.22} rot={i * 40 - 20} t={t} seed={i} w={undefined} /></g>; })}
    </Lapis>
    <Gelap S={S} o={0.45} />
  </Frame></Palet>);
};

/* ---------------- s18 ---------------- */
/** dinding lengket: sel dinding menyala satu per satu; penanda waktu jam awal */
const S18a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const h = W(word, "hours", 0.8), st = W(word, "sticky", 2.2), S: V2 = [1300, 300], sapu = seg(t, 0, st + 1.2);
  return (<DalamVenula S={S} t={t} cam={cam} vertical={vertical} serpih nyala={sapu}
    depan={<g><circle cx={vertical ? 1150 : 300} cy={vertical ? 300 : 420} r={120} fill="#0a0420" opacity={0.7} /><CincinWaktu cx={vertical ? 1150 : 300} cy={vertical ? 300 : 420} rx={90} ry={90} p={mix(0.05, 1, seg(t, h - 0.3, h + 0.6))} t={t} s={0.8} /></g>}>
    <Cahaya x={mix(-200, 2200, sapu)} y={DIND} r={300} c="#ffe24a" o={0.35 * Math.sin(sapu * Math.PI)} />
    {Array.from({ length: 40 }, (_, i) => { const x = -200 + i * 62, on = clamp((mix(-200, 2300, sapu) - x) / 200); return on > 0 ? <g key={i}><circle cx={x} cy={ATAS + 2} r={9 * on} fill="#ffd23a" /><circle cx={x - 2} cy={ATAS - 1} r={3.5 * on} fill="#fff6c0" /></g> : null; })}
  </DalamVenula>);
};
/** neutrofil menggelinding di dinding (berputar terlihat), sel merah menyalip */
const S18b: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1300, 300], r = vertical ? 120 : 140, x = mix(vertical ? 760 : 520, vertical ? 1100 : 1180, seg(t, 0, 6)), rot = ((x - 500) / r) * 57.3;
  return (<DalamVenula S={S} t={t * 1.6} cam={cam} vertical={vertical} serpih nyala={0.6}>
    <ellipse cx={x} cy={ATAS + 4} rx={r * 0.8} ry={14} fill="#06021a" opacity={0.45} />
    <Neutrofil x={x} y={ATAS - r * 0.97} r={r} S={S} t={t} rim rot={rot} sy={0.97} />
  </DalamVenula>);
};
/** metafora: jalan malam dari atas. Konvoi = aliran darah (truk merah, seperti sel merah), truk ungu berim emas = neutrofil yang mengerem ke bahu jalan */
const Truk: React.FC<{ x: number; y: number; s: number; rim?: boolean; lampu: number; S: V2 }> = ({ x, y, s, rim, lampu, S }) => {
  const badan = rim ? ["#3a2a7a", "#6a54c0", "#9a86e8", "#d8ccff"] : ["#6a1020", "#b02232", "#e0443e", "#ff9a7a"];
  const kab = rim ? ["#2a1a5a", "#5a46a8", "#8a78d8", "#c8bcf8"] : ["#5a0e1c", "#90202e", "#c83a3a", "#ff8a6a"];
  const ki = S[0] < x ? -1 : 1;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* sorot lampu hangat ke depan */}
    <path d={`M96 -22L${96 + 560 * lampu} -110L${96 + 560 * lampu} 110L96 22Z`} fill="#ffe6a0" opacity={0.16 * lampu} />
    <path d={`M96 -14L${96 + 300 * lampu} -50L${96 + 300 * lampu} 50L96 14Z`} fill="#fff4c8" opacity={0.2 * lampu} />
    <ellipse cx={-6} cy={14} rx={136} ry={52} fill="#04020e" opacity={0.55} />
    {/* bak muatan: tiga nada, sisi menghadap cahaya lebih terang */}
    <path d={kotakT(-134, -40, 176, 80, 14)} fill={badan[0]} />
    <path d={kotakT(-130, -38, 168, 72, 12)} fill={badan[1]} />
    <path d={kotakT(-124, ki < 0 ? -34 : -10, 156, 40, 10)} fill={badan[2]} />
    <path d={kotakT(-118, ki < 0 ? -32 : 4, 140, 10, 5)} fill={badan[3]} opacity={0.7} />
    {[-90, -50, -10].map((u) => <path key={u} d={`M${u} -36V36`} stroke={badan[0]} strokeWidth={3} opacity={0.5} />)}
    {/* kabin */}
    <path d={kotakT(46, -34, 56, 68, 16)} fill={kab[0]} />
    <path d={kotakT(48, -32, 52, 62, 14)} fill={kab[1]} />
    <path d={kotakT(70, -26, 24, 52, 8)} fill="#1a2a4a" />
    <path d={kotakT(74, -22, 8, 20, 4)} fill="#8ab8e8" opacity={0.6} />
    <circle cx={100} cy={-22} r={7} fill="#fff6c8" /><circle cx={100} cy={22} r={7} fill="#fff6c8" />
    <circle cx={-132} cy={-30} r={6} fill="#ff3a3a" /><circle cx={-132} cy={30} r={6} fill="#ff3a3a" />
    {lampu < 0.8 && <><circle cx={-138} cy={-30} r={18} fill="#ff4a4a" opacity={0.35} /><circle cx={-138} cy={30} r={18} fill="#ff4a4a" opacity={0.35} /></>}
    {rim && <path d={kotakT(-142, -46, 252, 92, 22)} fill="none" stroke="#ffe24a" strokeWidth={7} />}
  </g>);
};
/** pohon dilihat dari atas: tajuk bulat bertingkat */
const Tajuk: React.FC<{ x: number; y: number; r: number; S: V2 }> = ({ x, y, r, S }) => {
  const dx = (S[0] - x) / 2000 * r * 0.3, dy = (S[1] - y) / 2000 * r * 0.3;
  return (<g><circle cx={x + 10} cy={y + 14} r={r} fill="#04060e" opacity={0.6} /><circle cx={x} cy={y} r={r} fill="#14304a" /><circle cx={x + dx} cy={y + dy} r={r * 0.75} fill="#1e4a5e" /><circle cx={x + dx * 2} cy={y + dy * 2} r={r * 0.45} fill="#2e6a72" /><circle cx={x + dx * 2.6} cy={y + dy * 2.6} r={r * 0.18} fill="#5aa08a" opacity={0.7} /></g>);
};
const S18c: React.FC = () => {
  const { t, word, vertical } = useShot();
  const sh = W(word, "shoulder", 1.2), pelan = seg(t, sh - 1.2, sh + 0.6, Easing.out(Easing.cubic)), S: V2 = [960, -100];
  const jalan = 520, lebar = vertical ? 260 : 300, s = vertical ? 0.75 : 0.95;
  const xk = mix(vertical ? 700 : 300, vertical ? 1000 : 1150, Easing.out(Easing.cubic)(clamp(t / Math.max(1, sh + 1.2)))) + (t > sh + 1.2 ? (t - sh - 1.2) * 30 : 0);
  const bahu = jalan + lebar * 0.78;
  return (<Frame vignette={0.5}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#0e1430" />
    <Cahaya x={S[0]} y={260} r={1100} c="#ffb84a" o={0.18} />
    {/* tepi rumput berlapis dengan pohon */}
    <rect x={-400} y={jalan - lebar - 60} width={2800} height={60} fill="#1a2c40" />
    <rect x={-400} y={jalan + lebar} width={2800} height={60} fill="#1a2c40" />
    {Array.from({ length: 14 }, (_, i) => <Tajuk key={i} x={(i * 173) % 2200 - 60} y={jalan - lebar - 150 - (i % 3) * 40} r={70 + (i % 3) * 22} S={S} />)}
    {Array.from({ length: 14 }, (_, i) => <Tajuk key={`b${i}`} x={(i * 211 + 80) % 2200 - 60} y={jalan + lebar + 150 + (i % 3) * 40} r={70 + (i % 3) * 22} S={S} />)}
    {/* aspal: lebih terang ke arah cahaya */}
    <rect x={-400} y={jalan - lebar} width={2800} height={lebar * 2} fill="#272a4a" />
    <rect x={-400} y={jalan - lebar} width={2800} height={lebar * 0.5} fill="#30345a" />
    <rect x={-400} y={jalan + lebar * 0.56} width={2800} height={lebar * 0.44} fill="#3a3256" />
    {[-0.2, 0.2].map((v, i) => <path key={i} d={`M-400 ${jalan + v * lebar}H2400`} stroke="#d8d0f0" strokeWidth={8} strokeDasharray="70 60" strokeDashoffset={-t * 900} opacity={0.55} />)}
    <path d={`M-400 ${jalan + lebar * 0.56}H2400`} stroke="#ffd23a" strokeWidth={7} opacity={0.75} />
    {/* konvoi melesat: jejak lampu merah */}
    {Array.from({ length: 7 }, (_, i) => { const x = ((t * 1100 + i * 420) % 2800) - 400, y = jalan + (i % 3 - 1) * lebar * 0.38;
      return <g key={i}><path d={`M${x - 700} ${y}H${x - 120}`} stroke="#ff4a4a" strokeWidth={12} opacity={0.35} strokeLinecap="round" /><Truk x={x} y={y} s={s} lampu={1} S={S} /></g>; })}
    <Cahaya x={xk} y={bahu} r={220} c="#ffe24a" o={0.3} />
    <Truk x={xk} y={bahu} s={s} rim lampu={1 - pelan * 0.7} S={S} />
  </Frame>);
};

/* ---------------- s19 ---------------- */
const S19: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const gr = W(word, "grips", 0.6), fl = W(word, "flattens", 1.4), r = vertical ? 120 : 140;
  const henti = seg(t, gr - 0.3, gr + 0.4, Easing.out(Easing.cubic)), pipih = seg(t, fl - 0.4, fl + 0.4, Easing.out(Easing.back(1.6)));
  const goyang = Math.sin(t * 14) * 0.04 * Math.exp(-Math.max(0, t - fl) * 2.5) * (t > fl ? 1 : 0);
  const sx = mix(1, 1.45, pipih) + goyang, sy = 1 / sx, x = (vertical ? 900 : 760) + mix(-120, 0, henti), S: V2 = [1300, 300];
  return (<DalamVenula S={S} t={t * 1.8} cam={cam} vertical={vertical} serpih nyala={0.6}>
    {/* garis aliran: sel merah yang melesat */}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${((t * 900 + i * 400) % 2600) - 600} ${260 + i * 60}h${-380}`} stroke="#ff6a5a" strokeWidth={14} strokeLinecap="round" opacity={0.35} />)}
    <ellipse cx={x} cy={ATAS + 4} rx={r * sx * 0.9} ry={14} fill="#06021a" opacity={0.5} />
    <Neutrofil x={x} y={ATAS - r * sy * 0.97} r={r} sx={sx} sy={sy} S={S} t={t} rim />
  </DalamVenula>);
};

/* ---------------- s20 ---------------- */
const S20: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const se = W(word, "seam", 2), maju = seg(t, 0, Math.max(se + 0.4, dur - 0.5), Easing.inOut(Easing.sin)), r = vertical ? 120 : 140;
  const celah = vertical ? 1080 : 1180, x = mix(celah - (vertical ? 300 : 520), celah - r * 0.6, maju), denyut = Math.sin(t * 3) * 0.05, S: V2 = [1300, 300];
  return (<DalamVenula S={S} t={t} cam={cam} vertical={vertical} serpih nyala={0.5} celahX={celah} buka={4}>
    <Cahaya x={celah} y={DIND} r={150} c="#ffe24a" o={0.4 + 0.4 * seg(t, se - 0.3, se + 0.5)} />
    <path d={`M${celah} ${ATAS - 4}L${celah} ${DIND + 55}`} stroke="#ffe24a" strokeWidth={8} strokeLinecap="round" opacity={0.9} />
    <path d={`M${celah} ${ATAS - 4}L${celah} ${DIND + 55}`} stroke="#fff8d0" strokeWidth={3} strokeLinecap="round" />
    <ellipse cx={x} cy={ATAS + 4} rx={r * 1.3} ry={14} fill="#06021a" opacity={0.5} />
    {/* tepi depan menjulur (ke kanan), belakang tertarik */}
    <g transform={`translate(${x} ${ATAS}) skewX(${-8 - denyut * 40}) translate(${-x} ${-ATAS})`}>
      <Neutrofil x={x} y={ATAS - r * 0.66} r={r} sx={1.5 + denyut} sy={0.67} S={S} t={t} rim />
    </g>
  </DalamVenula>);
};

/* ---------------- s22 ---------------- */
/** sisipan potongan dinding: antara dua sel (A) atau menembus satu sel (B) */
const Sisip: React.FC<{ x: number; y: number; w: number; h: number; t: number; p: number; tembus: boolean; o?: number }> = ({ x, y, w, h, t, p, tembus, o = 1 }) => {
  const S: V2 = [x + w * 0.7, y - 40], y0 = y + h * 0.48, cx = x + w / 2;
  return (<Panel x={x} y={y} w={w} h={h} o={o}>
    <rect x={x} y={y} width={w} height={h * 0.48} fill="#3a1a5a" />
    <rect x={x} y={y0} width={w} height={h * 0.52} fill="#1a0a3a" />
    <Cahaya x={cx} y={y + h * 0.2} r={w * 0.5} c="#ff9e6a" o={0.3} />
    {tembus ? <g>
      <DindingVenula x0={x - 40} x1={x + w + 40} y={y0} h={70} S={S} t={t} n={3} />
      {/* lubang sementara di tengah satu sel, menutup lagi setelah sel lewat */}
      <ellipse cx={cx} cy={y0} rx={30 * Math.sin(Math.min(1, p * 1.25) * Math.PI)} ry={36} fill="#1a0a3a" />
      {/* satu sel utuh: garis tepi menerus, pori bercincin di tengahnya */}
      <path d={kotakT(cx - (w + 80) / 6 + 4, y0 - 37, (w + 80) / 3 - 8, 74, 30)} fill="none" stroke="#ffe24a" strokeWidth={5} opacity={0.9} />
      <ellipse cx={cx} cy={y0} rx={30} ry={40} fill="none" stroke="#bff4ff" strokeWidth={5} opacity={0.9} />
    </g> : <g>
      <DindingVenula x0={x - 40} x1={x + w + 40} y={y0} h={70} S={S} t={t} n={4} celahX={cx} buka={16} />
      {/* dua sel terpisah: garis tepi masing-masing bertemu di sambungan */}
      <path d={kotakT(cx - (w + 80) / 4, y0 - 37, (w + 80) / 4 - 12, 74, 30)} fill="none" stroke="#ffe24a" strokeWidth={5} opacity={0.9} />
      <path d={kotakT(cx + 12, y0 - 37, (w + 80) / 4 - 12, 74, 30)} fill="none" stroke="#ffe24a" strokeWidth={5} opacity={0.9} />
    </g>}
    {p < 0.98 && <g transform={`translate(${cx} ${y0}) scale(0.55) translate(${-cx} ${-y0})`}><NeutrofilJamPasir x={cx} y0={y0} r={150} k={p} S={S} t={t} celah={40} leher={24} /></g>}
    {p >= 0.98 && <Neutrofil x={cx} y={y0 + 120} r={80} S={S} t={t} rim />}
  </Panel>);
};
const S22 = (tahap: 0 | 1 | 2): React.FC => () => {
  const { t, word, vertical, cam } = useShot();
  const be = W(word, "between", 0.3), th = W(word, "through", 0.3), ti = W(word, "tissue", 1.2);
  if (tahap === 2) {
    const S: V2 = [vertical ? 1100 : 1180, 200], bulat = seg(t, ti - 0.6, ti + 0.6);
    return (<Dermis S={S} t={t} cam={cam} vertical={vertical} vena={230}>
      <Neutrofil x={vertical ? 900 : 760} y={560} r={vertical ? 130 : 160} sx={mix(1.2, 1, bulat)} sy={mix(0.85, 1, bulat)} S={S} t={t} rim />
      <Staph x={vertical ? 1120 : 1320} y={620} r={14} n={9} S={S} t={t} seed={3} />
    </Dermis>);
  }
  const pa = seg(t, be - 0.4, be + 1.6), pb = tahap === 1 ? seg(t, th - 0.4, th + 1.6) : 0;
  const A = tahap === 0 ? (vertical ? [680, 200, 560, 420] : [380, 110, 1160, 880]) : vertical ? [690, 140, 540, 380] : [100, 190, 820, 620], B = vertical ? [690, 560, 540, 380] : [1000, 190, 820, 620];
  return (<Palet p={LANGIT_PEMBULUH}><Frame vignette={0.45}>
    <Lapis cam={cam} d={0.3}><Langit S={[960, 100]} t={t} kuat={0.45} /></Lapis>
    <Lapis cam={cam} d={1}>
      <Sisip x={A[0]} y={A[1]} w={A[2]} h={A[3]} t={t} p={tahap === 0 ? pa : 1} tembus={false} />
      {tahap === 1 && <Sisip x={B[0]} y={B[1]} w={B[2]} h={B[3]} t={t} p={pb} tembus />}
    </Lapis>
    <Gelap S={[960, 100]} o={0.4} />
  </Frame></Palet>);
};

/* ---------------- ekspor ---------------- */
export const k2 = {
  s12: [
    shot(S12a, k({ labels: { "MINUTE ZERO": L(960, 140) }, focus: 960 }, [{ at: 0, x: 960, y: 560, z: 1.0 }, { at: "akhir", x: 960, y: 600, z: 1.08 }])),
    shot(S12b, k({ labels: { FRAGMENTS: L(560, 200), PLUG: L(1300, 330) }, focus: 900 }, [{ at: 0, x: 880, y: 540, z: 1.0 }, { at: "plug", x: 880, y: 560, z: 1.18 }, { at: "akhir", x: 880, y: 560, z: 1.24 }])),
  ],
  s13: [
    shot(S13a, k({ labels: { "DANGER SIGNALS": L(960, 150) }, focus: 900 }, [{ at: 0, x: 900, y: 560, z: 1.2 }, { at: "akhir", x: 900, y: 540, z: 1.0 }])),
    shot(S13b, k({ labels: { "A CALL": L(560, 170) }, focus: 900 }, [{ at: 0, x: 900, y: 600, z: 1.05 }, { at: "akhir", x: 900, y: 660, z: 1.15 }])),
  ],
  s14: [shot(S14, k({ labels: { WIDENS: L(1300, 200), LEAKY: L(1300, 290) }, focus: 860 }, [{ at: 0, x: 800, y: 520, z: 1.08 }, { at: "leaky", x: 900, y: 600, z: 1.12 }, { at: "akhir", x: 920, y: 620, z: 1.14 }]))],
  s15: [
    shot(S15(0), { labels: { REDNESS: L(480, 110), HEAT: L(1440, 110) }, drift: false, focus: 960 }),
    shot(S15(1), { labels: { SWELLING: L(960, 110) }, drift: false, focus: 960 }),
    shot(S15(2), { labels: { PAIN: L(560, 170) }, focus: 960 }),
  ],
  s16: [
    shot(S16a, k({ labels: { INFLAMMATION: L(960, 140) }, focus: 960 }, [{ at: 0, x: 960, y: 560, z: 1.0 }, { at: "akhir", x: 1000, y: 520, z: 1.14 }])),
    shot(S16b, k({ labels: { DAMAGE: L(560, 170) }, focus: 900 }, [{ at: 0, x: 900, y: 540, z: 1.06 }, { at: "akhir", x: 900, y: 560, z: 1.12 }])),
    shot(S16c, { labels: { MOBILIZING: L(1440, 110) }, drift: false, focus: 960 }),
    shot(S16d, k({ labels: { "CLEAN SCRATCH": L(560, 170) }, focus: 900 }, [{ at: 0, x: 880, y: 520, z: 1.1 }, { at: "akhir", x: 860, y: 560, z: 1.22 }])),
  ],
  s17: [
    shot(S17a, k({ focus: 900 }, [{ at: 0, x: 820, y: 540, z: 1.02 }, { at: "akhir", x: 980, y: 540, z: 1.06 }])),
    shot(S17b, k({ labels: { "SWEPT ALONG": L(560, 170) }, focus: 900 }, [{ at: 0, x: 900, y: 520, z: 1.08 }, { at: "akhir", x: 900, y: 520, z: 1.12 }])),
    shot(S17c, k({ labels: { "VESSEL WALL": L(960, 140) }, focus: 1000 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 1060, y: 560, z: 1.12 }])),
  ],
  s18: [
    shot(S18a, k({ labels: { "FIRST HOURS": L(560, 170), STICKY: L(960, 600) }, focus: 960 }, [{ at: 0, x: 960, y: 560, z: 1.0 }, { at: "akhir", x: 960, y: 620, z: 1.1 }])),
    shot(S18b, k({ labels: { ROLLS: L(560, 170) }, focus: 900 }, [{ at: 0, x: 760, y: 560, z: 1.14 }, { at: "akhir", x: 1060, y: 580, z: 1.18 }])),
    shot(S18c, { labels: { "ROAD SHOULDER": L(960, 140) }, drift: false, focus: 960 }),
  ],
  s19: [shot(S19, k({ labels: { GRIPS: L(560, 300), FLATTENS: L(560, 390) }, focus: 860 }, [{ at: 0, x: 820, y: 560, z: 1.14 }, { at: "flattens", x: 800, y: 600, z: 1.26 }, { at: "akhir", x: 800, y: 610, z: 1.3 }]))],
  s20: [shot(S20, k({ labels: { SEAM: L(1280, 640) }, focus: 1000 }, [{ at: 0, x: 860, y: 580, z: 1.12 }, { at: "akhir", x: 1060, y: 620, z: 1.24 }]))],
  s22: [
    shot(S22(0), k({ labels: { BETWEEN: L(510, 130) }, focus: 960 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 960, y: 540, z: 1.04 }])),
    shot(S22(1), k({ labels: { THROUGH: L(1410, 130) }, focus: 960 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 960, y: 540, z: 1.04 }])),
    shot(S22(2), k({ labels: { "THE TISSUE": L(560, 170) }, focus: 900 }, [{ at: 0, x: 860, y: 540, z: 1.08 }, { at: "akhir", x: 860, y: 560, z: 1.14 }])),
  ],
};

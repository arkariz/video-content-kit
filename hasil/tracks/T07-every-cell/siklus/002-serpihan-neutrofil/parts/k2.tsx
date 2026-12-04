// T07 siklus 002, kelompok 2: s12 sampai s22 (tanpa s21 di hero.tsx). Arah: 03-visual.json, gaya hero dan kelompok 1.
// Klaim: C29 (trombosit pecahan sel), C03 dan C09 (sel mast, histamin, pembuluh melebar dan bocor), C11 (sinyal luka),
// tanda radang (merah, panas, bengkak, nyeri), C10 dan C30 (menggelinding, menempel, merayap, keluar venula).
// Metafora: konvoi truk di bahu jalan (s18c). Panel "infected?" di s16c adalah tebakan yang ditolak.
import React from "react";
import { Easing } from "remotion";
import { Frame, Lapis, mix, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Eritrosit } from "../../001-sel-darah-merah/parts/biologi";
import { Gelap, Langit, Palet } from "../../001-sel-darah-merah/parts/sinema";
import { Cahaya, DindingVenula, LANGIT_LUAR, LANGIT_PEMBULUH, MosaikEndotel, Neutrofil, NeutrofilJamPasir, Staph, Trombosit, UjungJari, gumpal, jariTitik } from "./sel";
import { DalamVenula, k } from "./hero";
import { CincinWaktu, Irisan, Makrofag, PotonganKulit, SelMast, Venula, kotakT } from "./aset2";
import { Dermis, JariSerpih, LuarJari, Panggung, PutihLain, W, geo } from "./k1";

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
    {/* trombosit: datang berguling lalu menumpuk di tepi robek */}
    {Array.from({ length: 14 }, (_, i) => { const on = i < n, a = (i * 2.4) % 6.28, q = (18 + (i % 5) * 14) * s, px = cx + Math.cos(a) * q * 1.4, py = cy + Math.sin(a) * q * 0.9;
      const dtg = clamp(sumbat * 14 - i), fx = mix(px - 400 * s, px, Easing.out(Easing.cubic)(dtg)), fy = mix(py - 260 * s, py, Easing.out(Easing.cubic)(dtg));
      return dtg > 0 || on ? <g key={i} transform={`translate(${fx} ${fy}) scale(${mix(1, 1.25, dtg)} ${mix(1, 0.7, dtg)}) translate(${-fx} ${-fy})`}><Trombosit x={fx} y={fy} r={26 * s} S={S} t={t} seed={i + 4} /></g> : null; })}
  </g>);
};

/* ---------------- s12 ---------------- */
const S12a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const z = W(word, "zero", 0.5), g = geo(vertical), S: V2 = [g.cx, g.y - 40], kilat = Math.sin(seg(t, z - 0.1, z + 0.7) * Math.PI);
  return (
    <Panggung S={S} t={t} cam={cam} vertical={vertical}>
      <Irisan cx={g.cx} cy={g.cy} s={g.s} S={S} t={t} cincin={1} jam={0} radang={0.2}
        atasIris={<Cahaya x={g.cx} y={g.y + g.h + 60 * g.s - 86 * g.s} r={160 * g.s} c="#ffe24a" o={0.7 * kilat} />} />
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
    {[[cx + 260, 380], [cx + 330, 700]].map(([x, y], i) => <g key={i}><path d={gumpal(x, y, 70, 52, i + 9, 0.3, 9, t * 0.3)} fill="#5a1a52" opacity={0.85} /><circle cx={x - 10} cy={y} r={18} fill="#7a3a8a" /></g>)}
    <Sinyal x={cx} y={560} t={t} t0={d - 0.3} c="#3ed6c4" r={vertical ? 420 : 560} />
    <Sinyal x={cx + 290} y={520} t={t} t0={d} c="#ff8ab8" r={vertical ? 340 : 440} n={2} />
  </Dermis>);
};
const S13b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const c = W(word, "call", 0.8), sampai = seg(t, 0, c + 0.3, Easing.inOut(Easing.cubic)), S: V2 = [1300, 300];
  return (<DalamVenula S={S} t={t} cam={cam} vertical={vertical} serpih={false} nyala={0.2 + 0.8 * seg(t, c - 0.2, c + 0.8)}>
    {/* kabut toska naik dari jaringan ke dinding tempat neutrofil lewat */}
    {Array.from({ length: 6 }, (_, i) => <Cahaya key={i} x={(vertical ? 760 : 500) + i * (vertical ? 80 : 180)} y={mix(1150, DIND + 30, sampai) + Math.sin(t + i) * 20} r={220} c="#3ed6c4" o={0.35} />)}
    <PutihLain x={((t * 140) % 2200) - 100} y={600} r={vertical ? 80 : 95} S={S} t={t} seed={13} nyala={0.5 * seg(t, c, c + 0.8)} />
  </DalamVenula>);
};

/* ---------------- s14 ---------------- */
const S14: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wi = W(word, "widens", 1.6), le = W(word, "leaky", 2.6), lepas = seg(t, wi - 1.2, wi + 0.2, Easing.out(Easing.cubic)), lebar = mix(1, 1.6, seg(t, wi - 0.3, wi + 0.8, Easing.out(Easing.back(1.3)))), bocor = seg(t, le - 0.4, le + 1);
  const S: V2 = [vertical ? 1100 : 1180, 260], vy = vertical ? 640 : 640, mx = vertical ? 860 : 640;
  const vp: V2[] = [[-300, vy + 60], [500, vy - 10], [1200, vy + 30], [2300, vy - 30]];
  return (<Dermis S={S} t={t} cam={cam} vertical={vertical} vena={1300}>
    <Venula p={vp} w={110} t={t} lebar={lebar} />
    {/* tetes cairan merembes lewat sambungan dinding */}
    {Array.from({ length: 12 }, (_, i) => { const x = 200 + i * 150, u = ((t * 0.5 + i * 0.37) % 1) * bocor, y = vy + (i % 2 ? -1 : 1) * (60 * lebar + u * 120);
      return <g key={i} opacity={bocor * (1 - u * 0.6)}><circle cx={x} cy={y} r={11} fill="#9ae8ff" opacity={0.7} /><circle cx={x - 3} cy={y - 3} r={4} fill="#fff" opacity={0.8} /></g>; })}
    <SelMast x={mx} y={vertical ? 420 : 380} r={vertical ? 80 : 100} S={S} t={t} lepas={lepas} nyala={0.5} />
  </Dermis>);
};

/* ---------------- s15 ---------------- */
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
    <g transform={`translate(-140 40) scale(${1 + bengkak * 0.05})`}><JariSerpih t={t} vertical={false} S={S} merah={merah} /></g>
    {merah > 0 && <Cahaya x={420} y={660} r={260} c="#ff3a3a" o={0.4 * merah} />}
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
  const saraf = tahap === 2 ? (0.5 + 0.5 * Math.sin(t * 7)) * seg(t, pa - 0.4, pa + 0.2) : 0;
  if (tahap === 2) {
    const S: V2 = [vertical ? 1100 : 1300, 100];
    return (<Palet p={LANGIT_LUAR}><Frame vignette={0.5}>
      <Langit S={S} t={t} kuat={0.6} />
      <g transform={vertical ? "translate(560 -300) scale(0.9)" : "translate(-520 -560) scale(1.5)"}>
        <PotonganKulit x={-100} y={180} w={2000} h={900} S={[1300, 100]} t={t} merah={0.5} saraf={saraf}>
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={gumpal(200 + (i % 7) * 260, 560 + Math.floor(i / 7) * 260, 80, 46, i, 0.3, 8, t * 0.4)} fill="#8ad8ff" opacity={0.28} />)}
        </PotonganKulit>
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
        <Staph x={560} y={300} r={26} n={9} S={[700, 80]} t={0} redam={0.6} />
        <text x={720} y={330} fontFamily="'Avenir Next',sans-serif" fontWeight={800} fontSize={150} fill="#ffe24a" opacity={0.85}>?</text>
      </g>
    </Panel></g>
    <Panel x={b[0]} y={b[1]} w={b[2]} h={b[3]}><g transform={vertical ? "translate(660 560) scale(0.62)" : "translate(970 20) scale(0.97)"}><Dalam t={t} panas={1} cairan={0.5} saraf={0} /></g></Panel>
  </Frame>);
};
/** goresan bersih tanpa bakteri memerah pelan di tepinya */
const S16d: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const sc = W(word, "scratch", 0.6), merah = seg(t, sc - 0.2, Math.max(sc + 1.5, dur - 0.2)), S: V2 = [1050, 160];
  const jx = vertical ? 900 : 860, jy = vertical ? 470 : 440, jr = vertical ? 230 : 260, P = jariTitik(jx, jy, -18);
  const g = (u: number) => P(jr * (0.1 + u * 1.3), jr * (0.95 - u * 0.12));
  const d = `M${g(0).join(" ")}Q${P(jr * 0.8, jr * 0.75).join(" ")} ${g(1).join(" ")}`;
  return (<LuarJari S={S} t={t} cam={cam} vertical={vertical}>
    <UjungJari x={jx} y={jy} r={jr} a={-18} S={S} t={t}>
      <path d={d} stroke="#ff4a4a" strokeWidth={60} fill="none" strokeLinecap="round" opacity={0.35 * merah} />
      <path d={d} stroke="#ff7a6a" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.5 * merah} />
      <path d={d} stroke="#8a2838" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#ffd2c0" strokeWidth={2.5} fill="none" strokeLinecap="round" transform="translate(-3 -6)" />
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
      {[0, 1, 2].map((i) => <Eritrosit key={i} x={((t * 200 + i * 800) % 2400) - 200} y={260 + i * 280} r={60} S={S} tilt={0.3} rot={i * 30} t={t} seed={i} w={undefined} />)}
    </Lapis>
    <Gelap S={S} o={0.45} />
  </Frame></Palet>);
};

/* ---------------- s18 ---------------- */
/** dinding lengket: sel dinding menyala satu per satu; penanda waktu jam awal */
const S18a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const h = W(word, "hours", 0.8), st = W(word, "sticky", 2.2), S: V2 = [1300, 300], sapu = seg(t, st - 0.6, st + 1.2);
  return (<DalamVenula S={S} t={t} cam={cam} vertical={vertical} serpih nyala={sapu}
    depan={<CincinWaktu cx={vertical ? 1150 : 1660} cy={200} rx={90} ry={90} p={mix(0, 1, seg(t, h - 0.3, h + 0.6))} t={t} s={0.8} />}>
    <Cahaya x={mix(-200, 2200, sapu)} y={DIND} r={300} c="#ffe24a" o={0.35 * Math.sin(sapu * Math.PI)} />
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
/** metafora: jalan malam dari atas, konvoi truk melesat, satu truk berim kuning mengerem ke bahu jalan */
const Truk: React.FC<{ x: number; y: number; s: number; rim?: boolean; lampu: number }> = ({ x, y, s, rim, lampu }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M80 -14L${80 + 520 * lampu} -60L${80 + 520 * lampu} 60L80 14Z`} fill="#fff0b0" opacity={0.18} />
    <ellipse cx={-10} cy={8} rx={120} ry={46} fill="#04020e" opacity={0.5} />
    <path d={kotakT(-130, -36, 170, 72, 12)} fill={rim ? "#8a74d8" : "#4a4a6a"} />
    <path d={kotakT(-126, -32, 162, 20, 8)} fill="#ffffff" opacity={0.18} />
    <path d={kotakT(48, -30, 50, 60, 12)} fill={rim ? "#c9b8f0" : "#6a6a8a"} />
    <circle cx={96} cy={-18} r={6} fill="#fff6c8" /><circle cx={96} cy={18} r={6} fill="#fff6c8" />
    <circle cx={-128} cy={-26} r={5} fill="#ff3a3a" opacity={0.9} /><circle cx={-128} cy={26} r={5} fill="#ff3a3a" opacity={0.9} />
    {rim && <path d={kotakT(-136, -42, 240, 84, 18)} fill="none" stroke="#ffe24a" strokeWidth={6} />}
  </g>);
const S18c: React.FC = () => {
  const { t, word, vertical } = useShot();
  const sh = W(word, "shoulder", 1.2), pelan = seg(t, sh - 1.2, sh + 0.6, Easing.out(Easing.cubic)), S: V2 = [960, -100];
  const jalan = 540, lebar = vertical ? 300 : 360, s = vertical ? 0.7 : 0.9;
  const xk = mix(vertical ? 700 : 300, vertical ? 1000 : 1150, Easing.out(Easing.cubic)(clamp(t / Math.max(1, sh + 1.2)))) + (t > sh + 1.2 ? (t - sh - 1.2) * 30 : 0);
  return (<Frame vignette={0.5}>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#0c1020" />
    <Cahaya x={S[0]} y={200} r={900} c="#ffc23a" o={0.12} />
    {/* tepi jalan: rumput gelap dan pohon dari atas */}
    {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={(i * 197) % 2100 - 60} cy={i % 2 ? 150 : 930} r={70 + (i % 3) * 20} fill="#142030" />)}
    <rect x={-400} y={jalan - lebar} width={2800} height={lebar * 2} fill="#1e2232" />
    <rect x={-400} y={jalan + lebar * 0.55} width={2800} height={lebar * 0.45} fill="#262a3c" />
    {[-0.2, 0.2].map((v, i) => <path key={i} d={`M-400 ${jalan + v * lebar}H2400`} stroke="#c8c8d8" strokeWidth={8} strokeDasharray="70 60" strokeDashoffset={-t * 900} opacity={0.6} />)}
    <path d={`M-400 ${jalan + lebar * 0.55}H2400`} stroke="#ffd23a" strokeWidth={6} opacity={0.7} />
    {/* konvoi melesat: garis cahaya panjang */}
    {Array.from({ length: 7 }, (_, i) => { const x = ((t * 1100 + i * 420) % 2800) - 400, y = jalan + (i % 3 - 1) * lebar * 0.36;
      return <g key={i}><path d={`M${x - 600} ${y}H${x}`} stroke="#ff4a4a" strokeWidth={10} opacity={0.4} strokeLinecap="round" /><Truk x={x} y={y} s={s} lampu={1} /></g>; })}
    <Truk x={xk} y={jalan + lebar * 0.76 - 0 * pelan} s={s} rim lampu={1 - pelan * 0.7} />
    <Cahaya x={xk} y={jalan + lebar * 0.76} r={160} c="#ffe24a" o={0.25} />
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
    <Cahaya x={celah} y={DIND} r={120} c="#ffe24a" o={0.55 * seg(t, se - 0.3, se + 0.5)} />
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
    </g> : <DindingVenula x0={x - 40} x1={x + w + 40} y={y0} h={70} S={S} t={t} n={4} celahX={cx} buka={16} />}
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
  const A = vertical ? [690, 140, 540, 380] : [150, 220, 780, 560], B = vertical ? [690, 560, 540, 380] : [990, 220, 780, 560];
  return (<Palet p={LANGIT_PEMBULUH}><Frame vignette={0.45}>
    <Lapis cam={cam} d={0.3}><Langit S={[960, 100]} t={t} kuat={0.45} /></Lapis>
    <Lapis cam={cam} d={0.6}><DindingVenula x0={-300} x1={2300} y={900} h={110} S={[960, 100]} t={t} n={11} /></Lapis>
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
  s19: [shot(S19, k({ labels: { GRIPS: L(560, 170), FLATTENS: L(560, 260) }, focus: 860 }, [{ at: 0, x: 820, y: 560, z: 1.14 }, { at: "flattens", x: 800, y: 600, z: 1.26 }, { at: "akhir", x: 800, y: 610, z: 1.3 }]))],
  s20: [shot(S20, k({ labels: { SEAM: L(1180, 380) }, focus: 1000 }, [{ at: 0, x: 860, y: 580, z: 1.12 }, { at: "akhir", x: 1060, y: 620, z: 1.24 }]))],
  s22: [
    shot(S22(0), k({ labels: { BETWEEN: L(540, 140) }, focus: 960 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 960, y: 540, z: 1.04 }])),
    shot(S22(1), k({ labels: { THROUGH: L(1380, 140) }, focus: 960 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 960, y: 540, z: 1.04 }])),
    shot(S22(2), k({ labels: { "THE TISSUE": L(560, 170) }, focus: 900 }, [{ at: 0, x: 860, y: 540, z: 1.08 }, { at: "akhir", x: 860, y: 560, z: 1.14 }])),
  ],
};

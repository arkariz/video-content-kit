// T07 siklus 003: aset subjek (03-visual.json). Rendering datar bertingkat seperti 001 (Organ, cahaya pusat S), tanpa garis tepi.
// Sel otot jantung: bercabang Y, lurik, satu inti, ujung bertangga (C03, C04). Warna sel gaya pewarnaan, kecuali merah darah.
import React from "react";
import { R } from "@r3";
import { type V2 } from "@r3/art";
import { Buram, Butir, Cahaya, Langit, Organ, pudar, sabit, type PaletLangit, type Warna } from "../../001-sel-darah-merah/parts/sinema";
import { bulat, gumpal } from "../../001-sel-darah-merah/parts/dunia";
import { Eritrosit } from "../../001-sel-darah-merah/parts/biologi";

const f = (n: number) => n.toFixed(1);

export const OTOT: Warna = ["#3a0a2a", "#a3244f", "#e8566e", "#ffb3b8"];
export const KARBON: Warna = ["#06363a", "#13897f", "#3ed6c4", "#c8fff4"];
export const LAHIR: Warna = ["#4a1c08", "#a8581a", "#f0a040", "#ffe0a8"];
export const INTI: Warna = ["#140640", "#2e1470", "#5a30b4", "#b49cff"];
export const ABU: Warna = ["#2a2038", "#4c4060", "#7a6a80", "#b8aac0"];
export const RIM = "#ffe24a";
export const LANGIT_OTOT: PaletLangit = { stops: ["#fff4d0", "#ffc83a", "#f2662a", "#9c2450", "#4e1650", "#2a1240", "#0c0624"], sinar: "#ffc23a", gelap: ["#2a1240", "#1a0d3d", "#0a0620"] };
export const LANGIT_PLUM: PaletLangit = { stops: ["#ffd8a0", "#e0705a", "#8e2a5c", "#52185a", "#32124c", "#1e0c40", "#0a0620"], sinar: "#ffb060", gelap: ["#220f42", "#16093a", "#080418"] };

/* ============================== SEL OTOT JANTUNG (L1) ============================== */
type P = [number, number];
/** path sel dalam satuan panjang L: cabang atas, ujung bertangga di tiga muka (C03, C04) */
export const jalurSel = (L: number) => {
  const p = (x: number, y: number) => `${f(x * L)} ${f(y * L)}`;
  return `M${p(-0.5, -0.145)}C${p(-0.34, -0.185)} ${p(-0.14, -0.13)} ${p(0.02, -0.155)}C${p(0.15, -0.18)} ${p(0.2, -0.35)} ${p(0.37, -0.39)}`
    + `L${p(0.395, -0.34)}L${p(0.43, -0.352)}L${p(0.455, -0.285)}L${p(0.49, -0.297)}L${p(0.515, -0.225)}`
    + `C${p(0.42, -0.19)} ${p(0.33, -0.15)} ${p(0.29, -0.1)}C${p(0.34, -0.085)} ${p(0.42, -0.15)} ${p(0.5, -0.145)}`
    + `L${p(0.5, -0.035)}L${p(0.54, -0.035)}L${p(0.54, 0.085)}L${p(0.5, 0.085)}L${p(0.5, 0.165)}`
    + `C${p(0.34, 0.19)} ${p(0.14, 0.125)} ${p(-0.04, 0.155)}C${p(-0.22, 0.185)} ${p(-0.37, 0.14)} ${p(-0.5, 0.165)}`
    + `L${p(-0.5, 0.085)}L${p(-0.46, 0.085)}L${p(-0.46, -0.035)}L${p(-0.5, -0.035)}Z`;
};
const tangga = (L: number) => {
  const q = (a: P[]) => "M" + a.map(([x, y]) => `${f(x * L)} ${f(y * L)}`).join("L");
  return [
    q([[-0.5, -0.145], [-0.5, -0.035], [-0.46, -0.035], [-0.46, 0.085], [-0.5, 0.085], [-0.5, 0.165]]),
    q([[0.5, -0.145], [0.5, -0.035], [0.54, -0.035], [0.54, 0.085], [0.5, 0.085], [0.5, 0.165]]),
    q([[0.37, -0.39], [0.395, -0.34], [0.43, -0.352], [0.455, -0.285], [0.49, -0.297], [0.515, -0.225]]),
  ];
};

/** inti lonjong dua nada; dna > 0 = untaian bercahaya terlihat di dalamnya (C20) */
export const IntiSel: React.FC<{ x: number; y: number; rx: number; ry: number; S: V2; t: number; w?: Warna; dna?: number; karbon?: number }> = ({ x, y, rx, ry, S, t, w = INTI, dna = 0, karbon = 0.3 }) => (
  <g>
    <Cahaya x={x} y={y} r={rx * 2.1} c={dna > 0 ? "#9a6aff" : "#3a1a6a"} o={0.25 + 0.35 * dna} />
    <Organ d={bulat(x, y, rx, ry)} x={x} y={y} r={ry * 1.4} w={w} S={S}>
      {Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 10) * 0.75; return <path key={i} d={gumpal(x + Math.cos(a) * q * rx, y + Math.sin(a) * q * ry, rx * 0.14, ry * 0.15, i + 5, 0.2, 7)} fill={w[0]} opacity={0.55} />; })}
      {dna > 0 && <Untai x={x} y={y} rx={rx * 0.82} ry={ry * 0.6} t={t} o={dna} karbon={karbon} />}
    </Organ>
    <path d={sabit(x, y, rx * 0.86, ry * 0.8, -150, -80, 0.08)} fill="#e8d8ff" opacity={0.8} />
  </g>);

/** untaian DNA melingkar dengan butir karbon: sebagian toska (karbon bom), sebagian abu (C20). Tanpa huruf basa. */
export const Untai: React.FC<{ x: number; y: number; rx: number; ry: number; t: number; o?: number; karbon?: number }> = ({ x, y, rx, ry, t, o = 1, karbon = 0.3 }) => {
  const pt = (q: number, g: number): P => [x - rx + q * rx * 2, y + Math.sin(q * Math.PI * 4.2 + t * 0.7 + g) * ry * 0.7 * (0.35 + 0.65 * Math.sin(q * Math.PI))];
  const jalur = (g: number) => "M" + Array.from({ length: 41 }, (_, i) => { const [a, b] = pt(i / 40, g); return `${f(a)} ${f(b)}`; }).join("L");
  return (<g opacity={o}>
    <path d={jalur(0)} stroke="#c8b4ff" strokeWidth={ry * 0.13} fill="none" strokeLinecap="round" />
    <path d={jalur(2.2)} stroke="#8a70e0" strokeWidth={ry * 0.13} fill="none" strokeLinecap="round" />
    {Array.from({ length: 18 }, (_, i) => { const [a, b] = pt((i + 0.5) / 18, i % 2 ? 2.2 : 0), t1 = R(i, 7) < karbon;
      return <g key={i}>{t1 && <Cahaya x={a} y={b} r={ry * 0.5} c={KARBON[2]} o={0.8} />}<circle cx={a} cy={b} r={ry * (t1 ? 0.14 : 0.11)} fill={t1 ? KARBON[2] : ABU[3]} /></g>; })}
  </g>);
};

export type PropSel = { x: number; y: number; L: number; a?: number; S: V2; t: number; peras?: number; rim?: boolean; w?: Warna; inti?: boolean; dna?: number; lurik?: number; kilap?: number; haze?: number; seed?: number };
/** sel otot jantung. peras 0..1: memendek sekitar seperlima dan melebar, volume dijaga. */
export const SelOtot: React.FC<PropSel> = ({ x, y, L, a = 0, S, t, peras = 0, rim = false, w = OTOT, inti = true, dna = 0, lurik = 1, kilap = -1, haze = 0, seed = 1 }) => {
  const sx = 1 - 0.14 * peras, sy = 1 + 0.15 * peras;
  const ar = (-a * Math.PI) / 180, dx = S[0] - x, dy = S[1] - y;
  const Sl: V2 = [(dx * Math.cos(ar) - dy * Math.sin(ar)) / sx, (dx * Math.sin(ar) + dy * Math.cos(ar)) / sy];
  const d = jalurSel(L), n = 19;
  const c = haze ? pudar(w, "#4e1650", haze) : w;
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`}>
      {rim && <><Cahaya x={0} y={0} r={L * 0.74} c={RIM} o={0.32} /><path d={d} fill="none" stroke={RIM} strokeWidth={L * 0.034} strokeLinejoin="round" opacity={0.28} /><path d={d} fill="none" stroke={RIM} strokeWidth={L * 0.017} strokeLinejoin="round" /></>}
      <Organ d={d} x={0} y={0} r={L * 0.24} w={c} S={Sl} terang={!haze}>
        {/* lurik melintang dua nada, sedikit melengkung (C03) */}
        {lurik > 0 && Array.from({ length: n }, (_, i) => { const u = (-0.47 + (i / (n - 1)) * 0.95) * L, lg = L * 0.012;
          return <g key={i} opacity={lurik}>
            <path d={`M${f(u)} ${f(-0.42 * L)}Q${f(u + L * 0.022)} 0 ${f(u)} ${f(0.22 * L)}`} stroke={c[0]} strokeWidth={lg * 1.4} fill="none" opacity={0.28} />
            <path d={`M${f(u + lg * 1.3)} ${f(-0.42 * L)}Q${f(u + L * 0.022 + lg * 1.3)} 0 ${f(u + lg * 1.3)} ${f(0.22 * L)}`} stroke={c[3]} strokeWidth={lg * 0.6} fill="none" opacity={0.22} />
          </g>; })}
        {/* serat memanjang samar dan bintik di sisi bayangan */}
        {[-0.075, 0.02, 0.1].map((v, i) => <path key={i} d={`M${f(-0.5 * L)} ${f(v * L)}C${f(-0.2 * L)} ${f((v - 0.025) * L)} ${f(0.18 * L)} ${f((v + 0.025) * L)} ${f(0.5 * L)} ${f(v * L)}`} stroke={c[0]} strokeWidth={L * 0.006} fill="none" opacity={0.3} />)}
        {!haze && Array.from({ length: 46 }, (_, i) => { const u = (R(seed + i, 3) - 0.5) * L, v = (0.03 + R(seed + i, 4) * 0.14) * L; return <circle key={i} cx={u} cy={v} r={L * (0.003 + R(seed + i, 5) * 0.006)} fill={c[0]} opacity={0.55} />; })}
        {kilap >= 0 && <g transform={`translate(${f((-0.75 + kilap * 1.5) * L)} 0) rotate(18)`}><rect x={-L * 0.07} y={-L * 0.6} width={L * 0.14} height={L * 1.2} fill="#ffe8c0" opacity={0.2 * Math.sin(Math.PI * Math.min(1, Math.max(0, kilap)))} /></g>}
        {/* sambungan gelap di ujung bertangga (C04) */}
        {tangga(L).map((g, i) => <g key={i}><path d={g} stroke={c[0]} strokeWidth={L * 0.05} fill="none" strokeLinejoin="round" /><path d={g} stroke="#ffd0a0" strokeWidth={L * 0.007} fill="none" strokeDasharray={`${f(L * 0.012)} ${f(L * 0.016)}`} opacity={haze ? 0.2 : 0.75} /></g>)}
      </Organ>
      {inti && <IntiSel x={-L * 0.03} y={L * 0.005} rx={L * 0.115} ry={L * 0.062} S={Sl} t={t} w={haze ? pudar(INTI, "#4e1650", haze) : INTI} dna={dna} />}
      {!haze && <path d={`M${f(-0.44 * L)} ${f(-0.13 * L)}C${f(-0.3 * L)} ${f(-0.165 * L)} ${f(-0.14 * L)} ${f(-0.112 * L)} ${f(0.02 * L)} ${f(-0.137 * L)}C${f(-0.14 * L)} ${f(-0.096 * L)} ${f(-0.3 * L)} ${f(-0.14 * L)} ${f(-0.44 * L)} ${f(-0.113 * L)}Z`} fill="#ffe0d0" opacity={0.75} />}
      {rim && <g>
        <path d={`M${f(-0.46 * L)} ${f(0.158 * L)}C${f(-0.34 * L)} ${f(0.137 * L)} ${f(-0.22 * L)} ${f(0.18 * L)} ${f(-0.04 * L)} ${f(0.151 * L)}C${f(0.14 * L)} ${f(0.121 * L)} ${f(0.34 * L)} ${f(0.181 * L)} ${f(0.49 * L)} ${f(0.152 * L)}C${f(0.34 * L)} ${f(0.205 * L)} ${f(0.14 * L)} ${f(0.147 * L)} ${f(-0.04 * L)} ${f(0.178 * L)}C${f(-0.22 * L)} ${f(0.205 * L)} ${f(-0.34 * L)} ${f(0.165 * L)} ${f(-0.46 * L)} ${f(0.178 * L)}Z`} fill={RIM} />
        <path d={`M${f(0.02 * L)} ${f(-0.159 * L)}C${f(0.15 * L)} ${f(-0.184 * L)} ${f(0.2 * L)} ${f(-0.354 * L)} ${f(0.37 * L)} ${f(-0.394 * L)}C${f(0.22 * L)} ${f(-0.34 * L)} ${f(0.15 * L)} ${f(-0.16 * L)} ${f(0.02 * L)} ${f(-0.146 * L)}Z`} fill={RIM} />
      </g>}
    </g>);
};

/** denyut: peras 0..1, kontraksi cepat lalu rileks dengan goyang teredam; periode dalam detik */
export const denyut = (t: number, periode = 1.15, geser = 0) => {
  const u = (((t + geser) % periode) + periode) % periode;
  if (u < 0.16) return Math.sin((u / 0.16) * Math.PI / 2);
  if (u < 0.5) return Math.cos(((u - 0.16) / 0.34) * Math.PI / 2) ** 2;
  const v = u - 0.5; return Math.exp(-v * 9) * Math.sin(v * 22) * 0.08;
};

/* ============================== KAPILER (L1/L2, C10) ============================== */
/** kapiler mendatar: dinding satu lapis sel pipih, sel darah merah berbaris. jepit 0..1 di sekitar xj. */
export const Kapiler: React.FC<{ y: number; x0: number; x1: number; h: number; S: V2; t: number; jepit?: number; xj?: number; lebarJepit?: number; laju?: number; miring?: number; haze?: number }> = ({ y, x0, x1, h, S, t, jepit = 0, xj = 960, lebarJepit = 420, laju = 90, miring = 0, haze = 0 }) => {
  const tinggi = (x: number) => h * (1 - 0.86 * jepit * Math.exp(-(((x - xj) / (lebarJepit * 0.55)) ** 4)));
  const yy = (x: number) => y + (x - 960) * miring + Math.sin(x / 260) * h * 0.08;
  const tepi = (s: number, k: number) => Array.from({ length: 81 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 80; return `${f(x)} ${f(yy(x) + s * tinggi(x) * k / 2)}`; });
  const badan = (k: number) => `M${tepi(-1, k).join("L")}L${tepi(1, k).reverse().join("L")}Z`;
  const W0: Warna = ["#2a0618", "#6a1030", "#a8203c", "#ff8a78"], w = haze ? pudar(W0, "#3a1248", haze) : W0;
  const r = h * 0.33, jarak = r * 2.5, panjang = x1 - x0;
  const n = Math.ceil(panjang / jarak);
  return (<g>
    <path d={badan(1.28)} fill={w[1]} />
    <path d={badan(1.0)} fill={w[0]} />
    {Array.from({ length: n }, (_, i) => {
      let x = x0 + (((i * jarak + t * laju * (1 - jepit)) % panjang) + panjang) % panjang;
      // saat terjepit sel tertahan dan menumpuk di hulu celah
      const sel = x - xj; if (Math.abs(sel) < lebarJepit * 0.5) x = xj + (sel < 0 ? -1 : 1) * (Math.abs(sel) + (lebarJepit * 0.5 - Math.abs(sel)) * jepit);
      const k = Math.min(1, tinggi(x) / h);
      return <g key={i} transform={`translate(${f(x)} ${f(yy(x))}) scale(1 ${f(Math.min(1, k * 1.25))})`}><Eritrosit x={0} y={0} r={r} S={[S[0] - x, S[1] - yy(x)]} tilt={0.42} rot={74 + Math.sin(i * 2.3 + t) * 10} t={t} seed={i + 3} w={haze ? pudar(["#46020f", "#a8081f", "#ea2430", "#ff8a3c"], "#3a1248", haze) : undefined} /></g>;
    })}
    {/* sel pipih dinding: nada terang di tepi atas dengan inti pipih */}
    <path d={`M${tepi(-1, 1.28).join("L")}L${tepi(-1, 1.05).reverse().join("L")}Z`} fill={w[3]} opacity={0.7} />
    <path d={`M${tepi(1, 1.28).join("L")}L${tepi(1, 1.08).reverse().join("L")}Z`} fill={w[2]} opacity={0.85} />
    {Array.from({ length: Math.ceil(panjang / 330) }, (_, i) => { const x = x0 + 150 + i * 330; return <g key={i}><path d={bulat(x, yy(x) - tinggi(x) * 0.58, 46, h * 0.06)} fill={w[3]} /><path d={bulat(x + 165, yy(x + 165) + tinggi(x + 165) * 0.58, 40, h * 0.055)} fill={w[2]} /></g>; })}
  </g>);
};

/** sel pendukung pipih kecil di celah (tipe benda ketiga) */
export const SelPipih: React.FC<{ x: number; y: number; r: number; a: number; S: V2; t: number; seed: number }> = ({ x, y, r, a, S, t, seed }) => (
  <g transform={`translate(${f(x)} ${f(y)}) rotate(${a})`}>
    <Organ d={gumpal(0, 0, r, r * 0.26, seed, 0.16, 9, t * 0.5)} x={0} y={0} r={r * 0.4} w={["#1c0e50", "#3a2878", "#6a54b0", "#c8b8ff"]} S={[S[0] - x, S[1] - y]} />
    <path d={bulat(0, 0, r * 0.28, r * 0.12)} fill="#241258" />
  </g>);

/* ============================== ANYAMAN (dunia dinding bilik kiri) ============================== */
/** baris sel bercabang sejajar miring, saling terkunci di ujung. celah antar-baris untuk kapiler. */
export const Anyaman: React.FC<{ S: V2; t: number; a: number; L: number; cx: number; cy: number; baris: number[]; haze?: number; peras?: number; seed?: number; lurik?: number; geser?: number; jarak?: number }> = ({ S, t, a, L, cx, cy, baris, haze = 0, peras = 0, seed = 1, lurik = 1, geser = 0, jarak = 0.5 }) => {
  const ar = (-a * Math.PI) / 180, dx = S[0] - cx, dy = S[1] - cy, Sl: V2 = [dx * Math.cos(ar) - dy * Math.sin(ar), dx * Math.sin(ar) + dy * Math.cos(ar)];
  const n = Math.ceil(2800 / L);
  return (<g transform={`translate(${f(cx)} ${f(cy)}) rotate(${a})`}>
    {baris.map((b) => Array.from({ length: n * 2 + 1 }, (_, j) => { const i = j - n, off = ((((b * 0.37 + geser) % 1) + 1) % 1), x = (i + off) * L * (1 - 0.14 * peras), y = b * L * jarak;
      return Math.abs(x) > 1700 ? null : <SelOtot key={`${b}:${i}`} x={x} y={y} L={L} S={Sl} t={t} peras={peras} haze={haze} lurik={lurik} seed={seed + b * 7 + i} inti={!haze || haze < 0.6} w={(i + b) % 3 === 0 ? ["#32082c", "#8e1e50", "#d0486a", "#ffa8ac"] : OTOT} />; }))}
  </g>);
};

/** latar dinding jantung: langit emas, anyaman jauh buram, anyaman tengah; children di lapisan subjek ditulis pemanggil */
export const LatarJauh: React.FC<{ S: V2; t: number; a: number; peras?: number }> = ({ S, t, a, peras = 0 }) => (
  <g>
    <Buram b={7} o={0.85}><Anyaman S={S} t={t} a={a} L={300} cx={960} cy={540} baris={[-5, -4, -3, 3, 4, 5]} haze={0.62} peras={peras * 0.6} lurik={0.5} geser={0.2} seed={31} /></Buram>
    <Buram b={12} o={0.5}><Anyaman S={S} t={t} a={a} L={230} cx={960} cy={540} baris={[-2, 2]} haze={0.75} peras={peras * 0.5} lurik={0} geser={0.6} seed={61} /></Buram>
    <Cahaya x={S[0]} y={S[1]} r={420} c="#fff0b0" o={0.75} />
  </g>);

/** pembingkai depan: ujung sel besar gelap dan kabur di dua sudut (T6) */
export const BingkaiSel: React.FC<{ t: number; a: number; vertical?: boolean }> = ({ t, a, vertical }) => {
  const w: Warna = ["#0e0420", "#1c0830", "#34103e", "#6a2050"];
  return (<Buram b={9}>
    <SelOtot x={vertical ? 520 : 60} y={vertical ? 20 : -20} L={760} a={a - 6} S={[960, 500]} t={t} w={w} lurik={0.6} inti={false} />
    <SelOtot x={vertical ? 1330 : 1840} y={vertical ? 1130 : 1100} L={820} a={a + 8} S={[960, 500]} t={t} w={w} lurik={0.6} inti={false} />
  </Buram>);
};


export { Langit, Butir, Buram, Cahaya, Organ, pudar, sabit, bulat, SelPipih as Pendukung };
export type { Warna };

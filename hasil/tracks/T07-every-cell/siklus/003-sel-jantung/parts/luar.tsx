// T07 siklus 003: dunia luar tubuh: lengan dan kulit (E1: s01), pantai 1950-an (E3: s03, s04, s05a), planet (E4: s05b, s06),
// ladang (E5: s07, s08), pita kalender (s09, s14), lab malam (E6: s12, s13), sofa (s21), metafora sedotan (s37), leher (E9: s44, s45).
import React from "react";
import { Easing } from "remotion";
import { Debu, Frame, Lapis, R, mix, seg, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Aksolotl } from "@r3/cast/T07";
import { Gelap, Palet, type PaletLangit } from "../../001-sel-darah-merah/parts/sinema";
import { gumpal as gp } from "../../001-sel-darah-merah/parts/dunia";
import { Buram, Butir, Cahaya, KARBON, LAHIR, LANGIT_PLUM, Langit, Organ, bulat, denyut, type Warna } from "./jantung";
import { atau, kadar } from "./hero";
import { IntiBesar, Jaring, Ruang } from "./dinding";

const f = (n: number) => n.toFixed(1);
export const SENJA: PaletLangit = { stops: ["#fff4d0", "#f6d6a0", "#e8a068", "#b86e52", "#7a4a4a", "#4a2e3e", "#2a1a2e"], sinar: "#ffe0a8", gelap: ["#2a1a2e", "#1c1020", "#100814"] };
const MALAM: PaletLangit = { stops: ["#fff0c8", "#c8905a", "#6a4a5a", "#3a2c52", "#241c40", "#16102e", "#0a0818"], sinar: "#ffd890", gelap: ["#16102e", "#0e0a20", "#060410"] };
const PAGI: PaletLangit = { stops: ["#fffdf0", "#fff0c8", "#ffd0a0", "#e8a090", "#a87a90", "#6a5276", "#3e3256"], sinar: "#ffeac0", gelap: ["#3e2a4a", "#2c1c38", "#1a1026"] };
const LADANG: PaletLangit = { stops: ["#fff8d8", "#e8f0c0", "#9ad8bc", "#4aa8a0", "#2a7480", "#1c4a60", "#102a40"], sinar: "#fff0c0", gelap: ["#12303e", "#0c202e", "#06121c"] };
const ANGKASA: PaletLangit = { stops: ["#ffd8a0", "#c87a78", "#5a3a72", "#2a2258", "#161640", "#0c0e2c", "#04061a"], sinar: "#ffc890", gelap: ["#0c0e2c", "#080a20", "#030412"] };

const Panggung: React.FC<{ p: PaletLangit; S: V2; children: React.ReactNode; gelap?: number; vignette?: number }> = ({ p, children, S, gelap = 0.45, vignette = 0.45 }) => (
  <Palet p={p}><Frame vignette={vignette}>{children}<Gelap S={S} o={gelap} /></Frame></Palet>);
const Bintik: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => (<g opacity={o}><Cahaya x={x} y={y} r={r * 4} c={KARBON[2]} o={0.85} /><circle cx={x} cy={y} r={r} fill={KARBON[2]} /><circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.35} fill="#eafffb" /></g>);

/* ============================== E3 PANTAI 1950-AN ============================== */
/** awan jamur kecil, jauh, tenang, dua nada; p 0..1 tumbuh */
const Jamur: React.FC<{ x: number; y: number; s: number; p: number; t: number; seed?: number }> = ({ x, y, s, p, t, seed = 0 }) => {
  if (p <= 0) return null;
  const e = Easing.out(Easing.cubic)(Math.min(1, p)), h = 190 * e;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <Cahaya x={0} y={-h} r={170 * e} c="#ffc890" o={0.5} />
    <path d={`M-46 0C-14 -8 -18 ${-h * 0.5} -22 ${-h}H22C18 ${-h * 0.5} 14 -8 46 0Z`} fill="#c8786a" />
    <path d={`M-46 0C-14 -8 -18 ${-h * 0.5} -22 ${-h}H-6C-4 ${-h * 0.5} 2 -8 -14 0Z`} fill="#7a4458" />
    <g transform={`translate(0 ${-h - 22}) scale(${0.35 + 0.65 * e})`}>
      <path d={gp(0, 0, 100, 52, 5 + seed, 0.16, 12, t * 0.5)} fill="#8a5062" />
      <path d={gp(4, -16, 86, 40, 9 + seed, 0.16, 11, t * 0.5)} fill="#e89a78" />
      <path d={gp(12, -26, 54, 22, 13 + seed, 0.18, 9, t * 0.5)} fill="#ffd0a0" />
      <path d={gp(0, 34, 52, 15, 15 + seed, 0.2, 9, t)} fill="#6a3c52" />
    </g>
    <ellipse cx={0} cy={2} rx={90 * e} ry={9} fill="#ffd8b0" opacity={0.6} />
  </g>);
};
const HZ = 670;
const Pantai: React.FC<{ t: number; cam: any; vertical: boolean; S?: V2; jauh?: React.ReactNode; children?: React.ReactNode }> = ({ t, cam, vertical, S: S0, jauh, children }) => {
  const S: V2 = S0 ?? [vertical ? 1100 : 1330, HZ - 30];
  return (<Panggung p={SENJA} S={S}>
    <Lapis cam={cam} d={0.1}><Langit S={S} t={t} kuat={0.8} />
      {[[260, 260, 230], [900, 170, 300], [1620, 300, 210], [1900, 130, 170]].map(([x, y, w], i) => <g key={i} transform={`translate(${f(x + t * 4)} ${y})`} opacity={0.7}><path d={`M${-w} 12C${-w * 0.5} -26 ${w * 0.2} -4 ${w * 0.4} -20C${w * 0.7} -24 ${w * 0.8} 0 ${w} 12Z`} fill="#6a4056" /><path d={`M${-w} 12C${-w * 0.3} 0 ${w * 0.5} 0 ${w} 12C${w * 0.4} 24 ${-w * 0.5} 24 ${-w} 12Z`} fill="#f0b080" /></g>)}
    </Lapis>
    <Lapis cam={cam} d={0.25}>
      <path d={`M1180 ${HZ}C1300 ${HZ - 54} 1420 ${HZ - 30} 1520 ${HZ - 62}C1700 ${HZ - 80} 1900 ${HZ - 26} 2320 ${HZ - 70}V${HZ}Z`} fill="#6a3e52" />
      <rect x={-600} y={HZ} width={3200} height={800} fill="#4a2e48" />
      <path d={`M-600 ${HZ}H2600V${HZ + 34}C1600 ${HZ + 48} 700 ${HZ + 22} -600 ${HZ + 40}Z`} fill="#d8886a" />
      {Array.from({ length: 22 }, (_, i) => { const y = HZ + 6 + i * 13, w = (90 - i * 2) * (0.7 + 0.3 * Math.sin(t * 2.6 + i * 1.9)); return <rect key={i} x={S[0] - w / 2 + Math.sin(t + i) * 14} y={y} width={w} height={5} rx={2.5} fill="#ffe0b0" opacity={0.8 - i * 0.03} />; })}
      {Array.from({ length: 46 }, (_, i) => { const y = HZ + 14 + R(i, 3) * 260, x = ((R(i, 2) * 2500 - t * (10 + (y - HZ) * 0.1)) % 2500 + 2500) % 2500 - 290; return <rect key={i} x={x} y={y} width={36 + (y - HZ) * 0.5} height={4} rx={2} fill={i % 2 ? "#c07468" : "#7a5070"} opacity={0.7} />; })}
      {jauh}
    </Lapis>
    <Lapis cam={cam} d={0.6}>
      {/* pantai kiri bawah dengan menara pengamat */}
      <path d="M-600 760C-120 730 240 770 520 850C760 920 900 1010 1000 1300H-600Z" fill="#8a5a4e" />
      <path d="M-600 760C-120 730 240 770 520 850C760 920 900 1010 1000 1300L960 1300C860 1030 720 940 500 876C220 796 -120 756 -600 790Z" fill="#f0bc88" />
      <g transform={`translate(${vertical ? 720 : 250} 800)`}>
        <ellipse cx={30} cy={8} rx={110} ry={13} fill="#2a1420" opacity={0.6} />
        {[-1, 1].map((s) => <path key={s} d={`M${s * 74} 8L${s * 30} -250`} stroke="#3a2030" strokeWidth={13} strokeLinecap="round" />)}
        {[-50, -120, -190].map((y, i) => <path key={y} d={`M${-62 + i * 12} ${y + 30}L${50 - i * 8} ${y - 30}M${62 - i * 12} ${y + 30}L${-50 + i * 8} ${y - 30}`} stroke="#3a2030" strokeWidth={6} />)}
        <rect x={-56} y={-318} width={112} height={72} rx={6} fill="#5a3040" /><rect x={14} y={-318} width={42} height={72} fill="#a86458" /><rect x={-40} y={-302} width={44} height={22} rx={4} fill="#ffe0a8" /><path d="M-72 -316L0 -356L72 -316Z" fill="#2a1420" /><path d="M0 -356L72 -316H30Z" fill="#c87c62" />
      </g>
    </Lapis>
    <Lapis cam={cam} d={1}>{children}</Lapis>
    <Lapis cam={cam} d={1.4}>
      <Buram b={6}><path d="M-420 1010C-300 890 -120 920 -20 990C60 940 200 960 260 1040C340 1030 420 1070 450 1140L-420 1200Z" fill="#180c16" /><path d="M2340 930C2180 880 2040 920 1980 1000C1880 970 1760 1010 1720 1090L1600 1140L2340 1200Z" fill="#180c16" />
        {Array.from({ length: 22 }, (_, i) => { const x = i < 11 ? -60 + i * 34 : 1740 + (i - 11) * 34, y = 985 + R(i, 4) * 40, a = Math.sin(t * 1.5 + i) * 9; return <path key={i} d={`M${x} ${y + 60}Q${x + a * 0.5} ${y - 10} ${x + a + 16} ${y - 60 - R(i, 5) * 40}Q${x + a * 0.5 + 14} ${y} ${x + 22} ${y + 60}Z`} fill="#180c16" />; })}
      </Buram>
    </Lapis>
  </Panggung>);
};

export const S03: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("which"), 2.6), ax = vertical ? 800 : 640, lihat = seg(t, w + 1.1, w + 1.45);
  const masuk = seg(t, w - 0.5, w + 0.1, Easing.out(Easing.back(1.3)));
  const awanX = vertical ? 1120 : 1330;
  return <Pantai t={t} cam={cam} vertical={vertical}
    jauh={<><Jamur x={awanX} y={HZ} s={vertical ? 0.85 : 1} p={0.18 + 0.82 * seg(t, 0, 4.5)} t={t} />{Array.from({ length: 22 }, (_, i) => { const u = (R(i, 11) + t * 0.1) % 1; return <Bintik key={i} x={awanX + (R(i, 12) - 0.5) * 340 + Math.sin(t + i) * 16} y={HZ - 150 - u * 440} r={3 + R(i, 13) * 3} o={Math.sin(Math.PI * u) * seg(t, 0.4, 1.6)} />; })}</>}>
    <g transform={`translate(0 ${f((1 - masuk) * 380)})`}>
      <g transform={`translate(${ax} ${vertical ? 790 : 900})`}>
        <ellipse cx={0} cy={44} rx={230} ry={30} fill="#160a12" opacity={0.7} />
        <path d="M-200 44C-196 -22 -120 -48 -30 -40C70 -56 190 -20 206 44Z" fill="#4a2c3c" /><path d="M-30 -40C70 -56 190 -20 206 44C130 0 50 -26 -30 -40Z" fill="#c8826a" />
      </g>
      <Aksolotl x={ax - 10} y={vertical ? 758 : 868} s={vertical ? 0.62 : 0.84} t={t} expr={lihat > 0.5 ? "stern" : "neutral"} flip={lihat > 0.5 ? true : false} />
    </g>
  </Pantai>;
};

export const S04: React.FC = () => {
  const { t, word, vertical, cam, dur } = useShot();
  const wo = atau(word("over"), 6), tahun = Math.min(1962, Math.floor(1955 + seg(t, 0.8, Math.max(5, dur - 0.8)) * 7.4));
  const daftar: [number, number, number][] = vertical
    ? [[760, 0.7, 1.0], [1180, 0.62, 2.4], [920, 0.9, 3.8], [1090, 0.5, wo - 0.4], [820, 0.48, wo + 0.2], [1000, 0.6, wo + 0.8]]
    : [[520, 0.72, 0.8], [840, 0.55, 2.0], [1180, 0.95, 3.2], [1520, 0.62, 4.4], [1780, 0.8, wo - 0.4], [1010, 0.46, wo + 0.1], [690, 0.5, wo + 0.55], [1370, 0.5, wo + 0.95]];
  return <Pantai t={t} cam={cam} vertical={vertical} jauh={daftar.map(([x, s, m], i) => <Jamur key={i} x={x} y={HZ + (i % 2) * 8} s={s} p={seg(t, m, m + 1.5)} t={t} seed={i * 7} />)}>
    <g transform={`translate(${vertical ? 940 : 960} ${vertical ? 270 : 250})`}>
      <rect x={-140} y={-72} width={280} height={140} rx={22} fill="#2a1a2e" opacity={0.92} /><rect x={-126} y={-58} width={252} height={112} rx={14} fill="#f6d6a0" />
      <rect x={-126} y={-2} width={252} height={3} fill="#c89870" />
      <text x={0} y={30} textAnchor="middle" fontSize={84} fontWeight={900} fill="#2a1a2e" fontFamily="inherit" style={{ fontVariantNumeric: "tabular-nums" }}>{tahun}</text>
    </g>
  </Pantai>;
};

export const S05a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const asal = vertical ? [830, 1090] : [660, 1060, 1480], naik = seg(t, 0, 4.5);
  return <Pantai t={t} cam={cam} vertical={vertical} S={[vertical ? 1100 : 1330, HZ - 30]}
    jauh={<>{asal.map((x, i) => <Jamur key={x} x={x} y={HZ} s={0.7 + (i % 2) * 0.18} p={0.8 + 0.2 * naik} t={t} seed={i * 5} />)}
      {asal.map((x, k) => <g key={k}>
        <path d={"M" + Array.from({ length: 31 }, (_, i) => { const u = (i / 30) * Math.min(1, naik * 1.4); return `${f(x + Math.sin(u * 11 + k * 2) * (30 + u * 150) + u * 160)} ${f(HZ - 150 - u * 640)}`; }).join("L")} stroke={KARBON[2]} strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.32} />
        {Array.from({ length: vertical ? 26 : 30 }, (_, i) => { const u = (R(i + k * 40, 3) + t * 0.2) % 1; if (u > naik * 1.4) return null; return <Bintik key={i} x={x + Math.sin(u * 11 + k * 2 + (R(i, 4) - 0.5) * 0.7) * (30 + u * 150) + u * 160} y={HZ - 150 - u * 640} r={3.5 + R(i, 5) * 4} o={Math.min(1, Math.sin(Math.PI * u) * 2.5)} />; })}
      </g>)}</>} />;
};

/* ============================== E4 PLANET ============================== */
/** bumi senja dari orbit; kabut toska tipis: rata 0 = bercak, 1 = rata (C18) */
export const Bumi: React.FC<{ x: number; y: number; r: number; t: number; kabut: number; rata: number; S: V2; arus?: number }> = ({ x, y, r, t, kabut, rata, S, arus = 0 }) => {
  const benua = (i: number, bx: number, by: number, rx: number, ry: number) => { const geser = ((bx + t * 0.012 + 1.6) % 3.2) - 1.6; return <g key={i}><path d={gp(x + geser * r, y + by * r, rx * r, ry * r, 30 + i, 0.34, 13)} fill="#6a8a5a" /><path d={gp(x + geser * r + rx * r * 0.2, y + by * r - ry * r * 0.2, rx * r * 0.6, ry * r * 0.55, 50 + i, 0.34, 11)} fill="#c8a868" /></g>; };
  return (<g>
    <Cahaya x={x} y={y} r={r * 1.5} c="#ffb890" o={0.4} />
    {kabut > 0 && <circle cx={x} cy={y} r={r * 1.07} fill={KARBON[2]} opacity={0.2 * kabut * (0.4 + 0.6 * rata)} />}
    <Organ d={bulat(x, y, r)} x={x} y={y} r={r} w={["#101c48", "#26508a", "#3e86b4", "#bce8f0"]} S={S} terang>
      {[[-0.95, -0.5, 0.42, 0.24], [-0.3, -0.05, 0.3, 0.4], [0.35, -0.55, 0.5, 0.22], [0.75, 0.28, 0.36, 0.3], [-0.8, 0.55, 0.4, 0.2], [0.05, 0.72, 0.34, 0.16], [1.35, -0.2, 0.3, 0.36]].map((b, i) => benua(i, b[0], b[1], b[2], b[3]))}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={gp(x + (((R(i, 71) * 3 + t * 0.03) % 3) - 1.5) * r, y + (R(i, 72) - 0.5) * 1.7 * r, r * (0.12 + R(i, 73) * 0.16), r * 0.03, i, 0.4, 9, t * 0.4)} fill="#fff0e0" opacity={0.55} />)}
      {/* bercak kabut yang melebur menjadi lapisan rata */}
      {kabut > 0 && <g>
        <rect x={x - r} y={y - r} width={r * 2} height={r * 2} fill={KARBON[2]} opacity={0.34 * rata * kabut} />
        <Buram b={26} o={kabut * (1 - 0.82 * rata)}>{[[-0.5, -0.4, 0.34], [0.34, 0.1, 0.26], [-0.12, 0.54, 0.22], [0.6, -0.52, 0.2], [-0.7, 0.22, 0.17]].map(([a, b, c], i) => <path key={i} d={gp(x + a * r, y + b * r, c * r, c * r * 0.7, 80 + i, 0.3, 10, t)} fill={KARBON[2]} opacity={0.85} />)}</Buram>
      </g>}
      <path d={`M${x - r} ${y - r}H${x - r * 0.1}C${x - r * 0.62} ${y - r * 0.4} ${x - r * 0.62} ${y + r * 0.4} ${x - r * 0.1} ${y + r}H${x - r}Z`} fill="#0a0c30" opacity={0.5} />
    </Organ>
    <path d={`M${x + r * 0.3} ${y - r * 0.95}A${r} ${r} 0 0 1 ${x + r * 0.97} ${y + r * 0.2}C${x + r * 0.9} ${y - r * 0.35} ${x + r * 0.7} ${y - r * 0.7} ${x + r * 0.3} ${y - r * 0.95}Z`} fill="#ffe0b0" opacity={0.9} />
    <circle cx={x} cy={y} r={r * 1.035} fill="none" stroke={kabut > 0 ? KARBON[2] : "#ffc8a0"} strokeWidth={r * 0.03} opacity={0.35 + 0.4 * kabut} />
    {/* arus angin sebagai pita lembut */}
    {arus > 0 && [-0.55, -0.15, 0.28, 0.66].map((v, k) => { const w = Math.sqrt(1 - v * v) * r * 1.12, yy = y + v * r, g = Math.sin(t * 1.4 + k * 2) * 22, d = `M${f(x - w)} ${f(yy)}C${f(x - w * 0.4)} ${f(yy - 70 + g)} ${f(x + w * 0.3)} ${f(yy + 74 - g)} ${f(x + w)} ${f(yy - 14)}`; return <g key={k} opacity={arus}><path d={d} stroke={KARBON[2]} strokeWidth={r * 0.09} fill="none" strokeLinecap="round" opacity={0.28} /><path d={d} stroke="#c8fff4" strokeWidth={r * 0.022} fill="none" strokeLinecap="round" strokeDasharray={`${f(r * 0.3)} ${f(r * 0.2)}`} strokeDashoffset={f(-t * r * 0.45 * (k % 2 ? 1 : 1.3))} /></g>; })}
  </g>);
};
const Angkasa: React.FC<{ t: number; cam: any; S: V2; children: React.ReactNode }> = ({ t, cam, S, children }) => (
  <Panggung p={ANGKASA} S={S} gelap={0.35}>
    <Lapis cam={cam} d={0.1}><Langit S={S} t={t} kuat={0.6} />{Array.from({ length: 130 }, (_, i) => <circle key={i} cx={R(i, 41) * 2300 - 190} cy={R(i, 42) * 1160 - 40} r={1 + R(i, 43) * 2.6} fill="#e8f0ff" opacity={0.25 + 0.4 * R(i, 44) + 0.2 * Math.sin(t * 2 + i)} />)}</Lapis>
    <Lapis cam={cam} d={1}>{children}</Lapis>
  </Panggung>);

export const S05b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("planet"), 3.2), S: V2 = [vertical ? 1150 : 1560, 220];
  const x = 940, y = vertical ? 560 : 600, r = vertical ? 270 : 370, sebar = seg(t, 0.1, w + 0.4), pita = seg(t, w - 1.2, w + 1.4, Easing.inOut(Easing.sin));
  const x0 = vertical ? 680 : 340, lw = vertical ? 520 : 1240, titik = (u: number) => `${f(x0 + u * lw)} ${f((vertical ? 330 : 300) - kadar(u * 0.25) * (vertical ? 150 : 190) - Math.sin(u * Math.PI) * 20)}`;
  const jalur = "M" + Array.from({ length: 41 }, (_, i) => titik((i / 40) * pita)).join("L");
  return <Angkasa t={t} cam={cam} S={S}>
    <g transform={`translate(0 ${vertical ? 40 : 30})`}><Bumi x={x} y={y} r={r} t={t} kabut={sebar} rata={0.35 * sebar} S={S} /></g>
    {pita > 0 && <g><path d={jalur} stroke={KARBON[2]} strokeWidth={48} fill="none" strokeLinecap="round" opacity={0.25} /><path d={jalur} stroke={KARBON[2]} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={jalur} stroke="#eafffb" strokeWidth={6} fill="none" strokeLinecap="round" /><Bintik x={x0 + pita * lw} y={Number(titik(pita).split(" ")[1])} r={16} /></g>}
    {Array.from({ length: 46 }, (_, i) => { const a = R(i, 91) * Math.PI * 2 + t * 0.1, q = 1.04 + R(i, 92) * 0.24; return <Bintik key={i} x={x + Math.cos(a) * r * q} y={y + 30 + Math.sin(a) * r * q} r={2.5 + R(i, 93) * 3} o={Math.max(0, Math.min(1, sebar * 46 - i * 0.7))} />; })}
  </Angkasa>;
};

export const S06: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("teamwork"), 5.6), ke = seg(t, w - 1.0, w - 0.2, Easing.inOut(Easing.cubic)), S: V2 = [vertical ? 1150 : 1560, 220];
  const rata = seg(t, 0.4, Math.max(3.5, w - 1.4), Easing.inOut(Easing.sin));
  const x = 940, y = mix(540, vertical ? 720 : 960, ke), r = mix(vertical ? 285 : 400, vertical ? 200 : 300, ke);
  // satu tepuk pelan, lalu angkat bahu
  const dekat = Math.sin(seg(t, w + 0.1, w + 0.7) * Math.PI), bahu = seg(t, w + 1.1, w + 1.5), ay = y - r + 24;
  return <Angkasa t={t} cam={cam} S={S}>
    <Bumi x={x} y={y} r={r} t={t} kabut={1} rata={rata} S={S} arus={(1 - 0.8 * ke) * seg(t, 0, 0.5)} />
    {ke > 0.01 && <g opacity={ke}>
      <Aksolotl x={x} y={ay} s={vertical ? 0.66 : 0.9} t={t} expr={bahu > 0.5 ? "smug" : "neutral"} />
      {dekat > 0.5 && [-1, 1].map((s) => [-34, 0, 34].map((g) => <path key={`${s}${g}`} d={`M${x + s * (vertical ? 112 : 150)} ${ay - 140 + g}l${s * 40} ${g * 0.5}`} stroke="#fff4c0" strokeWidth={9} strokeLinecap="round" opacity={(dekat - 0.5) * 2} />))}
      {bahu > 0 && [-1, 1].map((s) => <path key={s} d={`M${x + s * (vertical ? 120 : 160)} ${ay - 90}q${s * 34} -14 ${s * 44} -52`} stroke="#ffd0e0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(Math.min(1, bahu) * Math.PI * 0.8)} />)}
    </g>}
  </Angkasa>;
};

/* ============================== E5 LADANG ============================== */
const Gandum: React.FC<{ x: number; y: number; h: number; t: number; i: number; nyala?: number; c?: string; g?: string }> = ({ x, y, h, t, i, nyala = 0, c = "#e8b048", g = "#a87028" }) => {
  const a = Math.sin(t * 1.5 + i * 0.7) * h * 0.07, tx = x + a, ty = y - h;
  return (<g>
    <path d={`M${f(x)} ${f(y)}Q${f(x + a * 0.2)} ${f(y - h * 0.55)} ${f(tx)} ${f(ty)}`} stroke={g} strokeWidth={h * 0.025 + 2} fill="none" strokeLinecap="round" />
    <path d={`M${f(x + a * 0.1)} ${f(y - h * 0.3)}Q${f(x + h * 0.2 + a)} ${f(y - h * 0.45)} ${f(x + h * 0.26 + a)} ${f(y - h * 0.62)}Q${f(x + h * 0.1)} ${f(y - h * 0.46)} ${f(x + a * 0.1)} ${f(y - h * 0.3)}Z`} fill={g} />
    {[0, 1, 2, 3, 4].map((k) => [-1, 1].map((s) => <ellipse key={`${k}${s}`} cx={tx + s * h * 0.035 - a * k * 0.02} cy={ty + k * h * 0.062} rx={h * 0.025} ry={h * 0.048} transform={`rotate(${s * 28} ${f(tx + s * h * 0.035)} ${f(ty + k * h * 0.062)})`} fill={s > 0 ? c : g} />))}
    <ellipse cx={tx} cy={ty - h * 0.05} rx={h * 0.024} ry={h * 0.05} fill="#fff0a8" />
    {nyala > 0 && <Bintik x={tx} y={ty + h * 0.1} r={h * 0.03} o={nyala} />}
  </g>);
};
const Ladang: React.FC<{ t: number; cam: any; S: V2; nyala: number; children?: React.ReactNode; depan?: boolean }> = ({ t, cam, S, nyala, children, depan = true }) => (
  <Panggung p={LADANG} S={S} gelap={0.4}>
    <Lapis cam={cam} d={0.1}><Langit S={S} t={t} kuat={0.8} /></Lapis>
    <Lapis cam={cam} d={0.25}><path d="M-600 620C-100 540 300 620 700 570C1100 520 1500 610 2600 540V1300H-600Z" fill="#2e6a68" />{/* rumah dan pohon jauh */}<g transform="translate(1520 570)"><rect x={-60} y={-64} width={110} height={68} fill="#1c4450" /><path d="M-76 -60L-6 -116L66 -60Z" fill="#c8785a" /><rect x={-34} y={-40} width={24} height={26} fill="#ffe0a0" /></g>{[300, 380, 1690, 1750].map((x, i) => <path key={x} d={gp(x, 556, 40, 54, i, 0.2, 10, t * 0.5)} fill="#1c4a4c" />)}</Lapis>
    <Lapis cam={cam} d={0.45}><path d="M-600 690C0 640 500 720 960 680C1400 640 1900 710 2600 660V1300H-600Z" fill="#a8883a" />{Array.from({ length: 70 }, (_, i) => <Gandum key={i} x={-300 + i * 36 + R(i, 3) * 20} y={760 + R(i, 4) * 40} h={110 + R(i, 5) * 40} t={t} i={i} c="#d8b858" g="#7a6428" />)}</Lapis>
    <Lapis cam={cam} d={0.75}><path d="M-600 830C100 790 700 870 1300 820C1800 790 2200 850 2600 820V1300H-600Z" fill="#6a4a20" />{Array.from({ length: 44 }, (_, i) => <Gandum key={i} x={-260 + i * 58 + R(i, 13) * 30} y={930 + R(i, 14) * 40} h={220 + R(i, 15) * 80} t={t} i={i + 100} nyala={Math.max(0, Math.min(1, nyala * 44 - ((i * 29) % 44)))} />)}</Lapis>
    <Lapis cam={cam} d={1}>{children}</Lapis>
    {depan && <Lapis cam={cam} d={1.4}><Buram b={7}>{Array.from({ length: 14 }, (_, i) => <Gandum key={i} x={i < 7 ? -120 + i * 60 : 1660 + (i - 7) * 62} y={1180} h={330 + R(i, 25) * 130} t={t} i={i + 200} c="#6a4a1c" g="#2e2410" />)}</Buram></Lapis>}
  </Panggung>);

const Mangkuk: React.FC<{ x: number; y: number; s: number; t: number; S: V2 }> = ({ x, y, s, t, S }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Cahaya x={0} y={-80} r={430} c="#fff0b8" o={0.55} />
    <ellipse cx={0} cy={196} rx={330} ry={34} fill="#1a1208" opacity={0.6} />
    <ellipse cx={0} cy={-14} rx={300} ry={78} fill="#7a2a3a" />
    {/* nasi */}
    <path d="M-262 -10C-250 -110 -150 -150 -70 -134C-20 -160 50 -132 60 -90L70 20C-60 60 -220 40 -262 -10Z" fill="#f6ecd8" />
    {Array.from({ length: 46 }, (_, i) => <ellipse key={i} cx={-240 + R(i, 3) * 285} cy={-100 + R(i, 4) * 110} rx={11} ry={5.5} transform={`rotate(${R(i, 5) * 180} ${-240 + R(i, 3) * 285} ${-100 + R(i, 4) * 110})`} fill={i % 3 ? "#ffffff" : "#d8c8a8"} />)}
    {/* roti */}
    <g transform="rotate(12 140 -60)"><path d="M36 20C20 -60 30 -150 120 -158C236 -166 274 -90 244 24C180 56 90 52 36 20Z" fill="#a85a1c" /><path d="M56 12C44 -56 58 -128 126 -136C214 -142 244 -82 222 14C168 40 100 36 56 12Z" fill="#f0c878" />{[0, 1, 2].map((i) => <path key={i} d={`M${86 + i * 40} -112Q${110 + i * 40} -82 ${102 + i * 40} -42`} stroke="#c88a3a" strokeWidth={11} fill="none" strokeLinecap="round" />)}</g>
    <path d="M-300 -14C-290 130 -160 196 0 196C160 196 290 130 300 -14C230 40 120 62 0 62C-120 62 -230 40 -300 -14Z" fill="#c8485a" />
    <path d="M-300 -14C-290 130 -160 196 0 196C-120 160 -220 100 -240 22C-264 12 -284 0 -300 -14Z" fill="#8a2a48" />
    <path d="M-300 -14C-230 40 -120 62 0 62C120 62 230 40 300 -14" stroke="#ffd8b8" strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d="M200 120C240 90 262 56 272 30" stroke="#ff9a8a" strokeWidth={14} fill="none" strokeLinecap="round" />
    {[[-190, -60], [-110, -110], [-40, -40], [-150, -20], [110, -90], [176, -40], [130, 0]].map(([a, b], i) => <Bintik key={i} x={a} y={b + Math.sin(t * 2.2 + i) * 4} r={9} o={0.7 + 0.3 * Math.sin(t * 3 + i * 2)} />)}
  </g>);
export const S07a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const we = atau(word("eat"), 3.6), S: V2 = [vertical ? 1120 : 1440, 330], m = seg(t, we - 0.9, we - 0.1, Easing.out(Easing.back(1.2))), masuk = seg(t, 0.2, 2.4);
  return <Ladang t={t} cam={cam} S={S} nyala={masuk} depan={m < 0.5}>
    {m < 0.9 && Array.from({ length: vertical ? 22 : 40 }, (_, i) => { const u = (R(i, 31) + t * 0.2) % 1; return <Bintik key={i} x={(vertical ? 690 : 130) + R(i, 32) * (vertical ? 520 : 1660) + Math.sin(t * 1.4 + i) * 30} y={mix(80, 800, u)} r={4 + R(i, 33) * 3.5} o={Math.sin(Math.PI * u) * (1 - m)} />; })}
    {m > 0 && <g opacity={Math.min(1, m)} transform={`translate(0 ${f((1 - m) * 430)})`}><Mangkuk x={940} y={vertical ? 640 : 640} s={vertical ? 0.84 : 1.25} t={t} S={S} /></g>}
  </Ladang>;
};
/** siluet orang tanpa wajah; (x,y) kaki */
export const Orang: React.FC<{ x: number; y: number; s: number; w?: Warna }> = ({ x, y, s, w = ["#140c28", "#2e2048", "#463264", "#ffd0a0"] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-118 0L-104 -250C-100 -330 -70 -372 -30 -382L30 -382C70 -372 100 -330 104 -250L118 0H34L12 -170H-12L-34 0Z" fill={w[1]} />
    <path d="M-118 0L-104 -250C-100 -330 -70 -372 -30 -382C-60 -330 -66 -240 -60 -150L-74 0Z" fill={w[0]} />
    <circle cx={0} cy={-456} r={66} fill={w[1]} /><rect x={-22} y={-402} width={44} height={34} fill={w[1]} />
    <path d="M34 -380C72 -366 100 -326 104 -250L112 -90C88 -170 82 -300 34 -380ZM30 -516C62 -500 74 -466 62 -434C60 -470 50 -498 30 -516Z" fill={w[3]} />
  </g>);
export const S07c: React.FC = () => {
  const { t, vertical, cam, dur } = useShot();
  const S: V2 = [vertical ? 1120 : 1440, 330], px = vertical ? 1070 : 1300, bx = vertical ? 770 : 520, lantai = vertical ? 790 : 940, isi = seg(t, 0.8, Math.max(3, dur - 0.4));
  const jalur = (u: number): V2 => [(1 - u) ** 2 * bx + 2 * u * (1 - u) * ((bx + px) / 2) + u * u * px, (1 - u) ** 2 * (lantai - 200) + 2 * u * (1 - u) * 180 + u * u * (lantai - 350)];
  return <Ladang t={t} cam={cam} S={S} nyala={1} depan={false}>
    <Cahaya x={px} y={620} r={460} c="#fff0b8" o={0.5} />
    <Mangkuk x={bx} y={lantai - 130} s={vertical ? 0.42 : 0.72} t={t} S={S} />
    <ellipse cx={px} cy={lantai + 4} rx={190} ry={22} fill="#140c08" opacity={0.7} />
    <Orang x={px} y={lantai} s={vertical ? 0.82 : 1.18} />
    <path d={"M" + Array.from({ length: 31 }, (_, i) => jalur(i / 30).map(f).join(" ")).join("L")} stroke={KARBON[2]} strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.3 * seg(t, 0, 0.5)} />
    {Array.from({ length: 20 }, (_, i) => { const u = (i / 20 + t * 0.42) % 1, [x, y] = jalur(u); return <Bintik key={i} x={x + Math.sin(i * 3) * 16} y={y + Math.cos(i * 5) * 14} r={7} o={Math.min(1, Math.sin(Math.PI * u) * 2.6) * seg(t, 0, 0.5)} />; })}
    {Array.from({ length: 18 }, (_, i) => { const s = vertical ? 0.82 : 1.18, x = px + (R(i, 41) - 0.5) * 130 * s, y = lantai - (120 + R(i, 42) * 250) * s; return <Bintik key={i} x={x} y={y + Math.sin(t * 2 + i) * 4} r={6} o={Math.max(0, Math.min(1, isi * 18 - i))} />; })}
  </Ladang>;
};

/* ---------------- s08 ---------------- */
const Sapi: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-130, -76, 66, 122].map((a, i) => <path key={a} d={`M${a} -130L${a + Math.sin(t * 4 + i * 1.7) * 18} 0H${a + 30 + Math.sin(t * 4 + i * 1.7) * 18}L${a + 36} -130Z`} fill={i % 2 ? "#264a54" : "#3a6a74"} />)}
    <path d="M-166 -240C-130 -292 60 -280 140 -262C180 -250 188 -170 160 -120C60 -84 -100 -92 -152 -118C-184 -150 -188 -206 -166 -240Z" fill="#ffd8a0" transform="translate(-6 -9)" /><path d="M-166 -240C-130 -292 60 -280 140 -262C180 -250 188 -170 160 -120C60 -84 -100 -92 -152 -118C-184 -150 -188 -206 -166 -240Z" fill="#3a6a74" />
    <path d="M118 -250C150 -320 196 -330 232 -306C268 -288 296 -236 282 -210C262 -186 222 -196 204 -206C184 -170 150 -160 130 -176Z" fill="#3a6a74" />
    <path d="M178 -316L160 -358L196 -326ZM222 -310L248 -348L242 -302Z" fill="#d8c890" /><path d="M-162 -230C-196 -200 -200 -150 -190 -112" stroke="#3a6a74" strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d="M-166 -240C-130 -292 60 -280 140 -262C150 -258 158 -250 164 -238C60 -268 -90 -270 -166 -240Z" fill="#ffd8a0" />
  </g>);
const Ikan: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.4) * 10}) scale(${s})`}>
    <path d={`M-130 0C-190 ${-50 + Math.sin(t * 6) * 14} -206 ${-60 + Math.sin(t * 6) * 16} -214 -66C-196 -20 -196 20 -214 66C-196 ${54 + Math.sin(t * 6) * 14} -176 40 -130 0Z`} fill="#3a6a74" />
    <path d="M-150 0C-90 -104 70 -104 170 0C70 100 -90 100 -150 0Z" fill="#ffd8a0" transform="translate(-5 -9)" /><path d="M-150 0C-90 -104 70 -104 170 0C70 100 -90 100 -150 0Z" fill="#4a8088" /><path d="M-40 -74L30 -130L56 -70Z" fill="#3a6a74" />
    <path d="M-150 0C-90 -104 70 -104 170 0C70 -76 -80 -80 -150 0Z" fill="#ffd8a0" /><circle cx={112} cy={-16} r={11} fill="#fff4d8" /><circle cx={115} cy={-16} r={5} fill="#102028" />
  </g>);
const Anak: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((k) => <path key={k} d={`M${k * 16} -110L${k * 26 + Math.sin(t * 4 + k) * 20} 0`} stroke="#3a6a74" strokeWidth={34} strokeLinecap="round" />)}
    <path d="M-52 -96C-58 -200 -30 -230 0 -232C30 -230 58 -200 52 -96Z" fill="#ffd8a0" transform="translate(-5 -8)" /><path d="M-52 -96C-58 -200 -30 -230 0 -232C30 -230 58 -200 52 -96Z" fill="#4a8088" />
    <circle cx={6} cy={-282} r={52} fill="#3a6a74" /><path d="M-44 -296C-30 -348 40 -352 58 -296C30 -316 -10 -318 -44 -296ZM-52 -190C-50 -214 -30 -232 0 -232C-26 -210 -34 -180 -34 -150Z" fill="#ffd8a0" />
    <path d="M20 -184Q64 -150 94 -206" stroke="#4a8088" strokeWidth={22} fill="none" strokeLinecap="round" />
    <g transform="translate(102 -222) rotate(-18)"><path d="M-38 24L0 -34L38 24Z" fill="#f6dca0" /><path d="M-38 24H38V36H-38Z" fill="#7ab04a" /><path d="M-38 36H38V46H-38Z" fill="#c88a3a" /></g>
  </g>);
export const S08: React.FC = () => {
  const { t, word, vertical, cam, dur } = useShot();
  const w = atau(word("date"), 2.6), S: V2 = [vertical ? 1120 : 1440, 330];
  const jalan = seg(t, 0, Math.max(5, dur), Easing.linear);
  const g = vertical ? mix(-24, 24, jalan) : mix(-110, 60, jalan);
  const xs = vertical ? [815, 940, 1115] : [450, 985, 1500], nyala = (i: number) => seg(t, w - 0.5 + i * 0.4, w - 0.2 + i * 0.4);
  const s = vertical ? 0.64 : 1.15, tanah = vertical ? 748 : 904, yi = vertical ? 400 : 640;
  return <Ladang t={t} cam={cam} S={S} nyala={0.5} depan={false}>
    <path d="M-600 878C200 850 1200 900 2600 862V985C1500 1015 500 960 -600 1000Z" fill="#d8b070" />
    <g transform={`translate(${f(g)} 0)`}>
      {xs.map((x, i) => <ellipse key={x} cx={x} cy={tanah + 2} rx={170 * s * (i === 2 ? 0.6 : 1)} ry={18} fill="#2a1a08" opacity={0.55} />)}
      <Sapi x={xs[0]} y={tanah} s={s} t={t} /><Ikan x={xs[1]} y={yi} s={s} t={t} /><Anak x={xs[2]} y={tanah} s={s * 1.08} t={t} />
      {!vertical && <ellipse cx={xs[1]} cy={902} rx={110} ry={11} fill="#2a1a08" opacity={0.35} />}
      {[[xs[0] - 10, tanah - 190 * s], [xs[1], yi], [xs[2], tanah - 168 * s * 1.08]].map(([x, y], i) => nyala(i) <= 0 ? null : <g key={i} opacity={nyala(i)}><Cahaya x={x} y={y + (i === 1 ? Math.sin(t * 2.4) * 10 : 0)} r={90 * s} c={KARBON[2]} o={0.65 + 0.25 * Math.sin(t * 5 + i)} />{[0, 1, 2, 3].map((k) => <Bintik key={k} x={x + Math.cos(k * 1.7 + t) * 34 * s} y={y + Math.sin(k * 2.3 + t * 1.3) * 28 * s + (i === 1 ? Math.sin(t * 2.4) * 10 : 0)} r={6} />)}</g>)}
    </g>
  </Ladang>;
};

/* ============================== PITA KALENDER (s09, s14) ============================== */
/** pita karbon-14 skematik (C19): puncak 1963; sampai 0..1 panjang yang tergambar */
export const geoPita = (vertical: boolean) => { const x0 = vertical ? 730 : 300, lw = vertical ? 480 : 1340, y0 = 760, h = vertical ? 340 : 440; return { x0, lw, y0, px: (u: number) => x0 + u * lw, py: (u: number) => y0 - kadar(u) * h }; };
export const uTahun = (th: number) => (th < 1963 ? 0.25 - ((1963 - th) / 8) * 0.25 : 0.25 + ((th - 1963) / 46) * 0.72);
export const Pita: React.FC<{ t: number; vertical: boolean; sampai?: number; redup?: number }> = ({ t, vertical, sampai = 1, redup = 0 }) => {
  const G = geoPita(vertical);
  const pts = (d: number) => Array.from({ length: 81 }, (_, i) => { const u = (i / 80) * sampai; return `${f(G.px(u))} ${f(G.py(u) + d + Math.sin(i * 0.35 + t * 1.5) * 3)}`; });
  return (<g>
    <path d={`M${G.x0 - 60} ${G.y0 + 20}H${G.x0 + G.lw + 60}`} stroke="#f6d6a0" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    <path d={`M${pts(0).join("L")}L${G.px(sampai)} ${G.y0 + 18}L${G.x0} ${G.y0 + 18}Z`} fill={KARBON[1]} opacity={0.3} />
    <Buram b={18} o={0.7}><path d={`M${pts(-18).join("L")}L${pts(40).reverse().join("L")}Z`} fill={KARBON[2]} /></Buram>
    <path d={`M${pts(0).join("L")}L${pts(30).reverse().join("L")}Z`} fill={KARBON[1]} /><path d={`M${pts(0).join("L")}L${pts(13).reverse().join("L")}Z`} fill={KARBON[2]} /><path d={`M${pts(-3).join("L")}L${pts(4).reverse().join("L")}Z`} fill={KARBON[3]} />
    {redup > 0 && <path d={`M${pts(-22).join("L")}L${pts(44).reverse().join("L")}Z`} fill="#241c40" opacity={redup} />}
  </g>);
};
export const Penanda: React.FC<{ x: number; y: number; teks: string; p: number; warna?: string; tinggi?: number }> = ({ x, y, teks, p, warna = "#f6d6a0", tinggi = 130 }) => (p <= 0 ? null : (
  <g transform={`translate(${f(x)} ${f(y - (1 - p) * 220)})`} opacity={Math.min(1, p * 2)}>
    <path d={`M-6 ${-tinggi}H6L3 0H-3Z`} fill="#fff4e0" /><circle r={15} fill={warna} /><circle r={7} fill="#2a1a2e" />
    <rect x={-72} y={-tinggi - 58} width={144} height={66} rx={14} fill={warna} /><text x={0} y={-tinggi - 11} textAnchor="middle" fontSize={44} fontWeight={900} fill="#2a1a2e" fontFamily="inherit">{teks}</text>
  </g>));
const Langitpita: React.FC<{ t: number; cam: any; S: V2; children: React.ReactNode }> = ({ t, cam, S, children }) => (
  <Panggung p={MALAM} S={S}>
    <Lapis cam={cam} d={0.15}><Langit S={S} t={t} kuat={0.7} />{Array.from({ length: 80 }, (_, i) => <circle key={i} cx={R(i, 41) * 2200 - 140} cy={R(i, 42) * 560 - 40} r={1 + R(i, 43) * 2.2} fill="#f0e8ff" opacity={0.25 + 0.3 * R(i, 44) + 0.2 * Math.sin(t * 2 + i)} />)}</Lapis>
    <Lapis cam={cam} d={0.35}><path d="M-400 760C0 660 300 750 620 710C960 660 1200 740 1560 700C1850 670 2050 720 2320 680V1300H-400Z" fill="#2e2048" /></Lapis>
    <Lapis cam={cam} d={0.55}><path d="M-400 820C200 750 600 830 1000 790C1400 750 1900 830 2320 770V1300H-400Z" fill="#1c1434" />{Array.from({ length: 18 }, (_, i) => <path key={i} d={gp(80 + i * 105 + R(i, 3) * 40, 800 - R(i, 4) * 20, 26, 40, i, 0.2, 9, t * 0.4)} fill="#140e28" />)}</Lapis>
    <Lapis cam={cam} d={1}>{children}</Lapis>
    <Lapis cam={cam} d={1.4}><Buram b={6}><path d="M-420 980C-120 900 200 980 460 1060L520 1200H-420ZM2340 960C2080 900 1820 970 1560 1070L1480 1200H2340Z" fill="#08051a" /></Buram></Lapis>
  </Panggung>);
export const S09: React.FC = () => {
  const { t, word, vertical, cam, dur } = useShot();
  const w63 = atau(word("1963"), 1.2), wf = atau(word("fade"), 5.6), G = geoPita(vertical), S: V2 = [G.px(0.25), 280];
  const naik = seg(t, 0, w63 + 0.2, Easing.inOut(Easing.sin)), turun = seg(t, w63 + 1.2, Math.max(wf + 1.2, dur - 0.3), Easing.inOut(Easing.sin));
  const sampai = 0.25 * naik + 0.72 * turun, tahun = turun > 0 ? Math.round(mix(1963, 2009, turun)) : Math.round(mix(1955, 1963, naik));
  return <Langitpita t={t} cam={cam} S={S}>
    <Pita t={t} vertical={vertical} sampai={Math.max(0.01, sampai)} />
    <g opacity={seg(t, w63 - 0.2, w63 + 0.3)}><path d={`M${G.px(0.25)} ${G.py(0.25)}V${G.y0 + 18}`} stroke="#f6d6a0" strokeWidth={6} strokeDasharray="14 14" /><circle cx={G.px(0.25)} cy={G.py(0.25)} r={34} fill="none" stroke="#f6d6a0" strokeWidth={8} /></g>
    <Bintik x={G.px(sampai)} y={G.py(sampai)} r={18} />
    {turun > 0 && Array.from({ length: 22 }, (_, i) => { const u = 0.27 + R(i, 7) * Math.max(0, sampai - 0.27), v = (R(i, 8) + t * 0.2) % 1; return <Bintik key={i} x={G.px(u) + v * 40} y={G.py(u) - 20 - v * 170} r={4} o={(1 - v) * 0.8} />; })}
    <g transform={`translate(${vertical ? 1090 : 1500} ${vertical ? 270 : 240})`}><rect x={-128} y={-62} width={256} height={124} rx={20} fill="#140e28" opacity={0.94} /><text x={0} y={27} textAnchor="middle" fontSize={76} fontWeight={900} fill="#f6d6a0" fontFamily="inherit" style={{ fontVariantNumeric: "tabular-nums" }}>{tahun}</text></g>
  </Langitpita>;
};
export const S14a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wb = atau(word("1940"), 4.6), G = geoPita(vertical), S: V2 = [vertical ? 1120 : 1500, 240];
  const u40 = vertical ? 0.015 : -0.07, tandai = seg(t, wb - 0.35, wb + 0.25, Easing.out(Easing.back(1.7)));
  const sapu = seg(t, 0.2, wb - 0.5, Easing.inOut(Easing.sin)), sx = mix(G.px(vertical ? 0.1 : 0.9), G.px(u40), sapu), sy = G.py(Math.max(0, (sx - G.x0) / G.lw));
  const atasx = vertical ? 940 : 960;
  return <Langitpita t={t} cam={cam} S={S}>
    <path d={`M${G.x0 - 220} ${G.py(0)}H${G.x0}`} stroke={KARBON[1]} strokeWidth={26} strokeLinecap="round" opacity={0.85} />
    <Pita t={t} vertical={vertical} redup={0.35} />
    <Buram b={16} o={0.55}><path d={`M${atasx - 24} -80L${atasx + 24} -80L${f(sx + 120)} ${G.y0 + 30}L${f(sx - 120)} ${G.y0 + 30}Z`} fill="#fff0c0" opacity={0.6} /></Buram>
    <Cahaya x={sx} y={sy} r={190} c="#fff0c0" o={0.75} /><ellipse cx={sx} cy={G.y0 + 24} rx={150} ry={20} fill="#fff0c0" opacity={0.35} />
    <Penanda x={G.px(0.25)} y={G.py(0.25)} teks="1963" p={1} warna="#a8c8c8" tinggi={80} />
    <Penanda x={G.px(u40)} y={G.py(0) - 4} teks="1940" p={tandai} warna="#ffe24a" tinggi={230} />
  </Langitpita>;
};
export const S14c: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1120 : 1450, 200];
  return <Ruang t={t} cam={cam} vertical={vertical} palet={LANGIT_PLUM} S={S}><IntiBesar x={940} y={540} rx={vertical ? 300 : 530} ry={vertical ? 260 : 320} S={S} t={t} kedip={0.82 + 0.18 * Math.sin(t * 2.4)} /></Ruang>;
};

/* ============================== E6 LAB MALAM ============================== */
const Lab: React.FC<{ t: number; cam: any; vertical: boolean; children: React.ReactNode; rak?: boolean }> = ({ t, cam, vertical, children, rak = true }) => {
  const S: V2 = [vertical ? 1120 : 1220, 250], jx = vertical ? 650 : 90;
  return (<Panggung p={MALAM} S={S} gelap={0.5}>
    <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.55} />
      {/* jendela dengan kurva pita di langit malam */}
      <g transform={`translate(${vertical ? 700 : 230} 140)`}>
        <rect x={-18} y={-18} width={456} height={336} rx={18} fill="#4a3658" /><rect width={420} height={300} rx={8} fill="#0e1236" />
        {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={R(i, 2) * 410} cy={R(i, 3) * 170} r={1.5 + R(i, 4) * 2} fill="#e8f0ff" opacity={0.7} />)}
        <path d={"M" + Array.from({ length: 41 }, (_, i) => `${f(20 + (i / 40) * 380)} ${f(262 - kadar(i / 40) * 170)}`).join("L")} stroke={KARBON[2]} strokeWidth={10} fill="none" strokeLinecap="round" />
        <rect x={206} width={9} height={300} fill="#4a3658" /><rect y={146} width={420} height={9} fill="#4a3658" />
      </g>
      {[0, 1].map((k) => <g key={k} transform={`translate(${vertical ? 1180 : 1520} ${190 + k * 170})`}><rect x={0} y={70} width={360} height={16} rx={5} fill="#4a3658" />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${26 + i * 70} ${70})`}><path d={`M-20 0V-${44 + R(i + k * 5, 5) * 30}Q-20 -${58 + R(i + k * 5, 5) * 30} 0 -${58 + R(i + k * 5, 5) * 30}Q20 -${58 + R(i + k * 5, 5) * 30} 20 -${44 + R(i + k * 5, 5) * 30}V0Z`} fill={["#5a7a8a", "#8a5a70", "#6a6a96"][(i + k) % 3]} /><rect x={10} y={-48} width={5} height={36} rx={2.5} fill="#ffe0b0" opacity={0.6} /></g>)}</g>)}
    </Lapis>
    <Lapis cam={cam} d={1}>
      {/* meja diagonal */}
      <path d="M-600 800L2520 740V1300H-600Z" fill="#3a2440" /><path d="M-600 800L2520 740V780L-600 846Z" fill="#c8886a" /><path d="M-600 846L2520 780V804L-600 872Z" fill="#5a3450" />
      {/* lampu meja */}
      <g transform={`translate(${vertical ? 1180 : 1300} 0)`}><path d="M210 770L250 400L90 270" stroke="#8a6a8a" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx={210} cy={772} rx={80} ry={18} fill="#6a4a6a" /><path d="M120 236C70 226 20 266 14 332L150 316C158 286 148 254 120 236Z" fill="#c8785a" /><ellipse cx={82} cy={324} rx={70} ry={20} transform="rotate(-7 82 324)" fill="#fff4c8" />
        <Buram b={20} o={0.4 + 0.03 * Math.sin(t * 31)}><path d="M20 330L150 316L120 770L-360 782Z" fill="#ffd890" opacity={0.55} /></Buram></g>
      <ellipse cx={vertical ? 1000 : 980} cy={768} rx={380} ry={46} fill="#ffd890" opacity={0.22} />
      {rak && <g transform={`translate(${jx} 0)`}><ellipse cx={190} cy={772} rx={210} ry={22} fill="#160a1c" opacity={0.7} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${50 + i * 92} 0)`}><rect x={-24} y={560} width={48} height={190} rx={22} fill="#a8d8e8" opacity={0.28} /><rect x={-19} y={660 + (i % 2) * 22} width={38} height={84 - (i % 2) * 22} rx={17} fill="#c8586a" /><rect x={-28} y={544} width={56} height={30} rx={8} fill="#8a6ab0" /><rect x={10} y={576} width={6} height={150} rx={3} fill="#eafaff" opacity={0.6} /></g>)}<rect x={-6} y={640} width={392} height={26} rx={8} fill="#6a4a6a" /><rect x={-6} y={730} width={392} height={40} rx={9} fill="#5a3a5a" /><rect x={-6} y={730} width={392} height={9} rx={4} fill="#c89aa8" /></g>}
      {children}
    </Lapis>
  </Panggung>);
};
/** tabung sampel dengan gambar jantung kecil; (x,y) dasar tabung */
const Tabung: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Cahaya x={0} y={-150} r={210} c="#ffe0a0" o={0.5} />
    <path d="M-62 -280V-62Q-62 0 0 0Q62 0 62 -62V-280Z" fill="#c8ecf4" opacity={0.3} />
    <path d="M-52 -104V-62Q-52 -10 0 -10Q52 -10 52 -62V-104Q20 -92 0 -104Q-24 -116 -52 -104Z" fill="#c8485e" />
    <rect x={-50} y={-244} width={100} height={116} rx={12} fill="#fff4e4" />
    <path d="M0 -150C-42 -176 -40 -218 -16 -218C-6 -218 0 -208 0 -202C0 -208 8 -220 20 -218C44 -214 40 -174 0 -150Z" fill="none" stroke="#c8385a" strokeWidth={9} strokeLinejoin="round" /><path d="M2 -216C0 -232 12 -238 22 -234" stroke="#c8385a" strokeWidth={8} fill="none" strokeLinecap="round" />
    <rect x={-72} y={-322} width={144} height={50} rx={13} fill="#8a6ab0" /><rect x={-72} y={-322} width={144} height={14} rx={7} fill="#c8a8e8" />
    <rect x={38} y={-266} width={9} height={232} rx={4.5} fill="#f4ffff" opacity={0.75} />
  </g>);
export const S12: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wc = atau(word("card"), 6.4), ke = seg(t, wc - 2.2, wc - 1.3, Easing.inOut(Easing.cubic));
  const masuk = seg(t, 0.3, 2.6, Easing.inOut(Easing.cubic)), tx = mix(vertical ? 1000 : 1060, vertical ? 790 : 620, masuk), ty = mix(560, 730, masuk) - Math.sin(masuk * Math.PI) * 190;
  // pena turun, melayang, lalu naik lagi
  const turun = seg(t, wc - 0.9, wc - 0.1, Easing.out(Easing.cubic)), naik = seg(t, wc + 0.5, wc + 1.2, Easing.inOut(Easing.cubic)), py = mix(mix(330, 560, turun), 260, naik);
  const cx = vertical ? 940 : 940;
  return <Lab t={t} cam={cam} vertical={vertical}>
    <Tabung x={tx} y={ty} s={mix(1.02, 0.62, masuk)} rot={Math.sin(masuk * Math.PI) * -9} />
    <rect x={(vertical ? 650 : 90) - 6} y={730} width={392} height={40} rx={9} fill="#5a3a5a" /><rect x={(vertical ? 650 : 90) - 6} y={730} width={392} height={9} rx={4} fill="#c89aa8" />
    {ke > 0 && <g transform={`translate(0 ${f((1 - ke) * 600)})`}>
      <g transform={`translate(${cx} 600) rotate(-5) scale(${vertical ? 0.86 : 1.2})`}><Cahaya x={0} y={0} r={420} c="#ffe0a0" o={0.45} /><rect x={-232} y={-112} width={476} height={268} rx={18} fill="#160a1c" opacity={0.55} /><rect x={-244} y={-134} width={476} height={268} rx={18} fill="#fff6e8" /><rect x={-244} y={106} width={476} height={28} rx={10} fill="#e8d0c0" /><rect x={-216} y={-106} width={420} height={4} rx={2} fill="#e8d8cc" /></g>
      <ellipse cx={cx + 40} cy={640} rx={mix(20, 62, turun * (1 - naik))} ry={11} fill="#6a4a5a" opacity={0.35 * (1 - naik * 0.6)} />
      <g transform={`translate(${cx + 40 + Math.sin(t * 3) * 14 * turun * (1 - naik)} ${f(py)}) rotate(36)`}><path d="M-17 -300H17V-52H-17Z" fill="#c8485e" /><path d="M-17 -300H-5V-52H-17Z" fill="#8a2a48" /><path d="M-17 -52H17L0 0Z" fill="#ffd8a8" /><path d="M-5 -15H5L0 0Z" fill="#2a1a2e" /><rect x={-21} y={-322} width={42} height={28} rx={9} fill="#ffd8a8" /></g>
    </g>}
  </Lab>;
};
export const S13: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w9 = atau(word("2009"), 1.2), wa = atau(word("answer"), 5.4);
  const lewat = seg(t, 0.2, w9 + 1.4, Easing.inOut(Easing.sin)), jarum = seg(t, w9 - 0.2, w9 + 1.5, Easing.out(Easing.back(2.2))), ke = seg(t, wa - 1.7, wa - 0.8, Easing.inOut(Easing.cubic)), nyala = seg(t, wa - 0.25, wa + 0.25, Easing.out(Easing.back(2)));
  const mx = vertical ? mix(940, 900, ke) : mix(1080, 640, ke), my = 530, s = vertical ? mix(0.9, 0.62, ke) : mix(1.1, 0.86, ke);
  const x0 = vertical ? 720 : 1080, lw = vertical ? 480 : 700, u = 0.62, titik = (q: number): V2 => [x0 + q * lw, (vertical ? 330 : 420) - kadar(q) * (vertical ? 140 : 250)];
  const tabung = mix(vertical ? 690 : 560, mx - 20, lewat);
  const [tx, ty] = titik(u), jx = mx + 40 * s, jy = my - 70 * s;
  return <Lab t={t} cam={cam} vertical={vertical} rak={ke < 0.4}>
    <g transform={`translate(${mx} ${my}) scale(${s})`}>
      <ellipse cx={0} cy={246} rx={330} ry={30} fill="#160a1c" opacity={0.7} />
      <path d="M-290 -230Q-290 -260 -260 -260H260Q290 -260 290 -230V240H-290Z" fill="#6a5a8a" /><path d="M-290 -230Q-290 -260 -260 -260H-200V240H-290Z" fill="#463a66" /><rect x={-290} y={-260} width={580} height={18} rx={9} fill="#e8c8d8" />
      <circle cx={40} cy={-70} r={140} fill="#241a3a" /><circle cx={40} cy={-70} r={122} fill="#fff4e0" />
      {Array.from({ length: 11 }, (_, i) => { const a = (-120 + i * 24) * Math.PI / 180; return <path key={i} d={`M${f(40 + Math.sin(a) * 92)} ${f(-70 - Math.cos(a) * 92)}L${f(40 + Math.sin(a) * 114)} ${f(-70 - Math.cos(a) * 114)}`} stroke={i > 5 && i < 9 ? KARBON[1] : "#6a4a6a"} strokeWidth={i % 5 ? 6 : 10} />; })}
      <g transform={`rotate(${f(mix(-118, 42, jarum) + Math.sin(t * 23) * (1 - jarum) * 4)} 40 -70)`}><path d="M32 -70L40 -178L48 -70Z" fill="#c8385a" /></g><circle cx={40} cy={-70} r={17} fill="#3a2444" />
      {[0, 1, 2].map((i) => <g key={i}><circle cx={70 + i * 72} cy={180} r={24} fill="#241a3a" /><circle cx={70 + i * 72} cy={176} r={15} fill={["#ffc86a", "#7ae8da", "#e8607a"][i]} /></g>)}
      <rect x={-260} y={96} width={290} height={86} rx={43} fill="#160c28" />
    </g>
    {/* tabung kaca berisi inti kecil bercahaya masuk ke alat */}
    <g transform={`translate(${f(tabung)} ${f(my + 139 * s)}) scale(${s})`}><rect x={-125} y={-30} width={250} height={60} rx={30} fill="#c8ecf4" opacity={0.34} /><rect x={-108} y={-24} width={206} height={8} rx={4} fill="#fff" opacity={0.7} />{[-78, -28, 24, 74].map((a, i) => <g key={a}><Cahaya x={a} y={3} r={36} c="#b49cff" o={0.9} /><ellipse cx={a} cy={3} rx={19} ry={15} fill="#8a6ad8" /><circle cx={a - 5} cy={-2} r={5} fill={i === 2 ? KARBON[2] : "#e8dcff"} /></g>)}<rect x={118} y={-34} width={26} height={68} rx={10} fill="#8a6ab0" /></g>
    {ke > 0 && <g opacity={ke}>
      <rect x={x0 - 50} y={vertical ? 150 : 140} width={lw + 100} height={vertical ? 220 : 340} rx={30} fill="#140e28" opacity={0.92} />
      <path d={"M" + Array.from({ length: 51 }, (_, i) => titik(i / 50).map(f).join(" ")).join("L")} stroke={KARBON[1]} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={"M" + Array.from({ length: 51 }, (_, i) => titik(i / 50).map(f).join(" ")).join("L")} stroke={KARBON[2]} strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={`M${f(jx)} ${f(jy - 40 * s)}Q${f((jx + tx) / 2)} ${f(Math.min(jy, ty) - 120)} ${f(tx)} ${f(ty)}`} stroke="#ffe24a" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="4 22" opacity={seg(t, wa - 0.8, wa - 0.2)} />
      {nyala > 0 && <g transform={`translate(${f(tx)} ${f(ty)}) scale(${nyala})`}><Cahaya x={0} y={0} r={140} c="#ffe24a" o={0.95} /><circle r={27} fill="#ffe24a" /><circle r={12} fill="#fffbe0" /></g>}
    </g>}
  </Lab>;
};

/* ============================== E1 LENGAN, KULIT, TULANG ============================== */
const Pagi: React.FC<{ t: number; cam: any; S: V2; children: React.ReactNode; depan?: React.ReactNode }> = ({ t, cam, S, children, depan }) => (
  <Panggung p={PAGI} S={S} gelap={0.35} vignette={0.4}>
    <Lapis cam={cam} d={0.15}><Langit S={S} t={t} kuat={0.9} /></Lapis>
    <Lapis cam={cam} d={0.3}><Buram b={26} o={0.8}>{[[160, 200, 240, 320], [420, 760, 320, 200], [1560, 840, 380, 220], [1840, 260, 220, 300], [1000, 1000, 500, 160]].map(([x, y, w, h], i) => <path key={i} d={gp(x, y + Math.sin(t * 0.7 + i) * 8, w, h, i, 0.2, 10, t * 0.3)} fill={["#c88a98", "#8a6a8a", "#a87a90", "#d8a090", "#6a5272"][i]} />)}</Buram></Lapis>
    <Lapis cam={cam} d={1}>{children}</Lapis>
    <Lapis cam={cam} d={1.3}><Debu t={t} x={S[0]} y={S[1]} n={22} arah={145} sebar={55} warna="#fff0c8" /></Lapis>
    {depan}
  </Panggung>);
const campur = (a: string, b: string, p: number) => "#" + [1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), p)).toString(16).padStart(2, "0")).join("");
const KULIT: Warna = ["#7a3440", "#c8705e", "#f0a888", "#ffe4c8"];
const Serpih: React.FC<{ x: number; y: number; r: number; rot: number; o: number }> = ({ x, y, r, rot, o }) => (<g transform={`translate(${f(x)} ${f(y)}) rotate(${f(rot)})`} opacity={o}><path d={`M${-r} 0L${-r * 0.35} ${-r * 0.55}L${r * 0.75} ${-r * 0.3}L${r} ${r * 0.2}L${r * 0.1} ${r * 0.45}Z`} fill="#ffeadc" /><path d={`M${-r} 0L${r * 0.1} ${r * 0.45}L${r} ${r * 0.2}L${r * 0.2} ${r * 0.15}Z`} fill="#e8b8a8" /></g>);
export const S01a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1120 : 1360, 180], dy = vertical ? -30 : 0;
  // lengan bawah menyerong, pergelangan, telapak dan lima jari (tampak dari atas)
  const atas = (x: number) => 452 + dy + (x - 300) * 0.05 + Math.sin(x / 270) * 10;
  const lengan = `M-600 ${380 + dy}C-100 ${388 + dy} 300 ${atas(300)} 760 ${atas(760)}C960 ${atas(960) + 18} 1070 ${512 + dy} 1170 ${502 + dy}C1240 ${462 + dy} 1330 ${440 + dy} 1430 ${462 + dy}L1470 ${620 + dy}C1440 ${700 + dy} 1330 ${735 + dy} 1230 ${724 + dy}C1150 ${704 + dy} 1080 ${700 + dy} 990 ${718 + dy}C700 ${790 + dy} 200 ${860 + dy} -600 ${960 + dy}Z`;
  const jari: [number, number, number, number, number, number, number][] = [[1400, 488, 1560, 462, 1672, 482, 56], [1420, 540, 1590, 532, 1722, 560, 60], [1420, 598, 1580, 606, 1696, 640, 57], [1390, 652, 1520, 676, 1610, 712, 48], [1240, 702, 1300, 802, 1420, 828, 66]];
  return <Pagi t={t} cam={cam} S={S}>
    <g transform={vertical ? "translate(940 590) scale(0.78) translate(-1330 -590)" : undefined}>
    <Cahaya x={720} y={560 + dy} r={620} c="#ffc8a0" o={0.45} />
    {jari.map(([a, b, c, d, e, g, w], i) => { const p = `M${a} ${b + dy}Q${c} ${d + dy} ${e} ${g + dy}`; return <g key={i} fill="none" strokeLinecap="round"><path d={p} stroke={KULIT[1]} strokeWidth={w} /><path d={p} stroke={KULIT[2]} strokeWidth={w * 0.74} transform="translate(2 -6)" /><path d={p} stroke={KULIT[3]} strokeWidth={w * 0.17} transform={`translate(4 ${f(-w * 0.27)})`} opacity={0.85} /><circle cx={e} cy={g + dy - 5} r={w * 0.17} fill="#ffd8cc" /></g>; })}
    <Organ d={lengan} x={760} y={620 + dy} r={420} w={KULIT} S={S} terang />
    <path d={`M1290 ${500 + dy}Q1360 ${494 + dy} 1420 ${506 + dy}M1300 ${566 + dy}Q1370 ${562 + dy} 1430 ${570 + dy}M1292 ${630 + dy}Q1356 ${636 + dy} 1412 ${650 + dy}M1130 ${540 + dy}Q1096 ${610 + dy} 1126 ${680 + dy}`} stroke={KULIT[1]} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
    {/* kilau tepi atas lengan */}
    <path d={"M" + Array.from({ length: 30 }, (_, i) => { const x = -300 + i * 36; return `${x} ${f(atas(x) + 16 - Math.max(0, 300 - x) * 0.07)}`; }).join("L")} stroke="#fff0d8" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.85} />
    {/* sel segar naik dari bawah permukaan */}
    {Array.from({ length: 16 }, (_, i) => { const u = (R(i, 5) + t * 0.2) % 1, x = 250 + R(i, 6) * 780, y = atas(x) + mix(190, 34, u); return <g key={i} opacity={Math.sin(Math.PI * u)}><Cahaya x={x} y={y} r={34} c="#fff0b0" o={0.85} /><ellipse cx={x} cy={y} rx={15} ry={10} fill="#ffd8a0" /><circle cx={x - 4} cy={y - 3} r={4} fill="#fffbe8" /></g>; })}
    {/* serpih pucat lepas dari permukaan sejak bingkai pertama */}
    {Array.from({ length: 30 }, (_, i) => { const u = (R(i, 11) + t * (0.13 + R(i, 12) * 0.08)) % 1, x0 = 130 + R(i, 13) * 960; return <Serpih key={i} x={x0 + u * 130 + Math.sin(t * 1.6 + i) * 22} y={atas(x0) - u * u * 300 - u * 40} r={13 + R(i, 14) * 20} rot={R(i, 15) * 90 - 45 + u * 210 * (i % 2 ? 1 : -1)} o={Math.min(1, Math.sin(Math.PI * Math.min(0.96, u + 0.04)) * 1.7)} />; })}
    </g>
  </Pagi>;
};

/** irisan kulit: sel gepeng mati di atas mengelupas, sel baru terdorong naik dari lapisan dasar; lalu tulang menyatu mulus (C01) */
export const S01b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w4 = atau(word("weeks"), 1.8), wn = atau(word("trace"), 5.2), ke = seg(t, wn - 2.2, wn - 1.6, Easing.inOut(Easing.sin));
  const S: V2 = [vertical ? 1120 : 1450, 170];
  const x0 = vertical ? 520 : 180, x1 = vertical ? 1360 : 1330, atas = 380, naik = (t * 0.16) % 1;
  const dx = vertical ? 1090 : 1580, dy = vertical ? 250 : 480, dr = vertical ? 105 : 160, putar = seg(t, 0.2, w4 + 1.2, Easing.inOut(Easing.sin));
  // tulang
  const isi = seg(t, ke > 0 ? wn - 1.5 : 99, wn - 0.5, Easing.out(Easing.cubic)), mulus = seg(t, wn - 0.5, wn + 0.4, Easing.inOut(Easing.sin));
  const patah = 1 - isi, bx = 940, by = 560, panjang = vertical ? 170 : 760;
  const separuh = (s: number) => { const e = bx + s * 56 * patah; const gigi = [[0, -92], [-18, -50], [14, -14], [-12, 30], [16, 62], [0, 92]]; return `M${bx + s * panjang} ${by - 80}C${bx + s * (panjang + 140)} ${by - 190} ${bx + s * (panjang + 210)} ${by - 60} ${bx + s * (panjang + 130)} ${by}C${bx + s * (panjang + 210)} ${by + 60} ${bx + s * (panjang + 140)} ${by + 190} ${bx + s * panjang} ${by + 80}C${bx + s * panjang * 0.6} ${by + 62} ${bx + s * panjang * 0.3} ${by + 88} ${e + gigi[5][0] * patah} ${by + 92}${[...gigi].reverse().map(([a, b]) => `L${e + a * patah} ${by + b}`).join("")}C${bx + s * panjang * 0.3} ${by - 88} ${bx + s * panjang * 0.6} ${by - 62} ${bx + s * panjang} ${by - 80}Z`; };
  const GADING: Warna = ["#8a6a5a", "#d8bc9a", "#f6e4c4", "#fffbec"];
  return <Pagi t={t} cam={cam} S={S}>
    {ke < 1 && <g opacity={1 - ke}>
      {/* lapisan dalam */}
      <path d={`M${x0 - 700} 800C400 770 800 830 1200 790C1500 770 1900 810 2600 780V1300H${x0 - 700}Z`} fill="#8a3448" />
      <path d={`M${x0 - 700} 800C400 770 800 830 1200 790C1500 770 1900 810 2600 780V808C1900 838 1500 798 1200 818C800 858 400 798 ${x0 - 700} 828Z`} fill="#ffb8a0" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-100 + i * 105} ${870 + R(i, 3) * 90}q60 ${-30 + R(i, 4) * 60} 130 0`} stroke="#c8566a" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.6} />)}
      {/* kolom sel: makin ke atas makin gepeng dan pucat */}
      {Array.from({ length: 6 }, (_, baris) => { const u = (baris + naik) / 6, y = mix(756, atas, u), h = mix(92, 22, u), w = mix(104, 168, u), warna = campur("#e8707a", "#ffe8d8", Math.max(0, Math.min(1, u * 1.15))); const n = Math.ceil((x1 - x0) / w) + 2;
        return Array.from({ length: n }, (_, i) => { const x = x0 - 40 + i * w + (baris % 2) * w * 0.5; if (x > x1 + 40) return null; return <g key={`${baris}${i}`} opacity={baris === 0 ? Math.min(1, naik * 3) : 1}><rect x={x - w * 0.47} y={y - h / 2} width={w * 0.94} height={h * 0.94} rx={h * 0.46} fill={warna} /><rect x={x - w * 0.36} y={y - h * 0.4} width={w * 0.66} height={h * 0.18} rx={h * 0.09} fill="#fff4ea" opacity={0.75} />{u < 0.66 && <ellipse cx={x} cy={y + h * 0.06} rx={h * 0.24} ry={h * 0.2 * (1 - u)} fill="#8a3a68" opacity={1 - u} />}</g>; }); })}
      {Array.from({ length: 12 }, (_, i) => { const u = (R(i, 21) + t * 0.2) % 1, x = x0 + R(i, 22) * (x1 - x0); return <Serpih key={i} x={x + u * 100} y={atas - 14 - u * 200} r={40 + R(i, 23) * 28} rot={R(i, 24) * 30 - 15 + u * 80} o={Math.min(1, Math.sin(Math.PI * u) * 1.8)} />; })}
      {/* cincin waktu kecil */}
      <g transform={`translate(${dx} ${dy})`}><Cahaya x={0} y={0} r={dr * 1.8} c="#fff0c8" o={0.5} /><circle r={dr} fill="#4a2c52" /><circle r={dr * 0.72} fill="none" stroke="#6a4a72" strokeWidth={dr * 0.22} />
        <circle r={dr * 0.72} fill="none" stroke="#ffd27a" strokeWidth={dr * 0.22} strokeDasharray={`${f(putar * 2 * Math.PI * dr * 0.72)} 9999`} transform="rotate(-90)" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-5} y={-dr * 0.9} width={10} height={dr * 0.36} fill="#4a2c52" transform={`rotate(${i * 90})`} />)}
        <circle r={dr * 0.34} fill="#fff0dc" /></g>
    </g>}
    {ke > 0 && <g opacity={ke}>
      <Cahaya x={bx} y={by} r={640} c="#ffe0b0" o={0.5} />
      <ellipse cx={bx} cy={by + 250} rx={vertical ? 330 : 780} ry={34} fill="#2a1430" opacity={0.4} />
      {[-1, 1].map((s) => <Organ key={s} d={separuh(s)} x={bx + s * panjang * 0.5} y={by} r={230} w={GADING} S={S} terang />)}
      {/* jembatan lunak mengisi celah lalu melebur */}
      {isi > 0 && mulus < 1 && <g opacity={(1 - mulus) * Math.min(1, isi * 2)}><Cahaya x={bx} y={by} r={200} c="#ffd0e0" o={0.8} /><path d={gp(bx, by, 26 + 52 * isi, 104 + 14 * isi, 7, 0.14, 12, t)} fill="#f0a8b0" /><path d={gp(bx - 8, by - 22, 14 + 24 * isi, 56, 9, 0.2, 9, t)} fill="#ffd8d8" /></g>}
      {mulus > 0 && <g><rect x={bx - 50} y={by - 90} width={100} height={180} fill={GADING[2]} opacity={mulus * isi} /><Cahaya x={mix(bx - 400, bx + 400, mulus)} y={by - 40} r={110} c="#ffffff" o={Math.sin(mulus * Math.PI)} /></g>}
      <path d={`M${bx - panjang * 0.86} ${by - 50}C${bx - panjang * 0.4} ${by - 46} ${bx - 200} ${by - 64} ${bx - 110} ${by - 66}`} stroke="#ffffff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
    </g>}
  </Pagi>;
};

/* ============================== s21: sofa ============================== */
const Ruangtamu: React.FC<{ t: number; cam: any; S: V2; children: React.ReactNode }> = ({ t, cam, S, children }) => (
  <Panggung p={MALAM} S={S} gelap={0.45}>
    <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.6} />
      <g transform="translate(300 150)"><rect x={-16} y={-16} width={332} height={292} rx={16} fill="#4a3658" /><rect width={300} height={260} rx={8} fill="#2a2a5a" /><circle cx={210} cy={74} r={34} fill="#fff0c8" /><path d="M0 200C60 160 130 210 190 180C230 160 270 190 300 170V260H0Z" fill="#141636" /><rect x={146} width={8} height={260} fill="#4a3658" /></g>
      <g transform="translate(1640 560)"><path d="M-8 -230H8V260H-8Z" fill="#4a3658" /><path d="M-90 -230L-56 -330H56L90 -230Z" fill="#e8a060" /><Cahaya x={0} y={-220} r={380} c="#ffd890" o={0.65} /></g>
    </Lapis>
    <Lapis cam={cam} d={0.8}><path d="M-600 850H2520V1300H-600Z" fill="#2a1a38" /><path d="M-600 850H2520V868H-600Z" fill="#8a5a6a" /></Lapis>
    <Lapis cam={cam} d={1}>{children}</Lapis>
  </Panggung>);
export const S21: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("forget"), 4.8), ke = seg(t, w - 2.0, w - 1.2, Easing.inOut(Easing.cubic)), S: V2 = [vertical ? 1200 : 1600, 340];
  const p = denyut(t, 1.1), napas = Math.sin(t * 1.5) * 6, jatuh = seg(t, 0.5, 1.9, Easing.in(Easing.cubic)), angguk = Math.sin(seg(t, w + 0.1, w + 0.9) * Math.PI * 3) * 4;
  const o = 940;
  return <Ruangtamu t={t} cam={cam} S={S}>
    {ke < 1 && <g transform={`translate(${f(-ke * 1500)} 0)`}>
      <g transform={vertical ? `translate(${o} 640) scale(0.7) translate(${-o} -640)` : undefined}>
        <ellipse cx={o} cy={876} rx={560} ry={30} fill="#0e0618" opacity={0.7} />
        <path d={`M${o - 500} 470Q${o - 500} 420 ${o - 440} 420H${o + 430}Q${o + 490} 420 ${o + 490} 470V760H${o - 500}Z`} fill="#8a3a5a" /><path d={`M${o - 500} 470Q${o - 500} 420 ${o - 440} 420H${o + 430}Q${o + 490} 420 ${o + 490} 470V486Q${o + 480} 446 ${o + 430} 446H${o - 440}Q${o - 490} 446 ${o - 500} 486Z`} fill="#e8909a" />
        {/* orang tertidur bersandar */}
        <g transform={`translate(0 ${f(napas)})`}>
          <path d={`M${o - 210} 750C${o - 220} 600 ${o - 170} 490 ${o - 90} 466C${o} 450 ${o + 70} 480 ${o + 96} 560L${o + 120} 750Z`} fill="#3e8a8a" /><path d={`M${o - 210} 750C${o - 220} 600 ${o - 170} 490 ${o - 90} 466C${o - 130} 530 ${o - 140} 640 ${o - 130} 750Z`} fill="#23606a" />
          <g transform={`translate(${o - 105} 388) rotate(-24)`}><circle r={82} fill="#e8a088" /><path d="M-84 6C-96 -66 -40 -100 12 -94C70 -90 92 -46 80 -6C50 -52 -20 -34 -40 -6C-54 14 -76 18 -84 6Z" fill="#4a2438" /><path d="M-4 14q16 12 32 0M44 10q12 9 24 0M24 48q10 6 20 0" stroke="#7a3a44" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
          <path d={`M${o - 40} 560C${o + 60} 600 ${o + 140} 660 ${o + 216} 700`} stroke="#4a9a98" strokeWidth={56} fill="none" strokeLinecap="round" /><circle cx={o + 226} cy={706} r={32} fill="#e8a088" />
          {/* jantung menyala tetap di dada */}
          <Cahaya x={o - 66} y={586} r={150 + 40 * p} c="#ff6a6a" o={0.75} /><g transform={`translate(${o - 66} 590) scale(${1.45 * (1 + 0.14 * p)})`}><path d="M0 30C-44 4 -42 -36 -17 -36C-6 -36 0 -26 0 -19C0 -26 6 -36 17 -36C42 -36 44 4 0 30Z" fill="#ff5a6e" /><path d="M-26 -20C-24 -30 -12 -32 -8 -24C-14 -24 -22 -20 -26 -10Z" fill="#ffd0c0" /></g>
        </g>
        <path d={`M${o - 140} 740C${o + 40} 712 ${o + 300} 724 ${o + 380} 760L${o + 430} 868H${o + 340}L${o + 290} 802C${o + 160} 812 ${o} 810 ${o - 140} 800Z`} fill="#33407a" />
        <rect x={o - 560} y={620} width={110} height={250} rx={50} fill="#a8486a" /><rect x={o + 440} y={620} width={110} height={250} rx={50} fill="#a8486a" /><path d={`M${o - 540} 638q20 -22 66 -12M${o + 460} 638q20 -22 66 -12`} stroke="#ffb0b0" strokeWidth={11} fill="none" strokeLinecap="round" />
        <rect x={o - 450} y={790} width={890} height={72} rx={18} fill="#8a3a5a" /><rect x={o - 450} y={790} width={890} height={13} rx={6} fill="#e8909a" />
        {/* ponsel lepas dari tangan */}
        <g transform={`translate(${o + 262 + jatuh * 40} ${f(716 + jatuh * 128)}) rotate(${f(-16 + jatuh * 100)})`}><rect x={-26} y={-48} width={52} height={96} rx={12} fill="#161028" /><rect x={-19} y={-40} width={38} height={76} rx={6} fill="#a8d8f0" /></g>
        {[0, 1, 2].map((i) => { const u = (t * 0.35 + i / 3) % 1; return <text key={i} x={o - 220 - u * 90} y={320 - u * 160} fontSize={34 + u * 34} fontWeight={900} fill="#e8dcff" opacity={Math.sin(Math.PI * u)} fontFamily="inherit">z</text>; })}
      </g>
    </g>}
    {ke > 0 && <g transform={`translate(${f((1 - ke) * 1500)} 0)`}>
      {(() => { const nx = vertical ? 1075 : 1190, ax = vertical ? 790 : 700; return <>
        <ellipse cx={nx} cy={878} rx={200} ry={22} fill="#0e0618" opacity={0.6} />
        <g transform={`translate(${nx} ${vertical ? 430 : 520}) rotate(5) scale(${vertical ? 0.72 : 1.1})`}><Cahaya x={0} y={0} r={420} c="#ffe08a" o={0.55} /><path d="M-190 -180H190V120L130 190H-190Z" fill="#ffe27a" /><path d="M190 120L130 190V132Z" fill="#c8a83a" /><rect x={-60} y={-206} width={120} height={52} rx={6} fill="#f0f0ff" opacity={0.75} />
          <path d="M0 98C-120 30 -110 -76 -46 -76C-18 -76 0 -50 0 -32C0 -52 20 -78 50 -76C116 -72 118 30 0 98Z" fill="none" stroke="#c8385a" strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" /></g>
        <g transform={`rotate(${f(angguk)} ${ax} 760)`}><Aksolotl x={ax} y={vertical ? 760 : 874} s={vertical ? 0.62 : 0.95} t={t} expr="smug" /></g>
      </>; })()}
    </g>}
  </Ruangtamu>;
};

/* ============================== s37: sedotan dijepit (perumpamaan) ============================== */
export const S37: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1130 : 1500, 220], j = Math.max(0, Math.sin(t * Math.PI * 2 * 0.95)) ** 0.5;
  const gx = vertical ? 900 : 880, xj = gx + 96, yj = 340, jus = (t * (1 - j * 0.98) * 1.3) % 1;
  const lebar = 46 * (1 - 0.82 * j);
  const sedot = `M${gx - 40} 800L${xj - 36} ${yj + 150}C${xj - 24} ${yj + 80} ${xj - lebar / 2} ${yj + 40} ${xj - lebar / 2} ${yj}C${xj - lebar / 2} ${yj - 40} ${xj - 23} ${yj - 70} ${xj - 12} ${yj - 110}Q${xj + 4} ${yj - 170} ${xj + 80} ${yj - 190}L${xj + 250} ${yj - 200}L${xj + 252} ${yj - 154}L${xj + 90} ${yj - 144}Q${xj + 42} ${yj - 134} ${xj + 34} ${yj - 98}C${xj + 25} ${yj - 70} ${xj + lebar / 2} ${yj - 40} ${xj + lebar / 2} ${yj}C${xj + lebar / 2} ${yj + 40} ${xj + 22} ${yj + 80} ${xj + 10} ${yj + 156}L${gx + 6} 806Z`;
  const Jari: React.FC<{ s: number }> = ({ s }) => (<g transform={`translate(${f(xj + s * (lebar / 2 + 4 + (1 - j) * (S[0] > 1300 ? 96 : 36)))} ${yj}) scale(${s * 0.6} 1)`}><Organ d="M0 0C4 -46 60 -66 140 -64C300 -70 520 -150 900 -250L900 40C560 60 320 66 160 62C70 66 -2 48 0 0Z" x={260} y={-20} r={220} w={KULIT} S={[s * (S[0] - xj), S[1] - yj]} terang /><path d="M16 -26C34 -50 76 -52 100 -46C82 -30 46 -22 16 -26Z" fill="#ffe0d0" />{[300, 430, 560].map((q) => <path key={q} d={`M${q} -96Q${q + 18} -52 ${q} -14`} stroke={KULIT[0]} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />)}</g>);
  return <Pagi t={t} cam={cam} S={S}>
    <path d="M-600 842H2520V1300H-600Z" fill="#6a3a5a" /><path d="M-600 842H2520V864H-600Z" fill="#e8a0a0" />
    <ellipse cx={gx} cy={852} rx={230} ry={26} fill="#2a1028" opacity={0.55} />
    <Cahaya x={gx} y={620} r={420} c="#ffc878" o={0.45} />
    <path d={`M${gx - 180} 460L${gx - 140} 832Q${gx - 136} 852 ${gx} 852Q${gx + 136} 852 ${gx + 140} 832L${gx + 180} 460Z`} fill="#e8f8ff" opacity={0.28} />
    <path d={`M${gx - 164} 560Q${gx - 60} ${540 + Math.sin(t * 3) * 7} ${gx} 560T${gx + 164} 558L${gx + 134} 822Q${gx + 128} 838 ${gx} 838Q${gx - 128} 838 ${gx - 134} 822Z`} fill="#ff9a3a" />
    <path d={`M${gx - 164} 560Q${gx - 60} 540 ${gx} 560T${gx + 164} 558L${gx + 158} 590Q${gx} 618 ${gx - 158} 590Z`} fill="#ffc86a" />
    <path d={sedot} fill="#ece4ff" />
    <path d={sedot} fill="none" stroke="#8a6ab0" strokeWidth={5} />
    {/* sari: bola jingga naik; tertahan di jepitan */}
    {Array.from({ length: 9 }, (_, i) => { const u = (i / 9 + jus) % 1; const pts: V2[] = [[gx - 18, 790], [xj - 14, yj + 150], [xj, yj], [xj + 12, yj - 112], [xj + 86, yj - 168], [xj + 242, yj - 177]]; const k = Math.min(4, Math.floor(u * 5)), q = u * 5 - k, x = mix(pts[k][0], pts[k + 1][0], q), y = mix(pts[k][1], pts[k + 1][1], q); if (j > 0.45 && y < yj + 24) return null; return <circle key={i} cx={x} cy={y} r={13} fill="#ff8a24" />; })}
    <path d={`M${gx - 180} 460L${gx + 180} 460`} stroke="#ffffff" strokeWidth={12} strokeLinecap="round" opacity={0.85} /><path d={`M${gx - 146} 492L${gx - 114} 806`} stroke="#ffffff" strokeWidth={14} strokeLinecap="round" opacity={0.55} />
    <Jari s={-1} /><Jari s={1} />
  </Pagi>;
};

/* ============================== E9 LEHER (s44), kenangan (s45) ============================== */
const Senja: React.FC<{ t: number; cam: any; S: V2; children: React.ReactNode }> = ({ t, cam, S, children }) => (
  <Panggung p={SENJA} S={S} gelap={0.4}>
    <Lapis cam={cam} d={0.15}><Langit S={S} t={t} kuat={0.8} /></Lapis>
    <Lapis cam={cam} d={0.3}><Buram b={24} o={0.85}>{[[200, 300, 260, 300], [330, 780, 380, 220], [1700, 760, 330, 260], [1850, 240, 220, 260]].map(([x, y, w, h], i) => <path key={i} d={gp(x, y + Math.sin(t * 0.6 + i) * 8, w, h, i + 3, 0.2, 10, t * 0.3)} fill={["#a86a52", "#5a3448", "#6a3e4a", "#d89068"][i]} />)}</Buram></Lapis>
    <Lapis cam={cam} d={1}>{children}</Lapis>
    <Lapis cam={cam} d={1.3}><Debu t={t} x={S[0]} y={S[1]} n={18} arah={150} sebar={50} warna="#ffe0a8" /></Lapis>
  </Panggung>);
export const S44a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1120 : 1450, 230], p = denyut(t, 0.95), tx = 905, ty = 610;
  return <Senja t={t} cam={cam} S={S}>
    {/* kepala dan leher dari samping, menghadap kanan, tanpa wajah rinci */}
    <Organ d={`M420 1300C440 1080 520 1000 640 940C720 890 748 800 730 700C600 640 540 520 556 390C580 220 730 130 900 140C1060 150 1160 250 1170 370C1172 400 1196 430 1226 470C1240 494 1216 506 1186 510C1196 540 1180 554 1166 560C1182 584 1168 606 1146 608C1164 660 1130 704 1060 702C1010 700 980 690 960 680C948 780 970 870 1040 930C1160 990 1300 1030 1360 1300Z`} x={880} y={620} r={460} w={KULIT} S={S} terang />
    <path d="M556 390C580 220 730 130 900 140C1030 148 1124 220 1158 318C1060 262 980 300 940 250C900 320 820 306 790 372C760 440 790 520 760 600C730 660 690 660 660 640C590 580 546 490 556 390Z" fill="#4a2434" />
    <path d="M900 140C1030 148 1124 220 1158 318C1090 230 1000 180 900 140Z" fill="#c8785a" />
    <path d="M760 470C806 436 860 468 850 520C842 566 792 580 768 548" stroke="#8a3c42" strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M790 492C814 484 826 500 820 520" stroke="#8a3c42" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M700 640C800 760 900 880 1020 930" stroke="#b05a52" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.6} /><path d="M1130 664C1090 700 1050 706 1010 702" stroke="#ffe0c8" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M730 700C790 730 870 720 960 680C910 750 820 770 735 745Z" fill="#7a3440" opacity={0.55} />
    {/* denyut mengangkat kulit */}
    {[0, 0.5].map((g) => { const u = (t / 0.95 + g) % 1; return <ellipse key={g} cx={tx} cy={ty + 150} rx={30 + u * 130} ry={22 + u * 96} fill="none" stroke="#fff4c8" strokeWidth={9 * (1 - u) + 1} opacity={(1 - u) * 0.85} />; })}
    <Cahaya x={tx} y={ty + 150} r={110 + 60 * p} c="#ff7a6a" o={0.75} />
    {/* dua jari */}
    <g transform={`translate(0 ${f(-p * 13)})`}>
      <path d={`M${tx + 520} 1300C${tx + 470} 1080 ${tx + 380} 940 ${tx + 262} 878L${tx + 336} 808C${tx + 500} 850 ${tx + 640} 1050 ${tx + 760} 1300Z`} fill={KULIT[1]} />
      {[[0, 0], [20, 78]].map(([a, b], i) => <g key={i}><Organ d={`M${tx + a - 26} ${ty + b + 70}C${tx + a - 34} ${ty + b + 30} ${tx + a + 6} ${ty + b + 14} ${tx + a + 46} ${ty + b + 34}C${tx + a + 150} ${ty + b + 86} ${tx + a + 290} ${ty + b + 130} ${tx + a + 360} ${ty + b + 200}C${tx + a + 330} ${ty + b + 262} ${tx + a + 250} ${ty + b + 262} ${tx + a + 200} ${ty + b + 214}C${tx + a + 130} ${ty + b + 170} ${tx + a + 40} ${ty + b + 140} ${tx + a - 2} ${ty + b + 116}C${tx + a - 22} ${ty + b + 104} ${tx + a - 24} ${ty + b + 90} ${tx + a - 26} ${ty + b + 70}Z`} x={tx + a + 150} y={ty + b + 130} r={140} w={KULIT} S={S} terang /><path d={`M${tx + a + 4} ${ty + b + 40}C${tx + a + 110} ${ty + b + 80} ${tx + a + 240} ${ty + b + 128} ${tx + a + 330} ${ty + b + 196}`} stroke="#ffe4c8" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.85} /></g>)}
    </g>
  </Senja>;
};
export const S44b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wo = atau(word("old"), 2), wc = atau(word("calendar"), 4.6), dive = seg(t, wc - 1.6, wc - 0.7, Easing.inOut(Easing.cubic));
  const S: V2 = [vertical ? 1120 : 1490, 220], p = denyut(t, 1.05), tag = seg(t, wc - 0.2, wc + 0.3, Easing.out(Easing.back(2)));
  const z = 1 + seg(t, 0, wc - 0.8, Easing.inOut(Easing.sin)) * 0.28 + dive * 1.5;
  const rx = vertical ? 290 : 490, ry = vertical ? 255 : 300;
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p * (1 - dive)} palet={LANGIT_PLUM} latar={dive < 0.5} bingkai={dive < 0.5}>
    {dive < 1 && <g opacity={1 - dive} transform={`translate(920 520) scale(${f(z)}) translate(-920 -520)`}><Jaring t={t} S={S} vertical={vertical} peras={p} rim={false} sel={(b, i) => ((b * 7 + i * 3 + 21) % 5 < 3 || (b === 0 && i === 0) ? { w: LAHIR, haze: b === 0 && i === 0 ? 0 : 0.14 } : { haze: 0.4 })} /></g>}
    {dive > 0 && <g opacity={dive} transform={`translate(940 540) scale(${f(0.35 + 0.65 * dive)}) translate(-940 -540)`}>
      <IntiBesar x={940} y={540} rx={rx} ry={ry} S={S} t={t} toska={seg(t, wc - 0.9, wc + 0.4) * 0.6} />
      {tag > 0 && <g transform={`translate(${f(940 + (vertical ? 190 : 380))} ${f(780 - (1 - tag) * 90)}) rotate(${f(-9 + (1 - tag) * 30)}) scale(${f((0.4 + 0.6 * tag) * (vertical ? 0.9 : 1.25))})`}><Cahaya x={0} y={20} r={200} c="#ffe24a" o={0.65} /><path d={`M${vertical ? -90 : -110} -90L-30 -30`} stroke="#ffe0c0" strokeWidth={9} strokeLinecap="round" /><rect x={-70} y={-56} width={140} height={132} rx={14} fill="#fff4e0" /><rect x={-70} y={-56} width={140} height={36} rx={14} fill="#c8506e" />{Array.from({ length: 12 }, (_, j) => <rect key={j} x={-54 + (j % 4) * 30} y={-6 + Math.floor(j / 4) * 26} width={19} height={17} rx={4} fill={j === 6 ? KARBON[1] : "#c0a8c0"} />)}</g>}
    </g>}
  </Ruang>;
};

const Foto: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) rotate(-6) scale(${s})`}><rect x={-120} y={-130} width={250} height={290} rx={10} fill="#1c0c14" opacity={0.45} /><rect x={-130} y={-142} width={250} height={290} rx={10} fill="#fff4e0" /><rect x={-112} y={-124} width={214} height={214} fill="#e8a068" /><path d="M-112 40C-60 0 20 50 102 10V90H-112Z" fill="#7a4a4a" />
    {[[-52, 1], [38, 0.9]].map(([a, k], i) => <g key={i} transform={`translate(${a} 90) scale(${k})`}><path d="M-38 0C-40 -66 -24 -88 0 -90C24 -88 40 -66 38 0Z" fill={i ? "#33607a" : "#4a2e4e"} /><circle cx={0} cy={-120} r={32} fill={i ? "#33607a" : "#4a2e4e"} /></g>)}<path d="M-22 40q16 -20 30 -2" stroke="#4a2e4e" strokeWidth={13} fill="none" strokeLinecap="round" /></g>);
const Ponsel: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={152} rx={150} ry={18} fill="#1c0c14" opacity={0.45} />
    {[[110, 150, 28, -4, "#8a5a8a"], [46, 134, 26, 5, "#4a7a8a"], [-24, 118, 30, -3, "#c8685a"]].map(([yy, w, h, r, c], i) => <g key={i} transform={`translate(0 ${yy}) rotate(${r})`}><rect x={-(w as number)} y={-(h as number)} width={(w as number) * 2} height={(h as number) * 2} rx={18} fill={c as string} /><rect x={-(w as number) + 12} y={-(h as number) + 8} width={(w as number) * 2 - 24} height={11} rx={5.5} fill="#fff0dc" opacity={0.6} /></g>)}
    <g transform="translate(20 -100) rotate(14)"><rect x={-52} y={-96} width={104} height={176} rx={20} fill="#2a1a2e" /><rect x={-40} y={-80} width={80} height={96} rx={8} fill="#a8c8c8" />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-22 + (i % 3) * 22} cy={34 + Math.floor(i / 3) * 16} r={6} fill="#f6d6a0" />)}<rect x={26} y={-130} width={12} height={40} rx={6} fill="#2a1a2e" /></g>
  </g>);
const Rambut: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={152} rx={180} ry={18} fill="#1c0c14" opacity={0.45} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-118 + i * 118} ${40 + (i === 1 ? -26 : 0)})`}><path d="M-44 108C-44 68 -26 52 0 50C26 52 44 68 44 108Z" fill="#33607a" /><circle cx={0} cy={0} r={48} fill="#e8a888" />
      {i === 0 && <path d="M-56 20C-74 -50 -30 -76 6 -72C52 -70 72 -30 56 24C44 -20 20 -34 -10 -30C-30 -24 -46 -6 -56 20Z" fill="#4a2434" />}
      {i === 1 && [-40, -20, 0, 20, 40].map((a, k) => <path key={a} d={`M${a - 18} -30L${a * 1.25} ${-92 + Math.abs(k - 2) * 12}L${a + 18} -30Z`} fill="#8a3a2a" />)}
      {i === 2 && <path d={gp(0, -42, 66, 46, 4, 0.24, 14)} fill="#2a1a2e" />}
    </g>)}
  </g>);
export const S45: React.FC = () => {
  const { t, word, vertical, cam, dur } = useShot();
  const wl = atau(word("longer"), 2), S: V2 = [vertical ? 1130 : 1480, 220], p = denyut(t, 1.05);
  const mulai = [wl + 1.2, wl + 2.2, wl + 3.2].map((v) => Math.min(v, dur - 0.5));
  const item = [Foto, Ponsel, Rambut];
  const pos: [number, number, number][] = vertical ? [[780, 250, 0.58], [1100, 250, 0.62], [940, 660, 0.58]] : [[400, 400, 1.4], [1520, 400, 1.4], [960, 250, 1.2]];
  const hx = 940, hy = vertical ? 465 : 760;
  return <Senja t={t} cam={cam} S={S}>
    <path d={`M-200 ${vertical ? 205 : 300}Q960 ${vertical ? 270 : 150} 2120 ${vertical ? 205 : 320}`} stroke="#f6d6a0" strokeWidth={6} fill="none" opacity={vertical ? 0 : 0.6} />
    {item.map((C, i) => { const muncul = seg(t, 0.1 + i * 0.45, 0.55 + i * 0.45, Easing.out(Easing.back(1.5))), pergi = seg(t, mulai[i], mulai[i] + 0.8), [x, y, s] = pos[i];
      return muncul <= 0 ? null : <g key={i} opacity={Math.min(1, muncul) * (1 - 0.82 * pergi)} transform={`translate(0 ${f((1 - muncul) * 90 - pergi * 46)})`}><C x={x} y={y + Math.sin(t * 1.3 + i * 2) * 6} s={s} /></g>; })}
    {/* cahaya jantung yang tinggal */}
    <Cahaya x={hx} y={hy} r={(vertical ? 260 : 330) + 70 * p} c="#ff6a5a" o={0.8} />
    <g transform={`translate(${hx} ${hy}) scale(${f((vertical ? 2.4 : 3.1) * (1 + 0.12 * p))})`}><path d="M0 38C-58 6 -56 -46 -22 -46C-8 -46 0 -34 0 -25C0 -34 8 -46 22 -46C56 -46 58 6 0 38Z" fill="#e8445e" /><path d="M0 38C-58 6 -56 -46 -22 -46C-40 -34 -44 0 0 38Z" fill="#a8244a" /><path d="M20 -38C34 -38 42 -28 42 -16C36 -26 28 -30 18 -30Z" fill="#ffd0b8" /></g>
  </Senja>;
};

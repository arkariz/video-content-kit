// Identitas Microcosm (T07), keputusan kreator 2026-12-03: konsep A (maskot aksolotl), foto profil B (satu sel menyala).
// Putaran 3: kekayaan mengikuti contoh kreator (banner dan profil T02 v3): langit berpita, dunia dengan tengara,
// satu jalur yang melintas, titik merah menyala bersinar, latar depan pembingkai. Cahaya dari kiri atas. Skala distilisasi.
// Profil: render tegak, potong persegi tengah (terlihat: lingkaran r=304 di (960,540)). Banner: 16:9; area aman x 380..1540, y 381..699.
import React from "react";
import { defineShots, Frame, R } from "@r3";
import { Tones } from "@r3/art";
import { Aksolotl, L, circ, line, oval } from "@r3/cast/T07";
import { Arcs, BIRU, Confetti, CREAM, Darah, Epitel, Glow, Jaringan, Kapiler, Keping, LEAFY, Lobes, Mito, Pulau, Putih, Rays, Saraf, Sel, Serat, Shade, Spark, TEAL, VIOL, WALL, rr } from "./dunia";

const REDUP: Tones = ["#2c1460", "#42207c", "#5e349c", "#9a6cd0"];
const REDUP2: Tones = ["#221058", "#2e1870", "#40248a", "#6244ac"];

/* ============================== PROFIL ============================== */
const JALUR = "M520 662H752L862 540H1060L1170 420H1400";
/** P1: sel menyala besar di atas dunia bulat, kapiler menembusnya */
const P1: React.FC = () => (
  <Frame vignette={0.2}>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#170f58" />
    <circle cx={960} cy={540} r={300} fill="#22146e" /><circle cx={960} cy={540} r={262} fill="#31198a" />
    <Arcs cx={960} cy={540} r0={226} n={6} c={["#6a5cff", "#c05cf0", "#3ed6c4"]} />
    <Glow x={960} y={540} r={330} c="#ff70a0" o={0.5} />
    <Shade d={circ(960, 540, 212)} tones={BIRU} L={L} s={[10, 44, 15]}>
      <Jaringan x={858} y={404} s={0.86} tones={LEAFY} seed={2} /><Jaringan x={1104} y={420} s={0.8} tones={LEAFY} seed={4} />
      <Jaringan x={884} y={680} s={0.9} tones={LEAFY} seed={6} /><Jaringan x={1118} y={650} s={0.72} tones={LEAFY} seed={8} />
      <Confetti n={60} seed={4} box={[760, 340, 400, 400]} c="#141a6e" s={6} o={0.55} />
    </Shade>
    {line("M778 500A188 188 0 0 1 912 360", "#e8fdff", 14, 0.9)}{line("M766 546A194 194 0 0 1 767 530", "#e8fdff", 14, 0.9)}
    <circle cx={960} cy={540} r={226} fill="none" stroke="#8ff4ff" strokeWidth={6} opacity={0.4} />
    <Kapiler d={JALUR} w={74} />
    <Darah x={750} y={660} r={34} rot={-34} /><Darah x={1176} y={420} r={34} rot={-34} />
    <circle cx={970} cy={556} r={142} fill="#0a0640" opacity={0.35} />
    <Glow x={960} y={540} r={220} c="#ff9a70" o={0.8} />
    <g transform="translate(960 540)"><Sel r={132} /></g>
    <Rays x={960} y={540} r0={160} r1={208} w={15} />
    <Keping x={800} y={470} s={0.8} rot={20} /><Keping x={1128} y={640} s={0.95} rot={-30} />
    <Spark x={756} y={352} r={24} /><Spark x={1150} y={724} r={26} /><Spark x={1196} y={318} r={13} c="#8ff4ff" />
    <Confetti n={34} seed={90} box={[680, 260, 560, 560]} c="#c8c0ff" s={3} o={0.65} />
  </Frame>);
/** P2: satu sel menyala di antara kerumunan redup berlapis (konsep B) */
const P2: React.FC = () => (
  <Frame vignette={0.18}>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#150c50" />
    {([[304, "#22106a"], [262, "#34147e"], [220, "#4c1a8a"], [180, "#702092"], [142, "#a02c8c"]] as [number, string][]).map(([r, c], i) => <path key={r} d={circ(960 + i * 3, 540 - i * 3, r)} fill={c} />)}
    <Arcs cx={960} cy={540} r0={194} n={8} c={["#ff8ab0", "#8a6cff", "#3ed6c4"]} w={4} />
    {/* kerumunan jauh, kecil dan pucat ke warna latar */}
    {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.2, r = 292 + R(i, 2) * 26; return <Darah key={i} x={960 + Math.cos(a) * r} y={540 + Math.sin(a) * r} r={24 + R(i, 3) * 12} rot={R(i, 4) * 180} sy={0.6 + R(i, 5) * 0.3} tones={REDUP2} rinci={false} />; })}
    {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2 - 0.55, r = 214 + R(i, 7) * 22; return <Darah key={i} x={960 + Math.cos(a) * r} y={540 + Math.sin(a) * r} r={44 + R(i, 8) * 16} rot={R(i, 9) * 180} sy={0.64 + R(i, 10) * 0.28} tones={REDUP} />; })}
    <Glow x={960} y={540} r={290} c="#ff8a70" o={0.9} />
    <circle cx={974} cy={566} r={140} fill="#0a0640" opacity={0.35} />
    <g transform="translate(960 548)"><Sel r={142} /></g>
    <Rays x={960} y={548} r0={172} r1={224} w={16} />
    <Keping x={764} y={632} s={0.8} rot={24} /><Keping x={1156} y={460} s={0.7} rot={-40} />
    <Spark x={782} y={396} r={28} /><Spark x={1146} y={694} r={24} /><Spark x={1060} y={780} r={13} c="#8ff4ff" />
    <Confetti n={40} seed={21} box={[680, 260, 560, 560]} c="#e0c8ff" s={3} o={0.7} />
  </Frame>);
/** P3: sel menyala dilihat di rongga pembuluh (potongan melintang) */
const P3: React.FC = () => (
  <Frame vignette={0.2}>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#10285c" />
    <circle cx={960} cy={540} r={310} fill="#173a74" />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <Jaringan key={i} x={960 + Math.cos(a) * 298} y={540 + Math.sin(a) * 298} s={0.64} tones={i % 2 ? LEAFY : VIOL} seed={i + 1} />; })}
    <Shade d={circ(960, 540, 234)} tones={WALL} L={L} s={[8, 30, 12]} />
    {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.5; return <g key={i} transform={`translate(${960 + Math.cos(a) * 214} ${540 + Math.sin(a) * 214}) rotate(${(a * 180) / Math.PI + 90})`}><Shade d={oval(0, 0, 30, 11)} tones={VIOL} L={L} s={[2, 5, 3]} /></g>; })}
    <circle cx={960} cy={540} r={196} fill="#7a1458" /><circle cx={966} cy={548} r={180} fill="#4a0c4c" />
    <Arcs cx={960} cy={540} r0={140} n={3} c={["#c8487c", "#ff8ab0"]} w={5} />
    <Darah x={846} y={430} r={42} rot={30} tones={REDUP} rinci={false} /><Darah x={1086} y={640} r={48} rot={-50} tones={REDUP} rinci={false} />
    <Glow x={960} y={548} r={200} c="#ff9a70" o={0.85} />
    <g transform="translate(952 556)"><Sel r={118} /></g>
    <Rays x={952} y={556} r0={140} r1={176} w={13} />
    <Keping x={838} y={648} s={0.85} rot={18} /><Keping x={1096} y={448} s={0.72} rot={-24} />
    <Spark x={760} y={340} r={22} /><Spark x={1168} y={736} r={22} c="#8ff4ff" />
  </Frame>);

/* ============================== BANNER ============================== */
type Tema = { bg: string[]; awan: Tones; fluida: string[]; jauh: [string, string]; bintik: string; sinar: string; serat: string };
const SENJA: Tema = { bg: ["#150c50", "#24116a", "#3a1782", "#5a1f94", "#84289a", "#b83492", "#e84c80", "#ff7c6a"], awan: ["#38167c", "#46188a", "#7a2c9c", "#e0607c"], fluida: ["#3a6cc8", "#2a4cac", "#222f88", "#181c66"], jauh: ["#7a248c", "#4e1878"], bintik: "#d8c8ff", sinar: "#ffc07a", serat: "#b8c8ff" };
const LAGUN: Tema = { bg: ["#0a2468", "#0e387e", "#125092", "#186ca4", "#228cb2", "#38acbc", "#68c8c0", "#a8e4c0"], awan: ["#14609a", "#1c74a8", "#38a4bc", "#c8f4e0"], fluida: ["#7a44ac", "#5c3094", "#42207a", "#2a145c"], jauh: ["#2878a0", "#185480"], bintik: "#e0fff4", sinar: "#fff0b0", serat: "#e0c8ff" };
const RUTE = "M-80 650H190L250 612H690L760 646H1240L1310 600H1660L1720 644H2000";

const Judul: React.FC<{ x: number; y: number; s: number; w: number; c: string; d: string; children: string }> = ({ x, y, s, w, c, d, children }) => {
  const p = { x, textAnchor: "middle" as const, fontFamily: "'Arial Black','Helvetica Neue',sans-serif", fontWeight: 900, fontSize: s, textLength: w, lengthAdjust: "spacingAndGlyphs" as const };
  return <g>{Array.from({ length: Math.round(s * 0.09) }, (_, i) => <text key={i} {...p} y={y + Math.round(s * 0.09) - i} fill={d}>{children}</text>)}<text {...p} y={y} fill={c}>{children}</text></g>; };
/** gugus gelembung jauh (padanan awan) */
const Gumpal: React.FC<{ x: number; y: number; s: number; t: Tones }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shade d="M-150 20C-170 -8 -128 -30 -100 -20C-100 -64 -42 -80 -16 -48C4 -92 80 -80 80 -34C112 -50 154 -24 138 2C170 6 164 30 130 30H-124C-140 30 -148 28 -150 20Z" tones={t} L={L} s={[4, 16, 8]}><Confetti n={14} seed={Math.round(x)} box={[-110, -44, 220, 66]} c={t[0]} s={8} o={0.8} /></Shade></g>);

const Banner: React.FC<{ k: Tema }> = ({ k }) => (
  <Frame vignette={0.28}>
    <rect x={-200} y={-200} width={2320} height={1480} fill={k.bg[0]} />
    {k.bg.slice(1).map((c, i) => { const y = 150 + i * 66, a = 26 - i * 2; return <path key={i} d={`M-200 ${y + a}C120 ${y - a} 330 ${y + a * 1.6} 640 ${y + 6}S1110 ${y - a * 1.5} 1400 ${y + a * 0.4}S1860 ${y + a} 2120 ${y - a}V900H-200Z`} fill={c} />; })}
    <Confetti n={140} seed={12} box={[-40, -20, 2000, 380]} c={k.bintik} s={3.4} o={0.7} />
    <Spark x={236} y={236} r={22} /><Spark x={1668} y={152} r={28} /><Spark x={1206} y={288} r={14} />
    <Glow x={1000} y={560} r={680} c={k.sinar} o={0.4} />
    <Gumpal x={190} y={372} s={1.0} t={k.awan} /><Gumpal x={1735} y={296} s={0.86} t={k.awan} /><Gumpal x={610} y={236} s={0.46} t={k.awan} /><Gumpal x={1420} y={212} s={0.36} t={k.awan} />
    {/* sel jauh melayang, pucat */}
    {([[420, 150, 30], [860, 120, 22], [1060, 250, 17], [1560, 330, 24], [330, 300, 18], [1880, 110, 34], [60, 130, 38], [760, 330, 14]] as number[][]).map(([x, y, r], i) => <Darah key={i} x={x} y={y} r={r} rot={R(i, 4) * 180} sy={0.6 + R(i, 5) * 0.3} tones={REDUP} rinci={false} />)}
    <Keping x={520} y={318} s={0.55} rot={20} /><Keping x={566} y={346} s={0.4} rot={-30} /><Keping x={1330} y={330} s={0.5} rot={50} /><Keping x={1372} y={302} s={0.36} /><Keping x={1408} y={338} s={0.42} rot={-60} />
    {/* lipatan jaringan di cakrawala */}
    <path d="M-200 628Q-60 520 40 560Q96 494 170 552Q260 530 330 600Q430 560 540 632ZM1370 632Q1450 556 1520 590Q1590 500 1660 566Q1730 520 1790 570Q1900 500 2120 620Z" fill={k.jauh[0]} />
    <path d="M500 632Q590 592 650 612Q720 576 810 632ZM1090 632Q1190 590 1240 610Q1300 586 1390 632Z" fill={k.jauh[1]} />
    {/* cairan jaringan berpita */}
    {k.fluida.map((c, i) => { const y = [612, 690, 806, 940][i]; return <path key={i} d={`M-200 ${y + 24}Q960 ${y - 40 + i * 10} 2120 ${y + 24}V1300H-200Z`} fill={c} />; })}
    {line("M-100 628Q960 565 2020 628", "#e8dcff", 5, 0.7, "190 34 26 34")}
    <Serat n={80} seed={3} y={620} h={430} c={k.serat} />
    {/* tengara kiri (sel saraf) dan kanan (epitel) */}
    <Pulau x={150} y={578} s={0.94} seed={3}><Saraf x={-6} y={-6} s={0.98} /><Jaringan x={-128} y={4} s={0.38} tones={VIOL} seed={5} /><Lobes x={140} y={22} s={0.48} /></Pulau>
    <Pulau x={1766} y={564} s={0.96} seed={8}><g transform="translate(10 -4)"><Epitel /></g><Jaringan x={-150} y={2} s={0.4} tones={LEAFY} seed={9} /></Pulau>
    {/* kehidupan di depan: pulau sel, sel darah putih, mitokondria */}
    <Pulau x={585} y={872} s={0.66} seed={15}><Jaringan x={-56} y={-34} s={0.92} seed={11} /><Jaringan x={74} y={-12} s={0.62} tones={VIOL} seed={13} /></Pulau>
    <Pulau x={1392} y={884} s={0.58} seed={22}><Mito x={-70} y={-28} s={1.5} rot={-20} /><Mito x={40} y={-12} s={1.25} rot={24} /><Lobes x={140} y={12} s={0.45} /></Pulau>
    <Putih x={975} y={846} s={0.76} />
    <Jaringan x={1130} y={772} s={0.3} tones={VIOL} seed={17} /><Darah x={780} y={780} r={24} rot={30} /><Darah x={1560} y={786} r={20} rot={-20} /><Mito x={430} y={760} s={0.7} rot={14} />
    {line("M808 892h54M780 920h40", k.serat, 9, 0.8)}
    <Putih x={306} y={912} s={0.4} />
    <Darah x={1712} y={862} r={46} rot={26} /><Darah x={1786} y={912} r={30} rot={-40} />
    <Keping x={1168} y={950} s={0.9} rot={18} /><Keping x={1214} y={918} s={0.62} rot={-35} /><Keping x={796} y={972} s={0.7} rot={60} />
    {/* kapiler melintas dengan iring-iringan sel */}
    <Kapiler d={RUTE} w={64} />
    {[40, 122, 330, 420, 510, 598].map((x, i) => <Darah key={x} x={x} y={x < 190 ? 650 : 612} r={23} rot={-16 + (i % 3) * 14} sy={0.78} />)}
    <Darah x={800} y={646} r={22} rot={20} /><Darah x={884} y={648} r={20} rot={-30} />
    <Darah x={1400} y={600} r={23} rot={-6} /><Darah x={1490} y={601} r={22} rot={34} /><Darah x={1588} y={600} r={23} rot={-24} /><Darah x={1840} y={644} r={22} rot={12} />
    <Keping x={705} y={624} s={0.5} /><Keping x={1236} y={634} s={0.45} rot={40} />
    {/* sel yang sedang dibahas: menyala */}
    <Glow x={1090} y={642} r={180} c="#ff9a70" o={0.85} />
    <g transform="translate(1090 642)"><circle cx={7} cy={13} r={46} fill="#0a0640" opacity={0.35} /><Sel r={46} /></g>
    <Rays x={1090} y={642} r0={59} r1={80} w={8} />
    {/* maskot di atas kapiler */}
    <Aksolotl x={564} y={591} s={0.58} expr="happy" prop="kaca" flip />
    <Judul x={1112} y={473} s={122} w={776} c="#ffffff" d="#2c0c6a">MICROCOSM</Judul>
    <path d={rr(737, 495, 750, 56, 28)} fill="#230a5c" opacity={0.92} />
    <text x={1112} y={537} textAnchor="middle" fontFamily="'Arial Black','Helvetica Neue',sans-serif" fontWeight={900} fontSize={38} textLength={680} lengthAdjust="spacingAndGlyphs" fill="#ffe24a">EVERY CELL IN YOUR BODY</text>
    {/* latar depan pembingkai */}
    <Lobes x={-10} y={1110} s={2.5} tones={["#0a0a3c", "#10185a", "#1c2c78", "#4a5cc8"]} seed={5} /><Lobes x={1950} y={1106} s={2.8} tones={["#0a0a3c", "#10185a", "#1c2c78", "#4a5cc8"]} seed={9} />
    <Saraf x={104} y={1150} s={1.25} /><g transform="translate(1850 1160) scale(-1.15 1.15)"><Saraf x={0} y={0} s={1} /></g>
  </Frame>);
const B1: React.FC = () => <Banner k={SENJA} />;
const B2: React.FC = () => <Banner k={LAGUN} />;

const still = { drift: false as const };
export default defineShots({ p1: [P1, still], p2: [P2, still], p3: [P3, still], b1: [B1, still], b2: [B2, still] });

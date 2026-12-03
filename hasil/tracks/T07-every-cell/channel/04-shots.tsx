// Identitas Microcosm (T07), keputusan kreator 2026-12-03: konsep A (maskot aksolotl), foto profil B (satu sel menyala).
// Rendering datar bertingkat R3 (STYLE.md T1-T2). Cahaya dari kiri atas. Skala gambar distilisasi, bukan ukuran nyata.
// Profil: render tegak, potong persegi tengah (terlihat: lingkaran r=304 di (960,540)). Banner: 16:9; area aman x 380..1540, y 381..699.
import React from "react";
import { defineShots, Frame, R } from "@r3";
import { Shade, Tones, useSid, rr } from "@r3/art";
import { Axo, L, Lensa, Sel, TEAL, circ, line, oval } from "./Aksolotl";

const REDUP: Tones = ["#2c1448", "#3e2060", "#553078", "#744c98"];
const REDUP2: Tones = ["#24103e", "#301850", "#402464", "#583a7e"];

const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.6 }) => { const id = useSid(); return (
  <g><defs><radialGradient id={`g${id}`}><stop offset={0} stopColor={c} stopOpacity={o} /><stop offset={0.5} stopColor={c} stopOpacity={o * 0.35} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#g${id})`} /></g>); };
const Spark: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = "#fff1d6" }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} opacity={0.14} /><path d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`} fill={c} /></g>);
const Bintik: React.FC<{ n: number; seed: number; box: [number, number, number, number]; c: string; s: number; o?: number }> = ({ n, seed, box: [x, y, w, h], c, s, o = 0.5 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={x + R(seed + i, 2) * w} cy={y + R(seed + i, 3) * h} r={s * (0.35 + R(seed + i, 4))} fill={c} />)}</g>);
/** latar: cincin datar bertingkat */
const Latar: React.FC<{ x: number; y: number; r: number; c: string[] }> = ({ x, y, r, c }) => (
  <g><rect x={-200} y={-200} width={2320} height={1480} fill={c[0]} />{c.slice(1).map((k, i) => <circle key={k} cx={x} cy={y} r={r * (1 - i / c.length)} fill={k} />)}</g>);
type Titik = [number, number, number, number];
const Kerumunan: React.FC<{ at: Titik[]; tones?: Tones }> = ({ at, tones = REDUP }) => (
  <g>{at.map(([x, y, r, rot], i) => <g key={i} transform={`translate(${x} ${y})`}><Sel r={r} tones={tones} rinci={false} rot={rot} sy={0.72 + R(i, 7) * 0.22} /></g>)}</g>);

/* ============================== PROFIL (konsep B) ============================== */
const PLUM = ["#180828", "#200c36", "#2a1240", "#38184e", "#4c1e58"];
/** P1: satu sel besar, paling jelas di ukuran kecil */
const P1: React.FC = () => (
  <Frame vignette={0.2}>
    <Latar x={960} y={540} r={470} c={PLUM} />
    <Kerumunan tones={REDUP2} at={[[700, 340, 74, 20], [1224, 330, 66, -40], [692, 752, 62, -10], [1232, 742, 78, 34]]} />
    <Glow x={960} y={540} r={360} c="#ff6b6b" o={0.75} />
    <g transform="translate(960 540)"><Sel r={212} /></g>
    <Spark x={1150} y={362} r={30} /><Spark x={760} y={690} r={18} c="#3ed6c4" />
  </Frame>);
/** P2: satu sel menyala di antara kerumunan redup */
const P2: React.FC = () => (
  <Frame vignette={0.2}>
    <Latar x={960} y={540} r={450} c={PLUM} />
    <Kerumunan tones={REDUP2} at={[[748, 372, 50, 40], [1176, 366, 54, -20], [1200, 700, 48, 60], [736, 716, 56, -50], [960, 250, 46, 10]]} />
    <Kerumunan at={[[960, 322, 84, -30], [1168, 478, 88, 24], [1074, 744, 86, -52], [830, 758, 80, 16], [736, 548, 90, 48], [794, 366, 62, -8], [1130, 640, 40, 0]]} />
    <Glow x={960} y={540} r={300} c="#ff6b6b" o={0.85} />
    <g transform="translate(960 540)"><Sel r={142} /></g>
    <Spark x={1096} y={420} r={26} />
  </Frame>);
/** P3: sel di dalam lingkar toska (cincin penanda "yang ini") */
const P3: React.FC = () => (
  <Frame vignette={0.18}>
    <Latar x={960} y={540} r={460} c={PLUM} />
    <Kerumunan tones={REDUP2} at={[[716, 378, 78, 20], [1208, 396, 70, -40], [726, 726, 66, -10], [1200, 716, 82, 34], [960, 232, 54, 0], [960, 850, 54, 30]]} />
    <circle cx={960} cy={540} r={236} fill="#14062a" />
    <Glow x={960} y={540} r={250} c="#ff6b6b" o={0.8} />
    <circle cx={960} cy={540} r={238} fill="none" stroke={TEAL[1]} strokeWidth={30} /><circle cx={956} cy={535} r={238} fill="none" stroke={TEAL[2]} strokeWidth={17} />
    {line("M772 480A200 200 0 0 1 900 352", "#e8fffa", 10)}
    <g transform="translate(960 540)"><Sel r={160} /></g>
  </Frame>);

/* ============================== BANNER (konsep A: aksolotl) ============================== */
type Tema = { bg: string[]; jauh: Tones; dekat: Tones; judul: [string, string]; pita: [string, string]; serat: string; glow: string };
const MALAM: Tema = { bg: ["#180828", "#200c36", "#2a1240", "#341650", "#421c5c"], jauh: REDUP2, dekat: REDUP, judul: ["#fff1d6", "#12051f"], pita: ["#12051f", "#3ed6c4"], serat: "#6a3c8c", glow: "#ff6b6b" };
const LAGUN: Tema = { bg: ["#082838", "#0c3a4c", "#12505e", "#1a6870", "#268282"], jauh: ["#0c3448", "#10445a", "#18586c", "#2c7884"], dekat: ["#143050", "#1e4468", "#2c5c80", "#4a82a0"], judul: ["#fff1d6", "#052028"], pita: ["#2a1240", "#ffd9a0"], serat: "#58b8ac", glow: "#ffb070" };

const Judul: React.FC<{ x: number; y: number; s: number; w: number; c: string; d: string; children: string }> = ({ x, y, s, w, c, d, children }) => {
  const p = { x, textAnchor: "middle" as const, fontFamily: "'Arial Black','Helvetica Neue',sans-serif", fontWeight: 900, fontSize: s, textLength: w, lengthAdjust: "spacingAndGlyphs" as const };
  return <g>{Array.from({ length: Math.round(s * 0.08) }, (_, i) => <text key={i} {...p} y={y + Math.round(s * 0.08) - i} fill={d}>{children}</text>)}<text {...p} y={y} fill={c}>{children}</text></g>; };

const Banner: React.FC<{ k: Tema }> = ({ k }) => (
  <Frame vignette={0.3}>
    <Latar x={960} y={540} r={1150} c={k.bg} />
    <Bintik n={150} seed={31} box={[-40, -40, 2000, 1160]} c={k.serat} s={4} o={0.55} />
    <Kerumunan tones={k.jauh} at={[[90, 150, 70, 30], [330, 270, 46, -20], [600, 140, 62, 50], [860, 250, 38, 0], [1110, 130, 54, -40], [1390, 260, 44, 20], [1640, 120, 74, -10], [1850, 300, 50, 60], [250, 900, 58, -30], [620, 830, 40, 15], [980, 940, 66, -45], [1360, 830, 46, 35], [1720, 940, 60, -5]]} />
    {/* serat jaringan latar */}
    {line("M-80 330C260 250 520 360 860 320S1500 230 2000 330", k.serat, 8, 0.35)}{line("M-80 790C300 860 640 740 1000 800S1640 870 2000 760", k.serat, 8, 0.35)}
    <Kerumunan tones={k.dekat} at={[[110, 520, 150, 24], [30, 860, 120, -34], [1800, 640, 130, -22], [1900, 900, 96, 40], [330, 108, 84, -48], [1500, 960, 104, 12]]} />
    {/* sel protagonis dan aksolotl di area aman */}
    <Glow x={1420} y={540} r={290} c={k.glow} o={0.65} />
    <g transform="translate(1432 540)"><Sel r={126} /></g>
    <Spark x={1530} y={430} r={24} /><Spark x={1316} y={650} r={15} c="#3ed6c4" />
    <Axo x={560} y={690} s={0.77} expr="senang" prop="kaca" flip />
    <Judul x={1000} y={522} s={104} w={560} c={k.judul[0]} d={k.judul[1]}>MICROCOSM</Judul>
    <path d={rr(722, 552, 556, 62, 31)} fill={k.pita[0]} opacity={0.94} />
    <text x={1000} y={595} textAnchor="middle" fontFamily="'Arial Black','Helvetica Neue',sans-serif" fontWeight={900} fontSize={31} textLength={500} lengthAdjust="spacingAndGlyphs" fill={k.pita[1]}>EVERY CELL IN YOUR BODY</text>
    {/* latar depan: dua sel gelap sebagian keluar bingkai */}
    <g transform="translate(-60 1110)"><Sel r={230} tones={["#08020f", "#120620", "#1c0a30", "#341a4e"]} rinci={false} /></g>
    <g transform="translate(1990 40)"><Sel r={210} tones={["#08020f", "#120620", "#1c0a30", "#341a4e"]} rinci={false} rot={30} /></g>
  </Frame>);
const B1: React.FC = () => <Banner k={MALAM} />;
const B2: React.FC = () => <Banner k={LAGUN} />;

const still = { drift: false as const };
export default defineShots({ p1: [P1, still], p2: [P2, still], p3: [P3, still], b1: [B1, still], b2: [B2, still] });

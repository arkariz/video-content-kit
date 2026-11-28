// Tiga thumbnail A/B T01-005 (QRIS), gaya baru: rendering datar bertingkat (STYLE.md, T1-T13), satu subjek L1 besar di kanan,
// lapisan kedalaman lewat geser warna, cahaya sebagai bentuk, bingkai latar depan. Teks judul ditambahkan komposisi Thumbnail
// di kiri atas (x < 1400, y < 620), jadi subjek utama berada di kanan.
import React from "react";
import { defineShots, Frame, R, SANS } from "@r3";
import { Cloud, FarCity, Shade, Tree, rr } from "@r3/art";
import { BananaLeaf, Bowl, Gate, Palm, Pot, Shop, Steam } from "../parts/warung";
import { BLUE, CORAL, CREAM, DARK, GOLD, GREEN, Glow2, LR, Owner, P, Phone, QrGrid, ScanFrame, Sticker, Tick, WOOD, You, line, circ } from "../parts/kit";
import { Coin, Cross, PURPLE, Tourist } from "../parts/benda";
import { Peli } from "@r3/cast/T01";

const Back: React.FC<{ id: string; stops: string[] }> = ({ id, stops }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map((c, i) => <stop key={i} offset={i / (stops.length - 1)} stopColor={c} />)}</linearGradient></defs><rect x={-600} y={-700} width={3200} height={2600} fill={`url(#${id})`} /></g>
);
const Rays: React.FC<{ cx: number; cy: number; c?: string; o?: number }> = ({ cx, cy, c = "#ffe2a0", o = 0.13 }) => (
  <g>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${cx} ${cy}L${cx + Math.cos(i * 0.4488) * 2200} ${cy + Math.sin(i * 0.4488) * 2200}L${cx + Math.cos(i * 0.4488 + 0.14) * 2200} ${cy + Math.sin(i * 0.4488 + 0.14) * 2200}Z`} fill={c} opacity={o} />)}</g>
);
const Dots: React.FC<{ n: number; seed: number; h?: number }> = ({ n, seed, h = 640 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={R(seed + i, 2) * 2100 - 90} cy={R(seed + i, 3) * h} r={2 + R(seed + i, 4) * 5} fill={["#cfe0ff", "#ff9ad0", "#8ff0ff", "#fff0a0"][i % 4]} opacity={0.75} />)}</g>
);
const Sparks: React.FC<{ at: [number, number, number][] }> = ({ at }) => (
  <>{at.map(([x, y, r], i) => <path key={i} d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`} fill="#fff6c8" />)}</>
);
const Tag: React.FC<{ x: number; y: number; text: string; s?: number; rot?: number }> = ({ x, y, text, s = 76, rot = -5 }) => {
  const w = text.length * s * 0.64 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Shade d={rr(-w / 2, -s * 0.8, w, s * 1.5, 30)} tones={GREEN} L={LR} s={[5, 14, 8]} />
      <text x={0} y={s * 0.31} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={s} fill="#fff">{text}</text>
    </g>
  );
};

/** A: satu stiker raksasa, ponsel banyak warna tersambung ke sana. */
const ThumbA: React.FC = () => {
  const cx = 1570, cy = 620;
  const phones: [number, number, number, number, typeof BLUE][] = [[170, 860, -24, 0.62, BLUE], [520, 930, -8, 0.66, CORAL], [880, 905, 12, 0.62, GREEN], [1170, 830, 28, 0.5, GOLD]];
  return (
    <Frame vignette={0.45}>
      <Back id="a5a" stops={["#170a52", "#4a1890", "#b0289a", "#ff5a62", "#ffb347"]} />
      <Rays cx={cx} cy={cy} /><Dots n={40} seed={3} h={520} />
      <Cloud x={1000} y={640} s={1.1} seed={5} base="#8a2c9c" lit="#ff9a68" shadow="#5a1c84" />
      <FarCity x0={-300} x1={2200} base={880} seed={9} fill="#7a2690" hi="#d8508c" t={2} lights={0.08} />
      {[[60, 330], [330, 250], [760, 300], [1040, 230], [1900, 380]].map(([x, h], i) => <Palm key={i} x={x} base={920} h={h} t={1} seed={i * 3} c="#4c1c74" />)}
      <path d="M-100 900Q600 840 1200 910Q1600 950 2020 880V1200H-100Z" fill="#35146a" />
      <Glow2 x={cx} y={cy} r={760} c="#ffd04a" o={0.9} />
      {phones.map(([x, y, r, s, c], i) => {
        const d = `M${x + 20} ${y - 190 * s}C${x + 120} ${y - 330} ${cx - 520 + i * 60} ${600 + i * 40} ${cx - 270} ${620 + i * 70}`;
        return <g key={i}>{line(d, "#241060", 30)}{line(d, c[2], 17)}{line(d, "#fff", 5, 0.7)}</g>;
      })}
      {phones.map(([x, y, r, s, c], i) => <Phone key={i} x={x} y={y} s={s} rot={r} body={c} bg="#3a2474" glow={c[3]} screen={<g><QrGrid x={-70} y={-70} size={140} /><ScanFrame x={0} y={0} w={170} p={1} /></g>} />)}
      <g transform={`rotate(4 ${cx} ${cy})`}><Sticker x={cx} y={1020} s={1.82} glow={0.5} /></g>
      <Sparks at={[[1230, 330, 46], [1860, 250, 64], [1880, 760, 36], [1290, 610, 26]]} />
      <BananaLeaf x={-90} y={1220} rot={30} s={0.75} t={1} /><BananaLeaf x={2040} y={1190} rot={-18} s={0.8} t={1} />
    </Frame>
  );
};

/** B: mangkuk mi raksasa dengan harga, pemilik warung senang, koin potongan nol. */
const ThumbB: React.FC = () => (
  <Frame vignette={0.45}>
    <Back id="a5b" stops={["#3a0c46", "#8a1c50", "#e0443c", "#ff8a2a", "#ffd04a"]} />
    <Rays cx={1480} cy={700} c="#fff0b0" o={0.16} />
    <Cloud x={1080} y={520} s={0.9} seed={11} base="#a42c62" lit="#ffb060" shadow="#74205c" />
    {[[80, 300], [300, 220], [960, 260], [1880, 360]].map(([x, h], i) => <Palm key={i} x={x} base={900} h={h} t={1} seed={i * 5} c="#6c1c54" />)}
    <path d="M-100 870Q700 820 1200 880Q1600 910 2020 850V1200H-100Z" fill="#58184c" />
    <Gate x={870} base={890} />
    <Glow2 x={1520} y={640} r={720} c="#fff08a" o={0.8} />
    <Owner x={1640} y={840} s={1.62} t={2} face="happy" look={-14} />
    <path d="M-100 872H2020L2020 1200H-100Z" fill="#d98a56" /><path d="M-100 872H2020V896H-100Z" fill="#f0a868" /><path d="M-100 1030H2020V1200H-100Z" fill="#6a3340" />
    <Pot x={190} y={940} t={2} />
    <g transform="translate(1130 1010)"><Glow2 x={0} y={-150} r={330} c="#fff4c0" o={0.65} /><Bowl x={0} y={0} s={3.15} noodles t={2} /></g>
    <Tag x={640} y={800} text="Rp50,000" s={92} />
    {[[430, 975], [560, 1000], [700, 982]].map(([x, y], i) => <Coin key={i} x={x} y={y} r={62} />)}
    <g transform="translate(1600 900) rotate(7)"><Sticker x={0} y={150} s={0.72} glow={0.35} /></g>
    <Sparks at={[[1240, 330, 40], [1870, 300, 58], [840, 690, 30], [1450, 760, 28]]} />
    <BananaLeaf x={-60} y={1220} rot={40} s={0.85} t={1} /><BananaLeaf x={2000} y={1160} rot={-34} s={0.9} t={1} />
  </Frame>
);

/** C: turis Thailand membayar stiker; baht menjadi rupiah lewat busur, dolar dicoret di bawah. */
const ThumbC: React.FC = () => {
  const arc = "M170 840C420 520 930 520 1150 820";
  return (
    <Frame vignette={0.45}>
      <Back id="a5c" stops={["#06083a", "#10207a", "#1a56b0", "#14a8b8", "#8ff0c0"]} />
      <Rays cx={1560} cy={620} c="#b8fff0" o={0.12} /><Dots n={90} seed={21} />
      <Cloud x={820} y={660} s={1} seed={4} base="#2a50a8" lit="#7ff0d8" shadow="#1c3488" />
      <FarCity x0={-300} x1={2200} base={860} seed={12} fill="#1c3c8c" hi="#38a8b0" t={2} lights={0.12} />
      {[[40, 260], [1180, 230], [1330, 300], [1900, 400]].map(([x, h], i) => <Palm key={i} x={x} base={920} h={h} t={1} seed={i * 7} c="#142a6c" />)}
      <path d="M-100 930Q600 850 1200 930Q1600 980 2020 900V1200H-100Z" fill="#121c5c" />
      <Glow2 x={1560} y={720} r={680} c="#7dffd0" o={0.7} />
      {line(arc, "#0a1450", 66)}{line(arc, "#7dffd0", 40)}{line(arc, "#fff", 12, 0.8)}
      <path d="M1098 816L1196 868L1198 756Z" fill="#7dffd0" stroke="#0a1450" strokeWidth={12} strokeLinejoin="round" />
      <Coin x={190} y={880} r={150} k="thb" /><Coin x={1150} y={915} r={150} />
      <g transform="translate(675 900)"><Coin x={0} y={0} r={140} k="usd" label={false} /><text x={0} y={62} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={180} fill="#fff" stroke="#0a1450" strokeWidth={26} paintOrder="stroke">$</text>{line("M-132 116L132 -116", "#0a1450", 40)}{line("M-132 116L132 -116", "#ff4a58", 22)}</g>
      <Tourist x={1540} y={1075} s={1.62} t={2} face="happy" look={-20} arm={[-108, -182]} />
      <Phone x={1352} y={752} s={0.64} rot={-16} body={CORAL} bg={P.cream} glow="#7dffb8" screen={<Tick x={0} y={0} r={78} p={1} />} />
      <g transform="rotate(5 1760 900)"><Sticker x={1755} y={1060} s={0.82} glow={0.4} /></g>
      <Sparks at={[[1360, 300, 44], [1860, 330, 60], [420, 640, 28], [930, 650, 34]]} />
      <BananaLeaf x={-60} y={1220} rot={42} s={0.8} t={1} /><BananaLeaf x={2060} y={1200} rot={-14} s={0.6} t={1} />
    </Frame>
  );
};

/** Contoh thumbnail dengan maskot Peli: kaget memindai stiker (varian gambar paket A, bukan pengganti yang disetujui). */
const ThumbPeli: React.FC = () => (
  <Frame vignette={0.45}>
    <Back id="a5p" stops={["#170a52", "#4a1890", "#b0289a", "#ff5a62", "#ffb347"]} />
    <Rays cx={620} cy={860} /><Dots n={40} seed={8} h={520} />
    <Cloud x={1050} y={560} s={1} seed={5} base="#8a2c9c" lit="#ff9a68" shadow="#5a1c84" />
    <FarCity x0={-300} x1={2200} base={880} seed={9} fill="#7a2690" hi="#d8508c" t={2} lights={0.08} />
    {[[80, 300], [940, 240], [1880, 380]].map(([x, h], i) => <Palm key={i} x={x} base={920} h={h} t={1} seed={i * 3} c="#4c1c74" />)}
    <path d="M-100 900Q600 840 1200 910Q1600 950 2020 880V1200H-100Z" fill="#35146a" />
    <Glow2 x={560} y={860} r={520} c="#ffd04a" o={0.85} /><Glow2 x={1580} y={640} r={640} c="#8ff0ff" o={0.5} />
    <Sticker x={520} y={1035} s={0.92} glow={0.7} />
    <ScanFrame x={520} y={822} w={230} p={1} />
    {line("M690 850C820 830 960 800 1180 830", "#241060", 34)}{line("M690 850C820 830 960 800 1180 830", "#ffd23f", 15)}
    <Peli x={1590} y={1025} s={1.52} t={3} flip expr="shock" hat="warung" prop="ponsel" />
    <Sparks at={[[260, 720, 34], [850, 680, 46], [1850, 250, 58], [1130, 600, 28]]} />
    <BananaLeaf x={-80} y={1220} rot={32} s={0.75} t={1} /><BananaLeaf x={2050} y={1200} rot={-16} s={0.7} t={1} />
  </Frame>
);

export default defineShots({ tA: [ThumbA], tB: [ThumbB], tC: [ThumbC], tP: [ThumbPeli] });
export const _unused = { Steam, Shop, Tree, DARK, CREAM, WOOD, PURPLE, You, circ };

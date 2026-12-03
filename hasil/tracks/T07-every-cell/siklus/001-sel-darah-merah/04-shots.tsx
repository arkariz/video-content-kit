// T07 siklus 001. Tahap kunci visual: thumbnail A/B, thumbnail Shorts, dan dua still hero (kv14, kv37).
// Adegan 43 scene BELUM ditulis. Klaim: C04, C17-C19, C28, C29, C36, C38, C44, C48 (01-riset-viral.md).
// Render: node hasil/tracks/T07-every-cell/siklus/001-sel-darah-merah/04-kunci-visual/render.mjs
import React from "react";
import { Blur, Frame, defineShots, shot, useShot } from "@r3";
import { Arus, Balok, Bibir, Busur, KORAL, Kilau, Latar, LIMPA, Makrofag, Massa, Pendar, SelJauh, SelLontar, SelTerobos, Serat, Sinar, Sinus, TOSKA, gumpal, redup, tirus } from "./parts/dunia";

const KIRI_BAWAH = "M-420 700C-220 640 -40 690 90 760C250 760 330 850 330 930C470 950 600 1060 640 1300L-420 1300Z";
const KANAN_ATAS = "M1500 -420C1480 -150 1580 -30 1690 20C1660 150 1760 250 1860 250C1880 380 2040 430 2320 400L2320 -420Z";

const Populasi: React.FC<{ t: number; daftar: number[][] }> = ({ t, daftar }) => (
  <g>{daftar.map(([x, y, r, k, w], i) => <SelJauh key={i} x={x} y={y} r={r} k={k} seed={i * 13 + 5} t={t} tones={w ? TOSKA : KORAL} />)}</g>);

/** Pelontaran inti (C18). Satu karya untuk thumbnail A dan B (hanya kata yang beda) dan still hero s14. */
const Lontar: React.FC<{ mata: boolean; teks: boolean }> = ({ mata, teks }) => {
  const { t, vertical } = useShot();
  const h = vertical ? { x: 1010, y: 550, r: 190, arah: 108 } : teks ? { x: 1405, y: 700, r: 318, arah: 168 } : { x: 1180, y: 500, r: 310, arah: 158 };
  return (
    <Frame vignette={0.75}>
      <Latar />
      <Pendar x={h.x} y={h.y} r={1050} c="#6a1fa8" o={0.75} />
      <Sinar x={h.x} y={h.y} t={t} c="#c15cff" o={teks ? 0.1 : 0.05} />
      <Busur x={h.x} y={h.y} r0={h.r * 1.4} n={teks ? 9 : 3} t={t} c={["#ff5fb0", "#7b5cff", "#59e8ff"]} o={teks ? 0.55 : 0.28} />
      {!teks && <g>
        {/* sumsum merah di antara balok tulang spons (C43): jauh redup, tengah lebih jelas */}
        <Blur b={6}><Balok d="M-100 150C220 90 380 260 640 170S900 -60 1010 -140" w={92} k={0.62} seed={2} /><Balok d="M1120 1200C1180 990 1420 950 1600 860S1790 640 2060 640" w={104} k={0.6} seed={4} /></Blur>
        <Sinus d="M-120 690C210 560 420 760 700 880S1200 1010 1420 1180" w={120} t={t} />
        <Balok d="M2080 130C1820 150 1760 330 1810 500S1990 780 1900 1180" w={190} k={0.12} seed={7} />
        <Balok d="M1815 400C1650 350 1560 190 1580 -140" w={110} k={0.3} seed={9} />
        {[[350, 560, 92, 0.34], [560, 175, 70, 0.46], [1640, 700, 84, 0.3], [1560, 170, 58, 0.5], [760, 960, 74, 0.4], [185, 385, 50, 0.56]].map(([x, y, r, k], i) => <SelJauh key={i} x={x} y={y} r={r} k={k} seed={i * 19 + 3} t={t} />)}
      </g>}
      {(teks || vertical) && <Populasi t={t} daftar={vertical
        ? [[790, 360, 52, 0.62, 0], [1235, 330, 40, 0.7, 1], [775, 790, 44, 0.66, 1], [1250, 900, 66, 0.55, 0], [860, 150, 26, 0.75, 0]]
        : [[640, 640, 46, 0.68, 0], [1840, 880, 78, 0.5, 0], [905, 1010, 62, 0.58, 1], [1840, 470, 44, 0.66, 1], [1150, 120, 34, 0.72, 0], [240, 600, 38, 0.74, 1], [760, 540, 22, 0.8, 0], [1020, 905, 27, 0.76, 0]]} />}
      {/* makrofag menunggu: besar, sebagian keluar bingkai, dua lengan melengkung ke arah inti (C38, C39) */}
      <Makrofag x={vertical ? 770 : teks ? -70 : 60} y={vertical ? 1070 : teks ? 720 : 360} r={vertical ? 125 : 285} t={t} k={0.26}
        lengan={[[-34, 1.9, 0.75], [34, 1.75, -0.8], [-80, 0.9, 0.5], [78, 0.8, -0.5], [6, 0.35, 0.3]]} />
      <Arus a={vertical ? [760, 1130] : [-120, 1060]} k={vertical ? [1060, 900] : [620, 1090]} b={[h.x, h.y]} n={520} seed={7} c={["#ff5fb0", "#ffa53c", "#ffd27a", "#7b5cff"]} lebar={vertical ? 130 : 190} t={t} s={6} />
      <Arus a={vertical ? [1300, 80] : [1980, 40]} k={vertical ? [1150, 330] : [1700, 220]} b={[h.x, h.y]} n={170} seed={31} c={["#59e8ff", "#8ff7c8"]} lebar={120} t={t} o={0.7} s={5} />
      <g transform={`translate(${h.x} ${h.y})`}><SelLontar r={h.r} e={0.86} arah={h.arah} t={t} mata={mata} /></g>
      {!vertical && <Massa d={KIRI_BAWAH} seed={3} t={t} sel={[[20, 900, 82, -18], [200, 1010, 66, 22], [430, 1085, 74, -8], [-160, 800, 70, 30]]} />}
      {!vertical && teks && <Massa d={KANAN_ATAS} seed={11} t={t} sel={[[1790, 70, 74, 24], [1905, 265, 66, -20], [1650, -60, 60, 8]]} />}
      {vertical && <Massa d="M600 920C690 900 760 960 790 1010C880 1010 930 1080 940 1200L560 1200Z" seed={5} t={t} sel={[[690, 1010, 56, -15], [830, 1100, 48, 20]]} />}
      {Array.from({ length: 16 }, (_, i) => <Kilau key={i} x={(vertical ? 720 : 40) + ((i * 397) % (vertical ? 580 : 1850))} y={60 + ((i * 233) % 940)} r={5 + ((i * 7) % 9)} o={0.35 + ((i * 3) % 5) / 12} />)}
    </Frame>
  );
};

/** Celah limpa (C28, C29, C44). */
const Celah: React.FC<{ mata: boolean; teks: boolean }> = ({ mata, teks }) => {
  const { t, vertical } = useShot();
  const c = vertical ? { x: 1050, y: 650, r: 150, gap: 62, w: 120 } : teks ? { x: 1260, y: 690, r: 265, gap: 106, w: 190 } : { x: 1150, y: 520, r: 290, gap: 112, w: 200 };
  return (
    <Frame vignette={0.8}>
      <Latar a="#0b020d" b="#2a0824" />
      <Pendar x={c.x + c.r * 1.7} y={c.y} r={860} c="#ff7a3c" o={0.8} />
      <Sinar x={c.x} y={c.y} t={t * 0.4} c="#ffb061" o={0.085} n={18} />
      <Serat seed={5} n={34} c="#4a0e34" w={11} o={0.75} />
      <Makrofag x={vertical ? 1255 : 1790} y={vertical ? 360 : 225} r={vertical ? 78 : 135} t={t} k={0.42} seed={8} />
      <Makrofag x={vertical ? 790 : 215} y={vertical ? 990 : 940} r={vertical ? 82 : 140} t={t} k={0.5} seed={19} />
      <g>{(vertical ? [[800, 380, 34, 0.6], [1240, 920, 44, 0.55]] : [[330, 330, 52, 0.62], [610, 905, 38, 0.7], [1760, 800, 60, 0.55], [840, 165, 28, 0.74]]).map(([x, y, r, k], i) => <SelJauh key={i} x={x} y={y} r={r} k={k} seed={i * 7 + 2} t={t} inti={false} />)}</g>
      <Arus a={vertical ? [700, 760] : [-100, 700]} k={[c.x - c.r * 2, c.y]} b={[c.x, c.y]} n={300} seed={17} c={["#ff5fb0", "#ffa53c", "#c03468"]} lebar={vertical ? 150 : 250} t={t * 2} s={6} />
      <g transform={`translate(${c.x} ${c.y})`}>
        <g transform={`translate(${c.w * 0.95} 0) scale(1.08 1)`} opacity={0.9}><Bibir gap={c.gap * 1.35} t={t + 2} lebar={c.w * 0.8} tinggi={1000} tones={redup(LIMPA, 0.5)} /></g>
        <Pendar x={c.w * 0.9} y={0} r={c.gap * 3.4} c="#ffe0a0" o={0.95} />
        <Pendar x={c.w * 0.7} y={0} r={c.gap * 1.2} c="#fff6dc" o={0.9} />
        <SelTerobos r={c.r} gap={c.gap} p={0.78} t={t} mata={mata} />
        <Bibir gap={c.gap} t={t} lebar={c.w * 0.82} tinggi={1000} polos />
        {/* jejak gerak: pita lengkung meruncing di belakang sel */}
        {[-1.05, -0.62, -0.1, 0.55, 1.02].map((k, i) => <g key={i} transform={`translate(${-c.r * (1.85 + (i % 2) * 0.25)} ${k * c.r * 0.82})`}><path d={tirus([-c.r * 0.7, k * c.r * 0.1], [-c.r * (1.35 + (i % 3) * 0.4), k * c.r * 0.34], c.r * (0.09 - (i % 3) * 0.018), 1)} fill={i % 2 ? "#ff7a8a" : "#ffc27a"} opacity={0.75 - (i % 3) * 0.14} /></g>)}
        {Array.from({ length: 12 }, (_, i) => <Kilau key={i} x={c.w * 0.5 + ((i * 53) % 360)} y={((i * 97) % 260) - 130} r={6 + (i % 4) * 4} o={0.55} />)}
      </g>
      <Blur b={10}><Serat seed={61} n={vertical ? 2 : 5} c="#12030f" w={34} box={vertical ? [640, 1010, 600, 90] : [-200, 1000, 2000, 150]} /></Blur>
      {vertical && <path d={gumpal(1360, 1080, 140, 110, 4, 0.2)} fill={redup(LIMPA, 0.4)[1]} />}
    </Frame>
  );
};

const A: React.FC = () => <Lontar mata teks />;
const AltTanpaMata: React.FC = () => <Lontar mata={false} teks />;
const Kv14: React.FC = () => <Lontar mata={false} teks={false} />;
const S1: React.FC = () => <Lontar mata teks />;
const S2: React.FC = () => <Celah mata teks />;
const Kv37: React.FC = () => <Celah mata={false} teks={false} />;

const satu = (C: React.FC, focus = 1010) => [shot(C, { labels: "own", drift: false, focus })];
export default defineShots({
  thumbA: satu(A), thumbB: satu(A), thumbAlt: satu(AltTanpaMata), kv14: satu(Kv14), kv37: satu(Kv37),
  thumbS1: satu(S1, 1010), thumbS2: satu(S2, 1010),
});

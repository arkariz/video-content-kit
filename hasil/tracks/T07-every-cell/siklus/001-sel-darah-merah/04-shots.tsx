// T07 siklus 001. Tahap kunci visual: thumbnail A/B, thumbnail Shorts, still hero s14 dan s37, dan versi berlabel.
// Adegan 43 scene di parts/bab1-4.tsx; Aturan: tiap benda di bingkai punya nama dan klaim (01-riset-viral.md):
// C04 cakram cekung, C13/C43 sumsum di tulang spons, C16/C38/C39 makrofag dan pulau sel muda, C17-C19 pelontaran inti,
// C26-C29 sel tua dan celah, C44 limpa, C55 dinding sinus (sel panjang sejajar bersimpai serat).
// Render: node hasil/tracks/T07-every-cell/siklus/001-sel-darah-merah/04-kunci-visual/render.mjs
import React from "react";
import { bab1 } from "./parts/bab1";
import { babA } from "./parts/babA";
import { babB } from "./parts/babB";
import { babCD } from "./parts/babCD";
import { babEF } from "./parts/babEF";
import { babGH } from "./parts/babGH";
import { bab2 } from "./parts/bab2";
import { bab3 } from "./parts/bab3";
import { bab4 } from "./parts/bab4";
import { Frame, R, defineShots, shot, useShot } from "@r3";
import { Hamparan, Keping, Limfosit, Megakariosit, PutihMuda } from "./parts/penghuni";
import type { V2 } from "@r3/art";
import { DARAH, DindingSinus, Eritrosit, GADING, Pembuluh, Penanda, SelMuda, SelTua, SeratPulpa as Serat, TulangSpons } from "./parts/biologi";
import { Arus } from "./parts/dunia";
import { Buram, Butir, Cahaya, Gelap, HeroLontar, Langit, MakrofagKaya, SelTerobosKaya, Tekstur, pudar } from "./parts/sinema";

/**
 * Sumsum merah: sel muda melontarkan intinya (C18). Di sekelilingnya tulang spons, pembuluh berisi sel darah merah,
 * dan makrofag dikelilingi sel muda. Satu karya untuk thumbnail A dan B (hanya kata yang beda) dan still s14.
 */
const Lontar: React.FC<{ teks: boolean; label?: boolean }> = ({ teks, label }) => {
  const { t, vertical } = useShot();
  const g = vertical ? { S: [945, 400] as V2, x: 1085, y: 560, r: 188, ix: 925, iy: 832 } : teks ? { S: [1010, 610] as V2, x: 1430, y: 690, r: 285, ix: 880, iy: 790 } : { S: [1000, 270] as V2, x: 1285, y: 480, r: 258, ix: 765, iy: 640 };
  const S = g.S;
  const jauh = pudar(GADING, "#6e2c66", 0.58);
  const tulang = pudar(GADING, "#5a2c78", 0.3);
  return (
    <Frame vignette={0.5}>
      <Langit S={S} t={t} kuat={0.65} />
      {/* paling jauh: sel sumsum berdesakan (C13, C43), lega di sekitar cahaya dan subjek */}
      <g opacity={teks ? 0.8 : 1}><Hamparan S={S} t={t} seed={5} n={vertical ? 90 : 200} box={vertical ? [640, -40, 640, 1160] : [-80, -60, 2080, 1200]} kosong={[[S[0], S[1], vertical ? 150 : 250], [g.x, g.y, g.r * 1.1], [g.ix, g.iy, g.r * 0.7]]} k={0.46} r={vertical ? [15, 32] : [20, 46]} /></g>
      {/* jauh: kisi tulang spons dan sel darah merah, pudar ke arah cahaya (C43) */}
      <g opacity={0.82}>
        <TulangSpons p={[[-80, 210], [300, 360], [520, -20], [900, -90]]} w0={96} w1={50} S={S} seed={31} w={jauh} pori={14} />
        <TulangSpons p={[[420, -80], [520, 200], [470, 420], [200, 560]]} w0={46} w1={70} S={S} seed={33} w={jauh} pori={10} />
        <TulangSpons p={[[1140, -80], [1250, 180], [1560, 150], [1720, 420]]} w0={58} w1={80} S={S} seed={35} w={jauh} pori={12} />
        <TulangSpons p={[[780, 1150], [960, 900], [1300, 900], [1700, 640]]} w0={70} w1={66} S={S} seed={37} w={jauh} pori={13} />
      </g>
      <g>{(vertical ? [[800, 300, 26, 0.2], [1230, 330, 30, 0.6], [790, 700, 22, 0.4]] : [[640, 200, 30, 0.2], [1620, 560, 34, 0.55], [1030, 110, 22, 0.75], [880, 930, 30, 0.35]]).map(([x, y, r, k], i) => <Eritrosit key={i} x={x} y={y} r={r} tilt={k} rot={i * 47} S={S} w={pudar(DARAH, "#8e2c58", 0.35)} t={t} seed={i * 5 + 3} />)}</g>
      <Cahaya x={S[0]} y={S[1]} r={vertical ? 230 : 440} c="#ffae2a" o={0.75} />
      <Cahaya x={S[0]} y={S[1]} r={vertical ? 90 : 170} c="#fff2c0" o={0.9} />
      <Gelap S={S} o={0.62} />
      {/* tulang spons depan: kisi balok saling tersambung membentuk rongga di kanan atas (tengara sumsum) */}
      {!vertical && <g>
        <TulangSpons p={[[1640, 110], [1600, 300], [1700, 430], [1860, 500]]} w0={66} w1={88} S={S} w={tulang} seed={14} pori={9} />
        <TulangSpons p={[[1780, 150], [1900, 250], [1960, 260], [2090, 230]]} w0={70} w1={96} S={S} w={tulang} seed={17} pori={7} />
        <TulangSpons p={[[1850, 720], [1960, 760], [2000, 840], [2100, 860]]} w0={72} w1={100} S={S} w={tulang} seed={19} pori={6} />
        {teks && <TulangSpons p={[[1230, -90], [1330, 70], [1480, 40], [1560, 120]]} w0={80} w1={74} S={S} w={tulang} seed={23} pori={8} />}
      </g>}
      {vertical && <TulangSpons p={[[1170, 120], [1190, 280], [1260, 330], [1420, 300]]} w0={58} w1={80} S={S} w={tulang} seed={14} pori={7} />}
      <TulangSpons p={vertical ? [[1110, -90], [1180, 120], [1320, 150], [1420, 430]] : [[1370, -170], [1530, 190], [1850, 110], [2080, 560]]} w0={vertical ? 105 : 170} w1={vertical ? 100 : 190} S={S} w={tulang} seed={4} pori={vertical ? 14 : 24} />
      {!vertical && <TulangSpons p={[[1860, 330], [1770, 590], [1930, 800], [1800, 1180]]} w0={90} w1={150} S={S} w={tulang} seed={11} pori={16} />}
      {/* pulau sel: makrofag dikelilingi sel muda pada tahap berbeda (C16, C38, C40) */}
      {!vertical && !teks && <g>
        <MakrofagKaya x={265} y={300} r={150} S={S} t={t} lengan={[[40, 1.25, -0.55], [-8, 1.1, 0.5], [96, 1.0, 0.5], [-70, 0.75, -0.6], [168, 0.9, 0.45], [-140, 0.75, -0.4]]} />
        <SelMuda x={560} y={205} r={92} tahap={0} S={S} t={t} seed={3} />
        <SelMuda x={505} y={440} r={78} tahap={1} S={S} t={t} seed={9} />
        <SelMuda x={235} y={555} r={68} tahap={2} S={S} t={t} seed={15} />
        <SelMuda x={55} y={130} r={84} tahap={1} S={S} t={t} seed={21} />
      </g>}
      {vertical && <g><SelMuda x={790} y={440} r={58} tahap={0} S={S} t={t} seed={3} /><SelMuda x={1255} y={880} r={62} tahap={2} S={S} t={t} seed={9} /></g>}
      {/* tetangga di sumsum: megakariosit dan sel darah putih muda (C56) */}
      {!vertical && !teks && <g>
        <Megakariosit x={1655} y={585} r={132} S={S} t={t} />
        <PutihMuda x={905} y={165} r={62} S={S} t={t} seed={61} k={0.34} />
        <PutihMuda x={90} y={635} r={80} S={S} t={t} seed={67} />
        <PutihMuda x={1480} y={800} r={58} S={S} t={t} seed={71} k={0.26} />
        <SelMuda x={715} y={330} r={42} tahap={0} S={S} t={t} seed={73} />
        <SelMuda x={1010} y={690} r={46} tahap={2} S={S} t={t} seed={77} />
        <Eritrosit x={505} y={640} r={34} tilt={0.6} rot={20} S={S} t={t} seed={79} />
      </g>}
      {vertical && <g><Megakariosit x={1250} y={730} r={80} S={S} t={t} /><PutihMuda x={800} y={560} r={46} S={S} t={t} seed={61} /></g>}
      {teks && !vertical && <g><Megakariosit x={1870} y={900} r={125} S={S} t={t} k={0.34} /><PutihMuda x={610} y={930} r={52} S={S} t={t} seed={67} k={0.32} /></g>}
      {/* pembuluh sumsum berisi sel darah merah yang sudah jadi (C13, C21) */}
      <Pembuluh p={vertical ? [[560, 910], [800, 950], [960, 1110], [1420, 950]] : teks ? [[-180, 780], [230, 700], [520, 1130], [1160, 1150]] : [[-190, 800], [330, 700], [760, 1130], [2100, 860]]} lebar={vertical ? 170 : teks ? 290 : 285} S={S} t={t} seed={7} n={vertical ? 5 : teks ? 6 : 10} />
      <HeroLontar x={g.x} y={g.y} r={g.r} ix={g.ix} iy={g.iy} S={S} t={t} />
      {/* sel darah merah jadi di dekat kamera: bentuk khasnya terbaca (C04) */}
      {!vertical && !teks && <Eritrosit x={1650} y={850} r={150} tilt={0.3} rot={-22} S={S} t={t} seed={41} />}
      {teks && !vertical && <g>
        <Eritrosit x={285} y={690} r={205} tilt={0.28} rot={-20} S={S} t={t} seed={41} />
        <Eritrosit x={590} y={560} r={72} tilt={0.68} rot={24} S={S} t={t} seed={43} />
        <Eritrosit x={1815} y={330} r={90} tilt={0.5} rot={38} S={S} t={t} seed={45} />
      </g>}
      {vertical && <Eritrosit x={830} y={690} r={78} tilt={0.35} rot={-24} S={S} t={t} seed={41} />}
      <Butir S={S} n={vertical ? 18 : 34} seed={5} t={t} r={[1.6, 4.5]} o={0.7} />
      {teks && <Cahaya x={vertical ? 1010 : 380} y={vertical ? 90 : 20} r={vertical ? 500 : 900} c="#02010f" o={1} layar={false} />}
      <Tekstur o={0.1} />
      {label && <g>
        <Penanda dari={[1655, 80]} ke={[1700, 205]} teks="SPONGY BONE" />
        <Penanda dari={[330, 70]} ke={[265, 270]} teks="MACROPHAGE" />
        <Penanda dari={[760, 140]} ke={[580, 200]} teks="YOUNG CELL" />
        <Penanda dari={[640, 900]} ke={[300, 835]} teks="BLOOD VESSEL" />
        <Penanda dari={[1600, 1010]} ke={[1640, 880]} teks="RED BLOOD CELL" />
        <Penanda dari={[1000, 420]} ke={[800, 605]} teks="EJECTED NUCLEUS" />
        <Penanda dari={[1480, 300]} ke={[1330, 380]} teks="YOUNG RED CELL" />
        <Penanda dari={[1700, 800]} ke={[1660, 590]} teks="MEGAKARYOCYTE" />
        <Penanda dari={[1130, 90]} ke={[920, 165]} teks="WHITE CELL" />
      </g>}
    </Frame>
  );
};

/**
 * Celah limpa (C28, C29, C44, C55): dinding sinus dari sel panjang sejajar bersimpai serat. Sel darah merah datang dari
 * kiri, satu menembus celah, satu yang tua tersangkut dan dijangkau makrofag.
 */
const Celah: React.FC<{ teks: boolean; label?: boolean }> = ({ teks, label }) => {
  const { t, vertical } = useShot();
  const c = vertical ? { x: 1060, y: 650, r: 132, gap: 62, h: 195, w: 105, vx: 330, vy: -190 } : teks ? { x: 1270, y: 680, r: 230, gap: 100, h: 300, w: 180, vx: 840, vy: -375 } : { x: 1130, y: 520, r: 232, gap: 104, h: 300, w: 190, vx: 960, vy: -345 };
  const S: V2 = [c.x + c.vx * 0.42, c.y + c.vy * 0.2];
  const celah2 = 42; // celah lain, lebih sempit
  const a0 = c.y - c.gap / 2, b0 = c.y + c.gap / 2;
  const baris: [number, number][] = [[a0 - c.h * 1.5 - celah2, c.h], [a0 - c.h / 2, c.h], [b0 + c.h / 2, c.h], [b0 + c.h * 1.5 + celah2, c.h]];
  const tua: V2 = [c.x - c.w * 0.52, b0 + c.h + celah2 / 2];
  return (
    <Frame vignette={0.5}>
      <Langit S={S} t={t} kuat={0.6} />
      {/* pulpa merah di sisi kiri: sel darah merah lain, pudar di kejauhan (C44) */}
      <g opacity={0.85}>{(vertical ? [[790, 300, 34, 0.3], [810, 970, 30, 0.7], [900, 180, 22, 0.5]] : [[330, 180, 46, 0.3], [640, 990, 52, 0.65], [120, 520, 34, 0.5], [760, 130, 30, 0.2], [420, 870, 28, 0.4]]).map(([x, y, r, k], i) => <Eritrosit key={i} x={x} y={y} r={r} tilt={k} rot={i * 53} S={S} w={pudar(DARAH, "#6e2458", 0.4)} t={t} seed={i * 9 + 2} />)}</g>
      {/* paling jauh: sel darah merah dan sel lain berdesakan di pulpa merah (C44, C57) */}
      <g opacity={0.9}>{Array.from({ length: vertical ? 22 : 46 }, (_, i) => { const x = (vertical ? 660 : -60) + R(i, 301) * (vertical ? 320 : 1060), y = -40 + R(i, 302) * 1160, r = 16 + R(i, 303) * 24;
        return i % 7 === 3 ? <Limfosit key={i} x={x} y={y} r={r * 0.9} S={S} t={t} seed={i + 5} k={0.66} /> : <Eritrosit key={i} x={x} y={y} r={r} tilt={0.15 + R(i, 304) * 0.65} rot={R(i, 305) * 360} S={S} w={pudar(DARAH, "#3a1458", 0.58 + R(i, 306) * 0.14)} t={t} seed={i + 40} />; })}</g>
      {/* jala serat retikuler pulpa merah (C44) */}
      <g opacity={0.8}><Serat S={S} seed={7} vertical={vertical} /></g>
      <Cahaya x={S[0]} y={S[1]} r={vertical ? 300 : 620} c="#ffae2a" o={0.8} />
      <Cahaya x={c.x + c.w * 1.1} y={c.y} r={vertical ? 130 : 240} c="#fff2c0" o={0.9} />
      <Gelap S={S} o={0.6} />
      {/* penghuni pulpa merah: makrofag menempel di serat, limfosit, keping darah (C44, C57) */}
      {!vertical && <g>
        <MakrofagKaya x={teks ? 1000 : 785} y={teks ? 250 : 190} r={teks ? 56 : 72} S={S} t={t} seed={44} redam={0.55} lengan={[[150, 1.7, 0.5], [30, 1.4, -0.6], [100, 1.2, 0.5], [-120, 1.3, -0.4], [-20, 1.1, 0.4]]} />
        <Limfosit x={teks ? 200 : 90} y={teks ? 930 : 330} r={58} S={S} t={t} seed={91} k={0.24} />
        <Limfosit x={teks ? 800 : 780} y={teks ? 520 : 700} r={44} S={S} t={t} seed={93} k={0.36} />
        <Limfosit x={teks ? 90 : 385} y={teks ? 640 : 945} r={36} S={S} t={t} seed={95} k={0.42} />
        {(teks ? [[330, 800, 22], [900, 760, 18], [640, 500, 20]] : [[480, 205, 25], [560, 665, 30], [265, 560, 19], [820, 420, 22], [120, 900, 26], [690, 1020, 20], [900, 800, 17]]).map(([x, y, r], i) => <Keping key={i} x={x} y={y} r={r} S={S} t={t} seed={i * 13 + 7} />)}
      </g>}
      {vertical && <g><Limfosit x={850} y={640} r={36} S={S} t={t} seed={93} k={0.3} />{[[790, 420, 15], [900, 760, 18], [830, 900, 13]].map(([x, y, r], i) => <Keping key={i} x={x} y={y} r={r} S={S} t={t} seed={i * 13 + 7} />)}</g>}
      {/* sel darah merah antre menuju celah: bentuk cakram cekung terbaca (C04) */}
      {(vertical ? [[815, 510, 78, 0.3, -18], [800, 815, 56, 0.62, 22]] : teks ? [[470, 640, 130, 0.28, -16], [670, 920, 80, 0.6, 24]] : [[330, 400, 150, 0.26, -18], [620, 255, 92, 0.64, 20], [150, 700, 92, 0.5, 34]]).map(([x, y, r, k, rot], i) => <Eritrosit key={i} x={x} y={y} r={r} tilt={k} rot={rot} S={S} t={t} seed={i * 4 + 11} />)}
      <Arus a={[c.x - c.r * 4.6, c.y + c.r * 0.5]} k={[c.x - c.r * 2, c.y]} b={[c.x - c.w * 0.4, c.y]} n={40} seed={17} c={["#ffa53c", "#ffe08a"]} lebar={c.r * 0.5} t={t * 2} s={4.5} />
      <DindingSinus x={c.x} baris={baris} lebar={c.w} vx={c.vx} vy={c.vy} S={S} t={t} />
      <Cahaya x={c.x + c.w * 0.42} y={c.y} r={c.gap * 1.7} c="#ffe08a" o={0.85} />
      <g transform={`translate(${c.x - c.w * 0.08} ${c.y})`}>
        <SelTerobosKaya r={c.r * 0.86} gap={c.gap} p={0.72} t={t} S={[S[0] - c.x, -c.r * 1.1]} />
      </g>
      {/* sel tua tersangkut di celah bawah, makrofag menjangkaunya (C26, C27, C29) */}
      <SelTua x={tua[0]} y={tua[1]} r={c.w * 0.48} S={S} t={t} rot={-8} />
      <MakrofagKaya x={vertical ? 790 : teks ? 840 : 560} y={vertical ? 1010 : teks ? 1075 : 950} r={vertical ? 78 : teks ? 120 : 140} S={S} t={t} seed={19} lengan={[[vertical ? -20 : -12, vertical ? 1.5 : teks ? 1.5 : 2.1, -0.4], [-50, 1.2, 0.5], [24, 0.9, 0.5], [-130, 0.9, -0.5], [175, 0.8, 0.4]]} />
      <Butir S={S} n={vertical ? 18 : 34} seed={29} t={t} r={[1.6, 4.5]} o={0.7} />
      {teks && <Cahaya x={vertical ? 1010 : 300} y={vertical ? 100 : -20} r={vertical ? 480 : 950} c="#02010f" o={0.95} layar={false} />}
      <Tekstur o={0.1} />
      {label && <g>
        <Penanda dari={[520, 105]} ke={[345, 350]} teks="RED BLOOD CELL" />
        <Penanda dari={[1700, 1040]} ke={[1445, 905]} teks="SPLEEN WALL CELLS" />
        <Penanda dari={[820, 130]} ke={[c.x - 10, c.y - 40]} teks="SQUEEZING THROUGH" />
        <Penanda dari={[1630, 90]} ke={[c.x + c.vx * 0.36 + 60, 190]} teks="FIBER HOOP" />
        <Penanda dari={[1230, 1030]} ke={[tua[0] + 20, tua[1] + 10]} teks="OLD CELL, STUCK" />
        <Penanda dari={[240, 1030]} ke={[520, 950]} teks="MACROPHAGE" />
        <Penanda dari={[200, 540]} ke={[95, 340]} teks="LYMPHOCYTE" />
        <Penanda dari={[650, 580]} ke={[562, 662]} teks="PLATELET" />
      </g>}
    </Frame>
  );
};

const A: React.FC = () => <Lontar teks />;
const Kv14: React.FC = () => <Lontar teks={false} />;
const Kv14L: React.FC = () => <Lontar teks={false} label />;
const S1: React.FC = () => <Lontar teks />;
const S2: React.FC = () => <Celah teks />;
const Kv37: React.FC = () => <Celah teks={false} />;
const Kv37L: React.FC = () => <Celah teks={false} label />;

const satu = (C: React.FC, focus = 1010) => [shot(C, { labels: "own", drift: false, focus })];
export default defineShots({
  // bab A ditulis ulang gaya sinema (04-rencana-sinema.md); bab lain menyusul
  s01: babA.s01, s02: babA.s02, s03: babA.s03, s04: babA.s04, s05: babA.s05, s06: babA.s06, s07: babA.s07, s08: babA.s08, s09: babB.s09,
  s10: babB.s10, s11: babB.s11, s12: babB.s12, s13: babB.s13, s14: babB.s14, s15: babB.s15, s16: babB.s16, s17: babCD.s17, s18: babCD.s18, s19: babCD.s19, s20: babCD.s20, s21: babCD.s21,
  s22: babCD.s22, s23: babCD.s23, s24: babCD.s24, s25: babCD.s25, s26: babCD.s26, s27: babCD.s27, s28: babEF.s28, s29: babEF.s29, s30: babEF.s30, s31: babEF.s31, s32: babEF.s32,
  s33: babEF.s33, s34: babEF.s34, s35: babEF.s35, s36: babEF.s36, s37: babGH.s37, s38: babGH.s38, s39: babGH.s39, s40: babGH.s40, s41: babGH.s41, s42: babGH.s42, s43: babGH.s43,
  thumbA: satu(A), thumbB: satu(A), kv14: satu(Kv14), kv14label: satu(Kv14L), kv37: satu(Kv37), kv37label: satu(Kv37L),
  thumbS1: satu(S1, 1010), thumbS2: satu(S2, 1010),
});

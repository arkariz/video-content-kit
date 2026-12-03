// T07 siklus 001. Tahap kunci visual: thumbnail A/B, thumbnail Shorts, dan dua still hero (kv14, kv37).
// Adegan 43 scene BELUM ditulis. Klaim: C04, C17-C19, C28, C29, C36, C38, C44, C48 (01-riset-viral.md).
// Render: node hasil/tracks/T07-every-cell/siklus/001-sel-darah-merah/04-kunci-visual/render.mjs
import React from "react";
import { Blur, Frame, defineShots, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Buram, Butir, Cahaya, Gelap, HeroLontar, Jalinan, Langit, MakrofagKaya, Membran, SelKaya, Tabung, Tekstur, W, pudar } from "./parts/sinema";
import { Arus, Bibir, LIMPA, redup, tirus } from "./parts/dunia";
import { Buram, Butir, Cahaya, Gelap, HeroLontar, Jalinan, Langit, MakrofagKaya, Membran, SelKaya, SelTerobosKaya, Tabung, Tekstur, W, pudar } from "./parts/sinema";
import { Arus, Balok, Bibir, Busur, KORAL, Kilau, Latar, LIMPA, Makrofag, Massa, Pendar, SelJauh, SelLontar, SelTerobos, Serat, Sinar, Sinus, TOSKA, gumpal, redup, tirus } from "./parts/dunia";

/** Pelontaran inti di sumsum (C18, C43). Satu karya untuk thumbnail A dan B (hanya kata yang beda) dan still hero s14. */
const Lontar: React.FC<{ teks: boolean }> = ({ teks }) => {
  const { t, vertical } = useShot();
  const g = vertical ? { S: [955, 405] as V2, x: 1075, y: 550, r: 196, ix: 920, iy: 840 } : teks ? { S: [995, 655] as V2, x: 1380, y: 700, r: 308, ix: 745, iy: 862 } : { S: [965, 295] as V2, x: 1225, y: 505, r: 290, ix: 655, iy: 735 };
  const S = g.S;
  const jauh = pudar(W.nila, "#8a2468", 0.28);
  return (
    <Frame vignette={0.55}>
      <Langit S={S} t={t} />
      {/* jauh: jalinan balok berpori sumsum (C43) dan sel kecil, pudar ke arah cahaya */}
      <Buram b={7} o={0.5}><Jalinan S={S} seed={3} rMin={230} rMax={760} n={34} tebal={30} w={jauh} /></Buram>
      <Buram b={5} o={0.9}>{(vertical ? [[800, 330, 30], [1200, 300, 24], [770, 640, 22], [1230, 760, 34]] : [[700, 290, 34], [1190, 170, 40], [1580, 400, 30], [560, 520, 26], [1050, 850, 38], [830, 130, 22], [1470, 880, 26]]).map(([x, y, r], i) => <SelKaya key={i} x={x} y={y} r={r} jenis={(["inti", "cakram", "granul"] as const)[i % 3]} w={pudar([W.magenta, W.koral, W.sian][i % 3], "#7a2060", 0.3)} S={S} t={t} seed={i * 7 + 2} />)}</Buram>
      <Buram b={2.5}><Jalinan S={S} seed={21} rMin={640} rMax={1080} n={22} tebal={58} w={W.nila} /></Buram>
      {/* lapisan jauh ditekan ke biru malam supaya struktur tengah dan fokus terpisah */}
      <Gelap S={S} o={0.8} />
      {/* tengah jauh: dua pembuluh menyilang menuju cahaya (T28) */}
      <Buram b={3}>
        <Tabung p={vertical ? [[1500, 1000], [1330, 760], [1090, 800], [965, 540]] : [[2120, 800], [1760, 900], [1330, 330], [1000, 450]]} w0={vertical ? 90 : 170} w1={14} w={W.zamrud} S={S} t={t} seed={4} />
        <Tabung p={vertical ? [[560, 300], [760, 270], [770, 520], [915, 505]] : [[-160, 150], [260, -40], [560, 560], [950, 470]]} w0={vertical ? 76 : 150} w1={12} w={W.sian} S={S} t={t} seed={9} />
      </Buram>
      <Cahaya x={S[0]} y={S[1]} r={vertical ? 280 : 430} c="#ffb32a" o={0.82} />
      <Cahaya x={S[0]} y={S[1]} r={vertical ? 120 : 185} c="#fff6c8" o={0.95} />
      {/* tengah: sel beragam */}
      {!vertical && <>
        <SelKaya x={1775} y={215} r={165} jenis="lemak" w={pudar(W.magenta, "#40206c", 0.2)} S={S} t={t} seed={31} />
        <SelKaya x={teks ? 560 : 455} y={teks ? 560 : 215} r={teks ? 66 : 108} jenis="granul" w={W.sian} S={S} t={t} seed={52} />
        <SelKaya x={1760} y={teks ? 960 : 770} r={125} jenis="lobus" w={W.magenta} S={S} t={t} seed={66} />
        <SelKaya x={1590} y={95} r={52} jenis="inti" w={W.koral} S={S} t={t} seed={80} />
        {!teks && <SelKaya x={1010} y={915} r={96} jenis="inti" w={pudar(W.magenta, "#38186a", 0.15)} S={S} t={t} seed={93} />}
      </>}
      {vertical && <>
        <SelKaya x={1250} y={250} r={80} jenis="lemak" w={pudar(W.magenta, "#40206c", 0.2)} S={S} t={t} seed={31} />
        <SelKaya x={775} y={420} r={56} jenis="granul" w={W.sian} S={S} t={t} seed={52} />
        <SelKaya x={1240} y={905} r={74} jenis="lobus" w={W.magenta} S={S} t={t} seed={66} />
      </>}
      {/* pembuluh sinus dekat berisi sel (isi terlihat lewat jendela) */}
      <Tabung p={vertical ? [[620, 900], [760, 1010], [960, 990], [1180, 1180]] : [[-220, 720], [200, 640], [330, 1070], [1010, 1190]]} w0={vertical ? 130 : teks ? 200 : 235} w1={vertical ? 90 : 130} w={W.anggur} S={S} t={t} seed={14} isi cincin={9} />
      {/* makrofag menunggu, juluran ke arah inti (C38, C39) */}
      {!vertical && <MakrofagKaya x={teks ? 105 : 185} y={teks ? 690 : 290} r={teks ? 150 : 168} S={S} t={t} lengan={teks ? [[-2, 2.1, 0.55], [44, 1.5, -0.6], [-62, 1.1, 0.6], [112, 1.3, -0.5], [182, 1.1, 0.4], [-128, 1.0, -0.5]] : [[46, 1.55, -0.55], [4, 1.35, 0.6], [95, 1.5, 0.5], [-48, 1.0, -0.6], [160, 1.1, 0.5], [-140, 0.9, -0.4]]} />}
      <HeroLontar x={g.x} y={g.y} r={g.r} ix={g.ix} iy={g.iy} S={S} t={t} />
      <Butir S={S} n={vertical ? 90 : 190} seed={5} t={t} r={[1.6, 7]} />
      {/* depan raksasa: membran dan cabang sebagian di luar bingkai (skala) */}
      <Buram b={1.6}>
        {!vertical && <Membran p={[[1500, 1200], [1560, 960], [1900, 1010], [1990, 560]]} tutup="L2200 520L2200 1300L1500 1300" w={pudar(W.nila, "#2a0c52", 0.3)} S={S} seed={8} t={t} butir={19} />}
        {!vertical && <Tabung p={[[1560, -230], [1690, 90], [1900, 130], [2150, 430]]} w0={250} w1={170} w={pudar(W.nila, "#12063a", 0.25)} S={S} t={t} seed={33} cincin={7} />}
        {!vertical && <Membran p={[[-200, 850], [90, 840], [250, 1010], [660, 1130]]} tutup="L700 1300L-250 1300" w={pudar(W.nila, "#1c0844", 0.25)} S={S} seed={19} t={t} butir={16} />}
        {vertical && <Membran p={[[600, 930], [760, 920], [830, 1030], [1060, 1120]]} tutup="L1060 1250L560 1250" w={pudar(W.nila, "#1c0844", 0.25)} S={S} seed={19} t={t} butir={11} />}
        {vertical && <Tabung p={[[1180, -90], [1230, 90], [1330, 120], [1420, 300]]} w0={130} w1={90} w={pudar(W.nila, "#12063a", 0.25)} S={S} t={t} seed={33} cincin={4} />}
      </Buram>
      <Butir S={S} n={22} seed={61} t={t * 1.4} r={[9, 26]} bokeh o={0.75} />
      {teks && <Cahaya x={vertical ? 1010 : 380} y={vertical ? 90 : 30} r={vertical ? 500 : 900} c="#02010f" o={1} layar={false} />}
      {teks && !vertical && <Cahaya x={S[0]} y={S[1]} r={330} c="#ffb83a" o={0.8} />}
      <Tekstur o={0.3} />
    </Frame>
  );
};

/** Celah limpa (C28, C29, C44): cahaya emas menembus dari balik celah, jala serat, makrofag menunggu. */
const Celah: React.FC<{ teks: boolean }> = ({ teks }) => {
  const { t, vertical } = useShot();
  const c = vertical ? { x: 1050, y: 660, r: 150, gap: 64, w: 118 } : teks ? { x: 1240, y: 680, r: 268, gap: 108, w: 188 } : { x: 1150, y: 520, r: 292, gap: 114, w: 202 };
  const S: V2 = [c.x + c.w * 1.55, c.y - c.gap * 0.15];
  const serat = pudar(W.anggur, "#7a2058", 0.2);
  return (
    <Frame vignette={0.55}>
      <Langit S={S} t={t} />
      <Buram b={8} o={0.6}><Jalinan S={S} seed={41} rMin={220} rMax={800} n={36} tebal={24} w={serat} /></Buram>
      <Buram b={5} o={0.9}>{(vertical ? [[790, 300, 30], [1255, 450, 26], [800, 960, 34], [1250, 880, 22]] : [[420, 210, 42], [700, 880, 34], [1740, 640, 46], [1560, 170, 30], [250, 520, 26], [1850, 330, 24]]).map(([x, y, r], i) => <SelKaya key={i} x={x} y={y} r={r} jenis="cakram" w={pudar(W.koral, "#7a2060", 0.2)} S={S} t={t} seed={i * 11 + 3} rot={i * 37} />)}</Buram>
      <Buram b={2.5}><Jalinan S={S} seed={77} rMin={620} rMax={1060} n={22} tebal={50} w={W.anggur} /></Buram>
      <Gelap S={S} o={0.75} />
      <Buram b={3}>
        <Tabung p={vertical ? [[640, 120], [760, 330], [900, 330], [1000, 560]] : [[-180, 80], [300, 40], [620, 420], [980, 470]]} w0={vertical ? 70 : 140} w1={20} w={W.sian} S={S} t={t} seed={51} />
        <Tabung p={vertical ? [[1420, 1120], [1280, 940], [1280, 820], [1180, 700]] : [[2120, 1080], [1800, 900], [1720, 700], [1430, 570]]} w0={vertical ? 100 : 190} w1={24} w={W.zamrud} S={S} t={t} seed={57} />
      </Buram>
      <Cahaya x={S[0]} y={S[1]} r={vertical ? 330 : 560} c="#ffb32a" o={0.85} />
      <Cahaya x={S[0]} y={S[1]} r={vertical ? 130 : 220} c="#fff6c8" o={0.95} />
      <Arus a={vertical ? [700, 780] : [-100, 720]} k={[c.x - c.r * 2, c.y]} b={[c.x, c.y]} n={230} seed={17} c={["#ff5fb0", "#ffa53c", "#ffe08a"]} lebar={vertical ? 150 : 250} t={t * 2} s={5} />
      <MakrofagKaya x={vertical ? 1262 : 1760} y={vertical ? 350 : 200} r={vertical ? 70 : 138} S={S} t={t} seed={8} lengan={[[140, 1.5, 0.55], [196, 1.2, -0.6], [92, 1.3, 0.5], [45, 0.9, -0.5], [-70, 0.8, 0.5]]} />
      <MakrofagKaya x={vertical ? 790 : 190} y={vertical ? 1000 : 930} r={vertical ? 84 : 160} S={S} t={t} seed={19} lengan={[[-18, 1.7, 0.55], [-74, 1.2, -0.6], [28, 1.0, 0.5], [-140, 1.0, -0.5], [180, 0.8, 0.4]]} />
      <g transform={`translate(${c.x} ${c.y})`}>
        {/* dinding belakang lalu celah depan: dua bibir berlapis (C28) */}
        <g transform={`translate(${c.w * 1.0} 0)`} opacity={0.92}><Bibir gap={c.gap * 1.4} t={t + 2} lebar={c.w * 0.78} tinggi={1000} tones={redup(LIMPA, 0.35)} /></g>
        <Cahaya x={c.w * 0.85} y={0} r={c.gap * 3.2} c="#ffd27a" o={0.95} />
        <Cahaya x={c.w * 0.7} y={0} r={c.gap * 1.25} c="#fffbe6" o={0.95} />
        {[-1.05, -0.62, -0.1, 0.55, 1.02].map((k, i) => <g key={i} transform={`translate(${-c.r * (1.85 + (i % 2) * 0.25)} ${k * c.r * 0.82})`}><path d={tirus([-c.r * 0.7, k * c.r * 0.1], [-c.r * (1.35 + (i % 3) * 0.4), k * c.r * 0.34], c.r * (0.09 - (i % 3) * 0.018), 1)} fill={i % 2 ? "#ff7a8a" : "#ffc27a"} opacity={0.7 - (i % 3) * 0.14} style={{ mixBlendMode: "screen" }} /></g>)}
        <SelTerobosKaya r={c.r} gap={c.gap} p={0.78} t={t} S={[c.w * 1.55, -c.r * 1.1]} />
        <Bibir gap={c.gap} t={t} lebar={c.w * 0.82} tinggi={1000} tones={["#1a0426", "#58104e", "#a8236a", "#ff9a5e"]} polos />
      </g>
      <Butir S={S} n={vertical ? 90 : 180} seed={29} t={t} r={[1.6, 7]} />
      <Buram b={5}>
        {!vertical && <Membran p={[[-220, 120], [40, 140], [190, -40], [520, -90]]} tutup="L520 -300L-260 -300" w={pudar(W.nila, "#12063a", 0.2)} S={S} seed={71} t={t} butir={14} />}
        {!vertical && <Tabung p={[[520, 1210], [900, 960], [1500, 1180], [2150, 930]]} w0={150} w1={210} w={pudar(W.anggur, "#0c0222", 0.3)} S={S} t={t} seed={73} cincin={10} />}
        {vertical && <Tabung p={[[640, 1180], [820, 1010], [1060, 1120], [1420, 1030]]} w0={100} w1={120} w={pudar(W.anggur, "#0c0222", 0.3)} S={S} t={t} seed={73} cincin={7} />}
      </Buram>
      <Butir S={S} n={20} seed={83} t={t * 1.4} r={[9, 24]} bokeh o={0.75} />
      {teks && <Cahaya x={vertical ? 1010 : 300} y={vertical ? 100 : -20} r={vertical ? 480 : 950} c="#02010f" o={0.95} layar={false} />}
      <Tekstur o={0.3} />
    </Frame>
  );
};

const A: React.FC = () => <Lontar teks />;
const Kv14: React.FC = () => <Lontar teks={false} />;
const S1: React.FC = () => <Lontar teks />;
const S2: React.FC = () => <Celah teks />;
const Kv37: React.FC = () => <Celah teks={false} />;

const satu = (C: React.FC, focus = 1010) => [shot(C, { labels: "own", drift: false, focus })];
export default defineShots({
  thumbA: satu(A), thumbB: satu(A), kv14: satu(Kv14), kv37: satu(Kv37),
  thumbS1: satu(S1, 1010), thumbS2: satu(S2, 1010),
});

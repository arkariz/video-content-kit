// T02 005. s01 di sini; s10-s13 parts/money-shots.tsx; sisanya parts/act1-act3.tsx. Spesifikasi: 03-visual.json s01; bentuk KRL dari klaim C45, C46, C49; peron C51.
import React from "react";
import { Easing } from "remotion";
import { Frame, Glow, Layer, Pill, cast, defineShots, mix, seg, shot, useLabel, useShot } from "@r3";
import { Shade, Cloud, FarCity, Gables, Tree, WaterTower, MistBand, type Tones, type V2 } from "@r3/art";
import { R } from "@r3/kit";
import { Station, Crowd, VP } from "./parts/station";
import { Person } from "./parts/people";
import { Train } from "./parts/krl";
import { Yard, DepotBack, Ledge, Leaves } from "./parts/depot";
import { AuditFolder } from "./parts/props";
import { moneyShots } from "./parts/money-shots";
import { act1 } from "./parts/act1";
import { act2 } from "./parts/act2";
import { act3 } from "./parts/act3";
import { vert } from "./parts/vertical";

const { Enggang } = cast.T02;
const tw = (x: number, fb: number) => (Number.isFinite(x) ? x : fb);
const L: V2 = [0.82, -0.57]; // matahari rendah dari kanan
/** Langit senja berpita nilai dengan awan dan burung (dipakai kedua shot). */
const Dusk: React.FC<{ t: number; cam: { x: number; y: number; z: number } }> = ({ t, cam }) => (
  <>
    <Layer cam={cam} d={0}>
      <rect x={-400} y={-300} width={2720} height={1700} fill="#3b1f5e" />
      {[["#4a2768", 120], ["#6d3f7a", 250], ["#9a4f7c", 340], ["#c96672", 415], ["#e98466", 475], ["#f3a15f", 525], ["#ffc27a", 565]].map(([c, y], i) => (
        <path key={i} d={`M-400 ${y}C300 ${Number(y) - 26 + i * 3} 900 ${Number(y) + 22} 1500 ${Number(y) - 14}S2200 ${y} 2320 ${y}V1400H-400Z`} fill={String(c)} />
      ))}
      <circle cx={1560} cy={520} r={210} fill="#ffd08a" opacity={0.28} />
      <circle cx={1560} cy={520} r={96} fill="#ffe3a8" />
    </Layer>
    <Layer cam={cam} d={0.1}>
      <Cloud x={1780} y={300} s={150} seed={4} base="#8a4a84" lit="#ffbe8a" shadow="#5e3576" />
      <Cloud x={1180} y={390} s={90} seed={9} base="#9a5584" lit="#ffc795" shadow="#6a3c78" op={0.9} />
      <Cloud x={140} y={420} s={120} seed={2} base="#6a3c80" lit="#d8808a" shadow="#4a2a6c" />
      {[0, 1, 2].map((i) => { const x = 1330 + i * 54 + t * 14, y = 250 + i * 22 + Math.sin(t * 3 + i) * 4, f = Math.sin(t * 9 + i * 2) * 9; return <path key={i} d={`M${x - 15} ${y - f}Q${x - 6} ${y - 9} ${x} ${y}Q${x + 6} ${y - 9} ${x + 15} ${y - f}`} stroke="#2f1b4e" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
    </Layer>
  </>
);

/** Dunia peron: langit senja, kota, peron. */
const World: React.FC<{ t: number; cam: { x: number; y: number; z: number }; train: number; glow: number }> = ({ t, cam, train, glow }) => (
  <>
    <Dusk t={t} cam={cam} />
    <Layer cam={cam} d={0.25}>
      <FarCity x0={-300} x1={2300} base={610} seed={31} fill="#9a5a86" hi="#ffb98e" t={t} lights={0.03} gap={[1430, 1700]} />
    </Layer>
    <Layer cam={cam} d={0.45}>
      <g opacity={0.97}>
        <Gables x={1500} base={668} n={3} w={120} h={92} seed={6} t={t} />
        <Gables x={40} base={650} n={2} w={110} h={84} seed={14} t={t} />
        <Tree x={1480} base={672} s={0.9} seed={5} t={t} />
        <Tree x={1860} base={690} s={1.25} seed={11} t={t} />
        <Tree x={1915} base={700} s={0.9} seed={17} t={t} />
        <WaterTower x={1760} base={520} s={0.62} t={t} />
      </g>
      <MistBand y={600} h={130} color="#d97a74" op={0.35} />
    </Layer>
    <Layer cam={cam} d={1}>
      <Station t={t} />
      <Train k={train} t={t} glow={glow} />
    </Layer>
  </>
);

/** Atmosfer: debu cahaya tiga ukuran dan kilau empat sudut. */
const Dust: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 90 }, (_, i) => { const big = i % 17 === 0, mid = i % 5 === 0; const r = big ? 7 + R(i, 2) * 5 : mid ? 4 : 1.6 + R(i, 3) * 1.4; const x = ((R(i, 4) * 2100 - t * (8 + R(i, 5) * 20)) % 2100 + 2100) % 2100 - 80; const y = 90 + R(i, 6) * 800 + Math.sin(t * 0.8 + i) * 10; return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? "#ffe3b0" : "#ffb98e"} opacity={big ? 0.22 : 0.42} />; })}
    {[[1500, 330], [905, 215], [1668, 610]].map(([x, y], i) => { const k = 0.6 + 0.4 * Math.sin(t * 3 + i * 2); return <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M0 -22Q3 -3 22 0Q3 3 0 22Q-3 3 -22 0Q-3 -3 0 -22Z" fill="#fff4d6" opacity={0.75} />; })}
  </g>
);

/** Latar depan ekstrem (T6): daun lebar di kiri, penumpang dari belakang dengan ransel di kanan, keduanya buram ringan. */
const Foreground: React.FC<{ t: number; vertical: boolean }> = ({ t, vertical }) => (
  <g>
    {!vertical && <Leaves x={-30} y={1120} t={t} />}
    <g filter="url(#r3b3)" transform={`translate(${vertical ? -430 : 0} ${Math.sin(t * 1.1) * 4})`}>
      <path d="M1704 1150Q1696 880 1782 826Q1850 796 1912 824Q1996 874 1992 1150Z" fill="#35245a" />
      <path d="M1704 1010Q1700 878 1782 828" stroke="#ff9a6a" strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={1846} cy={742} r={74} fill="#8a543e" />
      <path d="M1764 756Q1752 650 1852 652Q1942 656 1930 760Q1922 826 1848 828Q1776 826 1764 756Z" fill="#1c0c26" />
      <path d="M1776 716Q1796 668 1848 664" stroke="#ffb36b" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M1794 836Q1786 878 1788 910M1898 834Q1910 874 1910 906" stroke="#123a40" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M1756 896Q1760 862 1800 860H1896Q1936 866 1940 900L1948 1100H1748Z" fill="#2c8c86" />
      <path d="M1762 898Q1766 872 1798 868" stroke="#a6e8d8" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M1782 962H1914V1062H1782Z" fill="#1c6663" /><path d="M1796 984H1900" stroke="#a6e8d8" strokeWidth={5} strokeDasharray="10 7" />
      <g transform={`rotate(${Math.sin(t * 3) * 10} 1920 975)`}><path d="M1920 975v34" stroke="#ffd2a0" strokeWidth={4} /><circle cx={1920} cy={1022} r={14} fill="#f2b632" /></g>
    </g>
  </g>
);

const Arrive: React.FC = () => {
  const { t, word, dur, vertical } = useShot();
  const tPub = tw(word("public"), 2.9);
  const D = Math.max(dur, 4.5);
  const k = mix(0.5, 1, seg(t, 0, D * 0.92, Easing.out(Easing.cubic)));
  const coin = seg(t, tPub - 0.05, tPub + 0.35, Easing.out(Easing.back(1.7)));
  const z = mix(1, 1.06, seg(t, 0, D, Easing.inOut(Easing.sin)));
  const cam = { x: mix(960, 1000, seg(t, 0, D)) + Math.sin(t * 0.37) * 5, y: 540 + Math.cos(t * 0.29) * 3, z };
  // koin menempel di sisi kereta pertama, dekat muka
  const cx = VP[0] + (925 - VP[0]) * k, cy = VP[1] + (590 - VP[1]) * k;
  return (
    <Frame vignette={0.42}>
      <World t={t} cam={cam} train={k} glow={0.55 + 0.45 * coin} />
      <Layer cam={cam} d={1}>
        <Crowd t={t} wind={seg(t, D * 0.45, D * 0.8)} />
        {!vertical && <Person x={522} y={826} s={1.12} kind={0} tone={3} t={t} />}
        {/* tegak: lempeng peron sendiri di kiri depan supaya penonton dan pemandu tetap berdiri di peron */}
        {vertical && <g>
          <path d="M360 668L862 726L958 1160H360Z" fill="#b97e84" /><path d="M862 726L890 724L992 1160H958Z" fill="#4a2a50" />
          <path d="M862 726L958 1160" stroke="#ffe0b4" strokeWidth={8} /><path d="M824 728L912 1160" stroke="#f2c05a" strokeWidth={26} /><path d="M824 728L912 1160" stroke="#c98a30" strokeWidth={10} strokeDasharray="4 26" strokeLinecap="round" />
          {Array.from({ length: 60 }, (_, i) => <ellipse key={i} cx={600 + ((i * 97) % 250)} cy={700 + ((i * 53) % 330)} rx={3 + (i % 3)} ry={2} fill={i % 3 ? "#8e5870" : "#e8aea2"} />)}
          <Person x={792} y={716} s={0.66} kind={2} tone={2} t={t} />
        </g>}
        <g transform={`translate(${vertical ? 852 : 350} ${vertical ? 752 : 842})`}>
          <ellipse cx={-4} cy={4} rx={72} ry={13} fill="#1c0f36" opacity={0.45} />
          <Enggang x={0} y={0} s={vertical ? 0.33 : 0.46} t={t} expr="neutral" />
        </g>
        {coin > 0 && (
          <g transform={`translate(${cx} ${cy}) scale(${k * coin}) matrix(0.8 0.12 0 1 0 0)`}>
            <ellipse cx={-14} cy={4} rx={62} ry={62} fill="#6a3a20" opacity={0.55} />
            <path d="M-92 -44h40M-100 0h34M-92 44h40" stroke="#ffe3a8" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
            <Glow x={0} y={0} r={140} color="#ffd66a" t={t} />
            <circle r={68} fill="none" stroke="#fff1c0" strokeWidth={6} strokeDasharray="34 18" strokeLinecap="round" transform={`rotate(${t * 20})`} />
            <path transform={`translate(52 -56) scale(${1 + 0.2 * Math.sin(t * 5)})`} d="M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z" fill="#fffbe6" />
            <Shade d="M-52 0A52 52 0 1 0 52 0A52 52 0 1 0 -52 0Z" tones={["#8a5410", "#c9861c", "#ffc233", "#ffeaa0"]} L={L} s={[5, 13, 8]}>
              <circle r={34} fill="none" stroke="#c9861c" strokeWidth={6} />
              <path d="M-14 -14H12Q22 -14 22 -4Q22 4 12 4H-14ZM-14 4H14Q24 4 24 12Q24 18 14 18H-14Z" fill="#c9861c" opacity={0.0} />
            </Shade>
            <path d="M-30 -22Q-14 -40 10 -38" stroke="#fff6cf" strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
        )}
        <Dust t={t} />
      </Layer>
      <Layer cam={cam} d={1.45}><Foreground t={t} vertical={vertical} /></Layer>
    </Frame>
  );
};

const Question: React.FC = () => {
  const { t, word, vertical } = useShot();
  const lAud = useLabel("AUDIT QUESTION"), lNine = useLabel("9 OF 16");
  const tAud = tw(word("auditor"), 0.6), tNine = tw(word("nine"), 4.2);
  const drop = seg(t, tAud - 0.2, tAud + 0.45, Easing.out(Easing.back(1.2)));
  const rise = seg(t, tAud + 0.9, tNine - 0.4, Easing.out(Easing.cubic));
  const cam = { x: 960 + Math.sin(t * 0.3) * 6, y: mix(505, 540, seg(t, 0, 2.4, Easing.out(Easing.cubic))), z: mix(1.12, 1.02, seg(t, 0, 3.2, Easing.out(Easing.cubic))) };
  return (
    <Frame vignette={0.4}>
      <g transform="translate(0 -150)"><Dusk t={t + 5} cam={cam} /></g>
      <Layer cam={cam} d={0.3}><FarCity x0={-300} x1={2300} base={372} seed={52} fill="#8a4e82" hi="#ffb98e" t={t} lights={0.04} /></Layer>
      <Layer cam={cam} d={0.6}><DepotBack t={t} /></Layer>
      <Layer cam={cam} d={1}>
        <Yard t={t} rise={rise} vertical={vertical} offAt={(k) => seg(t, tNine + k * 0.09, tNine + k * 0.09 + 0.22)} />
        {([[590, 505, 0.3, 7, 5], [662, 520, 0.28, 0, 2], [1860, 520, 0.33, 0, 1], [1884, 646, 0.44, 2, 6], [96, 470, 0.24, 1, 3]] as const).map(([x, y, sc, k, c], i) => !vertical && <Person key={i} x={x} y={y} s={sc} kind={k} tone={c} t={t + i} flip={i > 0} />)}
      </Layer>
      <Layer cam={cam} d={1.12}>
        <Ledge vertical={vertical} />
        <g transform={`translate(${vertical ? 905 : 270} ${mix(-420, vertical ? 292 : 512, drop)}) rotate(${mix(-14, -3, drop)}) scale(${vertical ? 0.4 : 0.8})`}><AuditFolder t={t} /></g>
        {!vertical && <g transform="translate(520 850)"><ellipse cx={0} cy={4} rx={60} ry={10} fill="#150a2a" opacity={0.5} /><Enggang x={0} y={0} s={0.36} t={t} expr="shock" /></g>}
        <Dust t={t + 9} />
      </Layer>
      {!vertical && <Layer cam={cam} d={1.4}><Leaves x={2030} y={1110} flip t={t} /><Leaves x={-40} y={1140} t={t + 2} /></Layer>}
      <g>
        <Pill x={vertical ? 960 : 270} y={vertical ? 168 : 250} text="AUDIT QUESTION" p={lAud} bg="#e2682f" />
        <Pill x={vertical ? 1130 : 1170} y={vertical ? 330 : 318} text="9 OF 16" p={lNine} bg="#1f7f86" />
      </g>
    </Frame>
  );
};

export default defineShots({
  s02: act1.s02,
  s03: act1.s03,
  s04: vert.s04,
  s05: act1.s05,
  s06: act1.s06,
  s07: vert.s07,
  s38: act1.s38,
  s08: act1.s08,
  s09: act1.s09,
  s10: moneyShots.s10,
  s11: moneyShots.s11,
  s12: moneyShots.s12,
  s13: moneyShots.s13,
  s14: vert.s14,
  s15: act2.s15,
  s16: act2.s16,
  s17: act2.s17,
  s18: vert.s18,
  s19: vert.s19,
  s20: act2.s20,
  s21: vert.s21,
  s22: act2.s22,
  s23: act2.s23,
  s24: act3.s24,
  s25: act3.s25,
  s27: act3.s27,
  s26: act3.s26,
  s28: act3.s28,
  s29: act3.s29,
  s30: act3.s30,
  s31: act3.s31,
  s37: act3.s37,
  s32: act3.s32,
  s33: act3.s33,
  s34: act3.s34,
  s35: act3.s35,
  s36: act3.s36,
  thumbA: act3.thumbA,
  thumbB: act3.thumbB,
  thumbS1: act3.thumbS1,
  thumbS2: act3.thumbS2,
  s01: [
    shot(Arrive, { labels: { "PUBLIC MONEY": [925, 330] }, labelBg: ["#c9861c"], drift: false, focus: 1060 }),
    shot(Question, { labels: "own", drift: false, focus: 960 }),
  ],
});

// T02 005. Baru s01 (uji scene). Spesifikasi: 03-visual.json s01; bentuk KRL dari klaim C45, C46, C49; peron C51.
import React from "react";
import { Easing } from "remotion";
import { Frame, Glow, Layer, Pill, cast, clamp, defineShots, mix, seg, shot, useLabel, useShot } from "@r3";
import { Shade, rr, Cloud, FarCity, Gables, Tree, WaterTower, MistBand, type Tones, type V2 } from "@r3/art";
import { R } from "@r3/kit";
import { Station, Crowd, Person, VP } from "./parts/station";
import { Train, MiniSet } from "./parts/krl";
import { AuditFolder } from "./parts/props";

const { Enggang } = cast.T02;
const tw = (x: number, fb: number) => (Number.isFinite(x) ? x : fb);
const L: V2 = [0.82, -0.57]; // matahari rendah dari kanan
const SUIT: Tones = ["#2b1c52", "#3e2a6c", "#5a3f8a", "#a46fa6"];

/** Dunia bersama kedua shot: langit senja, kota, peron. */
const World: React.FC<{ t: number; cam: { x: number; y: number; z: number }; train: number; glow: number }> = ({ t, cam, train, glow }) => (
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

/** Latar depan ekstrem: bahu dan ransel penumpang, buram, keluar bingkai. */
const Foreground: React.FC<{ t: number; vertical: boolean }> = ({ t, vertical }) => (
  <g filter="url(#r3b3)" transform={`translate(${vertical ? -420 : 0} ${Math.sin(t * 1.1) * 4}) translate(1960 1080) scale(0.72) translate(-1860 -1080)`}>
    <path d="M1668 1150C1672 900 1700 790 1800 760C1900 735 2010 790 2040 900V1150Z" fill="#24133f" />
    <circle cx={1818} cy={668} r={86} fill="#2c1848" />
    <path d="M1736 652Q1750 566 1834 576Q1910 590 1902 668Q1862 618 1736 652Z" fill="#170c2c" />
    <path d="M1690 880Q1696 800 1752 774" stroke="#ff9a6a" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d={"M1742 628Q1764 590 1806 584"} stroke="#ffb36b" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M1756 808Q1770 772 1830 766Q1916 772 1930 850L1944 1060H1768Z" fill="#46286a" />
    <path d="M1772 806Q1790 780 1826 778" stroke="#ffb36b" strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d={"M1800 860h110M1796 900h60"} stroke="#6a469a" strokeWidth={14} strokeLinecap="round" />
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
        <Person x={vertical ? 800 : 520} y={826} s={1.2} seed={8} t={t} />
        <g transform={`translate(${vertical ? 640 : 350} 842)`}>
          <ellipse cx={-4} cy={4} rx={72} ry={13} fill="#1c0f36" opacity={0.45} />
          <Enggang x={0} y={0} s={0.46} t={t} expr="neutral" />
        </g>
        {coin > 0 && (
          <g transform={`translate(${cx} ${cy}) scale(${k * coin})`}>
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
  const drop = seg(t, tAud - 0.2, tAud + 0.4, Easing.out(Easing.back(1.25)));
  const grid = seg(t, tNine - 1.6, tNine - 0.6, Easing.out(Easing.cubic));
  const dim = 0.4 * seg(t, tAud, tAud + 0.8);
  const cam = { x: 960 + Math.sin(t * 0.3) * 6, y: 540, z: mix(1.14, 1.05, seg(t, 0, 3)) };
  const cols = 8, cw = vertical ? 62 : 138, ch = vertical ? 106 : 150;
  const gx = vertical ? 960 - (cols * cw) / 2 + cw / 2 : 668, gy = vertical ? 560 : 360;
  const bw = cols * cw + 68, bh = (16 / cols) * ch + 34;
  return (
    <Frame vignette={0.5}>
      <World t={t + 5} cam={cam} train={mix(0.62, 0.5, seg(t, 0, 2))} glow={1 - seg(t, tAud, tAud + 0.7)} />
      <rect x={-400} y={-300} width={2720} height={1700} fill="#1c0f3e" opacity={dim} />
      <Layer cam={cam} d={1}>
        {grid > 0 && (
          <g opacity={grid}>
            {[0.14, 0.86].map((f) => <path key={f} d={`M${gx - cw / 2 - 34 + bw * f} -60V${gy - 90}`} stroke="#14304f" strokeWidth={18} strokeDasharray="30 7" />)}
            <Shade d={rr(gx - cw / 2 - 50, gy - 104, bw + 32, bh + 30, 38)} tones={["#0f2440", "#16385a", "#215a7c", "#8ec3d6"]} L={L} s={[6, 16, 9]} />
            <path d={rr(gx - cw / 2 - 30, gy - 86, bw - 8, bh - 6, 26)} fill="#221248" />
            {Array.from({ length: 16 / cols }, (_, r) => <path key={r} d={`M${gx - cw / 2 - 10} ${gy + r * ch + 70}H${gx + (cols - 0.5) * cw + 10}`} stroke="#8a6aa6" strokeWidth={5} strokeDasharray="22 9" strokeLinecap="round" />)}
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={gx - cw / 2 - 28 + (i % 2) * (bw - 12)} cy={gy - 82 + Math.floor(i / 2) * (bh - 14)} r={7} fill="#b4d8e4" />)}
            {Array.from({ length: 16 }, (_, i) => {
              const missing = i >= 7, off = missing ? seg(t, tNine + (i - 7) * 0.09, tNine + (i - 7) * 0.09 + 0.22) : 0;
              const p = seg(t, tNine - 1.5 + i * 0.04, tNine - 1.2 + i * 0.04, Easing.out(Easing.back(1.5)));
              return <MiniSet key={i} x={gx + (i % cols) * cw} y={gy + Math.floor(i / cols) * ch} s={p * (vertical ? 0.48 : 0.92)} off={off} t={t + i} />;
            })}
          </g>
        )}
        <g transform={`translate(${vertical ? 960 : 330} ${mix(-420, vertical ? 300 : 520, drop)}) rotate(${mix(-14, -4, drop)}) scale(${vertical ? 0.4 : 1})`}><AuditFolder t={t} /></g>
        {!vertical && (
          <g transform="translate(1760 852)">
            <ellipse cx={0} cy={4} rx={90} ry={14} fill="#0f0826" opacity={0.5} />
            <Enggang x={0} y={0} s={0.36} t={t} expr="shock" flip />
          </g>
        )}
        {!vertical && <g opacity={0.9}><Person x={600} y={852} s={1.2} seed={3} t={t} tones={SUIT} /></g>}
        <Dust t={t + 9} />
        <Pill x={vertical ? 960 : 330} y={vertical ? 170 : 232} text="AUDIT QUESTION" p={lAud} bg="#e2682f" />
        <Pill x={vertical ? 960 : 1500} y={vertical ? 470 : 232} text="9 OF 16" p={lNine} bg="#1f7f86" />
      </Layer>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#sun005)" />
      <defs><radialGradient id="sun005" gradientUnits="userSpaceOnUse" cx={1600} cy={520} r={clamp(900)}><stop offset={0} stopColor="#ffb36b" stopOpacity={0.14} /><stop offset={1} stopColor="#ffb36b" stopOpacity={0} /></radialGradient></defs>
    </Frame>
  );
};

export default defineShots({
  s01: [
    shot(Arrive, { labels: { "PUBLIC MONEY": [925, 330] }, labelBg: ["#c9861c"], drift: false, focus: 1060 }),
    shot(Question, { labels: "own", drift: false, focus: 960 }),
  ],
});

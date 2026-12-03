// Babak 1: s02-s09 dan s38 (temuan auditor, palang harga, kontrak). Klaim ada di 03-visual.json per scene.
import React from "react";
import { Easing } from "remotion";
import { Frame, Glow, Layer, SANS, cast, mix, seg, shot, type Cam } from "@r3";
import { Shade, Tree, rr } from "@r3/art";
import { R } from "@r3/kit";
import { BankHouse, Depot, Dome, Factory, Gate, Ground, MoneyWorld, Stack, TRUNK_Y } from "./money";
import { AuditFolder } from "./props";
import { BRICK, Balance, Bar, CREAM, Coin, DARK, Flag, Folder, GOLD, Glass, L, ORANGE, PAPER, Platform, PriceLine, Rail, SLATE, STEEL, Scene, Shed, SideTrain, TEAL, WOOD, back, io, useBeat } from "./kit5";

const { Enggang } = cast.T02;
const Bird: React.FC<{ x: number; y: number; s?: number; t: number; expr?: string }> = ({ x, y, s = 0.45, t, expr = "neutral" }) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={0} cy={4} rx={150 * s} ry={24 * s} fill="#2c1a4a" opacity={0.4} /><Enggang x={0} y={0} s={s} t={t} expr={expr as "neutral"} /></g>
);

/* s02 */
const Pulled: React.FC = () => {
  const { t, dur, on } = useBeat();
  const run = seg(t, 0.2, Math.max(3, dur - 0.4), io), x = mix(260, 1560, run);
  return (
    <Scene mood="faded" fg="fence">
      <Shed x={1520} y={600} w={560} t={t} />
      <Rail y={600} />
      <g clipPath="url(#masukBengkel)"><SideTrain x={x} y={598} s={0.92} t={t} moving /></g>
      <defs><clipPath id="masukBengkel"><rect x={-400} y={0} width={mix(2200, 1810, on("pulled", 2, 0.6))} height={900} /></clipPath></defs>
      <Platform y={812} x0={-200} x1={1180} crowd={17} t={t} tired roof={false} />
      <Bird x={1330} y={850} s={0.42} t={t} expr="tired" />
    </Scene>
  );
};
const Committed: React.FC = () => {
  const { t, on } = useBeat();
  const c = on("committed", 1.6, 0.8);
  return (
    <Scene mood="dusk" fg="leaves" z={[1.08, 1]}>
      <path d="M640 720Q700 520 940 440" stroke="#d8b496" strokeWidth={40} fill="none" strokeLinecap="round" /><path d="M640 720Q700 520 940 440" stroke="#7a4c4c" strokeWidth={22} fill="none" strokeDasharray="8 14" />
      <g transform="translate(1030 450) scale(0.9)"><Shade d={rr(-120, -90, 240, 22, 9)} tones={WOOD} L={L} s={[2, 7, 4]} />{[-96, 96].map((a) => <path key={a} d={`M${a} -68V0`} stroke="#5a3424" strokeWidth={16} />)}<Folder x={0} y={-92} s={0.42} kind="contract" open={0.3} /></g>
      <Rail y={730} />
      <g transform="translate(330 720)"><Shade d={rr(-130, -44, 260, 48, 12)} tones={SLATE} L={L} s={[3, 9, 5]} /><path d={rr(-60, -44, 120, 16, 8)} fill="#17132e" /></g>
      <g transform={`translate(330 ${mix(300, 690, back(c))})`}><Glow x={0} y={0} r={150} color="#ffd66a" t={t} /><Coin x={0} y={0} r={70} /></g>
      <SideTrain x={925} y={728} s={0.85} n={2} t={t} ghost />
      <Shed x={1560} y={730} w={400} door={mix(0.15, 1, on("trains", 3, 0.9))} lamp={0.35} t={t} />
    </Scene>
  );
};

/* s03 */
const STAGES = [250, 590, 930, 1270, 1610];
/** Garis proses pembelian: lima meja tahap di satu jalur; ikon tanpa teks. */
const Process: React.FC<{ t: number; flag: number; ghost?: number }> = ({ t, flag }) => (
  <g>
    <Rail y={690} />
    {STAGES.map((x, i) => (
      <g key={x} transform={`translate(${x} 640)`}>
        <ellipse cx={14} cy={8} rx={130} ry={17} fill="#2c1a4a" opacity={0.3} />
        <Shade d={rr(-110, -66, 220, 34, 12)} tones={i === 2 && flag > 0.5 ? ORANGE : CREAM} L={L} s={[3, 10, 6]} />
        {[-82, 82].map((a) => <path key={a} d={`M${a} -34V6`} stroke="#5a3c68" strokeWidth={18} strokeLinecap="round" />)}
        {i === 0 && <Folder x={0} y={-68} s={0.38} kind="contract" open={0.2} />}
        {i === 1 && <g transform="translate(0 -70)"><Balance x={0} y={0} s={0.46} /></g>}
        {i === 2 && <Folder x={0} y={-68} s={0.38} kind="bid" open={0.8} />}
        {i === 3 && <Folder x={0} y={-68} s={0.38} kind="contract" open={0.9} stamp />}
        {i === 4 && <SideTrain x={0} y={-68} s={0.44} n={1} t={t} />}
        <circle cy={86} r={15} fill={i === 2 && flag > 0.5 ? "#ff9f43" : "#fff6dc"} stroke="#4a3458" strokeWidth={5} />
      </g>
    ))}
    <Flag x={1068} y={642} p={flag} t={t} s={1.15} />
    {flag > 0.3 && <Glow x={930} y={540} r={230} color="#ffb36b" p={0.7 * flag} t={t} />}
  </g>
);
const AFlag: React.FC = () => { const { t, on } = useBeat(); return <Scene mood="day" fg="leaves"><Process t={t} flag={on("flag", 1.8, 0.6, back)} /></Scene>; };
const NotVerdict: React.FC = () => {
  const { t, on } = useBeat();
  const g = on("neither", 0.2, 0.5), m = on("useful", 3.8, 1.1);
  return (
    <Scene mood="day" z={[1, 1.1]} at={[960, 520]}>
      <Process t={t} flag={1} />
      <g opacity={g * (1 - 0.65 * m)}>
        {/* palu hakim dan kotak angka akhir: pudar dan kosong (bukan vonis, bukan angka rugi) */}
        <g transform="translate(430 330)" fill="none" stroke="#7d6a92" strokeWidth={8} strokeDasharray="16 12" strokeLinecap="round"><g transform="rotate(-32)"><path d={rr(-86, -44, 172, 88, 20)} /><path d="M0 44V170" /></g><path d={rr(-110, 150, 220, 34, 12)} /></g>
        <g transform="translate(1520 330)" fill="none" stroke="#7d6a92" strokeWidth={8} strokeDasharray="16 12"><path d={rr(-130, -80, 260, 150, 26)} /><path d="M-70 -5H70" /></g>
      </g>
      <Glass x={mix(1700, 1010, m)} y={mix(260, 500, m)} s={0.95} />
    </Scene>
  );
};

/* s04 */
const MapShot: React.FC<{ off: boolean }> = ({ off }) => {
  const { t, dur, on } = useBeat();
  const f = off ? 1 : on("auditor", 1, 0.7, back), g = off ? on("guidelines", 2.2, 0.9) : 0;
  const k = seg(t, 0, Math.max(3, dur), Easing.inOut(Easing.sin));
  const cam: Cam = off ? { x: mix(1470, 1600, k), y: 620, z: mix(1.15, 1.35, k) } : { x: mix(1100, 1380, k), y: 590, z: mix(0.76, 0.9, k) };
  return (
    <Frame vignette={0.34}>
      <Ground t={t} cam={cam} />
      <Layer cam={cam} d={1}>
        <MoneyWorld t={t} />
        {off && <g>
          {/* rel pedoman lurus (garis putus teal) dan jalur pembelian yang menyimpang di ruas berbendera */}
          <path d={`M1150 748H2250`} stroke="#2c8c86" strokeWidth={16} strokeDasharray="34 20" strokeLinecap="round" />
          <path d={`M1150 748H1500Q1640 748 1720 ${748 + 70 * g}T1990 ${748 + 96 * g}`} stroke="#6d3f6a" strokeWidth={24} fill="none" strokeLinecap="round" />
          <path d={`M1150 748H1500Q1640 748 1720 ${748 + 70 * g}T1990 ${748 + 96 * g}`} stroke="#ff9f43" strokeWidth={13} fill="none" strokeLinecap="round" />
        </g>}
        <Flag x={1700} y={TRUNK_Y - 18} p={f} t={t} s={1.1} />
        {f > 0.2 && <Glow x={1760} y={TRUNK_Y - 150} r={230} color="#ffb36b" p={0.7 * f} t={t} />}
      </Layer>
    </Frame>
  );
};

/* s05: analogi rumah, palang anggaran yang sama dengan palang harga */
const HouseShot: React.FC = () => {
  const { t, dur, at, on } = useBeat();
  const budget = on("budget", 1, 0.6, back), bid = on("above", 3, 1), sign = on("sign", 4.4, 0.7), pay = seg(t, at("pay", 5.6) - 0.1, Math.max(at("pay", 5.6) + 2.2, dur - 0.2));
  const rows = 4 + Math.floor(pay * 5);
  return (
    <Scene mood="warm" fg="leaves">
      <path d="M980 720H1760L1810 780H1030Z" fill="#c9968a" />
      {/* rumah setengah jadi: bata bertambah per pembayaran */}
      <g transform="translate(1390 720)">
        <ellipse cx={60} cy={10} rx={330} ry={26} fill="#2c1a4a" opacity={0.32} />
        {Array.from({ length: rows }, (_, r) => Array.from({ length: 7 }, (_, c) => { if (r < 4 && c >= 2 && c <= 3) return null; const x = -280 + c * 80 + (r % 2) * 22; return <Shade key={`${r}-${c}`} d={rr(x, -(r + 1) * 44, 76, 40, 6)} tones={(r + c) % 4 === 0 ? WOOD : BRICK} L={L} s={[2, 7, 4]} />; }))}
        <path d={rr(-120, -176, 130, 176, 40, 2)} fill="#2c2456" />
        <g fill="none" stroke="#fff6dc" strokeWidth={6} strokeDasharray="16 13"><path d="M-290 -402H300V-2" /><path d="M-310 -402L10 -560L320 -402" /></g>
        {[-300, 322].map((x) => <path key={x} d={`M${x} 0V-430`} stroke="#8a5a34" strokeWidth={13} />)}<path d="M-300 -250H322" stroke="#8a5a34" strokeWidth={9} />
      </g>
      <PriceLine x0={250} x1={720} y={760} h={300} p={budget} />
      <Folder x={mix(110, 480, bid)} y={mix(760, 330, bid)} s={0.62} kind="bid" open={0.7} stamp={sign > 0.8} rot={mix(-14, -3, bid)} />
      {/* tangan menandatangani dengan pena */}
      {sign > 0 && sign < 1 && <g transform={`translate(${mix(860, 560, Math.min(1, sign * 1.6))} ${250 + Math.sin(t * 22) * 7})`}><path d="M0 0L96 -78" stroke="#2c2456" strokeWidth={17} strokeLinecap="round" /><path d="M96 -78l24 -20" stroke="#ffc233" strokeWidth={17} strokeLinecap="round" /><path d="M34 -10Q92 -46 130 -18L250 -60Q290 20 150 46Q60 60 34 -10Z" fill="#cd8c66" /></g>}
      {pay > 0 && [0, 1, 2].map((i) => { const k = (pay * 5 + i / 3) % 1; return <Coin key={i} x={mix(780, 1180, k)} y={640 - Math.sin(Math.PI * k) * 230} r={34} />; })}
      <Stack x={820} base={760} w={110} h={mix(190, 40, pay)} />
      <Bird x={1840} y={850} s={0.36} t={t} />
    </Scene>
  );
};

/* s06 */
const Yardline: React.FC<{ t: number; line: number; bid: number }> = ({ t, line, bid }) => (
  <g>
    <g transform="translate(300 540) scale(0.9)"><Depot x={0} base={0} t={t} /></g>
    <g transform="translate(1600 540) scale(0.85)"><Factory x={0} base={0} t={t} /></g>
    <Rail y={760} />
    <SideTrain x={420} y={756} s={0.72} n={3} t={t} />
    <PriceLine x0={830} x1={1090} y={756} h={300} p={line} />
    <Bar x={1290} y={756} w={140} h={390 * bid} tones={BRICK} />
    {bid > 0.9 && <path d="M1100 456H1250" stroke="#fff6dc" strokeWidth={6} strokeDasharray="14 12" />}
  </g>
);
const EstimateShot: React.FC = () => { const { t, on } = useBeat(); return <Scene mood="warm" fg="fence"><Yardline t={t} line={on("estimate", 1.8, 0.7, back)} bid={0} /></Scene>; };
const BidShot: React.FC = () => { const { t, on } = useBeat(); return <Scene mood="warm" fg="fence" z={[1.02, 1.1]} at={[1080, 540]}><Yardline t={t} line={1} bid={on("bid", 2, 1)} /></Scene>; };
/** Peta rel komuter yang disederhanakan, tanpa nama stasiun: bentuk ilustratif, bukan peta nyata. */
export const LINES = [
  { d: "M960 150C960 300 940 420 960 560S1000 800 1010 900", c: "#dc4430" },
  { d: "M960 380C800 380 760 520 560 560S300 640 200 760", c: "#2c8c86" },
  { d: "M960 380C1140 390 1200 480 1400 480S1640 520 1750 470", c: "#6a5e98" },
  { d: "M955 520C860 640 760 700 700 880", c: "#ff9f43" },
  { d: "M960 300C760 280 650 360 470 330S260 280 170 300", c: "#c9861c" },
];
export const MapBase: React.FC<{ t: number; riders?: number; trains?: boolean }> = ({ t, riders = 0, trains = true }) => (
  <g>
    <path d="M110 170Q500 60 960 100T1810 190Q1900 520 1760 830Q1400 970 960 950T190 860Q30 520 110 170Z" fill="#f3dcb4" /><path d="M190 860Q500 940 960 950T1760 830L1750 872Q1400 1014 960 992T200 902Z" fill="#a87480" />
    {Array.from({ length: 90 }, (_, i) => { const x = 220 + R(i, 61) * 1480, y = 190 + R(i, 62) * 660; return i % 3 ? <path key={i} d={rr(x, y, 30 + R(i, 63) * 26, 20 + R(i, 64) * 16, 6)} fill={["#dcb394", "#c9d0a8", "#e8c9a0"][i % 3]} /> : <circle key={i} cx={x} cy={y} r={11} fill="#7fa878" />; })}
    {LINES.map((l, i) => <g key={i} fill="none" strokeLinecap="round"><path d={l.d} stroke="#6d3f6a" strokeWidth={26} transform="translate(0 6)" /><path d={l.d} stroke={l.c} strokeWidth={20} /><path d={l.d} stroke="#fff6dc" strokeWidth={4} strokeDasharray="1 62" /></g>)}
    {trains && LINES.map((l, i) => <path key={i} d={l.d} fill="none" stroke="#fff6dc" strokeWidth={22} strokeDasharray="58 900" strokeDashoffset={-t * (90 + i * 22) - i * 240} strokeLinecap="round" />)}
    {riders > 0 && Array.from({ length: Math.round(349 * riders) }, (_, i) => { const li = i % 5; return <path key={i} d={LINES[li].d} fill="none" stroke={i % 4 ? "#2c2456" : "#ffc233"} strokeWidth={9 + (i % 3)} strokeLinecap="round" pathLength={1000} strokeDasharray="0.1 2000" strokeDashoffset={-((R(i, 71) * 1000 + t * (24 + R(i, 72) * 30)) % 1000)} transform={`translate(${(R(i, 73) - 0.5) * 34} ${(R(i, 74) - 0.5) * 34})`} />; })}
    {[[960, 380], [960, 560], [560, 560], [1400, 480], [470, 330]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={15} fill="#fff6dc" stroke="#4a3458" strokeWidth={6} />)}
  </g>
);
const OperatorShot: React.FC = () => {
  const { t, on } = useBeat(); const p = on("Commuter", 1.2, 0.7, back);
  return <Scene mood="day" city={false} horizon={300} z={[1, 1.08]}><MapBase t={t} /><Glow x={620} y={700} r={260} color="#ffd24a" p={0.8 * p} t={t} /><g transform={`translate(620 760) scale(${0.62 * (0.85 + 0.15 * p)})`}><Depot x={0} base={0} t={t} /></g></Scene>;
};

/* s07 */
const ToContract: React.FC = () => {
  const { t, on } = useBeat();
  const rise = on("estimate", 3.6, 1.3, io, 1), pass = on("passed", 5.6, 1), land = on("signed", 7.6, 0.8);
  const x = mix(mix(170, 640, rise), 1030, pass) + (1520 - 1030) * land, y = mix(760, 330, rise) + land * 40;
  return (
    <Scene mood="day" fg="leaves">
      <Rail y={780} />
      <PriceLine x0={380} x1={860} y={776} h={270} />
      {/* gerbang evaluasi: terbuka */}
      <g transform="translate(1030 776)">{[-120, 120].map((a) => <Shade key={a} d={rr(a - 20, -560, 40, 562, 12, 3)} tones={SLATE} L={L} s={[3, 10, 6]} />)}<Shade d={rr(-160, -600, 320, 56, 20)} tones={SLATE} L={L} s={[4, 12, 7]} />{[-70, 0, 70].map((a, i) => <circle key={a} cx={a} cy={-572} r={13} fill={pass > i / 3 ? "#9fe0a8" : "#fff6dc"} />)}<path d="M-100 -540L-160 -470M100 -540L160 -470" stroke="#fff6dc" strokeWidth={14} strokeLinecap="round" /></g>
      <g transform="translate(1520 776)"><ellipse cx={14} cy={6} rx={210} ry={20} fill="#2c1a4a" opacity={0.35} /><Shade d={rr(-190, -384, 380, 40, 14)} tones={WOOD} L={L} s={[3, 10, 6]} />{[-150, 150].map((a) => <Shade key={a} d={rr(a - 17, -348, 34, 350, 9, 3)} tones={WOOD} L={L} s={[2, 7, 4]} />)}</g>
      <PriceLine x0={1370} x1={1670} y={776} h={270} />
      <Folder x={x} y={y} s={0.7} kind={land > 0.7 ? "contract" : "bid"} open={0.6 + 0.4 * land} stamp={land > 0.85} rot={mix(-10, 0, land) + Math.sin(t * 3) * (1 - land) * 3} />
    </Scene>
  );
};
const Sixteen: React.FC = () => {
  const { t, at, on } = useBeat();
  const tC = at("twelve", 4), tR = at("seven", 9.5);
  const big = seg(t, tC - 1, tC - 0.2, io) * (1 - seg(t, tR - 1.4, tR - 0.6, io));
  return (
    <Scene mood="day" city={false} horizon={250} z={[1, 1.03]}>
      {Array.from({ length: 16 }, (_, i) => { const col = i % 4, row = Math.floor(i / 4), x = 300 + col * 440, y = 380 + row * 150, p = seg(t, 0.2 + i * 0.07, 0.5 + i * 0.07, back), lit = i < 7 ? seg(t, tR - 0.3 + i * 0.12, tR + i * 0.12) : 0; return (
        <g key={i} opacity={1 - big * 0.82}><Rail y={y} x0={x - 200} x1={x + 200} />{lit > 0 && <Glow x={x} y={y - 40} r={190} color="#fff0a8" p={lit} t={t} />}<g transform={`translate(${x} ${y - 3}) scale(${p})`}><g opacity={seg(t, tR - 0.2, tR + 1.2) > 0 && i >= 7 ? 0.5 : 1}><SideTrain x={0} y={0} s={0.52} n={3} t={t} /></g></g></g>
      ); })}
      {big > 0.01 && <g opacity={big}>
        {/* satu rangkaian dibesarkan: dua belas kereta, dihitung */}
        <path d={rr(70, 330, 1780, 330, 40)} fill="#fff6dc" opacity={0.96} /><Rail y={540} x0={110} x1={1810} />
        {Array.from({ length: 12 }, (_, i) => { const p = seg(t, tC - 0.7 + i * 0.13, tC - 0.45 + i * 0.13, back); return <g key={i} transform={`translate(${186 + i * 141} 537) scale(${p})`}><SideTrain x={0} y={0} s={0.64} n={1} t={t} /><circle cy={62} r={25} fill="#2c8c86" /><text y={72} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={27} fill="#fff">{i + 1}</text></g>; })}
      </g>}
    </Scene>
  );
};

/* s38 */
const Sixteens: React.FC<{ t: number; x: number; y: number; ghost?: boolean }> = ({ t, x, y, ghost }) => (
  <g>{Array.from({ length: 16 }, (_, i) => <g key={i}><SideTrain x={x + (i % 4) * 190} y={y + Math.floor(i / 4) * 92} s={0.27} n={3} t={t} ghost={ghost} /></g>)}</g>
);
const WeakData: React.FC = () => {
  const { t, on } = useBeat();
  const l = on("estimate", 2, 0.7, back), w = on("reliable", 7, 0.9);
  return (
    <Scene mood="cool" fg="fence">
      {[360, 960].map((x, k) => <g key={x}>{Array.from({ length: 11 }, (_, i) => { const hole = (i * 3 + k) % 4 === 1; return <g key={i} transform={`translate(${x + (R(i, k + 3) - 0.5) * 22} ${760 - i * 33})`}>{hole && w > 0.15 ? <path d={rr(-104, -30, 208, 28, 7)} fill="none" stroke="#ff9f43" strokeWidth={5} strokeDasharray="13 10" opacity={w} /> : <Shade d={rr(-104, -30, 208, 28, 7)} tones={PAPER} L={L} s={[2, 6, 3]}><path d="M-80 -16h120" stroke="#a894b0" strokeWidth={5} strokeLinecap="round" /></Shade>}</g>; })}</g>)}
      <g transform={`translate(${Math.sin(t * 7) * 4 * w} 0)`}><PriceLine x0={360} x1={960} y={398 + (1 - l) * 0} h={0} p={l} /></g>
      <Sixteens t={t} x={1195} y={430} />
      <Rail y={782} />
    </Scene>
  );
};
const Potential: React.FC = () => {
  const { t, on } = useBeat();
  const b = on("billion", 1.4, 0.8, back), bal = on("short", 8.5, 0.8, back);
  return (
    <Scene mood="cool" fg="fence" z={[1.04, 1]}>
      <path d="M1130 330h700v470h-700Z" fill="#6a4264" opacity={0.25} />
      <Sixteens t={t} x={1190} y={420} ghost />
      <Folder x={300} y={770} s={1.05} kind="contract" open={0.9} stamp />
      <g transform={`translate(0 ${(1 - b) * -300})`}><Bar x={760} y={770} w={190} h={230} tones={ORANGE} dashed /><Glow x={760} y={650} r={220} color="#ffb36b" p={0.5 * b} t={t} /></g>
      <Rail y={800} />
      {bal > 0 && <g transform={`translate(1460 800) scale(${bal})`}><Balance x={0} y={0} s={1} /></g>}
    </Scene>
  );
};

/* s08-s09: dua batang dari alas nol; selisih tipis di atas palang */
const H_EST = 430, H_BID = H_EST * (2347 / 2235); // C38
const Bars: React.FC<{ t: number; e: number; b: number; gate: number; pinch: number; bal: number }> = ({ t, e, b, gate, pinch, bal }) => (
  <g>
    <Shed x={1480} y={650} w={640} t={t} /><SideTrain x={1460} y={648} s={0.74} n={3} t={t} old />
    {[0, 1].map((i) => <g key={i} transform={`translate(${1260 + i * 330} 560)`}><circle r={6 + Math.abs(Math.sin(t * 9 + i * 2)) * 13} fill="#fff0a8" opacity={0.75} /></g>)}
    <path d="M110 806H1040" stroke="#4a3458" strokeWidth={12} strokeLinecap="round" />
    <Bar x={300} y={800} h={H_EST * e} tones={TEAL} />
    <Bar x={700} y={800} h={(pinch > 0 ? H_EST : H_BID) * b} tones={BRICK} />
    <PriceLine x0={170} x1={870} y={800} h={H_EST} p={e} />
    {pinch > 0 && <g transform={`translate(0 ${-34 * pinch})`}>
      <Bar x={700} y={800 - H_EST - 8} h={H_BID - H_EST} tones={ORANGE} />
      <Glow x={712} y={800 - H_BID} r={150} color="#ffb36b" p={pinch} t={t} />
      {[-1, 1].map((d) => <path key={d} d={`M${900} ${800 - H_EST - 8 - (H_BID - H_EST) / 2 + d * mix(90, 22, pinch)}h-70l26 ${-d * 16}M830 ${800 - H_EST - 8 - (H_BID - H_EST) / 2 + d * mix(90, 22, pinch)}l26 ${d * 16}`} stroke="#2c2456" strokeWidth={10} fill="none" strokeLinecap="round" />)}
    </g>}
    {gate > 0 && <g opacity={gate}>{[560, 872].map((x) => <Shade key={x} d={rr(x - 14, 230, 28, 576, 10, 3)} tones={SLATE} L={L} s={[3, 9, 5]} />)}<Shade d={rr(530, 206, 372, 46, 18)} tones={SLATE} L={L} s={[3, 10, 6]} /><circle cx={716} cy={229} r={13} fill="#9fe0a8" /></g>}
    {bal > 0 && <g transform={`translate(1090 806) scale(${bal * 0.8})`}><Balance x={0} y={0} s={1} /></g>}
  </g>
);
const Retrofit: React.FC = () => {
  const { t, at, on } = useBeat();
  return <Scene mood="warm" z={[1, 1.04]}><Bars t={t} e={on("estimate", 3, 1.1)} b={on("bid", 6, 1.1)} gate={seg(t, at("says", 9.5) - 0.2, at("says", 9.5) + 0.7)} pinch={0} bal={0} /></Scene>;
};
const GapShot: React.FC = () => {
  const { t, on } = useBeat();
  return <Scene mood="warm" z={[1.04, 1.16]} at={[780, 520]}><Bars t={t} e={1} b={1} gate={0} pinch={on("gap", 0.4, 0.9)} bal={on("neither", 5, 0.7, back)} /></Scene>;
};

export const act1 = {
  s02: [shot(Pulled, { labels: { PULLED: [1180, 330, "down"] } }), shot(Committed, { labels: { COMMITTED: [330, 440, "down"] }, from: [960, 600] })],
  s03: [shot(AFlag, { labels: { "A FLAG": [1120, 250, "down"] } }), shot(NotVerdict, { labels: { "NOT A VERDICT": [960, 220, "none"] }, from: [930, 560] })],
  s04: [shot(() => <MapShot off={false} />, { labels: { "STATE AUDITOR": [1240, 220, "down"] }, drift: false }), shot(() => <MapShot off />, { labels: { "OFF GUIDELINES": [900, 220, "none"] }, drift: false, from: [1100, 700] })],
  s05: [shot(HouseShot, { labels: { BUDGET: [200, 250, "none"], BIDS: [640, 150, "none"] } })],
  s06: [shot(EstimateShot, { labels: { "PRICE ESTIMATE": [960, 330, "down"] } }), shot(BidShot, { labels: { BID: [1330, 250, "down"] }, from: [1290, 600] }), shot(OperatorShot, { labels: { "KAI COMMUTER": [620, 480, "down"] } })],
  s07: [shot(ToContract, { labels: { "ABOVE ESTIMATE": [600, 150, "none"], SIGNED: [1520, 150, "none"] } }), shot(Sixteen, { labels: { "12 CARS": [660, 210, "none"], "RP3.83 TRILLION": [1280, 210, "none"] } })],
  s38: [shot(WeakData, { labels: { "ESTIMATE 3.63T": [660, 270, "down"], "WEAK DATA": [660, 160, "none"] }, labelBg: ["#2c8c86", "#e2682f"] }), shot(Potential, { labels: { "POTENTIAL 193B": [760, 400, "down"] }, from: [760, 600] }), null],
  s08: [shot(Retrofit, { labels: { "ESTIMATE 2.24T": [300, 250, "down"], "BID 2.35T": [720, 160, "down"] }, labelBg: ["#2c8c86", "#c4624e"] }), null],
  s09: [shot(GapShot, { labels: { "GAP ≈110B": [640, 220, "down"] }, from: [700, 380] }), null],
};

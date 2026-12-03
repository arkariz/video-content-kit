// Babak 2: s14-s23 (jawaban operator, impor, kapasitas, jadwal, anjlokan). Klaim ada di 03-visual.json per scene.
import React from "react";
import { Easing } from "remotion";
import { Glow, SANS, mix, seg, shot } from "@r3";
import { Cloud, Shade, rr } from "@r3/art";
import { R } from "@r3/kit";
import { Depot, Factory } from "./money";
import { BRICK, CREAM, Coin, DARK, Flag, Folder, GREEN, L, ORANGE, PAPER, Platform, Post, PriceLine, Quest, Rail, SLATE, STEEL, Scene, Shed, SideTrain, TEAL, Tick, Truck, WOOD, back, io, useBeat } from "./kit5";

/* s14 */
const Reply: React.FC = () => {
  const { t, at, on } = useBeat();
  const slide = on("answer", 1, 1), link = on("followed", 8, 1.4);
  return (
    <Scene mood="warm" fg="leaves">
      <g transform="translate(960 520) scale(1.05)"><Depot x={0} base={0} t={t} /></g>
      <Rail y={560} />
      <path d="M180 760H1740L1800 820H120Z" fill="#d9a887" />
      <Folder x={560} y={800} s={1.15} kind="audit" open={0.95} />
      <Folder x={mix(2150, 1340, slide)} y={800} s={1.15} kind="reply" open={0.95} />
      {link > 0 && <><path d="M1230 520C1100 380 830 380 690 520" stroke="#35995f" strokeWidth={15} fill="none" strokeLinecap="round" strokeDasharray="620" strokeDashoffset={620 * (1 - link)} /><Tick x={690} y={520} p={seg(t, at("followed", 8) + 1.1, at("followed", 8) + 1.5, back)} s={1.2} /></>}
    </Scene>
  );
};

/* s15 */
const Veiled: React.FC = () => {
  const { t, on } = useBeat();
  return (
    <Scene mood="faded" fg="fence" z={[1, 1.07]}>
      <Folder x={960} y={810} s={2} kind="reply" open={1} />
      <g opacity={on("spell", 0.8, 0.8)}><path d={rr(772, 270, 392, 340, 24)} fill="#e8dfe4" opacity={0.86} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M820 ${330 + i * 48}h${180 + R(i, 9) * 110}`} stroke="#b9a9bc" strokeWidth={17} strokeLinecap="round" filter="url(#r3b3)" />)}</g>
      <Quest x={600} y={420} p={on("steps", 2.4, 0.5, back)} t={t} s={1.2} />
      <Quest x={1340} y={330} p={on("taken", 3, 0.5, back)} t={t} />
    </Scene>
  );
};
const Mailbox: React.FC = () => {
  const { t, on } = useBeat();
  const p = on("reply", 0.5, 0.8, back);
  return (
    <Scene mood="faded" fg="leaves" z={[1, 1.08]} at={[1000, 560]}>
      <g transform="translate(700 650) scale(1.35)"><Factory x={0} base={0} t={t} /></g>
      <Rail y={720} />
      <g transform="translate(1370 830)">
        <ellipse cx={20} cy={6} rx={170} ry={20} fill="#2c1a4a" opacity={0.38} />
        <Shade d={rr(-20, -220, 40, 224, 10, 3)} tones={WOOD} L={L} s={[3, 9, 5]} />
        <Shade d="M-170 -230V-390Q-170 -470 -80 -470H90Q180 -470 180 -390V-230Z" tones={TEAL} L={L} s={[6, 18, 10]} />
        <path d="M-130 -250V-380Q-128 -432 -76 -432Q-26 -432 -24 -380V-250Z" fill="#14102e" />
        <g transform={`translate(-130 -250) rotate(${mix(0, -112, p)})`}><path d={rr(0, -16, 112, 16, 6)} fill="#2c8c86" /></g>
        <path d="M140 -420v-92h70v42h-70" stroke="#dc4430" strokeWidth={13} fill="#dc4430" />
      </g>
      <Quest x={1110} y={330} p={on("price", 1.8, 0.5, back)} t={t} />
    </Scene>
  );
};

/* s16 */
const Sea: React.FC<{ t: number; y: number }> = ({ t, y }) => (
  <g><path d={`M-400 ${y}H2400V1500H-400Z`} fill="#3d7f96" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-400 ${y + 26 + i * 74}${Array.from({ length: 16 }, () => "q45 -18 90 0t90 0").join("")}`} stroke={i % 2 ? "#8fd0d4" : "#2c6580"} strokeWidth={7} fill="none" strokeDasharray="130 90" strokeDashoffset={-t * (30 + i * 9)} />)}</g>
);
const Ship: React.FC<{ x: number; y: number; s?: number; t: number; cargo: number; old?: boolean; flip?: boolean }> = ({ x, y, s = 1, t, cargo, old, flip }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.5 + x * 0.01) * 5}) scale(${flip ? -s : s} ${s}) rotate(${Math.sin(t * 1.1) * 0.8})`}>
    <ellipse cx={0} cy={34} rx={430} ry={30} fill="#173a52" opacity={0.5} />
    {Array.from({ length: cargo }, (_, i) => <g key={i}><SideTrain x={-220 + (i % 3) * 190} y={-74 - Math.floor(i / 3) * 52} s={0.28} n={3} t={t} old={old} /></g>)}
    <Shade d="M-420 -76H380L430 -100L370 22Q360 36 330 36H-350Q-380 36 -390 18Z" tones={["#1c1f4a", "#2c2f66", "#454a8c", "#9aa6dc"]} L={L} s={[5, 16, 9]}><path d="M-420 0H430v14H-420Z" fill="#dc4430" /></Shade>
    <Shade d={rr(-412, -190, 130, 116, 14, 3)} tones={PAPER} L={L} s={[3, 10, 6]} /><path d="M-396 -166h96" stroke="#2a3566" strokeWidth={22} strokeDasharray="22 12" />
    <Shade d={rr(-372, -250, 46, 62, 10, 2)} tones={ORANGE} L={L} s={[3, 9, 5]} />
  </g>
);
const Dock: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><path d="M0 0H900V44H0Z" fill="#c9968a" /><path d="M0 44H900V90H0Z" fill="#6a4264" />{[40, 240, 440, 640].map((a) => <path key={a} d={`M${a} 80v90`} stroke="#4a3458" strokeWidth={26} />)}
    <path d="M560 0V-430M720 0V-430M540 -430H790M600 -430L180 -380" stroke="#c9861c" strokeWidth={22} fill="none" strokeLinecap="round" /></g>
);
const Widen: React.FC = () => {
  const { t, dur, on } = useBeat();
  const f = on("further", 0.8, 0.6, back);
  return (
    <Scene mood="day" city horizon={430} z={[1.32, 1]} at={[780, 520]}>
      <Sea t={t} y={600} />
      <path d="M-400 470H900Q960 520 880 640H-400Z" fill="#e9c59c" />
      <g transform="translate(360 560) scale(0.95)"><Factory x={0} base={0} t={t} /></g>
      <path d="M940 740C1180 660 1500 780 2000 720" stroke="#fff6dc" strokeWidth={9} fill="none" strokeDasharray="30 24" strokeDashoffset={-t * 50} />
      <Ship x={mix(1900, 1400, seg(t, 0, Math.max(5, dur), Easing.out(Easing.quad)))} y={700} s={0.68} t={t} cargo={6} />
      <Flag x={1030} y={690} p={f} t={t} s={1.15} />
    </Scene>
  );
};
const Unload: React.FC = () => {
  const { t, at, on } = useBeat();
  const tE = at("eleven", 4), q = on("reasonably", 7.5, 1);
  return (
    <Scene mood="day" horizon={330} city={false}>
      <Sea t={t} y={400} />
      <Ship x={430} y={470} s={0.72} t={t} cargo={3} />
      <path d="M-300 640H2220V980H-300Z" fill="#d9a887" /><path d="M-300 980H2220V1060H-300Z" fill="#6a4264" />
      <path d="M150 560H1500V900H150Z" fill="#2c1a4a" opacity={0.2} transform="translate(18 18)" /><Shade d={rr(150, 560, 1350, 340, 26)} tones={PAPER} L={L} s={[4, 12, 8]} />
      {[0, 1, 2].map((row) => <path key={row} d={`M200 ${672 + row * 96}H1450`} stroke="#a894b0" strokeWidth={5} strokeDasharray="14 12" />)}
      {Array.from({ length: 11 }, (_, i) => { const row = i < 4 ? 0 : i < 8 ? 1 : 2, col = i < 4 ? i : i < 8 ? i - 4 : i - 8, p = seg(t, tE - 1.4 + i * 0.16, tE - 1 + i * 0.16, back); return <g key={i} transform={`translate(${350 + col * 320 + row * 30} ${668 + row * 96}) scale(${p * 0.42})`}><SideTrain x={0} y={0} s={1} n={3} t={t} /></g>; })}
      <PriceLine x0={1620} x1={1810} y={800} h={310} />
      <g opacity={0.35 + 0.6 * q}>{[[1660, 520], [1790, 590], [1580, 600], [1720, 460]].map(([x, y], i) => <g key={i} transform={`translate(${Math.sin(t * 0.8 + i * 2) * 34} 0)`}><Cloud x={x} y={y} s={92} seed={i + 300} base="#e8ece8" lit="#ffffff" shadow="#b9c9c4" /></g>)}</g>
      <Quest x={1715} y={330} p={q} t={t} />
    </Scene>
  );
};

/* s17 */
const Both: React.FC = () => {
  const { t, on } = useBeat();
  const l = on("question", 0.4, 0.7, back);
  return (
    <Scene mood="day" fg="fence">
      <g transform="translate(330 520) scale(0.62)"><Shade d={rr(-300, -20, 600, 70, 20)} tones={TEAL} L={L} s={[3, 9, 5]} /></g>
      <Ship x={400} y={460} s={0.45} t={t} cargo={3} />
      <g transform="translate(1520 540) scale(0.8)"><Factory x={0} base={0} t={t} /></g>
      <Rail y={770} />
      <SideTrain x={on("imported", 1, 0.9) * 480 - 0} y={766} s={0.82} n={3} t={t} />
      <SideTrain x={1920 - 480 * on("local", 1.8, 0.9)} y={766} s={0.82} n={3} t={t} />
      <PriceLine x0={180} x1={1740} y={800} h={330} p={l} />
    </Scene>
  );
};
const Cancelled: React.FC = () => {
  const { t, at, on } = useBeat();
  const tC = at("cancelling", 3.4), turn = seg(t, tC - 0.2, tC + 0.5), away = seg(t, tC + 0.4, tC + 5, io), home = on("home", 7, 1);
  return (
    <Scene mood="dusk" horizon={430} city={false} sunX={300}>
      <Sea t={t} y={450} />
      <g transform={`translate(${mix(760, 180, away)} ${mix(660, 500, away)})`}><g transform={`scale(${(turn > 0.5 ? -1 : 1) * Math.max(0.08, Math.abs(Math.cos(Math.PI * turn))) * mix(0.8, 0.3, away)} ${mix(0.8, 0.3, away)})`}><Ship x={0} y={0} t={t} cargo={6} old /></g></g>
      <path d="M2400 520H1160Q1060 680 1180 900H2400Z" fill="#a66d80" />
      <g transform="translate(1590 680) scale(1.15)"><Factory x={0} base={0} t={t} /></g>
      {[0, 1, 2, 3, 4].map((i) => <Glow key={i} x={1600 + i * 41} y={575} r={52} color="#ffd98f" p={0.35 + 0.65 * Math.max(0, Math.sin(t * 3 - i * 0.9)) * (0.4 + 0.6 * home)} t={t} />)}
      <Rail y={800} x0={1190} x1={2300} />
      <SideTrain x={mix(2260, 1580, home)} y={797} s={0.7} n={2} t={t} />
    </Scene>
  );
};

/* s18 */
const Mould: React.FC<{ x: number; y: number; fill: number; t: number }> = ({ x, y, fill, t }) => (
  <g>
    <SideTrain x={x} y={y} s={0.31} n={3} t={t} ghost />
    {fill > 0 && <><clipPath id={`isi${Math.round(x)}${Math.round(y)}`}><rect x={x - 110} y={y - 70} width={220 * fill} height={90} /></clipPath><g clipPath={`url(#isi${Math.round(x)}${Math.round(y)})`}><SideTrain x={x} y={y} s={0.31} n={3} t={t} /></g></>}
  </g>
);
const Capacity: React.FC = () => {
  const { t, at, on } = useBeat();
  const tE = at("eight", 2.6), tT = at("two", 8);
  const row2 = on("managed", 7, 0.5);
  const fill = (i: number) => (i === 0 ? seg(t, tT - 0.3, tT + 0.3) : i === 1 ? seg(t, tT + 0.2, tT + 0.8) : i === 2 ? 0.5 * seg(t, tT + 0.9, tT + 1.5) : 0);
  return (
    <Scene mood="day" city={false} horizon={300} z={[1, 1.03]}>
      <g transform="translate(1700 330) scale(0.62)"><Factory x={0} base={0} t={t} /></g>
      {/* kalender dua belas bulan di dinding pabrik */}
      <Shade d={rr(150, 130, 1380, 150, 28)} tones={CREAM} L={L} s={[4, 12, 7]} /><path d="M164 172H1516" stroke="#dc4430" strokeWidth={26} />
      {Array.from({ length: 12 }, (_, i) => <g key={i}><path d={rr(182 + i * 111, 198, 92, 62, 12)} fill={t > 0.2 + i * 0.1 ? "#2c8c86" : "#cdb488"} /><text x={228 + i * 111} y={240} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#fff6dc">{i + 1}</text></g>)}
      <path d="M130 340H1790V840H130Z" fill="#9c7488" /><path d="M130 840H1790V878H130Z" fill="#6a4264" />
      <Rail y={500} x0={130} x1={1790} />
      {Array.from({ length: 8 }, (_, i) => <g key={i} opacity={seg(t, tE - 0.9 + i * 0.13, tE - 0.7 + i * 0.13)}><Mould x={250 + i * 205} y={497} fill={0} t={t} /></g>)}
      <g opacity={row2}><Rail y={740} x0={130} x1={1790} />{Array.from({ length: 8 }, (_, i) => <Mould key={i} x={250 + i * 205} y={737} fill={fill(i)} t={t} />)}
        {[0, 1, 2].map((i) => <Glow key={i} x={250 + i * 205} y={690} r={130} color="#fff0a8" p={0.7 * Math.min(1, fill(i) * 2)} t={t} />)}</g>
    </Scene>
  );
};

/* s19 */
const Missing: React.FC = () => {
  const { t, at, on } = useBeat();
  const tN = at("nine", 2.6), year = on("year", 6, 1.2);
  return (
    <Scene mood="day" city={false} horizon={190} z={[1.05, 1]}>
      <g transform="translate(960 206) scale(0.6)"><Depot x={0} base={0} t={t} /></g>
      {Array.from({ length: 16 }, (_, i) => { const col = i % 4, row = Math.floor(i / 4), x = 360 + col * 400 + (row - 1.5) * (col - 1.5) * 26, y = 330 + row * 122 + row * row * 5, filled = i < 7, p = filled ? 1 : seg(t, tN - 0.3 + (i - 7) * 0.09, tN + (i - 7) * 0.09); return (
        <g key={i}><path d={`M${x - 178} ${y - 8}H${x + 168}L${x + 188} ${y + 22}H${x - 196}Z`} fill={filled ? "#c9968a" : "#2c8c86"} opacity={filled ? 1 : 0.45 + 0.2 * p} /><Rail y={y} x0={x - 180} x1={x + 172} />{filled ? <SideTrain x={x} y={y - 3} s={0.46 + row * 0.025} n={3} t={t} /> : <g opacity={p}><SideTrain x={x} y={y - 3} s={0.46 + row * 0.025} n={3} t={t} ghost /></g>}</g>
      ); })}
      <path d="M250 850H1670" stroke="#4a3458" strokeWidth={13} strokeLinecap="round" /><path d={`M250 850H${250 + 1420 * year}`} stroke="#ff9f43" strokeWidth={13} strokeLinecap="round" />
      {[0, 0.7].map((k, i) => <g key={k} transform={`translate(${250 + 1420 * k} 850)`}><circle r={19} fill={year >= k ? "#ff9f43" : "#fff6dc"} stroke="#4a3458" strokeWidth={6} />{i === 1 && <text y={-30} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#2c2456">12 months</text>}</g>)}
    </Scene>
  );
};
const Waiting: React.FC = () => {
  const { t, dur } = useBeat();
  const fade = seg(t, 0.5, Math.max(3, dur));
  return (
    <Scene mood="faded" fg="fence" z={[1, 1.08]} at={[960, 580]}>
      <Rail y={480} />
      <g opacity={mix(1, 0.3, fade)}><SideTrain x={1000} y={476} s={1} n={4} t={t} ghost /></g>
      <Platform y={720} crowd={26} t={t} tired />
    </Scene>
  );
};

/* s20 */
const POSTS = [240, 600, 960, 1320, 1690];
const Milestones: React.FC = () => {
  const { t, at, dur } = useBeat();
  const ks = [at("signed", 2.4), at("built", 3.2), at("delivered", 4), at("tested", 5.4), at("riders", 7)];
  let x = POSTS[0]; for (let i = 1; i < 5; i++) x = mix(x, POSTS[i], seg(t, ks[i] - 0.5, ks[i] + 0.1, io));
  const stage = POSTS.reduce((a, p, i) => (x > p - 180 ? i : a), 0);
  return (
    <Scene mood="day" city horizon={400}>
      <g transform="translate(240 520)"><Shade d={rr(-110, -64, 220, 30, 11)} tones={WOOD} L={L} s={[3, 9, 5]} />{[-84, 84].map((a) => <path key={a} d={`M${a} -36V4`} stroke="#5a3424" strokeWidth={17} />)}<Folder x={0} y={-66} s={0.52} kind="contract" open={0.8} stamp /></g>
      <g transform="translate(600 520) scale(0.46)"><Factory x={0} base={0} t={t} /></g>
      <Truck x={950} y={520} s={0.8} t={t} load={false} />
      <g transform="translate(1320 520)"><Post x={-70} y={0} text="TEST" t={t} /><Tick x={80} y={-120} p={seg(t, ks[3], ks[3] + 0.4, back)} /></g>
      <Platform y={540} x0={1520} x1={1900} crowd={0} t={t} roof={false} />
      <g transform="translate(1590 0)"><g transform="scale(0.2 1)" /></g>
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1590 + i * 62} 528)`}><path d="M-14 0v-36Q-14 -54 0 -54Q14 -54 14 -36V0Z" fill={["#dc4430", "#2c8c86", "#6a5e98", "#f2762f"][i]} /><circle cy={-68} r={13} fill="#a8694c" /></g>)}
      <Rail y={760} />
      {POSTS.map((p, i) => <g key={p}><path d={`M${p} 560V700`} stroke="#4a3458" strokeWidth={6} strokeDasharray="6 16" strokeLinecap="round" /><circle cx={p} cy={812} r={24} fill={t >= ks[i] ? "#ff9f43" : "#fff6dc"} stroke="#4a3458" strokeWidth={6} /></g>)}
      <g transform={`translate(${x} 756)`}><Glow x={0} y={-60} r={200} color="#fff0a8" p={0.6} t={t} /><SideTrain x={0} y={0} s={0.5} n={3} t={t} ghost={stage === 0} moving={t < dur} /></g>
    </Scene>
  );
};
const NotYet: React.FC = () => {
  const { t, at, on } = useBeat();
  const tN = at("nine", 2.8), j = on("July", 8, 0.9, back);
  return (
    <Scene mood="cool" city={false} horizon={260}>
      <g transform="translate(420 300) scale(0.8)"><Factory x={0} base={0} t={t} /></g>
      <path d="M90 330H1310V860H90Z" fill="#a8a0b4" /><path d="M90 860H1310V896H90Z" fill="#4a3458" />
      {Array.from({ length: 8 }, (_, i) => { const col = i % 2, row = Math.floor(i / 2), x = 390 + col * 600, y = 440 + row * 128, p = seg(t, tN - 0.6 + i * 0.12, tN - 0.3 + i * 0.12, back); return <g key={i}><Rail y={y} x0={x - 270} x1={x + 270} /><g transform={`translate(${x} ${y - 3}) scale(${p})`}><SideTrain x={30} y={0} s={0.52} n={3} t={t} /><circle cx={-205} cy={-42} r={34} fill="#fff6dc" stroke="#4a3458" strokeWidth={5} /><text x={-205} y={-30} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={34} fill="#2c2456">{i + 9}</text></g></g>; })}
      <path d="M1310 760C1440 760 1460 620 1640 600" stroke="#fff6dc" strokeWidth={12} fill="none" strokeDasharray="26 20" />
      <Post x={1660} y={600} text="JUL 2027" p={j} dashed t={t} />
      <Depot x={1650} base={330} t={t} />
    </Scene>
  );
};

/* s21 */
const Hourglass: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => { const k = (t / 9) % 1; return (
  <g transform={`translate(${x} ${y})`}><path d="M-58 -90H58L10 0L58 90H-58L-10 0Z" fill="#d8fbff" opacity={0.6} /><path d={`M${-44 + 36 * k} ${-70 + 70 * k}H${44 - 36 * k}L0 -4Z`} fill="#ffc233" /><path d={`M-46 88L0 ${88 - 62 * (0.2 + 0.8 * k)}L46 88Z`} fill="#ffc233" /><path d="M0 -4V60" stroke="#ffc233" strokeWidth={5} strokeDasharray="6 8" strokeDashoffset={-t * 60} />{[-94, 94].map((b) => <path key={b} d={`M-74 ${b}H74`} stroke="#8a5a34" strokeWidth={19} strokeLinecap="round" />)}</g>
); };
const Penalty: React.FC = () => {
  const { t, on } = useBeat();
  const pen = on("penalties", 6, 0.8, back), blank = on("amount", 10.5, 0.6);
  return (
    <Scene mood="warm" fg="leaves">
      <g transform="translate(330 560) scale(0.82)"><Depot x={0} base={0} t={t} /></g>
      <g transform="translate(1600 560) scale(0.82)"><Factory x={0} base={0} t={t} /></g>
      <Rail y={750} />
      <path d="M1420 640C1180 540 780 540 520 640" stroke="#e2682f" strokeWidth={11} fill="none" strokeDasharray="24 20" strokeDashoffset={t * 50} opacity={pen} /><path d="M520 640l58 -4l-30 -44Z" fill="#e2682f" opacity={pen} />
      <Folder x={960} y={560} s={1.05} kind="contract" open={0.25} stamp />
      <Hourglass x={960} y={430} t={t} />
      {pen > 0 && <g transform={`translate(1300 ${mix(300, 668, pen)})`}><Glow x={0} y={0} r={160} color="#ffb36b" p={0.8} t={t} /><g transform={`scale(${Math.max(0.12, Math.abs(Math.cos(t * 1.6)))} 1)`}><Coin x={0} y={0} r={74} /></g></g>}
      {blank > 0 && <g transform={`translate(1300 840) scale(${blank})`}><path d={rr(-130, -40, 260, 80, 22)} fill="#fff6dc" stroke="#e2682f" strokeWidth={6} strokeDasharray="18 12" /></g>}
    </Scene>
  );
};

/* s22: rencana digambar garis putus */
const MONTHS = ["DEC", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL"];
const mx = (i: number) => 210 + i * 214;
const PlanLine: React.FC<{ t: number; y: number; k: (i: number) => number }> = ({ t, y, k }) => (
  <g>
    <Rail y={y} dashed />
    {MONTHS.map((m, i) => <Post key={m} x={mx(i)} y={y + 124} text={m} t={t} />)}
    {[[mx(0), 0], [mx(1), 0], ...[0, 1, 2, 3].map((c) => [1086 + c * 205, 0]), ...[0, 1, 2].map((c) => [1188 + c * 205, 1])].map(([x, row], i) => <g key={i} transform={`translate(${x} ${y - 64 - row * 78}) scale(${k(i)})`}><SideTrain x={0} y={0} s={0.29} n={3} t={t} ghost /></g>)}
    <path d={`M${mx(4) - 100} ${y + 170}v22H${mx(7) + 90}v-22`} stroke="#fff6dc" strokeWidth={8} fill="none" strokeLinecap="round" opacity={k(2)} />
  </g>
);
const Schedule: React.FC = () => {
  const { t, at } = useBeat();
  const d = at("December", 4), j = at("April", 7.5);
  return <Scene mood="cool" fg="leaves" horizon={380}><path d="M110 400H1810V800H110Z" fill="#4a6a8a" opacity={0.35} /><PlanLine t={t} y={600} k={(i) => (i === 0 ? seg(t, d - 0.3, d + 0.1, back) : i === 1 ? seg(t, d + 1.2, d + 1.6, back) : seg(t, j - 0.3 + (i - 2) * 0.14, j + 0.1 + (i - 2) * 0.14, back))} /></Scene>;
};
const December: React.FC = () => {
  const { t, at, on } = useBeat();
  const target = on("target", 2, 0.7, back), test = on("test", 5, 0.7, back), plan = on("plans", 8.4, 1);
  return (
    <Scene mood="cool" fg="fence" horizon={360}>
      <g opacity={1 - plan}>
        <Shed x={1470} y={640} w={520} t={t} lamp={0.7} /><Rail y={660} />
        <g transform="translate(330 330)"><Post x={0} y={190} text="11 NOV" p={test} t={t} /></g>
        <path d="M120 600H640" stroke="#ff9f43" strokeWidth={12} strokeDasharray="30 18" />
        <SideTrain x={mix(380, 900, seg(t, 3, 7, io))} y={657} s={0.62} n={3} t={t} num="8" />
        <Post x={1000} y={450} text="1 DEC" p={target} dashed t={t} />
        <Platform y={800} x0={1000} x1={1900} crowd={0} t={t} roof={false} />
      </g>
      {plan > 0 && <g opacity={plan}><PlanLine t={t} y={400} k={() => 1} /><Rail y={770} />
        <Quest x={1560} y={680} p={seg(t, at("rails", 10.5) - 0.2, at("rails", 10.5) + 0.3, back)} t={t} /></g>}
    </Scene>
  );
};

/* s23 */
const NightRun: React.FC = () => {
  const { t, dur } = useBeat();
  const k = seg(t, 0.2, Math.max(4, dur - 0.2), io), x = mix(120, 1270, k);
  return (
    <Scene mood="night" fg="leaves">
      <g transform="translate(250 560) scale(0.72)"><Depot x={0} base={0} t={t} /></g>
      <path d="M-300 660L1200 640L2200 600" stroke="#6a5e98" strokeWidth={8} fill="none" />
      <Rail y={750} />
      {[700, 1120, 1540, 1960].map((p) => <g key={p}><path d={`M${p} 722V420h46`} stroke="#463b72" strokeWidth={12} fill="none" strokeLinecap="round" /><Glow x={p + 50} y={430} r={110} color="#ffe9a8" p={0.8} t={t} /><circle cx={p + 50} cy={428} r={11} fill="#fff6c8" /></g>)}
      <path d="M620 790V600" stroke="#fff6dc" strokeWidth={11} strokeDasharray="22 16" />
      <Tick x={620} y={570} p={seg(x, 650, 760, back)} />
      <SideTrain x={x} y={746} s={0.9} n={3} t={t} moving />
      <Glow x={x + 320} y={690} r={190} color="#fff0c0" p={0.65} t={t} />
    </Scene>
  );
};
const Derail: React.FC = () => {
  const { t, at, on } = useBeat();
  const tS = at("September", 1.4), c = at("seventeen", 8);
  const off = on("derailments", 4.5, 0.8, back);
  return (
    <Scene mood="cool" city horizon={330} fg="fence">
      <path d="M120 360H1100" stroke="#fff6dc" strokeWidth={11} strokeLinecap="round" />
      <Post x={250} y={360} text="SEP 4" p={seg(t, tS - 0.2, tS + 0.2, back)} t={t} />
      <Post x={680} y={360} text="KOTA" p={on("Kota", 6, 0.4, back)} t={t} />
      <Post x={1000} y={360} text="MANGGARAI" p={on("Manggarai", 6.8, 0.4, back)} t={t} />
      <Rail y={750} x0={-200} x1={1160} />
      {/* satu roda keluar sedikit dari rel, tanpa benturan */}
      <g transform={`translate(560 748) rotate(${-3.5 * off})`}><SideTrain x={0} y={0} s={0.9} n={3} t={t} /></g>
      <circle cx={850} cy={744} r={74} fill="none" stroke="#ff9f43" strokeWidth={9} strokeDasharray="20 14" opacity={off} transform={`rotate(${t * 20} 850 744)`} />
      {/* papan keberangkatan: tujuh belas baris padam */}
      <g transform="translate(1500 800)"><ellipse cx={14} cy={6} rx={250} ry={18} fill="#14102e" opacity={0.4} />{[-190, 190].map((a) => <path key={a} d={`M${a} 0V-90`} stroke="#4a3458" strokeWidth={22} />)}<Shade d={rr(-270, -600, 540, 520, 30)} tones={DARK} L={L} s={[4, 12, 7]} />
        {Array.from({ length: 17 }, (_, i) => { const dead = t >= c - 0.9 + i * 0.1; return <g key={i} transform={`translate(${i < 9 ? -232 : 18} ${-562 + (i % 9) * 52})`}><path d={rr(0, 0, 214, 36, 9)} fill={dead ? "#4a3a5a" : "#ffd98f"} />{dead ? <path d="M22 18H190" stroke="#e2682f" strokeWidth={7} strokeLinecap="round" /> : <path d="M20 18h90M140 18h50" stroke="#8a5410" strokeWidth={9} strokeLinecap="round" />}</g>; })}
      </g>
    </Scene>
  );
};

export const act2 = {
  s14: [shot(Reply, { labels: { "FOLLOWED UP": [960, 230, "down"] } }), null],
  s15: [shot(Veiled, {}), shot(Mailbox, {})],
  s16: [shot(Widen, { from: [700, 540] }), shot(Unload, { labels: { "11 TRAINS": [760, 540, "down"], "$181 MILLION": [1250, 250, "none"] } })],
  s17: [shot(Both, {}), shot(Cancelled, { labels: { "IMPORT CANCELLED": [680, 260, "none"] }, from: [900, 620] })],
  s18: [shot(Capacity, { labels: { "8 EXPECTED": [620, 380, "down"], "ONLY 2-3": [460, 596, "down"] } }), null],
  s19: [shot(Missing, { labels: { "9 MISSING": [1500, 150, "none"], "1+ YEAR": [1500, 800, "down"] } }), shot(Waiting, {})],
  s20: [shot(Milestones, { labels: { SIGNED: [240, 200, "down"], DELIVERED: [960, 280, "down"], TESTED: [1320, 200, "down"] } }), shot(NotYet, { labels: { "TRAINS 9-16": [640, 220, "none"], "JULY 2027": [1580, 400, "down"] } })],
  s21: [shot(Penalty, { labels: { PENALTIES: [1300, 440, "down"] } }), null],
  s22: [shot(Schedule, { labels: { DECEMBER: [260, 350, "down"], "JULY 2027": [1660, 350, "down"] } }), shot(December, { labels: { "TARGET DEC 1": [1000, 240, "down"] }, from: [260, 600] }), null],
  s23: [shot(NightRun, {}), shot(Derail, { labels: { "SEPTEMBER 4": [320, 150, "down"], "17 CANCELLED": [1500, 140, "down"] } })],
};

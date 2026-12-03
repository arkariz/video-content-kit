// Babak 3: s24-s37 (bengkel, keuangan pabrik, kapasitas, rencana, penutup) dan thumbnail. Klaim ada di 03-visual.json per scene.
import React from "react";
import { Easing } from "remotion";
import { Frame, Glow, Layer, SANS, cast, mix, seg, shot, useShot, type Cam } from "@r3";
import { Cloud, FarCity, Shade, rr } from "@r3/art";
import { R } from "@r3/kit";
import { BankHouse, Depot, Dome, Factory, Ground, MoneyWorld, TRUNK_Y } from "./money";
import { Station, Crowd } from "./station";
import { Train } from "./krl";
import { AuditFolder } from "./props";
import { MapBase } from "./act1";
import { BRICK, Balance, CREAM, Clock5, Coin, DARK, Flag, Folder, GREEN, Glass, L, ORANGE, PAPER, Platform, Post, PriceLine, Purse, Quest, Rack, Rail, SLATE, STEEL, Scene, Shed, SideTrain, TEAL, Tick, Truck, WOOD, back, io, useBeat } from "./kit5";

const { Enggang } = cast.T02;
const Bird: React.FC<{ x: number; y: number; s?: number; t: number; expr?: string }> = ({ x, y, s = 0.45, t, expr = "neutral" }) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={0} cy={4} rx={150 * s} ry={24 * s} fill="#2c1a4a" opacity={0.4} /><Enggang x={0} y={0} s={s} t={t} expr={expr as "neutral"} /></g>
);
const Txt: React.FC<{ x: number; y: number; s?: number; c?: string; children: React.ReactNode }> = ({ x, y, s = 32, c = "#2c2456", children }) => <text x={x} y={y} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={s} fill={c}>{children}</text>;

/* s24 */
const NoCause: React.FC = () => {
  const { t, on } = useBeat(); const q = on("cause", 1.4, 0.7, back);
  return (
    <Scene mood="cool" fg="fence">
      <Rail y={760} />
      {[560, 1360].map((x, i) => <g key={x}><Post x={x} y={760} text={i ? "MANGGARAI" : "KOTA"} t={t} /><circle cx={x} cy={390} r={170 * (0.85 + 0.15 * q)} fill="#fff6dc" fillOpacity={0.35} stroke="#fff6dc" strokeWidth={11} strokeDasharray="34 24" transform={`rotate(${t * (i ? -9 : 9)} ${x} 390)`} /><path d={`M${x} 570V586`} stroke="#fff6dc" strokeWidth={9} strokeDasharray="8 10" /></g>)}
    </Scene>
  );
};
const SevenIn: React.FC = () => {
  const { t, at, on } = useBeat();
  const k = at("seven", 6), lift = on("underframe", 4, 1);
  return (
    <Scene mood="cool" fg="leaves">
      <Shed x={1560} y={560} w={560} t={t} />
      {Array.from({ length: 7 }, (_, i) => { const p = seg(t, k - 2 + i * 0.38, k - 0.6 + i * 0.38, io); const x = mix(250 + (i % 4) * 330, 1560, p), y = i < 4 ? 600 : 690; return p < 0.98 ? <g key={i} opacity={1 - seg(p, 0.8, 0.98)}><SideTrain x={x} y={y} s={0.42} n={3} t={t} /></g> : null; })}
      <Rail y={602} x0={-200} x1={1320} /><Rail y={692} x0={-200} x1={1320} />
      {/* satu rangkaian diangkat: bagian bawah terlihat */}
      <g transform={`translate(720 ${848 - 120 * lift})`}><SideTrain x={0} y={0} s={0.85} n={2} t={t} /></g>
      {[460, 700, 960].map((x) => <g key={x}><Shade d={rr(x - 22, 856 - 128 * lift, 44, 128 * lift + 14, 10, 4)} tones={ORANGE} L={L} s={[3, 9, 5]} /></g>)}
      <circle cx={870} cy={850 - 120 * lift} r={66} fill="none" stroke="#ff9f43" strokeWidth={9} strokeDasharray="18 13" opacity={lift} transform={`rotate(${t * 24} 870 ${850 - 120 * lift})`} />
    </Scene>
  );
};

/* s25 */
const IntoShed: React.FC = () => {
  const { t, dur } = useBeat(); const p = seg(t, 0.3, Math.max(4, dur * 0.8), io);
  return (
    <Scene mood="day" fg="fence" z={[1, 1.08]} at={[1150, 560]}>
      <Shed x={1400} y={740} w={760} t={t} lamp={p} />
      <Rail y={750} />
      <SideTrain x={mix(150, 1380, p)} y={746} s={0.82} n={3} t={t} moving={p < 0.98} />
      <Platform y={850} x0={-200} x1={620} crowd={0} t={t} roof={false} />
    </Scene>
  );
};
const Stations: React.FC = () => {
  const { t, on } = useBeat();
  const c = on("checks", 3, 0.6, back), comp = on("components", 5, 0.8), test = on("testing", 7, 0.8, back);
  return (
    <Scene mood="day" city={false} horizon={330}>
      <path d="M80 330H1840V850H80Z" fill="#c9a8a4" /><path d="M80 850H1840V886H80Z" fill="#6a4264" />
      <Rail y={660} x0={80} x1={1900} />
      {[660, 1300].map((x) => <path key={x} d={`M${x} 350V840`} stroke="#fff6dc" strokeWidth={7} strokeDasharray="24 20" />)}
      <SideTrain x={370} y={657} s={0.74} n={2} t={t} />
      <g transform={`translate(${370 + Math.sin(t * 1.8) * 140} 420)`} opacity={c}><path d="M0 0L-80 150H80Z" fill="#fff0a8" opacity={0.45} /><path d="M-34 0Q0 -48 34 0Z" fill="#ffc233" /><path d="M0 -40V-80" stroke="#4a3458" strokeWidth={8} /></g>
      <g transform={`translate(980 ${657 - 90 * comp})`}><SideTrain x={0} y={0} s={0.74} n={2} t={t} /></g>
      {[850, 1110].map((x) => <Shade key={x} d={rr(x - 18, 662 - 92 * comp, 36, 92 * comp + 12, 9, 4)} tones={ORANGE} L={L} s={[3, 9, 5]} />)}
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${860 + i * 120} ${760 + (i % 2) * 22}) rotate(${t * 40 + i * 40})`} opacity={comp}><circle r={30} fill="#2c2456" /><circle r={12} fill="#b7a8d8" /><path d="M-30 0H30" stroke="#b7a8d8" strokeWidth={4} /></g>)}
      <SideTrain x={mix(1520, 1680, seg(t, 6, 10, io))} y={657} s={0.62} n={2} t={t} moving />
      <Tick x={1570} y={450} p={test} s={1.3} />
    </Scene>
  );
};

/* s27 */
const SixBack: React.FC = () => {
  const { t, at } = useBeat(); const k = at("six", 3.4);
  return (
    <Scene mood="day" fg="leaves">
      <Shed x={350} y={600} w={520} t={t} lamp={1} />
      <SideTrain x={330} y={596} s={0.46} n={3} t={t} />
      <g transform={`translate(330 330) rotate(${Math.sin(t * 7) * 18})`}><path d="M-40 40L26 -26" stroke="#cfd6df" strokeWidth={24} strokeLinecap="round" /><circle cx={38} cy={-38} r={28} fill="none" stroke="#cfd6df" strokeWidth={18} strokeDasharray="130 46" /></g>
      {Array.from({ length: 6 }, (_, i) => { const col = i % 2, row = Math.floor(i / 2), p = seg(t, k - 1.6 + i * 0.28, k + 0.1 + i * 0.28, Easing.out(Easing.cubic)), y = 440 + row * 180; return <g key={i}>{col === 0 && <Rail y={y} x0={700} x1={2200} />}<g opacity={Math.min(1, p * 3)}><SideTrain x={mix(520, 1000 + col * 560, p)} y={y - 3} s={0.7} n={3} t={t} moving={p < 1} /></g></g>; })}
    </Scene>
  );
};

/* s26 */
const October: React.FC = () => {
  const { t, at, on } = useBeat();
  const a = on("October", 0.3, 0.5, back), b = on("apologised", 5.4, 0.7, back), out = on("apologised", 5.4, 1);
  return (
    <Scene mood="faded" fg="fence">
      <g transform="translate(1450 600) scale(1.05)"><Factory x={0} base={0} t={t} /></g>
      <Rail y={760} />
      <Post x={330} y={730} text="OCT" t={t} p={a} />
      <Post x={620} y={730} text="26" t={t} p={seg(t, 0.9, 1.3, back)} />
      <Post x={900} y={730} text="27" t={t} p={b} />
      {on("regulator", 1.8, 0.4) > 0 && <Quest x={620} y={430} p={on("regulator", 1.8, 0.5, back)} t={t} />}
      <Folder x={mix(1300, 1040, out)} y={mix(620, 700, out)} s={0.72 * out} kind="reply" open={0.9} />
    </Scene>
  );
};
const Eighth: React.FC = () => {
  const { t, at, on } = useBeat();
  const pts: [string, number, number, number][] = [["doors", 870, 560, at("doors", 3)], ["springs", 560, 690, at("springs", 4)], ["air springs", 1180, 690, at("air", 4.8)], ["wheel unit", 1380, 718, at("wheel", 5.8)]];
  const n = Math.round(500 * seg(t, at("five", 7.8) - 0.3, at("five", 7.8) + 1.6, io));
  return (
    <Scene mood="day" horizon={330} fg="leaves">
      <Rail y={750} />
      <Post x={170} y={740} text="NOV" t={t} />
      <SideTrain x={960} y={746} s={1.7} n={3} t={t} num="8" />
      {pts.map(([name, x, y, k]) => { const p = seg(t, k - 0.15, k + 0.3, back); return p > 0 && <g key={name}><circle cx={x} cy={y} r={58 * p} fill="#ffd24a" fillOpacity={0.18} stroke="#ff9f43" strokeWidth={9} /><g transform={`translate(${x} 830)`}><path d={rr(-104, -28, 208, 56, 18)} fill="#fff6dc" stroke="#4a3458" strokeWidth={4} /><Txt x={0} y={10} s={28}>{name}</Txt></g><path d={`M${x} ${y + 58}V800`} stroke="#ff9f43" strokeWidth={5} strokeDasharray="7 9" /></g>; })}
      {n > 0 && <g transform="translate(1620 290)"><Shade d={rr(-150, -86, 300, 172, 28)} tones={TEAL} L={L} s={[4, 12, 7]} /><Txt x={0} y={8} s={86} c="#fff6dc">{n}</Txt><Txt x={0} y={60} s={28} c="#dffff8">tests per door</Txt></g>}
    </Scene>
  );
};
const ThreeLanes: React.FC = () => {
  const { t, on } = useBeat();
  const a = on("passed", 0.5, 0.6, back), b = on("return", 2, 1), c = on("reliability", 5, 0.9);
  return (
    <Scene mood="day" city={false} horizon={220}>
      {[360, 580, 800].map((y) => <g key={y}><path d={`M110 ${y - 150}H1810V${y + 40}H110Z`} fill="#e9d2b4" opacity={0.7} /><Rail y={y} x0={150} x1={1770} dashed={y === 800} /></g>)}
      <SideTrain x={500} y={356} s={0.7} n={2} t={t} /><Tick x={1000} y={280} p={a} s={1.4} />
      <SideTrain x={mix(330, 1350, b)} y={576} s={0.7} n={2} t={t} moving={b < 1} />
      <path d={`M170 800H${170 + 220 * c}`} stroke="#35995f" strokeWidth={24} strokeLinecap="round" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={470 + i * 135} cy={800} r={22} fill="none" stroke="#6a5e98" strokeWidth={5} strokeDasharray="8 8" opacity={c} />)}
      <Bird x={1700} y={745} s={0.36} t={t} />
    </Scene>
  );
};

/* s28 */
const FactoryPurse: React.FC = () => {
  const { t } = useBeat();
  return (
    <Scene mood="cool" fg="fence" z={[1, 1.14]} at={[1050, 560]}>
      <g transform="translate(620 680) scale(1.3)"><Factory x={0} base={0} t={t} /></g>
      <Rail y={750} />
      <SideTrain x={150} y={747} s={0.7} n={2} t={t} ghost />
      <Purse x={1350} y={830} s={1.55} full={0} t={t} />
    </Scene>
  );
};
const Ladder: React.FC<{ x: number; t: number; drop: number }> = ({ x, t, drop }) => (
  <g transform={`translate(${x} 0)`}>
    <ellipse cx={20} cy={826} rx={250} ry={22} fill="#2c1a4a" opacity={0.35} />
    {[-170, 170].map((a) => <Shade key={a} d={rr(a - 18, 210, 36, 612, 12, 4)} tones={SLATE} L={L} s={[3, 10, 6]} />)}
    {[290, 400, 510, 620, 730].map((y, i) => <g key={y}><Shade d={rr(-170, y, 340, 30, 12)} tones={i === 1 && drop < 0.5 ? TEAL : i === 3 && drop >= 0.5 ? ORANGE : CREAM} L={L} s={[2, 8, 5]} />{(i === 1 || i === 3) && <Txt x={-262} y={y + 28} s={44} c="#fff6dc">{i === 1 ? "idBB" : "idB"}</Txt>}</g>)}
    <g transform={`translate(0 ${mix(366, 586, drop) - Math.sin(Math.PI * drop) * 50})`}><Glow x={0} y={0} r={110} color="#ffd24a" t={t} /><Coin x={0} y={0} r={34} /></g>
  </g>
);
const Rating: React.FC = () => {
  const { t, on } = useBeat();
  const drop = on("single", 5.4, 1), out = on("negative", 7, 0.8, back);
  return (
    <Scene mood="cool" fg="leaves">
      <g transform="translate(1450 640)"><Factory x={0} base={0} t={t} /></g>
      <Rail y={760} x0={1000} />
      <Ladder x={640} t={t} drop={drop} />
      <g transform={`translate(1010 520) scale(${out}) rotate(38)`}><path d="M-90 -22H40V-56L126 0L40 56V22H-90Z" fill="#e2682f" stroke="#fff6dc" strokeWidth={7} strokeLinejoin="round" /></g>
      {out > 0 && <g opacity={out}><Txt x={1050} y={700} s={34} c="#fff6dc">outlook negative</Txt></g>}
    </Scene>
  );
};

/* s29 */
const Chain: React.FC = () => {
  const { t, on } = useBeat();
  const a = on("cash", 2, 0.5, back), b = on("capital", 3.2, 0.5, back), c = on("suppliers", 4.4, 0.7), d = on("late", 6, 0.6, back), e = on("customer", 7.6, 1);
  return (
    <Scene mood="faded" city={false} horizon={300}>
      <g transform="translate(1000 330) scale(0.8)"><Factory x={0} base={0} t={t} /></g>
      <path d="M60 760H1860" stroke="#6a4264" strokeWidth={16} />
      <Purse x={300} y={750} s={1.05} full={0} t={t} />
      {a > 0 && <Glow x={300} y={640} r={220} color="#ffb36b" p={0.7 * a} t={t} />}
      <g opacity={0.35 + 0.65 * b}><Rack x={660} y={752} fill={0.45} /></g>
      <Truck x={mix(1900, 1060, c)} y={752} s={0.82} t={t} />
      <g opacity={0.35 + 0.65 * d}><SideTrain x={960} y={470} s={0.6} n={2} t={t} ghost /><SideTrain x={832} y={470} s={0.6} n={1} t={t} /></g>
      <path d={`M1160 420C1360 380 1440 560 ${1160 + 430 * e} ${420 + 180 * e}`} stroke="#2c2456" strokeWidth={26} fill="none" strokeLinecap="round" />
      {e > 0.6 && <g transform="translate(1660 752) scale(0.5)"><Depot x={0} base={0} t={t} /></g>}
    </Scene>
  );
};
const Loop: React.FC = () => {
  const { t, on } = useBeat();
  const p = on("money", 0.4, 0.6);
  const ang = (t * 70) % 360;
  const node = (deg: number): [number, number] => [960 + 560 * Math.cos((deg * Math.PI) / 180), 520 + 260 * Math.sin((deg * Math.PI) / 180)];
  const [cx, cy] = node(180 + ang);
  return (
    <Scene mood="day" city={false} horizon={260} z={[1.04, 1]}>
      <ellipse cx={960} cy={520} rx={560} ry={260} fill="none" stroke="#d8b496" strokeWidth={52} /><ellipse cx={960} cy={520} rx={560} ry={260} fill="none" stroke="#7a4c4c" strokeWidth={30} strokeDasharray="10 20" strokeDashoffset={-t * 60} />
      <Purse x={400} y={640} s={0.9} full={0.45 + 0.35 * Math.sin(t * 1.2)} t={t} />
      <g opacity={p}><Rack x={960} y={330} fill={0.8} /></g>
      <SideTrain x={1480} y={600} s={0.7} n={2} t={t} />
      <g opacity={on("payment", 5, 0.5)}><Coin x={960} y={780} r={62} /></g>
      <Glow x={cx} y={cy} r={110} color="#ffd24a" t={t} /><Coin x={cx} y={cy} r={32} />
    </Scene>
  );
};

/* s30 */
const TwoClocks: React.FC = () => {
  const { t, on } = useBeat();
  const a = on("parts", 2, 0.7, back), b = on("payment", 4, 0.7, back);
  return (
    <Scene mood="cool" city={false} horizon={430}>
      <g transform="translate(960 460) scale(0.9)"><Factory x={0} base={0} t={t} /></g>
      <path d="M958 470V880" stroke="#fff6dc" strokeWidth={9} strokeDasharray="26 22" />
      <g opacity={0.35 + 0.65 * a}><Clock5 x={430} y={290} r={130} t={t} speed={130} /><Rack x={430} y={820} fill={0.1 + 0.5 * seg(t, 2.4, 5)} s={1.1} /></g>
      <g opacity={0.35 + 0.65 * b}><Clock5 x={1490} y={290} r={130} t={t} speed={22} /><SideTrain x={1330} y={800} s={0.75} n={2} t={t} ghost /><SideTrain x={1252} y={800} s={0.75} n={1} t={t} /><Coin x={1760} y={730 + Math.sin(t * 3) * 6} r={70} /><path d="M1664 600V810" stroke="#2c8c86" strokeWidth={26} strokeLinecap="round" /></g>
    </Scene>
  );
};

/* s31 */
const Apart: React.FC = () => {
  const { t, on } = useBeat(); const d = on("door", 3.4, 0.8, back);
  return (
    <Scene mood="day" fg="leaves">
      <g transform="translate(-60 0)"><Ladder x={640} t={t} drop={1} /></g>
      {/* pintu kereta: benda terpisah dari peringkat utang */}
      <g transform="translate(1440 820)"><ellipse cx={14} cy={6} rx={220} ry={20} fill="#2c1a4a" opacity={0.35} /><Shade d={rr(-210, -600, 420, 602, 40, 6)} tones={STEEL} L={L} s={[6, 20, 11]} /><path d="M-210 -230h420v34h-420Z" fill="#dc4430" />{[-1, 1].map((k) => <g key={k} transform={`translate(${k * (62 + 34 * d * (0.5 + 0.5 * Math.sin(t * 2.4)))} 0)`}><Shade d={rr(-60, -520, 120, 500, 18, 4)} tones={PAPER} L={L} s={[3, 10, 6]} /><path d={rr(-40, -480, 80, 170, 18)} fill="#2a3566" /></g>)}</g>
      <path d="M850 520H920M1010 520H1150" stroke="#e2682f" strokeWidth={15} strokeDasharray="24 20" strokeLinecap="round" /><path d="M935 480l60 80M995 480l-60 80" stroke="#e2682f" strokeWidth={13} strokeLinecap="round" />
    </Scene>
  );
};
const Study: React.FC = () => {
  const { t, on } = useBeat(); const f = on("Danantara", 1, 1), g = on("studying", 3.6, 0.7, back);
  return (
    <Scene mood="day" fg="fence">
      <g transform="translate(380 700)"><Dome x={0} base={0} t={t} /></g>
      <g transform="translate(1640 560) scale(0.8)"><Factory x={0} base={0} t={t} /></g>
      <path d="M560 640H1000V760H1240" stroke="#17605c" strokeWidth={62} fill="none" strokeLinejoin="round" /><path d="M560 628H1000" stroke="#9fe0d4" strokeWidth={11} />
      <path d={`M560 640H${560 + 360 * f}`} stroke="#ffd24a" strokeWidth={22} strokeDasharray="22 18" strokeDashoffset={-t * 30} />
      {/* katup tertutup */}
      <g transform="translate(1000 640)"><circle r={70} fill="#2c2456" /><circle r={52} fill="#e2682f" /><path d="M-52 0H52M0 -52V52" stroke="#fff6dc" strokeWidth={14} strokeLinecap="round" /><circle r={15} fill="#2c2456" /></g>
      <Purse x={1380} y={830} s={1.1} full={0} t={t} />
      <Glass x={1000} y={400} s={0.85 * g} />
    </Scene>
  );
};

/* s37 */
const Islands: React.FC = () => {
  const { t, on } = useBeat(); const h = on("home", 2.6, 0.8, back), s = on("import", 0.6, 3);
  return (
    <Scene mood="dusk" city={false} horizon={140} z={[1, 1.08]} at={[960, 560]}>
      <path d="M-400 150H2400V1500H-400Z" fill="#3d6f8e" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-300 ${220 + i * 105}${Array.from({ length: 15 }, () => "q45 -14 90 0t90 0").join("")}`} stroke="#8fc4d0" strokeWidth={5} fill="none" strokeDasharray="90 150" strokeDashoffset={-t * 24 - i * 40} opacity={0.7} />)}
      {["M90 250Q220 190 330 290T610 560Q700 690 610 700Q470 650 360 500T90 250Z", "M640 360Q760 230 920 280Q1010 330 960 440Q920 560 780 540Q650 500 640 360Z", "M590 730Q800 700 1010 740T1400 800Q1430 850 1300 846Q1000 830 700 790Q560 770 590 730Z", "M1100 400Q1160 320 1220 380Q1190 430 1280 440Q1250 500 1180 480Q1190 570 1130 560Q1090 480 1100 400Z", "M1450 470Q1560 400 1700 450T1850 610Q1760 650 1660 570T1450 470Z", "M1460 800l60 -14 40 28 -66 18ZM1580 826l74 -6 20 26 -70 8Z"].map((d, i) => <g key={i}><path d={d} fill="#5a3c68" transform="translate(0 18)" /><Shade d={d} tones={["#3f6a4a", "#5a8a5a", "#8fb070", "#e8d8a0"]} L={L} s={[4, 14, 8]} /></g>)}
      <circle cx={760} cy={752} r={16} fill="#dc4430" stroke="#fff6dc" strokeWidth={6} />
      <path d="M1210 806Q990 650 770 752" stroke="#ffd24a" strokeWidth={11} fill="none" strokeDasharray="24 18" strokeDashoffset={t * 46} opacity={h} />
      <Glow x={1210} y={790} r={190} color="#ffd24a" p={h} t={t} /><g transform="translate(1210 806) scale(0.34)"><Factory x={0} base={0} t={t} /></g>
      <g transform={`translate(${mix(640, 120, s)} ${mix(600, 880, s)})`}><path d="M-90 -20H90L66 22H-70Z" fill="#454a8c" /><path d="M-60 -20h40v-30h-40Z" fill="#fff6dc" /><path d="M-4 -20h72v-20h-72Z" fill="#f2c63e" /></g>
      <circle cx={760} cy={752} r={34 + (t % 1) * 30} fill="none" stroke="#fff6dc" strokeWidth={4} opacity={1 - (t % 1)} />
    </Scene>
  );
};
const FiveFields: React.FC = () => {
  const { t, on } = useBeat();
  const ks = [on("enough", 0.8, 0.6, back), on("quality", 2.2, 0.6, back), on("dates", 4, 0.6, back), on("contracts", 4.8, 0.6, back), on("people", 5.6, 0.6, back)];
  const pos: [number, number][] = [[360, 400], [960, 320], [1560, 400], [560, 770], [1360, 770]];
  return (
    <Scene mood="dusk" city={false} horizon={220}>
      <ellipse cx={960} cy={560} rx={700} ry={270} fill="none" stroke="#d8b496" strokeWidth={34} /><ellipse cx={960} cy={560} rx={700} ry={270} fill="none" stroke="#7a4c4c" strokeWidth={18} strokeDasharray="8 15" />
      <SideTrain x={960 + 190 * Math.sin(t * 0.5)} y={600} s={0.65} n={3} t={t} moving />
      {pos.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={0} cy={26} rx={190} ry={44} fill="#4a2c52" opacity={0.55} /><ellipse cx={0} cy={8} rx={180} ry={42} fill="#ead3ab" />
        <g opacity={0.35 + 0.65 * ks[i]} transform={`scale(${0.85 + 0.15 * ks[i]})`}>
          {i === 0 && [0, 1, 2].map((k) => <SideTrain key={k} x={(k - 1) * 22} y={20 - k * 50} s={0.4} n={3} t={t} />)}
          {i === 1 && <><SideTrain x={-30} y={10} s={0.55} n={2} t={t} /><Glass x={50} y={-70} s={0.55} /></>}
          {i === 2 && <g transform="translate(0 10)"><Shade d={rr(-80, -170, 160, 170, 20)} tones={PAPER} L={L} s={[3, 10, 6]} /><path d="M-80 -124V-150Q-80 -170 -60 -170H60Q80 -170 80 -150V-124Z" fill="#dc4430" />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={-48 + (k % 4) * 32} cy={-92 + Math.floor(k / 4) * 32} r={9} fill={k === 6 ? "#2c8c86" : "#cdb488"} />)}</g>}
          {i === 3 && <g transform="translate(0 14) scale(0.34)"><Factory x={0} base={0} t={t} /></g>}
          {i === 4 && [-90, -45, 0, 45, 90].map((a, k) => <g key={a} transform={`translate(${a} ${10 + (k % 2) * 8})`}><path d="M-18 0v-52Q-18 -76 0 -76Q18 -76 18 -52V0Z" fill={["#dc4430", "#2c8c86", "#6a5e98", "#f2762f", "#17605c"][k]} /><circle cy={-92} r={17} fill="#a8694c" /></g>)}
        </g></g>)}
    </Scene>
  );
};
const TwoRails: React.FC = () => {
  const { t, on } = useBeat(); const a = on("Ambition", 0.2, 1.4), b = on("capacity", 1.4, 1.6);
  return (
    <Scene mood="dusk" fg="leaves" horizon={330}>
      <Platform y={760} x0={1560} x1={2200} crowd={0} t={t} roof={false} />
      {[1640, 1720, 1800].map((x, i) => <g key={x} transform={`translate(${x} 752)`}><path d="M-18 0v-56Q-18 -80 0 -80Q18 -80 18 -56V0Z" fill={["#dc4430", "#2c8c86", "#6a5e98"][i]} /><circle cy={-96} r={18} fill="#cd8c66" /></g>)}
      <Rail y={470} x0={100} x1={100 + 1450 * a} dashed /><Glow x={100 + 1450 * a} y={470} r={150} color="#fff0a8" t={t} />
      <Rail y={750} x0={100} x1={100 + 940 * b} />
      <path d={`M${100 + 940 * b} 750H1550`} stroke="#fff6dc" strokeWidth={6} strokeDasharray="6 28" opacity={0.7} />
      <SideTrain x={100 + 940 * b - 220} y={746} s={0.62} n={3} t={t} />
      <Bird x={1530} y={850} s={0.36} t={t} />
    </Scene>
  );
};

/* s32 */
const Queue: React.FC = () => {
  const { t } = useBeat();
  return (
    <Scene mood="dusk" fg="fence">
      <Rail y={750} />
      <PriceLine x0={1380} x1={1620} y={748} h={290} />
      {[0, 1, 2, 3].map((i) => <SideTrain key={i} x={1040 - i * 480 + seg(t, 0, 4, Easing.out(Easing.quad)) * 130} y={747} s={0.72} n={2} t={t} ghost />)}
      {[0, 1, 2].map((i) => <SideTrain key={i} x={760 - i * 400 + seg(t, 0.3, 4.5) * 100} y={500 - i * 6} s={0.4} n={3} t={t} ghost />)}
    </Scene>
  );
};
const TwentyThree: React.FC = () => {
  const { t, at } = useBeat(); const k = at("twenty-three", 2);
  return (
    <Scene mood="dusk" city={false} horizon={200}>
      {Array.from({ length: 23 }, (_, i) => { const col = i % 5, row = Math.floor(i / 5), p = seg(t, k - 1 + i * 0.07, k - 0.7 + i * 0.07, back); return <g key={i} transform={`translate(${200 + col * 220 + row * 10} ${290 + row * 118}) scale(${p})`}><SideTrain x={0} y={0} s={0.3} n={3} t={t} ghost /></g>; })}
      <g transform="translate(1530 810)"><ellipse cx={14} cy={6} rx={260} ry={22} fill="#2c1a4a" opacity={0.35} /><Shade d={rr(-250, -150, 500, 46, 16)} tones={WOOD} L={L} s={[3, 10, 6]} />{[-200, 200].map((a) => <Shade key={a} d={rr(a - 18, -108, 36, 110, 9, 3)} tones={WOOD} L={L} s={[2, 7, 4]} />)}</g>
      <Folder x={1530} y={660} s={1.15} kind="contract" open={1} />
      {/* pena menggantung: belum ditandatangani */}
      <g transform={`translate(1640 ${330 + Math.sin(t * 2) * 14}) rotate(24)`}><path d="M0 -90V50" stroke="#2c2456" strokeWidth={30} strokeLinecap="round" /><path d="M-15 50L0 92L15 50Z" fill="#ffc233" /></g>
      <path d="M1440 590h180" stroke="#6a5e98" strokeWidth={5} strokeDasharray="12 10" />
    </Scene>
  );
};

/* s33 */
const Riders: React.FC = () => {
  const { t, at } = useBeat();
  return <Scene mood="day" city={false} horizon={300} z={[1.1, 1]}><MapBase t={t} riders={seg(t, 0.4, at("million", 3.2) + 0.6, io)} /></Scene>;
};
const Looking: React.FC = () => {
  const { t, on } = useBeat(); const p = on("questions", 2, 1);
  return (
    <Scene mood="day" horizon={420} z={[1.06, 1]}>
      <path d="M-300 330Q500 270 960 320T2220 300" stroke="#c9861c" strokeWidth={30} fill="none" /><path d="M-300 322Q500 262 960 312T2220 292" stroke="#ffe08a" strokeWidth={8} fill="none" />
      {Array.from({ length: 6 }, (_, i) => { const x = ((i * 380 + t * 130) % 2280) - 200; return <Coin key={i} x={x} y={300 + Math.sin(x * 0.004) * 22} r={34} />; })}
      {[300, 1620].map((x) => <path key={x} d={`M${x} 320V720`} stroke="#6a5e98" strokeWidth={26} />)}
      <Rail y={690} /><SideTrain x={480} y={686} s={0.75} n={3} t={t} />
      <Platform y={815} crowd={13} t={t} roof={false} />
      <Bird x={1330} y={850} s={0.62} t={t} />
      <Glass x={mix(1470, 1330, p)} y={mix(690, 460, p)} s={1} />
    </Scene>
  );
};

/* s34: kembali ke empat pertanyaan */
const Q1: React.FC = () => { const { t, on } = useBeat(); return <Scene mood="warm" fg="fence"><Rail y={760} /><Flag x={560} y={750} p={1} t={t} s={1.9} /><Folder x={1250} y={780} s={1.25} kind="reply" open={0.45} /><path d={rr(1360, 290, 200, 200, 100)} fill="none" stroke="#6a5e98" strokeWidth={9} strokeDasharray="22 16" opacity={on("accepted", 2.8, 0.5)} /><Quest x={1460} y={390} p={on("accepted", 2.8, 0.5, back)} t={t} /></Scene>; };
const Q2: React.FC = () => { const { t, on } = useBeat(); return <Scene mood="warm" fg="leaves" z={[1, 1.1]} at={[900, 580]}><g transform="translate(1620 640) scale(0.9)"><Factory x={0} base={0} t={t} /></g><g transform="translate(250 640) scale(0.9)"><Depot x={0} base={0} t={t} /></g><Rail y={750} /><path d="M1300 640C1100 560 800 560 600 640" stroke="#e2682f" strokeWidth={11} fill="none" strokeDasharray="24 20" /><Coin x={1000} y={660} r={92} /><Quest x={1000} y={380} p={on("much", 2.4, 0.5, back)} t={t} s={1.4} /></Scene>; };
const Q3: React.FC = () => {
  const { t, on } = useBeat(); const p = on("estimate", 2.4, 0.8, back);
  return <Scene mood="warm" city={false} horizon={240}>{Array.from({ length: 23 }, (_, i) => <SideTrain key={i} x={930 + (i % 4) * 230 + Math.floor(i / 4) * 8} y={330 + Math.floor(i / 4) * 94} s={0.28} n={3} t={t} ghost />)}<Rail y={826} /><PriceLine x0={200} x1={640} y={820} h={430} p={Math.max(0.5, p)} /><path d={rr(330, 560, 180, 256, 12)} fill="none" stroke="#fff6dc" strokeWidth={7} strokeDasharray="20 15" /><Quest x={420} y={680} p={p} t={t} /></Scene>;
};
const Q4: React.FC = () => {
  const { t, on } = useBeat(); const a = on("quality", 1.6, 0.6, back), b = on("delivery", 2.6, 0.6, back);
  return (
    <Scene mood="warm" city={false} horizon={380}>
      <g transform="translate(300 450) scale(0.9)"><Factory x={0} base={0} t={t} /></g>
      <Rail y={720} />
      {[0, 1, 2].map((i) => <SideTrain key={i} x={150 + i * 300 + Math.sin(t + i) * 8} y={716} s={0.45} n={2} t={t} ghost />)}
      <g transform={`translate(1130 600) scale(${0.7 + 0.3 * a})`} opacity={0.4 + 0.6 * a}><ellipse rx={108} ry={185} fill="none" stroke="#17605c" strokeWidth={42} /><ellipse rx={108} ry={185} fill="none" stroke="#9fe0d4" strokeWidth={12} strokeDasharray="60 40" strokeDashoffset={t * 50} /></g>
      <g opacity={0.4 + 0.6 * b}><path d="M1560 720V540" stroke="#4a3458" strokeWidth={24} /><Clock5 x={1560} y={430} r={125} t={t} speed={60} /></g>
    </Scene>
  );
};

/* s35 */
const Signed: React.FC = () => {
  const { t, on } = useBeat(); const p = on("explainable", 4, 0.8, back), tr = on("arrive", 6, 1.6);
  return (
    <Scene mood="warm" fg="leaves">
      <g transform="translate(330 750)"><Shade d={rr(-190, -150, 380, 40, 14)} tones={WOOD} L={L} s={[3, 10, 6]} />{[-150, 150].map((a) => <Shade key={a} d={rr(a - 17, -114, 34, 116, 9, 3)} tones={WOOD} L={L} s={[2, 7, 4]} />)}<Folder x={0} y={-152} s={1} kind="contract" open={0.9} stamp /></g>
      <Rail y={790} />
      <PriceLine x0={690} x1={950} y={786} h={300} />
      {p > 0 && <Glow x={820} y={480} r={250} color="#9fe0d4" p={0.7 * p} t={t} />}
      <SideTrain x={mix(2400, 1450, tr)} y={786} s={0.78} n={3} t={t} moving={tr > 0 && tr < 1} />
      {tr < 1 && <g opacity={1 - tr}><SideTrain x={1450} y={786} s={0.78} n={3} t={t} ghost /></g>}
      <Bird x={1830} y={855} s={0.34} t={t} />
    </Scene>
  );
};
const WholeWay: React.FC = () => {
  const { t, dur } = useBeat();
  const k = seg(t, 0.1, Math.max(3, dur - 0.1), io), x = mix(960, 2660, k);
  const cam: Cam = { x: mix(900, 2200, k), y: 570, z: mix(0.72, 0.95, k) };
  return <Frame vignette={0.34}><Ground t={t} cam={cam} /><Layer cam={cam} d={1}><MoneyWorld t={t} gate={seg(x, 1150, 1400)} /><g transform={`translate(${x} ${TRUNK_Y - 4})`}><Glow x={0} y={-70} r={230} color="#fff0a8" p={0.7} t={t} /><SideTrain x={0} y={0} s={0.9} n={3} t={t} moving /></g></Layer></Frame>;
};

/* s36: kembali ke peron pembuka */
const DuskSky: React.FC = () => (
  <g><rect x={-400} y={-300} width={2720} height={1700} fill="#3b1f5e" />{[["#4a2768", 120], ["#6d3f7a", 250], ["#9a4f7c", 340], ["#c96672", 415], ["#e98466", 475], ["#f3a15f", 525], ["#ffc27a", 565]].map(([c, y]) => <path key={String(y)} d={`M-400 ${y}C300 ${Number(y) - 26} 900 ${Number(y) + 22} 1500 ${Number(y) - 14}S2200 ${y} 2320 ${y}V1400H-400Z`} fill={String(c)} />)}<circle cx={1560} cy={520} r={210} fill="#ffd08a" opacity={0.28} /><circle cx={1560} cy={520} r={96} fill="#ffe3a8" /></g>
);
const Platform0: React.FC<{ t: number; k: number; cam: Cam; children?: React.ReactNode }> = ({ t, k, cam, children }) => (
  <Frame vignette={0.42}>
    <Layer cam={cam} d={0}><DuskSky /></Layer>
    <Layer cam={cam} d={0.25}><FarCity x0={-300} x1={2300} base={610} seed={31} fill="#9a5a86" hi="#ffb98e" t={t} lights={0.04} gap={[1430, 1700]} /></Layer>
    <Layer cam={cam} d={1}><Station t={t} /><Train k={k} t={t} glow={0.8} />{children}</Layer>
  </Frame>
);
const Home: React.FC = () => {
  const { t, dur, on } = useBeat(); const step = on("questions", 2.6, 1.4);
  const cam: Cam = { x: 980, y: 540, z: mix(1.02, 1.07, seg(t, 0, Math.max(4, dur), Easing.inOut(Easing.sin))) };
  return (
    <Platform0 t={t} k={1} cam={cam}>
      <Crowd t={t} wind={0} />
      <g transform="translate(925 590)"><Glow x={0} y={0} r={140} color="#ffd66a" t={t} /><Coin x={0} y={0} r={54} /></g>
      <Bird x={mix(330, 640, step)} y={846 - Math.abs(Math.sin(step * Math.PI * 4)) * 18} s={0.46} t={t} expr="happy" />
      <Glass x={mix(420, 740, step)} y={660} s={0.65} />
    </Platform0>
  );
};
const NextStory: React.FC = () => {
  const { t, dur } = useBeat(); const k = seg(t, 0, Math.max(3, dur), io);
  return (
    <Scene mood="dusk" horizon={520} city={false} sunX={1500} z={[1, 1.06]} at={[1100, 520]}>
      <path d="M-300 560H2220V1100H-300Z" fill="#6d4f7e" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-300 ${600 + i * 55}${Array.from({ length: 15 }, () => "q45 -12 90 0t90 0").join("")}`} stroke="#e8a0a0" strokeWidth={5} fill="none" strokeDasharray="80 140" strokeDashoffset={-t * 26 - i * 50} />)}
      <g transform={`translate(${mix(1360, 1620, k)} 560) scale(${mix(1, 0.7, k)})`} fill="#2c1a4a"><path d="M-230 -40H220L170 20H-190Z" /><path d="M-200 -40v-80h60v80ZM-110 -40v-44h96v44ZM0 -40v-44h96v44Z" /></g>
      <path d="M-300 830H2220V1100H-300Z" fill="#8e5c76" /><Rail y={850} />
      <SideTrain x={mix(420, 1180, k)} y={846} s={mix(1.05, 0.7, k)} n={3} t={t} moving />
    </Scene>
  );
};

/* thumbnail: komposisi diam; teks ditambahkan komponen Thumbnail */
const ThumbHero: React.FC = () => { const { t } = useShot(); return <Platform0 t={1.3 + t * 0} k={1} cam={{ x: 700, y: 540, z: 1.04 }}><PriceLine x0={960} x1={1420} y={880} h={330} /><Glass x={1350} y={560} s={1.05} /></Platform0>; };
const ThumbFlag: React.FC = () => (
  <Platform0 t={1.3} k={0.92} cam={{ x: 720, y: 540, z: 1.04 }}><g transform="translate(1330 610) rotate(-6) scale(1.2)"><AuditFolder t={0.4} /></g><Flag x={760} y={860} p={1} t={0.2} s={1.5} /></Platform0>
);
const ThumbShortA: React.FC = () => (
  <Scene mood="dusk" horizon={520}><PriceLine x0={750} x1={1170} y={896} h={330} /><Rail y={900} /><SideTrain x={960} y={896} s={0.9} n={2} t={1} /><Glass x={990} y={460} s={1.1} /></Scene>
);
const ThumbShortB: React.FC = () => (
  <Scene mood="dusk" horizon={520}><Rail y={680} /><Rail y={900} /><SideTrain x={960} y={676} s={0.86} n={2} t={1} ghost /><SideTrain x={960} y={896} s={0.86} n={2} t={1} ghost /><Quest x={960} y={440} p={1.4} t={0.3} /></Scene>
);

export const act3 = {
  s24: [shot(NoCause, {}), shot(SevenIn, { labels: { "7 PULLED": [1200, 250, "none"] } })],
  s25: [shot(IntoShed, {}), shot(Stations, { labels: { CHECKS: [370, 250, "down"], TESTING: [1570, 250, "down"] } })],
  s27: [shot(SixBack, { labels: { "6 BACK": [1250, 230, "none"] } })],
  s26: [shot(October, { labels: { "INKA APOLOGIZED": [1040, 280, "down"] } }), shot(Eighth, { labels: { "EIGHTH TRAIN": [660, 300, "down"], "500 TESTS": [1620, 140, "down"] } }), shot(ThreeLanes, {})],
  s28: [shot(FactoryPurse, { from: [1300, 640] }), shot(Rating, { labels: { "CREDIT RATING": [640, 150, "down"], idB: [920, 840, "none"] } })],
  s29: [shot(Chain, { labels: { "TIGHT CASH": [300, 440, "down"], "ONE CUSTOMER": [1600, 520, "down"] } }), shot(Loop, { labels: { "WORKING CAPITAL": [960, 500, "none"] } })],
  s30: [shot(TwoClocks, { labels: { "PARTS NOW": [430, 480, "none"], "PAYMENT LATER": [1490, 480, "none"] } })],
  s31: [shot(Apart, {}), shot(Study, { labels: { "UNDER STUDY": [1000, 250, "down"] }, from: [1000, 640] })],
  s37: [shot(Islands, { labels: { "BUILT AT HOME": [1210, 600, "down"] } }), shot(FiveFields, { labels: { ENOUGH: [360, 210, "down"], QUALITY: [960, 130, "down"], "ON TIME": [1560, 190, "down"] } }), shot(TwoRails, {})],
  s32: [shot(Queue, {}), shot(TwentyThree, { labels: { "23 MORE": [600, 160, "none"], PLANNED: [1530, 200, "none"] }, from: [1300, 500] })],
  s33: [shot(Riders, { labels: { "349 MILLION": [1540, 760, "none"] } }), shot(Looking, {})],
  s34: [shot(Q1, {}), shot(Q2, {}), shot(Q3, { labels: { "WITHIN ESTIMATE?": [420, 280, "down"] } }), shot(Q4, { labels: { QUALITY: [1130, 340, "down"], DELIVERY: [1560, 230, "down"] } })],
  s35: [shot(Signed, {}), shot(WholeWay, { drift: false })],
  s36: [shot(Home, { drift: false }), shot(NextStory, {})],
  thumbA: [shot(ThumbHero, { drift: false, focus: 1300 })],
  thumbB: [shot(ThumbFlag, { drift: false, focus: 1300 })],
  thumbS1: [shot(ThumbShortA, { drift: false })],
  thumbS2: [shot(ThumbShortB, { drift: false })],
};

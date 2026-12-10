// T02-007: scene di luar hero (s01-s09, s16-s48, thumbnail). Gambar dirakit dari primitif parts/tpl.tsx; putaran pertama, skor jujur di 04-still.json.
import React from "react";
import { Easing } from "remotion";
import { R, mix, seg, shot } from "@r3";
import { Shade, f1, rr } from "@r3/art";
import type { ShotsModule } from "@r3";
import { Balance, Cake, Calendar, Coin, Dots, Flag, GOLD, Hornbill, INDIGO, Ledger, Pill2, RED, Sc, Slice, Stack, Station, TEAL_T, Train, WOOD, House, Tree, tw, Ctx, Bg } from "./tpl";
import { Girder, Worker, poly } from "./pabrik";
import { LIGHT } from "./pabrik";

const lab = (...texts: string[]) => Object.fromEntries(texts.map((x, i) => [x, [330, 90 + i * 90, "none"] as [number, number, "none"]])) as Record<string, [number, number, "none"]>;
const mk = (bg: Bg, render: (c: Ctx) => React.ReactNode, labels: string[] = [], o: { focus?: number; zoom?: [number, number]; motes?: boolean } = {}) => {
  const C: React.FC = () => <Sc bg={bg} zoom={o.zoom} motes={o.motes}>{render}</Sc>;
  return shot(C, { labels: labels.length ? lab(...labels) : undefined, drift: false, focus: o.focus ?? 960 });
};
const up = (t: number, a: number, d = 0.5) => seg(t, a, a + d, Easing.out(Easing.cubic));

const Hills: React.FC<{ base?: number }> = ({ base = 760 }) => (
  <g>
    {[[-200, 1000, 300, "#a5c9b4"], [700, 1200, 360, "#8fbfa4"], [1500, 900, 260, "#a5c9b4"]].map(([x, w, h, c], i) => <path key={i} d={`M${x} ${base}Q${(x as number) + (w as number) / 2} ${base - (h as number) * 1.6} ${(x as number) + (w as number)} ${base}Z`} fill={c as string} />)}
    <path d={`M-100 ${base}H2100V1100H-100Z`} fill="#6fa68a" />
  </g>
);
const Pair: React.FC<{ t: number; a?: number; glow?: number }> = ({ t, a = 1, glow = 0 }) => (
  <g opacity={a}><Slice x={240} base={520} w={560} flag="cn" t={t} /><Slice x={1020} base={520} w={560} flag="id" t={t} glow={glow} /></g>
);
const Folder: React.FC<{ x: number; y: number; flag: "cn" | "jp"; open?: number; stamp?: boolean; s?: number }> = ({ x, y, flag, open = 0, stamp, s = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={230} ry={16} fill="#1d1230" opacity={0.25} />
    {[0,1,2].map((i) => <rect key={i} x={-190 + i * 14} y={-206 - i * 8} width={380} height={40} rx={4} fill={i % 2 ? "#f1e6cf" : "#fffaf0"} stroke="#c9bba0" strokeWidth={2} />)}
    <path d="M-210 -180h120l16 -34h110l16 34" fill="#a8783a" />
    <Shade d={rr(-210, -180, 420, 190, 10, 6)} tones={["#6a4a20", "#a8783a", "#d8a860", "#fff0c0"]} L={LIGHT} s={[3, 7, 5]} />
    {open > 0 && <g opacity={open}><rect x={-190} y={-170} width={380} height={170} rx={6} fill="#fffaf0" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-160 ${-140 + i * 22}h${240 - (i % 3) * 30}`} stroke="#c9bba0" strokeWidth={4} />)}{stamp && <g transform="rotate(-14) translate(90 -60)"><circle r={54} fill="none" stroke="#d52b1e" strokeWidth={8} /><text textAnchor="middle" y={10} fontSize={26} fontWeight={900} fill="#d52b1e" fontFamily="Avenir Next, Arial">GUARANTEE</text></g>}</g>}
    <rect x={-210} y={-120} width={420} height={18} fill="#6a4a20" opacity={0.35} />
    {[-130, -40, 50, 140].map((px) => <rect key={px} x={px} y={-90} width={60} height={8} rx={4} fill="#fff0c0" opacity={0.55} />)}
    <Flag x={-150} y={-300} kind={flag} s={0.55} />
  </g>
);
const Piggy: React.FC<{ x: number; y: number; s?: number; ribbon?: boolean }> = ({ x, y, s = 1, ribbon }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={150} ry={14} fill="#1d1230" opacity={0.25} />
    <Shade d="M-130 -60C-130 -150 130 -150 130 -60C130 0 70 10 60 10H-60C-100 10 -130 0 -130 -60Z" tones={["#a8426a", "#d9708f", "#f4a0b8", "#ffd9e4"]} L={LIGHT} s={[4, 9, 7]} />
    <circle cx={100} cy={-80} r={10} fill="#4a2a30" /><rect x={-40} y={-135} width={80} height={10} rx={5} fill="#4a2a30" /><path d="M-110 -120l-6-30 28 14z" fill="#d9708f" />
    {[-90, 70].map((lx) => <rect key={lx} x={lx} y={6} width={26} height={30} rx={8} fill="#a8426a" />)}
    {ribbon && <g><path d="M-26 -134Q-34 -60 -24 8H24Q34 -60 26 -134Z" fill="#e2482f" /><path d="M0 -138l-46 -30l8 40zM0 -138l46 -30l-8 40z" fill="#c2392c" /><circle cx={0} cy={-138} r={9} fill="#e2482f" /></g>}
  </g>
);
const Map2: React.FC<{ routes: { d: string; c: string; dash?: string; p?: number }[]; dots?: [number, number][] }> = ({ routes, dots = [] }) => (
  <g>{routes.map((r, i) => <path key={i} d={r.d} stroke={r.c} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={r.p !== undefined ? 1 : r.dash} strokeDashoffset={r.p !== undefined ? 1 - r.p : 0} />)}{dots.map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y + 8} rx={16} ry={6} fill="#00000040" /><path d={`M${x} ${y + 6}c-26 -26 -22 -52 0 -52c22 0 26 26 0 52z`} fill="#e2482f" stroke="#fffaf0" strokeWidth={4} /><circle cx={x} cy={y - 28} r={8} fill="#fffaf0" /></g>)}</g>
);
const Meter: React.FC<{ x: number; base: number; fill: number; label: string; color: string }> = ({ x, base, fill, label, color }) => (
  <g>
    <rect x={x - 70} y={base - 600} width={140} height={600} rx={20} fill="#00000033" />
    <Shade d={rr(x - 60, base - 590, 120, 580, 16, 16)} tones={["#4a4036", "#6b6050", "#8c8070", "#c9bba0"]} L={LIGHT} s={[3, 6, 4]} />
    <rect x={x - 60} y={base - 10 - 580 * fill} width={120} height={580 * fill} rx={14} fill={color} /><rect x={x - 60} y={base - 10 - 580 * fill} width={120} height={14} rx={7} fill="#ffffff55" />
    <text x={x} y={base + 56} textAnchor="middle" fontSize={44} fontWeight={900} fill="#fffaf0" fontFamily="Avenir Next, Arial">{label}</text>
  </g>
);
const Pipe: React.FC<{ y: number; c: string; x0?: number; x1?: number; w?: number }> = ({ y, c, x0 = -100, x1 = 2100, w = 22 }) => <g><rect x={x0} y={y} width={x1 - x0} height={w} rx={w / 2} fill={c} /><rect x={x0} y={y + 3} width={x1 - x0} height={5} rx={2} fill="#ffffff55" /></g>;
const Bucket: React.FC<{ x: number; y: number; t: number; puddle?: number }> = ({ x, y, t, puddle = 0 }) => (
  <g>
    <ellipse cx={x} cy={y + 150} rx={90 + 200 * puddle} ry={14 + 14 * puddle} fill="#7fd0c8" opacity={0.5} />
    <Shade d={`M${x - 100} ${y - 120}H${x + 100}L${x + 76} ${y + 140}H${x - 76}Z`} tones={["#4a5562", "#8d97a6", "#d6dee3", "#fff"]} L={LIGHT} s={[3, 7, 5]} />
    {[0, 1, 2].map((i) => { const k = (t * 0.9 + i / 3) % 1; return <circle key={i} cx={x - 30 + i * 30} cy={y + 130 + k * 70} r={8} fill="#e9b949" opacity={1 - k} />; })}
    <path d={`M${x - 14} ${y + 60}l8 14l8 -14z`} fill="#1d1230" opacity={0.4} />
  </g>
);

export const LAIN: ShotsModule = {
  s01: [
    mk("dusk", ({ t }) => <g><path d={`M-100 -100H2100V1200H-100ZM480 180H1520V660H480Z`} fillRule="evenodd" fill="#3b2f5a" /><rect x={470} y={170} width={1060} height={500} rx={30} fill="none" stroke="#6a5fb8" strokeWidth={14} /><rect x={380} y={770} width={1000} height={36} rx={10} fill="#8a6a48" /><rect x={400} y={806} width={960} height={300} fill="#2c2456" /><Hornbill x={560} y={900} s={1.25} t={t} expr="calm" /><rect x={900} y={700} width={150} height={70} rx={8} fill="#fffaf0" /><path d="M920 720h110M920 740h80" stroke="#c9bba0" strokeWidth={5} />{[0, 1, 2, 3].map((i) => <rect key={i} x={((t * 600 + i * 400) % 2100) - 200} y={400 + (i % 2) * 30} width={10} height={170} fill="#ffe29a" opacity={0.6} />)}</g>, ["CHINESE LOANS"]),
    mk("dusk", ({ t }) => { const lift = up(t, 0.4, 1.4); return <g><Slice x={660} base={820 - lift * 220} w={640} t={t} /><path d={`M-100 820H2100`} stroke="#6a5fb8" strokeWidth={16} /></g>; }, ["TWICE THE PRICE"]),
  ],
  s02: [
    mk("dusk", ({ t }) => <Pair t={t} />),
    mk("dusk", ({ t }) => <g><Pair t={t} /><Stack x={440} base={900} n={26} unit={8} shown={up(t, 0.2, 2.4)} t={t} /></g>, ["$26M PER KM"]),
    mk("dusk", ({ t }) => <g><Pair t={t} /><Stack x={440} base={900} n={26} unit={8} shown={1} t={t} /><Stack x={1220} base={900} n={51} unit={8} shown={up(t, 0.2, 2.4)} glowFrom={26} t={t} /></g>, ["$51M PER KM"]),
  ],
  s03: [mk("dusk", ({ t }) => { const p = up(t, 0.6, 3.5); return <g><Slice x={200} base={520} w={480} flag="cn" t={t} /><Slice x={760} base={520} w={480} flag="id" t={t} /><Stack x={1330} base={900} n={51} unit={8} shown={1} glowFrom={26} t={t} /><Stack x={310} base={900} n={26} unit={8} t={t} />{Array.from({ length: 142 }, (_, i) => <rect key={i} x={140 + i * 12} y={940} width={9} height={28} rx={2} fill="#7fd0c8" opacity={seg(p * 142, i - 1, i)} />)}</g>; }, ["142 KILOMETRES"])],
  s04: [
    mk("day", ({ t }) => <g><Hills base={800} /><Hornbill x={560} y={900} s={1.5} t={t} expr="idea" /></g>, ["THE MOUNTAINS?"]),
    mk("map", ({ t }) => { const p = up(t, 0.3, 2); return <g><path d="M0 640H760Q900 640 1000 480Q1100 330 1300 330Q1500 330 1600 470L1800 640H2000V900H0Z" fill="#8fbfa4" /><path d="M0 640H760Q900 640 1000 480Q1100 330 1300 330Q1500 330 1600 470L1800 640H2000" fill="none" stroke="#fffaf0" strokeWidth={8} />{Array.from({ length: 6 }, (_, i) => <g key={i} opacity={seg(p * 6, i, i + 1)}><rect x={90 + i * 110} y={560} width={16} height={80} fill="#8c8070" /></g>)}<rect x={60} y={540} width={680} height={26} fill="#cdbfa5" opacity={p} /><path d="M1100 420Q1100 360 1170 360Q1240 360 1240 420V480H1100Z" fill="#1d1812" opacity={up(t, 1.6)} /><path d="M1420 400Q1420 350 1480 350Q1540 350 1540 400V460H1420Z" fill="#1d1812" opacity={up(t, 2.0)} /></g>; }, ["BRIDGES", "TUNNELS"]),
  ],
  s05: [
    mk("map", ({ t }) => { const n = Math.floor(t / 0.28); return <g><path d="M-100 820Q500 300 1000 280Q1500 300 2100 820Z" fill="#8fbfa4" />{Array.from({ length: 13 }, (_, i) => { const x = 220 + i * 120, y = 820 - Math.sin(((x + 100) / 2200) * Math.PI) * 460 + 80; return <g key={i}><path d={`M${x - 30} ${y + 70}V${y + 20}Q${x - 30} ${y - 20} ${x} ${y - 20}Q${x + 30} ${y - 20} ${x + 30} ${y + 20}V${y + 70}Z`} fill="#1d1812" />{i < n && <circle cx={x} cy={y + 20} r={12} fill="#fff1c9" />}</g>; })}</g>; }, ["13 TUNNELS"]),
    mk("day", ({ t }) => { const x = ((t * 140) % 1500) - 200; return <g><rect x={-100} y={760} width={2200} height={22} fill="#7a6a4a" opacity={0.8} />{[0, 1, 2].map((i) => <Slice key={i} x={-120 + i * 720} base={820} w={700} t={t} />)}<Train x={x} base={540} s={0.5} len={760} /></g>; }, ["83 KM UP"]),
  ],
  s06: [
    mk("map", ({ t }) => <Map2 routes={[{ d: "M260 700Q600 560 900 640T1500 540", c: "#e2482f", p: up(t, 0.3, 1.8) }, { d: "M300 460Q700 340 1000 420T1600 330", c: "#2c8c86", p: up(t, 1.2, 1.8) }]} dots={[[260, 700], [1500, 540], [300, 460], [1600, 330]]} />),
    mk("soil", ({ t }) => <g><Meter x={760} base={880} fill={0.69 * up(t, 0.3, 1.2)} label="CHINA" color="#e2482f" /><Meter x={1160} base={880} fill={0} label="WHOOSH" color="#2c8c86" /></g>, ["69%"]),
    mk("soil", ({ t }) => <g><Meter x={760} base={880} fill={0.69} label="CHINA" color="#e2482f" /><Meter x={1160} base={880} fill={0.7 * up(t, 0.3, 1.2)} label="WHOOSH" color="#2c8c86" /></g>, ["70%"]),
  ],
  s07: [
    mk("day", ({ t }) => <g>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170 - 60} y={860 + (i % 2) * 20} width={150} height={190} fill={i % 2 ? "#e8d08a" : "#cfae62"} opacity={0.9} />)}{[0, 1, 2].map((i) => <Slice key={i} x={-120 + i * 720} base={780} w={700} t={t} />)}</g>, ["FLAT FARMLAND"]),
    mk("day", ({ t }) => <g>{[0, 1, 2].map((i) => <Slice key={i} x={-120 + i * 720} base={780} w={700} t={t} />)}<Worker x={560} base={880} h={90} t={t} seed={2} /><Worker x={1100} base={900} h={90} t={t} seed={5} wave /><House x={820} base={880} /><House x={1400} base={900} s={0.9} /><Tree x={300} base={880} /></g>, ["LESS LAND"]),
  ],
  s08: [
    mk("dusk", ({ t }) => <g><Pair t={t} glow={0.8} /><Stack x={440} base={900} n={26} unit={8} t={t} /><Stack x={1220} base={900} n={51} unit={8} glowFrom={26} t={t} /></g>),
    mk("dusk", ({ t }) => <g><Slice x={1020} base={520} w={560} flag="id" t={t} /><Stack x={1220} base={900} n={51} unit={8} glowFrom={26} t={t} /><Hornbill x={640} y={900} s={1.4} t={t} expr="confused" /></g>, ["WHERE TO?"]),
  ],
  s09: [
    mk("office", ({ t }) => <g><rect x={120} y={700} width={1680} height={50} rx={10} fill="#a8703c" /><rect x={120} y={750} width={1680} height={20} fill="#4a2a10" opacity={0.5} />{[0, 1, 2].map((i) => <Slice key={i} x={200 + i * 560} base={700} w={440} t={t} />)}</g>),
    mk("office", ({ t }) => <g><rect x={120} y={700} width={1680} height={50} rx={10} fill="#a8703c" /><Slice x={420} base={700} w={560} flag="eu" t={t} /><Stack x={1180} base={900} n={32} unit={8} shown={up(t, 0.3, 1.5)} t={t} /></g>, ["EUROPE $25-39M"]),
    mk("office", ({ t }) => <g><rect x={120} y={700} width={1680} height={50} rx={10} fill="#a8703c" /><Slice x={420} base={700} w={560} flag="cn" t={t} /><Stack x={1180} base={900} n={19} unit={8} shown={up(t, 0.3, 1.5)} t={t} /></g>, ["CHINA $17-21M"]),
  ],
  s16: [
    mk("room", ({ t }) => <g><Cake x={1060} base={860} s={1.4} /><Hornbill x={560} y={900} s={1.5} t={t} expr="happy" /></g>, ["ONE CAKE"]),
    mk("room", ({ t }) => { const k = up(t, 0.5, 1.2); return <g><Cake x={480} base={860} s={1} /><Shade d="M820 780V560H1220V780Z" tones={["#2b303b", "#4a5562", "#7d8b97", "#d6dee3"]} L={LIGHT} s={[4, 8, 6]} /><Shade d="M1300 780V440Q1300 380 1420 380Q1540 380 1540 440V780Z" tones={["#4a2a20", "#7a4a38", "#a5654a", "#d8997a"]} L={LIGHT} s={[4, 8, 6]} /><rect x={1180} y={420} width={52} height={mix(10, 560, k)} fill="#fffaf0" stroke="#c9bba0" strokeWidth={3} /><text x={1206} y={470} fontSize={30} fontWeight={900} fill="#c2392c" textAnchor="middle" fontFamily="Avenir Next, Arial">$$$</text></g>; }, ["WHOLE MOULD"]),
  ],
  s17: [
    mk("map", ({ t }) => { const p = up(t, 0.2, 3); const cities: [number, number][] = [[600, 360], [900, 300], [1200, 420], [820, 560], [1100, 640], [700, 760], [1350, 560], [1500, 380]]; return <g><path d="M420 520Q500 300 900 240Q1400 260 1600 440Q1560 720 1100 840Q600 860 420 520Z" fill="none" />{cities.slice(1).map((c, i) => <path key={i} d={`M${cities[0][0]} ${cities[0][1]}L${c[0]} ${c[1]}`} stroke="#e2482f" strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - seg(p, i / 7, (i + 1) / 7 + 0.1)} />)}{cities.map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y + 8} rx={16} ry={6} fill="#00000040" /><path d={`M${x} ${y + 6}c-26 -26 -22 -52 0 -52c22 0 26 26 0 52z`} fill={i === 0 ? "#2c2456" : "#e2482f"} stroke="#fffaf0" strokeWidth={4} /><circle cx={x} cy={y - 28} r={8} fill="#fffaf0" /></g>)}</g>; }, ["10,000 KM"]),
    mk("day", ({ t }) => <g><rect x={200} y={640} width={1000} height={120} fill="#b9ab95" /><Girder ox={240} oy={760} u={22} ends={false} /><Worker x={1380} base={860} h={110} t={t} seed={3} wave /><Balance x={1560} y={520} tilt={-8 * up(t, 0.4, 1)} w={170} left={<Coin x={0} y={-30} r={22} />} right={<Coin x={0} y={-30} r={22} />} /></g>, ["LOWER WAGES"]),
  ],
  s18: [
    mk("map", ({ t }) => <g><path d="M300 380Q700 260 1100 340T1700 420" stroke="#e2482f" strokeWidth={10} fill="none" opacity={0.2} /><path d="M300 520Q800 440 1200 560T1700 640" stroke="#e2482f" strokeWidth={10} fill="none" opacity={0.2} /><path d="M980 600L1200 640" stroke="#e2482f" strokeWidth={16} strokeLinecap="round" /><circle cx={980} cy={600} r={16} fill="#fffaf0" stroke="#2c2456" strokeWidth={5} /><circle cx={1200} cy={640} r={16} fill="#fffaf0" stroke="#2c2456" strokeWidth={5} /></g>, ["ONE LINE"]),
    mk("dusk", ({ t }) => <g><Slice x={600} base={760} w={700} flag="id" t={t} />{[0, 1, 2, 3].map((i) => <rect key={i} x={680 + i * 150} y={430 - 60 * (i % 2)} width={110} height={70 + 60 * (i % 2)} fill={["#8d97a6", "#d9a33c", "#6f7e8c", "#e9b949"][i]} />)}</g>, ["CARRIES IT ALL"]),
  ],
  s19: [
    mk("office", ({ t }) => <g><g><rect x={160} y={680} width={1600} height={60} rx={10} fill="#a8703c" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${200 + i * 130} ${690 + (i % 3) * 14}q60 -8 110 4`} stroke="#6a4420" strokeWidth={3} fill="none" opacity={0.5} />)}<rect x={160} y={680} width={1600} height={8} rx={4} fill="#d8a870" opacity={0.7} /></g><Folder x={640} y={680} flag="jp" /><Folder x={1280} y={680} flag="cn" /></g>),
    mk("office", ({ t }) => <g><g><rect x={160} y={680} width={1600} height={60} rx={10} fill="#a8703c" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${200 + i * 130} ${690 + (i % 3) * 14}q60 -8 110 4`} stroke="#6a4420" strokeWidth={3} fill="none" opacity={0.5} />)}<rect x={160} y={680} width={1600} height={8} rx={4} fill="#d8a870" opacity={0.7} /></g><Folder x={800} y={680} flag="jp" open={up(t, 0.3)} stamp s={1.3} /></g>, ["GOVERNMENT GUARANTEE"]),
  ],
  s20: [
    mk("office", ({ t }) => <g><g><rect x={160} y={680} width={1600} height={60} rx={10} fill="#a8703c" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${200 + i * 130} ${690 + (i % 3) * 14}q60 -8 110 4`} stroke="#6a4420" strokeWidth={3} fill="none" opacity={0.5} />)}<rect x={160} y={680} width={1600} height={8} rx={4} fill="#d8a870" opacity={0.7} /></g><Folder x={800} y={680} flag="cn" open={up(t, 0.3)} s={1.3} /></g>),
    mk("office", ({ t }) => <g><g><rect x={160} y={680} width={1600} height={60} rx={10} fill="#a8703c" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${200 + i * 130} ${690 + (i % 3) * 14}q60 -8 110 4`} stroke="#6a4420" strokeWidth={3} fill="none" opacity={0.5} />)}<rect x={160} y={680} width={1600} height={8} rx={4} fill="#d8a870" opacity={0.7} /></g><Folder x={640} y={680} flag="cn" open={1} /><Piggy x={1300} y={680} s={1.4} ribbon /></g>, ["NO STATE MONEY"]),
    mk("office", ({ t }) => { const k = up(t, 0.3, 1.2); return <g><g><rect x={160} y={680} width={1600} height={60} rx={10} fill="#a8703c" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${200 + i * 130} ${690 + (i % 3) * 14}q60 -8 110 4`} stroke="#6a4420" strokeWidth={3} fill="none" opacity={0.5} />)}<rect x={160} y={680} width={1600} height={8} rx={4} fill="#d8a870" opacity={0.7} /></g><g opacity={mix(1, 0.4, k)}><Folder x={mix(520, 260, k)} y={680} flag="jp" /></g><Folder x={mix(1300, 960, k)} y={680} flag="cn" open={1} s={mix(1, 1.25, k)} /></g>; }, ["CHINA"]),
  ],
  s21: [
    mk("room", ({ t }) => <g><Balance x={1160} y={400} tilt={-14} w={250} left={<Folder x={0} y={0} flag="cn" s={0.3} />} right={<Coin x={0} y={-20} r={30} />} /><Hornbill x={560} y={900} s={1.5} t={t} expr="smug" /></g>),
    mk("dusk", ({ t }) => <g><Slice x={700} base={600} w={560} flag="id" t={t} /><Pill2 x={980} y={310} text="$" size={30} /><Pill2 x={980} y={880} text="$$$$$$$$$$$" size={64} bg="#00000040" fg="#e9b94988" p={up(t, 0.6)} /></g>, ["OPTIMISTIC BUDGET"]),
  ],
  s22: [mk("day", ({ t }) => { const d = up(t, 0, 2.4); return <g transform={`translate(0 ${mix(-300, 0, d)})`}><rect x={-100} y={640} width={2200} height={500} fill="#9a9488" /><rect x={-100} y={760} width={2200} height={40} fill="#4a4a52" /><path d="M-100 780H2100" stroke="#fffaf0" strokeWidth={4} strokeDasharray="40 30" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={140 + i * 360} y={560 - (i % 3) * 40} width={260} height={160 + (i % 3) * 40} fill={["#8d97a6", "#cdbfa5", "#6f7e8c"][i % 3]} />)}{[0, 1, 2, 3, 4, 5].map((i) => <House key={i} x={100 + i * 300} base={940} s={0.9} />)}<path d="M-100 700L2100 880" stroke="#ff9f43" strokeWidth={10} strokeDasharray="30 20" /></g>; }, [], { zoom: [1.1, 1.0] })],
  s23: [mk("city", ({ t }) => { const k = up(t, 0.8, 1.6); return <g><path d="M-100 700H2100" stroke="#ff9f43" strokeWidth={10} strokeDasharray="30 20" />{[0, 1, 2, 3, 4, 5].map((i) => { const on = i === 2 || i === 3; return <g key={i} transform={`translate(${on ? k * (i === 2 ? -120 : 120) : 0} ${on ? -k * 40 : 0})`}><rect x={120 + i * 290} y={on ? 560 : 520} width={230} height={on ? 270 : 310} fill={["#8d97a6", "#cdbfa5", "#6f7e8c"][i % 3]} /><rect x={120 + i * 290} y={on ? 560 : 520} width={230} height={18} fill="#fffaf0" opacity={0.6} /></g>; })}</g>; }, ["LAND", "MOVED"])],
  s24: [mk("soil", ({ t }) => { const k = up(t, 0.6, 1.8); return <g><rect x={-100} y={-100} width={2200} height={400} fill="#cfd8dc" /><rect x={-100} y={300} width={2200} height={14} fill="#7a5a38" /><rect x={760} y={190} width={400} height={110} fill="#8d97a6" /><Pipe y={430 - 90 * k} c="#2c8cc0" x0={-100} x1={2100} /><Pipe y={520} c="#e9b949" w={20} /><Pipe y={610 + 70 * k} c="#e2482f" w={16} /><path d={`M-100 700H2100`} stroke="#ff9f43" strokeWidth={0} /><path d="M760 300V860M1160 300V860" stroke="#ff9f43" strokeWidth={6} strokeDasharray="22 16" /></g>; }, ["PIPES", "CABLES"])],
  s25: [
    mk("dusk", ({ t }) => { const k = up(t, 0.5, 1.5); return <g><Slice x={200} base={600} w={720} t={t} /><Slice x={1100} base={720} w={520} t={t} /><rect x={880 + 20} y={mix(520, 380, k)} width={240} height={mix(10, 150, k)} fill="#cdbfa5" /></g>; }, ["LRT LINK"]),
    mk("dusk", ({ t }) => <g><Slice x={700} base={760} w={640} flag="id" t={t} /><Stack x={870} base={500} n={6} unit={10} w={150} shown={up(t, 0.3, 1)} t={t} /></g>, ["ADDED COST"]),
  ],
  s26: [mk("soil", ({ t }) => { const x = mix(500, 700, seg(t, 0, 6)); return <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={-100} y={140 + i * 150} width={2200} height={150} fill={["#b8946a", "#946c46", "#7a5a38", "#a8815a"][i]} />)}<rect x={-100} y={380} width={2200} height={60} fill="#6b5a4c" /><rect x={-100} y={390} width={2200} height={14} fill="#7fd0c8" opacity={0.4} /><rect x={-100} y={330} width={2200} height={260} fill="#1d1812" /><g transform={`translate(${x} 0)`}><Shade d="M-300 350H0V570H-300Z" tones={["#6e4a10", "#a5741f", "#d9a33c", "#ffe29a"]} L={LIGHT} s={[3, 7, 4]} /><ellipse cx={14} cy={460} rx={22} ry={126} fill="#6f7e8c" />{Array.from({ length: 8 }, (_, i) => { const a = t * 2 + (i * Math.PI) / 4; return <path key={i} d={`M14 460L${f1(14 + Math.cos(a) * 6)} ${f1(460 + Math.sin(a) * 118)}`} stroke="#d6dee3" strokeWidth={8} strokeLinecap="round" />; })}</g></g>; }, ["CLAY SHALE"])],
  s27: [
    mk("day", ({ t }) => <g><rect x={200} y={600} width={1500} height={20} fill="#6f7e8c" />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={200 + i * 110} y={620} width={10} height={100} fill="#6f7e8c" />)}{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${300 + i * 380} 880)`}><rect x={-20} y={-6} width={40} height={8} fill="#4a3f5c" /><path d="M-14 -6L-5 -54H5L14 -6Z" fill="#ff9f43" /></g>)}<rect x={1300} y={200} width={20} height={400} fill="#d9a33c" /><rect x={900} y={200} width={500} height={24} fill="#d9a33c" /></g>),
    mk("dusk", ({ t }) => <g><Slice x={700} base={780} w={640} flag="id" t={t} /><Stack x={1480} base={900} n={12} unit={8} /><g transform={`translate(1535 ${mix(380, 790, up(t, 0.3, 1.0))})`}><rect x={-40} y={-30} width={80} height={60} rx={10} fill="#e9b949" /><text textAnchor="middle" y={12} fontSize={34} fontWeight={900} fill="#7a5410" fontFamily="Avenir Next, Arial">11%</text></g></g>, ["10% → 11%"]),
  ],
  s28: [
    mk("office", ({ t }) => <g><Calendar x={560} y={480} s={1.5} text="MAR" torn={seg(t % 2, 0.2, 1.0)} /><rect x={1180} y={420} width={30} height={120} fill="#8d97a6" /><Coin x={1195} y={mix(560, 860, (t * 1.4) % 1)} r={26} /><Coin x={1195} y={mix(560, 860, (t * 1.4 + 0.5) % 1)} r={26} /></g>, ["INTEREST"]),
    mk("dusk", ({ t }) => <g><Slice x={700} base={780} w={640} flag="id" t={t} /><Stack x={1400} base={900} n={24} unit={8} shown={up(t, 0.2, 2.5)} t={t} />{[0, 1, 2, 3, 4].map((i) => <Coin key={i} x={1450} y={mix(200, 560, (t * 1.8 + i * 0.2) % 1)} r={24} />)}</g>, ["+$200M"]),
  ],
  s29: [
    mk("platform", ({ t }) => <g><Train x={mix(300, 1100, up(t, 0.8, 3)) - 300} base={740} s={0.95} /><path d={`M400 560Q700 480 ${mix(500, 1500, t / 6)} 420`} stroke="#e2482f" strokeWidth={10} fill="none" opacity={0.7} /><Worker x={1500} base={860} h={110} t={t} seed={7} wave /></g>, ["OCTOBER 2023"]),
    mk("dusk", ({ t }) => <g><Slice x={560} base={820} w={720} flag="id" t={t} /><Stack x={1360} base={900} n={40} unit={8} w={130} shown={up(t, 0.3, 2)} glowFrom={26} t={t} /><Coin x={1000} y={300} r={34} /></g>, ["OVERRUN", "$1.2B"]),
  ],
  s30: [
    mk("city", ({ t }) => <g><Hornbill x={720} y={900} s={1.5} t={t} expr="stern" /></g>, ["TO BE FAIR"]),
    mk("city", ({ t }) => <g><Slice x={380} base={680} w={560} flag="cn" t={t} /><Stack x={560} base={900} n={22} unit={8} shown={up(t, 0.2, 1.5)} t={t} /><Slice x={1100} base={680} w={560} flag="cn" t={t} /><Stack x={1300} base={900} n={14} unit={8} t={t} /></g>, ["SHANGHAI–HANGZHOU"]),
  ],
  s31: [mk("city", ({ t }) => <g><Station x={120} base={780} w={360} h={260} /><Station x={1440} base={780} w={360} h={260} /><Slice x={620} base={780} w={700} t={t} /><Stack x={900} base={900} n={26} unit={7} shown={up(t, 0.3, 1.5)} /></g>, ["TWO GIANT STATIONS"])],
  s32: [
    mk("city", ({ t }) => <g><Station x={760} base={800} w={300} h={140} /></g>, ["SMALL STATION"]),
    mk("city", ({ t }) => { const k = up(t, 0.2, 1.6); return <g transform={`translate(${mix(0, 200, k)} ${mix(0, 80, k)}) scale(${mix(1, 0.75, k)})`}><Station x={240} base={860} w={1200} h={420} /><Station x={1500} base={860} w={300} h={140} /></g>; }, ["13 BILLION YUAN"]),
  ],
  s33: [
    mk("dusk", ({ t }) => <g><Slice x={700} base={780} w={640} flag="id" t={t} /><g transform="translate(1100 440)"><circle r={50} fill="#fffaf0" /><text textAnchor="middle" y={20} fontSize={64} fontWeight={900} fill="#c2392c" fontFamily="Avenir Next, Arial">1</text></g></g>, ["FIRST LINE"]),
    mk("office", ({ t }) => <g><Ledger x={960} y={760} s={1.5} open={1} thick={0.6} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${760 + i * 60} ${540 + (i % 2) * 20}l30 -${20 + (i % 3) * 8}`} stroke="#c2392c" strokeWidth={5} />)}</g>),
  ],
  s34: [
    mk("dusk", ({ t }) => { const k = up(t, 0.5, 1.5); return <g><Slice x={mix(240, 120, k)} base={600} w={mix(560, 800, k)} flag="cn" t={t} /><Slice x={mix(1020, 960, k)} base={600} w={mix(560, 840, k)} flag="id" t={t} /></g>; }),
    mk("dusk", ({ t }) => <g><path d={`M-100 640H2100`} stroke="#6a5fb8" strokeWidth={12} /><Train x={mix(-900, 2100, seg(t, 0, 4))} base={640} s={1} /></g>),
  ],
  s35: [
    mk("platform", ({ t }) => <g><Train x={780} base={720} s={0.8} /><rect x={0} y={760} width={1920} height={320} fill="#b9a07a" /><rect x={0} y={760} width={1920} height={14} fill="#e8d3a8" /><Dots x={300} y={860} n={18} shown={up(t, 0.3, 2)} cols={9} gap={70} /></g>, ["17-18K A DAY"]),
    mk("room", ({ t }) => <g>{Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={160 + i * 220} y={520} width={150} height={220} rx={20} fill="#6a5fb8" /><rect x={170 + i * 220} y={470} width={130} height={60} rx={14} fill="#8a7fe0" />{i % 4 !== 3 && <g transform={`translate(${235 + i * 220} 500)`}><circle cy={-30} r={22} fill="#d9a07a" /><rect x={-24} y={-8} width={48} height={70} rx={16} fill="#ff9f43" /></g>}</g>)}</g>, ["NOT EMPTY"]),
  ],
  s36: [
    mk("platform", ({ t }) => <g><text x={960} y={420} textAnchor="middle" fontSize={190} fontWeight={900} fill="#2c2456" fontFamily="Avenir Next, Arial">{(15 * up(t, 0.2, 2.5)).toFixed(1)}M</text><Dots x={300} y={800} n={24} shown={1} cols={12} gap={44} /></g>, ["15 MILLION"]),
    mk("platform", ({ t }) => <g><Dots x={260} y={780} n={40} shown={up(t, 0.2, 2)} cols={14} gap={44} color="#2c8c86" /><rect x={1000} y={760} width={90} height={70} rx={8} fill="#8a6a48" /><rect x={1140} y={780} width={80} height={60} rx={8} fill="#a5421f" /></g>, ["WEEKENDS"]),
  ],
  s37: [
    mk("platform", ({ t }) => <g><Dots x={160} y={800} n={18} shown={1} cols={9} gap={44} /><g opacity={0.3}><Dots x={1420} y={800} n={12} shown={1} cols={6} gap={44} /></g><rect x={1360} y={720} width={14} height={140} fill="#e2482f" /><path d={`M1367 760H${mix(560, 1367, up(t, 0.3, 1.5))}`} stroke="#e2482f" strokeWidth={8} strokeDasharray="20 12" /></g>, ["TARGET 30K"]),
    mk("platform", ({ t }) => <g><rect x={560} y={260} width={800} height={380} rx={24} fill="#1d1230" /><text x={960} y={520} textAnchor="middle" fontSize={230} fontWeight={900} fill="#ffd23f" fontFamily="Avenir Next, Arial">{up(t, 0.6, 0.2) > 0.5 ? "2028" : "2026"}</text></g>, ["2028"]),
  ],
  s38: [mk("day", ({ t }) => <g><Hills base={780} /><Station x={1300} base={800} w={360} h={200} /><path d={`M200 960Q700 860 1200 880T1380 800`} stroke="#fffaf0" strokeWidth={14} strokeDasharray="34 26" fill="none" strokeDashoffset={-t * 40} /></g>, ["PADALARANG"])],
  s39: [
    mk("platform", ({ t }) => <g><Balance x={960} y={300} tilt={16} w={320} left={<g>{[0, 1].map((i) => <rect key={i} x={-30 + i * 24} y={-30 - i * 8} width={50} height={26} fill="#fffaf0" stroke="#c9bba0" />)}</g>} right={<Stack x={-60} base={0} n={12} unit={10} w={120} />} /></g>, ["TICKETS", "LOAN"]),
    mk("platform", ({ t }) => <g><Balance x={960} y={260} tilt={16} w={300} left={<rect x={-26} y={-24} width={50} height={26} fill="#fffaf0" />} right={<Stack x={-50} base={0} n={10} unit={10} w={100} />} /><Bucket x={960} y={720} t={t} /></g>, ["RP4.2T LOSS"]),
  ],
  s40: [
    mk("platform", ({ t }) => <g><Bucket x={760} y={560} t={t} /><Calendar x={1300} y={500} text="2025" s={1.2} /></g>),
    mk("platform", ({ t }) => <g><Bucket x={760} y={560} t={t} puddle={up(t, 0.2, 2.5)} /></g>, ["RP1.6T MORE"]),
  ],
  s41: [
    mk("office", ({ t }) => <g><g><rect x={160} y={680} width={1600} height={60} rx={10} fill="#a8703c" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${200 + i * 130} ${690 + (i % 3) * 14}q60 -8 110 4`} stroke="#6a4420" strokeWidth={3} fill="none" opacity={0.5} />)}<rect x={160} y={680} width={1600} height={8} rx={4} fill="#d8a870" opacity={0.7} /></g><Piggy x={960} y={680} s={1.6} ribbon /></g>, ["NO STATE MONEY"]),
    mk("office", ({ t }) => { const k = up(t, 0.5, 1.6); return <g><Station x={1200} base={760} w={560} h={300} /><rect x={160} y={700} width={560} height={50} rx={10} fill="#a8703c" /><Ledger x={mix(440, 1480, k)} y={mix(700, 760, k)} s={1.2} thick={1.4} /></g>; }, ["MINISTRY OF FINANCE"]),
  ],
  s42: [mk("office", ({ t }) => { const k = up(t, 0.4, 2.2); return <g><Ledger x={480} y={640} s={1.1} /><rect x={680} y={560} width={mix(0, 1100, k)} height={80} fill="#fffaf0" stroke="#c9bba0" strokeWidth={3} />{Array.from({ length: 80 }, (_, i) => <path key={i} d={`M${686 + i * 13.5} ${i % 10 === 0 ? 560 : 590}V640`} stroke="#c9bba0" strokeWidth={i % 10 === 0 ? 4 : 2} opacity={seg(k * 80, i, i + 1)} />)}</g>; }, ["80 YEARS"])],
  s43: [mk("office", ({ t }) => <g><rect x={120} y={640} width={1680} height={80} fill="#fffaf0" stroke="#c9bba0" strokeWidth={3} />{Array.from({ length: 16 }, (_, i) => <g key={i}><path d={`M${160 + i * 104} 640V720`} stroke="#c9bba0" strokeWidth={3} /><Coin x={190 + i * 104} y={mix(100, 600, up(t, i * 0.15, 0.5))} r={26} /></g>)}</g>, ["RP1T A YEAR"])],
  s44: [
    mk("dusk", ({ t }) => <Pair t={t} />),
    mk("dusk", ({ t }) => <g><Slice x={140} base={760} w={440} flag="cn" t={t} />{[0, 1, 2, 3].map((i) => <g key={i} opacity={up(t, 0.3 + i * 0.4)}><Slice x={640 + i * 300} base={700 - i * 40} w={260} t={t} /></g>)}</g>, ["THE NEXT ONE"]),
  ],
  s45: [
    mk("day", ({ t }) => <g><Shade d="M200 760V540H700V760Z" tones={["#2b303b", "#4a5562", "#7d8b97", "#d6dee3"]} L={LIGHT} s={[4, 8, 6]} />{Array.from({ length: 6 }, (_, i) => <g key={i} opacity={up(t, 0.4 + i * 0.4)}><Girder ox={760 + i * 170} oy={720 - i * 12} u={5} ends={false} /></g>)}</g>, ["AGAIN AND AGAIN"]),
    mk("dusk", ({ t }) => <g><Shade d="M300 780V540H760V780Z" tones={["#2b303b", "#4a5562", "#7d8b97", "#d6dee3"]} L={LIGHT} s={[4, 8, 6]} /><Slice x={880} base={780} w={640} flag="id" t={t} /><rect x={420} y={420} width={mix(10, 300, up(t, 0.3, 1))} height={80} fill="#fffaf0" /><text x={570} y={480} textAnchor="middle" fontSize={44} fontWeight={900} fill="#c2392c" fontFamily="Avenir Next, Arial">$$$$$$</text></g>, ["IN ONE GO"]),
  ],
  s46: [mk("dusk", ({ t }) => <g><Slice x={700} base={780} w={640} flag="id" t={t} />{[["#bfa070", 740], ["#fffaf0", 860], ["#6f7e8c", 1000], ["#d9a33c", 1120]].map(([c, x], i) => <rect key={i} x={x as number} y={420 - 30 * (i % 2)} width={90} height={80 + 30 * (i % 2)} rx={8} fill={c as string} />)}<Hornbill x={440} y={900} s={1.4} t={t} expr="calm" /></g>, ["NO SINGLE VILLAIN"])],
  s47: [
    mk("dusk", ({ t }) => <g><Slice x={240} base={760} w={640} flag="id" t={t} /><rect x={1560} y={560} width={34} height={200} fill="#8c8070" /><rect x={1530} y={540} width={94} height={26} fill="#b9ab95" /></g>, ["SURABAYA?"]),
    mk("dusk", ({ t }) => <g><Pair t={t} /><g transform={`rotate(${Math.sin(t * 2) * 6} 1300 640)`}><rect x={1200} y={640} width={200} height={90} rx={10} fill="#fffaf0" /><text x={1300} y={700} textAnchor="middle" fontSize={44} fontWeight={900} fill="#c2392c" fontFamily="Avenir Next, Arial">$$$</text></g></g>, ["CHEAPEST OFFER"]),
  ],
  s48: [mk("platform", ({ t }) => <g><Train x={mix(-900, 500, up(t, 0.2, 3))} base={760} s={0.9} /><Hornbill x={1500} y={900} s={1.4} t={t} expr="happy" pose="cheer" /></g>)],
  thumbA: [mk("dusk", ({ t }) => <g><Slice x={130} base={1010} w={500} flag="cn" t={t} /><Slice x={800} base={1010} w={500} flag="id" t={t} glow={1} /><Stack x={1440} base={990} n={26} unit={15} w={150} /><Stack x={1660} base={990} n={51} unit={15} w={150} glowFrom={26} t={t} /></g>, [], { motes: false })],
  thumbB: [mk("day", ({ t }) => <g><Flag x={450} y={600} kind="cn" t={t} /><Train x={640} base={740} s={1.05} len={800} /><Stack x={1600} base={740} n={13} unit={8} w={130} /><rect x={420} y={746} width={1340} height={14} fill="#7a6a4a" /><Flag x={450} y={850} kind="id" t={t} /><Train x={640} base={990} s={1.05} len={800} /><Stack x={1600} base={990} n={26} unit={8} w={130} glowFrom={13} t={t} /><rect x={420} y={996} width={1340} height={14} fill="#7a6a4a" /></g>, [], { motes: false })],
  thumbS1: [mk("dusk", ({ t }) => <g><Slice x={140} base={520} w={600} flag="cn" t={t} /><Stack x={330} base={940} n={26} unit={9} /><Slice x={1060} base={520} w={600} flag="id" t={t} /><Stack x={1250} base={940} n={51} unit={9} glowFrom={26} t={t} /></g>, [], { motes: false })],
  thumbS2: [mk("day", ({ t }) => <g>{Array.from({ length: 5 }, (_, i) => <g key={i}><ellipse cx={420 + i * 200} cy={820 - i * 40} rx={260} ry={14} fill="#4a3822" opacity={0.3} /><Girder ox={160 + i * 200} oy={820 - i * 40} u={12} ends={i === 4} /></g>)}</g>, [], { motes: false })],
};

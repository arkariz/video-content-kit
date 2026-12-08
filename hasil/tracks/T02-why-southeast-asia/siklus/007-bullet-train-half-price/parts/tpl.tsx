// T02-007: primitif adegan umum untuk scene di luar hero (diagram biaya, ruang, peron, peta). Gaya sama: bidang datar bertingkat, cahaya kiri atas.
import React from "react";
import { Easing } from "remotion";
import { Frame, Layer, R, mix, seg, useShot } from "@r3";
import { Shade, Sky, FarCity, Tones, f1, rr } from "@r3/art";
import { Enggang } from "@r3/cast/T02";
import { LIGHT, Girder, Motes, Steam, Worker, poly } from "./pabrik";
import { Plain } from "./via";

export const tw = (x: number, fb: number) => (Number.isFinite(x) ? x : fb);
export const GOLD: Tones = ["#7a5410", "#b98a1e", "#e9b949", "#fff0b0"];
export const RED: Tones = ["#6a1410", "#a8231c", "#e2482f", "#f58a5a"];
export const SILV: Tones = ["#4a5562", "#8d97a6", "#d6dee3", "#ffffff"];
export const WOOD: Tones = ["#4a2a10", "#7a4a28", "#a8703c", "#d8a068"];
export const PAPER: Tones = ["#b8a070", "#d8c490", "#f3e6c4", "#fffaf0"];
export const TEAL_T: Tones = ["#0f3f3b", "#17544f", "#2c8c86", "#7fd0c8"];
export const INDIGO: Tones = ["#1c1f4a", "#2c2456", "#3b2f7a", "#6a5fb8"];

export type Bg = "dusk" | "day" | "room" | "office" | "map" | "soil" | "platform" | "city";
export type Ctx = { t: number; word: (w: string, n?: number) => number; vertical: boolean; dur: number };

const FloorTex: React.FC<{ y0: number; dark?: string }> = ({ y0, dark = "#000" }) => (
  <g>
    <defs><linearGradient id={`ft${y0}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dark} stopOpacity={0} /><stop offset="1" stopColor={dark} stopOpacity={0.38} /></linearGradient></defs>
    <rect x={-300} y={y0} width={2600} height={700} fill={`url(#ft${y0})`} />
    {Array.from({ length: 28 }, (_, i) => <path key={i} d={`M${960 + (i - 14) * 60} ${y0 + 4}L${960 + (i - 14) * 260} ${y0 + 700}`} stroke={dark} strokeWidth={3} opacity={0.1} />)}
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-300} y={y0 + 30 + i * i * 14 + i * 20} width={2600} height={3 + i} fill={dark} opacity={0.1} />)}
  </g>
);
const OfficeDecor: React.FC = () => (
  <g>
    <rect x={150} y={150} width={420} height={340} rx={10} fill="#8aa0ac" /><rect x={166} y={166} width={388} height={308} fill="#cfe6f0" /><rect x={166} y={166} width={388} height={150} fill="#f7e2b8" opacity={0.7} />
    <path d="M360 166V474M166 320H554" stroke="#8aa0ac" strokeWidth={8} /><path d="M166 474l388 -120v120z" fill="#ffffff" opacity={0.18} />
    <circle cx={1500} cy={250} r={72} fill="#fffaf0" stroke="#6a7a82" strokeWidth={10} /><path d="M1500 250V204M1500 250l34 18" stroke="#2c2456" strokeWidth={7} strokeLinecap="round" />
    <rect x={1000} y={170} width={300} height={200} fill="#fffaf0" stroke="#8a6a48" strokeWidth={10} /><path d="M1030 330l70 -90l50 60l50 -40l60 70z" fill="#8fb58a" />
    <rect x={680} y={200} width={200} height={280} fill="#7a5a38" />{[0, 1, 2].map((i) => <g key={i}><rect x={690} y={210 + i * 90} width={180} height={8} fill="#4a321c" />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={696 + j * 28} y={150 + 70 + i * 90 - 20 + 10} width={20} height={60} fill={["#c2392c", "#2c8c86", "#e9b949", "#6a5fb8"][(i + j) % 4]} />)}</g>)}
  </g>
);
const PlatformDecor: React.FC = () => (
  <g>
    <rect x={-300} y={716} width={2600} height={10} fill="#f2c94c" />
    {Array.from({ length: 52 }, (_, i) => <rect key={i} x={-280 + i * 52} y={716} width={26} height={10} fill="#3a3a44" />)}
    {[180, 700, 1220, 1740].map((x) => <g key={x}><rect x={x - 14} y={420} width={28} height={300} fill="#6a7a82" /><rect x={x - 14} y={420} width={8} height={300} fill="#ffffff" opacity={0.2} /><rect x={x - 30} y={716} width={60} height={14} fill="#4a5562" /></g>)}
    <path d="M-300 420H2300" stroke="#4a5562" strokeWidth={14} /><path d="M-300 400H2300V420H-300Z" fill="#8a9aa4" opacity={0.55} />
    {[420, 1480].map((x) => <g key={x}><rect x={x} y={640} width={220} height={16} rx={6} fill="#7a5a38" /><rect x={x + 14} y={656} width={12} height={62} fill="#4a321c" /><rect x={x + 194} y={656} width={12} height={62} fill="#4a321c" /></g>)}
    <rect x={1420} y={470} width={140} height={60} rx={8} fill="#2c8c86" /><text x={1490} y={512} textAnchor="middle" fontSize={32} fontWeight={900} fill="#fffaf0" fontFamily="Avenir Next, Arial">1</text>
  </g>
);
const Room: React.FC<{ wall: string; floor: string; stripe?: string; split?: number }> = ({ wall, floor, stripe = "#00000012", split = 760 }) => (
  <g>
    <rect x={-300} y={-300} width={2600} height={1800} fill={wall} />
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-300 + i * 70} y={0} width={34} height={split} fill={stripe} />)}
    <rect x={-300} y={split} width={2600} height={700} fill={floor} />
    <rect x={-300} y={split} width={2600} height={16} fill="#00000022" />
    <FloorTex y0={split} />
  </g>
);

export const Background: React.FC<{ bg: Bg; t: number }> = ({ bg, t }) => {
  if (bg === "dusk") return <g><Sky t={t} /><FarCity x0={-500} x1={2500} base={800} seed={21} fill="#4c3a86" hi="#e0868a" t={t} gap={[930, 1180]} /><rect x={-300} y={800} width={2600} height={600} fill="#3b1f5e" /><rect x={-300} y={800} width={2600} height={10} fill="#f3a15f" opacity={0.6} /><FloorTex y0={800} dark="#1a0a30" /></g>;
  if (bg === "day") return <Plain t={t} horizon={430} />;
  if (bg === "room") return <Room wall="#f3d9a8" floor="#b9845a" stripe="#e8c88e88" />;
  if (bg === "office") return <g><Room wall="#cfd8dc" floor="#8a7358" stripe="#b8c4ca88" split={780} /><OfficeDecor /></g>;
  if (bg === "platform") return <g><Plain t={t} horizon={500} /><rect x={-300} y={720} width={2600} height={700} fill="#cdb488" /><rect x={-300} y={720} width={2600} height={26} fill="#fff6dc" /><rect x={-300} y={746} width={2600} height={10} fill="#a8895c" /><FloorTex y0={756} dark="#6a4a20" /><PlatformDecor /></g>;
  if (bg === "city") return <g><rect x={-300} y={-300} width={2600} height={1800} fill="#e6edf0" /><rect x={-300} y={-300} width={2600} height={760} fill="#d6e3ea" />{Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 130 - 60} y={300 + R(i, 3) * 220} width={110} height={700} fill={i % 2 ? "#a9b6c0" : "#8d97a6"} opacity={0.8} />)}<rect x={-300} y={800} width={2600} height={600} fill="#b9b3a8" /></g>;
  if (bg === "soil") return <g><rect x={-300} y={-300} width={2600} height={1800} fill="#a8815a" />{Array.from({ length: 36 }, (_, i) => <ellipse key={i} cx={R(i, 1) * 2400 - 200} cy={R(i, 2) * 1400 - 200} rx={30 + R(i, 3) * 90} ry={10 + R(i, 4) * 30} fill={i % 2 ? "#946c46" : "#b8946a"} opacity={0.5} />)}</g>;
  return (
    <g>
      <rect x={-300} y={-300} width={2600} height={1800} fill="#9fd0d4" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-300 ${-100 + i * 110}q300 -30 600 0t600 0t600 0t600 0`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.25} />)}
      <path d="M-200 520C100 330 420 360 700 300C980 240 1200 330 1500 290C1760 260 2000 360 2200 420V640C1900 700 1700 620 1400 700C1100 780 800 700 500 760C250 810 0 740 -200 800Z" fill="#7a5a34" opacity={0.35} transform="translate(8 14)" />
      <path d="M-200 520C100 330 420 360 700 300C980 240 1200 330 1500 290C1760 260 2000 360 2200 420V640C1900 700 1700 620 1400 700C1100 780 800 700 500 760C250 810 0 740 -200 800Z" fill="#d9c58a" stroke="#b49a5c" strokeWidth={6} />
      <path d="M-120 560C200 430 500 470 760 400C1000 340 1250 420 1520 380C1760 350 1960 440 2120 490V560C1880 600 1700 540 1420 600C1120 670 820 600 520 660C260 700 40 650 -120 700Z" fill="#8fb58a" opacity={0.75} />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-60 + i * 100} ${520 + (i % 3) * 18}l22 -40l22 40z`} fill="#6a8f66" opacity={0.7} />)}
      {[[1500, 840, 90, 40], [300, 900, 120, 46], [1000, 960, 70, 30], [1700, 180, 100, 40]].map(([x, y, rx, ry], i) => <g key={i}><ellipse cx={x + 6} cy={y + 8} rx={rx} ry={ry} fill="#5a8a8e" opacity={0.5} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#d9c58a" /><ellipse cx={x} cy={y - 6} rx={rx * 0.6} ry={ry * 0.5} fill="#8fb58a" /></g>)}
    </g>
  );
};

/** Pembungkus adegan: latar, kamera pelan, dan tata ulang untuk 9:16. */
const Fore: React.FC<{ bg: Bg }> = ({ bg }) => {
  const c = bg === "dusk" ? "#1a0a30" : bg === "room" || bg === "office" ? "#3a2418" : bg === "soil" ? "#4a321c" : "#3d5a3c";
  return (
    <g opacity={0.55}>
      {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={-60 + i * 230 + R(i, 1) * 60} cy={1030} rx={120 + R(i, 2) * 90} ry={46 + R(i, 3) * 40} fill={c} />)}
      <rect x={-300} y={1040} width={2600} height={200} fill={c} opacity={0.5} />
    </g>
  );
};
const Finish: React.FC<{ bg: Bg }> = ({ bg }) => {
  const warm = bg === "dusk" ? "#ff9a6a" : "#fff0c0";
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={warm} stopOpacity={0.28} /><stop offset="0.5" stopColor={warm} stopOpacity={0} /><stop offset="1" stopColor="#1d1230" stopOpacity={0.3} /></linearGradient>
        <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.5 0" /></filter>
        <radialGradient id="rim"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#1d1230" stopOpacity={0.35} /></radialGradient>
      </defs>
      <rect x={-300} y={-300} width={2520} height={1680} fill="url(#lt)" />
      <path d="M-100 -100L420 -100L1100 1180L-100 1180Z" fill={warm} opacity={0.07} />
      <path d="M520 -100L760 -100L1500 1180L1180 1180Z" fill={warm} opacity={0.05} />
      <rect x={-300} y={-300} width={2520} height={1680} filter="url(#grain)" opacity={0.12} />
      <rect x={-300} y={-300} width={2520} height={1680} fill="url(#rim)" />
    </g>
  );
};
const Extras: React.FC<{ bg: Bg; t: number }> = ({ bg, t }) => {
  if (bg === "dusk") return <g>{Array.from({ length: 70 }, (_, i) => <rect key={i} x={-200 + R(i, 1) * 2300} y={650 + R(i, 2) * 140} width={6} height={9} fill="#ffd77a" opacity={0.35 + 0.4 * Math.abs(Math.sin(t * 1.3 + i))} />)}{[0, 1, 2].map((i) => <g key={i} transform={`translate(${((t * 40 + i * 700) % 2400) - 200} ${830 + i * 6})`}><rect width={46} height={14} rx={5} fill="#1d1230" opacity={0.7} /><circle cx={42} cy={7} r={3} fill="#ffd77a" /></g>)}</g>;
  if (bg === "office") return <g><rect x={1620} y={560} width={150} height={200} rx={6} fill="#6a7a82" /><rect x={1620} y={560} width={150} height={10} fill="#ffffff" opacity={0.25} />{[0, 1, 2].map((i) => <rect key={i} x={1636} y={580 + i * 58} width={118} height={42} rx={4} fill="#8a9aa4" stroke="#4a5562" strokeWidth={3} />)}<path d="M1560 760q-30 -100 -10 -170M1560 760q20 -90 50 -140M1560 760q-6 -120 0 -190" stroke="#4a8a5a" strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M1520 760h80l-10 -40h-60z" fill="#a5421f" /><rect x={90} y={640} width={70} height={90} fill="#fffaf0" stroke="#c9bba0" strokeWidth={3} /></g>;
  if (bg === "platform") return <g>{[300, 560, 1360, 1780].map((x, i) => <g key={i} transform={`translate(${x} 716)`}><ellipse cy={4} rx={26} ry={5} fill="#1d1230" opacity={0.3} /><rect x={-14} y={-70} width={28} height={64} rx={12} fill={["#6a5fb8", "#2c8c86", "#e2482f", "#e9b949"][i]} /><circle cy={-86} r={14} fill={["#d9a07a", "#b9794e", "#e8b896", "#a5694a"][i]} />{i % 2 === 0 && <rect x={22} y={-34} width={26} height={30} rx={4} fill="#8a6a48" />}</g>)}</g>;
  if (bg === "map") return <g>{[[420, 800], [1500, 220], [1180, 940]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(t + i) * 12} ${y})`}><path d="M-40 0h80l-14 22h-52z" fill="#fffaf0" /><path d="M0 0V-46l30 40z" fill="#e2482f" /><path d="M-60 24q60 14 120 0" stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.7} /></g>)}<g transform="translate(1700 860)"><circle r={54} fill="#fffaf0" stroke="#6a7a82" strokeWidth={6} /><path d="M0 -46L12 0L0 46L-12 0Z" fill="#e2482f" /><path d="M-46 0L0 -12L46 0L0 12Z" fill="#2c2456" opacity={0.7} /></g>{[[300, 160, 120], [900, 100, 160]].map(([x, y, w], i) => <ellipse key={i} cx={x + t * 6} cy={y} rx={w} ry={26} fill="#ffffff" opacity={0.35} />)}</g>;
  if (bg === "soil") return <g>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${R(i, 1) * 2000 - 50} ${420 + R(i, 2) * 700}q30 ${-20 - R(i, 3) * 30} 70 ${10 + R(i, 4) * 30}`} stroke="#6a4a2a" strokeWidth={4} fill="none" opacity={0.5} />)}{Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={R(i, 5) * 2000} cy={520 + R(i, 6) * 600} rx={16 + R(i, 7) * 28} ry={10 + R(i, 7) * 14} fill="#8a6a4a" stroke="#5a3a1c" strokeWidth={3} />)}<path d="M120 1060q-40 -140 20 -240M180 1060q60 -120 -10 -230" stroke="#6a4a2a" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.55} /></g>;
  if (bg === "city") return <g>{[160, 620, 1080, 1540].map((x, i) => <g key={i}><rect x={x} y={560} width={10} height={220} fill="#6a7a82" /><path d={`M${x + 5} 560q50 -10 50 30`} stroke="#6a7a82" strokeWidth={8} fill="none" /><circle cx={x + 55} cy={600} r={14} fill="#fff1b0" opacity={0.9} /></g>)}{[0, 1, 2].map((i) => <g key={i} transform={`translate(${((t * 70 + i * 650) % 2300) - 250} 860)`}><rect width={96} height={34} rx={9} fill={["#e2482f", "#2c8c86", "#e9b949"][i]} /><rect x={18} y={-16} width={52} height={20} rx={7} fill={["#e2482f", "#2c8c86", "#e9b949"][i]} /><circle cx={20} cy={36} r={9} fill="#23232c" /><circle cx={76} cy={36} r={9} fill="#23232c" /></g>)}</g>;
  return <g>{[[300, 600, 0.8], [1600, 580, 1]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><rect x={-4} y={-90} width={8} height={90} fill="#7a5a38" /><circle cy={-120} r={46} fill="#5a8a5e" /><circle cx={-24} cy={-100} r={32} fill="#6a9a6a" /></g>)}{Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${200 + i * 480} ${210 + (i % 2) * 40}q16 -14 32 0q16 -14 32 0`} stroke="#6a5a4a" strokeWidth={4} fill="none" opacity={0.6} />)}</g>;
};
const Haze: React.FC<{ bg: Bg }> = ({ bg }) => {
  const c = bg === "dusk" ? "#c26a9a" : bg === "map" ? "#d6f0f0" : "#fff3d0";
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0} /><stop offset="0.5" stopColor={c} stopOpacity={0.38} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient>
        <filter id="dof" x="-5%" y="-20%" width="110%" height="160%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      {bg !== "room" && bg !== "office" && <rect x={-300} y={470} width={2520} height={360} fill="url(#hz)" />}
    </g>
  );
};
const Spot: React.FC = () => (
  <g pointerEvents="none">
    <defs><radialGradient id="spot" cx="0.5" cy="0.52" r="0.5"><stop offset="0" stopColor="#fff6dc" stopOpacity={0.22} /><stop offset="0.6" stopColor="#fff6dc" stopOpacity={0.05} /><stop offset="1" stopColor="#1d1230" stopOpacity={0.14} /></radialGradient></defs>
    <rect x={-100} y={-100} width={2120} height={1280} fill="url(#spot)" />
  </g>
);
export const Sc: React.FC<{ bg: Bg; zoom?: [number, number]; focus?: number; children: (c: Ctx) => React.ReactNode; motes?: boolean }> = ({ bg, zoom = [1.05, 1.12], children, motes = true }) => {
  const { t, word, vertical, dur } = useShot();
  const cam = { x: 960, y: 540, z: mix(zoom[0], zoom[1], seg(t, 0, dur + 0.5, Easing.inOut(Easing.sin))) };
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><Background bg={bg} t={t} /></Layer>
      <Layer cam={cam} d={1}>
        <g transform={vertical ? "translate(960 540) scale(0.34) translate(-960 -540)" : undefined}>
          <defs><filter id="sil" x="-5%" y="-5%" width="110%" height="110%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d" /><feFlood floodColor="#1d1230" floodOpacity="0.55" /><feComposite in2="d" operator="in" result="o" /><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b" /><feOffset in="b" dx="6" dy="10" result="bo" /><feFlood floodColor="#1d1230" floodOpacity="0.28" /><feComposite in2="bo" operator="in" result="sh" /><feMerge><feMergeNode in="sh" /><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
          <g filter="url(#sil)">{children({ t, word, vertical, dur })}</g>
        </g>
      </Layer>
      {!vertical && bg !== "city" && bg !== "room" && bg !== "office" && <Layer cam={cam} d={3}><g filter="url(#dof)"><Fore bg={bg} /></g></Layer>}
      <Layer cam={cam} d={0.6}><Extras bg={bg} t={t} /></Layer>
      <Layer cam={cam} d={0.8}><Haze bg={bg} /></Layer>
      <Layer cam={cam} d={0}><Finish bg={bg} /></Layer>
      <Layer cam={cam} d={1.05}><Spot /></Layer>
      {motes && <Layer cam={cam} d={1}><Motes t={t} n={22} seed={5} y0={80} y1={760} /></Layer>}
    </Frame>
  );
};

/* ------------------------------ benda ------------------------------ */
export const Flag: React.FC<{ x: number; y: number; kind: "cn" | "id" | "eu" | "jp"; s?: number; t?: number }> = ({ x, y, kind, s = 1, t = 0 }) => {
  const w = 120, h = 80, wave = Math.sin(t * 3) * 4;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`}>
      <rect x={-4} y={0} width={8} height={170} fill="#a9b6c0" />
      <g transform={`translate(4 6) skewY(${wave * 0.5})`}>
        {kind === "cn" && <g><rect width={w} height={h} fill="#d52b1e" /><path d="M24 14l5 14h15l-12 9 5 14-13-9-13 9 5-14-12-9h15z" fill="#ffd23f" /></g>}
        {kind === "id" && <g><rect width={w} height={h / 2} fill="#d52b1e" /><rect y={h / 2} width={w} height={h / 2} fill="#fffaf0" /></g>}
        {kind === "jp" && <g><rect width={w} height={h} fill="#fffaf0" /><circle cx={w / 2} cy={h / 2} r={20} fill="#d52b1e" /></g>}
        {kind === "eu" && <g><rect width={w} height={h} fill="#2c4a9a" />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={w / 2 + Math.cos((i / 12) * 6.283) * 24} cy={h / 2 + Math.sin((i / 12) * 6.283) * 24} r={3.4} fill="#ffd23f" />)}</g>}
      </g>
    </g>
  );
};

/** Potongan jalur 1 km di atas pilar. */
export const Slice: React.FC<{ x: number; base: number; w?: number; flag?: "cn" | "id" | "eu" | "jp"; t?: number; glow?: number; load?: number }> = ({ x, base, w = 520, flag, t = 0, glow = 0, load = 0 }) => (
  <g>
    <ellipse cx={x + w / 2} cy={base + 6} rx={w * 0.62} ry={14} fill="#1d1230" opacity={0.35} />
    {[0.12, 0.5, 0.88].map((k, i) => <g key={i}>
      <rect x={x + w * k - 40} y={base - 14} width={80} height={16} rx={4} fill="#4a4136" />
      <Shade d={rr(x + w * k - 22, base - 200, 44, 200, 6, 2)} tones={["#3f382f", "#5e5446", "#8c8070", "#c9bba0"]} L={LIGHT} s={[2, 4, 3]} />
      <rect x={x + w * k - 22} y={base - 200} width={7} height={200} fill="#ffffff" opacity={0.14} />
      <path d={`M${x + w * k - 34} ${base - 200}h68l-10 -16h-48z`} fill="#6b6050" />
    </g>)}
    <rect x={x - 10} y={base - 204} width={w + 20} height={12} fill="#2a241c" opacity={0.45} />
    {Array.from({ length: Math.floor(w / 20) }, (_, i) => <rect key={i} x={x + 6 + i * 20} y={base - 296} width={10} height={6} fill="#4a3a28" />)}
    <rect x={x} y={base - 302} width={w} height={5} fill="#c9ced6" /><rect x={x} y={base - 292} width={w} height={4} fill="#c9ced6" />
    {[0.2, 0.8].map((k, i) => <g key={i}><rect x={x + w * k - 3} y={base - 360} width={6} height={64} fill="#4a5562" /><path d={`M${x + w * k - 24} ${base - 352}H${x + w * k + 24}`} stroke="#4a5562" strokeWidth={4} /></g>)}
    <path d={`M${x} ${base - 350}Q${x + w / 2} ${base - 330} ${x + w} ${base - 350}`} stroke="#4a5562" strokeWidth={2} fill="none" />
    <Shade d={rr(x - 10, base - 262, w + 20, 62, 10, 6)} tones={["#5e5446", "#85796a", "#b9ab95", "#fff1d6"]} L={LIGHT} s={[4, 8, 6]} />
    {Array.from({ length: Math.floor(w / 110) }, (_, i) => <path key={i} d={`M${x + 110 * (i + 1)} ${base - 262}v62`} stroke="#3f382f" strokeWidth={2.5} opacity={0.45} />)}
    {Array.from({ length: Math.floor(w / 14) }, (_, i) => <circle key={i} cx={x + 8 + R(i, 7) * (w - 16)} cy={base - 256 + R(i, 8) * 50} r={1.5 + R(i, 9) * 2} fill={i % 3 ? "#3f382f" : "#fff1d6"} opacity={0.35} />)}
    {[0.12, 0.5, 0.88].map((k, i) => <g key={i}>{[0, 1, 2, 3].map((j) => <path key={j} d={`M${x + w * k - 22} ${base - 170 + j * 42}h44`} stroke="#3f382f" strokeWidth={2} opacity={0.4} />)}<path d={`M${x + w * k + 4} ${base - 200}l6 90`} stroke="#2a241c" strokeWidth={2} opacity={0.3} /></g>)}
    <path d={`M${x} ${base - 270}H${x + w}M${x} ${base - 280}H${x + w}`} stroke="#3a3f4a" strokeWidth={4} />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${x + 12 + i * (w / 22)} ${base - 280}V${base - 268}`} stroke="#5e5446" strokeWidth={5} />)}
    {glow > 0 && <rect x={x - 10} y={base - 262} width={w + 20} height={62} rx={10} fill="#7fd0c8" opacity={0.35 * glow} />}
    {flag && <Flag x={x + 6} y={base - 450} kind={flag} t={t} />}
    {load > 0 && <rect x={x + 20} y={base - 262 - load} width={w - 40} height={load} fill="#e9b949" opacity={0.0} />}
  </g>
);

/** Tumpukan kotak biaya; n = jumlah satuan, h per satuan dalam piksel. */
export const Stack: React.FC<{ x: number; base: number; n: number; unit?: number; w?: number; tones?: Tones; shown?: number; glowFrom?: number; t?: number }> = ({ x, base, n, unit = 14, w = 110, tones = GOLD, shown = 1, glowFrom, t = 0 }) => {
  const k = Math.max(0, Math.min(n, Math.round(n * shown)));
  return (
    <g>
      {Array.from({ length: k }, (_, i) => {
        const y = base - (i + 1) * unit, dx = ((i * 7) % 5) - 2, glow = glowFrom !== undefined && i >= glowFrom;
        return <g key={i}><rect x={x + dx} y={y} width={w} height={unit - 1.5} rx={3} fill={i % 2 ? tones[2] : tones[1]} /><rect x={x + dx} y={y} width={w} height={3} fill={tones[3]} opacity={0.8} />{glow && <rect x={x + dx} y={y} width={w} height={unit - 1.5} rx={3} fill="#7fd0c8" opacity={0.35 + 0.25 * Math.sin(t * 4 + i)} />}</g>;
      })}
    </g>
  );
};

export const Hornbill: React.FC<{ x: number; y: number; s?: number; t: number; expr?: "neutral" | "happy" | "shock" | "sad" | "confused" | "smug" | "calm" | "stern" | "idea"; flip?: boolean; pose?: "idle" | "cheer" | "walk" }> = ({ x, y, s = 1.2, t, expr = "neutral", flip, pose }) => (
  <g>
    <defs><radialGradient id={`hh${Math.round(x)}`}><stop offset="0" stopColor="#fff3c4" stopOpacity={0.5} /><stop offset="1" stopColor="#fff3c4" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y - 150 * s} rx={230 * s} ry={230 * s} fill={`url(#hh${Math.round(x)})`} />
    <ellipse cx={x + 6 * s} cy={y + 8} rx={120 * s} ry={16 * s} fill="#1d1230" opacity={0.22} /><ellipse cx={x} cy={y + 6} rx={78 * s} ry={9 * s} fill="#1d1230" opacity={0.35} />
    {[-90, -60, 70, 100].map((o, i) => <path key={i} d={`M${x + o * s} ${y + 10}l-6 -${18 + (i % 2) * 8}l8 ${10}l4 -${22}l4 ${22}l8 -${10}l-6 ${18 + (i % 2) * 8}z`} fill="#5a8a5e" opacity={0.8} />)}
    <Enggang x={x} y={y} s={s} t={t} expr={expr} flip={flip} pose={pose} />
  </g>
);

export const Cake: React.FC<{ x: number; base: number; s?: number }> = ({ x, base, s = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(base)}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={170} ry={14} fill="#1d1230" opacity={0.25} />
    {[[170, 70, 0], [124, 62, -70], [80, 56, -132]].map(([w, h, y], i) => <g key={i}><Shade d={rr(-w, y - h, w * 2, h, 14, 6)} tones={["#c9a28a", "#e8c8b0", "#fff1e0", "#ffffff"]} L={LIGHT} s={[3, 7, 5]} /><path d={`M${-w} ${y - h + 16}Q${-w / 2} ${y - h + 34} 0 ${y - h + 16}T${w} ${y - h + 16}`} stroke="#f2b8c6" strokeWidth={8} fill="none" /></g>)}
    <circle cx={0} cy={-158} r={14} fill="#e2482f" /><circle cx={-5} cy={-163} r={4} fill="#fff" opacity={0.8} />
  </g>
);

export const Coin: React.FC<{ x: number; y: number; r?: number; rot?: number; label?: string }> = ({ x, y, r = 30, rot = 0, label = "$" }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot})`}><circle r={r} fill="#b98a1e" /><circle r={r * 0.85} fill="#e9b949" /><circle r={r * 0.85} fill="none" stroke="#fff0b0" strokeWidth={3} opacity={0.7} /><text textAnchor="middle" y={r * 0.3} fontSize={r * 0.9} fontWeight={900} fill="#7a5410" fontFamily="Avenir Next, Arial">{label}</text></g>
);

export const Ledger: React.FC<{ x: number; y: number; s?: number; open?: number; tilt?: number; thick?: number }> = ({ x, y, s = 1, open = 1, tilt = 0, thick = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${tilt}) scale(${s})`}>
    <ellipse cx={0} cy={30} rx={190} ry={14} fill="#1d1230" opacity={0.25} />
    <Shade d={rr(-180, -20 - 30 * thick, 360, 50 + 30 * thick, 8, 8)} tones={["#2c1a10", "#4a2a18", "#7a4a28", "#b8803c"]} L={LIGHT} s={[3, 7, 5]} />
    <path d={`M-170 ${-20 - 30 * thick}Q-85 ${-50 - 30 * thick * open} 0 ${-20 - 30 * thick}Q85 ${-50 - 30 * thick * open} 170 ${-20 - 30 * thick}V${-20 - 30 * thick + 8}H-170Z`} fill="#fffaf0" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-150 + i * 8} ${-26 - 30 * thick}h${120 - i * 6}M${30 + i * 8} ${-26 - 30 * thick}h${120 - i * 6}`} stroke="#a89a80" strokeWidth={2} opacity={0.6} />)}
  </g>
);

export const Balance: React.FC<{ x: number; y: number; tilt: number; left?: React.ReactNode; right?: React.ReactNode; w?: number }> = ({ x, y, tilt, left, right, w = 300 }) => {
  const a = (tilt * Math.PI) / 180, lx = -Math.cos(a) * w, ly = -Math.sin(a) * w, rx = Math.cos(a) * w, ry = Math.sin(a) * w;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)})`}>
      <ellipse cx={0} cy={330} rx={120} ry={16} fill="#1d1230" opacity={0.3} />
      <Shade d="M-18 330V0H18V330Z" tones={["#3a3f4a", "#4a5562", "#8d97a6", "#d6dee3"]} L={LIGHT} s={[2, 4, 3]} />
      <path d={`M${f1(lx)} ${f1(ly)}L${f1(rx)} ${f1(ry)}`} stroke="#d6dee3" strokeWidth={14} strokeLinecap="round" /><circle r={20} fill="#e9b949" />
      {[[lx, ly, left], [rx, ry, right]].map(([px, py, ch], i) => <g key={i} transform={`translate(${f1(px as number)} ${f1(py as number)})`}><path d="M0 0L-70 150M0 0L70 150" stroke="#a9b6c0" strokeWidth={3} /><Shade d="M-90 150H90Q80 190 0 190Q-80 190 -90 150Z" tones={["#5e5446", "#8c8070", "#cdbfa5", "#fff1d6"]} L={LIGHT} s={[3, 6, 4]} /><g transform="translate(0 150)">{ch as React.ReactNode}</g></g>)}
    </g>
  );
};

export const Calendar: React.FC<{ x: number; y: number; text: string; s?: number; torn?: number }> = ({ x, y, text, s = 1, torn = 0 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`}>
    <Shade d={rr(-110, -130, 220, 260, 12, 12)} tones={["#8a1e1a", "#c2392c", "#fffaf0", "#ffffff"]} L={LIGHT} s={[3, 6, 4]} />
    <rect x={-110} y={-130} width={220} height={56} rx={12} fill="#c2392c" /><text textAnchor="middle" y={30} fontSize={64} fontWeight={900} fill="#2c2456" fontFamily="Avenir Next, Arial">{text}</text>
    {torn > 0 && <g transform={`translate(${torn * 130} ${-torn * 180}) rotate(${torn * 40})`} opacity={1 - torn}><rect x={-110} y={-130} width={220} height={260} fill="#fffaf0" stroke="#c9bba0" /></g>}
  </g>
);

export const Station: React.FC<{ x: number; base: number; w?: number; h?: number; tones?: Tones }> = ({ x, base, w = 420, h = 200, tones = ["#5e5446", "#85796a", "#cdbfa5", "#fff1d6"] }) => (
  <g>
    <Shade d={rr(x, base - h, w, h, 10, 4)} tones={tones} L={LIGHT} s={[3, 7, 5]} />
    <path d={`M${x - 20} ${base - h}Q${x + w / 2} ${base - h - h * 0.6} ${x + w + 20} ${base - h}Z`} fill="#6f7e8c" /><path d={`M${x - 20} ${base - h}Q${x + w / 2} ${base - h - h * 0.6} ${x + w + 20} ${base - h}`} fill="none" stroke="#d6dee3" strokeWidth={5} />
    {Array.from({ length: Math.max(2, Math.floor(w / 90)) }, (_, i) => <rect key={i} x={x + 24 + i * 90} y={base - h * 0.78} width={52} height={h * 0.5} rx={4} fill="#fff1c9" opacity={0.95} />)}
  </g>
);

/** Kereta cepat merah-perak (livery Komodo), tampak samping. */
export const Train: React.FC<{ x: number; base: number; len?: number; s?: number }> = ({ x, base, len = 760, s = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(base)}) scale(${s})`}>
    <ellipse cx={len / 2} cy={6} rx={len * 0.56} ry={12} fill="#1d1230" opacity={0.3} />
    <Shade d={`M0 0V-120Q0 -150 40 -154H${len - 180}Q${len - 40} -150 ${len} -70Q${len + 10} -30 ${len - 20} 0Z`} tones={SILV} L={LIGHT} s={[3, 8, 6]}>
      <rect x={0} y={-80} width={len} height={24} fill="#e2482f" /><rect x={0} y={-56} width={len} height={8} fill="#a8231c" />
      {Array.from({ length: Math.floor((len - 200) / 90) }, (_, i) => <rect key={i} x={50 + i * 90} y={-138} width={60} height={34} rx={8} fill="#2b3a52" />)}
      <path d={`M${len - 150} -146Q${len - 40} -140 ${len - 10} -76L${len - 150} -90Z`} fill="#2b3a52" />
      {Array.from({ length: Math.floor((len - 200) / 90) }, (_, i) => <path key={i} d={`M${54 + i * 90} -134l22 -0`} stroke="#ffffff" strokeWidth={3} opacity={0.35} />)}
      {Array.from({ length: Math.floor(len / 90) }, (_, i) => <path key={i} d={`M${90 + i * 90} -154V0`} stroke="#8d97a6" strokeWidth={2} opacity={0.5} />)}
      <rect x={0} y={-30} width={len} height={6} fill="#6f7e8c" opacity={0.6} />
    </Shade>
    <path d={`M0 -154H${len - 180}`} stroke="#fff" strokeWidth={4} opacity={0.8} />
    {[0.12, 0.3, 0.7, 0.88].map((k, i) => <circle key={i} cx={len * k} cy={-4} r={14} fill="#23232c" />)}
  </g>
);

export const Dots: React.FC<{ x: number; y: number; n: number; shown: number; cols?: number; gap?: number; color?: string }> = ({ x, y, n, shown, cols = 10, gap = 34, color = "#ff9f43" }) => (
  <g>{Array.from({ length: n }, (_, i) => { const p = seg(shown * n, i - 0.5, i + 0.5); const cx = x + (i % cols) * gap, cy = y + Math.floor(i / cols) * gap; return <g key={i} opacity={p} transform={`translate(${f1(cx)} ${f1(cy)}) scale(${0.4 + 0.6 * p})`}><circle cy={-12} r={7} fill="#d9a07a" /><rect x={-8} y={-4} width={16} height={22} rx={7} fill={color} /></g>; })}</g>
);

export const Pill2: React.FC<{ x: number; y: number; text: string; bg?: string; fg?: string; size?: number; p?: number }> = ({ x, y, text, bg = "#fffaf0", fg = "#2c2456", size = 34, p = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${p})`} opacity={Math.min(1, p * 2)}><rect x={-text.length * size * 0.32 - 20} y={-size * 0.8} width={text.length * size * 0.64 + 40} height={size * 1.5} rx={size * 0.4} fill={bg} /><text textAnchor="middle" y={size * 0.25} fontSize={size} fontWeight={800} fill={fg} fontFamily="Avenir Next, Arial">{text}</text></g>
);

export const Tree: React.FC<{ x: number; base: number; s?: number }> = ({ x, base, s = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(base)}) scale(${s})`}><rect x={-6} y={-40} width={12} height={40} fill="#5a4630" /><circle cy={-60} r={36} fill="#3f7a68" /><circle cx={-10} cy={-70} r={18} fill="#8fc496" opacity={0.7} /></g>
);

export const House: React.FC<{ x: number; base: number; s?: number; w?: number }> = ({ x, base, s = 1, w = 90 }) => (
  <g transform={`translate(${f1(x)} ${f1(base)}) scale(${s})`}><rect x={0} y={-w * 0.55} width={w} height={w * 0.55} fill="#b08a62" /><polygon points={`${-8},${-w * 0.55} ${w / 2},${-w * 0.95} ${w + 8},${-w * 0.55}`} fill="#a5421f" /><rect x={w * 0.4} y={-w * 0.3} width={w * 0.2} height={w * 0.3} fill="#5a3a20" /></g>
);

export { Girder, Steam, Worker, poly, Frame };

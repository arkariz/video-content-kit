// Tata letak tegak untuk scene yang dipakai Short (S1: s04, s07, s14; S2: s18, s19, s21).
// Master 16:9 memakai komponen asli; di 9:16 hanya strip x 656..1264 yang terlihat, jadi benda ditumpuk ulang.
import React from "react";
import { Easing } from "remotion";
import { Frame, Glow, H, Layer, Pill, SANS, W, mix, seg, shot, useShot, type Cam, type ShotDef } from "@r3";
import { Shade, rr } from "@r3/art";
import { Depot, Factory, Ground, MoneyWorld, TRUNK_Y } from "./money";
import { Coin, CREAM, Flag, Folder, L, PriceLine, Rail, SLATE, Scene, SideTrain, Tick, WOOD, back, io, useBeat } from "./kit5";
import { act1 } from "./act1";
import { act2 } from "./act2";

type Pos = Record<string, [number, number]>;
/** Shot dua tata letak: label digambar sendiri dengan posisi per rasio. */
const dual = (base: ShotDef | null | React.FC | undefined, V: React.FC, v: Pos, bg = ["#e2682f", "#2c8c86"]) => {
  const d = base as ShotDef;
  const h = (typeof d.opts.labels === "object" ? d.opts.labels : {}) as Record<string, [number, number, ...unknown[]]>;
  const C: React.FC = () => {
    const { vertical, label, labels } = useShot();
    return (
      <>
        {vertical ? <V /> : <d.C />}
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {labels.map((l, i) => { const at = vertical ? v[l.text] : h[l.text]; return at ? <Pill key={l.text} x={at[0]} y={at[1]} text={l.text} p={label(l.text)} bg={bg[i % bg.length]} size={vertical ? 38 : 44} /> : null; })}
        </svg>
      </>
    );
  };
  return shot(C, { ...d.opts, labels: "own" });
};

const VMap: React.FC<{ off: boolean }> = ({ off }) => {
  const { t, dur, on } = useBeat();
  const f = off ? 1 : on("auditor", 1, 0.7, back), g = off ? on("guidelines", 2.2, 0.9) : 0;
  const k = seg(t, 0, Math.max(3, dur), Easing.inOut(Easing.sin));
  const cam: Cam = off ? { x: 1730, y: 690, z: mix(0.95, 1.02, k) } : { x: mix(1500, 1680, k), y: 580, z: 0.9 };
  const d = `M1150 748H1500Q1640 748 1720 ${748 + 70 * g}T1990 ${748 + 96 * g}`;
  return (
    <Frame vignette={0.34}>
      <Ground t={t} cam={cam} />
      <Layer cam={cam} d={1}>
        <MoneyWorld t={t} />
        {off && <g><path d="M1150 748H2250" stroke="#2c8c86" strokeWidth={16} strokeDasharray="34 20" strokeLinecap="round" /><path d={d} stroke="#6d3f6a" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={d} stroke="#ff9f43" strokeWidth={13} fill="none" strokeLinecap="round" /></g>}
        <Flag x={1700} y={TRUNK_Y - 18} p={f} t={t} s={1.1} />
        {f > 0.2 && <Glow x={1760} y={TRUNK_Y - 150} r={230} color="#ffb36b" p={0.7 * f} t={t} />}
      </Layer>
    </Frame>
  );
};
const VToContract: React.FC = () => {
  const { t, on } = useBeat();
  const rise = on("estimate", 3.6, 1.3, io), pass = on("passed", 5.6, 1), land = on("signed", 7.6, 0.8);
  return (
    <Scene mood="day">
      <Rail y={760} />
      <g transform="translate(960 756)">{[-215, 215].map((a) => <Shade key={a} d={rr(a - 17, -540, 34, 542, 11, 3)} tones={SLATE} L={L} s={[3, 10, 6]} />)}<Shade d={rr(-248, -576, 496, 48, 18)} tones={SLATE} L={L} s={[4, 12, 7]} />{[-70, 0, 70].map((a, i) => <circle key={a} cx={a} cy={-552} r={12} fill={pass > i / 3 ? "#9fe0a8" : "#fff6dc"} />)}</g>
      <PriceLine x0={800} x1={1120} y={756} h={250} />
      <g opacity={land}><Shade d={rr(820, 440, 280, 30, 12)} tones={WOOD} L={L} s={[3, 9, 5]} /></g>
      <Folder x={960} y={mix(mix(750, 440, rise), 438, land)} s={0.62} kind={land > 0.7 ? "contract" : "bid"} open={0.6 + 0.4 * land} stamp={land > 0.85} rot={Math.sin(t * 3) * 3 * (1 - land)} />
    </Scene>
  );
};
const VSixteen: React.FC = () => {
  const { t, at } = useBeat();
  const tC = at("twelve", 4), tR = at("seven", 9.5);
  const big = seg(t, tC - 1, tC - 0.2, io) * (1 - seg(t, tR - 1.4, tR - 0.6, io));
  return (
    <Scene mood="day" city={false} horizon={220}>
      {Array.from({ length: 16 }, (_, i) => { const x = i % 2 ? 1108 : 812, y = 330 + Math.floor(i / 2) * 60, lit = i < 7 ? seg(t, tR - 0.3 + i * 0.12, tR + i * 0.12) : 0; return <g key={i} opacity={(1 - big) * (t > tR + 0.9 && i >= 7 ? 0.45 : 1)}>{lit > 0 && <Glow x={x} y={y - 20} r={120} color="#fff0a8" p={lit} t={t} />}<SideTrain x={x} y={y} s={0.4 * seg(t, 0.2 + i * 0.06, 0.45 + i * 0.06, back)} n={3} t={t} /></g>; })}
      {big > 0.01 && <g opacity={big}><path d={rr(672, 270, 576, 480, 36)} fill="#fff6dc" />{Array.from({ length: 12 }, (_, i) => { const x = i % 2 ? 1108 : 812, y = 350 + Math.floor(i / 2) * 74, p = seg(t, tC - 0.7 + i * 0.13, tC - 0.45 + i * 0.13, back); return <g key={i}><SideTrain x={x + 18} y={y} s={0.4 * p} n={1} t={t} /><circle cx={x - 70} cy={y - 24} r={22 * p} fill="#2c8c86" /><text x={x - 70} y={y - 15} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={25 * p} fill="#fff">{i + 1}</text></g>; })}</g>}
    </Scene>
  );
};
const VReply: React.FC = () => {
  const { t, at, on } = useBeat();
  const slide = on("answer", 1, 1), link = on("followed", 8, 1.4);
  return (
    <Scene mood="warm">
      <g transform="translate(960 420) scale(0.9)"><Depot x={0} base={0} t={t} /></g>
      <Rail y={470} />
      <Folder x={812} y={760} s={0.9} kind="audit" open={0.95} />
      <Folder x={mix(1700, 1108, slide)} y={760} s={0.9} kind="reply" open={0.95} />
      {link > 0 && <><path d="M1060 470C1010 360 880 360 830 462" stroke="#35995f" strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="340" strokeDashoffset={340 * (1 - link)} /><Tick x={830} y={462} p={seg(t, at("followed", 8) + 1.1, at("followed", 8) + 1.5, back)} /></>}
    </Scene>
  );
};
const VCapacity: React.FC = () => {
  const { t, at, on } = useBeat();
  const tE = at("eight", 2.6), tT = at("two", 8), row2 = on("managed", 7, 0.5);
  const fill = (i: number) => (i === 0 ? seg(t, tT - 0.3, tT + 0.3) : i === 1 ? seg(t, tT + 0.2, tT + 0.8) : i === 2 ? 0.5 * seg(t, tT + 0.9, tT + 1.5) : 0);
  return (
    <Scene mood="day" city={false} horizon={240}>
      <Shade d={rr(690, 120, 540, 120, 24)} tones={CREAM} L={L} s={[4, 12, 7]} />
      {Array.from({ length: 12 }, (_, i) => <g key={i}><path d={rr(712 + (i % 6) * 84, 138 + Math.floor(i / 6) * 46, 72, 38, 9)} fill={t > 0.2 + i * 0.1 ? "#2c8c86" : "#cdb488"} /><text x={748 + (i % 6) * 84} y={166 + Math.floor(i / 6) * 46} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={24} fill="#fff6dc">{i + 1}</text></g>)}
      <path d={rr(668, 340, 280, 425, 22)} fill="#9c7488" /><path d={rr(972, 340, 280, 425, 22)} fill="#9c7488" opacity={0.35 + 0.65 * row2} />
      {Array.from({ length: 8 }, (_, i) => { const y = 392 + i * 50; return <g key={i}><g opacity={seg(t, tE - 0.9 + i * 0.13, tE - 0.7 + i * 0.13)}><SideTrain x={808} y={y} s={0.38} n={3} t={t} ghost /></g><g opacity={row2}><SideTrain x={1112} y={y} s={0.38} n={3} t={t} ghost />{fill(i) > 0 && <><clipPath id={`vk${i}`}><rect x={980} y={y - 70} width={264 * fill(i)} height={80} /></clipPath><g clipPath={`url(#vk${i})`}><Glow x={1112} y={y - 20} r={120} color="#fff0a8" p={0.7} t={t} /><SideTrain x={1112} y={y} s={0.38} n={3} t={t} /></g></>}</g></g>; })}
    </Scene>
  );
};
const VMissing: React.FC = () => {
  const { t, at } = useBeat(); const tN = at("nine", 2.6);
  return (
    <Scene mood="day" city={false} horizon={240}>
      {Array.from({ length: 16 }, (_, i) => { const x = i % 2 ? 1108 : 812, y = 330 + Math.floor(i / 2) * 61, filled = i < 7, p = filled ? 1 : seg(t, tN - 0.3 + (i - 7) * 0.09, tN + (i - 7) * 0.09); return <g key={i}><path d={rr(x - 140, y - 52, 280, 58, 12)} fill={filled ? "#c9968a" : "#2c8c86"} opacity={filled ? 0.8 : 0.35 + 0.2 * p} />{filled ? <SideTrain x={x} y={y} s={0.38} n={3} t={t} /> : <g opacity={p}><SideTrain x={x} y={y} s={0.38} n={3} t={t} ghost /></g>}</g>; })}
    </Scene>
  );
};
const VPenalty: React.FC = () => {
  const { t, on } = useBeat();
  const pen = on("penalties", 6, 0.8, back), blank = on("amount", 10.5, 0.6);
  return (
    <Scene mood="warm">
      <g transform="translate(792 380) scale(0.52)"><Depot x={0} base={0} t={t} /></g>
      <g transform="translate(1125 380) scale(0.48)"><Factory x={0} base={0} t={t} /></g>
      <path d="M1110 410C1040 480 880 480 810 410" stroke="#e2682f" strokeWidth={10} fill="none" strokeDasharray="20 16" strokeDashoffset={t * 50} opacity={pen} /><path d="M810 410l40 4l-14 36Z" fill="#e2682f" opacity={pen} />
      <Folder x={850} y={750} s={0.76} kind="contract" open={0.25} stamp />
      <g transform="translate(850 650) scale(0.8)"><path d="M-58 -90H58L10 0L58 90H-58L-10 0Z" fill="#d8fbff" opacity={0.7} /><path d="M-36 -56H36L0 -4Z" fill="#ffc233" /><path d="M-46 88L0 40L46 88Z" fill="#ffc233" />{[-94, 94].map((b) => <path key={b} d={`M-74 ${b}H74`} stroke="#8a5a34" strokeWidth={19} strokeLinecap="round" />)}</g>
      {pen > 0 && <g transform={`translate(1110 ${mix(300, 620, pen)})`}><Glow x={0} y={0} r={130} color="#ffb36b" p={0.8} t={t} /><g transform={`scale(${Math.max(0.12, Math.abs(Math.cos(t * 1.6)))} 1)`}><Coin x={0} y={0} r={66} /></g></g>}
      {blank > 0 && <g transform={`translate(1110 735) scale(${blank})`}><path d={rr(-100, -30, 200, 60, 18)} fill="#fff6dc" stroke="#e2682f" strokeWidth={6} strokeDasharray="16 11" /></g>}
    </Scene>
  );
};

export const vert = {
  s04: [dual(act1.s04[0], () => <VMap off={false} />, { "STATE AUDITOR": [960, 200] }), dual(act1.s04[1], () => <VMap off />, { "OFF GUIDELINES": [960, 200] })],
  s07: [dual(act1.s07[0], VToContract, { "ABOVE ESTIMATE": [960, 110], SIGNED: [960, 190] }), dual(act1.s07[1], VSixteen, { "12 CARS": [960, 140], "RP3.83 TRILLION": [960, 225] })],
  s14: [dual(act2.s14[0], VReply, { "FOLLOWED UP": [960, 190] }), null],
  s18: [dual(act2.s18[0], VCapacity, { "8 EXPECTED": [808, 320], "ONLY 2-3": [1112, 320] }), null],
  s19: [dual(act2.s19[0], VMissing, { "9 MISSING": [960, 140], "1+ YEAR": [960, 225] }), act2.s19[1]],
  s21: [dual(act2.s21[0], VPenalty, { PENALTIES: [960, 190] }), null],
};

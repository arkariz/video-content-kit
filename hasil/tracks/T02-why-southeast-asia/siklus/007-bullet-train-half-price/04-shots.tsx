// T02-007: adegan hero s11 (cetakan membuka, gelagar keluar) dan s12 (pengangkut, peluncur). Acuan proses: P01b (EVALUASI.md).
// Spesifikasi: 03-visual.json v2 (s11, s12), klaim C07 dan C23. Cahaya kunci: matahari pagi dari kiri atas.
import React from "react";
import { Easing } from "remotion";
import { Frame, Layer, clamp, defineShots, mix, seg, shot, useShot } from "@r3";
import { RoofCorner } from "@r3/art";
import { Carrier, Launcher, Pier, Plain } from "./parts/via";
import { Cone, Girder, HallBack, HallFar, Motes, MouldBack, MouldFront, OverheadCrane, RailBed, RebarStack, Steam, Vehicle, Worker, poly, proj } from "./parts/pabrik";

const tw = (x: number, fb: number) => (Number.isFinite(x) ? x : fb);

const Floor: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="fl" gradientUnits="userSpaceOnUse" x1={0} y1={700} x2={0} y2={1250}><stop offset={0} stopColor="#e3d3ae" /><stop offset={0.5} stopColor="#cdb98f" /><stop offset={1} stopColor="#a8926c" /></linearGradient>
    </defs>
    <rect x={-800} y={700} width={3600} height={900} fill="url(#fl)" />
    {Array.from({ length: 30 }, (_, i) => { const x = -1800 + i * 220; return <path key={i} d={`M${x} 1300L${960 + (x - 960) * 0.18} 700`} stroke="#a8926c" strokeWidth={2} opacity={0.2} />; })}
    {[740, 800, 880, 990, 1130].map((y, i) => <path key={i} d={`M-800 ${y}H2800`} stroke="#a8926c" strokeWidth={1.5 + i * 0.5} opacity={0.2} />)}
    {/* tambalan cahaya dari jendela atap */}
    {[240, 760, 1280].map((x, i) => <path key={i} d={poly([[x, 760], [x + 250, 760], [x + 400, 900], [x + 90, 900]])} fill="#fff6dc" opacity={0.2 + 0.04 * Math.sin(t * 0.5 + i)} />)}
  </g>
);

const FactoryShot: React.FC = () => {
  const { t, word, vertical, dur } = useShot();
  const tOpen = tw(word("casts"), 2.2) - 0.35, tSlide = tOpen + 1.1, tEnd = tSlide + 2.8;
  const open = seg(t, tOpen, tOpen + 1.1, Easing.out(Easing.back(1.2)));
  const slide = seg(t, tSlide, tEnd, Easing.inOut(Easing.cubic));
  const cam = { x: vertical ? 900 : mix(760, 1000, slide), y: mix(600, 560, slide), z: mix(vertical ? 1.0 : 1.35, vertical ? 1.0 : 1.0, seg(t, 0.2, tEnd + 0.6, Easing.inOut(Easing.sin))) };
  const u = 26, ox = 60, oy = 700, gx = slide * 33;
  const trolley = 520 + t * 22 + Math.sin(t * 0.6) * 20;
  const steamOp = mix(0.5, 0.2, seg(t, tOpen, tOpen + 1.5));
  const dust = seg(t, tSlide, tSlide + 0.6) * (1 - seg(t, tEnd - 0.2, tEnd + 0.5));
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><HallBack t={t} /></Layer>
      <Layer cam={cam} d={0.35}><HallFar t={t} /></Layer>
      <Layer cam={cam} d={0.36}><rect x={-700} y={170} width={3400} height={560} fill="#fff6dc" opacity={0.38} /></Layer>
      <Layer cam={cam} d={0.45}><OverheadCrane t={t} trolley={trolley} hook={150 + Math.sin(t * 0.8) * 8} /></Layer>
      <Layer cam={cam} d={1}>
        <Floor t={t} />
        <RebarStack x={-120} base={760} s={1.1} />
        <Worker x={600} base={790} h={66} t={t} seed={2} />
        <Worker x={690} base={806} h={66} t={t} seed={4} />
        <Worker x={1130} base={790} h={66} t={t + 1} seed={6} wave={slide > 0.9} />
        <Cone x={1030} base={830} s={1.1} /><Cone x={1075} base={846} s={1.1} />
        <path d={poly([[ox - 40, oy + 26], [ox + 35 * u, oy + 26], [ox + 36 * u, oy + 54], [ox - 60, oy + 54]])} fill="#5a4630" opacity={0.28} />
        <path d={poly([[ox + (gx - 1) * u, oy + 22], [ox + (gx + 33) * u, oy + 22], [ox + (gx + 34) * u, oy + 52], [ox + (gx) * u, oy + 52]])} fill="#4a3822" opacity={0.45 * seg(t, tSlide, tSlide + 0.4)} />
        <g transform={vertical ? "translate(900 560) rotate(-58) scale(0.6) translate(-1000 -560)" : undefined}>
        <RailBed ox={ox} oy={oy} u={u} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={poly([[ox + (i * 3.3 + 1) * u, oy + 60], [ox + (i * 3.3 + 1.6) * u, oy + 60], [ox + (i * 3.3 + 3.2) * u, oy + 128], [ox + (i * 3.3 + 2.2) * u, oy + 128]])} fill="#5a4630" opacity={0.16 * open} />)}
        <path d={poly([[ox - 30, oy + 16], [ox + 34 * u, oy + 16], [ox + 34 * u, oy + 26], [ox - 30, oy + 26]])} fill="#ff9f43" opacity={0.95} />
        <MouldBack ox={ox} oy={oy} u={u} open={open} />
        <path d={poly([[380, 120], [520, 120], [900, 760], [560, 760]])} fill="#fff6dc" opacity={0.22 + 0.04 * Math.sin(t * 0.7)} />
        <path d={poly([[700, 120], [780, 120], [1180, 760], [1000, 760]])} fill="#fff6dc" opacity={0.15} />
        <Steam t={t} x0={200} x1={900} y={600} n={14} op={steamOp} seed={3} />
        <Girder ox={ox + gx * u} oy={oy - 0.9 * u} u={u} />
        <MouldFront ox={ox} oy={oy} u={u} open={open} t={t} />
        </g>
        <Steam t={t + 4} x0={160} x1={860} y={700} n={8} op={steamOp * 0.7} seed={9} scale={0.8} />
        {dust > 0 && <ellipse cx={ox + (gx + 30) * u - 60} cy={oy + 18} rx={160} ry={14} fill="#fff6dc" opacity={0.3 * dust} />}
        <g opacity={0.88} transform={vertical ? "translate(200 165) scale(0.62)" : undefined}><Vehicle x={1070} base={850} len={190} hgt={88} kind="truk" />
        <Vehicle x={1300} base={850} len={380} hgt={112} kind="bus" /></g>
      </Layer>
      <Layer cam={cam} d={1.0}><Motes t={t} /></Layer>
      <Layer cam={cam} d={1.4} blur={8}>
        <path d={poly([[-120, 1100], [-120, 840], [380, 990], [520, 1120]])} fill="#3a3f4a" opacity={0.85} />
        <path d={poly([[-120, 840], [380, 990]])} stroke="#fff6dc" strokeWidth={5} opacity={0.6} />
      </Layer>
      <Layer cam={cam} d={1.45} blur={7}>
        <g opacity={0.92}>
          {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${1880 + Math.sin(t * 0.5) * 6} ${-90 + i * 56}) scale(0.75) rotate(${i % 2 ? 90 : 0})`}><rect x={-26} y={-18} width={52} height={92} rx={26} fill="none" stroke="#5a4a3a" strokeWidth={14} /></g>)}
        </g>
      </Layer>
    </Frame>
  );
};

const Viaduct: React.FC<{ ox: number; oy: number; u: number; spans: number[]; piers: number[]; bare?: number[]; endCap?: number }> = ({ ox, oy, u, spans, piers, bare = [], endCap }) => (
  <g>
    {[...bare, ...piers].map((x) => <Pier key={x} ox={ox} oy={oy} u={u} x={x} head={!bare.includes(x)} />)}
    {bare.map((x) => <Pier key={"b" + x} ox={ox} oy={oy} u={u} x={x} head={true} />)}
    {spans.map((x0) => <Girder key={x0} ox={ox + x0 * u} oy={oy + 3 * u} u={u} ends={x0 + 32 === endCap} rim={0.8} />)}
  </g>
);

const Crew: React.FC<{ ox: number; oy: number; u: number; t: number; list: [number, number, number][] }> = ({ ox, oy, u, t, list }) => {
  const p = proj(ox, oy, u);
  return <g>{list.map(([x, y, z], i) => { const q = p(x, y, z); return <Worker key={i} x={q[0]} base={q[1]} h={u * 2.4} t={t} seed={i + 2} wave={i === 0} />; })}</g>;
};
const Ground: React.FC<{ ox: number; oy: number; u: number }> = ({ ox, oy, u }) => (
  <g>
    <path d={poly([[-100, 800], [2100, 740], [2100, 790], [-100, 860]])} fill="#a8815a" opacity={0.55} />
    <path d={poly([[-100, 826], [2100, 764]])} stroke="#f3e2ae" strokeWidth={3} strokeDasharray="40 36" opacity={0.7} />
    <ellipse cx={ox + (-44 + 10) * u} cy={oy + 6.4 * u} rx={17 * u} ry={14} fill="#3a2a18" opacity={0.4} />
    {[-58, -44, -30].map((x) => <rect key={x} x={ox + (x + 10) * u} y={oy + 5.5 * u} width={26} height={0.55 * u} fill="#5e4a30" />)}
    <Girder ox={ox + (-60 + 10) * u} oy={oy + 6 * u} u={u} ends={false} rim={0.6} />
    <Girder ox={ox + (-60 + 10) * u} oy={oy + 6 * u - 3.4 * u} u={u} ends={false} rim={0.6} />
    <Vehicle x={1560} base={810} len={150} hgt={64} kind="truk" />
    {[0, 1, 2, 3].map((i) => <Cone key={i} x={1150 + i * 60} base={826 + i * -6} s={0.55} />)}
  </g>
);

const Shadow3: React.FC<{ ox: number; oy: number; u: number; x0: number; x1: number }> = ({ ox, oy, u, x0, x1 }) => {
  const p = proj(ox, oy, u);
  return <path d={poly([p(x0, 1, -12), p(x1, 1, -12), p(x1 + 7, 12, -12), p(x0 + 7, 12, -12)])} fill="#3b4a56" opacity={0.28} />;
};

const CarrierShot: React.FC = () => {
  const { t, word, vertical, dur } = useShot();
  const tA = tw(word("axles"), 2.5), p = seg(t, 0, dur + 0.5, Easing.inOut(Easing.sin));
  const x0 = mix(-72, -34, p);
  const u = 17, ox = 1188, oy = 640;
  const cam = { x: mix(vertical ? 900 : 780, vertical ? 900 : 940, p), y: 560, z: vertical ? 1.0 : mix(1.4, 1.2, p) };
  const sway = Math.sin(t * 3.2) * 0.12;
  const g = vertical ? "translate(900 520) rotate(-30) scale(0.62) translate(-1100 -600)" : undefined;
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><Plain t={t} horizon={330} /></Layer>
      <Layer cam={cam} d={1}>
        <g transform={g}>
          <Ground ox={ox} oy={oy} u={u} />
          <Shadow3 ox={ox} oy={oy} u={u} x0={-70} x1={40} />
          <Viaduct ox={ox} oy={oy} u={u} spans={[-64, -32]} piers={[-64, -32, 0]} bare={[32]} endCap={0} />
          <Crew ox={ox} oy={oy} u={u} t={t} list={[[-6, 3, 0], [-2, 9, 0], [34, 4, -3]]} />
          <ellipse cx={ox + (x0 + 17) * u} cy={oy + 18} rx={17 * u} ry={14} fill="#4a3822" opacity={0.3} />
          <Carrier ox={ox} oy={oy} u={u} x0={x0} t={t} run={1 - seg(t, dur - 1, dur + 0.5)} />
          <Girder ox={ox + (x0 + 1) * u} oy={oy - (1.8 + sway * 0.2) * u} u={u} rim={1} />
          <Steam t={t} x0={ox + (x0 - 2) * u} x1={ox + (x0 + 34) * u} y={oy + 14} n={14} op={0.3} seed={5} scale={0.45} />
        </g>
      </Layer>
      <Layer cam={cam} d={1.0}><Motes t={t} n={30} seed={11} y0={80} y1={700} /></Layer>
      <Layer cam={cam} d={1.4} blur={8}>
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-100 + i * 70} 1100V${930 + (i % 2) * 14}`} stroke="#4a4036" strokeWidth={18} opacity={0.85} />)}
        <path d="M-140 940H700M-140 1000H700" stroke="#4a4036" strokeWidth={18} opacity={0.85} />
      </Layer>
    </Frame>
  );
};

const LauncherShot: React.FC = () => {
  const { t, word, vertical, dur } = useShot();
  const tL = tw(word("launching"), 0.3);
  const lift = seg(t, tL + 0.2, tL + 1.0, Easing.inOut(Easing.cubic)), move = seg(t, tL + 1.0, tL + 2.8, Easing.inOut(Easing.cubic)), drop = seg(t, tL + 2.8, tL + 3.9, Easing.inOut(Easing.cubic));
  const u = 17, ox = 1188, oy = 640, zt = 9.4;
  const trolleyX = mix(-17, 16, move);
  const gTop = mix(1.8 + 3, 1.8 + 3 + 1.4, lift); // z atas gelagar
  const cableLen = zt + 0.1 - mix(mix(4.8, 6.2, lift), 3, drop);
  const gz = mix(mix(1.8, 3.2, lift), -3, drop); // z dasar gelagar
  const cam = { x: mix(vertical ? 900 : 940, vertical ? 900 : 1040, move), y: 560, z: vertical ? 1.0 : 1.2 };
  const g = vertical ? "translate(900 520) rotate(-30) scale(0.62) translate(-1100 -600)" : undefined;
  void gTop;
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><Plain t={t} horizon={330} /></Layer>
      <Layer cam={cam} d={1}>
        <g transform={g}>
          <Ground ox={ox} oy={oy} u={u} />
          <Shadow3 ox={ox} oy={oy} u={u} x0={-70} x1={40} />
          <Viaduct ox={ox} oy={oy} u={u} spans={[-64, -32]} piers={[-64, -32, 0]} bare={[32]} endCap={0} />
          <Crew ox={ox} oy={oy} u={u} t={t} list={[[-2, 3, 0], [1.5, 10, 0], [-45, 3, 0]]} />
          <Carrier ox={ox} oy={oy} u={u} x0={-34} t={t} run={0} />
          {drop >= 1 ? <Girder ox={ox} oy={oy + 3 * u} u={u} rim={0.8} /> : <Girder ox={ox + (trolleyX - 16) * u} oy={oy - gz * u} u={u} rim={1} />}
          <Launcher ox={ox} oy={oy} u={u} x0={-46} x1={40} zb={7} trolleyX={trolleyX} cable={cableLen} frontLeg={-3} t={t} />
          {drop > 0 && drop < 1 && <ellipse cx={ox + 16 * u + 60} cy={oy + 8 * u} rx={14} ry={6} fill="#fff6dc" opacity={0.0} />}
        </g>
      </Layer>
      <Layer cam={cam} d={1.0}><Motes t={t} n={30} seed={13} y0={80} y1={700} /></Layer>
      <Layer cam={cam} d={1.4} blur={8}>
        <path d={poly([[1500, 1100], [1500, 960], [2100, 900], [2100, 1100]])} fill="#6b6050" opacity={0.8} />
      </Layer>
    </Frame>
  );
};

const RhythmShot: React.FC = () => {
  const { t, word, vertical, dur } = useShot();
  const tB = tw(word("beam"), 0.5);
  const u = 9, ox = 60, oy = 600;
  const nSp = 3 + (t > tB ? 1 : 0) + Math.floor(Math.max(0, t - tB) / 0.8);
  const n = Math.min(7, nSp);
  const spans = Array.from({ length: n }, (_, i) => i * 32), piers = Array.from({ length: n + 1 }, (_, i) => i * 32);
  const xf = n * 32;
  const land = (i: number) => seg(t, tB + (i - 2) * 0.8 - 0.4, tB + (i - 2) * 0.8, Easing.out(Easing.back(1.3)));
  const cam = { x: mix(700, 1100, seg(t, 0, dur + 0.4, Easing.inOut(Easing.sin))), y: 540, z: vertical ? 1.0 : mix(1.5, 1.0, seg(t, 0, dur + 0.4, Easing.inOut(Easing.sin))) };
  const g = vertical ? "translate(900 600) rotate(-30) scale(0.7) translate(-900 -600)" : undefined;
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><Plain t={t} horizon={330} /></Layer>
      <Layer cam={cam} d={1}>
        <g transform={g}>
          <Shadow3 ox={ox} oy={oy} u={u} x0={-8} x1={xf + 8} />
          {piers.map((x) => <Pier key={x} ox={ox} oy={oy} u={u} x={x} gh={12} />)}
          {spans.map((x0, i) => <g key={x0} transform={i >= 2 ? `translate(0 ${-(1 - land(i)) * 90})` : undefined} opacity={i >= 2 ? Math.min(1, land(i) * 2) : 1}><Girder ox={ox + x0 * u} oy={oy + 3 * u} u={u} ends={false} rim={0.8} /></g>)}
          <Launcher ox={ox} oy={oy} u={u} x0={xf - 46} x1={xf + 40} zb={7} trolleyX={xf + 16} cable={9.5} frontLeg={-3} t={t} />
        </g>
      </Layer>
      <Layer cam={cam} d={1.0}><Motes t={t} n={24} seed={17} y0={80} y1={700} /></Layer>
    </Frame>
  );
};

export default defineShots({
  s12: [
    shot(CarrierShot, { labels: { "18 AXLES": [330, 90, "none"] }, labelBg: ["#c2501c"], drift: false, focus: 900 }),
    shot(LauncherShot, { labels: { LAUNCHER: [330, 90, "none"] }, labelBg: ["#2c2456"], drift: false, focus: 900 }),
    shot(RhythmShot, { labels: { "ONE BEAM": [330, 90, "none"] }, labelBg: ["#c2501c"], drift: false, focus: 900 }),
  ],
  s11: [shot(FactoryShot, { labels: { "32 METRES": [330, 90, "none"], "750-800 TONNES": [330, 180, "none"] }, labelBg: ["#2c2456", "#c2501c"], drift: false, focus: 900 })],
});

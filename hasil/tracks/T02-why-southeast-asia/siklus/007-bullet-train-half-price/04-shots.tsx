// T02-007: adegan hero s11 (cetakan membuka, gelagar keluar) dan s12 (pengangkut, peluncur). Acuan proses: P01b (EVALUASI.md).
// Spesifikasi: 03-visual.json v2 (s11, s12), klaim C07 dan C23. Cahaya kunci: matahari pagi dari kiri atas.
import React from "react";
import { Easing } from "remotion";
import { Frame, Layer, R, clamp, defineShots, mix, seg, shot, useShot } from "@r3";
import { RoofCorner, Shade, f1 } from "@r3/art";
import { Enggang } from "@r3/cast/T02";
import { LAIN } from "./parts/lain";
import { Carrier, Launcher, Pier, Plain } from "./parts/via";
import { Cone, Girder, HallBack, HallFar, Motes, MouldBack, MouldFront, OverheadCrane, RailBed, RebarStack, Steam, Vehicle, Worker, poly, proj } from "./parts/pabrik";

const YELT: [string, string, string, string] = ["#6e4a10", "#a5741f", "#d9a33c", "#ffe29a"];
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

/* ---------------- s10: cara China, pabrik gelagar sementara ---------------- */
const FlyShot: React.FC = () => {
  const { t, dur, vertical } = useShot();
  const p = seg(t, 0, dur + 0.5, Easing.inOut(Easing.sin));
  const u = 9, ox = -260, oy = 560;
  const cam = { x: mix(vertical ? 900 : 560, vertical ? 900 : 1180, p), y: mix(600, 560, p), z: vertical ? 1.0 : mix(1.5, 1.2, p) };
  const spans = Array.from({ length: 10 }, (_, i) => i * 32), piers = Array.from({ length: 11 }, (_, i) => i * 32);
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><Plain t={t} horizon={330} /></Layer>
      <Layer cam={cam} d={1}>
        <g transform={vertical ? "translate(900 560) rotate(-20) scale(0.7) translate(-900 -560)" : undefined}>
          <Shadow3 ox={ox} oy={oy} u={u} x0={-4} x1={320} />
          <Viaduct ox={ox} oy={oy} u={u} spans={spans} piers={piers} />
        </g>
      </Layer>
      <Layer cam={cam} d={1.0}><Motes t={t} n={24} seed={21} y0={80} y1={700} /></Layer>
      <Layer cam={cam} d={1.4} blur={8}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${1500 + i * 70} 1100V${940 + (i % 2) * 12}`} stroke="#4a4036" strokeWidth={18} opacity={0.85} />)}</Layer>
    </Frame>
  );
};

const YardShot: React.FC = () => {
  const { t, word, vertical, dur } = useShot();
  const tS = tw(word("scratch"), 2.0);
  const out = seg(t, tS - 0.2, tS + 1.8, Easing.inOut(Easing.cubic));
  const u = 11, trolley = 600 + t * 26;
  const cam = { x: mix(960, 1000, out), y: 560, z: vertical ? 1.0 : mix(1.05, 1.18, seg(t, 0, dur + 0.4)) };
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><Plain t={t} horizon={300} /></Layer>
      <Layer cam={cam} d={0.7}>
        {/* pabrik seng beratap gergaji di belakang */}
        <rect x={80} y={290} width={1500} height={250} fill="#cdb488" /><rect x={80} y={290} width={1500} height={20} fill="#a8895c" />
        {Array.from({ length: 78 }, (_, i) => <rect key={i} x={80 + i * 19.2} y={310} width={9} height={230} fill="#b89f70" opacity={0.5} />)}
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={poly([[80 + i * 300, 290], [380 + i * 300, 290], [380 + i * 300, 200], [300 + i * 300, 290]])} fill="#6f7e8c" />)}
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={poly([[300 + i * 300, 290], [380 + i * 300, 200], [380 + i * 300, 290]])} fill="#fffdf0" opacity={0.9} />)}
        <rect x={1200} y={400} width={300} height={140} fill="#3a3f4a" opacity={0.8} />
      </Layer>
      <Layer cam={cam} d={1}>
        <rect x={-800} y={540} width={3600} height={900} fill="#c8b48c" opacity={0.9} />
        <g>
          <Shadow3 ox={0} oy={0} u={1} x0={0} x1={0} />
          {[0, 1, 2, 3].map((k) => {
            const lead = k === 3 ? out * 10 : 0;
            const ox = 210 + k * 120 + lead * u * 3, oy = 640 + k * 70 - lead * 4;
            return <g key={k}><ellipse cx={ox + 16 * u} cy={oy + 6} rx={17 * u} ry={9} fill="#4a3822" opacity={0.3} /><Girder ox={ox} oy={oy} u={u} ends={k === 3} rim={0.8} /></g>;
          })}
        </g>
        <RebarStack x={1330} base={700} s={0.9} />
        <Worker x={1250} base={850} h={64} t={t} seed={3} /><Worker x={1330} base={870} h={64} t={t} seed={5} wave />
        <Cone x={1120} base={900} s={1.0} /><Cone x={1170} base={914} s={1.0} />
      </Layer>
      <Layer cam={cam} d={0.8}><OverheadCrane t={t} trolley={trolley} hook={170} /></Layer>
      <Layer cam={cam} d={1.0}><Steam t={t} x0={300} x1={1000} y={760} n={10} op={0.3} seed={4} scale={0.7} /><Motes t={t} n={24} seed={23} y0={80} y1={700} /></Layer>
    </Frame>
  );
};

/* ---------------- s13: satu km, 31 bentang, gerakan sama ---------------- */
const KmShot: React.FC = () => {
  const { t, word, vertical } = useShot();
  const t0 = tw(word("31"), 0.8);
  const N = 31, x0 = 80, w = 1760 / N;
  const lit = Math.min(N, Math.max(0, Math.floor((t - t0) / 0.1)));
  const cam = { x: 960, y: 540, z: 1 + 0.04 * seg(t, 0, 8) };
  const field = (x: number, y: number, ww: number, hh: number, c: string, k: number) => <g key={k}><rect x={x} y={y} width={ww} height={hh} fill={c} />{Array.from({ length: Math.floor(hh / 14) }, (_, i) => <path key={i} d={`M${x} ${y + i * 14}h${ww}`} stroke="#fff6dc" strokeWidth={2} opacity={0.18} />)}</g>;
  const fields: [number, number, number, number, string][] = [[0, 0, 330, 250, "#e0c27a"], [340, 0, 260, 250, "#cfae62"], [610, 0, 420, 250, "#e8d08a"], [1040, 0, 280, 250, "#d6b86d"], [1330, 0, 590, 250, "#e0c27a"], [0, 830, 420, 250, "#d6b86d"], [430, 830, 360, 250, "#e8d08a"], [800, 830, 500, 250, "#cfae62"], [1310, 830, 610, 250, "#e0c27a"], [0, 260, 260, 240, "#d6b86d"], [1560, 260, 360, 240, "#e8d08a"], [0, 580, 300, 240, "#e8d08a"], [1600, 580, 320, 240, "#cfae62"]];
  return (
    <Frame vignette={0.35}>
      <Layer cam={cam} d={1}>
        <g transform={vertical ? "rotate(90 960 540) translate(0 0)" : undefined}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#ecdca8" />
          {fields.map((f, i) => field(f[0], f[1], f[2], f[3], f[4], i))}
          <path d="M0 470H1920M0 612H1920" stroke="#9c7a4a" strokeWidth={0} />
          {[[360, 420], [820, 640], [1220, 410], [1480, 650]].map(([x, y], i) => <g key={i}><polygon points={`${x},${y} ${x + 70},${y} ${x + 70},${y + 40} ${x},${y + 40}`} fill="#b08a62" /><polygon points={`${x - 8},${y} ${x + 35},${y - 36} ${x + 78},${y}`} fill="#a5421f" /></g>)}
          {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={100 + i * 118} cy={i % 2 ? 470 : 622} r={9} fill="#6a8a5a" />)}
          <path d="M440 0L470 1080" stroke="#c9a971" strokeWidth={22} /><path d="M1100 0L1070 1080" stroke="#c9a971" strokeWidth={22} />
          {/* bayangan jalur */}
          <rect x={x0 + 8} y={576} width={1760} height={78} fill="#4a3822" opacity={0.28} />
          {/* 31 bentang */}
          {Array.from({ length: N }, (_, i) => {
            const on = i < lit, pulse = i === lit - 1 ? 1 : 0;
            return <g key={i}>
              <rect x={x0 + i * w} y={510} width={w} height={64} fill={on ? "#e6d9bf" : "#c9bba0"} />
              <rect x={x0 + i * w} y={510} width={w} height={8} fill="#fff6dc" opacity={0.9} />
              <rect x={x0 + i * w} y={564} width={w} height={10} fill="#8f8576" />
              <path d={`M${x0 + i * w} 510V574`} stroke={on ? "#ff9f43" : "#8f8576"} strokeWidth={on ? 5 : 2} />
              {on && <rect x={x0 + i * w} y={510} width={w} height={64} fill="#ffd9a0" opacity={0.18 + 0.4 * pulse} />}
            </g>;
          })}
          <path d={`M${x0} 530H${x0 + 1760}M${x0} 556H${x0 + 1760}`} stroke="#3a3f4a" strokeWidth={4} />
          <path d={`M${x0 + 1760} 510V574`} stroke="#ff9f43" strokeWidth={lit >= N ? 5 : 2} />
          {Array.from({ length: 3 }, (_, i) => { const bx = ((t * (90 + i * 30) + i * 700) % 2200) - 200; return <path key={i} d={`M${bx} ${300 + i * 90}q10 -10 20 0q10 -10 20 0`} stroke="#6b6050" strokeWidth={3} fill="none" />; })}
        </g>
      </Layer>
    </Frame>
  );
};

const CycleShot: React.FC = () => {
  const { t, vertical } = useShot();
  const P = 3.6, k = Math.floor(t / P), tt = t % P, xf = k * 32;
  const arrive = seg(tt, 0, 1.2, Easing.inOut(Easing.cubic)), lift = seg(tt, 1.2, 1.6, Easing.inOut(Easing.cubic)), move = seg(tt, 1.6, 2.8, Easing.inOut(Easing.cubic)), drop = seg(tt, 2.8, 3.3, Easing.inOut(Easing.cubic));
  const u = 12, zt = 9.4, scroll = xf + 32 * seg(tt, 3.2, 3.6, Easing.inOut(Easing.cubic));
  const ox = 1000 - scroll * u, oy = 640;
  const cx0 = xf + mix(-72, -34, arrive);
  const trolleyX = xf + mix(-17, 16, move);
  const gz = mix(mix(1.8, 3.2, lift), -3, drop), cable = zt + 0.1 - mix(mix(4.8, 6.2, lift), 3, drop);
  const done = Array.from({ length: 4 }, (_, i) => xf - 32 * (i + 1)).filter((x) => x > xf - 140);
  const piers = [xf - 96, xf - 64, xf - 32, xf, xf + 32];
  const carried = tt < 1.2;
  const cam = { x: 960, y: 560, z: vertical ? 1.0 : 1.0 };
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><Plain t={t} horizon={330} /></Layer>
      <Layer cam={cam} d={1}>
        <g transform={vertical ? "translate(900 560) rotate(-20) scale(0.62) translate(-1000 -560)" : undefined}>
          <Shadow3 ox={ox} oy={oy} u={u} x0={xf - 110} x1={xf + 40} />
          <Viaduct ox={ox} oy={oy} u={u} spans={done} piers={piers.filter((x) => x <= xf)} bare={[xf + 32]} endCap={xf} />
          <Carrier ox={ox} oy={oy} u={u} x0={cx0} t={t * 1.6} run={1 - arrive} />
          {drop >= 1 ? <Girder ox={ox + xf * u} oy={oy + 3 * u} u={u} rim={0.8} /> : tt < 1.2 ? <Girder ox={ox + (cx0 + 1) * u} oy={oy - 1.8 * u} u={u} rim={1} /> : <Girder ox={ox + (trolleyX - 16) * u} oy={oy - gz * u} u={u} rim={1} />}
          <Launcher ox={ox} oy={oy} u={u} x0={xf - 46} x1={xf + 40} zb={7} trolleyX={trolleyX} cable={carried ? zt + 0.1 - 4.8 : cable} frontLeg={-3} t={t} />
        </g>
      </Layer>
      <Layer cam={cam} d={1.0}><Motes t={t} n={20} seed={29} y0={80} y1={700} /></Layer>
    </Frame>
  );
};

/* ---------------- s14: terowongan ---------------- */
const Hill: React.FC<{ x: number; base: number; w: number; h: number; tones: [string, string, string]; seed: number }> = ({ x, base, w, h, tones, seed }) => {
  const pts = Array.from({ length: 9 }, (_, i) => [x + (i / 8) * w, base - Math.sin((i / 8) * Math.PI) * h * (0.8 + R(seed + i, 1) * 0.25)] as [number, number]);
  const d = "M" + x + " " + base + pts.map((q) => `L${f1(q[0])} ${f1(q[1])}`).join("") + `L${x + w} ${base}Z`;
  return <g><path d={d} fill={tones[1]} /><path d={d} fill={tones[2]} transform="translate(-14 -10)" clipPath={undefined} opacity={0.0} /><path d={`M${x} ${base}` + pts.slice(0, 5).map((q) => `L${f1(q[0] + 12)} ${f1(q[1] + 18)}`).join("") + `L${x + w * 0.5} ${base}Z`} fill={tones[0]} opacity={0.55} /></g>;
};

const PortalShot: React.FC = () => {
  const { t, dur, vertical } = useShot();
  const cam = { x: 960, y: 560, z: mix(1.0, 1.12, seg(t, 0, dur + 0.5, Easing.inOut(Easing.sin))) };
  const lit = Math.floor(t / 0.18);
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><Plain t={t} horizon={420} /></Layer>
      <Layer cam={cam} d={0.4}>
        <Hill x={-200} base={620} w={1100} h={330} tones={["#6aa090", "#a5c9b4", "#cfe3c4"]} seed={3} /><Hill x={900} base={640} w={1300} h={380} tones={["#5c9686", "#9bc3ac", "#c8dfbc"]} seed={8} />
      </Layer>
      <Layer cam={cam} d={0.8}>
        <Hill x={300} base={880} w={1300} h={560} tones={["#3f7a68", "#6fa68a", "#a8cf9c"]} seed={14} />
        {[[420, 600], [520, 660], [1500, 640], [1620, 700], [380, 760]].map(([x, y], i) => <g key={i}><rect x={x - 5} y={y} width={10} height={34} fill="#5a4630" /><circle cx={x} cy={y - 10} r={30 + (i % 2) * 8} fill={i % 2 ? "#3f7a68" : "#4f8f70"} /><circle cx={x - 8} cy={y - 18} r={14} fill="#8fc496" opacity={0.7} /></g>)}
      </Layer>
      <Layer cam={cam} d={1}>
        <g transform={vertical ? "translate(960 540) scale(0.9) translate(-960 -540)" : undefined}>
          <path d={poly([[640, 900], [1280, 900], [1260, 520], [660, 520]])} fill="#8f8576" />
          <path d="M600 920V560Q600 340 960 340Q1320 340 1320 560V920Z" fill="#cdbfa5" /><path d="M600 920V560Q600 340 960 340Q1320 340 1320 560V920Z" fill="none" stroke="#fff6dc" strokeWidth={6} opacity={0.7} />
          <path d="M690 920V570Q690 410 960 410Q1230 410 1230 570V920Z" fill="#1d1812" />
          {Array.from({ length: 9 }, (_, i) => { const k = i / 9, w = mix(540, 70, k), top = mix(410, 560, k), bot = mix(920, 600, k); const on = i < lit; return <g key={i}><path d={`M${960 - w / 2} ${bot}V${top + 40}Q${960 - w / 2} ${top} 960 ${top}Q${960 + w / 2} ${top} ${960 + w / 2} ${top + 40}V${bot}Z`} fill="none" stroke="#3a2e22" strokeWidth={4} opacity={0.6} />{on && <circle cx={960} cy={top + 8} r={mix(16, 5, k)} fill="#fff1c9" opacity={0.95} />}{on && <ellipse cx={960} cy={top + 30} rx={mix(70, 14, k)} ry={mix(30, 6, k)} fill="#ffe29a" opacity={0.22} />}</g>; })}
          {[0, 1].map((r) => <path key={r} d={`M${870 + r * 180} 920L${950 + r * 20} 600`} stroke="#a9b6c0" strokeWidth={6} />)}
          {Array.from({ length: 10 }, (_, i) => { const k = i / 10, y = mix(910, 610, k), w = mix(200, 40, k); return <path key={i} d={`M${960 - w / 2} ${y}H${960 + w / 2}`} stroke="#5e5446" strokeWidth={mix(10, 3, k)} />; })}
          <path d="M580 920L1340 920L1360 960L560 960Z" fill="#a8926c" />
          <rect x={640} y={380} width={640} height={26} fill="#6f7e8c" opacity={0.0} />
        </g>
      </Layer>
      <Layer cam={cam} d={1.0}><Motes t={t} n={22} seed={31} y0={80} y1={800} /></Layer>
    </Frame>
  );
};

const TbmShot: React.FC = () => {
  const { t, word, vertical, dur } = useShot();
  const tDay = tw(word("day"), 4.0);
  const adv = seg(t, 0.2, dur + 0.5, Easing.linear);
  const mx = mix(900, 1180, adv), step = Math.floor(adv * 14);
  const g = vertical ? "translate(960 540) rotate(-30) scale(0.62) translate(-960 -540)" : undefined;
  void tDay;
  return (
    <Frame vignette={0.35}>
      <Layer cam={{ x: 960, y: 540, z: 1 }} d={1}>
        <g transform={g}>
          <rect x={-800} y={-400} width={3600} height={2000} fill="#a8815a" />
          {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={R(i, 1) * 2400 - 200} cy={R(i, 2) * 1400 - 200} rx={30 + R(i, 3) * 90} ry={10 + R(i, 4) * 30} fill={i % 2 ? "#946c46" : "#b8946a"} opacity={0.5} />)}
          <path d="M-800 40H2800V250H-800Z" fill="#e0c27a" opacity={0.9} />
          <path d="M-800 250H2800" stroke="#7a5a38" strokeWidth={6} />
          {/* tabung terowongan */}
          <rect x={-800} y={330} width={3600} height={300} fill="#1d1812" />
          {Array.from({ length: 60 }, (_, i) => { const x = -300 + i * 56, done = x < mx - 230; return done ? <g key={i}><rect x={x} y={318} width={44} height={324} fill="#b9ab95" /><rect x={x} y={318} width={44} height={324} fill="none" stroke="#6b6050" strokeWidth={3} /><rect x={x} y={318} width={44} height={10} fill="#fff6dc" opacity={0.7} />{i % 4 === 0 && <rect x={x + 4} y={630} width={36} height={10} fill="#8f8576" />}</g> : null; })}
          <path d="M-800 590H2800" stroke="#a9b6c0" strokeWidth={8} /><path d="M-800 604H2800" stroke="#5e5446" strokeWidth={5} />
          {Array.from({ length: 7 }, (_, i) => { const x = 40 + i * 200; return <g key={i}><rect x={x} y={326} width={8} height={26} fill="#3a3f4a" /><circle cx={x + 4} cy={362} r={9} fill="#fff1c9" /><ellipse cx={x + 4} cy={420} rx={60} ry={36} fill="#ffe29a" opacity={0.12} /></g>; })}
          {/* lori */}
          <g transform={`translate(${mx - 640} 0)`}><Shade d="M0 540H150V586H0Z" tones={YELT} L={[-0.6, -0.8]} s={[2, 4, 3]} /><circle cx={30} cy={596} r={12} fill="#23232c" /><circle cx={120} cy={596} r={12} fill="#23232c" /></g>
          {/* mesin gali */}
          <g transform={`translate(${mx} 0)`}>
            <Shade d="M-420 350H0V612H-420Z" tones={["#6e4a10", "#a5741f", "#d9a33c", "#ffe29a"]} L={[-0.6, -0.8]} s={[3, 7, 4]} />
            <rect x={-420} y={350} width={420} height={30} fill="#3a3f4a" />
            {[-330, -250, -170, -90].map((x) => <rect key={x} x={x} y={380} width={10} height={230} fill="#6e4a10" opacity={0.5} />)}
            <rect x={-300} y={280} width={150} height={70} fill="#6f7e8c" /><rect x={-300} y={280} width={150} height={8} fill="#d6dee3" />
            <Shade d="M0 330H70V630H0Z" tones={["#1d2129", "#2b303b", "#4a5562", "#a9b6c0"]} L={[-0.6, -0.8]} s={[2, 4, 3]} />
            <g transform="translate(78 480)">
              <ellipse rx={30} ry={158} fill="#3a3f4a" /><ellipse rx={24} ry={150} fill="#6f7e8c" />
              {Array.from({ length: 8 }, (_, i) => { const a = t * 3 + (i * Math.PI) / 4; return <path key={i} d={`M0 0L${f1(Math.cos(a) * 6)} ${f1(Math.sin(a) * 142)}`} stroke="#d6dee3" strokeWidth={9} strokeLinecap="round" />; })}
              <circle r={18} fill="#a5741f" />
            </g>
            {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={150 + i * 28} cy={400 + ((i * 53 + t * 120) % 180)} r={5} fill="#b8946a" opacity={0.7} />)}
          </g>
          {/* penanda jarak harian */}
          <path d="M-100 700H2100" stroke="#fff6dc" strokeWidth={4} />
          {Array.from({ length: 15 }, (_, i) => { const x = 160 + i * 112, on = i <= step; return <g key={i} opacity={on ? 1 : 0.28}><path d={`M${x} 690V730`} stroke={on ? "#ff9f43" : "#fff6dc"} strokeWidth={6} />{i % 2 === 0 && <text x={x} y={780} fill="#fff6dc" fontSize={30} fontWeight={800} textAnchor="middle" fontFamily="Avenir Next, Arial">{i * 5} m</text>}</g>; })}
        </g>
      </Layer>
    </Frame>
  );
};

/* ---------------- s15: analogi toko roti ---------------- */
const Loaf: React.FC<{ x: number; y: number; s?: number; p?: number }> = ({ x, y, s = 1, p = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s * (0.4 + 0.6 * p)})`} opacity={Math.min(1, p * 2)}>
    <ellipse cx={0} cy={4} rx={70} ry={10} fill="#4a2a10" opacity={0.3} />
    <Shade d="M-66 0C-74 -44 -40 -74 0 -74C40 -74 74 -44 66 0Z" tones={["#7a3a10", "#b2601f", "#e3924a", "#ffd9a0"]} L={[-0.6, -0.8]} s={[4, 9, 7]} />
    <path d="M-30 -52L-14 -26M0 -58L12 -28M28 -50L40 -26" stroke="#7a3a10" strokeWidth={5} strokeLinecap="round" />
  </g>
);

const BakeryShot: React.FC = () => {
  const { t, vertical } = useShot();
  const cam = { x: 960, y: 540, z: 1 + 0.04 * seg(t, 0, 6) };
  const glow = 0.5 + 0.5 * Math.sin(t * 2);
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}>
        <rect x={-300} y={-300} width={2600} height={1800} fill="#f3d9a8" /><rect x={-300} y={760} width={2600} height={600} fill="#b9845a" />
        {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-300 + i * 70} y={0} width={34} height={760} fill="#e8c88e" opacity={0.5} />)}
      </Layer>
      <Layer cam={cam} d={0.7}>
        <rect x={120} y={140} width={420} height={380} rx={12} fill="#fff1c9" stroke="#8a5a30" strokeWidth={18} /><path d="M330 140V520M120 330H540" stroke="#8a5a30" strokeWidth={10} />
        {[220, 360].map((y) => <g key={y}><rect x={1000} y={y} width={560} height={14} fill="#8a5a30" />{[0, 1, 2, 3].map((i) => <Loaf key={i} x={1070 + i * 140} y={y} s={0.55} />)}</g>)}
        <Shade d="M1280 760V440Q1280 360 1440 360Q1600 360 1600 440V760Z" tones={["#4a2a20", "#7a4a38", "#a5654a", "#d8997a"]} L={[-0.6, -0.8]} s={[4, 8, 5]} />
        <path d="M1340 760V540Q1340 470 1440 470Q1540 470 1540 540V760Z" fill="#2a1410" /><path d="M1350 760V560Q1350 490 1440 490Q1530 490 1530 560V760Z" fill="#ff7a2a" opacity={0.55 + 0.25 * glow} /><ellipse cx={1440} cy={640} rx={90} ry={50} fill="#ffd9a0" opacity={0.25 * glow} />
      </Layer>
      <Layer cam={cam} d={1}>
        <g transform={vertical ? "translate(960 530) scale(0.55) translate(-960 -690)" : undefined}>
          <ellipse cx={780} cy={890} rx={170} ry={20} fill="#3b2a18" opacity={0.3} />
          <Enggang x={760} y={880} s={1.5} t={t} expr="happy" />
          <path d="M700 640H860L880 800H680Z" fill="#fff6dc" stroke="#e8d3a8" strokeWidth={4} opacity={0.0} />
          <g transform={`translate(1000 ${690 - 26 * seg(t, 0.4, 1.3, Easing.out(Easing.back(1.4)))}) rotate(-8)`}>
            <Shade d="M-90 0H90L72 56H-72Z" tones={["#2b303b", "#4a5562", "#7d8b97", "#d6dee3"]} L={[-0.6, -0.8]} s={[3, 6, 4]} /><Loaf x={0} y={4} s={1.1} />
          </g>
          <path d="M-100 1000H2000" stroke="#7a4a28" strokeWidth={6} opacity={0} />
        </g>
      </Layer>
      <Layer cam={cam} d={1}><Motes t={t} n={34} seed={37} y0={100} y1={800} /></Layer>
    </Frame>
  );
};

const MouldShot: React.FC = () => {
  const { t, word, vertical, dur } = useShot();
  const tM = tw(word("mould"), 1.6), morph = (i: number) => seg(t, tM + 1.4 + i * 0.28, tM + 1.9 + i * 0.28);
  const n = 6, slot = (i: number) => 520 + i * 205;
  const appear = (i: number) => seg(t, 0.2 + i * 0.5 - i * i * 0.025, 0.7 + i * 0.5 - i * i * 0.025, Easing.out(Easing.back(1.3)));
  const cam = { x: 960, y: 540, z: 1 };
  void dur;
  return (
    <Frame vignette={0.4}>
      <Layer cam={cam} d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#f3d9a8" /><rect x={-300} y={760} width={2600} height={600} fill="#b9845a" />{Array.from({ length: 40 }, (_, i) => <rect key={i} x={-300 + i * 70} y={0} width={34} height={760} fill="#e8c88e" opacity={0.5} />)}</Layer>
      <Layer cam={cam} d={1}>
        <g>
          {!vertical && <><rect x={430} y={768} width={1450} height={22} fill="#8a5a30" /><rect x={430} y={790} width={1450} height={10} fill="#4a2a10" opacity={0.4} /></>}
          {vertical && [390, 540, 690].map((y) => <g key={y}><rect x={675} y={y} width={570} height={16} fill="#8a5a30" /><rect x={675} y={y + 16} width={570} height={7} fill="#4a2a10" opacity={0.4} /></g>)}
          <ellipse cx={vertical ? 960 : 330} cy={vertical ? 250 : 890} rx={vertical ? 80 : 150} ry={vertical ? 10 : 18} fill="#3b2a18" opacity={0.3} />
          <Enggang x={vertical ? 960 : 330} y={vertical ? 245 : 880} s={vertical ? 0.7 : 1.25} t={t} expr="happy" />
          {Array.from({ length: n }, (_, i) => {
            const m = morph(i), a = appear(i);
            // 9:16: kisi 2 kolom x 3 baris supaya enam cetakan masuk bingkai tegak
            const pindah = vertical ? `translate(${(i % 2 ? 1100 : 820) - (slot(i) + 130)} ${390 + Math.floor(i / 2) * 150 - 768})` : undefined;
            return <g key={i} transform={pindah}>
              {m < 1 && <g opacity={1 - m}><Loaf x={slot(i) + 120} y={768} s={1.1} p={a} /></g>}
              {m > 0 && <g opacity={m} transform="translate(0 790) scale(1 2.3) translate(0 -790)"><ellipse cx={slot(i) + 130} cy={776} rx={130} ry={10} fill="#4a3822" opacity={0.35} /><Girder ox={slot(i)} oy={768 + 3 * 7} u={7} ends={true} rim={0.8} /></g>}
            </g>;
          })}
        </g>
      </Layer>
      <Layer cam={cam} d={1}><Motes t={t} n={26} seed={41} y0={100} y1={800} /></Layer>
    </Frame>
  );
};

export default defineShots({
  // kunci ditulis satu per satu: pemeriksa kontrak R3 mencari id scene di file ini
  s01: LAIN.s01,
  s02: LAIN.s02,
  s03: LAIN.s03,
  s04: LAIN.s04,
  s05: LAIN.s05,
  s06: LAIN.s06,
  s07: LAIN.s07,
  s08: LAIN.s08,
  s09: LAIN.s09,
  s16: LAIN.s16,
  s17: LAIN.s17,
  s18: LAIN.s18,
  s19: LAIN.s19,
  s20: LAIN.s20,
  s21: LAIN.s21,
  s22: LAIN.s22,
  s23: LAIN.s23,
  s24: LAIN.s24,
  s25: LAIN.s25,
  s26: LAIN.s26,
  s27: LAIN.s27,
  s28: LAIN.s28,
  s29: LAIN.s29,
  s30: LAIN.s30,
  s31: LAIN.s31,
  s32: LAIN.s32,
  s33: LAIN.s33,
  s34: LAIN.s34,
  s35: LAIN.s35,
  s36: LAIN.s36,
  s37: LAIN.s37,
  s38: LAIN.s38,
  s39: LAIN.s39,
  s40: LAIN.s40,
  s41: LAIN.s41,
  s42: LAIN.s42,
  s43: LAIN.s43,
  s44: LAIN.s44,
  s45: LAIN.s45,
  s46: LAIN.s46,
  s47: LAIN.s47,
  s48: LAIN.s48,
  thumbA: LAIN.thumbA,
  thumbB: LAIN.thumbB,
  thumbS1: LAIN.thumbS1,
  thumbS2: LAIN.thumbS2,
  s14: [
    shot(PortalShot, { drift: false, focus: 960 }),
    shot(TbmShot, { labels: { "$10-15M PER KM": [400, 90, "none"], "5-10 M DAILY": [400, 180, "none"] }, labelBg: ["#c2501c", "#2c2456"], drift: false, focus: 900 }),
  ],
  s15: [
    shot(BakeryShot, { drift: false, focus: 800 }),
    shot(MouldShot, { labels: { "SAME MOULD": [330, 90, "none"] }, labelBg: ["#c2501c"], drift: false, focus: 900 }),
  ],
  s10: [
    shot(FlyShot, { drift: false, focus: 900 }),
    shot(YardShot, { labels: { "NOT FROM SCRATCH": [400, 90, "none"] }, labelBg: ["#c2501c"], drift: false, focus: 900 }),
  ],
  s13: [
    shot(KmShot, { labels: { "31 BEAMS": [330, 90, "none"] }, labelBg: ["#2c2456"], drift: false, focus: 960 }),
    shot(CycleShot, { labels: { "SAME MOVES": [330, 90, "none"] }, labelBg: ["#c2501c"], drift: false, focus: 900 }),
  ],
  s12: [
    shot(CarrierShot, { labels: { "18 AXLES": [330, 90, "none"] }, labelBg: ["#c2501c"], drift: false, focus: 900 }),
    shot(LauncherShot, { labels: { LAUNCHER: [330, 90, "none"] }, labelBg: ["#2c2456"], drift: false, focus: 900 }),
    shot(RhythmShot, { labels: { "ONE BEAM": [330, 90, "none"] }, labelBg: ["#c2501c"], drift: false, focus: 900 }),
  ],
  s11: [shot(FactoryShot, { labels: { "32 METRES": [330, 90, "none"], "750-800 TONNES": [330, 180, "none"] }, labelBg: ["#2c2456", "#c2501c"], drift: false, focus: 900 })],
});

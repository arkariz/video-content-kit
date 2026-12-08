// T02-007: adegan hero s11 (cetakan membuka, gelagar keluar) dan s12 (pengangkut, peluncur). Acuan proses: P01b (EVALUASI.md).
// Spesifikasi: 03-visual.json v2 (s11, s12), klaim C07 dan C23. Cahaya kunci: matahari pagi dari kiri atas.
import React from "react";
import { Easing } from "remotion";
import { Frame, Layer, clamp, defineShots, mix, seg, shot, useShot } from "@r3";
import { RoofCorner } from "@r3/art";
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
      <Layer cam={cam} d={0.45}><OverheadCrane t={t} trolley={trolley} hook={150 + Math.sin(t * 0.8) * 8} /></Layer>
      <Layer cam={cam} d={1}>
        <Floor t={t} />
        <RebarStack x={-120} base={760} s={1.1} />
        <Worker x={600} base={790} h={66} t={t} seed={2} />
        <Worker x={690} base={806} h={66} t={t} seed={4} />
        <Worker x={1130} base={790} h={66} t={t + 1} seed={6} wave={slide > 0.9} />
        <Cone x={1030} base={830} s={1.1} /><Cone x={1075} base={846} s={1.1} />
        <path d={poly([[ox - 40, oy + 26], [ox + 35 * u, oy + 26], [ox + 36 * u, oy + 54], [ox - 60, oy + 54]])} fill="#5a4630" opacity={0.28} />
        <path d={poly([[ox + (gx - 1) * u, oy + 22], [ox + (gx + 33) * u, oy + 22], [ox + (gx + 34) * u, oy + 52], [ox + (gx) * u, oy + 52]])} fill="#5a4630" opacity={0.3 * seg(t, tSlide, tSlide + 0.4)} />
        <g transform={vertical ? "translate(900 560) rotate(-58) scale(0.6) translate(-1000 -560)" : undefined}>
        <RailBed ox={ox} oy={oy} u={u} />
        <MouldBack ox={ox} oy={oy} u={u} open={open} />
        <Steam t={t} x0={200} x1={900} y={600} n={14} op={steamOp} seed={3} />
        <Girder ox={ox + gx * u} oy={oy - 0.9 * u} u={u} />
        <MouldFront ox={ox} oy={oy} u={u} open={open} t={t} />
        </g>
        <Steam t={t + 4} x0={160} x1={860} y={700} n={8} op={steamOp * 0.7} seed={9} scale={0.8} />
        {dust > 0 && <ellipse cx={ox + (gx + 30) * u - 60} cy={oy + 18} rx={160} ry={14} fill="#fff6dc" opacity={0.3 * dust} />}
        <g opacity={0.88} transform={vertical ? "translate(560 150) scale(0.62)" : undefined}><Vehicle x={1070} base={850} len={190} hgt={88} kind="truk" />
        <Vehicle x={1300} base={850} len={380} hgt={112} kind="bus" /></g>
      </Layer>
      <Layer cam={cam} d={1.0}><Motes t={t} /></Layer>
      <Layer cam={cam} d={1.45} blur={7}>
        <g opacity={0.92}>
          {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${1880 + Math.sin(t * 0.5) * 6} ${-90 + i * 56}) scale(0.75) rotate(${i % 2 ? 90 : 0})`}><rect x={-26} y={-18} width={52} height={92} rx={26} fill="none" stroke="#5a4a3a" strokeWidth={14} /></g>)}
        </g>
      </Layer>
    </Frame>
  );
};

export default defineShots({
  s11: [shot(FactoryShot, { labels: { "32 METRES": [330, 90, "none"], "750-800 TONNES": [330, 180, "none"] }, labelBg: ["#2c2456", "#c2501c"], drift: false, focus: 900 })],
});

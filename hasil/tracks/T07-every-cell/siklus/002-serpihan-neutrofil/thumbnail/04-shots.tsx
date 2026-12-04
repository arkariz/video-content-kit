// T07 siklus 002: thumbnail A/B (16:9) dan thumbnail Shorts (9:16). Modul terpisah dari ../04-shots.tsx supaya still adegan
// yang sudah disetujui tidak berubah. Dipakai lewat stage.module di 03-script.json (thumbnails dan shorts_cuts[].thumbnail).
// Teks thumbnail digambar komposisi Thumbnail: 16:9 di kiri atas (subjek di kanan), 9:16 di tengah atas (subjek di bawah).
// Klaim: C04 (titik putih di kulit dekat serpihan), C10 dan C30 (neutrofil menyelinap lewat sambungan dinding venula),
// C17 (nanah sebagian besar neutrofil). Gambar memakai aset siklus yang sudah disetujui (parts/), tanpa fakta tambahan.
import React from "react";
import { defineShots, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Cahaya, Neutrofil, NeutrofilJamPasir, SerpihKayu, Staph, jariTitik } from "../parts/sel";
import { DalamVenula } from "../parts/hero";
import { JariSerpih, LuarJari } from "../parts/k1";

const f = (n: number) => n.toFixed(1);

/** titik nanah di kulit (sama dengan TitikNanah di parts/k4.tsx) */
const TitikPutih: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (<g>
  <Cahaya x={x} y={y} r={r * 4.2} c="#ff4a3a" o={0.6} />
  <ellipse cx={x} cy={y} rx={r * 2.3} ry={r * 1.8} fill="#e0443a" opacity={0.28} />
  <ellipse cx={x} cy={y} rx={r * 1.25} ry={r} fill="#e8c878" />
  <ellipse cx={x - r * 0.08} cy={y - r * 0.08} rx={r * 1.05} ry={r * 0.82} fill="#fff4c8" />
  <ellipse cx={x - r * 0.4} cy={y - r * 0.4} rx={r * 0.3} ry={r * 0.16} fill="#ffffff" opacity={0.85} />
</g>);

/** titik putih di ujung jari, posisi sama dengan s44 (jari 860,440 r 260 atau 900,470 r 230; titik di sudut 118 derajat) */
const titik = (vertical: boolean): V2 => {
  const jx = vertical ? 900 : 860, jy = vertical ? 470 : 440, jr = vertical ? 230 : 260, an = (-18 * Math.PI) / 180, a = (118 * Math.PI) / 180;
  const u = jr * Math.cos(a) * 0.93, v = jr * Math.sin(a) * 0.93;
  return [jx + u * Math.cos(an) - v * Math.sin(an), jy + u * Math.sin(an) + v * Math.cos(an)];
};

/** bagian serpihan di luar kulit (geometri sama dengan JariSerpih di parts/k1.tsx dan s01a) */
const SerpihLuar: React.FC<{ vertical: boolean; S: V2 }> = ({ vertical, S }) => {
  const jx = vertical ? 900 : 860, jy = vertical ? 470 : 440, jr = vertical ? 230 : 260, P = jariTitik(jx, jy, -18), th = (128 * Math.PI) / 180;
  const E = P(jr * Math.cos(th), jr * Math.sin(th)), sr = (-58 * Math.PI) / 180, len = 560, dalam = 170;
  return <SerpihKayu x={E[0] - Math.cos(sr) * (len - dalam)} y={E[1] - Math.sin(sr) * (len - dalam)} len={len} w={82} a={-58} S={S} />;
};

/** Jari dengan serpihan dan titik putih, digeser agar subjek berada di luar area teks */
const Jari: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1050, 160], D = titik(vertical);
  // 16:9: jari ke kanan (teks di kiri atas); 9:16: jari turun di bawah teks
  const g = vertical ? { dx: 60, dy: 110, s: 0.92, ox: 900, oy: 470 } : { dx: 420, dy: 40, s: 1.0, ox: 860, oy: 440 };
  return (<LuarJari S={S} t={t} cam={cam} vertical={vertical}>
    <g transform={`translate(${f(g.ox + g.dx)} ${f(g.oy + g.dy)}) scale(${g.s}) translate(${-g.ox} ${-g.oy})`}>
      <SerpihLuar vertical={vertical} S={S} />
      <JariSerpih t={t} vertical={vertical} S={S} merah={0.6} />
      <TitikPutih x={D[0]} y={D[1]} r={(vertical ? 230 : 260) * 0.2} />
    </g>
  </LuarJari>);
};

/** Neutrofil setengah jalan menembus sambungan dinding venula, besar di kanan (16:9) atau di tengah bawah (9:16) */
const Terobos: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const x = vertical ? 1010 : 1360, dinding = vertical ? 700 : 600, S: V2 = [vertical ? 1180 : 1500, 300];
  return (<DalamVenula S={S} t={t} cam={cam} vertical={vertical} dinding={dinding} celahX={x} buka={22} nyala={0.6} tebal={92} serpih={false}>
    <Cahaya x={x + (vertical ? 120 : 260)} y={dinding + 330} r={420} c="#3ed6c4" o={0.3} />
    <Staph x={x + (vertical ? 170 : 380)} y={dinding + 300} r={20} n={16} S={S} t={t} redam={0.1} />
    <Cahaya x={x} y={dinding} r={vertical ? 260 : 320} c="#ffe24a" o={0.22} />
    <NeutrofilJamPasir x={x} y0={dinding} r={vertical ? 175 : 210} k={0.55} S={S} t={t} celah={46} leher={30} />
    {!vertical && <Neutrofil x={x - 520} y={dinding - 170} r={92} S={S} t={t} rim sy={0.94} redam={0.25} />}
  </DalamVenula>);
};

const satu = (C: React.FC, focus: number) => [shot(C, { labels: "own", drift: false, focus })];
export default defineShots({
  thumbA: satu(Jari, 960),
  thumbB: satu(Terobos, 1010),
  thumbS1: satu(Terobos, 1010),
  thumbS2: satu(Jari, 900),
});

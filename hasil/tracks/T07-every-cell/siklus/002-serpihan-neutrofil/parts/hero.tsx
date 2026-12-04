// T07 siklus 002, scene hero putaran still pertama: s01 (hook), s08 (potret neutrofil), s21 (menerobos dinding venula).
// Arah: 03-visual.json (sama dengan 001: cahaya pusat emas, 2D datar bertingkat tanpa garis tepi). Neutrofil keluar ke bawah,
// ke arah dermis dan serpihan, supaya s01b, s08, dan s21 bersambung (dinding bawah = dinding yang ditembus).
import React from "react";
import { Easing } from "remotion";
import { Bingkai, Debu, Frame, Lapis, mix, seg, useShot } from "@r3";
import type { KunciKamera, ShotOpts } from "@r3";
import type { V2 } from "@r3/art";
import { Eritrosit } from "../../001-sel-darah-merah/parts/biologi";
import { Buram, Butir, Gelap, Langit, Palet } from "../../001-sel-darah-merah/parts/sinema";
import { Cahaya, DindingVenula, LANGIT_JARINGAN, LANGIT_LUAR, LANGIT_PEMBULUH, Neutrofil, NeutrofilJamPasir, SerpihKayu, Serat, Staph, Trombosit, UjungJari, pudar, type Warna } from "./sel";

export const atau = (x: number, c: number) => (Number.isFinite(x) ? x : c);
export const k = (opts: ShotOpts, kamera: KunciKamera[]) => ({ paralaks: true, ...opts, kamera });
const DARAH_JAUH = (c: string, q: number): Warna => pudar(["#46020f", "#a8081f", "#ea2430", "#ff8a3c"], c, q);

/** kerumunan sel darah merah di aliran: tiga kedalaman, bergerak kiri ke kanan (C06 untuk skala) */
const Aliran: React.FC<{ S: V2; t: number; y0: number; y1: number; n: number; seed: number; r: [number, number]; kabut: number; laju?: number }> = ({ S, t, y0, y1, n, seed, r, kabut, laju = 60 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const u = ((i * 0.618 + seed * 0.1) % 1), x = ((u * 2400 + t * laju * (0.8 + (i % 3) * 0.2)) % 2400) - 240, y = y0 + ((i * 0.381 + seed * 0.07) % 1) * (y1 - y0), rr = r[0] + ((i * 0.27) % 1) * (r[1] - r[0]);
    return <Eritrosit key={i} x={x} y={y} r={rr} S={S} tilt={0.2 + ((i * 0.53) % 1) * 0.6} rot={-20 + ((i * 0.71) % 1) * 40} t={t} seed={seed + i} w={kabut ? DARAH_JAUH("#7a2050", kabut) : undefined} />; })}</g>);

/**
 * Di dalam venula, dilihat dari samping: rongga koral gelap dengan aliran sel, dinding bawah dari sel endotel,
 * di bawah dinding dermis plum dengan serat dan ujung serpihan. Anak digambar di lapisan subjek.
 */
export const DalamVenula: React.FC<{ S: V2; t: number; cam: any; vertical: boolean; dinding?: number; serpih?: boolean; nyala?: number; celahX?: number; buka?: number; children?: React.ReactNode; depan?: React.ReactNode }> = ({ S, t, cam, vertical, dinding = 790, serpih = true, nyala = 0, celahX, buka = 0, children, depan }) => (
  <Palet p={LANGIT_PEMBULUH}>
    <Frame vignette={0.55}>
      <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.7} /></Lapis>
      <Lapis cam={cam} d={0.45}><Buram b={5} o={0.75}><Aliran S={S} t={t * 0.6} y0={120} y1={dinding - 160} n={26} seed={3} r={[34, 58]} kabut={0.55} laju={40} /></Buram></Lapis>
      <Lapis cam={cam} d={0.7}><Aliran S={S} t={t} y0={90} y1={dinding - 120} n={14} seed={11} r={[70, 96]} kabut={0.2} laju={70} />
        {[0, 1, 2, 3].map((i) => <Trombosit key={i} x={(260 + i * 470 + t * 80) % 2200 - 100} y={210 + (i % 2) * 260} r={22} S={S} t={t} seed={i * 7} o={0.9} />)}
      </Lapis>
      <Lapis cam={cam} d={1}>
        {/* dermis di bawah dinding: plum gelap, serat, serpihan */}
        <path d={`M-400 ${dinding}L2400 ${dinding}L2400 1500L-400 1500Z`} fill="#2a0c34" />
        <Serat n={18} seed={5} box={[-300, dinding + 40, 2500, 420]} c="#5a2a5e" t={t} w={9} o={0.7} />
        {serpih && <SerpihKayu x={2150} y={1240} len={720} w={120} a={-158} S={S} />}
        <DindingVenula x0={-300} x1={2300} y={dinding} h={64} S={S} t={t} n={9} b={-26} celahX={celahX} buka={buka} nyala={nyala} />
        {children}
      </Lapis>
      <Lapis cam={cam} d={1.2}><Debu t={t} x={S[0]} y={S[1]} n={vertical ? 14 : 26} arah={0} sebar={30} warna="#ffc890" /></Lapis>
      {depan}
      <Gelap S={S} o={0.6} />
    </Frame>
  </Palet>);

/* ---------------- s01 ---------------- */
/** s01a: serpihan masuk ke kulit ujung jari, close-up, cahaya hangat di belakang buku jari */
export const S01a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("splinter"), 0.8), masuk = seg(t, 0, w + 0.6, Easing.out(Easing.cubic)), lekuk = Math.sin(seg(t, w, w + 0.8) * Math.PI) * 0.6 + seg(t, w, w + 0.8) * 0.4;
  const S: V2 = [1240, 330];
  const jx = vertical ? 960 : 1010, jy = 760, jr = vertical ? 470 : 520;
  const ex = jx - jr * 0.22, ey = jy - jr * 0.97; // titik masuk di permukaan bantalan
  const d = mix(-260, 60, masuk); // seberapa dalam ujung masuk
  return (
    <Palet p={LANGIT_LUAR}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.8} /></Lapis>
        <Lapis cam={cam} d={0.5}><Buram b={10} o={0.6}><UjungJari x={330} y={900} r={300} S={S} t={t} /><UjungJari x={1720} y={980} r={330} S={S} t={t} /></Buram></Lapis>
        <Lapis cam={cam} d={0.7}><Butir S={S} n={vertical ? 16 : 30} seed={4} t={t} r={[2, 6]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <UjungJari x={jx} y={jy} r={jr} S={S} t={t}>
            {/* lekuk kulit di sekitar titik masuk: nada lebih gelap, menipis setelah memantul */}
            <ellipse cx={ex + 20} cy={ey + 26} rx={120 * (0.6 + lekuk * 0.4)} ry={34 * (0.6 + lekuk * 0.4)} fill="#8a3848" opacity={0.5} />
            {/* bagian serpihan di bawah kulit: garis gelap tipis tembus */}
            <g opacity={0.45}><SerpihKayu x={ex - 540 + d * 0.9} y={ey - 160 + d * 0.28} len={560} w={58} a={17} S={S} /></g>
          </UjungJari>
          {/* bagian yang masih di luar */}
          <g clipPath="url(#luarJari)">
            <SerpihKayu x={ex - 560 + d * 0.9} y={ey - 166 + d * 0.28} len={560} w={60} a={17} S={S} />
          </g>
          <defs><clipPath id="luarJari"><path d={`M-400 -400L2400 -400L2400 ${ey + 6}L${ex + 40} ${ey + 6}L${ex - 30} ${ey - 4}L-400 ${ey - 4}Z`} /></clipPath></defs>
          <Cahaya x={ex} y={ey} r={160} c="#ffd0a0" o={0.35} />
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={["#14061a", "#2a0e2a", "#4a1c3a"]} tebal={vertical ? 120 : 150} blur={10} seed={21} /></Lapis>
        <Gelap S={S} o={0.55} />
      </Frame>
    </Palet>);
};

/** s01b: di dalam pembuluh, neutrofil berim kuning terdorong ke dinding bawah; ujung serpihan terlihat di dermis */
export const S01b: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1300, 300];
  const x = mix(vertical ? 1150 : 560, vertical ? 960 : 820, seg(t, 0, 2.6, Easing.inOut(Easing.cubic))), y = mix(560, 640, seg(t, 0, 2.6, Easing.inOut(Easing.cubic)));
  return (
    <DalamVenula S={S} t={t} cam={cam} vertical={vertical} nyala={0.3}>
      <Neutrofil x={x} y={y} r={vertical ? 150 : 140} S={S} t={t} rim sy={0.96} />
    </DalamVenula>);
};

/* ---------------- s08 ---------------- */
/** s08a: potret neutrofil di samping sel darah merah untuk skala (C06) */
export const S08a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1380, 260];
  return (
    <DalamVenula S={S} t={t * 0.4} cam={cam} vertical={vertical} serpih={false}>
      <Cahaya x={vertical ? 960 : 820} y={470} r={420} c="#c8b0ff" o={0.22} />
      <Eritrosit x={vertical ? 1120 : 1270} y={vertical ? 700 : 560} r={vertical ? 120 : 168} S={S} tilt={0.22} rot={-12} t={t} seed={5} />
      <Neutrofil x={vertical ? 930 : 800} y={vertical ? 470 : 480} r={vertical ? 170 : 240} S={S} t={t} rim lobus={4} />
    </DalamVenula>);
};

const PUCAT: Warna = ["#b8789a", "#e0a0b8", "#f6c8d6", "#fff2f6"];
/** s08b: tampak lewat lensa mikroskop, seperti apus darah yang diwarnai: inti berlobus gelap di antara cakram merah muda */
export const S08b: React.FC = () => {
  const { t, vertical } = useShot();
  const cx = vertical ? 960 : 960, cy = 500, R0 = vertical ? 300 : 440, S: V2 = [cx - 300, cy - 400];
  return (
    <Frame vignette={0.2}>
      <rect x={-400} y={-400} width={2800} height={1900} fill="#0c0616" />
      <defs><clipPath id="lensa"><circle cx={cx} cy={cy} r={R0} /></clipPath></defs>
      <g clipPath="url(#lensa)">
        <rect x={cx - R0} y={cy - R0} width={R0 * 2} height={R0 * 2} fill="#f8e4ec" />
        {Array.from({ length: 22 }, (_, i) => { const a = i * 2.399, q = R0 * Math.sqrt((i + 0.5) / 22) * 1.05; const x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q;
          return Math.hypot(x - cx, y - cy) < R0 * 0.3 ? null : <Eritrosit key={i} x={x} y={y} r={R0 * 0.12} S={S} tilt={0.05} rot={i * 30} t={0} seed={i} w={PUCAT} />; })}
        <Neutrofil x={cx} y={cy} r={R0 * 0.2} S={S} t={t} lobus={4} nyala={0} wb={["#b8a0d0", "#d4c0e6", "#ece0f6", "#ffffff"]} wi={["#2a0a52", "#40147a", "#5a24a0", "#8a5ad0"]} butir="#c89ad8" />
        <circle cx={cx} cy={cy} r={R0} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={R0 * 0.18} />
      </g>
      <circle cx={cx} cy={cy} r={R0 + 18} fill="none" stroke="#1c1426" strokeWidth={36} />
    </Frame>);
};

/* ---------------- s21 ---------------- */
/** s21: penampang dinding venula; neutrofil menjadi jam pasir di sambungan lalu keluar ke dermis (C10, C30). Hero, Short S1. */
export const S21: React.FC = () => {
  const { t, dur, word, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1120 : 1380, 300];
  const f0 = atau(word("forces"), 0.4), kk = mix(0.2, 0.92, seg(t, f0, Math.max(f0 + 1, dur - 0.3), Easing.inOut(Easing.cubic)));
  const x = vertical ? 960 : 900, y0 = 560;
  return (
    <DalamVenula S={S} t={t} cam={cam} vertical={vertical} dinding={y0} celahX={x} buka={14} nyala={0.5}
      depan={<Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={vertical ? ["kiri", "kanan"] : ["kiri", "bawah"]} jenis="sel" warna={["#14041a", "#2a0a2e", "#4a1440"]} tebal={vertical ? 110 : 150} blur={10} seed={71} /></Lapis>}>
      {/* sinyal dari luka di bawah: kabut toska tipis menarik ke bawah (C11) */}
      <Cahaya x={x + 420} y={960} r={520} c="#3ed6c4" o={0.22} />
      <Staph x={x + 620} y={930} r={13} n={14} S={S} t={t} redam={0.25} />
      <NeutrofilJamPasir x={x} y0={y0} r={vertical ? 160 : 170} k={kk} S={S} t={t} celah={24} />
    </DalamVenula>);
};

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
import { Cahaya, DindingVenula, JaringanLatar, MosaikEndotel, NEUTROFIL_APUS, PapanKayu, jariTitik, sabit, LANGIT_JARINGAN, LANGIT_LUAR, LANGIT_PEMBULUH, Neutrofil, NeutrofilJamPasir, SerpihKayu, Serat, Staph, Trombosit, UjungJari, pudar, type Warna } from "./sel";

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
      <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.55} /></Lapis>
      {/* dinding seberang dilihat dari depan, di balik aliran */}
      <Lapis cam={cam} d={0.35}><Buram b={7} o={0.85}><MosaikEndotel y0={-60} y1={dinding - 60} S={S} o={0.55} /></Buram></Lapis>
      <Lapis cam={cam} d={0.45}><Buram b={5} o={0.75}><Aliran S={S} t={t * 0.6} y0={120} y1={dinding - 160} n={22} seed={3} r={[34, 58]} kabut={0.45} laju={40} /></Buram></Lapis>
      <Lapis cam={cam} d={0.7}><Aliran S={S} t={t} y0={90} y1={dinding - 140} n={13} seed={11} r={[70, 96]} kabut={0.1} laju={70} />
        {[0, 1, 2, 3].map((i) => <Trombosit key={i} x={(260 + i * 470 + t * 80) % 2200 - 100} y={210 + (i % 2) * 260} r={22} S={S} t={t} seed={i * 7} o={0.9} />)}
      </Lapis>
      <Lapis cam={cam} d={1}>
        {/* jaringan di luar dinding: latar nila, sel jaringan bercincin, serat, bintik emas */}
        <path d={`M-400 ${dinding}L2400 ${dinding}L2400 1500L-400 1500Z`} fill="#140a36" />
        <Buram b={4} o={0.9}><JaringanLatar box={[-300, dinding + 70, 2500, 520]} n={22} seed={13} t={t} r={[60, 95]} bintik={80} /></Buram>
        <Serat n={22} seed={5} box={[-300, dinding + 50, 2500, 440]} c="#6a3aa0" t={t} w={8} o={0.55} />
        {serpih && <SerpihKayu x={2200} y={1180} len={900} w={150} a={-165} S={S} />}
        <DindingVenula x0={-300} x1={2300} y={dinding} h={110} S={S} t={t} n={13} b={-20} celahX={celahX} buka={buka} nyala={nyala} />
        {children}
      </Lapis>
      <Lapis cam={cam} d={1.2}><Debu t={t} x={S[0]} y={S[1]} n={vertical ? 14 : 26} arah={0} sebar={30} warna="#ffd890" /></Lapis>
      {depan}
      <Gelap S={S} o={0.5} />
    </Frame>
  </Palet>);

/* ---------------- s01 ---------------- */
/** s01a: serpihan dari papan kayu masuk ke bantalan ujung jari (close-up, jari condong dari kanan atas), cahaya hangat di belakang */
export const S01a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("splinter"), 0.8), masuk = seg(t, 0, w + 0.6, Easing.out(Easing.cubic)), lekuk = Math.sin(seg(t, w, w + 0.8) * Math.PI);
  const S: V2 = [1050, 160];
  const jx = vertical ? 900 : 860, jy = vertical ? 470 : 440, jr = vertical ? 230 : 260, ja = -18;
  const P = jariTitik(jx, jy, ja), th = 128, E = P(jr * Math.cos((th * Math.PI) / 180), jr * Math.sin((th * Math.PI) / 180));
  const sa = -58, sr = (sa * Math.PI) / 180, len = 560, dalam = mix(-160, 170, masuk); // dalam: panjang yang sudah masuk kulit
  const bx = E[0] - Math.cos(sr) * (len - dalam), by = E[1] - Math.sin(sr) * (len - dalam);
  return (
    <Palet p={LANGIT_LUAR}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.8} /></Lapis>
        <Lapis cam={cam} d={0.5}><Buram b={10} o={0.55}><UjungJari x={1780} y={180} r={200} a={-30} S={S} t={t} kuku={false} /></Buram></Lapis>
        <Lapis cam={cam} d={0.7}><Butir S={S} n={vertical ? 16 : 30} seed={4} t={t} r={[2, 6]} /></Lapis>
        <Lapis cam={cam} d={0.85}><PapanKayu x={520} y={1020} w={1300} h={300} a={-6} S={S} /></Lapis>
        <Lapis cam={cam} d={1}>
          <SerpihKayu x={bx} y={by} len={len} w={82} a={sa} S={S} />
          <UjungJari x={jx} y={jy} r={jr} a={ja} S={S} t={t} merah={seg(t, w + 0.4, w + 2) * 0.6}>
            {/* bagian serpihan di bawah kulit: tembus samar */}
            <g opacity={0.35}><SerpihKayu x={bx} y={by} len={len} w={82} a={sa} S={S} /></g>
          </UjungJari>
          {/* lekuk kulit di titik masuk: bulan sabit gelap yang memantul */}
          <path d={sabit(jx, jy, jr * (0.97 - lekuk * 0.04), jr * (0.97 - lekuk * 0.04), th + ja - 16, th + ja + 16, 0.06)} fill="#6a2238" opacity={0.6} />
          {/* kulit terangkat di titik masuk: tenda kulit kecil di sisi luar serpihan */}
          <path d={`M${E[0] - Math.cos(sr) * 70 - Math.sin(sr) * 46} ${E[1] - Math.sin(sr) * 70 + Math.cos(sr) * 46}Q${E[0] - Math.sin(sr) * 54} ${E[1] + Math.cos(sr) * 54} ${E[0] + Math.cos(sr) * 20} ${E[1] + Math.sin(sr) * 20}Q${E[0] + Math.sin(sr) * 54} ${E[1] - Math.cos(sr) * 54} ${E[0] - Math.cos(sr) * 70 + Math.sin(sr) * 46} ${E[1] - Math.sin(sr) * 70 - Math.cos(sr) * 46}Z`} fill="#e88a7a" opacity={seg(t, w - 0.2, w + 0.4)} />
          <Cahaya x={E[0]} y={E[1]} r={140} c="#ff6a5a" o={0.3 * seg(t, w, w + 1.2)} />
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={["#14061a", "#2a0e2a", "#4a1c3a"]} tebal={vertical ? 100 : 120} blur={10} seed={21} /></Lapis>
        <Gelap S={S} o={0.55} />
      </Frame>
    </Palet>);
};

/** s01b: di dalam pembuluh, neutrofil berim kuning terdorong ke dinding bawah; ujung serpihan terlihat di dermis */
export const S01b: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1300, 300];
  const x = mix(vertical ? 1150 : 560, vertical ? 960 : 820, seg(t, 0, 2.6, Easing.inOut(Easing.cubic))), y = mix(540, 595, seg(t, 0, 2.6, Easing.inOut(Easing.cubic)));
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
      <Eritrosit x={vertical ? 1120 : 1270} y={vertical ? 700 : 560} r={vertical ? 120 : 168} S={S} tilt={0.22} rot={-12} t={t} seed={5} w={DARAH_JAUH("#7a2050", 0.25)} />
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
        <Neutrofil x={cx} y={cy} r={R0 * 0.28} S={S} t={t} lobus={4} nyala={0} gaya={NEUTROFIL_APUS} />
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
      <Cahaya x={x + 360} y={900} r={480} c="#3ed6c4" o={0.3} />
      <Staph x={x + 460} y={880} r={20} n={18} S={S} t={t} redam={0.1} />
      <NeutrofilJamPasir x={x} y0={y0} r={vertical ? 160 : 170} k={kk} S={S} t={t} celah={24} />
    </DalamVenula>);
};

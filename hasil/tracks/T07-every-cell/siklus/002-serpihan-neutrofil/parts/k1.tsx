// T07 siklus 002, kelompok 1: s02 sampai s11 (tanpa s08 yang sudah di hero.tsx). Arah: 03-visual.json, gaya hero putaran 8.
// Klaim: C01 dan C32 (lapisan kulit), C20 (serpihan), C27 (staph), C06 dan C13 (neutrofil), C29 (trombosit), sel mast dan
// makrofag penjaga (01-riset-viral.md). Metafora (benteng, bola dan anggur, dial hari) ditandai metaphor di 03-visual.json.
// 9:16 terlihat selebar sekitar 610 px logis di sekitar `focus`, jadi subjek diperkecil lewat `vertical`.
import React from "react";
import { Easing } from "remotion";
import { Bingkai, Debu, Frame, Lapis, mix, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Eritrosit, TulangSpons, GADING } from "../../001-sel-darah-merah/parts/biologi";
import { Buram, Butir, Gelap, Langit, Palet } from "../../001-sel-darah-merah/parts/sinema";
import { Hamparan } from "../../001-sel-darah-merah/parts/penghuni";
import { Cahaya, JaringanLatar, LANGIT_JARINGAN, LANGIT_LUAR, LANGIT_PEMBULUH, N_BADAN, Neutrofil, PapanKayu, Serat, SerpihKayu, Staph, Trombosit, UjungJari, jariTitik, pudar, sabit, type Warna } from "./sel";
import { DalamVenula, atau, k } from "./hero";
import { Anggur, BolaSepak, Benteng, CincinWaktu, DialHari, Irisan, Makrofag, Penjaga, PotonganKulit, Rumput, SelMast, Venula, kotakT } from "./aset2";

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const W = (w: (k: string) => number, key: string, c: number) => atau(w(key), c);

/* ---------------- lingkungan bersama ---------------- */

/** luar jari: latar hangat seperti s01a, papan kayu, jari kabur di belakang, bingkai gelap bawah */
const LuarJari: React.FC<{ S: V2; t: number; cam: any; vertical: boolean; children: React.ReactNode }> = ({ S, t, cam, vertical, children }) => (
  <Palet p={LANGIT_LUAR}>
    <Frame vignette={0.5}>
      <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.8} /></Lapis>
      <Lapis cam={cam} d={0.5}><Buram b={10} o={0.5}><UjungJari x={1780} y={180} r={200} a={-30} S={S} t={t} kuku={false} /></Buram></Lapis>
      <Lapis cam={cam} d={0.7}><Butir S={S} n={vertical ? 16 : 30} seed={4} t={t} r={[2, 6]} /></Lapis>
      <Lapis cam={cam} d={0.85}><PapanKayu x={520} y={1020} w={1300} h={300} a={-6} S={S} /></Lapis>
      <Lapis cam={cam} d={1}>{children}</Lapis>
      <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={["#14061a", "#2a0e2a", "#4a1c3a"]} tebal={vertical ? 100 : 120} blur={10} seed={21} /></Lapis>
      <Gelap S={S} o={0.55} />
    </Frame>
  </Palet>);

/** jari dengan serpihan di bawah kulit (garis gelap samar), posisi sama dengan s01a supaya bersambung */
const JariSerpih: React.FC<{ t: number; vertical: boolean; S: V2; tampak?: number; merah?: number }> = ({ t, vertical, S, tampak = 0.45, merah = 0 }) => {
  const jx = vertical ? 900 : 860, jy = vertical ? 470 : 440, jr = vertical ? 230 : 260, ja = -18;
  const P = jariTitik(jx, jy, ja), th = 128, E = P(jr * Math.cos((th * Math.PI) / 180), jr * Math.sin((th * Math.PI) / 180));
  const sr = (-58 * Math.PI) / 180, len = 560, dalam = 170, bx = E[0] - Math.cos(sr) * (len - dalam), by = E[1] - Math.sin(sr) * (len - dalam);
  return (<g>
    <UjungJari x={jx} y={jy} r={jr} a={ja} S={S} t={t} merah={merah}>
      <g opacity={tampak}><SerpihKayu x={bx} y={by} len={len} w={82} a={-58} S={S} /></g>
      <path d={`M${E[0]} ${E[1]}l${Math.cos(sr) * dalam * 0.9} ${Math.sin(sr) * dalam * 0.9}`} stroke="#3a1420" strokeWidth={20} strokeLinecap="round" opacity={tampak * 0.6} />
    </UjungJari>
  </g>);
};

/** dermis dekat serpihan: latar plum, sel jaringan buram, serat menyilang, dinding serpihan seperti tebing di kanan, venula di bawah */
const Dermis: React.FC<{ S: V2; t: number; cam: any; vertical: boolean; laju?: number; tebing?: boolean; vena?: number; children?: React.ReactNode; depan?: React.ReactNode }> = ({ S, t, cam, vertical, laju = 1, tebing = true, vena = 880, children, depan }) => (
  <Palet p={LANGIT_JARINGAN}>
    <Frame vignette={0.55}>
      <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.6} /></Lapis>
      <Lapis cam={cam} d={0.4}><Buram b={8} o={0.8}><JaringanLatar box={[-300, -100, 2500, 1300]} n={26} seed={31} t={t} r={[50, 90]} bintik={50} /></Buram></Lapis>
      <Lapis cam={cam} d={0.6}>
        <Serat n={18} seed={7} box={[-300, 80, 2500, 900]} c="#7a3aa0" t={t} w={9} o={0.45} />
        <Buram b={3} o={0.9}><Venula p={[[-300, vena + 40], [400, vena - 10], [1100, vena + 30], [2300, vena - 20]]} w={70} t={t} laju={laju} /></Buram>
        {Array.from({ length: 6 }, (_, i) => <Eritrosit key={i} x={((i * 420 + t * 260 * laju) % 2600) - 300} y={vena + 10 + Math.sin(i * 1.7) * 10} r={22} S={S} tilt={0.5} rot={i * 30} t={t} seed={i} />)}
      </Lapis>
      <Lapis cam={cam} d={0.85}><Serat n={12} seed={19} box={[-200, 150, 2300, 700]} c="#c070c8" t={t + 2} w={6} o={0.5} /></Lapis>
      <Lapis cam={cam} d={1}>
        {tebing && <SerpihKayu x={vertical ? 1240 : 1700} y={-260} len={1500} w={vertical ? 300 : 380} a={96} S={S} />}
        {children}
      </Lapis>
      <Lapis cam={cam} d={1.2}><Debu t={t} x={S[0]} y={S[1]} n={vertical ? 14 : 24} arah={0} sebar={40} warna="#ffd890" /></Lapis>
      {depan}
      <Gelap S={S} o={0.5} />
    </Frame>
  </Palet>);

/** panggung jangkar: ruang malam biru dengan cahaya emas di belakang alas */
const Panggung: React.FC<{ S: V2; t: number; cam: any; vertical: boolean; children: React.ReactNode; gelap?: number }> = ({ S, t, cam, vertical, children, gelap = 0.55 }) => (
  <Palet p={LANGIT_JARINGAN}>
    <Frame vignette={0.55}>
      <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.55} /></Lapis>
      <Lapis cam={cam} d={0.4}><Buram b={9} o={0.55}><JaringanLatar box={[-300, -100, 2500, 600]} n={14} seed={51} t={t} r={[40, 80]} bintik={40} /></Buram></Lapis>
      <Lapis cam={cam} d={1}>{children}</Lapis>
      <Lapis cam={cam} d={1.15}><Debu t={t} x={S[0]} y={S[1] + 200} n={vertical ? 14 : 26} arah={-90} sebar={60} warna="#ffd890" /></Lapis>
      <Gelap S={S} o={gelap} />
    </Frame>
  </Palet>);

/** geometri irisan jangkar (sama dengan Irisan) */
const geo = (vertical: boolean) => { const s = vertical ? 0.5 : 1, cx = vertical ? 960 : 960, cy = vertical ? 560 : 500, w = 1100 * s, h = 380 * s, x = cx - w / 2, y = cy - h / 2; return { s, cx, cy, w, h, x, y, sx: x + w * 0.56 }; };

/* ---------------- s02 ---------------- */
/** s02a: ibu jari menyapu bantalan, serpihan tetap di tempat (garis gelap di bawah kulit) */
const S02a: React.FC = () => {
  const { t, dur, word, vertical, cam } = useShot();
  const h = W(word, "hurts", 1.2), u = seg(t, 0.2, Math.max(h + 0.6, dur - 0.4), Easing.inOut(Easing.cubic));
  const S: V2 = [1050, 160];
  return (
    <LuarJari S={S} t={t} cam={cam} vertical={vertical}>
      <JariSerpih t={t} vertical={vertical} S={S} />
      {/* ibu jari dari kiri, ujungnya menyapu permukaan bantalan */}
      <UjungJari x={mix(vertical ? 560 : 300, vertical ? 1300 : 1500, u)} y={vertical ? 860 : 860} r={vertical ? 170 : 200} a={160} S={S} t={t} kuku={false} />
    </LuarJari>);
};

/** s02b: kulit sebagai tembok berlapis, mikroba bulat di permukaan tidak bisa masuk */
const S02b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const m = W(word, "microbes", 1.5);
  const x = vertical ? 560 : -120, w = vertical ? 840 : 2160, y = vertical ? 440 : 420, h = vertical ? 560 : 620;
  const S: V2 = [vertical ? 1100 : 1300, 120];
  return (
    <Palet p={LANGIT_LUAR}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.7} /></Lapis>
        <Lapis cam={cam} d={0.6}><Butir S={S} n={vertical ? 14 : 26} seed={9} t={t} r={[2, 5]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <PotonganKulit x={x} y={y} w={w} h={h} S={S} t={t} isiPembuluh={0.75} sorotEpi={0.4 * seg(t, m - 0.3, m + 0.6)} />
          {/* mikroba di permukaan: gugus staph kecil yang bergoyang tanpa menembus lapisan tanduk */}
          {(vertical ? [700, 860, 1010, 1200, 1300] : [260, 470, 700, 1010, 1240, 1500, 1680]).map((mx, i) => <Staph key={i} x={mx} y={y - 16 + Math.sin(t * 2 + i) * 3} r={vertical ? 8 : 11} n={5 + (i % 3) * 2} S={S} t={t} seed={i * 3} />)}
        </Lapis>
        <Gelap S={S} o={0.5} />
      </Frame>
    </Palet>);
};

/** s02c: serpihan didorong menembus lapisan atas ke dermis; venula di dermis menyala saat terlihat */
const S02c: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const l = W(word, "layer", 1.4), v = W(word, "vessels", 3.2), dorong = seg(t, l - 0.5, l + 0.4, Easing.out(Easing.back(1.2)));
  const x = vertical ? 560 : -120, w = vertical ? 840 : 2160, y = vertical ? 440 : 420, h = vertical ? 560 : 620;
  const S: V2 = [vertical ? 1100 : 1300, 120], ux = x + w * 0.62, uy = mix(y + h * 0.05, y + h * 0.44, dorong);
  return (
    <Palet p={LANGIT_LUAR}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.7} /></Lapis>
        <Lapis cam={cam} d={0.6}><Butir S={S} n={vertical ? 14 : 26} seed={9} t={t} r={[2, 5]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <PotonganKulit x={x} y={y} w={w} h={h} S={S} t={t} isiPembuluh={mix(0.25, 1, seg(t, v - 0.3, v + 0.8))} sorotDermis={seg(t, v - 0.3, v + 0.8)}
            serpih={{ ux: vertical ? ux - 60 : x + w * 0.56, uy, a: 64, len: vertical ? 520 : 680, w: vertical ? 50 : 70 }} />
          {[260, 470, 1010, 1500].filter((_, i) => !vertical || i % 2).map((mx, i) => <Staph key={i} x={vertical ? 700 + i * 380 : mx} y={y - 16} r={vertical ? 8 : 11} n={6} S={S} t={t} seed={i * 3} />)}
        </Lapis>
        <Gelap S={S} o={0.5} />
      </Frame>
    </Palet>);
};

/* ---------------- s03 ---------------- */
/** s03a: gugus staph tergelincir dari permukaan menyusuri batang serpihan ke dalam luka (C27) */
const S03a: React.FC = () => {
  const { t, dur, vertical, cam } = useShot();
  const x = vertical ? 520 : -120, w = vertical ? 900 : 2160, y = vertical ? 300 : 260, h = vertical ? 800 : 860;
  const S: V2 = [vertical ? 1100 : 1350, 80], a = 64, len = vertical ? 700 : 900, ux = x + w * (vertical ? 0.55 : 0.58), uy = y + h * 0.48;
  const ar = (a * Math.PI) / 180, bx = ux - Math.cos(ar) * len, by = uy - Math.sin(ar) * len;
  return (
    <Palet p={LANGIT_LUAR}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.7} /></Lapis>
        <Lapis cam={cam} d={1}>
          <PotonganKulit x={x} y={y} w={w} h={h} S={S} t={t} serpih={{ ux, uy, a, len, w: vertical ? 70 : 90 }} merah={0.25}>
            <Cahaya x={ux} y={uy} r={260} c="#ff5a4a" o={0.3} />
          </PotonganKulit>
          {/* gugus satu per satu meluncur di sisi kanan batang */}
          {[0, 1, 2, 3].map((i) => { const u = clamp((t - 0.2 - i * 0.55) / Math.max(1.2, dur - 1.2)), e = u * u * (3 - 2 * u), q = mix(0.12, 0.92 - i * 0.07, e);
            const px = bx + Math.cos(ar) * len * q + Math.sin(ar) * 46, py = by + Math.sin(ar) * len * q - Math.cos(ar) * 46;
            return <Staph key={i} x={px} y={py} r={vertical ? 11 : 14} n={7 + i} S={S} t={t} seed={i * 5 + 2} />; })}
        </Lapis>
        <Gelap S={S} o={0.5} />
      </Frame>
    </Palet>);
};

/** s03b: layar terbelah: kiri luka dengan bakteri, kanan neutrofil berim di venula; cincin hari 0 sampai 3 di sambungan */
const S03b: React.FC = () => {
  const { t, dur, word, vertical } = useShot();
  const d = W(word, "days", 1.4), p = t < d + 1.2 ? 3 * seg(t, d - 0.4, d + 1.2, Easing.inOut(Easing.cubic)) : 3 * (1 - seg(t, d + 1.6, Math.max(d + 2.4, dur - 0.2), Easing.inOut(Easing.cubic)));
  const kiri = vertical ? [660, 0, 600, 540] : [0, 0, 955, 1080], kanan = vertical ? [660, 540, 600, 540] : [965, 0, 955, 1080];
  const S: V2 = [960, 200];
  const id = "s03b";
  return (
    <Frame vignette={0.4}>
      <rect x={-400} y={-400} width={2800} height={1900} fill="#0a0420" />
      <defs><clipPath id={`${id}k`}><rect x={kiri[0]} y={kiri[1]} width={kiri[2]} height={kiri[3]} rx={18} /></clipPath><clipPath id={`${id}n`}><rect x={kanan[0]} y={kanan[1]} width={kanan[2]} height={kanan[3]} rx={18} /></clipPath></defs>
      <g clipPath={`url(#${id}k)`}>
        <Palet p={LANGIT_LUAR}><Langit S={[kiri[0] + kiri[2] * 0.7, kiri[1]]} t={t} kuat={0.7} /></Palet>
        <g transform={vertical ? "translate(660 0) scale(0.62)" : ""}>
          <PotonganKulit x={-120} y={300} w={1200} h={700} S={[700, 60]} t={t} merah={0.3} serpih={{ ux: 560, uy: 640, a: 64, len: 640, w: 80 }} />
          {[0, 1, 2].map((i) => <Staph key={i} x={560 + 40 - i * 60} y={600 - i * 110} r={13} n={8} S={[700, 60]} t={t} seed={i * 4} />)}
        </g>
      </g>
      <g clipPath={`url(#${id}n)`}>
        <Palet p={LANGIT_PEMBULUH}><Langit S={[kanan[0] + kanan[2] * 0.6, kanan[1] + 100]} t={t} kuat={0.55} /></Palet>
        <g transform={vertical ? "translate(660 540) scale(0.62)" : "translate(965 0)"}>
          {Array.from({ length: 7 }, (_, i) => <Eritrosit key={i} x={((i * 190 + t * 90) % 1100) - 80} y={180 + ((i * 0.37) % 1) * 640} r={60} S={[500, 100]} tilt={0.3 + (i % 3) * 0.2} rot={i * 25} t={t} seed={i} />)}
          <Neutrofil x={480} y={540} r={170} S={[500, 100]} t={t} rim nyala={0.6 + 0.4 * Math.sin(seg(t, d, d + 0.8) * Math.PI)} />
        </g>
      </g>
      {/* cincin hari: penanda waktu di sambungan dua panel */}
      <g>
        <circle cx={960} cy={vertical ? 540 : 540} r={118} fill="#0a0420" />
        <CincinWaktu cx={960} cy={540} rx={92} ry={92} p={p} t={t} s={0.8} />
      </g>
    </Frame>);
};

/** s03c: luar lagi, permukaan tenang, serpihan hanya garis gelap samar; dorongan kamera pelan */
const S03c: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1050, 160];
  return <LuarJari S={S} t={t} cam={cam} vertical={vertical}><JariSerpih t={t} vertical={vertical} S={S} tampak={0.32} /></LuarJari>;
};

/* ---------------- s04 ---------------- */
/** s04: dua siluet redup menunggu di samping serpihan; jauh di bawah venula dengan bentuk yang melesat */
const S04: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const a = W(word, "already", 1), m = W(word, "march", 2.6), terang = seg(t, a - 0.2, a + 0.8);
  const S: V2 = [vertical ? 1100 : 1180, 300];
  return (
    <Dermis S={S} t={t} cam={cam} vertical={vertical} laju={mix(1, 3.2, seg(t, m - 0.3, m + 0.6))}>
      <Makrofag x={vertical ? 900 : 700} y={vertical ? 470 : 470} r={vertical ? 110 : 150} S={S} t={t} redam={mix(0.72, 0.18, terang)} nyala={terang * 0.6} />
      <SelMast x={vertical ? 1080 : 1180} y={vertical ? 680 : 640} r={vertical ? 62 : 82} S={S} t={t} redam={mix(0.72, 0.18, seg(t, a + 0.3, a + 1.1))} nyala={seg(t, a + 0.3, a + 1.1) * 0.5} />
      <Cahaya x={vertical ? 960 : 900} y={880} r={500} c="#ff6a5a" o={0.25 * seg(t, m - 0.3, m + 0.6)} />
    </Dermis>);
};

/* ---------------- s05 (jangkar) ---------------- */
const S05 = (tahap: 0 | 1 | 2 | 3): React.FC => () => {
  const { t, word, vertical, cam } = useShot();
  const g = geo(vertical), S: V2 = [g.cx, g.y - 40];
  const naik = tahap === 0 ? 0.35 + 0.65 * seg(t, 0, 0.5, Easing.out(Easing.cubic)) : 1;
  const ve = W(word, "vessels", 1.2), de = W(word, "dermis", 1.2), cl = W(word, "clock", 1);
  const sorotEpi = tahap === 1 ? seg(t, ve - 0.6, ve + 0.3) : 0, sorotDermis = tahap === 2 ? seg(t, de - 0.3, de + 0.6) : 0;
  const isi = tahap === 1 ? 0.35 : tahap === 2 ? mix(0.35, 1, seg(t, de, de + 1.2)) : 1;
  const cincin = tahap === 3 ? seg(t, cl - 0.3, cl + 1.2, Easing.inOut(Easing.cubic)) : 0;
  return (
    <Panggung S={S} t={t} cam={cam} vertical={vertical}>
      <g transform={`translate(0 ${(1 - naik) * 260})`} opacity={naik}>
        <Irisan cx={g.cx} cy={g.cy} s={g.s} S={S} t={t} sorotEpi={sorotEpi} sorotDermis={sorotDermis} isiPembuluh={isi} cincin={cincin} jam={0} />
      </g>
    </Panggung>);
};

/* ---------------- s06 ---------------- */
const S06 = (jaga: boolean): React.FC => () => {
  const { t, word, vertical, cam } = useShot();
  const m = W(word, "macrophages", 0.8), al = W(word, "alarm", 2.2), wt = W(word, "watch", 1.2);
  const S: V2 = [vertical ? 1100 : 1180, 300];
  const raih = jaga ? 0 : 0.35 * Math.sin(seg(t, m, m + 1.6) * Math.PI);
  const pulsa = jaga ? Math.sin(seg(t, wt - 0.2, wt + 0.8) * Math.PI) : 0;
  return (
    <Dermis S={S} t={t} cam={cam} vertical={vertical}>
      {jaga && <rect x={-400} y={-400} width={2800} height={1900} fill="#0a0420" opacity={0.35} />}
      <Makrofag x={vertical ? 880 : 680} y={vertical ? 470 : 460} r={vertical ? 120 : 165} S={S} t={t} raih={raih} nyala={(jaga ? 0.7 : 0.35) + 0.4 * pulsa} />
      <SelMast x={vertical ? 1100 : 1220} y={vertical ? 700 : 700} r={vertical ? 66 : 90} S={S} t={t} nyala={(jaga ? 0.6 : 0.25 * seg(t, al, al + 0.6)) + 0.4 * pulsa} />
    </Dermis>);
};

/* ---------------- s07 ---------------- */
/** sel darah putih lain (bukan protagonis): neutrofil redup tanpa rim */
const PutihLain: React.FC<{ x: number; y: number; r: number; S: V2; t: number; seed: number; nyala?: number }> = ({ x, y, r, S, t, seed, nyala = 0 }) => (
  <g><Neutrofil x={x} y={y} r={r} S={S} t={t} seed={seed} lobus={3 + (seed % 2)} redam={0.35 - 0.3 * nyala} nyala={0.2 + nyala} /></g>);

const S07a: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const S: V2 = [1300, 300];
  return (
    <DalamVenula S={S} t={t} cam={cam} vertical={vertical} serpih={false}>
      {[0, 1].map((i) => <PutihLain key={i} x={((i * 900 + t * 150) % 2400) - 200} y={330 + i * 210} r={vertical ? 80 : 95} S={S} t={t} seed={i + 11} />)}
    </DalamVenula>);
};

const S07b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const l = W(word, "leaks", 1), fi = W(word, "fight", 2.2), nempel = seg(t, l - 0.6, l + 0.3, Easing.out(Easing.cubic));
  const S: V2 = [1300, 300], nx = vertical ? 960 : 860, dy = 790 - 110 * 0.5;
  return (
    <DalamVenula S={S} t={t} cam={cam} vertical={vertical} serpih={false}>
      {/* sobekan kecil di lapisan dinding: celah gelap */}
      <path d={`M${nx - 80} ${dy - 4}Q${nx} ${dy + 50} ${nx + 80} ${dy - 4}Z`} fill="#140a36" />
      <Cahaya x={nx} y={dy} r={160} c="#ff6a5a" o={0.5} />
      {[0, 1, 2].map((i) => { const tx = nx + (i - 1) * 46, n = seg(t, l - 0.9 + i * 0.25, l + 0.1 + i * 0.25, Easing.out(Easing.cubic));
        return <g key={i} transform={`translate(${mix(tx - 420, tx, n)} ${mix(dy - 220, dy - 20 - (i % 2) * 18, n)}) scale(${mix(1, 1.4, n)} ${mix(1, 0.6, n)}) translate(${-tx} ${-dy})`}><Trombosit x={tx} y={dy} r={vertical ? 36 : 44} S={S} t={t} seed={3 + i} /></g>; })}
      <PutihLain x={mix(vertical ? 600 : 100, vertical ? 1400 : 1700, seg(t, fi - 1.5, fi + 1.5))} y={430} r={vertical ? 95 : 120} S={S} t={t} seed={21} nyala={0.4 * Math.sin(seg(t, fi - 0.3, fi + 0.9) * Math.PI)} />
    </DalamVenula>);
};

const S07c: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const n = W(word, "neutrophil", 1.6), cincin = Math.sin(seg(t, n - 0.2, n + 1.4) * Math.PI);
  const S: V2 = [1300, 300], cx = vertical ? 960 : 900, cy = 470;
  return (
    <DalamVenula S={S} t={t} cam={cam} vertical={vertical} serpih={false}>
      {Array.from({ length: 5 }, (_, i) => { const a = -2.6 + i * 1.3, q = vertical ? 250 : 330; return <PutihLain key={i} x={cx + Math.cos(a) * q * 1.3} y={cy + Math.sin(a) * q * 0.75} r={vertical ? 60 : 78} S={S} t={t} seed={i + 30} nyala={cincin * 0.8} />; })}
      <Neutrofil x={cx} y={cy} r={vertical ? 120 : 150} S={S} t={t} rim />
    </DalamVenula>);
};

/* ---------------- s09 ---------------- */
/** s09a: sumsum tulang spons mengalirkan sel putih baru ke pembuluh; dial hari menyapu kurang dari satu putaran (metaphor) */
const S09a: React.FC = () => {
  const { t, dur, vertical, cam } = useShot();
  const S: V2 = [vertical ? 1000 : 900, 260], tulang = pudar(GADING, "#5a2c78", 0.25);
  const sapu = Math.min(0.92, t / Math.max(1, dur));
  // pembuluh: dari kiri bawah (sumsum) ke kanan atas
  const pv: V2[] = vertical ? [[700, 980], [880, 760], [1060, 560], [1260, 300]] : [[200, 980], [620, 720], [1100, 520], [1800, 300]];
  const titik = (u: number): V2 => { const n = pv.length - 1, q = Math.min(n - 1e-6, u * n), i = Math.floor(q), r = q - i; return [pv[i][0] + (pv[i + 1][0] - pv[i][0]) * r, pv[i][1] + (pv[i + 1][1] - pv[i][1]) * r]; };
  return (
    <Palet p={LANGIT_JARINGAN}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.6} /></Lapis>
        <Lapis cam={cam} d={0.5}><Buram b={6} o={0.8}><Hamparan S={S} t={t} seed={7} n={vertical ? 80 : 160} box={[-100, 300, 2100, 900]} kosong={[[S[0], S[1], 200]]} k={0.5} r={[18, 36]} /></Buram></Lapis>
        <Lapis cam={cam} d={0.75}>
          <TulangSpons p={[[-100, 600], [200, 760], [420, 1000], [560, 1200]]} w0={90} w1={120} S={S} seed={3} w={tulang} pori={14} />
          <TulangSpons p={[[-80, 1100], [300, 900], [700, 1000], [1000, 1200]]} w0={80} w1={110} S={S} seed={9} w={tulang} pori={12} />
          {!vertical && <TulangSpons p={[[1500, 1200], [1650, 900], [1900, 860], [2100, 700]]} w0={90} w1={120} S={S} seed={15} w={tulang} pori={14} />}
        </Lapis>
        <Lapis cam={cam} d={1}>
          <Venula p={pv} w={vertical ? 120 : 150} t={t} nyala={0.5} />
          {Array.from({ length: 12 }, (_, i) => { const u = ((i / 12) + t * 0.09) % 1, [px, py] = titik(u), lepas = u > 0.75 ? (u - 0.75) * 4 : 0;
            return <g key={i} opacity={1 - lepas}><Eritrosit x={titik((u + 0.04) % 1)[0]} y={titik((u + 0.04) % 1)[1] + 20} r={vertical ? 20 : 26} S={S} tilt={0.5} rot={i * 40} t={t} seed={i} /><Neutrofil x={px + Math.sin(i * 2.1) * 20} y={py - lepas * 60} r={vertical ? 30 : 38} S={S} t={t} seed={i + 2} lobus={3 + (i % 3)} nyala={0.5} /></g>; })}
          <DialHari x={vertical ? 1100 : 1480} y={vertical ? 240 : 250} r={vertical ? 100 : 130} p={sapu} t={t} />
        </Lapis>
        <Gelap S={S} o={0.5} />
      </Frame>
    </Palet>);
};

/** s09b: satu ruas pembuluh: sel kemarin memudar dan hanyut, sel baru mengisi (metaphor dial kecil) */
const S09b: React.FC = () => {
  const { t, word, dur, vertical, cam } = useShot();
  const y0 = W(word, "yesterday", 0.8), ganti = seg(t, y0 - 0.2, Math.max(y0 + 1.5, dur - 0.5), Easing.inOut(Easing.cubic));
  const S: V2 = [960, 220], vy = 560;
  return (
    <Palet p={LANGIT_PEMBULUH}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.55} /></Lapis>
        <Lapis cam={cam} d={0.5}><Buram b={7} o={0.75}><JaringanLatar box={[-300, -100, 2500, 1300]} n={24} seed={41} t={t} r={[50, 90]} bintik={40} /></Buram></Lapis>
        <Lapis cam={cam} d={1}>
          <Venula p={[[-200, vy + 60], [500, vy - 30], [1200, vy + 40], [2200, vy - 40]]} w={vertical ? 300 : 360} t={t} nyala={0.35} />
          {Array.from({ length: 8 }, (_, i) => { const x = 120 + i * 240 + t * 30; return <g key={`k${i}`} opacity={1 - ganti}><g transform={`translate(${ganti * 220} ${ganti * (i % 2 ? -60 : 60)})`}><Neutrofil x={x} y={vy + (i % 2 ? -40 : 40) + Math.sin(x * 0.003) * 40} r={vertical ? 58 : 70} S={S} t={t} seed={i} redam={0.4 + 0.5 * ganti} nyala={0} /></g></g>; })}
          {Array.from({ length: 8 }, (_, i) => { const x = mix(-1900, 0, ganti) + 120 + i * 240 + t * 30; return <Neutrofil key={`b${i}`} x={x} y={vy + (i % 2 ? 40 : -40) + Math.sin(x * 0.003) * 40} r={vertical ? 58 : 70} S={S} t={t} seed={i + 40} nyala={0.7} />; })}
          <DialHari x={vertical ? 960 : 1600} y={vertical ? 280 : 250} r={vertical ? 80 : 100} p={0.85 + ganti * 0.15} t={t} o={0.9} />
        </Lapis>
        <Gelap S={S} o={0.5} />
      </Frame>
    </Palet>);
};

/* ---------------- s10 ---------------- */
/** s10a dan s10b: neutrofil dan staph pada skala yang sama (staph sekitar sepersepuluh lebar neutrofil, C27) */
const S10 = (dekat: boolean): React.FC => () => {
  const { t, word, vertical, cam } = useShot();
  const st = W(word, "staph", 0.6), te = W(word, "tenth", 2.2);
  const S: V2 = [vertical ? 1100 : 1250, 280];
  const r = dekat ? (vertical ? 200 : 260) : (vertical ? 240 : 300), nx = dekat ? (vertical ? 860 : 560) : (vertical ? 900 : 760), ny = dekat ? 480 : 500, rs = r / 10;
  const bx = dekat ? (vertical ? 1100 : 1180) : mix(vertical ? 1300 : 1700, vertical ? 1140 : 1260, seg(t, 0, 2.4, Easing.out(Easing.cubic)));
  const bar = seg(t, te - 0.3, te + 0.6);
  return (
    <Dermis S={S} t={t} cam={cam} vertical={vertical} tebing={!dekat}>
      <Neutrofil x={nx} y={ny} r={r} S={S} t={t} rim />
      {dekat ? <Staph x={bx} y={ny + 20} r={rs} n={Math.round(mix(8, 9, seg(t, st, st + 0.8)))} S={S} t={t} seed={4} /> : <Staph x={bx} y={ny + 30} r={rs} n={1} S={S} t={t} seed={2} />}
      {dekat && <g opacity={bar}>
        {/* penggaris: sepuluh ruas selebar satu sel staph sepanjang diameter neutrofil */}
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={kotakT(nx - r + i * rs * 2 + 3, ny + r + 40, rs * 2 - 6, 18, 6)} fill={i === 9 ? "#ffd23a" : "#c9b8f0"} opacity={i === 9 ? 1 : 0.6} />)}
        <path d={kotakT(bx - rs, ny + r + 40, rs * 2 - 6, 18, 6)} fill="#ffd23a" />
      </g>}
    </Dermis>);
};

/** s10c: bola sepak dan sebutir anggur di rumput malam (metaphor, perbandingan yang sama) */
const S10c: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const g = W(word, "grape", 1.6), guling = seg(t, g - 1.2, g + 0.2, Easing.out(Easing.cubic));
  const S: V2 = [vertical ? 820 : 560, 80], tanah = 800, r = vertical ? 210 : 260, bx = vertical ? 880 : 760, ar = r / 10;
  const gx = mix(vertical ? 1400 : 1800, bx + r + ar + 30, guling);
  return (
    <Palet p={LANGIT_LUAR}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.45} /></Lapis>
        <Lapis cam={cam} d={0.4}><Buram b={6} o={0.7}>{[200, 600, 1300, 1700].map((x, i) => <path key={i} d={`M${x} ${tanah - 40}L${x + 30} ${tanah - 520}L${x + 60} ${tanah - 40}Z`} fill="#1a1036" />)}{[230, 630, 1330, 1730].map((x, i) => <Cahaya key={i} x={x} y={tanah - 530} r={90} c="#ffe0a0" o={0.7} />)}</Buram></Lapis>
        <Lapis cam={cam} d={0.8}><Rumput y={tanah - 30} t={t} /></Lapis>
        <Lapis cam={cam} d={1}>
          <BolaSepak x={bx} y={tanah - r} r={r} S={S} t={t} />
          <g transform={`rotate(${-guling * 720} ${gx} ${tanah - ar})`}><Anggur x={gx} y={tanah - ar} r={ar} S={S} /></g>
        </Lapis>
        <Gelap S={S} o={0.5} />
      </Frame>
    </Palet>);
};

/* ---------------- s11 ---------------- */
/** s11a: jangkar sebagai benteng yang dikepung (metaphor); s11b: metafora larut kembali ke irisan nyata */
const S11 = (larut: boolean): React.FC => () => {
  const { t, word, vertical, cam } = useShot();
  const g = geo(vertical), S: V2 = [g.cx, g.y - 40];
  const re = W(word, "reinforcements", 2.4), sk = W(word, "skin", 0.6), bl = W(word, "blood", 2.2);
  const mWall = larut ? seg(t, sk - 0.3, sk + 0.7) : 0, mRoad = larut ? seg(t, bl - 0.3, bl + 0.7) : 0, mJaga = larut ? seg(t, (sk + bl) / 2 - 0.3, (sk + bl) / 2 + 0.6) : 0;
  const maju = larut ? 1 : seg(t, re - 1.2, re + 1.4);
  // jalan = metafora pembuluh: mengikuti venula utama di muka irisan
  const V = (u: number, v: number): V2 => [g.x + u * g.w, g.y + v * g.h];
  const jalan: V2[] = [V(-0.02, 0.62), V(0.2, 0.58), V(0.42, 0.66), V(0.56, 0.62)];
  const pos = (u: number): V2 => { const n = jalan.length - 1, q = Math.min(n - 1e-6, u * n), i = Math.floor(q), r = q - i; return [jalan[i][0] + (jalan[i + 1][0] - jalan[i][0]) * r, jalan[i][1] + (jalan[i + 1][1] - jalan[i][1]) * r]; };
  const lilac: Warna = ["#2a1450", "#6a4fb0", "#a890f0", "#f4efff"];
  return (
    <Panggung S={S} t={t} cam={cam} vertical={vertical}>
      <Irisan cx={g.cx} cy={g.cy} s={g.s} S={S} t={t} isiPembuluh={larut ? mRoad : 0.2} radang={0.4} sorotEpi={larut ? 0.6 * mWall : 0}
        atasIris={<g>
          <Benteng x0={g.x} x1={g.x + g.w} y={g.y + 4} h={70 * g.s} celah={g.sx} S={S} t={t} o={1 - mWall} />
          {/* barisan pasukan lilac bergerak di jalan menuju celah */}
          <g opacity={1 - mRoad}>
            <path d={`M${jalan.map((p) => `${p[0]} ${p[1]}`).join("L")}`} stroke="#2a1a3a" strokeWidth={46 * g.s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M${jalan.map((p) => `${p[0]} ${p[1]}`).join("L")}`} stroke="#6a5a70" strokeWidth={30 * g.s} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${18 * g.s} ${14 * g.s}`} />
            {Array.from({ length: 9 }, (_, i) => { const u = clamp((i / 9) * 0.8 + maju * 0.18 + ((t * 0.04) % 0.05)); const [px, py] = pos(u); return <Penjaga key={i} x={px} y={py + 6 * g.s} s={1.05 * g.s} S={S} t={t + i} warna={lilac} />; })}
          </g>
          {/* yang nyata: makrofag dan sel mast di posisi penjaga */}
          <g opacity={mJaga}>
            <Makrofag x={g.sx - 70 * g.s} y={g.y + g.h * 0.34} r={34 * g.s} S={S} t={t} nyala={0.6} lengan={[[-160, 0.6], [-20, 0.6], [80, 0.7]]} />
            <SelMast x={g.sx + 150 * g.s} y={g.y + g.h * 0.55} r={22 * g.s} S={S} t={t} nyala={0.5} />
          </g>
        </g>} />
    </Panggung>);
};

/* ---------------- ekspor ---------------- */
const L = (x: number, y: number): [number, number, "none"] => [x, y, "none"];
export const k1 = {
  s02: [
    shot(S02a, k({ labels: { "BARELY HURTS": L(560, 170) }, focus: 900 }, [{ at: 0, x: 900, y: 500, z: 1.12 }, { at: "akhir", x: 920, y: 480, z: 1.2 }])),
    shot(S02b, k({ labels: { MICROBES: L(960, 230) }, focus: 960 }, [{ at: 0, x: 960, y: 520, z: 1.4 }, { at: "microbes", x: 960, y: 560, z: 1.08 }, { at: "akhir", x: 960, y: 560, z: 1.02 }])),
    shot(S02c, k({ labels: { "TOP LAYER": L(560, 230), "BLOOD VESSELS": L(1360, 300) }, focus: 1100 }, [{ at: 0, x: 960, y: 560, z: 1.02 }, { at: "vessels", x: 1080, y: 640, z: 1.14 }, { at: "akhir", x: 1100, y: 660, z: 1.18 }])),
  ],
  s03: [
    shot(S03a, k({ labels: { BACTERIA: L(560, 170) }, focus: 1000 }, [{ at: 0, x: 900, y: 460, z: 1.04 }, { at: "akhir", x: 1000, y: 560, z: 1.18 }])),
    shot(S03b, { labels: { "NEXT FEW DAYS": L(960, 330) }, drift: false, focus: 960 }),
    shot(S03c, k({ labels: { "DARK LINE": L(560, 170) }, focus: 900 }, [{ at: 0, x: 880, y: 500, z: 1.1 }, { at: "akhir", x: 880, y: 520, z: 1.3 }])),
  ],
  s04: [shot(S04, k({ labels: { "ALREADY THERE": L(560, 170), "MARCH IN": L(960, 760) }, focus: 960 }, [{ at: 0, x: 900, y: 520, z: 1.04 }, { at: "march", x: 940, y: 600, z: 1.1 }, { at: "akhir", x: 960, y: 640, z: 1.12 }]))],
  s05: [
    shot(S05(0), k({ labels: { FINGERTIP: L(960, 140) }, focus: 960 }, [{ at: 0, x: 900, y: 560, z: 1.0 }, { at: "akhir", x: 1000, y: 540, z: 1.06 }])),
    shot(S05(1), k({ labels: { "NO VESSELS": L(560, 190) }, focus: 960 }, [{ at: 0, x: 1000, y: 540, z: 1.1 }, { at: "akhir", x: 980, y: 480, z: 1.3 }])),
    shot(S05(2), k({ labels: { DERMIS: L(1500, 300) }, focus: 1000 }, [{ at: 0, x: 980, y: 520, z: 1.3 }, { at: "akhir", x: 1000, y: 560, z: 1.38 }])),
    shot(S05(3), k({ labels: { "THE CLOCK": L(960, 140) }, focus: 960 }, [{ at: 0, x: 960, y: 580, z: 1.1 }, { at: "akhir", x: 960, y: 600, z: 0.98 }])),
  ],
  s06: [
    shot(S06(false), k({ labels: { MACROPHAGES: L(560, 170), "ALARM CELLS": L(1400, 300) }, focus: 920 }, [{ at: 0, x: 900, y: 560, z: 1.06 }, { at: "alarm", x: 960, y: 600, z: 1.12 }, { at: "akhir", x: 960, y: 600, z: 1.14 }])),
    shot(S06(true), k({ labels: { "NIGHT WATCH": L(960, 170) }, focus: 920 }, [{ at: 0, x: 960, y: 580, z: 1.0 }, { at: "akhir", x: 960, y: 580, z: 1.06 }])),
  ],
  s07: [
    shot(S07a, k({ labels: { "RED CELLS": L(560, 170), PLATELETS: L(1360, 170) }, focus: 960 }, [{ at: 0, x: 860, y: 520, z: 1.06 }, { at: "akhir", x: 1060, y: 500, z: 1.1 }])),
    shot(S07b, k({ labels: { "PLUG LEAKS": L(560, 170), FIGHT: L(1360, 170) }, focus: 900 }, [{ at: 0, x: 880, y: 560, z: 1.12 }, { at: "akhir", x: 880, y: 600, z: 1.24 }])),
    shot(S07c, k({ labels: { NEUTROPHIL: L(900, 170) }, focus: 900 }, [{ at: 0, x: 900, y: 500, z: 0.96 }, { at: "akhir", x: 900, y: 480, z: 1.14 }])),
  ],
  s09: [
    shot(S09a, k({ labels: { "100 BILLION": L(560, 170), "UNDER A DAY": L(1480, 470) }, focus: 1000 }, [{ at: 0, x: 860, y: 640, z: 1.04 }, { at: "day", x: 1000, y: 520, z: 1.08 }, { at: "akhir", x: 1040, y: 500, z: 1.1 }])),
    shot(S09b, k({ labels: { YESTERDAY: L(560, 230) }, focus: 960 }, [{ at: 0, x: 960, y: 540, z: 1.04 }, { at: "akhir", x: 1000, y: 540, z: 1.1 }])),
  ],
  s10: [
    shot(S10(false), k({ focus: 960 }, [{ at: 0, x: 960, y: 520, z: 1.0 }, { at: "akhir", x: 980, y: 520, z: 1.04 }])),
    shot(S10(true), k({ labels: { STAPH: L(1180, 300), "1/10": L(560, 170) }, focus: 900 }, [{ at: 0, x: 900, y: 560, z: 1.0 }, { at: "tenth", x: 900, y: 600, z: 1.06 }, { at: "akhir", x: 900, y: 600, z: 1.08 }])),
    shot(S10c, k({ labels: { FOOTBALL: L(760, 170), GRAPE: L(1300, 620) }, focus: 960 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "grape", x: 1020, y: 620, z: 1.1 }, { at: "akhir", x: 1060, y: 660, z: 1.28 }])),
  ],
  s11: [
    shot(S11(false), k({ labels: { BREACH: L(960, 140), REINFORCEMENTS: L(560, 250) }, focus: 960 }, [{ at: 0, x: 960, y: 520, z: 1.04 }, { at: "reinforcements", x: 900, y: 560, z: 1.14 }, { at: "akhir", x: 900, y: 560, z: 1.16 }])),
    shot(S11(true), k({ labels: { SKIN: L(560, 170), BLOOD: L(1400, 170) }, focus: 960 }, [{ at: 0, x: 900, y: 560, z: 1.16 }, { at: "akhir", x: 960, y: 540, z: 1.06 }])),
  ],
};

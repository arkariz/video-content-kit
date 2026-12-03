// Bab A (s01-s08) produksi ulang gaya sinema (keputusan kreator 2026-12-03 "C", 04-rencana-sinema.md).
// Subjek dan klaim sama dengan bab1.tsx; yang baru: palet per adegan (Palet), kamera berkunci berlapis (Lapis),
// bingkai depan gelap, sumber cahaya besar, callout, dan akting. Semua waktu dari kata (word()).
import React from "react";
import { Easing } from "remotion";
import { Bingkai, Callout, Debu, Frame, Lapis, Orang, Pill, R, SinarBesar, clamp, mix, pop, seg, shot, useShot } from "@r3";
import type { KunciKamera, ShotOpts } from "@r3";
import type { V2 } from "@r3/art";
import { Eritrosit, SelMuda } from "./biologi";
import { Alas, Angka, Buku, Butiran, Hemoglobin, KantongParu, Perakit, PitaDNA, Protagonis, Protein, RuangInti, SelBukuSekolah, SeratOtot, TulangUtuh, kotak } from "./aset";
import { Dalam, Lorong, Panggung, Sumsum, Sunyi, Teras, Pulau } from "./latar";
import { Peta, titikPeta } from "./peta";
import { Keping, PutihMuda } from "./penghuni";
import { Cahaya, HeroLontar, Organ, Palet, W } from "./sinema";
import type { PaletLangit } from "./sinema";
import { gumpal } from "./dunia";
import { kata } from "./bab1";

/* ---------------- palet bab A ---------------- */
type P = PaletLangit;
/** plasma di dalam pembuluh: merah anggur dengan inti mawar pucat */
const ANGGUR: P = { stops: ["#fff0e4", "#ffb48c", "#f0605a", "#a8203e", "#5a0c30", "#2a0620", "#0e0210"], sinar: "#ffc8a0", gelap: ["#2a0618", "#3a0820", "#12020c"] };
/** bagian dalam sel: mawar ke plum */
const MAWAR: P = { stops: ["#fff2f0", "#ffc0b0", "#e86a80", "#9a2a5e", "#4e1048", "#22082e", "#0a0418"], sinar: "#ffd0c8", gelap: ["#2a0a30", "#341038", "#100414"] };
/** ruang gelap plum */
const PLUM: P = { stops: ["#f4e4ff", "#c8a0f0", "#8a5ab8", "#4e2a7a", "#2a1450", "#160a32", "#06030f"], sinar: "#e8d0ff", gelap: ["#140a2a", "#1a0c34", "#06030f"] };
/** pagi untuk peta rute */
const PAGI: P = { stops: ["#fffbe8", "#ffe2a0", "#ffa070", "#d8607a", "#7a3a8a", "#2e2266", "#0e0c32"], sinar: "#fff0c0", gelap: ["#1a1446", "#22184e", "#0a0828"] };
/** senja teras */
const SENJA: P = { stops: ["#fff4d8", "#ffc870", "#ff8a5a", "#d04a6a", "#7a2a72", "#34186a", "#120a3a"], sinar: "#ffe0a0", gelap: ["#1a0c40", "#200e48", "#0a0628"] };

const DINDING: [string, string, string] = ["#1a0410", "#3e0a22", "#8a2040"];
const SEL_GELAP: [string, string, string] = ["#14031c", "#330a36", "#7a2456"];
const k = (opts: ShotOpts, kamera: KunciKamera[]) => ({ paralaks: true, ...opts, kamera });

/* ---------------- s01: kamu di sore hari; callout ke aliran darah, sel protagonis tanpa inti ---------------- */
const S01: React.FC = () => {
  const { t, word, label, cam } = useShot();
  const ox = kata(word, "oxygen", 2), cells = kata(word, "cells", 3), mis = kata(word, "missing", 4.2);
  const S: V2 = [1650, 170];
  const manik = Array.from({ length: 16 }, (_, i) => { // udara masuk lewat napas (hanya arah gerak udara)
    const u = (t * 0.32 + R(i, 1)) % 1, x = mix(1500 + R(i, 2) * 500, 860, u), y = mix(220 + R(i, 3) * 420, 420, u) + Math.sin(t * 2 + i) * 14;
    return <Butiran key={i} x={x} y={y} r={9} o={Math.min(1, u * 5) * (1 - seg(u, 0.85, 1)) * seg(t, ox - 1.2, ox - 0.2)} />;
  });
  return (
    <Frame vignette={0.3}>
      <defs><linearGradient id="t7sore" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb04a" /><stop offset="0.5" stopColor="#ff6a55" /><stop offset="1" stopColor="#9a2c6a" /></linearGradient></defs>
      <Lapis cam={cam} d={0.25}>
        <rect x={-2000} y={-1500} width={6000} height={4000} fill="url(#t7sore)" />
        <SinarBesar x={S[0]} y={S[1]} rx={330} ry={290} t={t} rot={-24} />
        <Debu t={t} x={S[0]} y={S[1]} n={45} arah={165} sebar={70} jauh={1700} />
      </Lapis>
      <Lapis cam={cam} d={0.6}>
        <path d="M-1200 760Q-200 560 700 700T2400 640L3200 1600H-1200Z" fill="#d0507a" />
        <path d="M-1200 860Q300 700 1100 820T3100 780L3200 1600H-1200Z" fill="#a83a6e" />
      </Lapis>
      <Lapis cam={cam} d={1}>
        <path d="M-1400 900Q400 860 1200 900T3300 890L3300 1800H-1400Z" fill="#6a2160" />
        <Orang x={830} y={905} s={1.05} t={t} muncul={seg(t, 0, 1.2)} seed={4} lihat={mix(0.4, -0.2, seg(t, cells - 0.3, cells + 0.3))}
          aksi={[{ at: ox - 0.5, pose: "pinggang" }, { at: mis - 0.4, pose: "bahu" }]} ekspresi={t > mis + 0.2 ? "kaget" : "netral"} />
        {manik}
        <Callout p={seg(t, cells - 0.1, cells + 1.1)} titik={[905, 600]} pusat={[1380, 500]} r={210} warna="#ffcf4a" isi="#3a0614">
          {Array.from({ length: 6 }, (_, i) => { const x = ((t * 110 + i * 150) % 900) - 450, y = (i % 2 ? -88 : 80) + Math.sin(t + i) * 8;
            return <Eritrosit key={i} x={x} y={y} r={56} S={[260, -260]} tilt={0.2 + (i % 3) * 0.12} rot={i * 40} t={t} seed={i} />; })}
          <Protagonis x={0} y={0} r={92} S={[260, -260]} t={t} tilt={0.12} rot={-8} />
          <SelBukuSekolah x={0} y={0} r={98} p={seg(t, mis - 0.4, mis + 0.2)} />
          {t > mis && <Cahaya x={0} y={0} r={60 + Math.sin((t - mis) * 7) * 6} c="#fff3a0" o={0.5 * seg(t, mis, mis + 0.3)} />}
        </Callout>
      </Lapis>
      <Lapis cam={cam} d={1.18}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="daun" warna={["#2a0626", "#4a0f3a", "#7a2456"]} tebal={200} blur={7} seed={3} /></Lapis>
      <Lapis cam={cam} d={1}>
        <Pill x={1230} y={300} text="OXYGEN" p={label("OXYGEN")} bg="#2c8c86" ptr="none" size={44} />
        <Pill x={1380} y={785} text="MISSING" p={label("MISSING")} bg="#d8322b" ptr="up" size={44} />
      </Lapis>
    </Frame>
  );
};

/* ---------------- s02: kilas balik ke sumsum, kamera mengikuti inti yang dibuang ---------------- */
const S02: React.FC = () => {
  const { t, word, vertical, cam } = useShot(); const c = kata(word, "control", 1.4); const S: V2 = [955, 300];
  const e = seg(t, 0.25, c + 1.6, Easing.inOut(Easing.cubic)); const x = 1190, y = 520, r = 285;
  return (
    <Frame vignette={0.45}>
      <Lapis cam={cam} d={1}>
        <Sumsum S={S} t={t} kosong={[[x, y, r * 1.1], [660, 720, 220]]} vertical={vertical}>
          <Pulau x={250} y={330} r={132} S={S} t={t} />
          <HeroLontar x={x} y={y} r={r} ix={mix(x - r * 0.62, 660, e)} iy={mix(y + r * 0.22, 730, e)} S={S} t={t} />
          <g transform={`translate(${x} ${y})`}><path d={`M${r * 0.06} ${r * 0.95}A${r * 0.98} ${r * 0.93} 0 0 0 ${r * 0.98} ${r * 0.06}L${r * 0.9} ${r * 0.08}A${r * 0.9} ${r * 0.85} 0 0 1 ${r * 0.04} ${r * 0.86}Z`} fill="#ffe24a" /></g>
        </Sumsum>
      </Lapis>
      <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "kanan"]} jenis="sel" warna={SEL_GELAP} tebal={200} blur={8} seed={21} /></Lapis>
    </Frame>
  );
};

/* ---------------- s03: sendiri di ruang gelap, lalu jatuh ke dalam tulang ---------------- */
const S03a: React.FC = () => {
  const { t, dur, cam } = useShot(); const S: V2 = [960, 170]; const p = seg(t, 0, dur + 0.5);
  return (
    <Palet p={PLUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={0.5}><Sunyi S={S} t={t}>{[[190, 420, 74], [330, 790, 52], [1650, 360, 66], [1780, 720, 90], [1500, 850, 44]].map(([x, y, r], i) => <g key={i} opacity={0.35}><SelMuda x={x} y={y + Math.sin(t * 0.8 + i) * 12} r={r} tahap={i % 2 ? 2 : 0} S={S} t={t} seed={i * 7 + 3} /></g>)}</Sunyi></Lapis>
        <Lapis cam={cam} d={1}>
          <ellipse cx={1050} cy={866} rx={250} ry={34} fill="#08021e" opacity={0.5} />
          <g opacity={1 - p * 0.8} transform={`translate(${mix(0, -330, p)} ${mix(0, 190, p)}) rotate(${-p * 40} 520 640)`}>
            <Organ d={gumpal(520, 640, 106, 100, 57, 0.05, 10, t)} x={520} y={640} r={106} w={["#46020f", "#a8081f", "#ea2430", "#ff8a3c"]} S={S} />
            <Organ d={gumpal(523, 642, 78, 75, 63, 0.05, 10, t)} x={523} y={642} r={80} w={W.inti} S={S} />
          </g>
          <Protagonis x={1050} y={520} r={235} S={S} t={t} tilt={mix(0.22, 0.4, p)} rot={mix(-16, 6, p)} />
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="sel" warna={["#06030f", "#160a32", "#3a2468"]} tebal={190} blur={9} seed={31} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S03b: React.FC = () => {
  const { t, cam } = useShot(); const S: V2 = [960, 480];
  return (
    <Palet p={PLUM}>
      <Frame vignette={0.6}>
        <Lapis cam={cam} d={0.3}><rect x={-2000} y={-1500} width={6000} height={4000} fill="#2a1650" /><Cahaya x={960} y={380} r={1100} c="#8a5ab8" o={0.75} /><Cahaya x={960} y={360} r={560} c="#d88ab0" o={0.45} /><Debu t={t} x={960} y={-200} n={40} arah={90} sebar={50} warna="#d8c8ff" /></Lapis>
        <Lapis cam={cam} d={0.7}><Cahaya x={960} y={400} r={520} c="#ff9a6a" o={0.32} /></Lapis>
        <Lapis cam={cam} d={1}><TulangUtuh x={960} y={760} s={1.25} S={S} buka={1}><Cahaya x={-10} y={-330} r={190} c="#ff3050" o={0.75} /></TulangUtuh></Lapis>
        <Lapis cam={cam} d={1.15}><Debu t={t} x={960} y={480} n={30} arah={100} sebar={160} jauh={900} warna="#ffd0e0" /></Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="gumpal" warna={["#06020e", "#120626", "#2a1248"]} tebal={230} blur={9} seed={33} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* ---------------- s04: inti sebagai ruang kendali, DNA, protein, salinan ---------------- */
const S04a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1100, 380]; const n = kata(word, "nucleus", 1.6), d = kata(word, "DNA", 4.4), pr = kata(word, "proteins", 7.4);
  const buka = seg(t, n + 0.6, d), geser = seg(t, d - 0.6, d + 0.5);
  const x = mix(960, 640, geser), y = 520, r = mix(300, 360, seg(t, 0, n + 0.5));
  return (
    <Palet p={MAWAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Dalam S={S} t={t} w={W.magenta}>
            <RuangInti x={x} y={y} r={r} S={S} t={t} nyala={seg(t, n - 0.2, n + 0.4)} />
            {t < d - 0.2 ? <Buku x={x} y={y + 20} s={130} S={S} t={t} buka={buka * 0.4} /> : <g><Buku x={x} y={y + 90} s={120} S={S} t={t} buka={seg(t, d - 0.2, d + 0.5)} /><PitaDNA x={x - 200} y={y - 90} panjang={400} amp={46} t={t} p={seg(t, d, d + 1)} rot={-6} /></g>}
            {geser > 0 && <g opacity={geser}>
              <Organ d={kotak(1120, 760, 640, 70, 34)} x={1440} y={795} r={80} w={W.nila} S={S} terang />
              {[[1210, 690, 62, 0], [1370, 700, 54, 1], [1530, 680, 66, 2], [1670, 705, 48, 3]].map(([a, b, s, j], i) => <Protein key={i} x={a} y={b} s={s} jenis={j} S={S} t={t} p={pop(t, pr - 0.4 + i * 0.28, 0.35)} />)}
              <Perakit x={1360} y={420} s={92} S={S} t={t} /><Perakit x={1620} y={330} s={74} S={S} t={t} />
            </g>}
          </Dalam>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah", "kanan"]} jenis="sel" warna={["#100414", "#2a0a30", "#6a2050"]} tebal={180} blur={8} seed={41} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S04b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1200, 400]; const c = kata(word, "Copies", 0.2);
  return (
    <Palet p={MAWAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Dalam S={S} t={t}>
            <RuangInti x={420} y={500} r={330} S={S} t={t}><Buku x={420} y={540} s={120} S={S} t={t} buka={1} /></RuangInti>
            {[0, 1, 2, 3].map((i) => { const p = clamp((t - c - i * 0.55) / 1.8); if (p <= 0) return null; const x = mix(640, 1330 + i * 120, p), y = mix(500, 330 + (i % 3) * 210, p) - Math.sin(p * 3.14) * 130;
              return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 3 + i) * 12})`}><path d={kotak(-62, -26, 124, 52, 20)} fill="#e8dcff" /><path d={kotak(-46, -12, 70, 8, 4)} fill="#7a62c8" /><path d={kotak(-46, 6, 92, 8, 4)} fill="#7a62c8" /></g>; })}
            {[[1360, 300, 96], [1560, 590, 112], [1250, 740, 84]].map(([a, b, s], i) => <Perakit key={i} x={a} y={b} s={s} S={S} t={t} kerja={seg(t, c + 1 + i * 0.4, c + 1.5 + i * 0.4)} />)}
            {[[1560, 300, 52, 0], [1760, 560, 48, 2], [1450, 810, 44, 3]].map(([a, b, s, j], i) => <Protein key={i} x={a} y={b} s={s} jenis={j} S={S} t={t} p={pop(t, c + 2 + i * 0.45, 0.35)} />)}
          </Dalam>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "kanan"]} jenis="sel" warna={["#100414", "#2a0a30", "#6a2050"]} tebal={170} blur={8} seed={43} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* ---------------- s05: kurir berbulan-bulan tanpa inti; paru ke otot ---------------- */
const Pasak: React.FC<{ t: number; p: number }> = ({ t, p }) => <g>{Array.from({ length: 22 }, (_, i) => { const on = i / 22 < p, x = 80 + i * 87, y = 830 + Math.sin(i * 0.5) * 18; return <g key={i}><path d={kotak(x, y - 60, 22, 62, 11)} fill={on ? "#ffd23f" : "#5a1a3a"} />{on && <circle cx={x + 11} cy={y - 60} r={26 + Math.sin(t * 4 + i) * 3} fill="#ffe24a" opacity={0.2} />}</g>; })}</g>;
const S05a: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const S: V2 = [1750, 300]; const b = kata(word, "brain", 1), m = kata(word, "months", 4.4);
  const px = mix(560, 1250, seg(t, 0, dur + 0.5));
  return (
    <Palet p={ANGGUR}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={0.9} sel={false}>
            <SinarBesar x={S[0]} y={S[1]} rx={200} ry={260} t={t} rot={0} o={0.8} warna={["#ffe2cc", "#ffb08a", "#e0504e"]} />
            <Pasak t={t} p={seg(t, m - 2.4, dur)} />
            <Protagonis x={px} y={500} r={235} S={S} t={t} tilt={0.2} />
            {t > b && <SelBukuSekolah x={px} y={500} r={235} p={(1 - seg(t, b + 1.2, b + 2)) * seg(t, b, b + 0.3)} />}
          </Lorong>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={DINDING} tebal={170} blur={8} seed={51} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S05b: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const S: V2 = [960, 300]; const o = kata(word, "oxygen", 1.6), r = kata(word, "rest", 3.4), co = kata(word, "carbon", 4.8);
  const px = mix(mix(560, 1330, seg(t, o + 0.6, r + 0.8)), 780, seg(t, co, dur + 0.3)), py = 500 + Math.sin(seg(t, o, dur) * 6.28) * 60;
  return (
    <Palet p={ANGGUR}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={0.6} sel={false}>
            <KantongParu x={200} y={420} r={290} S={S} t={t} /><KantongParu x={430} y={120} r={160} S={S} t={t} fase={2} />
            <SeratOtot y={300} h={190} S={S} t={t} x0={1470} /><SeratOtot y={560} h={220} S={S} t={t + 0.7} x0={1520} /><SeratOtot y={830} h={190} S={S} t={t + 1.4} x0={1470} />
            {Array.from({ length: 9 }, (_, i) => { const masuk = seg(t, o - 0.3 + i * 0.07, o + 0.5 + i * 0.07), keluar = seg(t, r + 0.2 + i * 0.07, r + 1 + i * 0.07);
              const x = keluar > 0 ? mix(px + Math.cos(i * 0.7) * 130, 1580 + R(i, 3) * 200, keluar) : mix(330 + R(i, 4) * 120, px + Math.cos(i * 0.7) * 130, masuk), y = keluar > 0 ? mix(py + Math.sin(i * 0.7) * 100, 360 + R(i, 5) * 400, keluar) : mix(300 + R(i, 6) * 250, py + Math.sin(i * 0.7) * 100, masuk);
              return <Butiran key={i} x={x} y={y} r={17} o={masuk} />; })}
            <Protagonis x={px} y={py} r={150} S={S} t={t} />
            <Callout p={seg(t, co - 0.2, co + 1)} titik={[px + 60, py - 40]} pusat={[1180, 230]} r={120} warna="#8f96bc" isi="#1a0a24">
              {Array.from({ length: 6 }, (_, i) => { const p = i < 2 ? 1 : seg(t, co + 0.3 + i * 0.12, co + 1 + i * 0.12); return <Butiran key={i} x={mix(140, Math.cos(i * 1.05) * 46, p)} y={mix(-30 + i * 14, Math.sin(i * 1.05) * 46, p)} r={16} co2 o={p} />; })}
            </Callout>
          </Lorong>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="sel" warna={DINDING} tebal={180} blur={8} seed={53} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* ---------------- s06: hemoglobin; ladang memadat saat kamera mundur; buku di rak ---------------- */
const MedanHb: React.FC<{ t: number; S: V2; n: number; p: number; isi: number }> = ({ t, S, n, p, isi }) => (
  <g>{Array.from({ length: n }, (_, i) => { const a = i * 2.4, q = 150 + Math.sqrt(i) * 128, kk = clamp(p * n - i); if (kk <= 0) return null; const x = 960 + Math.cos(a) * q * 1.35, y = 520 + Math.sin(a) * q * 0.72;
    return <g key={i} transform={`translate(${x} ${y}) scale(${Easing.out(Easing.back(1.6))(kk)}) translate(${-x} ${-y})`}><Hemoglobin x={x} y={y} s={Math.max(30, 76 - i * 1.4)} S={S} t={t} seed={i + 5} k={Math.min(0.5, i * 0.012)} isi={clamp(isi * (n + 8) - i) * 4} /></g>; })}</g>);
const S06a: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const S: V2 = [1180, 330]; const hb = kata(word, "hemoglobin", 1.7), g = kata(word, "grabs", 3.8), more = kata(word, "more", 5.2);
  return (
    <Palet p={ANGGUR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Dalam S={S} t={t} w={["#46020f", "#a8081f", "#d82430", "#ff8a3c"]}>
            <MedanHb t={t} S={S} n={46} p={mix(0.14, 1, seg(t, more - 0.2, dur))} isi={seg(t, more + 0.5, dur + 0.4)} />
            <Hemoglobin x={960} y={520} s={mix(120, 190, seg(t, 0, hb + 0.4, Easing.out(Easing.back(1.1))))} S={S} t={t} seed={2} isi={seg(t, g - 0.2, g + 0.7) * 1.2} />
          </Dalam>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="sel" warna={DINDING} tebal={170} blur={9} seed={61} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S06b: React.FC = () => {
  const { t, cam } = useShot(); const S: V2 = [960, 240]; const masuk = seg(t, 0, 1, Easing.out(Easing.back(1.2)));
  return (
    <Palet p={MAWAR}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={790}>
            <Alas x={600} y={690} w={470} S={S} t={t} />
            <g transform={`translate(0 ${(1 - masuk) * -300})`}><Buku x={600} y={520} s={190} S={S} t={t} /></g>
            <Protagonis x={1300} y={540} r={240} S={S} t={t} tilt={0.18} />
            {Array.from({ length: 12 }, (_, i) => <Hemoglobin key={i} x={1190 + (i % 4) * 74 + (Math.floor(i / 4) % 2) * 20} y={480 + Math.floor(i / 4) * 62} s={26} S={S} t={t} seed={i} isi={4} />)}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="gumpal" warna={["#100414", "#2a0a30", "#6a2050"]} tebal={170} blur={8} seed={63} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* ---------------- s07: peta rute pagi, kamera mengunjungi tiap tempat ---------------- */
const HangatPagi: React.FC = () => (
  <g><defs><radialGradient id="pagiHangat" cx="0.12" cy="0" r="1.1"><stop offset="0" stopColor="#ffe6b0" stopOpacity={0.75} /><stop offset="0.45" stopColor="#ffb48a" stopOpacity={0.35} /><stop offset="1" stopColor="#ff9a80" stopOpacity={0} /></radialGradient></defs>
    <rect x={-1200} y={-900} width={4320} height={2880} fill="url(#pagiHangat)" style={{ mixBlendMode: "screen" }} /></g>);
const S07a: React.FC = () => {
  const { t, word, cam } = useShot(); const m = kata(word, "marrow", 3), l = kata(word, "lungs", 4.8), ot = kata(word, "muscle", 5.8), sp = kata(word, "spleen", 8.2);
  const nyala = [seg(t, m - 0.2, m + 0.2), seg(t, l - 0.2, l + 0.2), seg(t, ot - 0.2, ot + 0.2), seg(t, sp - 0.2, sp + 0.2)];
  const pos = t < m ? 0 : t < l ? mix(0, 0.25, seg(t, m, l)) : t < ot ? mix(0.25, 0.5, seg(t, l, ot)) : mix(0.5, 0.75, seg(t, ot, sp));
  return (
    <Palet p={PAGI}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={1}><Peta t={t} nyala={nyala} pos={pos} hari={0} sorotHari={0} /><HangatPagi /></Lapis>
        <Lapis cam={cam} d={0.5}><SinarBesar x={180} y={-60} rx={300} ry={240} t={t} rot={20} warna={["#fffdf0", "#ffe8a0", "#ffa060"]} o={0.9} /></Lapis>
        <Lapis cam={cam} d={1.25}><Bingkai t={t} sisi={["bawah", "kanan"]} jenis="daun" warna={["#120a2a", "#24164a", "#4a2a6a"]} tebal={170} blur={7} seed={71} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S07b: React.FC = () => {
  const { t, word, cam } = useShot(); const h = kata(word, "hundred", 3);
  const p = seg(t, 0.4, h + 0.6);
  return (
    <Palet p={PAGI}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={1}><Peta t={t} nyala={[1, 1, 1, 1]} pos={(0.75 + t * 0.12) % 1} hari={p} sorotHari={1} /><HangatPagi /></Lapis>
        <Lapis cam={cam} d={0.5}><SinarBesar x={180} y={-60} rx={300} ry={240} t={t} rot={20} warna={["#fffdf0", "#ffe8a0", "#ffa060"]} o={0.9} /></Lapis>
        <Lapis cam={cam} d={1.25}><Bingkai t={t} sisi={["bawah", "kanan"]} jenis="daun" warna={["#120a2a", "#24164a", "#4a2a6a"]} tebal={170} blur={7} seed={71} /></Lapis>
        <Lapis cam={cam} d={1}>{t > h - 0.3 && <g><Angka x={960} y={575} teks={`~${Math.round(p * 120)}`} s={150} p={pop(t, h - 0.3, 0.3)} c="#ffe24a" /><Angka x={960} y={650} teks="DAYS" s={56} p={pop(t, h - 0.2, 0.3)} /></g>}</Lapis>
      </Frame>
    </Palet>
  );
};

/* ---------------- s08: teras senja, jumlah, penggaris ---------------- */
const S08a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 250]; const rare = kata(word, "rare", 2.4);
  return (
    <Palet p={SENJA}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={1}>
          <Teras S={S} t={t}>
            <SinarBesar x={S[0]} y={S[1] - 60} rx={260} ry={200} t={t} rot={0} o={0.85} />
            {Array.from({ length: 15 }, (_, i) => { const x = 130 + (i % 5) * 320 + R(i, 3) * 90, y = 480 + Math.floor(i / 5) * 160 + R(i, 4) * 40, r = 66 + R(i, 5) * 30; if (i === 8) return null;
              return i % 4 === 3 ? <PutihMuda key={i} x={x} y={y} r={r * 0.8} S={S} t={t} seed={i + 4} k={0.14} /> : i % 4 === 1 ? <Keping key={i} x={x} y={y} r={r * 0.42} S={S} t={t} seed={i} k={0.1} /> : <SelMuda key={i} x={x} y={y} r={r} tahap={0} S={S} t={t} seed={i * 3 + 2} />; })}
            <Protagonis x={1120} y={650 - seg(t, rare - 0.3, rare + 0.5, Easing.out(Easing.back(1.4))) * 130} r={mix(95, 150, seg(t, rare - 0.3, rare + 0.5))} S={S} t={t} />
          </Teras>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="daun" warna={["#120826", "#24124a", "#4a2470"]} tebal={190} blur={8} seed={81} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S08b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 200]; const tril = kata(word, "trillion", 1.8), e = kata(word, "eighty", 3.6);
  const p = seg(t, 0.3, e + 0.5);
  return (
    <Palet p={SENJA}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Teras S={S} t={t}>
            {Array.from({ length: 100 }, (_, i) => { const kol = i % 10, bar = Math.floor(i / 10), x = 520 + kol * 98 - bar * 6, y = 330 + bar * 62, merah = i < 84, kk = pop(t, 0.2 + (i / 100) * 1.4, 0.3), nyala = merah && i / 84 <= p;
              return <g key={i} transform={`translate(${x} ${y}) scale(${kk})`}><ellipse cx={4} cy={22} rx={34} ry={10} fill="#0a0426" opacity={0.4} />{merah ? <g opacity={nyala ? 1 : 0.45}><ellipse rx={36} ry={27} fill="#a8081f" /><ellipse cx={3} cy={-3} rx={31} ry={22} fill="#ea2430" /><ellipse rx={15} ry={10} fill="#a8081f" opacity={0.7} /></g> : <g opacity={0.85}><ellipse rx={32} ry={27} fill={["#6e2ca8", "#12827c", "#9a7ac8"][i % 3]} /><circle r={11} fill="#c8b0ff" opacity={0.8} /></g>}</g>; })}
          </Teras>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="daun" warna={["#120826", "#24124a", "#4a2470"]} tebal={170} blur={8} seed={83} /></Lapis>
        <Lapis cam={cam} d={1}>
          {t > tril - 0.3 && <g><Angka x={230} y={480} teks="25T" s={140} p={pop(t, tril - 0.3, 0.3)} /><Angka x={230} y={550} teks="RED CELLS" s={44} /></g>}
          {t > e - 0.5 && <g><Angka x={1700} y={570} teks={`${Math.round(p * 84)}%`} s={150} p={pop(t, e - 0.5, 0.3)} c="#ffe24a" /><Angka x={1700} y={640} teks="OF YOUR CELLS" s={42} /></g>}
        </Lapis>
      </Frame>
    </Palet>
  );
};
const S08c: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 200]; const h = kata(word, "hundred", 2.6);
  const n = Math.floor(seg(t, 0.3, h + 1.8) * 130);
  return (
    <Palet p={SENJA}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={820}>
            <Organ d={kotak(150, 640, 1620, 120, 24)} x={960} y={700} r={90} w={["#2a1454", "#4a2c7c", "#7a56a8", "#d8b0d8"]} S={S} terang />
            {Array.from({ length: 51 }, (_, i) => <path key={i} d={kotak(190 + i * 30.8, 690, 5, i % 10 === 0 ? 56 : i % 5 === 0 ? 40 : 24, 2)} fill="#f2e4ff" opacity={0.8} />)}
            {Array.from({ length: n }, (_, i) => { const x = 192 + i * 11.85, y = 612 - Math.max(0, 1 - clamp((t - 0.3 - (i / 130) * (h + 1.5)) / 0.25)) * 120; return <g key={i}><ellipse cx={x} cy={y} rx={6.4} ry={27} fill="#a8081f" /><ellipse cx={x + 1.4} cy={y - 3} rx={4.6} ry={22} fill="#ea2430" /></g>; })}
            <path d={kotak(190, 790, 1540, 10, 5)} fill="#ffe24a" /><path d={kotak(190, 772, 8, 44, 4)} fill="#ffe24a" /><path d={kotak(1722, 772, 8, 44, 4)} fill="#ffe24a" />
            <Protagonis x={380} y={310} r={150} S={S} t={t} tilt={0.5} rot={-30} />
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas"]} jenis="daun" warna={["#120826", "#24124a", "#4a2470"]} tebal={160} blur={8} seed={85} /></Lapis>
      </Frame>
    </Palet>
  );
};

const [mx, my] = titikPeta(0), [lx, ly] = titikPeta(0.25), [ox_, oy] = titikPeta(0.5), [sx, sy] = titikPeta(0.75);
export const babA = {
  s01: [shot(S01, k({ labels: "own" }, [{ at: 0, x: 840, y: 480, z: 2.3 }, { at: 2.4, x: 960, y: 540, z: 1 }, { at: "cells", z: 1 }, { at: "cells+1.2", x: 1080, y: 540, z: 1.2 }, { at: "akhir", x: 1100, y: 540, z: 1.24, e: "rata" }])), null],
  s02: [shot(S02, k({ labels: { "CONTROL CENTER": [660, 560], "THE 'BRAIN'": [660, 350, "none"], "DNA INSIDE": [345, 745, "none"] } }, [{ at: 0, x: 1150, y: 520, z: 1.3 }, { at: "control+1.4", x: 900, y: 560, z: 1.06 }, { at: "akhir", x: 880, y: 560, z: 1.04, e: "rata" }]))],
  s03: [
    shot(S03a, k({ labels: { "WHY?": [1050, 220] } }, [{ at: 0, x: 1000, y: 520, z: 1.35 }, { at: "akhir", x: 900, y: 540, z: 1.02 }])),
    shot(S03b, k({ labels: { "INSIDE YOUR BONES": [960, 150, "none"] }, from: [960, 540] }, [{ at: 0, x: 960, y: 560, z: 1 }, { at: "akhir", x: 952, y: 360, z: 3.1, e: "masuk" }])),
  ],
  s04: [
    shot(S04a, k({ from: [960, 540], labels: { NUCLEUS: [640, 150, "none"], DNA: [380, 300], PROTEINS: [1440, 560] } }, [{ at: 0, x: 960, y: 520, z: 1.3 }, { at: "nucleus", z: 1.05 }, { at: "DNA", x: 720, y: 500, z: 1.3 }, { at: "proteins", x: 1110, y: 580, z: 1.2 }, { at: "akhir", x: 1100, y: 560, z: 1.14, e: "rata" }])),
    null,
    shot(S04b, k({ labels: { COPIES: [1030, 270] } }, [{ at: 0, x: 700, y: 520, z: 1.2 }, { at: "Copies+2", x: 1200, y: 540, z: 1.08 }, { at: "akhir", x: 1240, y: 540, z: 1.05, e: "rata" }])),
  ],
  s05: [
    shot(S05a, k({}, [{ at: 0, x: 700, y: 540, z: 1.2 }, { at: "akhir", x: 1150, y: 540, z: 1.2, e: "rata" }])),
    shot(S05b, k({ from: [960, 540], labels: { COURIER: [560, 230, "none"], "CARBON DIOXIDE": [1180, 415, "up"] } }, [{ at: 0, x: 700, y: 520, z: 1.3 }, { at: "rest+0.8", x: 1220, y: 520, z: 1.3 }, { at: "carbon+0.6", x: 960, y: 520, z: 1.0 }])),
  ],
  s06: [
    shot(S06a, k({ labels: { HEMOGLOBIN: [960, 170, "none"] } }, [{ at: 0, x: 960, y: 520, z: 1.7 }, { at: "more", z: 1.5 }, { at: "akhir", z: 1.0 }])),
    null,
    shot(S06b, k({}, [{ at: 0, x: 960, y: 560, z: 1 }, { at: "akhir", x: 940, y: 560, z: 1.12 }])),
  ],
  s07: [
    shot(S07a, k({ labels: { MARROW: [mx, my - 200, "none"], SPLEEN: [sx + 260, 880, "none"] } }, [{ at: 0, x: 960, y: 540, z: 1.12 }, { at: "marrow", x: mx + 200, y: my, z: 1.45 }, { at: "lungs", x: lx, y: ly + 120, z: 1.4 }, { at: "muscle", x: ox_ - 200, y: oy, z: 1.4 }, { at: "spleen", x: sx, y: sy - 80, z: 1.4 }, { at: "spleen+2.4", x: 960, y: 540, z: 1.04 }])),
    null,
    shot(S07b, k({ labels: "own" }, [{ at: 0, x: 960, y: 560, z: 1.18 }, { at: "akhir", x: 960, y: 560, z: 1.0 }])),
  ],
  s08: [
    shot(S08a, k({ labels: { "RARE?": [1120, 300] } }, [{ at: 0, x: 960, y: 560, z: 1.0 }, { at: "rare+0.5", x: 1100, y: 500, z: 1.45 }])),
    shot(S08b, k({ labels: "own" }, [{ at: 0, x: 960, y: 600, z: 1.3 }, { at: "eighty", x: 960, y: 560, z: 1.0 }])),
    shot(S08c, k({ labels: { "100+": [960, 420, "none"], "1 MILLIMETER": [960, 860, "none"] } }, [{ at: 0, x: 600, y: 600, z: 1.45 }, { at: "hundred", x: 1320, y: 600, z: 1.45 }, { at: "millimeter", x: 960, y: 560, z: 1.0 }])),
  ],
};

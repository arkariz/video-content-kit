// Scene s01-s09: opening, pusat kendali, kurir, rute, jumlah, dan pintu masuk sumsum.
// Satu komponen per segmen (shot "hold" digabung ke shot sebelumnya). Waktu dari kata (word()).
import React from "react";
import { Easing } from "remotion";
import { R, clamp, mix, pop, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { cast } from "@r3";
import { DARAH, Eritrosit, SelMuda, TulangSpons, GADING } from "./biologi";
import { Alas, Angka, Buku, Butiran, Coret, Hemoglobin, KantongParu, Perakit, PitaDNA, Protagonis, Protein, RuangInti, SelBukuSekolah, SeratOtot, TulangUtuh, kotak } from "./aset";
import { Dalam, Layar, Lorong, Panggung, Pulau, Sumsum, Sunyi, Teras } from "./latar";
import { Peta } from "./peta";
import { Hamparan, Keping, Limfosit, PutihMuda } from "./penghuni";
import { Cahaya, HeroLontar, Langit, MakrofagKaya, Organ, W, Warna, pudar } from "./sinema";
import { bulat, gumpal, tirus } from "./dunia";

export const kata = (w: (k: string, n?: number) => number, k: string, d: number, n = 0) => { const v = w(k, n); return Number.isFinite(v) ? v : d; };

/* s01 */
const S01a: React.FC = () => {
  const { t, dur, word } = useShot(); const ox = kata(word, "oxygen", 1.4); const S: V2 = [1180, 420];
  return (
    <Layar t={t} dur={dur} z={[1.02, 1.1]} c={[760, 520]}>
      <Lorong S={S} t={t} arus={1.2}>
        <KantongParu x={130} y={150} r={250} S={S} t={t} /><KantongParu x={420} y={20} r={170} S={S} t={t} fase={1} />
        <SeratOtot y={1010} h={230} S={S} t={t} x0={1250} />
        {Array.from({ length: 16 }, (_, i) => { const u = (R(i, 3) + t * 0.34) % 1, muat = i < 8; const x = muat ? mix(230 + R(i, 4) * 260, 720, u) : mix(820 + R(i, 4) * 200, 1500 + R(i, 5) * 300, u), y = muat ? mix(270, 520 + R(i, 6) * 80, u) : mix(560, 960, u); return <Butiran key={i} x={x} y={y} r={13} o={seg(t, ox - 0.6, ox) * (1 - Math.abs(u - 0.5) * 0.9)} />; })}
        <Eritrosit x={330 + t * 40} y={650} r={105} tilt={0.5} rot={22} S={S} t={t} seed={4} />
        <Eritrosit x={1420 + t * 55} y={430} r={92} tilt={0.3} rot={-30} S={S} t={t} seed={8} />
        <Protagonis x={760 + t * 34} y={545 + Math.sin(t * 1.1) * 16} r={185} S={S} t={t} />
      </Lorong>
    </Layar>
  );
};
const S01b: React.FC = () => {
  const { t, dur, word } = useShot(); const m = kata(word, "missing", 1.6); const S: V2 = [1260, 380];
  const p = seg(t, 0, 1.3, Easing.out(Easing.cubic)), hantu = seg(t, 0.5, 1.2);
  return (
    <Layar t={t} dur={dur} z={[1, 1.06]}>
      <Lorong S={S} t={t * 0.6} arus={0.5} sel={false}>
        <g opacity={0.5}>{[[260, 330, 70], [1640, 700, 90], [1500, 260, 55], [330, 760, 62]].map(([x, y, r], i) => <Eritrosit key={i} x={x - p * 40 * (i % 2 ? -1 : 1)} y={y} r={r} tilt={0.4} rot={i * 50} S={S} t={t} seed={i + 2} />)}</g>
        <Protagonis x={960} y={540} r={mix(210, 330, p)} S={S} t={t} tilt={mix(0.3, 0.14, p)} rot={-8} />
        <SelBukuSekolah x={960} y={540} r={mix(220, 345, p)} p={hantu} />
        {t > m && <g><Cahaya x={960} y={540} r={170 + Math.sin((t - m) * 7) * 16} c="#fff3a0" o={0.5 * seg(t, m, m + 0.3)} /></g>}
      </Lorong>
    </Layar>
  );
};

/* s02: kilas balik ke sumsum, pusat kendali dibuang */
const S02: React.FC = () => {
  const { t, dur, word, vertical } = useShot(); const c = kata(word, "control", 1.4); const S: V2 = [955, 300];
  const e = seg(t, 0.25, c + 1.6, Easing.inOut(Easing.cubic)); const x = 1190, y = 520, r = 285;
  return (
    <Layar t={t} dur={dur} z={[1.08, 1.0]} c={[900, 560]}>
      <Sumsum S={S} t={t} kosong={[[x, y, r * 1.1], [660, 720, 220]]} vertical={vertical}>
        <Pulau x={250} y={330} r={132} S={S} t={t} />
        <HeroLontar x={x} y={y} r={r} ix={mix(x - r * 0.62, 660, e)} iy={mix(y + r * 0.22, 730, e)} S={S} t={t} />
        <g transform={`translate(${x} ${y})`}><path d={`M${r * 0.06} ${r * 0.95}A${r * 0.98} ${r * 0.93} 0 0 0 ${r * 0.98} ${r * 0.06}L${r * 0.9} ${r * 0.08}A${r * 0.9} ${r * 0.85} 0 0 1 ${r * 0.04} ${r * 0.86}Z`} fill="#ffe24a" /></g>
      </Sumsum>
    </Layar>
  );
};

/* s03 */
const S03a: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [960, 170]; const p = seg(t, 0, dur + 0.5);
  return (
    <Layar t={t} dur={dur} z={[1, 1.14]} c={[960, 540]}>
      <Panggung S={S} t={t} lantai={860}>
        {[[190, 420, 74], [330, 790, 52], [1650, 360, 66], [1780, 720, 90], [1500, 850, 44]].map(([x, y, r], i) => <g key={i} opacity={0.5}><SelMuda x={x} y={y + Math.sin(t * 0.8 + i) * 12} r={r} tahap={i % 2 ? 2 : 0} S={S} t={t} seed={i * 7 + 3} /></g>)}
        <ellipse cx={1050} cy={866} rx={250} ry={34} fill="#08021e" opacity={0.5} />
        <g opacity={1 - p * 0.75} transform={`translate(${mix(0, -230, p)} ${mix(0, 150, p)})`}>
          <Organ d={gumpal(520, 640, 106, 100, 57, 0.05, 10, t)} x={520} y={640} r={106} w={["#46020f", "#a8081f", "#ea2430", "#ff8a3c"]} S={S} />
          <Organ d={gumpal(523, 642, 78, 75, 63, 0.05, 10, t)} x={523} y={642} r={80} w={W.inti} S={S} />
        </g>
        <Protagonis x={1050} y={520} r={235} S={S} t={t} tilt={0.22} />
      </Panggung>
    </Layar>
  );
};
const S03b: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [960, 480]; const p = seg(t, 0, dur + 0.3, Easing.in(Easing.quad));
  return (
    <Layar t={t} dur={dur} v={0.6}>
      <Langit S={S} t={t} kuat={0.6} />
      <g transform={`translate(960 520) scale(${mix(0.8, 2.3, p)}) translate(-960 -520)`}>
        <TulangUtuh x={960} y={760} s={1.25} S={S} buka={1}><Cahaya x={-10} y={-330} r={190} c="#ff3050" o={0.75} /></TulangUtuh>
      </g>
      <g opacity={1 - seg(t, 0, 0.7)}><Protagonis x={960} y={mix(520, 640, p)} r={mix(235, 60, p)} S={S} t={t} /></g>
    </Layar>
  );
};

/* s04: nukleus sebagai pusat kendali, DNA, protein */
const S04a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1100, 380]; const n = kata(word, "nucleus", 1.6), d = kata(word, "DNA", 4.4), pr = kata(word, "proteins", 7.4);
  const buka = seg(t, n + 0.6, d), geser = seg(t, d - 0.6, d + 0.5);
  const x = mix(960, 640, geser), y = 520, r = mix(300, 360, seg(t, 0, n + 0.5));
  return (
    <Layar t={t} dur={dur} z={[1, 1.05]} c={[800, 520]}>
      <Dalam S={S} t={t}>
        <RuangInti x={x} y={y} r={r} S={S} t={t} nyala={seg(t, n - 0.2, n + 0.4)} />
        {t < d - 0.2 ? <Buku x={x} y={y + 20} s={130} S={S} t={t} buka={buka * 0.4} /> : <g><Buku x={x} y={y + 90} s={120} S={S} t={t} buka={seg(t, d - 0.2, d + 0.5)} /><PitaDNA x={x - 200} y={y - 90} panjang={400} amp={46} t={t} p={seg(t, d, d + 1)} rot={-6} /></g>}
        {geser > 0 && <g opacity={geser}>
          <Organ d={kotak(1120, 760, 640, 70, 34)} x={1440} y={795} r={80} w={W.nila} S={S} terang />
          {[[1210, 690, 62, 0], [1370, 700, 54, 1], [1530, 680, 66, 2], [1670, 705, 48, 3]].map(([a, b, s, j], i) => <Protein key={i} x={a} y={b} s={s} jenis={j} S={S} t={t} p={pop(t, pr - 0.4 + i * 0.28, 0.35)} />)}
          <Perakit x={1360} y={420} s={92} S={S} t={t} /><Perakit x={1620} y={330} s={74} S={S} t={t} />
        </g>}
      </Dalam>
    </Layar>
  );
};
const S04b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1200, 400]; const c = kata(word, "Copies", 0.2);
  return (
    <Layar t={t} dur={dur} pan={[-60, 0]}>
      <Dalam S={S} t={t}>
        <RuangInti x={420} y={500} r={330} S={S} t={t}><Buku x={420} y={540} s={120} S={S} t={t} buka={1} /></RuangInti>
        {[0, 1, 2, 3].map((i) => { const p = clamp((t - c - i * 0.55) / 1.8); if (p <= 0) return null; const x = mix(640, 1330 + i * 120, p), y = mix(500, 330 + (i % 3) * 210, p) - Math.sin(p * 3.14) * 130;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 3 + i) * 12})`}><path d={kotak(-62, -26, 124, 52, 20)} fill="#e8dcff" /><path d={kotak(-46, -12, 70, 8, 4)} fill="#7a62c8" /><path d={kotak(-46, 6, 92, 8, 4)} fill="#7a62c8" /></g>; })}
        {[[1360, 300, 96], [1560, 590, 112], [1250, 740, 84]].map(([a, b, s], i) => <Perakit key={i} x={a} y={b} s={s} S={S} t={t} kerja={seg(t, c + 1 + i * 0.4, c + 1.5 + i * 0.4)} />)}
        {[[1560, 300, 52, 0], [1760, 560, 48, 2], [1450, 810, 44, 3]].map(([a, b, s, j], i) => <Protein key={i} x={a} y={b} s={s} jenis={j} S={S} t={t} p={pop(t, c + 2 + i * 0.45, 0.35)} />)}
      </Dalam>
    </Layar>
  );
};

/* s05 */
const Pasak: React.FC<{ t: number; p: number }> = ({ t, p }) => <g>{Array.from({ length: 18 }, (_, i) => { const on = i / 18 < p, x = 220 + i * 87, y = 830 + Math.sin(i * 0.5) * 18; return <g key={i}><path d={kotak(x, y - 60, 22, 62, 11)} fill={on ? "#ffd23f" : "#4c347c"} />{on && <circle cx={x + 11} cy={y - 60} r={26 + Math.sin(t * 4 + i) * 3} fill="#ffe24a" opacity={0.2} />}</g>; })}</g>;
const S05a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1280, 380]; const b = kata(word, "brain", 1), m = kata(word, "months", 4.4);
  return (
    <Layar t={t} dur={dur} pan={[-40, 0]}>
      <Lorong S={S} t={t} arus={0.9} sel={false}>
        <Pasak t={t} p={seg(t, m - 2.4, dur)} />
        <Protagonis x={mix(560, 1150, seg(t, 0, dur + 0.5))} y={500} r={235} S={S} t={t} tilt={0.2} />
        {t > b && <SelBukuSekolah x={mix(560, 1150, seg(t, 0, dur + 0.5))} y={500} r={235} p={(1 - seg(t, b + 1.2, b + 2)) * seg(t, b, b + 0.3)} />}
      </Lorong>
    </Layar>
  );
};
const S05b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 300]; const o = kata(word, "oxygen", 1.6), r = kata(word, "rest", 3.4), co = kata(word, "carbon", 4.8);
  const px = mix(mix(560, 1330, seg(t, o + 0.6, r + 0.8)), 780, seg(t, co, dur + 0.3)), py = 500 + Math.sin(seg(t, o, dur) * 6.28) * 60;
  return (
    <Layar t={t} dur={dur}>
      <Lorong S={S} t={t} arus={0.6} sel={false}>
        <KantongParu x={200} y={420} r={290} S={S} t={t} /><KantongParu x={430} y={120} r={160} S={S} t={t} fase={2} />
        <SeratOtot y={300} h={190} S={S} t={t} x0={1470} /><SeratOtot y={560} h={220} S={S} t={t + 0.7} x0={1520} /><SeratOtot y={830} h={190} S={S} t={t + 1.4} x0={1470} />
        {Array.from({ length: 9 }, (_, i) => { const masuk = seg(t, o - 0.3 + i * 0.07, o + 0.5 + i * 0.07), keluar = seg(t, r + 0.2 + i * 0.07, r + 1 + i * 0.07);
          const x = keluar > 0 ? mix(px + Math.cos(i * 0.7) * 130, 1580 + R(i, 3) * 200, keluar) : mix(330 + R(i, 4) * 120, px + Math.cos(i * 0.7) * 130, masuk), y = keluar > 0 ? mix(py + Math.sin(i * 0.7) * 100, 360 + R(i, 5) * 400, keluar) : mix(300 + R(i, 6) * 250, py + Math.sin(i * 0.7) * 100, masuk);
          return <Butiran key={i} x={x} y={y} r={17} o={masuk} />; })}
        {Array.from({ length: 6 }, (_, i) => { const p = seg(t, co - 0.4 + i * 0.1, co + 0.4 + i * 0.1); return <Butiran key={i} x={mix(1560, px + Math.cos(i + 0.4) * 120, p)} y={mix(420 + i * 70, py + Math.sin(i + 0.4) * 90, p)} r={17} co2 o={p} />; })}
        <Protagonis x={px} y={py} r={150} S={S} t={t} />
      </Lorong>
    </Layar>
  );
};

/* s06: hemoglobin dan buku */
const MedanHb: React.FC<{ t: number; S: V2; n: number; p: number; isi: number }> = ({ t, S, n, p, isi }) => (
  <g>{Array.from({ length: n }, (_, i) => { const a = i * 2.4, q = 150 + Math.sqrt(i) * 128, k = clamp(p * n - i); if (k <= 0) return null; const x = 960 + Math.cos(a) * q * 1.35, y = 520 + Math.sin(a) * q * 0.72;
    return <g key={i} transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}><Hemoglobin x={x} y={y} s={Math.max(30, 76 - i * 1.4)} S={S} t={t} seed={i + 5} k={Math.min(0.5, i * 0.012)} isi={clamp(isi * (n + 8) - i) * 4} /></g>; })}</g>);
const S06a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1180, 330]; const hb = kata(word, "hemoglobin", 1.7), g = kata(word, "grabs", 3.8), more = kata(word, "more", 5.2);
  const z = seg(t, more - 0.2, more + 1.4);
  return (
    <Layar t={t} dur={dur} z={[1.06, 1]}>
      <Dalam S={S} t={t} w={["#46020f", "#a8081f", "#d82430", "#ff8a3c"]}>
        <MedanHb t={t} S={S} n={40} p={mix(0.14, 1, seg(t, more - 0.2, dur))} isi={seg(t, more + 0.5, dur + 0.4)} />
        <g transform={`translate(960 520) scale(${mix(1, 0.62, z)}) translate(-960 -520)`}><Hemoglobin x={960} y={520} s={mix(120, 215, seg(t, 0, hb + 0.4, Easing.out(Easing.back(1.1))))} S={S} t={t} seed={2} isi={seg(t, g - 0.2, g + 0.7) * 1.2} /></g>
      </Dalam>
    </Layar>
  );
};
const S06b: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [960, 240]; const masuk = seg(t, 0, 1, Easing.out(Easing.back(1.2)));
  return (
    <Layar t={t} dur={dur} z={[1, 1.07]} c={[960, 600]}>
      <Panggung S={S} t={t} lantai={790}>
        <Alas x={600} y={690} w={470} S={S} t={t} />
        <g transform={`translate(0 ${(1 - masuk) * -300})`}><Buku x={600} y={520} s={190} S={S} t={t} /></g>
        <Protagonis x={1300} y={540} r={240} S={S} t={t} tilt={0.18} />
        {Array.from({ length: 12 }, (_, i) => <Hemoglobin key={i} x={1190 + (i % 4) * 74 + (Math.floor(i / 4) % 2) * 20} y={480 + Math.floor(i / 4) * 62} s={26} S={S} t={t} seed={i} isi={4} />)}
      </Panggung>
    </Layar>
  );
};

/* s07: peta rute */
const S07a: React.FC = () => {
  const { t, dur, word } = useShot(); const m = kata(word, "marrow", 3), l = kata(word, "lungs", 4.8), ot = kata(word, "muscle", 5.8), sp = kata(word, "spleen", 8.2);
  const nyala = [seg(t, m - 0.2, m + 0.2), seg(t, l - 0.2, l + 0.2), seg(t, ot - 0.2, ot + 0.2), seg(t, sp - 0.2, sp + 0.2)];
  const pos = t < m ? 0 : t < l ? mix(0, 0.25, seg(t, m, l)) : t < ot ? mix(0.25, 0.5, seg(t, l, ot)) : mix(0.5, 0.75, seg(t, ot, sp));
  return <Layar t={t} dur={dur} z={[1.12, 1]} c={[960, 560]}><Peta t={t} nyala={nyala} pos={pos} hari={0} sorotHari={0} /></Layar>;
};
const S07b: React.FC = () => {
  const { t, dur, word } = useShot(); const h = kata(word, "hundred", 3);
  const p = seg(t, 0.4, h + 0.6);
  return <Layar t={t} dur={dur} z={[1, 1.04]}><Peta t={t} nyala={[1, 1, 1, 1]} pos={(0.75 + t * 0.12) % 1} hari={p} sorotHari={1} />{t > h - 0.3 && <g><Angka x={960} y={575} teks={`~${Math.round(p * 120)}`} s={150} p={pop(t, h - 0.3, 0.3)} c="#ffe24a" /><Angka x={960} y={650} teks="days" s={56} p={pop(t, h - 0.2, 0.3)} /></g>}</Layar>;
};

/* s08: jumlah dan ukuran */
const S08a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 250]; const rare = kata(word, "rare", 2.4);
  return (
    <Layar t={t} dur={dur} z={[1, 1.06]}>
      <Teras S={S} t={t}>
        {Array.from({ length: 15 }, (_, i) => { const x = 130 + (i % 5) * 320 + R(i, 3) * 90, y = 480 + Math.floor(i / 5) * 160 + R(i, 4) * 40, r = 66 + R(i, 5) * 30; if (i === 8) return null;
          return i % 4 === 3 ? <PutihMuda key={i} x={x} y={y} r={r * 0.8} S={S} t={t} seed={i + 4} k={0.14} /> : i % 4 === 1 ? <Keping key={i} x={x} y={y} r={r * 0.42} S={S} t={t} seed={i} k={0.1} /> : <SelMuda key={i} x={x} y={y} r={r} tahap={0} S={S} t={t} seed={i * 3 + 2} />; })}
        <Protagonis x={1120} y={650 - seg(t, rare - 0.3, rare + 0.5) * 130} r={mix(95, 150, seg(t, rare - 0.3, rare + 0.5))} S={S} t={t} />
      </Teras>
    </Layar>
  );
};
const S08b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 200]; const tril = kata(word, "trillion", 1.8), e = kata(word, "eighty", 3.6);
  const p = seg(t, 0.3, e + 0.5);
  return (
    <Layar t={t} dur={dur} z={[1.04, 1]}>
      <Teras S={S} t={t}>
        {Array.from({ length: 100 }, (_, i) => { const kol = i % 10, bar = Math.floor(i / 10), x = 520 + kol * 98 - bar * 6, y = 330 + bar * 62, merah = i < 84, k = pop(t, 0.2 + (i / 100) * 1.4, 0.3), nyala = merah && i / 84 <= p;
          return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><ellipse cx={4} cy={22} rx={34} ry={10} fill="#0a0426" opacity={0.4} />{merah ? <g opacity={nyala ? 1 : 0.45}><ellipse rx={36} ry={27} fill="#a8081f" /><ellipse cx={3} cy={-3} rx={31} ry={22} fill="#ea2430" /><ellipse rx={15} ry={10} fill="#a8081f" opacity={0.7} /></g> : <g opacity={0.85}><ellipse rx={32} ry={27} fill={["#6e2ca8", "#12827c", "#9a7ac8"][i % 3]} /><circle r={11} fill="#c8b0ff" opacity={0.8} /></g>}</g>; })}
        {t > tril - 0.3 && <Angka x={230} y={480} teks="25T" s={140} p={pop(t, tril - 0.3, 0.3)} />}
        {t > e - 0.5 && <Angka x={1700} y={570} teks={`${Math.round(p * 84)}%`} s={150} p={pop(t, e - 0.5, 0.3)} c="#ffe24a" />}
        {t > tril - 0.3 && <Angka x={230} y={550} teks="red cells" s={44} />}
        {t > e - 0.5 && <Angka x={1700} y={640} teks="of your cells" s={42} />}
      </Teras>
    </Layar>
  );
};
const S08c: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 200]; const h = kata(word, "hundred", 2.6);
  const n = Math.floor(seg(t, 0.3, h + 1.8) * 130);
  return (
    <Layar t={t} dur={dur} pan={[-30, 0]}>
      <Panggung S={S} t={t} lantai={820}>
        <Organ d={kotak(150, 640, 1620, 120, 24)} x={960} y={700} r={90} w={["#2a1454", "#4a2c7c", "#7a56a8", "#d8b0d8"]} S={S} terang />
        {Array.from({ length: 51 }, (_, i) => <path key={i} d={kotak(190 + i * 30.8, 690, 5, i % 10 === 0 ? 56 : i % 5 === 0 ? 40 : 24, 2)} fill="#f2e4ff" opacity={0.8} />)}
        {Array.from({ length: n }, (_, i) => { const x = 192 + i * 11.85, y = 612 - Math.max(0, 1 - clamp((t - 0.3 - (i / 130) * (h + 1.5)) / 0.25)) * 120; return <g key={i}><ellipse cx={x} cy={y} rx={6.4} ry={27} fill="#a8081f" /><ellipse cx={x + 1.4} cy={y - 3} rx={4.6} ry={22} fill="#ea2430" /></g>; })}
        <g transform="translate(0 0)"><path d={kotak(190, 790, 1540, 10, 5)} fill="#ffe24a" /><path d={kotak(190, 772, 8, 44, 4)} fill="#ffe24a" /><path d={kotak(1722, 772, 8, 44, 4)} fill="#ffe24a" /></g>
        <Protagonis x={380} y={310} r={150} S={S} t={t} tilt={0.5} rot={-30} />
      </Panggung>
    </Layar>
  );
};

/* s09: re-hook, masuk ke tulang */
const S09a: React.FC = () => {
  const { t, dur } = useShot(); const p = seg(t, 0.8, dur + 0.4, Easing.in(Easing.cubic));
  return <Layar t={t} dur={dur}><g transform={`translate(350 560) scale(${mix(1, 2.2, p)}) translate(-350 -560)`}><Peta t={t} nyala={[seg(t, 0.3, 0.8), 0.25, 0.25, 0.25]} pos={0} hari={0} sorotHari={0} tanya={seg(t, 0.2, 0.6)} /></g></Layar>;
};
const S09b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1320, 340]; const s = kata(word, "spongy", 0.8), l = kata(word, "lattice", 2);
  return (
    <Layar t={t} dur={dur} z={[1, 1.22]} c={[900, 330]}>
      <Langit S={S} t={t} kuat={0.6} />
      <TulangUtuh x={900} y={760} s={1.45} S={S} buka={seg(t, s - 0.3, l)} />
    </Layar>
  );
};
const S09c: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [860, 300];
  return (
    <Layar t={t} dur={dur} z={[1.18, 1]} c={[860, 500]}>
      <Sumsum S={S} t={t} kosong={[[900, 560, 260]]} tulangDepan>
        <Pulau x={600} y={430} r={120} S={S} t={t} />
        <SelMuda x={1130} y={430} r={92} tahap={0} S={S} t={t} seed={44} /><SelMuda x={1290} y={620} r={70} tahap={1} S={S} t={t} seed={46} /><SelMuda x={980} y={680} r={62} tahap={2} S={S} t={t} seed={48} />
        <TulangSpons p={[[-90, 640], [260, 560], [220, 120], [460, -90]]} w0={150} w1={120} S={S} seed={55} w={pudar(GADING, "#5a2c78", 0.3)} pori={18} />
      </Sumsum>
    </Layar>
  );
};

const o = (C: React.FC, labels?: Record<string, [number, number] | [number, number, "down" | "up" | "left" | "right" | "none"]>, focus?: number) => shot(C, { ...(labels ? { labels } : {}), ...(focus ? { focus } : {}) });
export const bab1 = {
  s01: [o(S01a, { OXYGEN: [470, 300] }), o(S01b, { MISSING: [960, 190] })],
  s02: [o(S02, { "CONTROL CENTER": [660, 560], "THE 'BRAIN'": [660, 350, "none"], "DNA INSIDE": [345, 745, "none"] })],
  s03: [o(S03a, { "WHY?": [1050, 220] }), o(S03b, { "INSIDE YOUR BONES": [960, 150, "none"] })],
  s04: [o(S04a, { NUCLEUS: [640, 150, "none"], DNA: [380, 300], PROTEINS: [1440, 560] }), null, o(S04b, { COPIES: [1030, 270] })],
  s05: [o(S05a, { "MONTHS WITHOUT IT": [960, 170, "none"] }), o(S05b, { COURIER: [960, 150, "none"], "CARBON DIOXIDE": [1500, 200, "none"] })],
  s06: [o(S06a, { HEMOGLOBIN: [960, 170, "none"] }), null, o(S06b)],
  s07: [o(S07a, { MARROW: [350, 360], SPLEEN: [1240, 870, "right"] }), null, shot(S07b, { labels: "own" })],
  s08: [o(S08a, { "RARE?": [1120, 300] }), shot(S08b, { labels: "own" }), o(S08c, { "100+": [960, 420, "none"], "1 MILLIMETER": [960, 870, "none"] })],
  s09: [o(S09a), o(S09b, { "SPONGY BONE": [1200, 250, "left"] }), o(S09c, { "RED MARROW": [960, 190, "none"] })],
};
export { Cahaya, DARAH, Dalam, Coret, Hamparan, Limfosit, MakrofagKaya, Warna, bulat, cast, tirus };

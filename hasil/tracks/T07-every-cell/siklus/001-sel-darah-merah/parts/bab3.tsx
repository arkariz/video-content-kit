// Scene s22-s32: putaran (paru, jantung, kapiler, otot) dan bagian jujur "kenapa" (dugaan, burung, timbangan, cincin hari).
// Dugaan (C31) digambar di atas alas dengan garis putus; maskot hanya di adegan ragu.
import React from "react";
import { Easing } from "remotion";
import { R, cast, clamp, mix, pop, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { DARAH, Eritrosit, Pembuluh } from "./biologi";
import { Alas, Angka, Buku, Burung, Butiran, CincinHari, Coret, Hemoglobin, Hewan, Jantung, JaringRangka, KantongParu, Protagonis, SelBurung, SeratOtot, Timbangan, kotak } from "./aset";
import { Layar, Lorong, Panggung } from "./latar";
import { Peta } from "./peta";
import { Buram, Cahaya, Langit, Organ, Warna, pudar, sabit } from "./sinema";
import { bulat, garis, gumpal, tirus } from "./dunia";
import { kata } from "./bab1";

const { Aksolotl } = cast.T07;
const DINDING: Warna = ["#4a0c44", "#7c1a5e", "#b83674", "#ee7a70"];
const GELAP_DARAH: Warna = ["#26020f", "#560622", "#8e1238", "#c8485c"];

/** dua dinding kapiler: pita atas dan bawah; celah = tinggi rongga di sisi kanan */
export const Kapiler: React.FC<{ y: number; kiri: number; kanan: number; mulai: number; ujung: number; S: V2; tebal?: number }> = ({ y, kiri, kanan, mulai, ujung, S, tebal = 130 }) => (
  <g>{([-1, 1] as const).map((s) => { const a = y + s * kiri / 2, b = y + s * kanan / 2;
    const d = `M-420 ${a}H${mulai}C${(mulai + ujung) / 2} ${a} ${(mulai + ujung) / 2} ${b} ${ujung} ${b}H2340V${b + s * tebal}H${ujung}C${(mulai + ujung) / 2} ${b + s * tebal} ${(mulai + ujung) / 2} ${a + s * tebal} ${mulai} ${a + s * tebal}H-420Z`;
    return <g key={s}><Organ d={d} x={960} y={(a + b) / 2 + s * tebal / 2} r={tebal * 0.7} w={DINDING} S={S} />
      {Array.from({ length: 8 }, (_, i) => { const x = 40 + i * 270, yy = (x < mulai ? a : x > ujung ? b : (a + b) / 2) + s * tebal * 0.5; return <g key={i}><path d={bulat(x, yy, 70, 24)} fill="#4a2288" /><path d={bulat(x + 9, yy - 5, 34, 11)} fill="#8a6ae0" /></g>; })}</g>; })}</g>);

/* s22 */
const S22a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1420, 380]; const p = seg(t, 0.4, dur + 0.3);
  return (
    <Layar t={t} dur={dur} z={[1, 1.08]} c={[1100, 520]}>
      <Langit S={S} t={t} kuat={0.55} />
      <KantongParu x={1450} y={330} r={470} S={S} t={t} /><KantongParu x={380} y={180} r={260} S={S} t={t} fase={1.2} /><KantongParu x={180} y={640} r={200} S={S} t={t} fase={2.4} /><KantongParu x={1860} y={900} r={230} S={S} t={t} fase={3.1} />
      <Pembuluh p={[[-200, 800], [400, 620], [900, 1020], [2100, 760]]} lebar={230} S={S} t={t} seed={9} n={6} />
      <Protagonis x={mix(300, 1180, p)} y={mix(760, 850, p) - Math.sin(p * 3.14) * 40} r={105} S={S} t={t} />
    </Layar>
  );
};
const S22b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 120]; const d = kata(word, "drifts", 0.4), l = kata(word, "locks", 3), br = kata(word, "bright", 5.6);
  const merah = seg(t, br - 1.4, br + 0.3);
  const nada: Warna = merah > 0.5 ? DARAH : GELAP_DARAH;
  return (
    <Layar t={t} dur={dur} z={[1.04, 1]}>
      <Langit S={S} t={t} kuat={0.4} />
      <Organ d="M-420 -300H2340V330C1700 380 1200 320 960 345S320 380 -420 325Z" x={960} y={150} r={190} w={["#3c2464", "#6a4c94", "#a88cc4", "#eadcff"]} S={S}><Cahaya x={960} y={60} r={760} c="#dcefff" o={0.55} /></Organ>
      <Organ d="M-420 325C320 380 720 320 960 345S1700 380 2340 330V440C1700 490 1200 430 960 455S320 490 -420 435Z" x={960} y={385} r={70} w={["#7c2c5c", "#b8587c", "#ee9aa0", "#ffdcc8"]} S={S} terang />
      <rect x={-420} y={455} width={2760} height={620} fill="#3c0420" />
      <Cahaya x={960} y={640} r={820} c="#c22c4c" o={0.3} />
      {Array.from({ length: 24 }, (_, i) => <Butiran key={`a${i}`} x={(R(i, 41) * 2100 - 90 + t * (10 + (i % 4) * 5)) % 2100} y={40 + R(i, 42) * 230 + Math.sin(t * 1.3 + i) * 14} r={9 + R(i, 43) * 8} o={0.75} />)}
      {Array.from({ length: 6 }, (_, i) => { const x = 90 + i * 360, y = 384 + Math.sin(i * 2.1) * 12; return <g key={`n${i}`}><path d={bulat(x, y, 96, 30)} fill="#c8607c" /><path d={bulat(x + 12, y - 4, 44, 14)} fill="#7a40a8" /></g>; })}
      {Array.from({ length: 15 }, (_, i) => <path key={`k${i}`} d={gumpal((R(i, 51) * 2100 + t * 34) % 2100 - 90, 520 + R(i, 52) * 460, 15 + R(i, 53) * 15, 10 + R(i, 54) * 9, i, 0.3, 7, t)} fill={i % 3 ? "#e8907a" : "#b8689c"} opacity={0.65} />)}
      <Eritrosit x={960 + Math.sin(t * 0.5) * 18} y={725} r={255} tilt={0.3} rot={-4} S={S} t={t} w={nada} seed={2} />
      <Eritrosit x={300 + t * 26} y={790} r={130} tilt={0.55} rot={20} S={S} t={t} w={nada} seed={6} /><Eritrosit x={1620 + t * 26} y={700} r={120} tilt={0.4} rot={-28} S={S} t={t} w={nada} seed={8} />
      {Array.from({ length: 14 }, (_, i) => { const u = clamp((t - d - i * 0.17) / 1.4); const x0 = 420 + R(i, 3) * 1080, y0 = 90 + R(i, 4) * 200, x1 = 800 + (i % 5) * 80, y1 = 640 + Math.floor(i / 5) * 75; return <Butiran key={i} x={mix(x0, x1, u) + Math.sin(t * 2 + i) * 10 * (1 - u)} y={mix(y0, y1, u)} r={17} />; })}
      {t > l - 0.2 && <Cahaya x={960} y={720} r={330} c="#7ffff0" o={0.4 * seg(t, l - 0.2, l + 0.1) * (1 - seg(t, l + 0.6, l + 1.4))} />}
      {merah > 0.2 && <Cahaya x={960} y={730} r={620} c="#ff7048" o={0.28 * merah} />}
    </Layar>
  );
};

/* s23 */
const S23a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1300, 300]; const h = kata(word, "heart", 0.8), body = kata(word, "body", 2.4);
  const remas = Math.max(0, Math.sin((t - h) * 4.6)) * (t > h - 0.3 ? 1 : 0.2); const lontar = seg(t, h + 0.4, body + 0.6, Easing.in(Easing.cubic));
  return (
    <Layar t={t} dur={dur}>
      <Langit S={S} t={t} kuat={0.55} />
      <Pembuluh p={[[900, 560], [1250, 420], [1700, 760], [2300, 420]]} lebar={300} S={S} t={t * 1.8} seed={13} n={7} />
      <Jantung x={620} y={590} r={310} S={S} remas={remas} />
      <Protagonis x={mix(700, 1900, lontar)} y={mix(540, 540, lontar) + Math.sin(lontar * 3.14) * 40} r={mix(110, 150, lontar)} tilt={mix(0.3, 0.6, lontar)} S={S} t={t} />
    </Layar>
  );
};
const S23b: React.FC = () => {
  const { t, dur, word } = useShot(); const m = kata(word, "minute", 3), again = kata(word, "again", 6);
  const p = t < m + 0.4 ? seg(t, 0.2, m + 0.4, Easing.linear) : (t - m - 0.4) * 0.55;
  const laps = Math.floor(Math.max(0, p));
  const pasir = Math.min(1, p);
  return (
    <Layar t={t} dur={dur} z={[1.06, 1]}>
      <Peta t={t} nyala={[0.5, 0.5, 0.5, 0.5]} pos={p % 1} hari={0} sorotHari={0}>
        <g transform="translate(960 560)">
          <path d={kotak(-86, -178, 172, 26, 13)} fill="#c89ae0" /><path d={kotak(-86, 152, 172, 26, 13)} fill="#c89ae0" />
          <path d="M-68 -152H68Q68 -60 14 -6V6Q68 60 68 152H-68Q-68 60 -14 6V-6Q-68 -60 -68 -152Z" fill="#cfe8ff" opacity={0.28} />
          <clipPath id="ja"><path d="M-62 -146H62Q62 -62 10 -8H-10Q-62 -62 -62 -146Z" /></clipPath><rect x={-70} y={mix(-130, -6, pasir)} width={140} height={150} fill="#ffd23f" clipPath="url(#ja)" />
          <path d={`M-62 152Q-58 ${mix(150, 62, pasir)} 0 ${mix(150, 46, pasir)}Q58 ${mix(150, 62, pasir)} 62 152Z`} fill="#ffd23f" />
          {pasir < 1 && <rect x={-3} y={-8} width={6} height={150} fill="#ffe478" />}
        </g>
        {Array.from({ length: Math.min(6, laps) }, (_, i) => <ellipse key={i} cx={960} cy={560} rx={648 + i * 26} ry={326 + i * 18} fill="none" stroke="#ffe24a" strokeWidth={9} opacity={0.5 - i * 0.06} />)}
      </Peta>
      
    </Layar>
  );
};

/* s24 */
const S24a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1350, 330]; const st = kata(word, "stack", 2.4);
  const rapat = seg(t, st - 0.8, st + 0.5, Easing.out(Easing.back(1.2)));
  return (
    <Layar t={t} dur={dur} pan={[-90, 0]}>
      <Lorong S={S} t={t} arus={0.7} sel={false}>
        {[[560, 540, 0], [1330, 600, 1]].map(([cx, cy, k]) => <g key={k} transform={`translate(${t * 30} 0)`}>{Array.from({ length: 6 }, (_, i) => { const j = i - 2.5; return <Eritrosit key={i} x={cx + j * mix(150, 74, rapat) + (1 - rapat) * R(i + k * 9, 3) * 60} y={cy + (1 - rapat) * (R(i + k * 7, 4) - 0.5) * 260 + j * 5} r={150} tilt={0.82} rot={90 + (1 - rapat) * (R(i + k, 5) - 0.5) * 70} S={S} t={t} seed={i + k * 20} />; })}</g>)}
      </Lorong>
    </Layar>
  );
};
const S24b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1500, 420]; const c = kata(word, "capillaries", 1.6), n = kata(word, "narrower", 5);
  const x = mix(300, 1020, seg(t, 0.5, n));
  return (
    <Layar t={t} dur={dur} z={[1, 1.1]} c={[1200, 540]}>
      <Langit S={S} t={t} kuat={0.5} />
      <SeratOtot y={90} h={260} S={S} t={t} x0={900} /><SeratOtot y={990} h={260} S={S} t={t + 1} x0={900} />
      <rect x={-420} y={250} width={2760} height={580} fill="#36041c" opacity={0.0} />
      <Kapiler y={540} kiri={600} kanan={190} mulai={620} ujung={1320} S={S} />
      {[0, 1, 2, 3].map((i) => <Eritrosit key={i} x={90 + i * 70 + ((t * 30) % 60)} y={400 + i * 90} r={96} tilt={0.5} rot={i * 40} S={S} t={t} seed={i + 3} />)}
      <Protagonis x={x} y={540} r={150} S={S} t={t} tilt={0.14} rot={-4} />
      {t > n - 0.4 && <g opacity={seg(t, n - 0.4, n)}><path d={kotak(1560, 445, 11, 190, 5)} fill="#ffe24a" /><path d={kotak(1536, 445, 60, 10, 5)} fill="#ffe24a" /><path d={kotak(1536, 625, 60, 10, 5)} fill="#ffe24a" /><path d={kotak(x - 205, 390, 11, 300, 5)} fill="#ffe24a" /><path d={kotak(x - 229, 390, 60, 10, 5)} fill="#ffe24a" /><path d={kotak(x - 229, 680, 60, 10, 5)} fill="#ffe24a" /></g>}
    </Layar>
  );
};

/* s25 */
export const Lipat: React.FC<{ x: number; y: number; r: number; tinggi: number; lipat: number; S: V2; t: number; jaring?: number }> = ({ x, y, r, tinggi, lipat, S, t, jaring = 0 }) => {
  const h = mix(r, tinggi * 0.46, lipat), w = mix(r, r * 1.5, lipat), ekor = lipat * r * 0.5;
  const d = `M${x + w} ${y}C${x + w} ${y - h * 0.62} ${x + w * 0.45} ${y - h} ${x - w * 0.1} ${y - h}C${x - w * 0.7} ${y - h} ${x - w - ekor * 0.2} ${y - h * 0.98} ${x - w - ekor} ${y - h * 0.86}C${x - w * 0.62} ${y - h * 0.5 * (1 - lipat * 0.4)} ${x - w * 0.62} ${y + h * 0.5 * (1 - lipat * 0.4)} ${x - w - ekor} ${y + h * 0.86}C${x - w - ekor * 0.2} ${y + h * 0.98} ${x - w * 0.7} ${y + h} ${x - w * 0.1} ${y + h}C${x + w * 0.45} ${y + h} ${x + w} ${y + h * 0.62} ${x + w} ${y}Z`;
  return (
    <g>
      <Cahaya x={x} y={y} r={r * 1.6} c="#ffcf4a" o={0.26} />
      <Organ d={d} x={x} y={y} r={Math.min(r, h * 1.4)} w={DARAH} S={S} terang>
        <path d={bulat(x + w * 0.08, y, w * 0.42, h * 0.4)} fill={DARAH[1]} opacity={0.6} />
        {jaring > 0 && <JaringRangka x={x - lipat * 14} y={y} rx={w * 1.02} ry={h * 0.98} o={jaring} />}
      </Organ>
      <path d={sabit(x, y, w * 0.82, h * 0.82, -112, -50, 0.07)} fill="#ffdcc4" opacity={0.85} />
      <path d={sabit(x, y, w * 1.0, h * 1.0, 24, 100, 0.045)} fill="#ffe24a" />
    </g>);
};
const S25a: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [1520, 400]; const maju = seg(t, 0.2, 1.4, Easing.out(Easing.back(1.5)));
  return (
    <Layar t={t} dur={dur} z={[1.08, 1.14]} c={[1000, 540]}>
      <Langit S={S} t={t} kuat={0.5} /><SeratOtot y={60} h={300} S={S} t={t} /><SeratOtot y={1030} h={300} S={S} t={t + 1} />
      <Kapiler y={540} kiri={620} kanan={210} mulai={760} ujung={1240} S={S} />
      <Lipat x={mix(520, 900, maju)} y={540} r={215} tinggi={mix(600, 380, maju)} lipat={seg(t, 1, dur) * 0.3} S={S} t={t} />
    </Layar>
  );
};
const S25b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1560, 380]; const sp = kata(word, "springy", 0.4), fo = kata(word, "fold", 2.6), sb = kata(word, "spring", 6, 0);
  const keluar = kata(word, "back", 6.6);
  const x = t < keluar ? mix(840, 1330, seg(t, fo - 0.2, keluar)) : mix(1330, 1660, seg(t, keluar, keluar + 0.7));
  const lipat = seg(t, fo - 0.4, fo + 0.8) * (1 - seg(t, keluar + 0.1, keluar + 0.8, Easing.out(Easing.back(2.2))));
  return (
    <Layar t={t} dur={dur}>
      <Langit S={S} t={t} kuat={0.5} /><SeratOtot y={60} h={300} S={S} t={t} /><SeratOtot y={1030} h={300} S={S} t={t + 1} />
      <Kapiler y={540} kiri={620} kanan={210} mulai={760} ujung={1000} S={S} />
      {t < keluar + 0.1 ? null : <rect x={1450} y={300} width={900} height={480} fill="none" />}
      <Lipat x={x} y={540} r={215} tinggi={x > 880 && t < keluar + 0.4 ? 200 : 420} lipat={lipat} S={S} t={t} jaring={seg(t, sp - 0.2, sp + 0.5)} />
    </Layar>
  );
};

/* s26 */
const S26: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 180]; const fast = kata(word, "fast", 3.4), lets = kata(word, "lets", 4.6), work = kata(word, "work", 8.4);
  return (
    <Layar t={t} dur={dur} z={[1, 1.08]} c={[960, 640]}>
      <Langit S={S} t={t} kuat={0.45} />
      <SeratOtot y={150} h={330} S={S} t={t} terang={seg(t, work - 1, work)} />
      <Kapiler y={555} kiri={300} kanan={300} mulai={900} ujung={1000} S={S} tebal={52} />
      <SeratOtot y={925} h={330} S={S} t={t + 0.9} terang={seg(t, work - 1, work)} />
      {Array.from({ length: 16 }, (_, i) => { const habis = seg(t, 0.4 + i * 0.18, fast + 0.4 + i * 0.05); return <Butiran key={i} x={130 + i * 112} y={(i % 2 ? 900 : 170) + Math.sin(i * 3) * 55} r={15} o={Math.max(0, 1 - habis * 1.1) + seg(t, lets + 1 + i * 0.12, lets + 1.6 + i * 0.12) * 0.9} />; })}
      {[[560, 1], [1180, 2], [1760, 3]].map(([x0, k]) => <Eritrosit key={k} x={x0 + t * 18} y={555} r={118} tilt={0.4} rot={k * 25} S={S} t={t} w={t > lets + k * 0.4 ? GELAP_DARAH : DARAH} seed={k} />)}
      <Protagonis x={820 + t * 18} y={555} r={135} S={S} t={t} />
      {Array.from({ length: 12 }, (_, i) => { const u = clamp((t - lets - i * 0.22) / 1.5); if (u <= 0 || u >= 1) return null; const x = 620 + (i % 5) * 190; return <Butiran key={`u${i}`} x={x + t * 14} y={mix(555, i % 2 ? 860 : 220, u)} r={17} />; })}
    </Layar>
  );
};

/* s27 */
const S27a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1360, 330]; const dk = kata(word, "darker", 1);
  const g = seg(t, 0.2, dk + 0.5);
  return (
    <Layar t={t} dur={dur} pan={[70, 0]}>
      <Lorong S={S} t={t} arus={-0.6} sel={false}>
        <Protagonis x={mix(1250, 800, seg(t, 0, dur))} y={540} r={235} S={S} t={t} />
        <g opacity={g}><Eritrosit x={mix(1250, 800, seg(t, 0, dur))} y={540} r={235} tilt={0.3} rot={-16} S={S} t={t} w={GELAP_DARAH} seed={1} /></g>
        <Eritrosit x={mix(1750, 1450, seg(t, 0, dur))} y={650} r={110} tilt={0.55} rot={30} S={S} t={t} w={GELAP_DARAH} seed={5} />
      </Lorong>
    </Layar>
  );
};
const S27b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 220]; const b = kata(word, "blue", 0.8);
  return (
    <Layar t={t} dur={dur}>
      <Lorong S={S} t={t} arus={-0.3} sel={false}>
        <Eritrosit x={620} y={540} r={240} tilt={0.3} rot={-16} S={S} t={t} w={GELAP_DARAH} seed={1} />
        <g opacity={0.85 * (1 - seg(t, b + 0.7, b + 1.4))}><Eritrosit x={1340} y={540} r={240} tilt={0.3} rot={-16} S={S} t={t} w={["#0c2a66", "#1c50a8", "#4a8ce0", "#b8e0ff"]} seed={3} /><Coret x={1340} y={540} r={270} p={seg(t, b - 0.1, b + 0.35)} /></g>
      </Lorong>
    </Layar>
  );
};
const S27c: React.FC = () => {
  const { t, dur, word } = useShot();
  const p = t * 0.5; const hari = seg(t, 0.4, dur, Easing.linear) * 0.4;
  return <Layar t={t} dur={dur} z={[1, 1.05]}><Peta t={t} nyala={[0.6, 0.6, 0.6, 0.4]} pos={p % 1} hari={hari} sorotHari={1}>{Array.from({ length: Math.min(6, Math.floor(p * 1.6)) }, (_, i) => <ellipse key={i} cx={960} cy={560} rx={648 + i * 24} ry={326 + i * 16} fill="none" stroke="#ff8a6a" strokeWidth={8} opacity={0.5 - i * 0.06} />)}</Peta></Layar>;
};

/* s28: maskot, buku, dua alas bertutup */
const S28: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 200]; const why = kata(word, "why", 2), sus = kata(word, "suspicions", 5.4);
  const naik = seg(t, sus - 1.4, sus, Easing.out(Easing.back(1.1)));
  return (
    <Layar t={t} dur={dur} z={[1.04, 1.1]} c={[700, 650]}>
      <Panggung S={S} t={t} lantai={790}>
        <Alas x={250} y={700} w={300} S={S} t={t} tinggi={110} /><Buku x={250} y={560} s={130} S={S} t={t} />
        <g transform={`translate(0 ${(1 - naik) * 520})`}><Alas x={1260} y={640} w={320} S={S} t={t} tutup={1} tinggi={180} /><Alas x={1670} y={650} w={320} S={S} t={t + 1} tutup={1} tinggi={170} /></g>
        <Aksolotl x={680} y={880} s={1.15} t={t} expr="neutral" />
        <Eritrosit x={mix(-100, 1050, seg(t, 0, why + 1.5))} y={380} r={92} tilt={0.35} rot={-14} S={S} t={t} seed={1} />
        {t > why - 0.2 && <Angka x={690} y={330} teks="?" s={170} p={pop(t, why - 0.2, 0.3)} c="#ffe24a" />}
      </Panggung>
    </Layar>
  );
};

/* s29: dua dugaan sebagai model bergaris putus */
export const Ide: React.FC<{ x: number; y: number; w: number; h: number; t: number; children: React.ReactNode }> = ({ x, y, w, h, t, children }) => (
  <g>
    <path d={kotak(x - w / 2, y - h / 2, w, h, 44)} fill="#dcefff" opacity={0.1} />
    <path d={kotak(x - w / 2, y - h / 2, w, h, 44)} fill="none" stroke="#fff3d0" strokeWidth={6} strokeDasharray="30 24" strokeDashoffset={-t * 36} strokeLinecap="round" opacity={0.85} />
    {children}
  </g>);
export const PipaIde: React.FC<{ t: number; S: V2; x: number; y: number }> = ({ t, S, x, y }) => {
  const u = (t * 0.45) % 1;
  return (
    <g>
      {[-1, 1].map((s) => <g key={s}><path d={kotak(x - 270, y + s * 92 - 56, 540, 14, 7)} fill="#c8a8e8" opacity={0.85} /><path d={kotak(x - 270, y + s * 92 + 42, 540, 14, 7)} fill="#c8a8e8" opacity={0.85} /></g>)}
      <g transform={`translate(${x - 190 + Math.min(u * 2, 0.62) * 270 + (u > 0.31 ? Math.sin(t * 22) * 5 : 0)} 0)`}><Eritrosit x={0} y={y - 92} r={58} tilt={0.1} S={S} t={t} seed={3} /><circle cx={0} cy={y - 92} r={34} fill="#5a3ac0" /><circle cx={9} cy={y - 101} r={11} fill="#b8a0ff" /></g>
      <Eritrosit x={x - 220 + u * 440} y={y + 92} r={46} tilt={0.72} rot={90} S={S} t={t} seed={5} />
    </g>);
};
export const GelasIde: React.FC<{ t: number; S: V2; x: number; y: number; tuang: number }> = ({ t, S, x, y, tuang }) => (
  <g>
    {[-140, 140].map((dx, i) => <g key={i}><circle cx={x + dx} cy={y} r={120} fill="#ff8a9a" opacity={0.25} /><circle cx={x + dx} cy={y} r={120} fill="none" stroke="#ffd0d8" strokeWidth={6} strokeDasharray="22 18" strokeLinecap="round" />
      {Array.from({ length: i === 0 ? 8 : 8 + Math.floor(tuang * 8) }, (_, j) => { const a = j * 2.4, q = 18 + Math.sqrt(j) * 23; if (i === 0 && q < 52) return null; return <Hemoglobin key={j} x={x + dx + Math.cos(a) * q} y={y + Math.sin(a) * q} s={15} S={S} t={t} seed={j + i * 30} />; })}</g>)}
    <circle cx={x - 140} cy={y - tuang * 0} r={44} fill="#5a3ac0" /><circle cx={x - 128} cy={y - 13} r={14} fill="#b8a0ff" />
    <g transform={`translate(0 ${-tuang * 175})`} opacity={1 - tuang * 0.65}><circle cx={x + 140} cy={y} r={44} fill="#5a3ac0" /><circle cx={x + 152} cy={y - 13} r={14} fill="#b8a0ff" /></g>
  </g>);
const S29a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 150]; const buka = seg(t, 0.2, 1.2);
  return (
    <Layar t={t} dur={dur} z={[1.04, 1.1]} c={[560, 480]}>
      <Panggung S={S} t={t} lantai={800}>
        <Alas x={570} y={760} w={620} S={S} t={t} tinggi={90} /><Alas x={1450} y={760} w={560} S={S} t={t} tutup={1} tinggi={90} />
        <g opacity={buka}><Ide x={570} y={490} w={640} h={440} t={t}><PipaIde t={t} S={S} x={570} y={490} /></Ide></g>
      </Panggung>
    </Layar>
  );
};
const S29b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 150]; const room = kata(word, "room", 3.4);
  return (
    <Layar t={t} dur={dur} pan={[-200, 0]}>
      <Panggung S={S} t={t} lantai={800}>
        <Alas x={570} y={760} w={620} S={S} t={t} tinggi={90} /><Alas x={1450} y={760} w={620} S={S} t={t} tinggi={90} />
        <g opacity={0.55}><Ide x={570} y={490} w={640} h={440} t={t}><PipaIde t={t} S={S} x={570} y={490} /></Ide></g>
        <g opacity={seg(t, 0, 0.8)}><Ide x={1450} y={490} w={620} h={440} t={t}><GelasIde t={t} S={S} x={1450} y={500} tuang={seg(t, room - 1.4, room + 0.4)} /></Ide></g>
      </Panggung>
    </Layar>
  );
};

/* s30: burung */
export const Cabang: React.FC<{ S: V2 }> = ({ S }) => (
  <g><Organ d="M-420 820C0 760 220 720 460 740S760 660 900 560L930 600C800 720 640 800 480 810S60 860 -420 960Z" x={300} y={780} r={90} w={["#3c1040", "#741c58", "#b83c70", "#ff9a80"]} S={S} />
    {[[850, 590, 170, -62], [900, 560, 190, -18], [880, 585, 130, 34], [210, 790, 200, -112], [190, 800, 170, -160], [230, 780, 150, -70]].map(([x, y, l, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M0 0C${l * 0.22} ${-l * 0.34} ${l * 0.7} ${-l * 0.3} ${l} 0C${l * 0.7} ${l * 0.3} ${l * 0.22} ${l * 0.34} 0 0Z`} fill={i % 2 ? "#0e7458" : "#13885f"} /><path d={`M0 0C${l * 0.22} ${-l * 0.34} ${l * 0.7} ${-l * 0.3} ${l} 0C${l * 0.6} ${-l * 0.06} ${l * 0.3} ${-l * 0.04} 0 0Z`} fill={i % 2 ? "#2cc27c" : "#46d68a"} /></g>)}</g>);
const S30a: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [1400, 300]; const tetes = seg(t, 1, dur);
  return (
    <Layar t={t} dur={dur}>
      <Panggung S={S} t={t} lantai={960}>
        <Cabang S={S} />
        <Burung x={520} y={610} s={190} S={S} t={t} />
        {tetes > 0 && <g><Cahaya x={mix(640, 1330, tetes)} y={mix(620, 470, tetes)} r={mix(40, 460, tetes)} c="#ff4a62" o={0.4} /><circle cx={mix(640, 1330, tetes)} cy={mix(620, 470, tetes)} r={mix(16, 330, tetes)} fill="#5c0628" />
          {tetes > 0.4 && Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.4) / 9) * 240 * tetes; return <SelBurung key={i} x={mix(640, 1330, tetes) + Math.cos(a) * q} y={mix(620, 470, tetes) + Math.sin(a) * q} r={68 * tetes} S={S} t={t} rot={i * 37} seed={i} />; })}</g>}
      </Panggung>
    </Layar>
  );
};
const S30b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 160]; const k = kata(word, "keep", 3);
  return (
    <Layar t={t} dur={dur} z={[1, 1.07]}>
      <Panggung S={S} t={t} lantai={940}>
        <circle cx={640} cy={510} r={400} fill="#5c0628" />
        {Array.from({ length: 8 }, (_, i) => { const a = i * 2.4, q = i === 0 ? 0 : 90 + Math.sqrt(i) * 78; return <SelBurung key={i} x={640 + Math.cos(a) * q + Math.sin(t * 0.5 + i) * 14} y={510 + Math.sin(a) * q * 0.9} r={i === 0 ? 185 : 96} S={S} t={t} rot={i === 0 ? -14 : i * 49} seed={i} />; })}
        <circle cx={1500} cy={510} r={300} fill="#4a0420" />
        <Eritrosit x={1500} y={490} r={165} tilt={0.22} rot={-14} S={S} t={t} seed={2} /><Eritrosit x={1360} y={680} r={72} tilt={0.6} rot={30} S={S} t={t} seed={7} /><Eritrosit x={1660} y={330} r={64} tilt={0.4} rot={-40} S={S} t={t} seed={9} />
        <g transform="translate(150 190)"><Hewan x={0} y={0} jenis="burung" s={1.1} /></g><g transform="translate(1790 190)"><Hewan x={0} y={0} jenis="mamalia" s={1.1} /></g>
        {t > k - 0.2 && <Cahaya x={640} y={510} r={170 + Math.sin(t * 7) * 12} c="#c0a8ff" o={0.45 * seg(t, k - 0.2, k + 0.2)} />}
      </Panggung>
    </Layar>
  );
};
const S30c: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 170]; const m = kata(word, "mammals", 0.8);
  const daftar = [["burung", 270], ["kadal", 620], ["katak", 960], ["ikan", 1300], ["mamalia", 1660]] as const;
  return (
    <Layar t={t} dur={dur} z={[1, 1.05]}>
      <Panggung S={S} t={t} lantai={900}>
        <Organ d={kotak(60, 640, 1800, 70, 34)} x={960} y={675} r={90} w={["#2a1454", "#4a2c7c", "#7a56a8", "#d8b0d8"]} S={S} terang />
        {daftar.map(([j, x], i) => { const mam = j === "mamalia", p = pop(t, 0.15 + i * 0.22, 0.3);
          return <g key={j}><Hewan x={x} y={560} jenis={j} s={1.2} /><g transform={`translate(${x} 330) scale(${p})`}>{mam ? <g><circle r={92} fill="#fff" opacity={0.08} /><circle r={92} fill="none" stroke="#ffe24a" strokeWidth={8} strokeDasharray="26 20" strokeLinecap="round" /></g> : <g><Cahaya x={0} y={0} r={150} c="#a88cff" o={0.55} /><circle r={80} fill="#4b2ab0" /><circle cx={6} cy={-8} r={58} fill="#7253ff" /><circle cx={20} cy={-24} r={20} fill="#c8d8ff" /></g>}</g></g>; })}
        {t > m - 0.2 && <Cahaya x={1660} y={330} r={190} c="#ffe24a" o={0.35 * seg(t, m - 0.2, m + 0.2)} />}
      </Panggung>
    </Layar>
  );
};

/* s31: timbangan */
const S31a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 140]; const sim = kata(word, "similar", 5);
  const masuk = seg(t, 1.6, 2.6);
  return (
    <Layar t={t} dur={dur} z={[1, 1.04]}>
      <Panggung S={S} t={t} lantai={910}>
        {masuk < 1 && <g opacity={1 - masuk} transform={`rotate(${Math.sin(t * 9) * 3.5} 960 780)`}><Alas x={960} y={700} w={620} S={S} t={t} tinggi={150} /><Ide x={960} y={450} w={600} h={400} t={t}><GelasIde t={t} S={S} x={960} y={460} tuang={1} /></Ide></g>}
        <g opacity={masuk}><Timbangan x={960} y={580} S={S} t={t} isi={seg(t, 2.4, sim + 0.4)} /></g>
        {t > sim - 0.2 && <Angka x={960} y={420} teks="≈" s={200} p={pop(t, sim - 0.2, 0.3)} c="#ffe24a" />}
      </Panggung>
    </Layar>
  );
};
const S31b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 160]; const pos = kata(word, "possible", 0.6), nu = kata(word, "nucleus", 4);
  return (
    <Layar t={t} dur={dur} z={[1.05, 1.15]}>
      <Panggung S={S} t={t} lantai={940}>
        <SelBurung x={960} y={520} r={520} S={S} t={t} rot={-6} seed={3} hbInti={seg(t, pos + 0.8, nu + 0.6)} />
        {Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 13) * 0.78; return <path key={`kr${i}`} d={gumpal(960 + Math.cos(a) * q * 205, 520 + Math.sin(a) * q * 118, 34 - (i % 3) * 7, 22 - (i % 3) * 4, i + 90, 0.25, 7, t)} fill={i % 3 ? "#34188c" : "#9a7cff"} opacity={0.75} />; })}
        <ellipse cx={960} cy={522} rx={228} ry={136} fill="none" stroke="#fff3d0" strokeWidth={7} strokeDasharray="28 22" strokeDashoffset={-t * 34} strokeLinecap="round" transform="rotate(-6 960 520)" />
        {Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, q = 0.58 + (i % 5) * 0.07; return <Hemoglobin key={i} x={960 + Math.cos(a) * 500 * q} y={520 + Math.sin(a) * 300 * q} s={22} S={S} t={t} seed={i} />; })}
        {[0, 1, 2, 3].map((i) => { const u = clamp((t - pos - i * 0.6) / 1.6); if (u <= 0 || u >= 1) return null; return <Hemoglobin key={`m${i}`} x={mix(960 + [-420, 430, -300, 330][i], 960 + (i - 1.5) * 84, u)} y={mix(520 + [-90, -60, 170, 150][i], 520 + (i % 2 ? 36 : -36), u)} s={26} S={S} t={t} seed={i + 50} />; })}
      </Panggung>
    </Layar>
  );
};

/* s32: cincin hari, lalu pertanyaan terbuka */
const S32a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 120]; const fo = kata(word, "weeks", 3), tw = kata(word, "twenty", 5.6), diff = kata(word, "Different", 6.6);
  const jauh = seg(t, diff - 0.2, diff + 1.6);
  const x1 = mix(520, 420, jauh), x2 = mix(1320, 1450, jauh);
  return (
    <Layar t={t} dur={dur} z={[1, 1.04]}>
      <Panggung S={S} t={t} lantai={430}>
        <CincinHari x={x1} y={720} rx={180} ry={96} n={14} p={seg(t, 0.8, fo + 0.3, Easing.linear)} t={t} />
        <CincinHari x={x2} y={700} rx={390} ry={185} n={42} p={seg(t, 0.8, tw + 0.5, Easing.linear)} t={t} />
        <SelBurung x={x1} y={690} r={105} S={S} t={t} rot={-10} seed={2} /><Eritrosit x={x2} y={670} r={125} tilt={0.35} rot={-12} S={S} t={t} seed={1} />
        <Hewan x={x1} y={420} jenis="burung" /><Hewan x={x2} y={330} jenis="mamalia" />
        {jauh > 0 && Array.from({ length: 12 }, (_, i) => { const kiri = i < 6, a = (i % 6) * 1.047 + t * 0.5; const cx = (kiri ? x1 : x2) + Math.cos(a) * (kiri ? 270 : 470), cy = (kiri ? 700 : 690) + Math.sin(a) * (kiri ? 150 : 250);
          return <path key={i} opacity={jauh} d={i % 3 === 0 ? bulat(cx, cy, 24) : i % 3 === 1 ? kotak(cx - 22, cy - 22, 44, 44, 9) : `M${cx} ${cy - 28}L${cx + 27} ${cy + 20}H${cx - 27}Z`} fill={["#3ed6c4", "#e8488c", "#ffa53c", "#8f7aff"][i % 4]} />; })}
      </Panggung>
    </Layar>
  );
};
const S32b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 220]; const op = kata(word, "open", 3.4);
  const tutup = seg(t, 0.3, op);
  return (
    <Layar t={t} dur={dur} z={[1.06, 1]}>
      <Panggung S={S} t={t} lantai={800}>
        <Alas x={1080} y={660} w={400} S={S} t={t} tutup={tutup} tinggi={160} /><Alas x={1580} y={660} w={400} S={S} t={t + 1} tutup={tutup} tinggi={160} />
        <Aksolotl x={480} y={890} s={1.2} t={t} expr="calm" />
        {t > op - 0.2 && <Angka x={1330} y={300} teks="?" s={200} p={pop(t, op - 0.2, 0.3)} c="#ffe24a" />}
      </Panggung>
    </Layar>
  );
};

const o = (C: React.FC, labels?: Record<string, [number, number] | [number, number, "down" | "up" | "left" | "right" | "none"]>, extra: object = {}) => shot(C, { ...(labels ? { labels } : {}), ...extra });
export const bab3 = {
  s22: [o(S22a, { "AIR SAC": [1450, 300] }), o(S22b, { "LOCKS ON": [1360, 560, "none"], "BRIGHT RED": [520, 540, "none"] }), null],
  s23: [o(S23a, { HEART: [1060, 270, "left"] }), o(S23b, { "ABOUT 1 MINUTE": [960, 150, "none"] })],
  s24: [o(S24a, { STACKED: [960, 190, "none"] }), o(S24b, { CAPILLARY: [1560, 400], NARROWER: [1700, 780, "none"] })],
  s25: [o(S25a), o(S25b, { FOLDS: [640, 180, "none"], "SPRINGS BACK": [1400, 180, "none"] })],
  s26: [o(S26, { "USED FAST": [520, 260, "none"], "LETS GO": [1360, 390, "none"] }), null],
  s27: [o(S27a, { "DARKER RED": [960, 190, "none"] }), o(S27b, { "NEVER BLUE": [960, 180, "none"] }), o(S27c, { "DAY AFTER DAY": [960, 600, "none"] })],
  s28: [o(S28, { "WHY?": [690, 180, "none"], SUSPICIONS: [1470, 250, "none"] }), null],
  s29: [o(S29a, { "BENDS EASIER?": [570, 200, "none"] }), o(S29b, { "MORE ROOM?": [1450, 200, "none"] })],
  s30: [o(S30a), o(S30b, { "NUCLEUS KEPT": [640, 160, "none"] }), o(S30c, { "ONLY MAMMALS": [1500, 150, "none"] })],
  s31: [o(S31a, { SIMILAR: [960, 190, "none"] }), null, o(S31b, { POSSIBLY: [960, 160, "none"] })],
  s32: [o(S32a, { "~6 WEEKS": [470, 230, "none"], "~120 DAYS": [1390, 165, "none"] }), null, o(S32b, { "OPEN QUESTION": [1330, 150, "none"] })],
};
export { Buram, DINDING, Lorong, garis, pudar, tirus };

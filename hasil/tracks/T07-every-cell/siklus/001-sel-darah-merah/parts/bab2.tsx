// Scene s10-s21: pulau sel, pelontaran inti, ditelan makrofag, sel muda keluar, bentuk akhir, kapasitas.
// s14 dan s15 juga dipakai Shorts: tata letak tegak disusun ulang lewat `vertical`.
import React from "react";
import { Easing } from "remotion";
import { Pill, R, clamp, mix, pop, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { DARAH, Eritrosit, GADING, Pembuluh, SelMuda, TulangSpons } from "./biologi";
import { Angka, Butiran, Coret, Hemoglobin, kotak } from "./aset";
import { Dalam, Layar, Lorong, Panggung, Pulau, Sumsum, Sunyi } from "./latar";
import { Peta, titikPeta } from "./peta";
import { Hamparan } from "./penghuni";
import { Cahaya, HeroLontar, Langit, MakrofagKaya, Organ, W, Warna, pudar, sabit } from "./sinema";
import { bulat, gumpal, tirus } from "./dunia";
import { kata } from "./bab1";

const BADAN: Warna = ["#57041a", "#a50e2a", "#ea3038", "#ff8e48"];

/** inti terbuang terbungkus membran (pirenosit, C18, C20); tanda 0..1 = sinyal "makan aku" (bahasa gambar) */
export const Paket: React.FC<{ x: number; y: number; r: number; S: V2; t: number; tanda?: number }> = ({ x, y, r, S, t, tanda = 0 }) => (
  <g>
    <Cahaya x={x} y={y} r={r * 2.6} c="#6a52ff" o={0.45} />
    <Organ d={gumpal(x, y, r * 1.17, r * 1.12, 57, 0.045, 10, t)} x={x} y={y} r={r * 1.17} w={BADAN} S={S} terang />
    <Organ d={gumpal(x, y, r * 0.9, r * 0.86, 63, 0.045, 10, t)} x={x} y={y} r={r * 0.92} w={W.inti} S={S}>
      {Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, q = r * Math.sqrt((i + 0.6) / 12) * 0.68, k = r * (0.13 + R(i, 73) * 0.13); return <path key={i} d={gumpal(x + Math.cos(a) * q, y + Math.sin(a) * q, k, k * 0.74, 80 + i, 0.22, 7)} fill={i % 3 ? W.inti[0] : W.inti[2]} opacity={0.6} />; })}
    </Organ>
    <path d={sabit(x, y, r * 0.99, r * 0.95, -78, -18, 0.07)} fill="#ffe0c8" opacity={0.9} />
    {tanda > 0 && Array.from({ length: 6 }, (_, i) => { const a = -2.6 + i * 1.02, k = pop(tanda * 2.2, i * 0.18, 0.25), px = x + Math.cos(a) * r * 1.34, py = y + Math.sin(a) * r * 1.28;
      return <g key={i} transform={`translate(${px} ${py}) scale(${k}) rotate(${(a * 180) / Math.PI + 90})`}><path d={kotak(-5, -24, 10, 30, 5)} fill="#ffd23f" /><path d="M-19 -44L19 -44L12 -18L-12 -18Z" fill="#ffe24a" /><circle cx={0} cy={-33} r={5} fill="#8a4a00" /></g>; })}
  </g>);

/* s10 */
const S10: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 230]; const d = kata(word, "dividing", 1.2), besar = kata(word, "large", 6), n = kata(word, "nucleus", 8);
  const pisah = seg(t, d - 0.2, d + 1.4), geser = seg(t, d + 1.6, d + 2.8), banding = seg(t, besar - 0.3, besar + 0.3);
  const bx = mix(620 + pisah * 190, 1080, geser), by = mix(520 + pisah * 70, 520, geser), br = mix(165, 235, geser);
  return (
    <Layar t={t} dur={dur} z={[1, 1.06]}>
      <Sumsum S={S} t={t} kosong={[[560, 520, 330], [1120, 520, 330]]} tetangga={false}>
        <SelMuda x={mix(620, 470, seg(t, d, d + 1.4))} y={mix(520, 460, pisah)} r={mix(215, 165, pisah)} tahap={0} S={S} t={t} seed={12} />
        {pisah > 0.02 && <SelMuda x={bx} y={by} r={br} tahap={0} S={S} t={t} seed={19} />}
        {banding > 0 && <g opacity={banding}><Eritrosit x={mix(1750, 1560, banding)} y={540} r={118} tilt={0.12} S={S} t={t} seed={3} /><path d={kotak(1442, 710, 236, 9, 4)} fill="#ffe24a" /><path d={kotak(845, 800, 470, 9, 4)} fill="#ffe24a" /></g>}
        {t > n - 0.2 && <Cahaya x={bx - 10} y={by + 10} r={br * 0.9 + Math.sin(t * 7) * 10} c="#c0a8ff" o={0.5 * seg(t, n - 0.2, n + 0.2)} />}
      </Sumsum>
    </Layar>
  );
};

/* s11: pulau eritroblas */
const S11a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1360, 270]; const g = kata(word, "gather", 1.2), m = kata(word, "macrophage", 6);
  return (
    <Layar t={t} dur={dur} z={[1.02, 1.08]}>
      <Sumsum S={S} t={t} kosong={[[880, 530, 520]]} tetangga={false}>
        <Pulau x={880} y={535} r={175} S={S} t={t} kumpul={seg(t, g - 0.8, g + 1.4)} naik={seg(t, g + 1.2, m + 0.2, Easing.out(Easing.cubic))} tahap={() => 0} rangkul={0.25} />
      </Sumsum>
    </Layar>
  );
};
const S11b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1360, 260]; const a = kata(word, "arms", 1.2);
  return (
    <Layar t={t} dur={dur} z={[1.08, 1.16]} c={[900, 540]}>
      <Sumsum S={S} t={t} kosong={[[880, 535, 520]]} tetangga={false}>
        <Pulau x={880} y={535} r={175} S={S} t={t} tahap={() => 0} rangkul={mix(0.25, 1.05, seg(t, a - 0.4, a + 1, Easing.out(Easing.back(1.2))))} />
      </Sumsum>
    </Layar>
  );
};

/* s12: besi, sinyal, pembelahan, hemoglobin menumpuk */
const S12: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1300, 250]; const iron = kata(word, "iron", 1.3), div = kata(word, "divides", 4.8), hb = kata(word, "hemoglobin", 7);
  const pisah = seg(t, div - 0.2, div + 1.1), isi = seg(t, div + 0.6, hb + 1);
  const anak = (i: number) => { const dx = [-1, 1][i % 2] * 125 * pisah, dy = (i ? 70 : -70) * pisah; return [1260 + dx, 520 + dy] as const; };
  return (
    <Layar t={t} dur={dur} z={[1.05, 1.1]} c={[960, 520]}>
      <Sumsum S={S} t={t} kosong={[[760, 520, 600]]} tetangga={false} pembuluh={false} tulangDepan={false}>
        <MakrofagKaya x={300} y={600} r={270} S={S} t={t} lengan={[[-8, 2.35, -0.22], [36, 1.2, 0.5], [-62, 0.9, -0.5], [150, 0.8, 0.4]]} />
        {Array.from({ length: 9 }, (_, i) => { const u = ((t - iron + 0.6) * 0.42 - i * 0.12) % 1.1; if (t < iron - 0.6 + i * 0.25 || u < 0 || u > 1) return null; const x = mix(480, 1150, u), y = mix(590, 520, u) - Math.sin(u * 3.14) * 80; return <g key={i}><circle cx={x} cy={y} r={30} fill="#ffb347" opacity={0.2} /><path d={gumpal(x, y, 17, 15, i, 0.15, 7)} fill="#7a4a1c" /><circle cx={x + 5} cy={y - 5} r={6} fill="#ffc46a" /></g>; })}
        {pisah < 0.05 ? <SelMuda x={1260} y={520} r={210} tahap={0} S={S} t={t} seed={30} /> : [0, 1].map((i) => { const [x, y] = anak(i); return <g key={i}><SelMuda x={x} y={y} r={150} tahap={1} S={S} t={t} seed={31 + i} />{Array.from({ length: Math.floor(isi * 9) }, (_, j) => <Hemoglobin key={j} x={x + Math.cos(j * 2.4 + i) * (55 + (j % 3) * 25) + 25} y={y + Math.sin(j * 2.4 + i) * (55 + (j % 3) * 22) - 10} s={17} S={S} t={t} seed={j + i * 20} />)}</g>; })}
        <SelMuda x={1650} y={330} r={92} tahap={1} S={S} t={t} seed={38} /><SelMuda x={1010} y={200} r={80} tahap={0} S={S} t={t} seed={39} />
      </Sumsum>
    </Layar>
  );
};

/* s13: inti memadat */
const S13: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1350, 280]; const tg = kata(word, "tighter", 3), tenth = kata(word, "tenth", 7.6);
  const p = seg(t, tg - 0.6, tenth - 0.2, Easing.inOut(Easing.sin)); const x = 960, y = 525, r0 = 330, r = mix(r0, 158, p);
  return (
    <Layar t={t} dur={dur} z={[1, 1.1]} c={[960, 520]}>
      <Dalam S={S} t={t} w={["#57041a", "#a50e2a", "#dc2c3c", "#ff8e48"]}>
        {Array.from({ length: 14 }, (_, i) => <Hemoglobin key={i} x={230 + (i % 2) * 150 + (i > 6 ? 1320 : 0) + R(i, 3) * 90} y={170 + (i % 7) * 118} s={30} S={S} t={t} seed={i} k={0.2} />)}
        {p > 0.1 && <circle cx={x} cy={y} r={r0} fill="none" stroke="#ffe0c8" strokeWidth={7} strokeDasharray="24 22" strokeLinecap="round" opacity={0.75 * seg(p, 0.1, 0.4)} />}
        <Cahaya x={x} y={y} r={r * 1.8} c="#7a5cff" o={0.45} />
        <Organ d={gumpal(x, y, r, r * 0.96, 71, 0.035, 12, t)} x={x} y={y} r={r} w={p > 0.7 ? W.inti : ["#2c1470", "#523cb4", "#9478ee", "#e0d4ff"]} S={S}>
          {Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, q = r * Math.sqrt((i + 0.5) / 23) * mix(0.86, 0.74, p), px = x + Math.cos(a + Math.sin(t * 0.8 + i) * 0.1) * q, py = y + Math.sin(a) * q, pj = mix(96, 20, p), tb = mix(13, 36, p);
            return <path key={i} d={tirus([pj * 0.5, Math.sin(i + t) * 42 * (1 - p)], [pj, Math.cos(i * 2 + t * 0.7) * 30 * (1 - p)], tb, tb * 0.85)} transform={`translate(${px - pj / 2} ${py}) rotate(${R(i, 9) * 360} ${pj / 2} 0)`} fill={i % 3 ? W.inti[0] : W.inti[2]} />; })}
        </Organ>
        {t > tenth - 0.2 && <g><Angka x={x + 470} y={y - 230} teks="1/10" s={130} p={pop(t, tenth - 0.2, 0.3)} c="#ffe24a" /><Angka x={x + 470} y={y - 160} teks="of its volume" s={42} p={pop(t, tenth - 0.1, 0.3)} /></g>}
      </Dalam>
    </Layar>
  );
};

/** langkah berurutan: hanya label terbaru yang tampil, supaya aksinya tidak tertutup */
const Langkah: React.FC<{ daftar: string[]; x: number; y: number }> = ({ daftar, x, y }) => {
  const { label } = useShot(); const p = daftar.map((d) => label(d));
  return <g>{daftar.map((d, i) => { const ganti = p.slice(i + 1).some((v) => v > 0.02); return ganti ? null : <Pill key={d} x={x} y={y} text={d} p={p[i]} bg={["#e2573d", "#2d8a86", "#3d78b0", "#7a68b8"][i % 4]} ptr="none" size={46} />; })}</g>;
};

/* s14: hero, pelontaran inti (Short 1) */
const S14: React.FC = () => {
  const { t, dur, word, vertical } = useShot();
  const side = kata(word, "side", 8.5), ring = kata(word, "ring", 10.5), keluar = kata(word, "squeezed", 15.5), putus = kata(word, "breaks", 19.5);
  const g = vertical ? { x: 1070, y: 520, r: 192, S: [950, 380] as V2 } : { x: 1200, y: 500, r: 270, S: [940, 290] as V2 };
  const arah = vertical ? [-0.46, 0.89] : [-0.9, 0.43];
  const awal = seg(t, 0.2, side + 0.8), leher = seg(t, ring - 0.4, putus, Easing.inOut(Easing.sin)), lepas = seg(t, putus, putus + 0.7, Easing.out(Easing.back(1.7)));
  const d1 = mix(g.r * 1.16, g.r * 1.52, seg(t, ring, keluar)) + seg(t, keluar, putus) * g.r * 0.46;
  const rn = g.r * 0.43;
  const gtr = Math.sin(t * 26) * 3 * (leher - lepas);
  const jauh = mix(d1, g.r * 2.45, lepas), ix = g.x + arah[0] * jauh, iy = g.y + arah[1] * jauh;
  const cam = mix(1, vertical ? 1.05 : 1.09, seg(t, 0, dur));
  return (
    <Layar t={t} dur={dur} v={0.5}>
      <g transform={`translate(${g.x - 150} ${g.y + 80}) scale(${cam}) translate(${-(g.x - 150)} ${-(g.y + 80)})`}>
        <Sumsum S={g.S} t={t} kosong={[[g.x, g.y, g.r * 1.15], [g.x + arah[0] * g.r * 2, g.y + arah[1] * g.r * 2, g.r * 0.8]]} vertical={vertical}>
          {!vertical && <Pulau x={250} y={290} r={126} S={g.S} t={t} />}
          {vertical && <g><SelMuda x={790} y={330} r={56} tahap={0} S={g.S} t={t} seed={3} /><SelMuda x={1255} y={860} r={60} tahap={2} S={g.S} t={t} seed={9} /></g>}
          <g transform={`translate(${gtr} ${-gtr})`}>
            {t < ring - 0.4 ? <g>
              <Cahaya x={g.x} y={g.y} r={g.r * 1.9} c="#ff4a62" o={0.38} />
              <Organ d={gumpal(g.x, g.y, g.r * (1 + awal * 0.02), g.r * 0.94, 41, 0.055, 11, t)} x={g.x} y={g.y} r={g.r} w={BADAN} S={g.S} terang>
                {Array.from({ length: 14 }, (_, i) => { const a = i * 2.4 + 1, q = g.r * Math.sqrt((i + 1.2) / 16) * 0.78, k = g.r * (0.05 + R(i, 91) * 0.08); return <path key={i} d={gumpal(g.x + Math.cos(a) * q, g.y + Math.sin(a) * q, k, k * 0.7, 140 + i, 0.22, 7, t)} fill={i % 2 ? "#ff6a48" : "#c01834"} opacity={0.5} />; })}
                <Cahaya x={g.x + arah[0] * g.r * 0.52 * awal} y={g.y + arah[1] * g.r * 0.52 * awal} r={rn * 1.7} c="#8a5cff" o={0.7} />
                <Organ d={gumpal(g.x + arah[0] * g.r * 0.5 * awal, g.y + arah[1] * g.r * 0.5 * awal, rn * 0.95, rn * 0.9, 63, 0.045, 10, t)} x={g.x} y={g.y} r={rn} w={W.inti} S={g.S}>
                  {Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, q = rn * Math.sqrt((i + 0.6) / 12) * 0.68, k = rn * (0.13 + R(i, 73) * 0.13); return <path key={i} d={gumpal(g.x + arah[0] * g.r * 0.5 * awal + Math.cos(a) * q, g.y + arah[1] * g.r * 0.5 * awal + Math.sin(a) * q, k, k * 0.74, 80 + i, 0.22, 7)} fill={i % 3 ? W.inti[0] : W.inti[2]} opacity={0.6} />; })}
                </Organ>
              </Organ>
              <path d={sabit(g.x, g.y, g.r * 0.84, g.r * 0.79, -112, -46, 0.065)} fill="#ffe4cc" opacity={0.9} />
            </g> : lepas <= 0 ? <HeroLontar x={g.x} y={g.y} r={g.r} ix={g.x + arah[0] * d1} iy={g.y + arah[1] * d1} S={g.S} t={t} /> : <g>
              <Cahaya x={g.x} y={g.y} r={g.r * 1.9} c="#ff4a62" o={0.38} />
              <Organ d={gumpal(g.x - arah[0] * lepas * 40, g.y - arah[1] * lepas * 40, g.r * (1 + Math.sin((t - putus) * 14) * 0.05 * Math.exp(-(t - putus) * 3)), g.r * 0.92, 41, 0.075, 11, t)} x={g.x} y={g.y} r={g.r} w={BADAN} S={g.S} terang>
                <path d={gumpal(g.x + arah[0] * g.r * 0.72, g.y + arah[1] * g.r * 0.72, g.r * 0.34, g.r * 0.3, 9, 0.1, 9, t)} fill={BADAN[1]} opacity={0.7} />
                {Array.from({ length: 12 }, (_, i) => { const a = i * 2.4 + 1, q = g.r * Math.sqrt((i + 1.2) / 14) * 0.74, k = g.r * (0.05 + R(i, 91) * 0.1); return <path key={i} d={gumpal(g.x + Math.cos(a) * q, g.y + Math.sin(a) * q, k, k * 0.7, 140 + i, 0.22, 7, t)} fill={i % 2 ? "#ff6a48" : "#c01834"} opacity={0.5} />; })}
              </Organ>
              <path d={sabit(g.x, g.y, g.r * 0.84, g.r * 0.79, -112, -46, 0.065)} fill="#ffe4cc" opacity={0.9} />
              <Paket x={ix} y={iy} r={rn} S={g.S} t={t} />
              <Cahaya x={g.x + arah[0] * g.r * 1.35} y={g.y + arah[1] * g.r * 1.35} r={g.r * 0.8} c="#fff0a8" o={0.9 * (1 - seg(t, putus, putus + 0.8))} />
            </g>}
          </g>
        </Sumsum>
      </g>
      <Langkah daftar={["DNA AND ALL", "ONE SIDE", "TIGHTENING RING", "BREAKS AWAY"]} x={vertical ? 1010 : 960} y={vertical ? 200 : 140} />
    </Layar>
  );
};

/* s15: sinyal dan ditelan (Short 1) */
const S15a: React.FC = () => {
  const { t, dur, word, vertical } = useShot(); const eat = kata(word, "eat", 3.6), takes = kata(word, "takes", 6.6);
  const g = vertical ? { S: [960, 300] as V2, mx: 1100, my: 370, mr: 105, px: 920, py: 650, pr: 100 } : { S: [1010, 260] as V2, mx: 1430, my: 500, mr: 230, px: 600, py: 560, pr: 150 };
  const raih = seg(t, takes - 0.7, takes + 0.1, Easing.out(Easing.cubic)), tarik = seg(t, takes + 0.2, takes + 1.8, Easing.inOut(Easing.cubic));
  const px = mix(g.px, g.mx - (vertical ? 20 : 90), tarik), py = mix(g.py, g.my + (vertical ? 60 : 20), tarik), pr = mix(g.pr, g.pr * 0.55, tarik);
  const a = (Math.atan2(g.py - g.my, g.px - g.mx) * 180) / Math.PI;
  const jarak = Math.hypot(g.px - g.mx, g.py - g.my);
  return (
    <Layar t={t} dur={dur} z={[1.02, 1.08]} c={[960, 540]}>
      <Sumsum S={g.S} t={t} kosong={[[g.mx, g.my, g.mr * 1.5], [g.px, g.py, g.pr * 1.6]]} tetangga={false} vertical={vertical}>
        <MakrofagKaya x={g.mx} y={g.my} r={g.mr} S={g.S} t={t} lengan={[[a, mix(0.7, jarak / g.mr - 0.9, raih) * (1 - tarik) + 0.5 * tarik, 0.18], [a + 55, 0.9, -0.5], [a - 60, 0.9, 0.5], [a + 170, 0.8, 0.4], [a - 130, 0.8, -0.4]]} />
        <Paket x={px} y={py + Math.sin(t * 1.4) * 8 * (1 - tarik)} r={pr} S={g.S} t={t} tanda={seg(t, eat - 0.8, eat + 0.4) * (1 - tarik * 0.5)} />
        {tarik > 0.75 && <path d={gumpal(px, py, pr * 1.6, pr * 1.5, 5, 0.08, 9, t)} fill="#0b6a74" opacity={(tarik - 0.75) * 2.4} />}
      </Sumsum>
    </Layar>
  );
};
const S15b: React.FC = () => {
  const { t, dur, word, vertical } = useShot(); const m = kata(word, "million", 1.6); const S: V2 = [960, 250];
  const pulau = vertical ? [[850, 560, 52], [1100, 750, 62], [860, 880, 44], [1180, 520, 40], [1010, 360, 34], [1210, 960, 38]] : [[330, 430, 74], [760, 640, 92], [1230, 420, 66], [1610, 660, 78], [980, 270, 44], [200, 780, 56], [1790, 350, 48], [1300, 820, 52]];
  const n = Math.round(seg(t, 0.2, m + 0.7, Easing.out(Easing.quad)) * 2000000);
  return (
    <Layar t={t} dur={dur} z={[1.18, 1]}>
      <Sumsum S={S} t={t} kosong={pulau.map(([x, y, r]) => [x, y, r * 2.6] as [number, number, number])} tetangga={false} pembuluh={false} vertical={vertical}>
        {pulau.map(([x, y, r], i) => { const k = (t * 0.9 + i * 0.37) % 1.4, p = clamp(k / 0.9); return <g key={i}><Pulau x={x} y={y} r={r} S={S} t={t + i} n={5} /><g opacity={k < 0.95 ? 1 : 0}><Paket x={mix(x + r * 2.1, x + r * 0.3, p)} y={mix(y - r * 1.5, y, p)} r={r * 0.32 * (1 - p * 0.5)} S={S} t={t} /></g></g>; })}
        <ellipse cx={960} cy={vertical ? 320 : 212} rx={vertical ? 290 : 430} ry={vertical ? 104 : 128} fill="#160a3c" opacity={0.62} />
        <Angka x={960} y={vertical ? 290 : 180} teks={n.toLocaleString("en-US")} s={vertical ? 82 : 120} c="#ffe24a" />
        <Angka x={960} y={vertical ? 372 : 272} teks="every second" s={vertical ? 44 : 52} />
      </Sumsum>
    </Layar>
  );
};

/* s16: aturan makrofag */
const S16a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 220]; const sg = kata(word, "signal", 4.4), tk = kata(word, "taken", 5.6);
  const raihKiri = seg(t, 1, 1.8) * (1 - seg(t, 2.2, 3)), tarik = seg(t, sg, tk + 1, Easing.inOut(Easing.cubic)), raihKanan = seg(t, 2.4, 3.2) * (1 - seg(t, 3.5, 4.2));
  return (
    <Layar t={t} dur={dur} z={[1, 1.05]}>
      <Sumsum S={S} t={t} kosong={[[960, 520, 300], [330, 560, 250], [1590, 560, 250]]} tetangga={false}>
        <MakrofagKaya x={960} y={500} r={215} S={S} t={t} lengan={[[176, mix(1.0 + raihKiri * 0.6, 1.75, seg(t, sg - 0.4, sg + 0.1)) * (1 - tarik * 0.6), 0.25], [4, 1.0 + raihKanan * 0.7, -0.25], [120, 0.8, 0.5], [60, 0.8, -0.5], [-90, 0.7, 0.4]]} />
        <Paket x={mix(330, 800, tarik)} y={560} r={mix(120, 66, tarik)} S={S} t={t} tanda={1 - tarik * 0.6} />
        <SelMuda x={1600} y={560} r={150} tahap={2} S={S} t={t} seed={60} />
      </Sumsum>
    </Layar>
  );
};
const S16b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1100, 240]; const al = kata(word, "alone", 5.4), per = kata(word, "proteins", 2.8);
  const datang = seg(t, al - 1.8, al - 0.5), mundur = seg(t, al - 0.2, al + 0.6, Easing.out(Easing.back(1.4)));
  return (
    <Layar t={t} dur={dur} z={[1.04, 1.12]} c={[1000, 530]}>
      <Sumsum S={S} t={t} kosong={[[1150, 560, 560]]} tetangga={false} pembuluh={false}>
        <MakrofagKaya x={150} y={620} r={200} S={S} t={t} lengan={[[-5, mix(1.2, 2.35, datang) - mundur * 0.9, -0.15], [55, 0.8, 0.5], [-70, 0.8, -0.5]]} />
        <SelMuda x={1280} y={540} r={330} tahap={2} S={S} t={t} seed={60} />
        {Array.from({ length: 7 }, (_, i) => { const an = Math.PI * 0.62 + i * 0.25, x = 1280 + Math.cos(an) * 336, y = 540 + Math.sin(an) * 320, k = pop(t, per - 0.4 + i * 0.13, 0.25), nyala = i === 3;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${(an * 180) / Math.PI + 90}) scale(${k * (nyala ? 1.5 : 1)})`}>{nyala && <circle cx={0} cy={-24} r={46} fill="#7ffff0" opacity={0.25 + 0.2 * seg(t, al - 0.6, al)} />}<path d={kotak(-5, -22, 10, 28, 5)} fill="#2cc2ac" /><path d="M-18 -42Q0 -52 18 -42Q18 -22 0 -14Q-18 -22 -18 -42Z" fill="#5ff0dc" /></g>; })}
      </Sumsum>
    </Layar>
  );
};

/* s17: re-hook, sel muda keluar */
export const Retik: React.FC<{ x: number; y: number; r: number; S: V2; t: number; sisa?: number; kulit?: number; isi?: boolean }> = ({ x, y, r, S, t, sisa = 1, kulit = 1, isi }) => {
  const d = gumpal(x, y, r * (1 + kulit * 0.06), r * (0.78 + kulit * 0.12), 77, 0.02 + kulit * 0.14, 11, t);
  return (
    <g>
      <Organ d={d} x={x} y={y} r={r} w={BADAN} S={S} terang>
        {!isi && <path d={bulat(x, y, r * 0.42, r * 0.34)} fill={BADAN[1]} opacity={0.5 * (1 - kulit)} />}
        {isi && <Cahaya x={x} y={y} r={r} c="#ffb0a0" o={0.35} />}
        {isi && Array.from({ length: 10 }, (_, i) => { const a = i * 2.4, q = r * (0.2 + (i % 4) * 0.15), px = x + Math.cos(a + t * 0.25) * q, py = y + Math.sin(a + t * 0.25) * q * 0.8; if (i / 10 >= sisa) return null;
          return i % 3 === 0 ? <g key={i} transform={`translate(${px} ${py}) rotate(${i * 47 + t * 12})`}><path d={kotak(-r * 0.15, -r * 0.072, r * 0.3, r * 0.144, r * 0.072)} fill="#2cc27c" /><path d={`M${-r * 0.1} 0l${r * 0.035} ${-r * 0.035}l${r * 0.035} ${r * 0.07}l${r * 0.035} ${-r * 0.07}l${r * 0.035} ${r * 0.07}l${r * 0.035} ${-r * 0.035}`} stroke="#c4f59a" strokeWidth={r * 0.02} fill="none" /></g> : <g key={i}><circle cx={px} cy={py} r={r * 0.062} fill="#d8a8f0" /><circle cx={px + r * 0.08} cy={py + r * 0.03} r={r * 0.044} fill="#a878d8" /></g>; })}
      </Organ>
      <path d={sabit(x, y, r * 0.82, r * 0.72, -128, -66, 0.07)} fill="#ffe4cc" opacity={0.85} />
    </g>);
};
const S17a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1250, 300]; const f = kata(word, "finished", 2.8);
  const p = seg(t, 0.6, dur + 0.4);
  return (
    <Layar t={t} dur={dur} pan={[-80, 0]}>
      <Sumsum S={S} t={t} kosong={[[900, 550, 330]]} tetangga={false}>
        <Pulau x={330} y={400} r={135} S={S} t={t} />
        <Retik x={mix(620, 1330, p)} y={mix(480, 690, p) + Math.sin(t * 3) * 14} r={175} S={S} t={t} />
        {t > f - 0.2 && <Cahaya x={mix(620, 1330, p)} y={mix(480, 690, p)} r={260} c="#ffe24a" o={0.22 * seg(t, f - 0.2, f + 0.3)} />}
      </Sumsum>
    </Layar>
  );
};
const S17b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1260, 360]; const lf = kata(word, "leftover", 3.4);
  return (
    <Layar t={t} dur={dur} z={[1, 1.14]} c={[960, 520]}>
      <Lorong S={S} t={t} arus={0.8}>
        <Retik x={mix(560, 960, seg(t, 0, 2))} y={530} r={330} S={S} t={t} isi={t > 1.4} />
        {t > lf - 0.3 && <Cahaya x={960} y={530} r={300 + Math.sin(t * 5) * 14} c="#c8f8ff" o={0.22} />}
      </Lorong>
    </Layar>
  );
};

/* s18: pembersihan dan penyusutan */
const S18a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1300, 320]; const two = kata(word, "two", 1.2);
  const p = seg(t, 0.4, dur, Easing.linear);
  return (
    <Layar t={t} dur={dur} z={[1.06, 1.1]}>
      <Lorong S={S} t={t} arus={0.5}>
        <Retik x={900} y={530} r={320} S={S} t={t} isi sisa={1 - p} />
        {Array.from({ length: 10 }, (_, i) => { const mulai = 0.5 + i * (dur - 1.4) / 10, u = clamp((t - mulai) / 1.6); if (u <= 0 || u >= 1) return null; const a = i * 2.4, x = 900 + Math.cos(a) * mix(120, 640, u), y = 530 + Math.sin(a) * mix(90, 380, u);
          return <g key={i} opacity={1 - u * 0.6}><circle cx={x} cy={y} r={48} fill="#ff9a8a" opacity={0.5} /><circle cx={x} cy={y} r={34} fill="#c02c44" /><circle cx={x - 6} cy={y + 4} r={14} fill={i % 3 === 0 ? "#2cc27c" : "#d8a8f0"} /></g>; })}
        {[0, 1].map((i) => { const on = seg(t, two + i * 0.7, two + i * 0.7 + 0.3); return <g key={i}><circle cx={820 + i * 280} cy={170} r={52} fill={on > 0.5 ? "#ffd23f" : "#4c347c"} /><text x={820 + i * 280} y={190} textAnchor="middle" fontFamily="'Avenir Next',sans-serif" fontWeight={800} fontSize={54} fill={on > 0.5 ? "#4a2a00" : "#c8b0ff"}>{i + 1}</text></g>; })}
      </Lorong>
    </Layar>
  );
};
const S18b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1300, 320]; const th = kata(word, "thirty", 1.6);
  const k = seg(t, 0.6, dur - 0.6); const r = mix(320, 255, k);
  return (
    <Layar t={t} dur={dur}>
      <Lorong S={S} t={t} arus={0.5}>
        {k < 0.8 ? <Retik x={960} y={530} r={r} S={S} t={t} kulit={1 - k} /> : <Eritrosit x={960} y={530} r={mix(270, 255, (k - 0.8) * 5)} tilt={0.18} rot={-12} S={S} t={t} seed={2} />}
        {Array.from({ length: 16 }, (_, i) => { const mulai = 0.4 + (i / 16) * (dur - 1.4), u = clamp((t - mulai) / 1.4); if (u <= 0 || u >= 1) return null; const a = i * 2.4, x = 960 + Math.cos(a) * mix(r, r + 280, u), y = 530 + Math.sin(a) * mix(r * 0.86, r + 170, u);
          return <path key={i} d={gumpal(x, y, 30 - u * 14, 18 - u * 8, i, 0.3, 6)} fill="#ff6a5e" opacity={1 - u} />; })}
      </Lorong>
    </Layar>
  );
};

/* s19: bentuk akhir */
export const Potongan: React.FC<{ x: number; y: number; s: number; S: V2 }> = ({ x, y, s, S }) => {
  const d = `M${x - s} ${y}C${x - s} ${y - s * 0.34} ${x - s * 0.62} ${y - s * 0.36} ${x - s * 0.4} ${y - s * 0.24}C${x - s * 0.18} ${y - s * 0.12} ${x + s * 0.18} ${y - s * 0.12} ${x + s * 0.4} ${y - s * 0.24}C${x + s * 0.62} ${y - s * 0.36} ${x + s} ${y - s * 0.34} ${x + s} ${y}C${x + s} ${y + s * 0.34} ${x + s * 0.62} ${y + s * 0.36} ${x + s * 0.4} ${y + s * 0.24}C${x + s * 0.18} ${y + s * 0.12} ${x - s * 0.18} ${y + s * 0.12} ${x - s * 0.4} ${y + s * 0.24}C${x - s * 0.62} ${y + s * 0.36} ${x - s} ${y + s * 0.34} ${x - s} ${y}Z`;
  return <g><Organ d={d} x={x} y={y} r={s * 0.34} w={DARAH} S={S} terang />{Array.from({ length: 40 }, (_, i) => { const u = -0.9 + (i / 39) * 1.8, h = Math.abs(u) > 0.4 ? 0.24 : 0.09; return <circle key={i} cx={x + u * s} cy={y + (R(i, 5) - 0.5) * s * h * 1.7} r={s * 0.012 + R(i, 6) * s * 0.01} fill="#ff8a62" opacity={0.7} />; })}</g>;
};
const S19a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 220]; const th = kata(word, "thousandths", 2.6), rim = kata(word, "rim", 5), hole = kata(word, "hole", 7.6);
  const belah = seg(t, hole - 1.4, hole - 0.6);
  const miring = t < rim - 0.6 ? 0.08 : mix(0.08, 0.62, seg(t, rim - 0.6, rim + 0.8)) * (1 - belah) + 0.08 * belah;
  return (
    <Layar t={t} dur={dur} z={[1, 1.05]}>
      <Panggung S={S} t={t} lantai={800}>
        <ellipse cx={960} cy={820} rx={430} ry={50} fill="#08021e" opacity={0.5} />
        {belah < 0.5 ? <g><Eritrosit x={960} y={510} r={320} tilt={miring} rot={-8} S={S} t={t} seed={2} />{t > th - 0.2 && t < rim + 0.4 && <g opacity={seg(t, th - 0.2, th + 0.2)}><path d={kotak(640, 880, 640, 10, 5)} fill="#ffe24a" /><path d={kotak(640, 860, 9, 50, 4)} fill="#ffe24a" /><path d={kotak(1271, 860, 9, 50, 4)} fill="#ffe24a" /></g>}</g>
          : <g><Potongan x={960} y={510} s={520} S={S} /><path d={kotak(780, 506, 360 * seg(t, hole - 0.3, hole + 0.3), 9, 4)} fill="#ffe24a" /></g>}
      </Panggung>
    </Layar>
  );
};
const S19b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 200]; const sf = kata(word, "surface", 1.8);
  return (
    <Layar t={t} dur={dur} z={[1, 1.06]}>
      <Panggung S={S} t={t} lantai={800}>
        <ellipse cx={570} cy={805} rx={280} ry={40} fill="#08021e" opacity={0.5} /><ellipse cx={1370} cy={805} rx={250} ry={36} fill="#08021e" opacity={0.5} />
        <Eritrosit x={570} y={530} r={265} tilt={0.34} rot={-10} S={S} t={t} seed={2} />
        <Organ d={bulat(1370, 540, 215)} x={1370} y={540} r={215} w={["#3c2c5c", "#6a5890", "#a494c4", "#e8e0fa"]} S={S} terang />
        {Array.from({ length: 26 }, (_, i) => { const kiri = i < 18, u = seg(t, 0.4 + (i % 13) * 0.16, 1.5 + (i % 13) * 0.16); const a = -Math.PI * 0.95 + (i % (kiri ? 18 : 8)) * (Math.PI * 0.9) / (kiri ? 17 : 7);
          const tx = kiri ? 570 + Math.cos(a) * 270 : 1370 + Math.cos(a) * 222, ty = kiri ? 530 + Math.sin(a) * 215 : 540 + Math.sin(a) * 222;
          return <Butiran key={i} x={mix(tx + Math.cos(a) * 330, tx, u)} y={mix(ty + Math.sin(a) * 330, ty, u)} r={15} o={clamp(u * 3)} />; })}
        {t > sf - 0.2 && <Cahaya x={570} y={500} r={360} c="#7ffff0" o={0.2 * seg(t, sf - 0.2, sf + 0.4)} />}
      </Panggung>
    </Layar>
  );
};

/* s20: tidak memakai oksigen muatannya */
const S20: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1280, 330]; const ex = kata(word, "expect", 0.8), none = kata(word, "none", 3.6), way = kata(word, "way", 6.6);
  const coret = seg(t, none - 0.3, none + 0.2), hilang = seg(t, none + 0.2, none + 0.9), masuk = seg(t, way - 1.4, way - 0.4);
  const x = mix(1270, 960, masuk), r = mix(230, 390, masuk);
  const butir = (cx: number, cy: number, rr: number, sedot: number) => Array.from({ length: 12 }, (_, i) => { const a = i * 0.524 + t * 0.2, q = rr * (0.8 - sedot * ((i % 3) * 0.2 + 0.2) * (0.5 + Math.sin(t * 3 + i) * 0.5)); return <Butiran key={i} x={cx + Math.cos(a) * q} y={cy + Math.sin(a) * q * 0.82} r={rr * 0.06} />; });
  return (
    <Layar t={t} dur={dur}>
      <Lorong S={S} t={t} arus={0.5}>
        {hilang < 1 && <g opacity={(1 - hilang) * 0.65}><Eritrosit x={580} y={520} r={230} tilt={0.14} S={S} t={t} w={["#4a3c6a", "#7a6a9c", "#aa9cc8", "#e0d8f4"]} seed={5} />{butir(580, 520, 230, seg(t, ex - 0.4, ex + 0.4))}<Coret x={580} y={520} r={260} p={coret} /></g>}
        <Eritrosit x={x} y={520} r={r} tilt={0.14} S={S} t={t} seed={2} />
        {butir(x, 520, r, 0)}
        {masuk > 0.5 && <g opacity={(masuk - 0.5) * 2}><Cahaya x={x} y={520} r={90 + Math.sin(t * 9) * 12} c="#fff0a0" o={0.95} />{[0, 1, 2, 3, 4].map((i) => { const a = i * 1.256 + t * 2; return <path key={i} d={gumpal(x + Math.cos(a) * 62, 520 + Math.sin(a) * 46, 15, 12, i, 0.2, 6)} fill="#ffd23f" />; })}</g>}
      </Lorong>
    </Layar>
  );
};

/* s20c: energi dari gula, jauh dari hemoglobin; muatan oksigen utuh */
const S20c: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1480, 300]; const sp = kata(word, "spark", 1.6);
  const px = 1480, py = 560;
  return (
    <Layar t={t} dur={dur} z={[1.02, 1.1]} c={[960, 540]}>
      <Dalam S={S} t={t} w={["#46020f", "#a8081f", "#d82430", "#ff8a3c"]}>
        {Array.from({ length: 17 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 17); return <Hemoglobin key={i} x={560 + Math.cos(a) * q * 470} y={520 + Math.sin(a) * q * 320} s={48} S={S} t={t} seed={i + 3} isi={4} />; })}
        <Cahaya x={px} y={py} r={300 + Math.sin(t * 6) * 24} c="#ffd23f" o={0.55} />
        <Organ d={gumpal(px, py, 128, 118, 33, 0.08, 10, t)} x={px} y={py} r={125} w={["#7a3c04", "#c4740a", "#ffc02c", "#fff2b0"]} S={S} terang />
        {Array.from({ length: 6 }, (_, i) => { const a = i * 1.047 + t * 1.6; return <path key={i} d={gumpal(px + Math.cos(a) * 196, py + Math.sin(a) * 150, 24, 19, i, 0.22, 6)} fill="#ffe478" />; })}
        {[0, 1, 2].map((i) => { const u = (t * 0.55 + i / 3) % 1, x = mix(1880, px + 90, u), y = mix(190 + i * 60, py - 50, u); return <g key={`g${i}`} opacity={1 - u * 0.5}><path d={`M${x} ${y - 30}L${x + 26} ${y - 15}V${y + 15}L${x} ${y + 30}L${x - 26} ${y + 15}V${y - 15}Z`} fill="#f4e8ff" /><circle cx={x} cy={y} r={9} fill="#c8a0e8" /></g>; })}
        {t > sp - 0.3 && <g opacity={seg(t, sp - 0.3, sp + 0.2)}><Angka x={px} y={310} teks="energy from sugar" s={56} /><Angka x={560} y={150} teks="oxygen stays on board" s={52} c="#9ffcec" /></g>}
      </Dalam>
    </Layar>
  );
};

/* s21: kapasitas dan hari pertama */
const S21a: React.FC = () => {
  const { t, dur, word, label } = useShot(); const S: V2 = [960, 260]; const mil = kata(word, "million", 2.4), four = kata(word, "four", 6.2), bil = kata(word, "billion", 9.6);
  const dekat = seg(t, four - 1.4, four - 0.5);
  const n = Math.round(seg(t, 0.4, mil + 0.5, Easing.out(Easing.quad)) * 300);
  return (
    <Layar t={t} dur={dur}>
      <Dalam S={S} t={t} w={["#46020f", "#a8081f", "#d82430", "#ff8a3c"]}>
        <g transform={`translate(960 520) scale(${mix(0.75, 1.35, seg(t, 0, dur))}) translate(-960 -520)`}>
          {Array.from({ length: 46 }, (_, i) => { const a = i * 2.4, q = 120 + Math.sqrt(i) * 130, kk = Math.min(0.62, 0.05 + i * 0.014); if (dekat > 0.5 && i < 7) return null; return <Hemoglobin key={i} x={960 + Math.cos(a) * q * 1.3} y={520 + Math.sin(a) * q * 0.7} s={Math.max(22, 62 - i)} S={S} t={t} seed={i + 5} k={kk} isi={seg(t, bil - 0.8, bil + 1) * 52 - i > 0 ? 4 : 0} />; })}
        </g>
        {dekat > 0 && <g transform={`translate(960 520) scale(${dekat}) translate(-960 -520)`}><Hemoglobin x={960} y={520} s={205} S={S} t={t} seed={1} isi={seg(t, four - 0.5, four + 1.4, Easing.linear) * 4} /></g>}
        {t < four - 1 ? <Angka x={960} y={230} teks={`${n} million`} s={120} c="#ffe24a" /> : t > bil - 0.2 && <g><Angka x={960} y={190} teks="1,000,000,000+" s={104} p={pop(t, bil - 0.2, 0.3)} c="#ffe24a" /><Angka x={960} y={262} teks="oxygen molecules" s={46} p={pop(t, bil - 0.1, 0.3)} /></g>}
        <Pill x={420} y={430} text="4 EACH" p={label("4 EACH")} bg="#2d8a86" ptr="none" size={46} />
      </Dalam>
    </Layar>
  );
};
const S21b: React.FC = () => {
  const { t, dur, word } = useShot(); const b = kata(word, "begun", 3.6);
  const pos = seg(t, 0.6, dur + 0.4) * 0.22;
  return <Layar t={t} dur={dur} z={[1.1, 1]} c={[500, 540]}><Peta t={t} nyala={[1 - pos * 2, pos * 4, 0.25, 0.25]} pos={pos} hari={t > b - 0.4 ? 1 / 120 : 0} sorotHari={seg(t, b - 0.3, b + 0.2)} />{t > b - 0.2 && <Angka x={960} y={600} teks="DAY 1" s={130} p={pop(t, b - 0.2, 0.3)} c="#ffe24a" />}</Layar>;
};

const o = (C: React.FC, labels?: Record<string, [number, number] | [number, number, "down" | "up" | "left" | "right" | "none"]> | "own", extra: object = {}) => shot(C, { ...(labels ? { labels } : {}), ...extra });
export const bab2 = {
  s10: [o(S10, { "PARENT CELL": [480, 240], "BIG NUCLEUS": [1060, 230], "2X WIDER": [1560, 380] }), null],
  s11: [o(S11a, { MACROPHAGE: [880, 280] }), null, o(S11b)],
  s12: [o(S12, { IRON: [800, 430], HEMOGLOBIN: [1300, 230] }), null],
  s13: [o(S13, "own"), null],
  s14: [o(S14, "own", { focus: 1010, drift: false }), null, null],
  s15: [o(S15a, { "EAT ME": [960, 200, "none"], SWALLOWED: [960, 200, "none"] }, { focus: 1010 }), null, o(S15b, "own", { focus: 960 })],
  s16: [o(S16a, { "EAT ME": [330, 380] }), null, o(S16b, { "LEAVE ME": [900, 270, "none"] })],
  s17: [o(S17a, { "NOT FINISHED": [960, 160, "none"] }), o(S17b, { LEFTOVERS: [640, 220, "none"], "POWER STATIONS": [1300, 220, "none"] })],
  s18: [o(S18a, { "1-2 DAYS": [960, 290, "none"] }), o(S18b, { "20-30% SHED": [1480, 300, "none"] })],
  s19: [o(S19a, { "7-8 MICRONS": [960, 160, "none"], "THICK RIM": [1250, 330], "NO HOLE": [960, 340] }), null, o(S19b, { "MORE SURFACE": [570, 140, "none"], "PER VOLUME": [570, 225, "none"] })],
  s20: [o(S20, { "USES SOME?": [580, 200], "USES NONE": [1270, 200] }), null, o(S20c, "own")],
  s21: [o(S21a, "own"), null, o(S21b, "own")],
};
export { Butiran, GADING, Hamparan, Langit, Pembuluh, Sunyi, TulangSpons, pudar, titikPeta };

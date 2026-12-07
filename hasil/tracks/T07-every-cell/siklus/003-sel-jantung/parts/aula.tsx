// T07 siklus 003: adegan aula peta jantung (E10): s22, s27, s28c, s30, s39a, s39c, s40, s47.
import React from "react";
import { Easing } from "remotion";
import { R, mix, seg, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Aksolotl } from "@r3/cast/T07";
import { Cahaya, Kapiler, LANGIT_OTOT, Organ, RIM, SelOtot, denyut } from "./jantung";
import { Eritrosit } from "../../001-sel-darah-merah/parts/biologi";
import { Aula, atau, posAula } from "./hero";
import { PROTAGONIS, Ruang } from "./dinding";

const f = (n: number) => n.toFixed(1);
const KULIT: [string, string, string, string] = ["#5a1c2a", "#b4584e", "#f0987a", "#ffd8b8"];

/** kepalan tangan, (x,y) tengah kepalan; peras 0..1 mengencang */
export const Kepalan: React.FC<{ x: number; y: number; r: number; t: number; peras?: number; getar?: number }> = ({ x, y, r, t, peras = 0, getar = 0 }) => {
  const s = 1 - 0.07 * peras, S: V2 = [-1.5, -2];
  return (
    <g transform={`translate(${f(x + Math.sin(t * 61) * getar * 6)} ${f(y + Math.sin(t * 47) * getar * 4)}) scale(${r * s} ${r * (2 - s)})`}>
      <path d="M-0.42 0.5L-0.5 1.9L0.5 1.9L0.46 0.5Z" fill={KULIT[1]} /><path d="M-0.42 0.5L-0.5 1.9L-0.22 1.9L-0.16 0.6Z" fill={KULIT[0]} />
      <Organ d="M-0.78 -0.3C-0.74 -0.72 -0.4 -0.78 -0.3 -0.6C-0.24 -0.86 0.14 -0.86 0.18 -0.62C0.28 -0.84 0.62 -0.76 0.62 -0.52C0.86 -0.6 0.98 -0.38 0.9 -0.14C0.96 0.34 0.7 0.72 0.24 0.78C-0.3 0.86 -0.72 0.6 -0.78 0.16Z" x={0} y={0} r={0.9} w={KULIT} S={S} terang />
      {[-0.3, 0.18, 0.62].map((a) => <path key={a} d={`M${a} -0.6Q${a + 0.06} -0.3 ${a - 0.02} -0.04`} stroke={KULIT[0]} strokeWidth={0.05} fill="none" strokeLinecap="round" />)}
      <path d="M-0.78 0.02C-0.4 -0.1 0.14 -0.12 0.4 0.08C0.5 0.28 0.3 0.4 0.12 0.34C-0.1 0.26 -0.46 0.34 -0.72 0.34Z" fill={KULIT[2]} />
      <path d="M-0.76 0.36C-0.46 0.36 -0.1 0.28 0.12 0.36C0.26 0.42 0.38 0.38 0.44 0.28C0.4 0.52 0.2 0.5 0.02 0.46C-0.2 0.42 -0.5 0.5 -0.72 0.52Z" fill={KULIT[0]} opacity={0.8} />
      <path d="M-0.7 -0.4C-0.62 -0.64 -0.46 -0.66 -0.38 -0.56M-0.22 -0.66C-0.1 -0.78 0.06 -0.76 0.1 -0.66M0.26 -0.64C0.38 -0.74 0.52 -0.7 0.55 -0.6" stroke={KULIT[3]} strokeWidth={0.06} fill="none" strokeLinecap="round" />
    </g>);
};

/* ---------------- s22 ---------------- */
export const S22: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wc = atau(word("cell"), 1.4), wf = atau(word("fist"), 3.6), wk = atau(word("thickest"), 6);
  const geser = vertical ? -50 : -60, P = posAula(vertical, geser), p = denyut(t, 1.2);
  const kep = seg(t, wf - 0.5, wf + 0.05, Easing.out(Easing.back(1.5)));
  const fx = vertical ? 1140 : P.x + 560, fy = vertical ? 590 : 520, fr = vertical ? 82 : 175;
  const alir = seg(t, wk + 0.2, wk + 0.8);
  // jalur darah: bilik kiri (kanan layar) -> aorta -> keluar
  const jalur = (u: number): V2 => { const a: V2 = [0.33, 0.28], b: V2 = [0.16, -0.5], c: V2 = [0.1, -1.05], d: V2 = [0.9, -1.05]; const q = (i: 0 | 1) => (1 - u) ** 3 * a[i] + 3 * (1 - u) ** 2 * u * b[i] + 3 * (1 - u) * u * u * c[i] + u ** 3 * d[i]; return [P.x + q(0) * P.r, P.y + q(1) * P.r]; };
  return <Aula t={t} cam={cam} vertical={vertical} geser={geser} nyala={0.5} peras={p} tebal={seg(t, wk - 0.3, wk + 0.3)} titik={seg(t, wc - 0.3, wc + 0.2)}>
    {alir > 0 && Array.from({ length: 16 }, (_, i) => { const u = (i / 16 + t * 0.55) % 1, [x, y] = jalur(u); return <g key={i} opacity={alir * Math.min(1, Math.sin(Math.PI * u) * 2)}><Cahaya x={x} y={y} r={30} c="#ff7a5a" o={0.8} /><circle cx={x} cy={y} r={P.r * 0.032} fill="#ffd8c0" /></g>; })}
    {kep > 0 && <g opacity={Math.min(1, kep)}><Cahaya x={fx} y={fy} r={fr * 2} c="#ffb060" o={0.4} /><Kepalan x={fx + (1 - kep) * 200} y={fy} r={fr} t={t} peras={p * 0.5} /></g>}
  </Aula>;
};

/* ---------------- s27 ---------------- */
const Ember: React.FC<{ x: number; y: number; s: number; isi: number; t: number; jam: number }> = ({ x, y, s, isi, t, jam }) => {
  const h = 330, atas = 150, bawah = 118, lv = h * 0.86 * isi, w = (q: number) => mix(bawah, atas, q);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <Cahaya x={0} y={-170} r={300} c="#ff6a5a" o={0.35} />
    <path d={`M${-atas} ${-h}C${-atas} ${-h - 190} ${atas} ${-h - 190} ${atas} ${-h}`} stroke="#c8b8d8" strokeWidth={12} fill="none" />
    <ellipse cx={0} cy={-h} rx={atas} ry={34} fill="#2a1038" />
    <path d={`M${-atas} ${-h}L${-bawah} 0A${bawah} 28 0 0 0 ${bawah} 0L${atas} ${-h}A${atas} 34 0 0 1 ${-atas} ${-h}Z`} fill="#6a4a82" />
    {isi > 0.01 && <g><path d={`M${-w(lv / h) + 12} ${-lv}L${-bawah + 12} -6A${bawah - 12} 24 0 0 0 ${bawah - 12} -6L${w(lv / h) - 12} ${-lv}Z`} fill="#c0283e" /><ellipse cx={0} cy={-lv} rx={w(lv / h) - 12} ry={22 + Math.sin(t * 9) * 3} fill="#ff5a64" /><path d={`M${-w(lv / h) + 26} ${-lv + 10}L${-bawah + 30} -18`} stroke="#ff9a8a" strokeWidth={14} strokeLinecap="round" opacity={0.7} /></g>}
    <path d={`M${-atas} ${-h}A${atas} 34 0 0 0 ${atas} ${-h}`} stroke="#f0d8f0" strokeWidth={11} fill="none" />
    <path d={`M${atas - 8} ${-h + 36}L${bawah - 6} -4`} stroke="#ffd8a8" strokeWidth={9} strokeLinecap="round" />
    {/* jam: satu menit */}
    <g transform="translate(0 -560)"><circle r={86} fill="#1a0d3d" /><circle r={70} fill="#fff0dc" />
      <path d={`M0 0L0 -70A70 70 0 ${jam > 0.5 ? 1 : 0} 1 ${f(Math.sin(jam * 2 * Math.PI) * 70)} ${f(-Math.cos(jam * 2 * Math.PI) * 70)}Z`} fill="#ffb060" opacity={jam >= 0.999 ? 0 : 0.8} />{jam >= 0.999 && <circle r={70} fill="#ffb060" opacity={0.8} />}
      <path d="M-6 0L0 -60L6 0Z" fill="#8a1c3a" transform={`rotate(${f(jam * 360)})`} /><circle r={9} fill="#8a1c3a" /></g>
  </g>);
};
export const S27: React.FC = () => {
  const { t, word, vertical, cam, dur } = useShot();
  const wf = atau(word("five"), 1.8), wm = atau(word("sixty"), 4.2);
  const pindah = seg(t, wm - 1.7, wm - 0.9, Easing.inOut(Easing.cubic)), geser = vertical ? mix(0, -95, pindah) : mix(0, -300, pindah), skala = vertical ? mix(1, 0.8, pindah) : mix(1, 0.88, pindah);
  const P = posAula(vertical, geser, skala), p = denyut(t, 0.95), isi = seg(t, wm - 0.8, Math.max(wm + 1.4, dur - 0.5), Easing.inOut(Easing.sin));
  const bx = vertical ? 1135 : 1400, by = vertical ? 770 : 800, bs = vertical ? 0.62 : 1;
  const tujuan: V2 = [bx, by - 340 * bs];
  return <Aula t={t} cam={cam} vertical={vertical} geser={geser} skala={skala} nyala={0.5} peras={p * 1.5} tebal={1}>
    <g opacity={pindah}><Ember x={bx} y={by} s={bs} isi={isi} t={t} jam={isi} /></g>
    {Array.from({ length: 22 }, (_, i) => { const u = (i / 22 + t * 0.7) % 1, a: V2 = [P.x + P.r * 0.12, P.y - P.r * 0.65];
      const ke: V2 = [mix(P.x + P.r * 1.55, tujuan[0], pindah), mix(P.y - P.r * 0.55, tujuan[1], pindah)], puncak = Math.min(a[1], ke[1]) - P.r * 0.55;
      const x = (1 - u) ** 2 * a[0] + 2 * u * (1 - u) * (a[0] + ke[0]) / 2 + u * u * ke[0], y = (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * puncak + u * u * ke[1];
      return <g key={i} opacity={seg(t, wf - 0.8, wf - 0.2) * Math.min(1, Math.sin(Math.PI * u) * 2.5)}><Cahaya x={x} y={y} r={26} c="#ff6a5a" o={0.8} /><circle cx={x} cy={y} r={9 + R(i, 2) * 7} fill="#ff7a6a" /></g>; })}
  </Aula>;
};

/* ---------------- pacemaker ---------------- */
/** bercak kecil sel ramping pucat di dinding atas serambi kanan (sisi kiri layar) (C07) */
export const Pemacu: React.FC<{ P: ReturnType<typeof posAula>; t: number; nyala: number; periode?: number }> = ({ P, t, nyala, periode = 1.15 }) => {
  const x = P.x - P.r * 0.36, y = P.y - P.r * 0.24, u = (t / periode) % 1, k = P.r;
  return (<g opacity={nyala}>
    <Cahaya x={x} y={y} r={k * (0.34 + 0.07 * denyut(t, periode))} c="#ffe24a" o={0.9} />
    {[0, 0.5].map((g) => { const q = (u + g) % 1; return <circle key={g} cx={x} cy={y} r={k * (0.08 + q * 0.62)} fill="none" stroke="#fff4a0" strokeWidth={k * 0.025 * (1 - q) + 1} opacity={(1 - q) * 0.9} />; })}
    {[[-0.045, -0.015, -28], [0, 0.012, -20], [0.048, -0.008, -34], [-0.012, -0.045, -24], [0.026, 0.044, -22], [-0.05, 0.034, -30]].map(([a, b, r], i) => <ellipse key={i} cx={x + a * k} cy={y + b * k} rx={k * 0.036} ry={k * 0.011} transform={`rotate(${r} ${x + a * k} ${y + b * k})`} fill={i % 2 ? "#fffbe0" : "#ffe890"} />)}
  </g>);
};
export const S28c: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("pacemaker"), 1.6), n = seg(t, w - 0.5, w + 0.1), P = posAula(vertical);
  return <Aula t={t} cam={cam} vertical={vertical} nyala={0.35} peras={denyut(t, 1.15, -0.18) * n} titik={0.5} depan={null}><Pemacu P={P} t={t} nyala={n} /></Aula>;
};

/* ---------------- s30 ---------------- */
export const S30: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("fist"), 3), geser = vertical ? -80 : -180, skala = vertical ? 0.82 : 1;
  const P = posAula(vertical, geser * seg(t, w - 1.1, w - 0.3, Easing.inOut(Easing.cubic)), mix(1, skala, seg(t, w - 1.1, w - 0.3)));
  const gs = geser * seg(t, w - 1.1, w - 0.3, Easing.inOut(Easing.cubic)), sk = mix(1, skala, seg(t, w - 1.1, w - 0.3));
  const jepit = seg(t, 0, 0.5, Easing.out(Easing.back(1.5))), kep = seg(t, w - 0.6, w, Easing.out(Easing.back(1.4))), kunci = seg(t, w, w + 0.4);
  const fx = vertical ? 1140 : 1370, fy = vertical ? 560 : 480, fr = vertical ? 86 : 190;
  // darah menunggu di depan dua lubang masuk di atas serambi
  const antre = [[-0.62, -0.86, -1], [0.62, -0.66, 1]] as const;
  return <Aula t={t} cam={cam} vertical={vertical} geser={gs} skala={sk} nyala={0.15} peras={1.35 * jepit} dingin={0.55} titik={0.7}>
    {antre.map(([a, b, s], k) => Array.from({ length: vertical ? 5 : 8 }, (_, i) => { const x = P.x + a * P.r + s * (i % 3) * P.r * 0.14 + s * Math.floor(i / 3) * P.r * 0.1 + Math.sin(t * 7 + i * 2 + k) * 4, y = P.y + b * P.r - Math.floor(i / 3) * P.r * 0.17 + (i % 3) * P.r * 0.05 + Math.sin(t * 5 + i) * 4; return <Eritrosit key={`${k}${i}`} x={x} y={y} r={P.r * 0.105} S={[960, 900]} tilt={0.3 + R(i + k * 9, 4) * 0.4} rot={R(i + k * 9, 5) * 90 - 45} t={t} seed={i + k * 20} />; }))}
    {kep > 0 && <g opacity={Math.min(1, kep)}><Cahaya x={fx} y={fy} r={fr * 2} c="#8a9aff" o={0.45} /><Kepalan x={fx + (1 - kep) * 220} y={fy} r={fr} t={t} peras={kunci * 1.2} getar={kunci} /></g>}
  </Aula>;
};

/* ---------------- s39 ---------------- */
export const S39a: React.FC = () => {
  const { t, vertical, cam, dur } = useShot();
  const pudarT = seg(t, 0.7, 1.5), coret = seg(t, 0.45, 0.85, Easing.inOut(Easing.cubic));
  const x = vertical ? 940 : 1330, y = vertical ? 205 : 280, geser = vertical ? 0 : -190;
  return <Aula t={t} cam={cam} vertical={vertical} geser={geser} titik={0.7}>
    <g transform={`translate(${x} ${y + Math.sin(t * 2) * 7}) rotate(-5) scale(${vertical ? 0.74 : 1.12})`} opacity={1 - 0.45 * pudarT}>
      <Cahaya x={0} y={0} r={300} c="#d8c8ff" o={0.35} />
      <path d="M-262 -66H222L282 0L222 66H-262Q-282 66 -282 46V-46Q-282 -66 -262 -66Z" fill="#ece0ff" opacity={0.9} />
      <circle cx={226} cy={0} r={13} fill="#4a2a6a" />
      <text x={-36} y={19} textAnchor="middle" fontSize={54} fontWeight={900} fill="#4a2a6a" fontFamily="inherit">NEVER RESTS</text>
      {coret > 0 && <path d={`M-300 26L${f(-300 + 600 * coret)} ${f(26 - 52 * coret)}`} stroke="#ff4a5e" strokeWidth={20} strokeLinecap="round" />}
    </g>
  </Aula>;
};
export const S39c: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const p = denyut(t, 1.35, -0.7), S: V2 = [vertical ? 1120 : 1460, 190];
  return <Ruang t={t} cam={cam} vertical={vertical} S={S} peras={p} palet={LANGIT_OTOT}>
    <Cahaya x={900} y={380} r={560} c="#ffb060" o={0.4 * (1 - p)} />
    <SelOtot x={900} y={370} L={vertical ? 520 : 760} a={-8} S={S} t={t} peras={p} rim w={PROTAGONIS} />
    <Kapiler y={735} x0={-300} x1={2220} h={170} S={S} t={t} jepit={p * 0.85} xj={940} lebarJepit={520} laju={210} />
    <SelOtot x={420} y={980} L={720} a={-4} S={S} t={t} peras={p * 0.7} haze={0.3} seed={8} />
    <SelOtot x={1460} y={990} L={720} a={5} S={S} t={t} peras={p * 0.7} haze={0.3} seed={9} />
    {Array.from({ length: 12 }, (_, i) => { const u = (R(i, 31) + t * 0.55) % 1, x = 560 + R(i, 32) * 760, y = mix(690, 380 + R(i, 33) * 80, u); return <g key={i} opacity={Math.sin(Math.PI * u) * (1 - p)}><Cahaya x={x} y={y} r={26} c="#ffd060" o={0.95} /><circle cx={x} cy={y} r={6} fill="#fff4c0" /></g>; })}
  </Ruang>;
};

/* ---------------- s40, s47 ---------------- */
export const S40: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const geser = vertical ? -70 : -170, miring = seg(t, 0.5, 1.2, Easing.inOut(Easing.back(1.6)));
  const x = vertical ? 1125 : 1245, y = vertical ? 750 : 825;
  return <Aula t={t} cam={cam} vertical={vertical} geser={geser} skala={vertical ? 0.88 : 1} peras={denyut(t, 1.05)} depan={null}>
    <ellipse cx={x} cy={y} rx={vertical ? 90 : 140} ry={18} fill="#200a3a" opacity={0.5} />
    <g transform={`rotate(${f(-11 * miring)} ${x} ${y - 100})`}><Aksolotl x={x} y={y} s={vertical ? 0.56 : 0.86} t={t} expr={miring > 0.5 ? "idea" : "neutral"} flip /></g>
  </Aula>;
};
export const S47: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("pacemaker"), 3.4), geser = vertical ? -50 : -170, P = posAula(vertical, geser, vertical ? 0.9 : 1);
  const muncul = seg(t, w - 1.7, w - 1.0, Easing.out(Easing.back(1.4))), tunjuk = seg(t, w - 0.6, w - 0.1);
  const x = vertical ? 1140 : 1290, y = vertical ? 750 : 830;
  return <Aula t={t} cam={cam} vertical={vertical} geser={geser} skala={vertical ? 0.9 : 1} nyala={0.4} peras={denyut(t, 1.15, -0.18)} titik={0.45}>
    <Pemacu P={P} t={t} nyala={seg(t, 0, 0.5)} />
    {muncul > 0 && <g opacity={Math.min(1, muncul)} transform={`translate(0 ${f((1 - muncul) * 150)})`}><Aksolotl x={x} y={y} s={vertical ? 0.56 : 0.86} t={t} expr={tunjuk > 0.5 ? "happy" : "idea"} flip /></g>}
    {tunjuk > 0 && Array.from({ length: 7 }, (_, i) => { const u = (i + 0.5) / 7; if (u > tunjuk) return null; const ax = x - (vertical ? 90 : 135), ay = y - (vertical ? 190 : 290), bx = P.x - P.r * 0.36 + P.r * 0.16, by = P.y - P.r * 0.24; return <circle key={i} cx={mix(ax, bx, u)} cy={mix(ay, by, u) - Math.sin(u * Math.PI) * 120} r={5 + 3 * Math.sin(t * 6 - i)} fill={RIM} />; })}
  </Aula>;
};

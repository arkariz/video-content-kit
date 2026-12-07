// T07 siklus 003: adegan metafora perahu (E8, C02/C21): s19, s28a, s28d, s32, s39b, s43.
import React from "react";
import { Easing } from "remotion";
import { R, mix, seg, useShot } from "@r3";
import { Buram, Cahaya, RIM } from "./jantung";
import { Laut, Perahu, atau } from "./hero";

const f = (n: number) => n.toFixed(1);
const dasar = (vertical: boolean) => ({ y: vertical ? 610 : 645, skala: vertical ? 0.45 : 1 });
const apung = (fase: number) => Math.sin(fase + 1) * 4;

export const S19: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const fase = t * 3.2, d = dasar(vertical);
  return <Laut t={t} cam={cam} vertical={vertical} sx={vertical ? 800 : 560} dermaga={1560}><Perahu t={t} fase={fase} x={(vertical ? 920 : 760) + t * 26} y={d.y + 30 + apung(fase)} skala={d.skala * 0.96} /></Laut>;
};

/** otak di pantai jauh dan garis sinyalnya yang dicoret: perintah tidak datang dari otak (C07) */
export const S28a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("brain"), 3.4), fase = t * 2.8, d = dasar(vertical);
  const muncul = seg(t, w - 1.3, w - 0.7, Easing.out(Easing.back(1.4))), garis = seg(t, w - 0.7, w + 0.1), coret = seg(t, w + 0.15, w + 0.45, Easing.out(Easing.back(2)));
  const bx = vertical ? 1070 : 1450, by = vertical ? 285 : 300;
  const px = 960 + 612 * d.skala, py = d.y - 40 * d.skala;
  const jalur = (u: number) => [mix(bx - 90, px, u), mix(by + 50, py - 20, u) - Math.sin(u * Math.PI) * 120] as const;
  const mid = jalur(0.5);
  return <Laut t={t} cam={cam} vertical={vertical} dermaga={2600}>
    {muncul > 0 && <g transform={`translate(${bx} ${by}) scale(${(vertical ? 0.72 : 1) * muncul})`}>
      <Cahaya x={0} y={0} r={240} c="#c8a8ff" o={0.55} />
      <path d="M-26 62C-20 100 0 130 24 136L44 118C24 104 20 84 24 60Z" fill="#6a4a90" />
      <path d="M-122 18C-148 -22 -118 -70 -76 -70C-70 -104 -16 -118 10 -94C42 -116 96 -96 98 -62C134 -52 142 -4 114 18C122 54 80 76 48 62C28 86 -24 82 -36 62C-76 80 -118 60 -122 18Z" fill="#a880d0" />
      <path d="M-122 18C-140 50 -80 78 -36 62C-24 82 28 86 48 62C80 76 122 54 114 18C80 44 -60 52 -122 18Z" fill="#7a58a8" />
      {["M-76 -70C-60 -48 -76 -28 -98 -24", "M10 -94C2 -66 22 -52 46 -56", "M-40 -34C-14 -48 4 -22 -12 -2C-30 12 -62 -2 -58 22", "M98 -62C78 -50 76 -26 96 -14", "M24 -12C48 -26 76 -4 62 22C48 40 22 30 22 50"].map((p) => <path key={p} d={p} stroke="#5a3a86" strokeWidth={10} fill="none" strokeLinecap="round" />)}
      <path d="M-104 -40C-88 -70 -56 -88 -30 -90M24 -100C52 -106 80 -90 88 -72" stroke="#f0dcff" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>}
    <Perahu t={t} fase={fase} x={960} y={d.y + apung(fase)} skala={d.skala} haluan={0.75 + 0.25 * Math.sin(t * 5)} />
    {garis > 0 && Array.from({ length: 17 }, (_, i) => { const u = (i + 0.5) / 17; if (u > garis) return null; const [x, y] = jalur(u); return <circle key={i} cx={x} cy={y} r={8} fill={coret > 0 && u > 0.5 ? "#8a7a9a" : "#f0dcff"} opacity={0.95} />; })}
    {coret > 0 && <g transform={`translate(${mid[0]} ${mid[1]}) scale(${coret})`}><Cahaya x={0} y={0} r={130} c="#ff4a5e" o={0.7} />{[45, -45].map((a) => <rect key={a} x={-66} y={-13} width={132} height={26} rx={13} fill="#ff4a5e" transform={`rotate(${a})`} />)}<rect x={-40} y={-5} width={80} height={5} rx={2.5} fill="#ffc8c8" transform="rotate(-45)" /></g>}
  </Laut>;
};

/** pelatih di tepi sungai: hanya mengubah tempo (C08) */
export const S28d: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("coach"), 2), d = dasar(vertical);
  // tempo naik lalu turun lagi: fase = integral laju
  const laju = (s: number) => 2.6 + 4.2 * seg(s, w - 0.6, w + 0.2) * (1 - seg(s, w + 1.6, w + 2.6));
  let fase = 0; for (let s = 0; s < t; s += 1 / 30) fase += laju(s) / 30;
  const teriak = (laju(t) - 2.6) / 4.2;
  const cx = vertical ? 770 : 330, cy = vertical ? 850 : 850, cs = vertical ? 0.74 : 1.15;
  return <Laut t={t} cam={cam} vertical={vertical} dermaga={1760}>
    <Perahu t={t} fase={fase} x={(vertical ? 1000 : 1160) + t * 12} y={d.y - (vertical ? 40 : 50) + apung(fase)} skala={vertical ? 0.43 : 0.82} />
    <path d={`M-500 ${cy - 30}C-60 ${cy - 90} ${cx + 100} ${cy - 20} ${cx + 330} ${cy + 80}C${cx + 460} ${cy + 140} ${cx + 520} 1100 ${cx + 540} 1300H-500Z`} fill="#241040" />
    <path d={`M-500 ${cy - 30}C-60 ${cy - 90} ${cx + 100} ${cy - 20} ${cx + 330} ${cy + 80}C${cx + 120} ${cy + 20} -60 ${cy - 40} -500 ${cy + 10}Z`} fill="#c86a7a" />
    <g transform={`translate(${cx} ${cy}) scale(${cs})`}>
      <Cahaya x={20} y={-150} r={190} c="#ffc878" o={0.45} />
      <path d="M-40 0L-24 -110H26L44 0H14L2 -70L-12 0Z" fill="#2a1038" />
      <path d="M-46 -98C-50 -190 -30 -236 4 -238C38 -232 48 -180 40 -98Z" fill="#2e8a86" /><path d="M-46 -98C-50 -190 -30 -236 4 -238C-20 -200 -22 -150 -16 -98Z" fill="#175a62" /><path d="M10 -236C36 -226 48 -180 40 -108C32 -160 26 -200 10 -236Z" fill="#ffd890" />
      <circle cx={8} cy={-270} r={34} fill="#6a3446" /><path d="M-24 -286C-14 -314 30 -316 42 -290L66 -284L40 -278C20 -288 0 -288 -24 -278Z" fill="#e8566e" />
      <path d="M0 -196Q40 -170 66 -250" stroke="#2e8a86" strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={68} cy={-254} r={12} fill="#8a4a4a" />
      <g transform="translate(70 -264) rotate(-12)"><path d="M-14 -9L86 -40V40L-14 9Z" fill="#ffd098" /><path d="M-14 9L86 40V8Z" fill="#c87a4a" /><ellipse cx={86} cy={0} rx={12} ry={40} fill="#fff0d0" /><rect x={-4} y={8} width={14} height={26} rx={5} fill="#8a4a4a" /></g>
      {teriak > 0.05 && [0, 1, 2].map((i) => { const u = (t * 2.4 + i / 3) % 1, x = 176 + u * 150; return <path key={i} d={`M${x} ${-322 - u * 34}Q${x + 40 + u * 20} ${-282} ${x} ${-242 + u * 34}`} stroke="#fff4c0" strokeWidth={11 * (1 - u) + 2} fill="none" strokeLinecap="round" opacity={teriak * (1 - u)} />; })}
    </g>
  </Laut>;
};

/** dayung terangkat dari air: istirahat singkat di antara dua kayuhan */
export const S32: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const u = (t / 2.6) % 1;
  // 0..0.35 naik, 0.35..0.65 diam di atas, 0.65..1 turun lagi
  const angkat = u < 0.35 ? Easing.out(Easing.cubic)(u / 0.35) : u < 0.65 ? 1 : 1 - Easing.in(Easing.cubic)((u - 0.65) / 0.35);
  const ex = 960, air = 780, by = mix(930, 560, angkat) + Math.sin(t * 2) * 6, sk = vertical ? 0.8 : 1;
  return <Laut t={t} cam={cam} vertical={vertical} dermaga={2600} sx={vertical ? 1120 : 1380}>
    <g transform={`translate(${ex} ${by}) scale(${sk}) rotate(${f(mix(34, 14, angkat))})`}>
      <Cahaya x={0} y={0} r={420} c="#ffc878" o={0.3} />
      <path d="M-22 -80L-560 -520L-520 -560L24 -118Z" fill="#c87a5a" /><path d="M-22 -80L-560 -520L-548 -532L-8 -92Z" fill="#8a4a4a" /><path d="M6 -106L-532 -550L-520 -560L24 -118Z" fill="#ffd8a0" />
      <path d="M-40 -130C60 -160 140 -40 130 110C122 220 60 270 20 262C-60 246 -110 130 -100 30C-94 -50 -78 -110 -40 -130Z" fill="#e8566e" />
      <path d="M-40 -130C-96 -90 -110 20 -100 30C-110 130 -60 246 20 262C-20 180 -50 40 -40 -130Z" fill="#9a2a52" />
      <path d="M-34 -122C40 -140 112 -50 112 70C84 -30 30 -96 -34 -122Z" fill="#ffc8b8" />
      <path d="M-76 70C-20 40 60 40 124 66L120 104C60 76 -20 76 -72 110Z" fill="#fff0dc" opacity={0.92} />
    </g>
    {/* tetes jatuh dari bilah */}
    {angkat > 0.15 && Array.from({ length: 26 }, (_, i) => { const v = (R(i, 61) + t * (0.7 + R(i, 62) * 0.5)) % 1, x = ex - 70 * sk + R(i, 63) * 230 * sk, y0 = by + 130 * sk + R(i, 64) * 90, y = y0 + v * v * (air + 90 - y0); if (y0 > air) return null; return <path key={i} d={`M${f(x)} ${f(y - 18)}C${f(x + 4)} ${f(y - 8)} ${f(x + 9)} ${f(y - 2)} ${f(x + 9)} ${f(y + 3)}A9 9 0 0 1 ${f(x - 9)} ${f(y + 3)}C${f(x - 9)} ${f(y - 2)} ${f(x - 4)} ${f(y - 8)} ${f(x)} ${f(y - 18)}Z`} fill="#d8f4ff" opacity={angkat * (1 - v * 0.5)} />; })}
    {/* permukaan air di depan bilah, riak membesar */}
    <path d={`M-500 ${air + 40}C200 ${air + 5} 600 ${air + 70} ${ex} ${air + 40}C1400 ${air + 5} 1900 ${air + 70} 2420 ${air + 35}V1300H-500Z`} fill="#142a56" opacity={0.93} />
    {[0, 1, 2, 3].map((i) => { const v = (t * 0.6 + i / 4) % 1; return <ellipse key={i} cx={ex + 40} cy={air + 62} rx={70 + v * 420} ry={(70 + v * 420) * 0.13} fill="none" stroke={i % 2 ? "#e8a890" : "#a8d8f0"} strokeWidth={9 * (1 - v)} opacity={1 - v} />; })}
    {angkat < 0.4 && Array.from({ length: 10 }, (_, i) => { const a = -Math.PI * (0.1 + 0.8 * R(i, 71)), q = 1 - angkat / 0.4; return <circle key={i} cx={ex + 40 + Math.cos(a) * q * 240} cy={air + 40 + Math.sin(a) * q * 130} r={7 * q + 2} fill="#d8f4ff" opacity={0.9} />; })}
  </Laut>;
};

export const S39b: React.FC = () => {
  const { t, vertical, cam, dur } = useShot();
  const sip = Math.sin(seg(t, 0.25, Math.max(1.4, dur - 0.15), Easing.inOut(Easing.sin)) * Math.PI), fase = t * 3;
  // pendayung bertanda rim minum sekilas; regu lain tetap mengayuh
  return <Laut t={t} cam={cam} vertical={vertical} dermaga={2600}><Perahu t={t} fase={fase} x={vertical ? 880 : 760} y={(vertical ? 660 : 720) + apung(fase)} skala={vertical ? 1.05 : 1.55} sip={4} teguk={Math.min(1, sip * 1.5)} /></Laut>;
};

/** bangku cadangan kosong di tepi sungai (C21) */
const Bangku: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Cahaya x={0} y={-80} r={280} c="#ffc878" o={0.5} />
    <ellipse cx={0} cy={6} rx={250} ry={22} fill="#12061e" opacity={0.6} />
    {[-196, 176].map((a) => <g key={a}><rect x={a} y={-74} width={22} height={100} rx={5} fill="#b4607a" /><rect x={a} y={-176} width={18} height={110} rx={5} fill="#b4607a" /></g>)}
    {[-176, -134].map((b) => <g key={b}><rect x={-220} y={b} width={440} height={28} rx={9} fill="#c87a5a" /><rect x={-220} y={b} width={440} height={8} rx={4} fill="#ffd8a0" /></g>)}
    <path d="M-226 -82H226L240 -58H-240Z" fill="#e0986a" /><rect x={-240} y={-58} width={480} height={17} rx={6} fill="#8a4a4a" /><path d="M-226 -82H226L230 -75H-230Z" fill="#fff0c8" />
    {/* handuk terlipat yang tidak dipakai */}
    <path d="M70 -90C100 -104 150 -102 166 -88L170 -34L128 -30L124 -76L72 -76Z" fill="#e8f0ff" /><path d="M128 -30L170 -34L168 -50L127 -46Z" fill="#8ac8d8" />
  </g>);
export const S43: React.FC = () => {
  const { t, word, vertical, cam, dur } = useShot();
  const wb = atau(word("bench"), 4), fase = t * 2.5, d = dasar(vertical);
  const g = seg(t, wb - 1.9, wb - 0.2, Easing.inOut(Easing.sin));
  // kamera bergeser mengikuti perahu: tepian dengan bangku masuk dari kanan
  const bx = mix(vertical ? 1800 : 2600, vertical ? 1000 : 1330, g), bs = vertical ? 0.72 : 1.45;
  return <Laut t={t} cam={cam} vertical={vertical} dermaga={2600}>
    <Perahu t={t} fase={fase} x={mix(960, vertical ? 880 : 760, g) + t * 8} y={d.y - 40 * g + apung(fase)} skala={d.skala * mix(1, 0.82, g)} />
    <path d={`M${bx - 520} 1300C${bx - 470} 960 ${bx - 380} 850 ${bx - 200} 828C${bx + 120} 800 ${bx + 520} 836 ${bx + 1200} 800V1300Z`} fill="#241040" />
    <path d={`M${bx - 400} 905C${bx - 340} 850 ${bx - 260} 835 ${bx - 200} 828C${bx + 120} 800 ${bx + 520} 836 ${bx + 1200} 800V836C${bx + 520} 866 ${bx + 120} 836 ${bx - 180} 862C${bx - 260} 870 ${bx - 340} 885 ${bx - 400} 905Z`} fill="#c86a7a" />
    <Bangku x={bx} y={vertical ? 812 : 800} s={bs} t={t} />
    <Buram b={5}>{Array.from({ length: 16 }, (_, i) => { const x = bx + 270 + i * 34, h = 70 + R(i, 81) * 90, a = Math.sin(t * 1.6 + i) * 9; return <path key={i} d={`M${f(x)} 890Q${f(x + a * 0.4)} ${f(890 - h * 0.6)} ${f(x + a)} ${f(890 - h)}Q${f(x + a * 0.4 + 12)} ${f(890 - h * 0.5)} ${f(x + 16)} 890Z`} fill="#160a2a" />; })}</Buram>
  </Laut>;
};

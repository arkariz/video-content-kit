// Peron layanan (C51): kolom baja biru, atap miring bergelombang, jendela atap lengkung, garis pemandu, rel dan balas, kabel atas.
import React from "react";
import { Shade, rr, type Tones, type V2 } from "@r3/art";
import { R } from "@r3/kit";
import { Person } from "./people";

export const VP: V2 = [700, 545]; // titik hilang peron dan rel
const L: V2 = [0.82, -0.57];
const BLUE: Tones = ["#14304f", "#1d4a70", "#2d6f96", "#8ec3d6"];
/** titik pada garis dari VP ke (x, y) di bidang depan; k = 0 jauh, 1 depan. */
const P = (x: number, y: number, k: number) => `${(VP[0] + (x - VP[0]) * k).toFixed(1)} ${(VP[1] + (y - VP[1]) * k).toFixed(1)}`;
const quad = (a: [number, number], b: [number, number], k0 = 0.02, k1 = 1.35) => `M${P(a[0], a[1], k0)}L${P(a[0], a[1], k1)}L${P(b[0], b[1], k1)}L${P(b[0], b[1], k0)}Z`;

const Column: React.FC<{ x: number; k: number; far?: boolean }> = ({ x, k, far }) => {
  const bx = VP[0] + (x - VP[0]) * k, by = VP[1] + (930 - VP[1]) * k, top = VP[1] + (40 - VP[1]) * k, w = 40 * k;
  const tones: Tones = far ? ["#3a3470", "#4b4a86", "#64689c", "#b4a0b8"] : BLUE;
  return (
    <g>
      <ellipse cx={bx} cy={by} rx={w * 1.5} ry={w * 0.34} fill="#1c0f36" opacity={0.45} />
      <path d={`M${bx - w * 2.6} ${top}L${bx - w * 0.4} ${top + w * 3.6}M${bx + w * 2.6} ${top}L${bx + w * 0.4} ${top + w * 3.6}`} stroke={tones[1]} strokeWidth={w * 0.46} strokeLinecap="round" />
      <Shade d={rr(bx - w / 2, top, w, by - top, w * 0.2)} tones={tones} L={L} s={[w * 0.1, w * 0.3, w * 0.18]} />
      <Shade d={rr(bx - w * 0.85, by - w * 0.7, w * 1.7, w * 0.7, w * 0.18)} tones={tones} L={L} s={[2, 6, 4]} />
      {[0.16, 0.36].map((f, i) => <circle key={i} cx={bx} cy={by - (by - top) * f} r={w * 0.1} fill={tones[3]} />)}
    </g>
  );
};

export const Station: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {/* tanah dan balas batu */}
    <path d={`M-500 ${VP[1] + 70}L${VP[0]} ${VP[1]}L2400 ${VP[1] + 105}V1400H-500Z`} fill="#5a3452" />
    <path d={quad([790, 925], [1720, 925])} fill="#7a4a52" />
    {Array.from({ length: 340 }, (_, i) => { const k = 0.08 + R(i, 3) ** 0.7 * 1.2, x = 800 + R(i, 4) * 900; const [px, py] = P(x, 925, k).split(" ").map(Number); return <ellipse key={i} cx={px} cy={py + R(i, 5) * 14 * k} rx={9 * k} ry={5.5 * k} fill={["#a96a58", "#4e2c48", "#c9855f", "#6a3d4e"][i % 4]} />; })}
    {Array.from({ length: 22 }, (_, i) => { const k = 1.35 / (1 + i * 0.34); return <path key={i} d={`M${P(930, 918, k)}L${P(1545, 918, k)}`} stroke="#3a1f36" strokeWidth={24 * k} strokeLinecap="round" />; })}
    {[1020, 1450].map((x) => <g key={x}><path d={quad([x - 12, 912], [x + 12, 912])} fill="#4b3a5c" /><path d={`M${P(x + 8, 905, 0.02)}L${P(x + 8, 905, 1.35)}`} stroke="#ffd2a0" strokeWidth={5} /></g>)}
    {/* jalan kampung di balik peron seberang: motor melintas */}
    {[0, 1].map((i) => { const x = 2100 - ((t * (60 + i * 25) + i * 330) % 760), y = 640 + i * 24, k = 0.42 + i * 0.1; return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><circle cx={-34} cy={0} r={18} fill="#1c0f36" /><circle cx={34} cy={0} r={18} fill="#1c0f36" /><path d="M-40 -10Q-10 -42 22 -28L44 -6Q0 4 -40 -10Z" fill={i ? "#2c8c86" : "#d45c36"} /><path d="M-6 -28Q-16 -76 6 -80Q22 -72 14 -30Z" fill="#35245a" /><circle cx={6} cy={-92} r={15} fill={i ? "#f2b632" : "#e2e0ee"} /><circle cx={50} cy={-18} r={7} fill="#fff4c0" /></g>; })}
    {/* peron seberang (kanan) */}
    <path d={quad([1760, 860], [2500, 840])} fill="#b98088" />
    <path d={`M${P(1760, 860, 0.02)}L${P(1760, 860, 1.35)}L${P(1760, 935, 1.35)}L${P(1760, 935, 0.02)}Z`} fill="#5e3a60" />
    {[0.22, 0.34, 0.52].map((k) => <Column key={k} x={2020} k={k} far />)}
    {/* peron utama (kiri): permukaan bertebal, bibir terang, garis pemandu */}
    <path d={quad([-900, 900], [800, 900])} fill="#c58a86" />
    <path d={quad([-900, 900], [260, 900])} fill="#ac7280" />
    <path d={`M${P(800, 900, 0.02)}L${P(800, 900, 1.35)}L${P(790, 975, 1.35)}L${P(790, 975, 0.02)}Z`} fill="#4a2a50" />
    <path d={`M${P(800, 900, 0.02)}L${P(800, 900, 1.35)}`} stroke="#ffe0b4" strokeWidth={7} />
    <path d={quad([640, 900], [718, 900])} fill="#f2c05a" />
    {Array.from({ length: 26 }, (_, i) => { const k = 1.3 / (1 + i * 0.2); return <g key={i}>{[656, 679, 702].map((x) => { const [px, py] = P(x, 900, k).split(" ").map(Number); return <ellipse key={x} cx={px} cy={py} rx={7 * k} ry={3.4 * k} fill="#c98a30" />; })}</g>; })}
    {Array.from({ length: 12 }, (_, i) => { const k = 1.3 / (1 + i * 0.42); return <path key={i} d={`M${P(-900, 900, k)}L${P(640, 900, k)}`} stroke="#9c6276" strokeWidth={3 * k} />; })}
    {/* material beton: bintik, retak, tutup saluran, bekas aus */}
    {Array.from({ length: 520 }, (_, i) => { const k = 0.06 + R(i, 31) ** 0.8 * 1.2, x = -820 + R(i, 32) * 1440; const [px, py] = P(x, 900, k).split(" ").map(Number); return <ellipse key={i} cx={px} cy={py} rx={(1.5 + R(i, 33) * 4) * k} ry={(0.8 + R(i, 33) * 1.6) * k} fill={i % 3 === 0 ? "#e8aea2" : "#8e5870"} opacity={0.75} />; })}
    {([[120, 0.8], [-340, 0.55], [420, 0.46]] as const).map(([x, k], i) => { const [px, py] = P(x, 900, k).split(" ").map(Number); return <path key={i} d={`M${px} ${py}l${34 * k} ${8 * k} ${-6 * k} ${14 * k} ${40 * k} ${10 * k} ${12 * k} ${18 * k}`} stroke="#7a4666" strokeWidth={3 * k} fill="none" strokeLinecap="round" />; })}
    {([[250, 0.98], [-80, 0.42]] as const).map(([x, k], i) => { const [px, py] = P(x, 900, k).split(" ").map(Number); return <g key={i} transform={`translate(${px} ${py}) scale(${k})`}><ellipse rx={62} ry={19} fill="#5e3a5c" /><ellipse rx={52} ry={14} fill="#46284a" />{[-28, -10, 8, 26].map((a) => <path key={a} d={`M${a} -9l8 18`} stroke="#a87488" strokeWidth={4} />)}</g>; })}
    {/* pantulan senja di balas dan embun di rel */}
    {[1020, 1450].map((x) => <path key={x} d={`M${P(x + 2, 902, 0.05)}L${P(x + 2, 902, 1.35)}`} stroke="#fff6e0" strokeWidth={2.5} strokeDasharray="46 70 14 90" />)}
    {/* atap miring bergelombang dan jendela atap lengkung */}
    <path d={`M${P(-900, -60, 0.05)}L${P(-900, -60, 1.5)}L${P(780, -10, 1.5)}L${P(780, 70, 0.05)}Z`} fill="#2b1b4c" />
    {Array.from({ length: 17 }, (_, i) => { const x = -860 + i * 98; return <path key={i} d={`M${P(x, -50, 0.1)}L${P(x, -50, 1.5)}`} stroke={i % 2 ? "#4a2f6e" : "#1e1238"} strokeWidth={13} />; })}
    <path d={`M${P(60, -40, 0.08)}L${P(60, -40, 1.45)}L${P(520, -20, 1.45)}L${P(520, -20, 0.08)}Z`} fill="#ffb98e" opacity={0.55} />
    {Array.from({ length: 12 }, (_, i) => { const k = 1.35 / (1 + i * 0.36); return <path key={i} d={`M${P(60, -35, k)}Q${P(290, -200, k)} ${P(520, -18, k)}`} stroke="#2d6f96" strokeWidth={9 * k} fill="none" strokeLinecap="round" />; })}
    {[-35, -18].map((y, i) => <path key={i} d={`M${P(i ? 520 : 60, y, 0.05)}L${P(i ? 520 : 60, y, 1.45)}`} stroke="#8ec3d6" strokeWidth={6} />)}
    <path d={`M${P(780, 70, 0.05)}L${P(780, -10, 1.5)}`} stroke="#ffbf8a" strokeWidth={8} />
    {/* kabel listrik aliran atas */}
    {[1150, 1300].map((x, i) => <path key={x} d={`M${VP[0]} ${VP[1] - 14}Q${x - 120} ${250 + i * 20} ${x + 420} ${40 + i * 40}`} stroke="#241345" strokeWidth={4} fill="none" />)}
    {[0.2, 0.36, 0.62].map((k) => { const top = VP[1] + (130 - VP[1]) * k, bx = VP[0] + (1760 - VP[0]) * k; return <path key={k} d={`M${bx} ${VP[1] + (880 - VP[1]) * k}V${top}H${bx - 330 * k}M${bx} ${top + 90 * k}L${bx - 190 * k} ${top}`} stroke="#38255c" strokeWidth={13 * k} fill="none" strokeLinecap="round" />; })}
    {[0.18, 0.3, 0.47, 0.78].map((k) => <Column key={k} x={130} k={k} />)}
    {/* tengara: jam peron */}
    <g transform="translate(548 262)">
      <path d="M0 -96V-56" stroke="#14304f" strokeWidth={10} />
      <circle r={62} fill="#1d4a70" /><circle r={50} fill="#fff1d2" /><circle r={50} fill="none" stroke="#c98a76" strokeWidth={7} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -40V-33" stroke="#3b1f5e" strokeWidth={4} transform={`rotate(${i * 30})`} />)}
      <path d="M0 0V-31" stroke="#3b1f5e" strokeWidth={6} strokeLinecap="round" transform={`rotate(${150 + t * 6})`} /><path d="M0 0V-22" stroke="#d83c33" strokeWidth={7} strokeLinecap="round" transform="rotate(170)" />
      <path d="M-34 -22A42 42 0 0 1 14 -42" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
    {/* lampu peron menyala bergiliran */}
    {[0.22, 0.38, 0.62, 1].map((k, i) => { const [x, y] = P(330, 60, k).split(" ").map(Number); return <g key={k}><circle cx={x} cy={y + 20 * k} r={52 * k} fill="#ffd68a" opacity={0.2 + 0.08 * Math.sin(t * 3 + i * 1.8)} /><path d={rr(x - 34 * k, y + 12 * k, 68 * k, 14 * k, 7 * k)} fill="#fff0c4" /></g>; })}
    {/* bayangan kolom di lantai peron */}
    {[0.3, 0.47, 0.78].map((k) => { const bx = VP[0] + (130 - VP[0]) * k, by = VP[1] + (930 - VP[1]) * k; return <path key={k} d={`M${bx} ${by}L${bx - 360 * k} ${by + 70 * k}H${bx - 300 * k}L${bx + 26 * k} ${by}Z`} fill="#6a3a62" opacity={0.45} />; })}
    {/* pagar dan penumpang peron seberang */}
    {Array.from({ length: 16 }, (_, i) => { const k = 1.25 / (1 + i * 0.22); const [x, y] = P(1990, 842, k).split(" ").map(Number); return <path key={i} d={`M${x} ${y}v${-96 * k}M${x} ${y - 82 * k}h${70 * k}`} stroke="#3a245c" strokeWidth={9 * k} strokeLinecap="round" />; })}
    {([[1860, 0.3, 2], [1900, 0.42, 12], [1830, 0.55, 5], [1935, 0.66, 9]] as const).map(([x, k, s]) => { const [px, py] = P(x, 850, k).split(" ").map(Number); return <Person key={s} x={px} y={py} s={k * 0.95} kind={s} tone={s + 2} t={t} flip />; })}
    {/* bangku, tempat sampah, koper */}
    {([[300, 0.42], [250, 0.7]] as const).map(([x, k]) => { const [px, py] = P(x, 900, k).split(" ").map(Number); return <g key={k} transform={`translate(${px} ${py}) scale(${k})`}><ellipse cx={0} cy={4} rx={150} ry={20} fill="#1c0f36" opacity={0.4} /><path d="M-110 0V-52M110 0V-52" stroke="#14304f" strokeWidth={18} strokeLinecap="round" /><Shade d={rr(-140, -74, 280, 30, 12)} tones={BLUE} L={L} /><Shade d={rr(-134, -150, 268, 46, 14)} tones={BLUE} L={L} />{[-70, 0, 70].map((a) => <path key={a} d={`M${a} -146V-108`} stroke="#14304f" strokeWidth={6} />)}</g>; })}
    {(() => { const [px, py] = P(520, 900, 0.62).split(" ").map(Number); return <g transform={`translate(${px} ${py}) scale(0.62)`}><ellipse cx={0} cy={4} rx={50} ry={10} fill="#1c0f36" opacity={0.4} /><Shade d={rr(-34, -104, 68, 104, 14)} tones={["#17544f", "#1f6f6a", "#2c8c86", "#9fded0"]} L={L} /><path d={rr(-42, -118, 84, 20, 9)} fill="#14304f" /></g>; })()}
    {(() => { const [px, py] = P(585, 900, 0.95).split(" ").map(Number); return <g transform={`translate(${px} ${py}) scale(0.8)`}><ellipse cx={0} cy={4} rx={46} ry={9} fill="#1c0f36" opacity={0.4} /><path d="M-14 -96V-130H16V-96" stroke="#2b1b4c" strokeWidth={8} fill="none" /><Shade d={rr(-34, -98, 68, 94, 14)} tones={["#6a3a18", "#9a5a22", "#d08a32", "#ffd490"]} L={L}><path d="M-16 -98V-4M16 -98V-4" stroke="#8a4c1c" strokeWidth={6} /></Shade></g>; })()}
    {/* penumpang duduk di bangku, kereta dorong, tanaman pot, kotak surat, kucing */}
    {(() => { const [px, py] = P(268, 900, 0.7).split(" ").map(Number); return <Person x={px + 22} y={py - 6} s={0.72} kind={6} tone={3} t={t} />; })()}
    {([[-30, 0.62, 3], [-330, 0.86, 11], [470, 0.3, 5]] as const).map(([x, k, sd]) => { const [px, py] = P(x, 900, k).split(" ").map(Number); return <g key={sd} transform={`translate(${px} ${py}) scale(${k})`}><ellipse cx={0} cy={4} rx={62} ry={12} fill="#180c30" opacity={0.45} /><Shade d="M-44 -66H44L32 0H-32Z" tones={["#6a2418", "#9c3a22", "#d45c36", "#ffb488"]} L={L}><path d="M-44 -52H44" stroke="#ffd0a8" strokeWidth={6} /></Shade>{Array.from({ length: 7 }, (_, i) => { const a = -150 + i * 20 + Math.sin(t * 1.5 + i + sd) * 4; return <g key={i} transform={`translate(0 -66) rotate(${a + 90})`}><path d="M0 0Q-20 -46 0 -92Q22 -48 0 0Z" fill={i % 2 ? "#2c8c78" : "#1d6a62"} /><path d="M0 -8V-80" stroke="#8fe0b8" strokeWidth={3} strokeLinecap="round" /></g>; })}</g>; })}
    {(() => { const [px, py] = P(400, 900, 0.9).split(" ").map(Number); return <g><Pigeon x={px} y={py} s={0.95} t={t} seed={1} /><Pigeon x={px - 62} y={py - 22} s={0.8} t={t} seed={3} flip /><Pigeon x={px + 44} y={py - 70} s={0.62} t={t} seed={5} /></g>; })()}
    {/* perlengkapan kolom: pengeras suara, kamera, papan kosong berlampu, pipa */}
    {[0.47, 0.78].map((k) => { const bx = VP[0] + (130 - VP[0]) * k, y = VP[1] + (360 - VP[1]) * k; return <g key={k} transform={`translate(${bx} ${y}) scale(${k})`}><path d="M18 0h70" stroke="#14304f" strokeWidth={10} /><Shade d="M84 -30L140 -46V34L84 18Z" tones={["#5b6280", "#8d96ac", "#cfd6df", "#fff6ec"]} L={L} /><path d={rr(-96, 96, 78, 96, 10)} fill="#14304f" /><path d={rr(-86, 106, 58, 76, 6)} fill="#ffe3a8" /><path d="M-74 160l16 -28 12 16 8 -10 10 22z" fill="#e2682f" /><circle cx={-48} cy={124} r={8} fill="#2c8c86" /><path d="M26 40V300" stroke="#6a8ca8" strokeWidth={7} /></g>; })}
    {/* baling kain dan bendera angin tanpa lambang */}
    {[0.3, 0.52].map((k, i) => { const [x, y] = P(520, 140, k).split(" ").map(Number); return <g key={k} transform={`translate(${x} ${y}) scale(${k}) rotate(${Math.sin(t * 2 + i * 2) * 5})`}><path d="M0 -70V0" stroke="#14304f" strokeWidth={7} /><Shade d={rr(-70, 0, 140, 66, 12)} tones={["#0f2440", "#16385a", "#215a7c", "#8ec3d6"]} L={L} /><path d="M-46 22h66M-46 44h40" stroke="#bfe0ea" strokeWidth={8} strokeLinecap="round" /><circle cx={42} cy={34} r={11} fill="#f2b632" /></g>; })}
    {/* lampu gantung atap dan palang rangka */}
    {[0.24, 0.4, 0.66, 1.05].map((k, i) => { const [x, y] = P(620, -10, k).split(" ").map(Number); const [x2, y2] = P(40, -42, k).split(" ").map(Number); return <g key={k}><path d={`M${x2} ${y2}L${x} ${y}`} stroke="#14304f" strokeWidth={9 * k} /><path d={`M${x} ${y}v${54 * k}`} stroke="#14304f" strokeWidth={5 * k} /><circle cx={x} cy={y + 70 * k} r={46 * k} fill="#ffd68a" opacity={0.2 + 0.07 * Math.sin(t * 2.6 + i)} /><path d={`M${x - 24 * k} ${y + 74 * k}Q${x} ${y + 40 * k} ${x + 24 * k} ${y + 74 * k}Z`} fill="#2c8c86" /><circle cx={x} cy={y + 76 * k} r={8 * k} fill="#fff4d2" /></g>; })}
    {/* peron seberang: lampu taman, semak, orang tambahan */}
    {([[1830, 0.28], [1840, 0.46], [1850, 0.72]] as const).map(([x, k]) => { const [px, py] = P(x, 848, k).split(" ").map(Number); return <g key={k} transform={`translate(${px} ${py}) scale(${k})`}><path d="M0 0V-250q0 -34 -40 -34" stroke="#38255c" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={-48} cy={-274} r={54} fill="#ffd68a" opacity={0.24} /><circle cx={-48} cy={-276} r={15} fill="#fff4d2" />{[[40, -26, 34], [76, -18, 26], [14, -14, 22]].map(([a, b, r]) => <circle key={a} cx={a} cy={b} r={r} fill="#2c6a5e" />)}<circle cx={34} cy={-36} r={16} fill="#4a9a7a" /></g>; })}
    {([[1990, 0.36, 4, 1], [2060, 0.6, 6, 3], [2010, 0.84, 0, 5]] as const).map(([x, k, kd, tn]) => { const [px, py] = P(x, 852, k).split(" ").map(Number); return <Person key={x} x={px} y={py} s={k * 0.9} kind={kd} tone={tn} t={t + kd} flip />; })}
    {/* penjual minuman di balik pagar kanan */}
    <g transform="translate(1790 730) scale(0.8)">
      <path d="M0 -130V-20" stroke="#2b1b4c" strokeWidth={7} />
      <path d={`M-74 -118Q0 ${-190 + Math.sin(t * 2) * 5} 74 -118Q36 -134 0 -118Q-36 -134 -74 -118Z`} fill="#2c8c86" /><path d="M-26 -140Q0 -170 26 -140" stroke="#fff1d2" strokeWidth={10} fill="none" />
      <Shade d={rr(-58, -52, 88, 56, 10)} tones={["#4a2040", "#7a3450", "#a8505c", "#f09a78"]} L={L}><rect x={-58} y={-34} width={90} height={9} fill="#fff1d2" /></Shade>
      {[-40, -14, 10].map((x) => <path key={x} d={rr(x, -84, 18, 34, 8)} fill="#c8d6de" />)}
      {[-40, 14].map((x) => <circle key={x} cx={x} cy={18} r={22} fill="none" stroke="#2b1b4c" strokeWidth={8} />)}
    </g>
  </g>
);

/** Antrean di belakang garis pemandu, lima kedalaman, delapan siluet. [x, y, skala, jenis, warna, balik] */
export const Crowd: React.FC<{ t: number; wind?: number }> = ({ t, wind = 0 }) => (
  <g>
    {([[690, 576, 0.12, 0, 4, 0], [668, 584, 0.15, 2, 6, 0], [676, 592, 0.2, 4, 7, 0], [630, 596, 0.23, 1, 2, 0], [648, 604, 0.26, 3, 5, 1], [596, 612, 0.31, 7, 0, 0], [628, 626, 0.35, 5, 3, 0], [555, 638, 0.4, 2, 1, 0], [590, 652, 0.43, 0, 6, 1], [478, 670, 0.52, 1, 5, 0], [578, 682, 0.55, 3, 2, 0], [545, 700, 0.6, 4, 0, 0], [170, 728, 0.68, 7, 4, 0], [92, 800, 0.9, 2, 5, 0], [196, 842, 1.02, 5, 1, 0]] as const).map(([x, y, s, k, c, f], i) => <Person key={i} x={x} y={y} s={s} kind={k} tone={c} flip={!!f} t={t + i} wind={wind} />)}
  </g>
);

/** Burung dara mematuk di lantai peron. */
export const Pigeon: React.FC<{ x: number; y: number; s: number; t: number; seed: number; flip?: boolean }> = ({ x, y, s, t, seed, flip }) => {
  const peck = Math.max(0, Math.sin(t * 3 + seed * 2.4)) ** 6 * 16;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={24} ry={5} fill="#180c30" opacity={0.45} />
      <path d="M-6 -6V1M6 -6V1" stroke="#c4506a" strokeWidth={3} />
      <Shade d="M-30 -22Q-10 -40 14 -30Q24 -18 10 -6Q-10 0 -30 -22Z" tones={["#35306a", "#4e4a8c", "#6e6cae", "#c4c2ee"]} L={L} s={[2, 7, 4]} />
      <path d="M-18 -22Q-4 -26 8 -16" stroke="#2c2858" strokeWidth={4} fill="none" strokeLinecap="round" />
      <g transform={`translate(${peck * 0.4} ${peck})`}><circle cx={18} cy={-36} r={9} fill="#5a58a0" /><path d="M26 -36l10 3-10 3z" fill="#f2b05a" /><circle cx={21} cy={-38} r={2.2} fill="#ffe0a0" /></g>
    </g>
  );
};

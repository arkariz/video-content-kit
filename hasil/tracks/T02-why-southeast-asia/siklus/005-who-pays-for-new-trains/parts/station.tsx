// Peron layanan (C51): kolom baja biru, atap miring bergelombang, jendela atap lengkung, garis pemandu, rel dan balas, kabel atas.
import React from "react";
import { Shade, rr, type Tones, type V2 } from "@r3/art";
import { R } from "@r3/kit";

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
    {([[1860, 0.3, 2], [1900, 0.42, 12], [1830, 0.55, 5], [1935, 0.66, 9]] as const).map(([x, k, s]) => { const [px, py] = P(x, 850, k).split(" ").map(Number); return <Person key={s} x={px} y={py} s={k * 0.95} seed={s} t={t} />; })}
    {/* bangku, tempat sampah, koper */}
    {([[300, 0.42], [250, 0.7]] as const).map(([x, k]) => { const [px, py] = P(x, 900, k).split(" ").map(Number); return <g key={k} transform={`translate(${px} ${py}) scale(${k})`}><ellipse cx={0} cy={4} rx={150} ry={20} fill="#1c0f36" opacity={0.4} /><path d="M-110 0V-52M110 0V-52" stroke="#14304f" strokeWidth={18} strokeLinecap="round" /><Shade d={rr(-140, -74, 280, 30, 12)} tones={BLUE} L={L} /><Shade d={rr(-134, -150, 268, 46, 14)} tones={BLUE} L={L} />{[-70, 0, 70].map((a) => <path key={a} d={`M${a} -146V-108`} stroke="#14304f" strokeWidth={6} />)}</g>; })}
    {(() => { const [px, py] = P(520, 900, 0.62).split(" ").map(Number); return <g transform={`translate(${px} ${py}) scale(0.62)`}><ellipse cx={0} cy={4} rx={50} ry={10} fill="#1c0f36" opacity={0.4} /><Shade d={rr(-34, -104, 68, 104, 14)} tones={["#17544f", "#1f6f6a", "#2c8c86", "#9fded0"]} L={L} /><path d={rr(-42, -118, 84, 20, 9)} fill="#14304f" /></g>; })()}
    {(() => { const [px, py] = P(585, 900, 0.95).split(" ").map(Number); return <g transform={`translate(${px} ${py}) scale(0.8)`}><ellipse cx={0} cy={4} rx={46} ry={9} fill="#1c0f36" opacity={0.4} /><path d="M-14 -96V-130H16V-96" stroke="#2b1b4c" strokeWidth={8} fill="none" /><Shade d={rr(-34, -98, 68, 94, 14)} tones={["#6a3a18", "#9a5a22", "#d08a32", "#ffd490"]} L={L}><path d="M-16 -98V-4M16 -98V-4" stroke="#8a4c1c" strokeWidth={6} /></Shade></g>; })()}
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

const COATS: Tones[] = [
  ["#17544f", "#1f6f6a", "#2c8c86", "#9fded0"], ["#5a2440", "#8a3450", "#c2506a", "#ffb0a0"], ["#2a2c6a", "#38428c", "#5566b8", "#b0b8f0"],
  ["#6a3a18", "#9a5a22", "#d08a32", "#ffd490"], ["#3a2a5a", "#52407c", "#7860a4", "#d0b0e0"],
];
/** Penumpang kapsul tanpa identitas; variasi tas, topi, kerudung sehari-hari. */
export const Person: React.FC<{ x: number; y: number; s: number; seed: number; t: number; tones?: Tones; wind?: number }> = ({ x, y, s, seed, t, tones, wind = 0 }) => {
  const c = tones ?? COATS[seed % COATS.length], kind = seed % 4, b = Math.sin(t * 2 + seed) * 2;
  const skin = ["#c98a66", "#a96c4e", "#e0a67e", "#8a543e"][(seed * 7) % 4];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) skewX(${-wind * 4})`}>
      <ellipse cx={0} cy={2} rx={46} ry={9} fill="#1c0f36" opacity={0.45} />
      <path d="M-16 -34L-18 0M16 -34L19 0" stroke="#2b1b4c" strokeWidth={13} strokeLinecap="round" />
      <g transform={`translate(0 ${b})`}>
        {kind === 1 && <Shade d={rr(-52, -112, 30, 58, 13)} tones={COATS[(seed + 2) % 5]} L={L} />}
        <Shade d="M-34 -30Q-40 -112 -22 -134Q0 -150 24 -134Q40 -112 34 -30Q0 -20 -34 -30Z" tones={c} L={L} s={[4, 12, 7]}><path d="M0 -118V-40" stroke={c[1]} strokeWidth={3} /></Shade>
        <Shade d="M-23 -152A24 24 0 1 0 25 -152A24 24 0 1 0 -23 -152Z" tones={[skin, skin, skin, "#ffd0a8"]} L={L} s={[3, 8, 5]} />
        {kind === 2 && <Shade d="M-27 -150Q-30 -182 1 -184Q32 -182 28 -150Q30 -122 18 -116Q24 -164 2 -166Q-20 -164 -16 -118Q-30 -128 -27 -150Z" tones={COATS[(seed + 1) % 5]} L={L} s={[3, 9, 5]} />}
        {kind === 0 && <path d="M-25 -158Q-22 -184 4 -182Q24 -180 26 -162L40 -156L22 -152Q2 -166 -25 -158Z" fill={COATS[(seed + 3) % 5][1]} />}
        {(kind === 1 || kind === 3) && <path d="M-24 -156Q-20 -182 6 -178Q26 -172 24 -154Q8 -168 -24 -156Z" fill="#2a1630" />}
        <circle cx={8} cy={-150} r={3.4} fill="#241338" /><circle cx={20} cy={-150} r={3.4} fill="#241338" />
        <path d="M-28 -110Q-46 -80 -36 -56" stroke={c[1]} strokeWidth={11} fill="none" strokeLinecap="round" />
        {kind === 3 && <Shade d={rr(-60, -62, 34, 30, 8)} tones={COATS[(seed + 4) % 5]} L={L} />}
        {kind === 2 && <path d={`M30 -92L${44 + wind * 16} -60`} stroke="#fff1d2" strokeWidth={9} strokeLinecap="round" />}
      </g>
    </g>
  );
};
/** Antrean di belakang garis pemandu, tiga kedalaman. */
export const Crowd: React.FC<{ t: number; wind?: number }> = ({ t, wind = 0 }) => (
  <g>
    {([[672, 590, 0.2, 4], [645, 598, 0.24, 7], [600, 610, 0.3, 2], [628, 622, 0.33, 9], [540, 636, 0.4, 5], [470, 668, 0.5, 14], [545, 690, 0.56, 3], [150, 722, 0.66, 11], [66, 800, 0.9, 6], [208, 842, 1.05, 1]] as const).map(([x, y, s, k]) => <Person key={k} x={x} y={y} s={s} seed={k} t={t} wind={wind} />)}
  </g>
);

// Dunia jalur uang s10-s13 (perumpamaan, 03-visual.json): satu bentang tetap dari tiga asal uang, wesel, depo operator,
// palang perlintasan, pabrik, sampai peron. Posisi perhentian sama di semua scene. Bukan peta atau tata letak nyata.
import React from "react";
import { Shade, rr, Cloud, FarCity, Tree, type Tones, type V2 } from "@r3/art";
import { R } from "@r3/kit";
import { Layer, mix, type Cam } from "@r3";

export const L: V2 = [-0.75, -0.66]; // pagi/sore dari kiri atas
export const GOLD: Tones = ["#8a5410", "#c9861c", "#ffc233", "#ffeaa0"];
export const CREAM: Tones = ["#8a6a72", "#bd9b8c", "#ead3ab", "#fff6dc"];
export const TEAL: Tones = ["#0f3f44", "#17605c", "#2c8c86", "#9fe0d4"];
export const BRICK: Tones = ["#5a2440", "#8a3a48", "#c4624e", "#ffb48a"];
export const SLATE: Tones = ["#2c2456", "#463b72", "#6a5e98", "#b7a8d8"];
export const STEEL: Tones = ["#5b6280", "#8d96ac", "#cfd6df", "#fff6ec"];
export const RED: Tones = ["#6e1420", "#9c2126", "#dc4430", "#ff9a6a"];
export const WOOD: Tones = ["#5a3424", "#84502f", "#b97c46", "#f0c284"];

export const toScreen = (c: Cam, x: number, y: number): V2 => [960 + (x - c.x) * c.z, 540 + (y - c.y) * c.z];

/** Titik pada kurva bezier kubik. */
export type Bez = [V2, V2, V2, V2];
export const bez = (b: Bez, u: number): V2 => {
  const v = 1 - u, k = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u];
  return [0, 1].map((i) => k[0] * b[0][i] + k[1] * b[1][i] + k[2] * b[2][i] + k[3] * b[3][i]) as V2;
};
const bd = (b: Bez) => `M${b[0]}C${b[1]} ${b[2]} ${b[3]}`;
export const WESEL: V2 = [900, 665];
export const FEED: Record<"state" | "bank" | "cash", Bez> = {
  state: [[300, 575], [520, 590], [640, 665], WESEL],
  bank: [[330, 800], [560, 800], [650, 670], WESEL],
  cash: [[620, 880], [760, 870], [790, 668], WESEL],
};
export const TRUNK_Y = 665;

/** Rel di atas pita balas bertebal. draw 0..1 = bagian yang sudah tergambar. */
const Track: React.FC<{ d: string }> = ({ d }) => (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke="#6d3f6a" strokeWidth={58} transform="translate(0 13)" />
    <path d={d} stroke="#c9a58a" strokeWidth={58} />
    <path d={d} stroke="#ead3ab" strokeWidth={44} transform="translate(0 -3)" />
    <path d={d} stroke="#7a4c4c" strokeWidth={34} strokeDasharray="8 15" strokeLinecap="butt" />
    {[-11, 11].map((o) => <g key={o} transform={`translate(0 ${o})`}><path d={d} stroke="#4a3458" strokeWidth={7} /><path d={d} stroke="#fff2d8" strokeWidth={3} transform="translate(0 -2)" /></g>)}
  </g>
);

export const Coin: React.FC<{ x: number; y: number; r: number; tilt?: number }> = ({ x, y, r, tilt = 1 }) => {
  const d = `M${-r} 0A${r} ${r * tilt} 0 1 0 ${r} 0A${r} ${r * tilt} 0 1 0 ${-r} 0Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={d} transform={`translate(${r * 0.14} ${r * 0.16})`} fill="#8a5410" />
      <Shade d={d} tones={GOLD} L={L} s={[r * 0.1, r * 0.25, r * 0.16]} />
      <ellipse rx={r * 0.62} ry={r * 0.62 * tilt} fill="none" stroke="#c9861c" strokeWidth={r * 0.12} />
      <path d={`M${-r * 0.55} ${-r * 0.38 * tilt}Q${-r * 0.2} ${-r * 0.78 * tilt} ${r * 0.22} ${-r * 0.68 * tilt}`} stroke="#fff8da" strokeWidth={r * 0.13} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Tumpukan koin: tabung bergaris dengan tinggi h. */
export const Stack: React.FC<{ x: number; base: number; w: number; h: number }> = ({ x, base, w, h }) => {
  const n = Math.max(1, Math.round(h / 22)), s = h / n;
  return (
    <g>
      <ellipse cx={x + 10} cy={base + 8} rx={w * 0.62} ry={w * 0.15} fill="#2c1a4a" opacity={0.4} />
      {Array.from({ length: n }, (_, i) => { const y = base - (i + 1) * s, o = (R(i, 3) - 0.5) * 5; return (
        <g key={i} transform={`translate(${x + o} ${y})`}>
          <path d={`M${-w / 2} 0V${s}A${w / 2} ${w * 0.14} 0 0 0 ${w / 2} ${s}V0Z`} fill="#c9861c" />
          <path d={`M${w * 0.18} ${w * 0.13}V${s + w * 0.12}A${w / 2} ${w * 0.14} 0 0 0 ${w / 2} ${s}V0Z`} fill="#8a5410" />
          <path d={`M${-w * 0.38} ${w * 0.09}v${s * 0.9}`} stroke="#ffe08a" strokeWidth={6} strokeLinecap="round" />
          <ellipse rx={w / 2} ry={w * 0.14} fill="#ffc233" /><ellipse rx={w * 0.34} ry={w * 0.09} fill="none" stroke="#e39a20" strokeWidth={3} />
        </g>
      ); })}
    </g>
  );
};

/** Gerobak koin di atas rel. load = banyak tumpukan (0..3). */
export const Cart: React.FC<{ x: number; y: number; s?: number; load?: number; t: number }> = ({ x, y, s = 1, load = 3, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 13 + x * 0.05) * 1}) scale(${s})`}>
    <ellipse cx={8} cy={10} rx={78} ry={13} fill="#2c1a4a" opacity={0.45} />
    {load > 0 && [[-30, 34], [4, 52], [36, 28]].slice(0, Math.ceil(load)).map(([a, h], i) => <Stack key={i} x={a} base={-50} w={38} h={h * Math.min(1, load)} />)}
    <path d="M-66 -62L-52 -76H72L66 -62Z" fill="#84502f" />
    <Shade d="M-66 -62H66L52 -14Q50 -10 44 -10H-44Q-50 -10 -52 -14Z" tones={WOOD} L={L} s={[4, 12, 7]}>
      {[-34, 0, 34].map((a) => <path key={a} d={`M${a} -60l-3 50`} stroke="#84502f" strokeWidth={4} />)}
    </Shade>
    <path d="M-66 -62H66" stroke="#4a3458" strokeWidth={9} strokeLinecap="round" />
    {[-38, 38].map((a) => <g key={a} transform={`translate(${a} -4)`}><circle r={15} fill="#2c2456" /><circle r={7} fill="#b7a8d8" /><path d="M-7 0H7" stroke="#2c2456" strokeWidth={3} transform={`rotate(${x * 2})`} /></g>)}
  </g>
);

const Shadow: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g fill="#3a2258"><path d={`M${x - w * 0.46} ${y}H${x + w * 0.46}L${x + w * 0.82} ${y + w * 0.16}H${x - w * 0.1}Z`} opacity={0.2} /><ellipse cx={x + w * 0.04} cy={y + 3} rx={w * 0.56} ry={w * 0.055} opacity={0.34} /></g>
);

const NEUTRAL: Tones = ["#5f5272", "#83758c", "#bdb0b4", "#ebe2dc"];

/** Rumah kampung tiga tipe (L2 latar bawah): pelana, limas, atap datar dengan tandon. */
const House: React.FC<{ x: number; y: number; s: number; kind: number; t: number }> = ({ x, y, s, kind, t }) => {
  const wall = [CREAM, TEAL, BRICK, SLATE][kind % 4], roof = [BRICK, SLATE, TEAL, BRICK][kind % 4];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-84 0H84L170 40H4Z" fill="#3a2258" opacity={0.22} />
      <path d="M72 -82L104 -102V-18L72 0Z" fill={wall[0]} />
      <Shade d={rr(-74, -84, 148, 84, 5, 3)} tones={wall} L={L} s={[3, 10, 6]} />
      <path d={rr(-18, -52, 34, 52, 8, 1)} fill="#2c2456" />
      {[-56, 28].map((a) => <g key={a}><path d={rr(a, -62, 28, 26, 5)} fill="#ffd98f" opacity={0.75 + 0.2 * Math.sin(t * 1.3 + x + a)} /><path d={`M${a + 14} -62v26M${a} -49h28`} stroke="#8a5a34" strokeWidth={3} /></g>)}
      {kind % 3 === 0 && <><Shade d="M-92 -80L0 -140L92 -80Z" tones={roof} L={L} s={[4, 12, 7]} /><path d="M92 -80L122 -100L30 -160L0 -140Z" fill={roof[0]} /></>}
      {kind % 3 === 1 && <><Shade d="M-92 -80L-48 -128H50L92 -80Z" tones={roof} L={L} s={[4, 12, 7]} /><path d="M92 -80L122 -100L80 -146L50 -128Z" fill={roof[0]} />{[-40, -10, 20].map((a) => <path key={a} d={`M${a} -126l-12 44`} stroke={roof[1]} strokeWidth={4} />)}</>}
      {kind % 3 === 2 && <><Shade d={rr(-84, -102, 168, 22, 7)} tones={roof} L={L} s={[3, 8, 5]} /><Shade d={rr(10, -146, 46, 44, 12, 4)} tones={STEEL} L={L} s={[3, 9, 5]} /><path d="M-54 -102v-34" stroke="#4a3458" strokeWidth={5} /></>}
    </g>
  );
};

/** Bidang tanah berbeda bahan: pelat batu, petak rumput, dan kerikil. */
const Patches: React.FC = () => (
  <g>
    {[[1170, 612, 520, "#d7a98e"], [1990, 612, 560, "#c7a0a0"], [2680, 615, 520, "#e4c4a0"], [270, 566, 330, "#efd5ae"]].map(([x, y, w, c]) => (
      <g key={String(x)}>
        <path d={`M${Number(x) - Number(w) / 2} ${Number(y) - 34}h${w}l54 64h${-Number(w) - 108}Z`} fill={String(c)} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${Number(x) - Number(w) / 2 + (i * Number(w)) / 8} ${Number(y) - 34}l${(i - 4) * 13} 64`} stroke="#b9877e" strokeWidth={2.5} />)}
      </g>
    ))}
    {[[40, 700, 170], [1180, 800, 260], [1760, 770, 200], [2260, 840, 240], [-380, 880, 220], [900, 990, 300], [2900, 760, 220]].map(([x, y, w], i) => (
      <g key={i}>
        <path d={`M${x - w} ${y}Q${x - w * 0.6} ${y - w * 0.26} ${x} ${y - w * 0.2}Q${x + w * 0.8} ${y - w * 0.28} ${x + w} ${y + 8}Q${x + w * 0.3} ${y + w * 0.22} ${x - w * 0.4} ${y + w * 0.18}Z`} fill="#a9a878" />
        {Array.from({ length: 16 }, (_, k) => { const a = x - w * 0.75 + R(k, i + 3) * w * 1.5, b = y - w * 0.12 + R(k, i + 9) * w * 0.24; return <path key={k} d={`M${a - 10} ${b}q4 -15 8 -2q3 -18 8 0q5 -11 7 2Z`} fill={k % 3 ? "#6f8f66" : "#d8d29a"} />; })}
      </g>
    ))}
  </g>
);

/** Perabot sisi jalur: sinyal, lampu, tumpukan bantalan, dan tong. */
const Trackside: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[1405, 1760, 2330].map((x, i) => <g key={x} transform={`translate(${x} 622)`}><path d="M0 0L52 22" stroke="#3a2258" strokeWidth={8} opacity={0.22} /><path d="M0 0V-96" stroke="#4a3458" strokeWidth={9} strokeLinecap="round" /><path d={rr(-15, -136, 30, 48, 12)} fill="#2c2456" /><circle cy={-124} r={7} fill="#ff9f43" opacity={0.6 + 0.4 * Math.sin(t * 3 + i * 2)} /><circle cy={-103} r={7} fill="#7fd0c8" opacity={0.5} /></g>)}
    {[760, 1420, 2140, 2960].map((x, i) => <g key={x} transform={`translate(${x} ${735 + (i % 2) * 14})`}><path d="M-52 8H52L94 28H-10Z" fill="#3a2258" opacity={0.22} />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * 3} ${-k * 17})`}><path d={rr(-52 + k * 8, -13, 100 - k * 16, 17, 5)} fill="#84502f" /><path d={`M${-46 + k * 8} -10h${86 - k * 16}`} stroke="#f0c284" strokeWidth={3} strokeLinecap="round" /></g>)}</g>)}
    {[[1075, 760], [1118, 772], [2480, 752]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><ellipse cx={14} cy={4} rx={30} ry={7} fill="#3a2258" opacity={0.3} /><Shade d={rr(-20, -50, 40, 52, 11)} tones={TEAL} L={L} s={[3, 9, 5]} /><path d="M-20 -34h40M-20 -14h40" stroke="#0f3f44" strokeWidth={4} /></g>)}
  </g>
);

/** Deret kampung di depan jalur: mengisi sepertiga bawah saat kamera mundur. */
const Kampung: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <path d="M-1200 985Q300 950 1200 990T3000 968T4200 985" stroke="#a87a86" strokeWidth={34} fill="none" />
    <path d="M-1200 985Q300 950 1200 990T3000 968T4200 985" stroke="#fff2d8" strokeWidth={4} fill="none" strokeDasharray="26 30" />
    {Array.from({ length: 22 }, (_, i) => { const x = -620 + i * 190 + (R(i, 2) - 0.5) * 70; return <House key={i} x={x} y={1110 + (i % 3) * 22} s={0.82 + R(i, 4) * 0.3} kind={i} t={t} />; })}
    {Array.from({ length: 12 }, (_, i) => <Tree key={i} x={-520 + i * 355} base={1165 + (i % 2) * 40} s={0.7 + R(i, 6) * 0.4} seed={i + 120} t={t} />)}
    {Array.from({ length: 20 }, (_, i) => <House key={i} x={-540 + i * 215} y={1330 + (i % 2) * 24} s={1.15} kind={i + 2} t={t} />)}
    {/* pagar rendah di tepi jalur */}
    <path d="M1250 905H2500" stroke="#6a4264" strokeWidth={7} />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${1260 + i * 58} 928v-42`} stroke="#6a4264" strokeWidth={9} strokeLinecap="round" />)}
  </g>
);


/** Asal uang 1: gedung berkubah (negara). */
export const Dome: React.FC<{ x: number; base: number; t: number }> = ({ x, base, t }) => (
  <g transform={`translate(${x} ${base})`}>
    <Shadow x={0} y={0} w={250} />
    <Shade d={rr(-128, -30, 256, 32, 8)} tones={CREAM} L={L} s={[3, 9, 5]} />
    <Shade d={rr(-108, -132, 216, 104, 8, 2)} tones={CREAM} L={L} s={[5, 14, 8]} />
    {[-82, -41, 0, 41, 82].map((a) => <g key={a}><path d={rr(a - 11, -118, 22, 88, 8, 2)} fill="#8a6a8a" /><path d={rr(a - 10, -120, 12, 90, 5, 2)} fill="#fff6dc" /></g>)}
    <Shade d="M-124 -132L0 -178L124 -132Z" tones={CREAM} L={L} s={[3, 9, 6]} />
    <Shade d={rr(-56, -196, 112, 26, 6)} tones={CREAM} L={L} s={[3, 8, 4]} />
    <Shade d="M-58 -194C-58 -248 -30 -272 0 -272C30 -272 58 -248 58 -194Z" tones={TEAL} L={L} s={[6, 18, 9]}>{[-30, 0, 30].map((a) => <path key={a} d={`M${a} -196Q${a * 0.8} -250 0 -272`} stroke="#17605c" strokeWidth={4} fill="none" />)}</Shade>
    <path d="M0 -272V-306" stroke="#4a3458" strokeWidth={6} strokeLinecap="round" /><path d={`M3 -306q20 ${-4 + Math.sin(t * 4) * 5} 38 2v18q-18 ${-6 + Math.sin(t * 4) * 5} -38 -2Z`} fill="#fff6dc" />
  </g>
);
/** Asal uang 2: bank berpilar dengan pintu bulat. */
export const BankHouse: React.FC<{ x: number; base: number }> = ({ x, base }) => (
  <g transform={`translate(${x} ${base})`}>
    <Shadow x={0} y={0} w={230} />
    <Shade d={rr(-112, -138, 224, 138, 8, 4)} tones={SLATE} L={L} s={[5, 15, 8]} />
    <Shade d={rr(-130, -172, 260, 38, 8)} tones={SLATE} L={L} s={[3, 10, 6]} />
    {[-84, -48, 48, 84].map((a) => <Shade key={a} d={rr(a - 12, -128, 24, 114, 7, 3)} tones={CREAM} L={L} s={[2, 7, 4]} />)}
    <circle cx={0} cy={-58} r={34} fill="#2c2456" /><circle cx={0} cy={-58} r={25} fill="#cfd6df" /><circle cx={0} cy={-58} r={8} fill="#5b6280" />
    {[0, 60, 120].map((a) => <path key={a} d="M-22 0H22" stroke="#5b6280" strokeWidth={4} transform={`translate(0 -58) rotate(${a})`} />)}
    <Shade d={rr(-124, -14, 248, 16, 5)} tones={CREAM} L={L} s={[2, 6, 3]} />
  </g>
);
/** Asal uang 3: brankas kecil (kas operator). Sengaja kecil. */
export const Safe: React.FC<{ x: number; base: number; s?: number }> = ({ x, base, s = 1 }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <Shadow x={0} y={0} w={110} />
    <path d="M-48 -92L-30 -108H66L50 -92Z" fill="#9fe0d4" /><path d="M50 -92L66 -108V-18L50 -4Z" fill="#0f3f44" />
    <Shade d={rr(-48, -92, 98, 88, 10)} tones={TEAL} L={L} s={[4, 12, 7]} />
    <path d={rr(-34, -78, 70, 60, 7)} fill="none" stroke="#17605c" strokeWidth={5} /><circle cx={2} cy={-48} r={15} fill="#cfd6df" /><path d="M2 -48l9 -9" stroke="#2c2456" strokeWidth={4} /><path d="M26 -62v28" stroke="#fff6dc" strokeWidth={6} strokeLinecap="round" />
  </g>
);
/** Depo operator: atap panjang dengan tiga pintu rangkaian. */
export const Depot: React.FC<{ x: number; base: number; t: number }> = ({ x, base, t }) => (
  <g transform={`translate(${x} ${base})`}>
    <Shadow x={0} y={0} w={400} />
    <path d="M186 -140L228 -166V-26L186 0Z" fill="#5a2440" />
    <Shade d={rr(-188, -140, 376, 140, 6, 3)} tones={CREAM} L={L} s={[5, 15, 8]} />
    {[-124, 0, 124].map((a, i) => <g key={a}><path d={rr(a - 48, -108, 96, 108, 40, 2)} fill="#2c2456" />
      <Shade d={rr(a - 36, -84, 72, 84, 20, 2)} tones={STEEL} L={L} s={[3, 9, 5]} /><path d={rr(a - 27, -72, 54, 24, 7)} fill="#2a3566" /><path d={`M${a - 36} -38h72`} stroke="#dc4430" strokeWidth={13} />{[-20, 20].map((o) => <circle key={o} cx={a + o} cy={-17} r={5} fill="#fff4d2" opacity={0.75 + 0.25 * Math.sin(t * 2 + i + o)} />)}</g>)}
    <Shade d="M-214 -138Q-100 -214 0 -214Q100 -214 214 -138Z" tones={BRICK} L={L} s={[6, 18, 9]}>{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-180 + i * 30} -138Q${(-180 + i * 30) * 0.7} -196 ${(-180 + i * 30) * 0.4} -214`} stroke="#8a3a48" strokeWidth={4} fill="none" />)}</Shade>
    <path d="M214 -138L252 -162Q150 -226 40 -230L0 -214Q100 -214 214 -138Z" fill="#5a2440" />
    <path d="M-214 -138H214" stroke="#fff6dc" strokeWidth={9} strokeLinecap="round" />
  </g>
);
/** Pabrik beratap gerigi dengan cerobong dan derek. */
export const Factory: React.FC<{ x: number; base: number; t: number }> = ({ x, base, t }) => (
  <g transform={`translate(${x} ${base})`}>
    <Shadow x={0} y={0} w={440} />
    <Shade d={rr(132, -330, 44, 200, 8, 2)} tones={BRICK} L={L} s={[4, 12, 7]} /><path d="M132 -300h44M132 -272h44" stroke="#fff6dc" strokeWidth={9} />
    {[0, 1, 2].map((i) => { const k = (t * 0.22 + i / 3) % 1; return <circle key={i} cx={154 + k * 90} cy={-348 - k * 110} r={18 + k * 30} fill="#fff6dc" opacity={0.65 * (1 - k)} />; })}
    <path d="M200 -150L240 -174V-24L200 0Z" fill="#2c2456" />
    <Shade d={rr(-204, -150, 406, 150, 5, 3)} tones={SLATE} L={L} s={[5, 15, 8]} />
    {[0, 1, 2, 3].map((i) => { const a = -204 + i * 101.5; return <g key={i}><Shade d={`M${a} -148V-232L${a + 101.5} -148Z`} tones={TEAL} L={L} s={[3, 10, 6]} /><path d={`M${a + 7} -156V-216`} stroke="#fff0c0" strokeWidth={8} strokeLinecap="round" /></g>; })}
    <path d={rr(-170, -96, 130, 96, 12, 2)} fill="#221a44" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={rr(0 + i * 36, -108, 24, 38, 5)} fill="#ffd98f" opacity={0.7 + 0.3 * Math.sin(t * 1.7 + i * 2)} />)}
    <path d="M-150 -30h90M-150 -52h90" stroke="#8d96ac" strokeWidth={9} strokeLinecap="round" />
  </g>
);
/** Kanopi peron dengan penumpang kecil. */
export const Halt: React.FC<{ x: number; base: number; t: number }> = ({ x, base, t }) => (
  <g transform={`translate(${x} ${base})`}>
    <Shadow x={0} y={0} w={420} />
    {[-160, -50, 60, 170].map((a) => <Shade key={a} d={rr(a - 8, -150, 16, 150, 5, 2)} tones={SLATE} L={L} s={[2, 6, 4]} />)}
    {[-120, -88, -8, 28, 112].map((a, i) => <g key={a} transform={`translate(${a} ${Math.sin(t * 2 + i) * 1.5})`}><path d="M-13 0V-38Q-13 -54 0 -54Q13 -54 13 -38V0Z" fill={["#dc4430", "#2c8c86", "#6a5e98", "#f2762f", "#17605c"][i]} /><circle cy={-68} r={12} fill={["#cd8c66", "#a8694c", "#e4ac84"][i % 3]} /><path d="M-12 -70Q-10 -86 4 -82Q14 -80 12 -68Z" fill="#1c0c26" /></g>)}
    <Shade d="M-220 -146Q0 -226 220 -146L212 -128Q0 -196 -212 -128Z" tones={TEAL} L={L} s={[4, 12, 7]} />
    <path d="M-212 -128Q0 -196 212 -128" stroke="#fff6dc" strokeWidth={6} fill="none" strokeDasharray="18 12" />
  </g>
);
/** Palang perlintasan. open 0..1. */
export const Gate: React.FC<{ x: number; y: number; open: number; t: number }> = ({ x, y, open, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={8} cy={48} rx={56} ry={12} fill="#3a2258" opacity={0.4} />
    <Shade d={rr(-20, -150, 40, 196, 12, 6)} tones={TEAL} L={L} s={[3, 10, 6]} />
    <circle cx={0} cy={-168} r={20} fill="#2c2456" /><circle cx={0} cy={-168} r={11} fill="#ff9f43" opacity={0.65 + 0.35 * Math.sin(t * 5)} />
    <g transform={`translate(0 -96) rotate(${mix(0, -62, open)})`}>
      {/* lengan melintang di depan rel, menunjuk ke bawah-kanan sebelum diangkat */}
      <g transform="rotate(62)"><path d={rr(-10, -15, 190, 30, 15)} fill="#fff6dc" />{[28, 78, 128].map((a) => <path key={a} d={`M${a} -15h26l-14 30h-26Z`} fill="#dc4430" />)}<path d={rr(-10, 6, 190, 9, 5)} fill="#8a6a8a" opacity={0.55} /></g>
      <circle r={17} fill="#cfd6df" /><circle r={6} fill="#2c2456" />
    </g>
  </g>
);

/** Awan, pohon, jalan, kota jauh, dan lalu lintas kecil: bumi pagi atau sore. */
export const Ground: React.FC<{ t: number; cam: Cam; dusk?: boolean }> = ({ t, cam, dusk }) => (
  <>
    <Layer cam={cam} d={0.08}>
      <rect x={-2000} y={-900} width={6400} height={2600} fill={dusk ? "#f3a15f" : "#fbe4bd"} />
      {(dusk ? [["#9a4f7c", -300], ["#c96672", 40], ["#e98466", 190]] : [["#e9b9a4", -300], ["#f3ceac", 0], ["#f8dab4", 180]]).map(([c, y]) => <path key={String(y)} d={`M-2000 -900H4400V${y}C3000 ${Number(y) - 50} 1800 ${Number(y) + 60} 800 ${y}S-900 ${Number(y) + 40} -2000 ${y}Z`} fill={String(c)} />)}
      <circle cx={dusk ? 1750 : 230} cy={150} r={150} fill="#fff1c9" opacity={0.35} /><circle cx={dusk ? 1750 : 230} cy={150} r={74} fill="#fff6d8" />
    </Layer>
    <Layer cam={cam} d={0.22}>
      <FarCity x0={-900} x1={3300} base={405} seed={23} fill={dusk ? "#a4607f" : "#dcaea6"} hi="#ffe6bc" t={t} lights={dusk ? 0.05 : 0.01} />
    </Layer>
    <Layer cam={cam} d={0.16}>
      <g transform={`translate(${(t * 9) % 200} 0)`}><Cloud x={620} y={120} s={80} seed={4} base="#fff0dc" lit="#ffffff" shadow="#e6bdb4" /><Cloud x={1500} y={190} s={55} seed={9} base="#fff0dc" lit="#ffffff" shadow="#e6bdb4" op={0.9} /><Cloud x={2400} y={100} s={90} seed={2} base="#fff0dc" lit="#ffffff" shadow="#e6bdb4" /></g>
    </Layer>
    <Layer cam={cam} d={1}>
      <path d="M-1200 392Q200 360 900 388T2200 380T4200 392V1700H-1200Z" fill={dusk ? "#b97e84" : "#e9c59c"} />
      <path d="M-1200 455Q300 420 1100 462T2600 448T4200 465V1700H-1200Z" fill={dusk ? "#a66d80" : "#dfb391"} />
      <path d="M-1200 925Q200 880 1000 935T2400 905T4200 940V1700H-1200Z" fill={dusk ? "#8e5c76" : "#c9968a"} />
      {/* jalan jauh dengan motor dan angkot mini */}
      <path d="M-1200 438H4200" stroke="#a87a86" strokeWidth={20} /><path d="M-1200 438H4200" stroke="#fff2d8" strokeWidth={3} strokeDasharray="26 30" />
      {Array.from({ length: 14 }, (_, i) => { const x = ((R(i, 2) * 4200 + t * (50 + R(i, 3) * 60)) % 4200) - 800; return <g key={i} transform={`translate(${x} 432)`}><path d={rr(-17, -15, i % 3 ? 26 : 40, 15, 6)} fill={["#dc4430", "#2c8c86", "#6a5e98", "#ff9f43"][i % 4]} /><circle cx={-9} cy={1} r={4.5} fill="#2c2456" /><circle cx={i % 3 ? 3 : 15} cy={1} r={4.5} fill="#2c2456" /></g>; })}
      {/* detail tanah: kerikil dan rumput */}
      {Array.from({ length: 150 }, (_, i) => { const x = -700 + R(i, 7) * 4200, y = 480 + R(i, 8) * 640; return i % 4 === 0 ? <path key={i} d={`M${x - 11} ${y}q4 -16 8 -2q3 -20 8 0q5 -12 8 2Z`} fill="#5f8a6a" opacity={0.75} /> : <ellipse key={i} cx={x} cy={y} rx={3 + R(i, 9) * 5} ry={2 + R(i, 10) * 2} fill={i % 2 ? "#a87a7e" : "#fbe6c4"} opacity={0.65} />; })}
    </Layer>
  </>
);

/** Seluruh jalur uang: rel, perhentian, pohon, tiang listrik. gate 0..1 = bukaan palang. */
export const MoneyWorld: React.FC<{ t: number; gate?: number }> = ({ t, gate = 0 }) => (
  <g>
    <Patches />
    {[-60, 40, 530, 700, 1450, 1650, 1700, 2290, 2380, 2900, 3000].map((x, i) => <Tree key={x} x={x} base={500 + (i % 3) * 22} s={0.6 + R(i, 5) * 0.45} seed={i + 4} t={t} />)}
    <Dome x={270} base={548} t={t} />
    <Depot x={1170} base={590} t={t} />
    <Factory x={1990} base={590} t={t} />
    <Halt x={2670} base={595} t={t} />
    {/* tiang dan kabel aliran atas di ruas pabrik-peron */}
    <path d="M2250 470Q2480 492 2700 470T3150 475" stroke="#4a3458" strokeWidth={3} fill="none" />
    {[2250, 2400, 3020].map((x) => <g key={x}><path d={`M${x} 640V462H${x + 46}`} stroke="#5b6280" strokeWidth={10} fill="none" strokeLinecap="round" /></g>)}
    <Track d={bd(FEED.state)} /><Track d={bd(FEED.bank)} /><Track d={bd(FEED.cash)} />
    <Track d={`M${WESEL[0]} ${TRUNK_Y}H3500`} />
    <circle cx={WESEL[0]} cy={TRUNK_Y} r={17} fill="#ff9f43" stroke="#4a3458" strokeWidth={6} /><path d={`M${WESEL[0] + 14} ${TRUNK_Y + 26}l22 30`} stroke="#4a3458" strokeWidth={9} strokeLinecap="round" /><circle cx={WESEL[0] + 40} cy={TRUNK_Y + 62} r={13} fill="#dc4430" />
    {/* lempeng peron di bawah kanopi */}
    <path d="M2430 596H2935L2962 626H2410Z" fill="#ead3ab" /><path d="M2410 626H2962V642H2410Z" fill="#8a5a6a" /><path d="M2420 620H2952" stroke="#ff9f43" strokeWidth={6} strokeDasharray="22 12" />
    <Trackside t={t} />
    <Kampung t={t} />
    <BankHouse x={225} base={812} />
    <Safe x={560} base={900} />
    <Gate x={1535} y={600} open={gate} t={t} />
    {[[20, 940, 1.1], [880, 880, 0.85], [1330, 875, 0.75], [1850, 875, 0.9], [2560, 880, 0.9]].map(([x, y, s], i) => <Tree key={i} x={x} base={y} s={s} seed={i + 31} t={t} />)}
  </g>
);

/** Peti bertanda koin (satuan 1 persen). tone: netral, negara, bank, kas. */
export const Crate: React.FC<{ x: number; y: number; s: number; kind: 0 | 1 | 2 | 3; lift?: number }> = ({ x, y, s, kind, lift = 0 }) => {
  const T: Tones = [NEUTRAL, BRICK, SLATE, TEAL][kind];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 6H38L46 -2V8L36 16H-26Z" fill="#3a2258" opacity={0.35} />
      <g transform={`translate(0 ${-lift})`}>
        <path d="M-29 -38L-17 -50H41L29 -38Z" fill={T[3]} /><path d="M29 -38L41 -50V-8L29 4Z" fill={T[0]} />
        <path d={rr(-29, -38, 58, 42, 5)} fill={T[2]} /><path d={rr(-29, -8, 58, 12, 5)} fill={T[1]} />
        <circle cy={-17} r={12} fill="#ffc233" /><circle cy={-17} r={6.5} fill="none" stroke="#c9861c" strokeWidth={3} /><path d="M-8 -22q4 -6 10 -5" stroke="#fff8da" strokeWidth={3} fill="none" strokeLinecap="round" />
        {/* pola isian membedakan porsi tanpa bergantung warna */}
        {kind === 2 && <path d="M-25 -4l10 -10M15 -26l10 -10M17 -2l9 -9" stroke="#fff6dc" strokeWidth={4} strokeLinecap="round" />}
        {kind === 3 && <path d={rr(-24, -33, 48, 32, 4)} fill="none" stroke="#fff6dc" strokeWidth={3.5} strokeDasharray="6 5" />}
        <path d="M-25 -34H25" stroke="#fff6dc" strokeWidth={2.5} opacity={0.6} />
      </g>
    </g>
  );
};

/** Rangka kereta setengah jadi: ruas tersambung sebanyak p (0..3). */
export const Frame3: React.FC<{ x: number; y: number; s: number; p: number }> = ({ x, y, s, p }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={6} cy={10} rx={128} ry={13} fill="#3a2258" opacity={0.4} />
    <path d="M-130 4H130" stroke="#4a3458" strokeWidth={7} strokeLinecap="round" />
    {[0, 1, 2].map((i) => { const k = Math.max(0, Math.min(1, p - i)), a = -120 + i * 82; return (
      <g key={i}>
        <path d={rr(a, -76, 76, 70, 12, 5)} fill="none" stroke="#fff6dc" strokeWidth={3.5} strokeDasharray="9 8" opacity={1 - k} />
        {k > 0 && <g transform={`translate(0 ${-(1 - k) * 46})`} opacity={k}>
          <Shade d={rr(a, -76, 76, 70, 12, 5)} tones={STEEL} L={L} s={[3, 9, 5]} />
          <path d={rr(a + 10, -64, 24, 26, 5)} fill="#2a3566" /><path d={rr(a + 42, -64, 24, 26, 5)} fill="#2a3566" /><path d={`M${a + 2} -28h72`} stroke="#dc4430" strokeWidth={12} />
          {i === 2 && <path d={`M${a + 64} -76q16 6 12 40`} stroke="#f0602c" strokeWidth={9} fill="none" strokeLinecap="round" />}
        </g>}
        {[a + 18, a + 58].map((w) => <circle key={w} cx={w} cy={-3} r={9} fill="#2c2456" stroke="#b7a8d8" strokeWidth={3} />)}
      </g>
    ); })}
  </g>
);

/** Kereta jadi (komposisi pendek, tampak samping). */
export const Consist: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <Frame3 x={x} y={y} s={s} p={3} />;

/** Map termin tertutup bersegel, tergantung pada tali. */
export const TermsFolder: React.FC<{ x: number; y: number; s: number; rot: number }> = ({ x, y, s, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0L-52 70M0 0L52 70" stroke="#4a3458" strokeWidth={6} /><circle r={11} fill="#cfd6df" stroke="#4a3458" strokeWidth={5} />
    <Shade d="M-104 68Q-104 52 -88 52H-30L-10 70H92Q108 70 108 86V212Q108 228 92 228H-88Q-104 228 -104 212Z" tones={["#8a5a34", "#b98048", "#e0ac68", "#ffe0a8"]} L={L} s={[5, 14, 8]} />
    <path d="M-104 108Q0 90 108 110" stroke="#8a5a34" strokeWidth={5} fill="none" />
    <path d="M2 54V228" stroke="#dc4430" strokeWidth={18} /><path d="M-104 150H108" stroke="#dc4430" strokeWidth={18} />
    <circle cx={2} cy={150} r={31} fill="#9c2126" /><circle cx={2} cy={150} r={19} fill="#dc4430" /><path d="M-10 140q8 -10 20 -6" stroke="#ff9a6a" strokeWidth={5} fill="none" strokeLinecap="round" />
    {[[-70, 196], [58, 100], [74, 190]].map(([a, b], i) => <path key={i} d={`M${a} ${b}h${14 + i * 5}`} stroke="#b98048" strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

/** Penanda tanya + jam pada satu perpindahan tangan; bentuk sama di semua tempat (tidak menuduh satu pihak). */
export const AskMark: React.FC<{ x: number; y: number; p: number; t: number }> = ({ x, y, p, t }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.2 + x) * 6}) scale(${p})`}>
    <path d="M-18 62L0 96L18 62Z" fill="#fff6dc" />
    <path d={rr(-112, -68, 224, 136, 40)} fill="#fff6dc" stroke="#4a3458" strokeWidth={7} />
    <g transform="translate(-48 0)"><circle r={40} fill="#2c8c86" /><circle r={31} fill="#fff6dc" /><path d="M0 0V-21" stroke="#2c2456" strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 60})`} /><path d="M0 0H14" stroke="#2c2456" strokeWidth={7} strokeLinecap="round" /></g>
    <path d="M30 -20Q32 -44 56 -42Q80 -38 74 -16Q70 -4 57 2Q52 6 52 17" stroke="#e2682f" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={52} cy={39} r={9} fill="#e2682f" />
  </g>
);

// Hitungan 9 dari 16 sebagai benda di dalam dunia: halaman depo dengan enam belas petak jalur berkedalaman (perumpamaan).
// Petak berisi rangkaian = sudah diterima; petak kosong bergaris cat = belum (C34). Tidak menggambarkan tata letak depo nyata.
import React from "react";
import { Shade, rr, type Tones, type V2 } from "@r3/art";
import { R } from "@r3/kit";

const L: V2 = [0.82, -0.57];
const STEEL: Tones = ["#5b6280", "#8d96ac", "#cfd6df", "#fff6ec"];
const RED: Tones = ["#6e1420", "#9c2126", "#dc4430", "#ff9a6a"];
const CONC: Tones = ["#4a2c52", "#6a4264", "#8e5c76", "#d89c9c"];

/** Satu petak: rel, bantalan, dan penahan; berisi rangkaian 3/4 atau garis cat kosong. */
const Berth: React.FC<{ x: number; y: number; s: number; filled: boolean; off: number; t: number; i: number }> = ({ x, y, s, filled, off, t, i }) => {
  const dx = -64, dy = -50; // arah surut badan
  const face = rr(-70, -150, 140, 140, 34, 12);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* lempeng petak bertebal */}
      <path d="M-122 6L-206 -70H58L122 6Z" fill="#6a4264" />
      <path d="M-122 6H122V26H-122Z" fill="#412548" /><path d="M-122 6H122" stroke="#e0a49a" strokeWidth={3} />
      {Array.from({ length: 6 }, (_, k) => { const f = k / 5; return <path key={k} d={`M${-92 + dx * f * 1.3} ${-2 + dy * f * 1.3}h${170}`} stroke="#35203f" strokeWidth={9} strokeLinecap="round" />; })}
      {[-48, 48].map((a) => <path key={a} d={`M${a + dx * 1.35} ${-2 + dy * 1.35}L${a + 6} 6`} stroke="#ffd2a0" strokeWidth={5} strokeLinecap="round" />)}
      {off > 0 && (
        <g opacity={off}>
          {/* hantu badan kereta yang belum datang: bidang teal tembus bergaris putus */}
          <path d={`M${-70} -4L${-70 + dx * 1.2} ${-4 + dy * 1.2}H${70 + dx * 1.2}L70 -4Z`} fill="#2fb6b0" fillOpacity={0.4} />
          <path d={`M-62 -146L${-62 + dx} ${-146 + dy}H${58 + dx}L58 -146Z`} fill="#8ff0e4" fillOpacity={0.14} stroke="#a8fff2" strokeWidth={5} strokeDasharray="16 11" strokeLinecap="round" />
          <path d={`M-70 -122L${-70 + dx} ${-122 + dy}V${-22 + dy}L-70 -22Z`} fill="#8ff0e4" fillOpacity={0.12} stroke="#a8fff2" strokeWidth={5} strokeDasharray="16 11" strokeLinecap="round" />
          <path d={face} fill="#2fb6b0" fillOpacity={0.2} stroke="#c4fff6" strokeWidth={7} strokeDasharray="18 12" strokeLinecap="round" />
          <path d={rr(-48, -106, 96, 42, 8)} fill="none" stroke="#a8fff2" strokeWidth={4} strokeDasharray="10 10" />
          <path d="M-52 4l8 -22h16l8 22M24 4l8 -22h16l8 22" fill="#e2682f" /><path d="M-40 -18h8M36 -18h8" stroke="#ffd2a0" strokeWidth={5} />
        </g>
      )}
      {filled && (
        <g opacity={1 - off} transform={`translate(0 ${Math.sin(t * 2 + i) * 0.8})`}>
          <ellipse cx={-22} cy={0} rx={110} ry={18} fill="#150a2a" opacity={0.55} />
          <path d={`M-62 -146L${-62 + dx * 1.5} ${-146 + dy * 1.5}Q${dx * 1.5} ${-168 + dy * 1.5} ${58 + dx * 1.5} ${-146 + dy * 1.5}L58 -146Q0 -166 -62 -146Z`} fill="#7c85a2" />
          <path d={`M-70 -122L${-70 + dx * 1.5} ${-122 + dy * 1.5}V${-22 + dy * 1.5}L-70 -22Z`} fill="#b3bccd" />
          <path d={`M-70 -112L${-70 + dx * 1.5} ${-112 + dy * 1.5}v12L-70 -100Z`} fill="#dc4430" /><path d={`M-70 -48L${-70 + dx * 1.5} ${-48 + dy * 1.5}v10L-70 -38Z`} fill="#b52a25" />
          {[0.18, 0.44, 0.7, 0.96, 1.22].map((f) => <path key={f} d={`M${-70 + dx * f} ${-92 + dy * f}l${dx * 0.17} ${dy * 0.17}v30l${-dx * 0.17} ${-dy * 0.17}Z`} fill="#2c2750" />)}
          {[0.35, 0.55, 1.1, 1.3].map((f) => <circle key={f} cx={-70 + dx * f} cy={-14 + dy * f} r={9} fill="#120a22" />)}
          <path d={`M${-30 + dx} ${-160 + dy}h42`} stroke="#58607c" strokeWidth={11} strokeLinecap="round" />
          <Shade d={face} tones={STEEL} L={L} s={[4, 13, 8]} />
          <Shade d={rr(-62, -142, 124, 114, 26, 14)} tones={RED} L={L} s={[3, 10, 6]} />
          <path d={rr(-50, -134, 100, 22, 10)} fill="#17132e" />{[-34, 34].map((a) => <circle key={a} cx={a} cy={-123} r={6} fill="#fff2c8" />)}
          <path d={rr(-50, -106, 100, 44, 8)} fill="#2a3566" /><path d="M-40 -62L-8 -106H10L-22 -62Z" fill="#9aa6dc" opacity={0.4} /><path d="M0 -106v44" stroke="#141030" strokeWidth={5} />
          {Array.from({ length: 20 }, (_, k) => <circle key={k} cx={-45 + (k % 10) * 10} cy={-55 + Math.floor(k / 10) * 8} r={3 - Math.floor(k / 10)} fill="#3a0e22" />)}
          <path d={rr(-30, -42, 60, 8, 4)} fill="#fff8ec" />{[-47, 47].map((a) => <g key={a}><circle cx={a} cy={-38} r={14} fill="#fff0c0" opacity={0.3} /><circle cx={a} cy={-38} r={6} fill="#fff4d2" /></g>)}
          <path d={rr(-64, -27, 128, 13, 4)} fill="#cfd6df" />
          <path d="M-70 -14H-34L-26 0H26L34 -14H70L62 14Q0 22 -62 14Z" fill="#f0602c" />
          <path d="M-58 -120Q-56 -140 -34 -144" stroke="#ffd4c4" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Enam belas petak, empat kedalaman. Urutan hitung: depan ke belakang, kiri ke kanan; tujuh pertama berisi. */
export const Yard: React.FC<{ t: number; rise: number; offAt: (k: number) => number; vertical: boolean }> = ({ t, rise, offAt, vertical }) => {
  const rows = vertical
    ? [{ y: 478, s: 0.36, x: 975, g: 128 }, { y: 545, s: 0.43, x: 975, g: 140 }, { y: 628, s: 0.5, x: 975, g: 152 }, { y: 728, s: 0.57, x: 975, g: 158 }]
    : [{ y: 450, s: 0.64, x: 1215, g: 214 }, { y: 552, s: 0.76, x: 1235, g: 256 }, { y: 674, s: 0.88, x: 1255, g: 298 }, { y: 826, s: 1.0, x: 1280, g: 336 }];
  return (
    <g>
      {[3, 2, 1, 0].map((front) => { const r = rows[3 - front]; return (
        <g key={front}>
          {[0, 1, 2, 3].map((c) => { const idx = front * 4 + c; const filled = idx < 7; const p = Math.max(0, Math.min(1, rise * 1.6 - idx * 0.035));
            return <Berth key={c} i={idx} x={r.x + (c - 1.5) * r.g} y={r.y + (1 - p) * 40} s={r.s * (0.7 + 0.3 * p)} filled={filled} off={filled ? 0 : offAt(idx - 7)} t={t} />; })}
        </g>
      ); })}
    </g>
  );
};

/** Latar halaman depo: hanggar beratap lengkung (tengara), menara lampu, derek, gerobak suku cadang, kabel. */
export const DepotBack: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <path d="M-500 400C300 372 900 392 1500 372S2200 385 2420 378V1400H-500Z" fill="#6a3c68" />
    <path d="M-500 470L2420 452V1400H-500Z" fill="#59325c" />
    {Array.from({ length: 420 }, (_, i) => <ellipse key={i} cx={-300 + R(i, 81) * 2500} cy={470 + R(i, 82) ** 0.8 * 520} rx={2 + R(i, 83) * 8} ry={1.4 + R(i, 83) * 4} fill={["#8e5470", "#43264a", "#a96a68"][i % 3]} />)}
    {/* jalur menuju hanggar, garis cat, dan genangan cahaya lampu */}
    {[-2.4, -1.5, -0.7, 0.1, 0.9, 1.7, 2.5].map((k) => <g key={k}><path d={`M${1180 + k * 150} 456L${1180 + k * 640} 1060`} stroke="#4a2850" strokeWidth={26} /><path d={`M${1170 + k * 150} 456L${1156 + k * 640} 1060M${1192 + k * 150} 456L${1206 + k * 640} 1060`} stroke="#b98694" strokeWidth={3} opacity={0.7} /></g>)}
    {[[90, 520], [740, 540], [1330, 515], [1900, 545]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={150} ry={34} fill="#ffcf8a" opacity={0.14} />)}
    {[[760, 760, 90], [1760, 600, 60], [1650, 930, 120]].map(([x, y, w]) => <g key={x}><ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#8a4e86" /><path d={`M${x - w * 0.6} ${y - 3}h${w * 0.7}`} stroke="#ffb98e" strokeWidth={4} strokeLinecap="round" /></g>)}
    {[[420, 0.9], [1000, 1.05], [1660, 0.85]].map(([x, k], n) => (
      <g key={n} transform={`translate(${x} 404) scale(${k})`}>
        <Shade d="M-270 0V-92Q-130 -196 0 -196Q130 -196 270 -92V0Z" tones={n % 2 ? ["#123a52", "#1c5670", "#2a768c", "#8cd0d4"] : ["#35245a", "#4e3a7e", "#6c549c", "#d4b4e6"]} L={L} s={[8, 24, 12]} />
        {[-200, -120, -40, 40, 120, 200].map((a) => <path key={a} d={`M${a} -4V${-96 - (1 - Math.abs(a) / 270) * 80}`} stroke="#ffffff" strokeOpacity={0.14} strokeWidth={7} />)}
        <path d="M-150 0V-62Q-75 -108 0 -62V0ZM40 0V-62Q112 -108 184 -62V0Z" fill="#1a0f34" />
        {[-110, -50, 80, 140].map((a, i) => <circle key={a} cx={a} cy={-46} r={9} fill="#ffd98f" opacity={0.55 + 0.35 * Math.sin(t * 2.2 + i + n)} />)}
      </g>
    ))}
    {[90, 740, 1330, 1900].map((x, i) => <g key={x}><path d={`M${x} 452V190M${x - 34} 190h68`} stroke="#2b1b4c" strokeWidth={11} strokeLinecap="round" />{[190, 240, 300, 370].map((y) => <path key={y} d={`M${x - 14} ${y}l28 30`} stroke="#2b1b4c" strokeWidth={5} />)}{[-24, 24].map((a) => <g key={a}><circle cx={x + a} cy={200} r={34} fill="#ffe3a8" opacity={0.2 + 0.08 * Math.sin(t * 3 + i)} /><circle cx={x + a} cy={200} r={9} fill="#fff4d2" /></g>)}</g>)}
    <path d="M-400 232Q300 268 960 236T2320 240M-400 262Q400 300 960 266T2320 272" stroke="#241345" strokeWidth={4} fill="none" />
    {/* derek gantung */}
    <g><path d="M1420 404V268H1640V404" stroke="#f2b632" strokeWidth={14} fill="none" strokeLinejoin="round" /><path d="M1420 296L1640 268" stroke="#c98a20" strokeWidth={6} /><path d={`M${1530 + Math.sin(t * 0.8) * 40} 274v${46 + Math.sin(t * 1.3) * 8}`} stroke="#1c0f36" strokeWidth={5} /><circle cx={1530 + Math.sin(t * 0.8) * 40} cy={330 + Math.sin(t * 1.3) * 8} r={10} fill="#e2682f" /></g>
    {/* gerobak suku cadang melintas */}
    {(() => { const x = 60 + ((t * 46) % 520); return <g transform={`translate(${x} 470) scale(0.6)`}><Shade d={rr(-70, -62, 140, 52, 10)} tones={CONC} L={L} /><circle cx={-28} cy={-86} r={26} fill="none" stroke="#cfd6df" strokeWidth={12} /><path d={rr(14, -100, 46, 40, 8)} fill="#2c8c86" />{[-44, 44].map((a) => <circle key={a} cx={a} cy={0} r={17} fill="#150a2a" />)}</g>; })()}
  </g>
);

/** Birai peron tempat map berdiri: lempeng bertebal, pagar, peti kayu, gulungan kabel. */
export const Ledge: React.FC<{ vertical: boolean }> = ({ vertical }) => (
  <g transform={vertical ? "translate(380 0)" : ""}>
    {!vertical && <g>
      <path d="M560 900H2400V1400H560Z" fill="#3a1f46" /><path d="M600 898H2400" stroke="#c98a8e" strokeWidth={8} />
      {Array.from({ length: 13 }, (_, i) => <g key={i}><path d={`M${700 + i * 118} 898V848`} stroke="#14304f" strokeWidth={13} strokeLinecap="round" /><circle cx={700 + i * 118} cy={846} r={9} fill="#8ec3d6" /></g>)}
      <path d="M690 858H2130M690 880H2130" stroke="#215a7c" strokeWidth={7} />
    </g>}
    <path d="M-400 800L520 770L640 884H-400Z" fill="#a8707e" /><path d="M-400 884H640V1400H-400Z" fill="#4a2a50" /><path d="M-400 884H640" stroke="#ffe0b4" strokeWidth={7} />
    {Array.from({ length: 150 }, (_, i) => <ellipse key={i} cx={-300 + R(i, 91) * 860} cy={800 + R(i, 92) * 76} rx={2 + R(i, 93) * 5} ry={1.5 + R(i, 93) * 2} fill={i % 3 ? "#7e4e68" : "#e8aea2"} />)}
    <path d="M-60 878L-30 806M130 878L136 800" stroke="#f2c05a" strokeWidth={11} strokeDasharray="22 13" />
    {!vertical && <g>
      <Shade d={rr(170, 700, 300, 118, 12)} tones={["#4a2c14", "#704420", "#9c6830", "#e8b470"]} L={L} s={[5, 15, 9]}><path d="M170 736H470M170 778H470M250 700V818M390 700V818" stroke="#5a361a" strokeWidth={5} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${182 + R(i, 95) * 250} ${708 + R(i, 96) * 100}h${14 + R(i, 97) * 30}`} stroke="#c48c4c" strokeWidth={3} strokeLinecap="round" />)}</Shade>
      <g transform="translate(60 858)"><ellipse cx={0} cy={10} rx={62} ry={12} fill="#180c30" opacity={0.45} /><circle cx={0} cy={-44} r={52} fill="#7a4c26" /><circle cx={0} cy={-44} r={38} fill="#2b1b4c" />{[26, 18, 10].map((r) => <circle key={r} cx={0} cy={-44} r={r} fill="none" stroke="#6a8ca8" strokeWidth={5} />)}<path d="M36 -22Q74 2 118 -6" stroke="#2b1b4c" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
    </g>}
  </g>
);

/** Daun lebar buram yang membingkai dua sudut (T6). */
export const Leaves: React.FC<{ x: number; y: number; flip?: boolean; t: number }> = ({ x, y, flip, t }) => (
  <g filter="url(#r3b6)" transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1) rotate(${Math.sin(t * 1.2) * 1.5})`}>
    {[[-6, 360, "#143a42"], [26, 440, "#1d5258"], [54, 380, "#143a42"], [82, 290, "#24626a"], [-32, 250, "#1d5258"]].map(([a, h, f], i) => <g key={i} transform={`rotate(${a})`}><path d={`M0 0Q${-Number(h) * 0.2} ${-Number(h) * 0.55} 0 ${-Number(h)}Q${Number(h) * 0.22} ${-Number(h) * 0.52} 0 0Z`} fill={String(f)} /><path d={`M0 -20V${-Number(h) * 0.86}`} stroke="#6cc0aa" strokeWidth={6} strokeLinecap="round" /></g>)}
  </g>
);

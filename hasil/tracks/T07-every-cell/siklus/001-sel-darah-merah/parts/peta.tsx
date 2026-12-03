// Jangkar video: peta putaran sebagai lanskap saluran darah melingkar dengan empat tempat dan cincin hari (metaphor;
// C13, C25, C43, C44, C46). Muncul di s07, s09, s21, s23, s27, s36, s42.
import React from "react";
import { R, mix } from "@r3";
import { V2 } from "@r3/art";
import { Eritrosit, TulangSpons, GADING } from "./biologi";
import { CincinHari, KantongParu, OrganBukit, SeratOtot, TulangUtuh, kotak } from "./aset";
import { Butir, Cahaya, Gelap, Langit, Organ, Warna } from "./sinema";
import { bulat, gumpal } from "./dunia";

const CX = 960, CY = 560, RX = 620, RY = 300;
export const titikPeta = (pos: number): V2 => { const a = Math.PI + pos * Math.PI * 2; return [CX + Math.cos(a) * RX, CY + Math.sin(a) * RY]; };

export const Peta: React.FC<{ t: number; nyala: number[]; pos: number; hari: number; sorotHari: number; tanya?: number; malam?: number; children?: React.ReactNode }> = ({ t, nyala, pos, hari, sorotHari, tanya = 0, malam = 0, children }) => {
  const S: V2 = [CX, CY - 40], [px, py] = titikPeta(pos), air: Warna = ["#3a0420", "#6e0a2e", "#a81c3e", "#ff7a62"];
  const redup = (i: number) => 0.42 + Math.min(1, nyala[i] ?? 0) * 0.58;
  const pendar = (i: number, x: number, y: number) => (nyala[i] ?? 0) > 0.02 ? <Cahaya x={x} y={y} r={260} c="#ffd84a" o={(nyala[i] ?? 0) * 0.5} /> : null;
  return (
    <g>
      <Langit S={S} t={t} kuat={malam ? 0.25 : 0.6} />
      <Gelap S={S} o={0.7 + malam * 0.25} />
      <Organ d={gumpal(CX, CY + 40, 900, 470, 301, 0.035, 14)} x={CX} y={CY} r={330} w={["#170a38", "#2a1458", "#442676", "#8c5aa8"]} S={S} />
      {Array.from({ length: 46 }, (_, i) => <path key={i} d={gumpal(180 + R(i, 3) * 1560, 270 + R(i, 4) * 640, 14 + R(i, 5) * 26, 8 + R(i, 6) * 12, i, 0.3, 7)} fill="#1a0c40" opacity={0.6} />)}
      {/* saluran darah melingkar bertebal */}
      <ellipse cx={CX} cy={CY + 26} rx={RX} ry={RY} fill="none" stroke="#12062e" strokeWidth={132} />
      <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#8a2c6c" strokeWidth={128} />
      <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke={air[1]} strokeWidth={94} />
      <ellipse cx={CX} cy={CY + 8} rx={RX} ry={RY} fill="none" stroke={air[2]} strokeWidth={58} opacity={0.75} />
      <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke={air[3]} strokeWidth={10} strokeLinecap="round" strokeDasharray="34 120 12 90" strokeDashoffset={-t * 130} opacity={0.75} />
      <CincinHari x={CX} y={CY + 20} rx={380} ry={150} n={30} p={hari > 0 ? hari : -1} t={t} />
      {sorotHari > 0 && <Cahaya x={CX} y={CY} r={430} c="#ffe24a" o={0.12 * sorotHari} />}
      {/* sumsum: tulang berongga merah di kiri */}
      {pendar(0, 350, 480)}
      <g opacity={redup(0)}><TulangUtuh x={300} y={600} s={0.42} S={S} buka={1}><Cahaya x={-10} y={-330} r={170} c="#ff3050" o={0.5} /></TulangUtuh></g>
      {/* paru di atas */}
      {pendar(1, 960, 230)}
      <g opacity={redup(1)}><KantongParu x={880} y={225} r={105} S={S} t={t} /><KantongParu x={1050} y={210} r={90} S={S} t={t} fase={1.4} /><KantongParu x={965} y={140} r={70} S={S} t={t} fase={2.6} /></g>
      {/* otot di kanan */}
      {pendar(2, 1590, 520)}
      <g opacity={redup(2)}><SeratOtot y={460} h={74} S={S} t={t} x0={1470} x1={1780} /><SeratOtot y={540} h={80} S={S} t={t + 0.6} x0={1500} x1={1830} /><SeratOtot y={622} h={74} S={S} t={t + 1.2} x0={1470} x1={1780} /></g>
      {/* limpa di bawah */}
      {pendar(3, 960, 860)}
      <g opacity={redup(3)}><OrganBukit x={960} y={875} s={0.68} jenis="limpa" S={S} t={t} /></g>
      <g><Cahaya x={px} y={py} r={150} c="#ffe24a" o={0.4} /><Eritrosit x={px} y={py} r={54} tilt={0.35} rot={-14} S={S} t={t} seed={1} /><g transform={`translate(${px} ${py}) rotate(-14)`}><path d="M54 6Q40 40 -4 44Q36 28 54 6Z" fill="#ffe24a" /></g></g>
      {tanya > 0 && <g opacity={tanya}><Cahaya x={330} y={350} r={130} c="#fff0a0" o={0.8} /><text x={330} y={395} textAnchor="middle" fontFamily="'Avenir Next',sans-serif" fontWeight={800} fontSize={140} fill="#ffe24a">?</text></g>}
      {children}
      <Butir S={S} n={26} seed={55} t={t * 0.5} r={[1.5, 4]} o={0.55} />
    </g>);
};
export { TulangSpons, GADING, bulat, kotak, mix };

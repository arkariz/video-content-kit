// Penumpang tanpa identitas: delapan siluet berbeda (tinggi, lebar, bawaan, sikap). Pakaian warga sehari-hari.
import React from "react";
import { Shade, rr, type Tones, type V2 } from "@r3/art";

const L: V2 = [0.82, -0.57];
const C: Tones[] = [
  ["#10403f", "#1c6663", "#2c8c86", "#a6e8d8"], ["#5a1f3c", "#8a3150", "#c4506a", "#ffb4a4"], ["#222660", "#343e8a", "#5268ba", "#b6c0f4"],
  ["#6a3410", "#9c561c", "#d88c34", "#ffd896"], ["#35245a", "#4e3a7e", "#765ea6", "#d4b4e6"], ["#1d3a5c", "#2b5a80", "#4585a8", "#b0dcea"],
  ["#6c2418", "#9c3a22", "#d45c36", "#ffb488"], ["#3c4424", "#586436", "#808e4c", "#dce2a4"],
];
const SKIN: Tones[] = [["#7a4430", "#a5654a", "#cd8c66", "#ffcaa0"], ["#5c3224", "#824c38", "#a8694c", "#e8a882"], ["#8c5a40", "#bc8262", "#e4ac84", "#ffdcbc"]];

const Head: React.FC<{ y: number; r: number; skin: Tones; look?: number }> = ({ y, r, skin, look = 1 }) => (
  <g>
    <Shade d={`M${-r} ${y}A${r} ${r} 0 1 0 ${r} ${y}A${r} ${r} 0 1 0 ${-r} ${y}Z`} tones={skin} L={L} s={[3, 8, 5]} />
    <circle cx={look * r * 0.3} cy={y + 1} r={3.2} fill="#231338" /><circle cx={look * r * 0.74} cy={y + 1} r={3.2} fill="#231338" />
    <path d={`M${look * r * 0.38} ${y + r * 0.46}q${look * r * 0.16} 3 ${look * r * 0.3} -1`} stroke="#6a2c2c" strokeWidth={2.6} fill="none" strokeLinecap="round" />
  </g>
);
const Legs: React.FC<{ h: number; gap?: number; c?: string }> = ({ h, gap = 15, c = "#2b1b4c" }) => (
  <g stroke={c} strokeWidth={13} strokeLinecap="round" fill="none">
    <path d={`M${-gap} ${-h}L${-gap - 3} -5M${gap} ${-h}L${gap + 4} -5`} />
    <path d={`M${-gap - 4} -3h12M${gap + 3} -3h13`} stroke="#150b28" strokeWidth={9} />
  </g>
);
const Arm: React.FC<{ d: string; c: string; hand: [number, number]; skin: Tones }> = ({ d, c, hand, skin }) => (
  <g><path d={d} stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={hand[0]} cy={hand[1]} r={7} fill={skin[2]} /></g>
);
const Seam: React.FC<{ d: string; c: string }> = ({ d, c }) => <path d={d} stroke={c} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeDasharray="6 5" />;

export const Person: React.FC<{ x: number; y: number; s: number; kind: number; t: number; tone?: number; flip?: boolean; wind?: number; dim?: Tones }> = ({ x, y, s, kind, t, tone, flip, wind = 0, dim }) => {
  const c = dim ?? C[(tone ?? kind) % C.length], c2 = C[((tone ?? kind) + 3) % C.length], skin = SKIN[kind % 3];
  const b = Math.sin(t * 2.1 + kind * 1.7) * 1.8;
  const k = kind % 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) skewX(${-wind * 3})`}>
      <ellipse cx={0} cy={1} rx={k === 3 ? 34 : 48} ry={9} fill="#180c30" opacity={0.48} />
      {k === 0 && (<><Legs h={44} /><g transform={`translate(0 ${b})`}>
        <Shade d={rr(-54, -118, 32, 62, 14)} tones={c2} L={L}><Seam d="M-46 -108V-68" c={c2[3]} /></Shade>
        <Shade d="M-32 -40Q-38 -118 -20 -134Q0 -148 22 -134Q38 -116 32 -40Q0 -30 -32 -40Z" tones={c} L={L} s={[4, 12, 7]}><path d="M2 -132V-40" stroke={c[0]} strokeWidth={3} /><Seam d="M-24 -62h18M10 -62h16" c={c[3]} /></Shade>
        <path d="M-22 -128Q-30 -96 -24 -66" stroke={c2[0]} strokeWidth={7} fill="none" />
        <Head y={-155} r={23} skin={skin} />
        <Shade d="M-25 -160Q-22 -186 4 -184Q25 -182 26 -164L44 -158L24 -154Q2 -168 -25 -160Z" tones={C[1]} L={L} s={[2, 7, 4]} />
        <Arm d="M18 -114Q36 -88 28 -62" c={c[1]} hand={[28, -60]} skin={skin} />
      </g></>)}
      {k === 1 && (<><g transform={`translate(0 ${b})`}>
        <Shade d="M-30 -96Q-48 -30 -44 -6Q0 4 46 -6Q46 -40 28 -96Z" tones={c} L={L} s={[5, 14, 8]}><path d="M-12 -84L-18 -8M12 -80L20 -8" stroke={c[1]} strokeWidth={3} /></Shade>
        <Shade d="M-30 -86Q-32 -128 -16 -136H18Q34 -126 30 -86Q0 -76 -30 -86Z" tones={c2} L={L} />
        <Shade d="M-34 -140Q-40 -188 2 -188Q40 -186 34 -144Q36 -112 52 -98Q10 -96 -2 -114Q-30 -108 -46 -96Q-32 -116 -34 -140Z" tones={C[((tone ?? 1) + 5) % 8]} L={L} s={[4, 11, 7]} />
        <Head y={-151} r={21} skin={skin} />
        <path d="M-22 -160Q-4 -180 24 -163" stroke={C[((tone ?? 1) + 5) % 8][0]} strokeWidth={6} fill="none" />
        <Arm d="M20 -112Q44 -96 34 -74" c={c2[1]} hand={[34, -73]} skin={skin} />
        <Shade d={rr(24, -72, 34, 36, 9)} tones={C[3]} L={L}><path d="M30 -72q11 -20 22 0" stroke={C[3][0]} strokeWidth={4} fill="none" /></Shade>
      </g><path d="M-16 -4h14M14 -4h15" stroke="#150b28" strokeWidth={9} strokeLinecap="round" /></>)}
      {k === 2 && (<><Legs h={62} gap={12} c="#232052" /><g transform={`translate(0 ${b})`}>
        <Shade d="M-26 -58Q-32 -150 -14 -172Q4 -184 20 -172Q34 -150 28 -58Q0 -50 -26 -58Z" tones={c} L={L} s={[4, 11, 7]}><path d="M-3 -168L2 -60" stroke={c[0]} strokeWidth={3} /><path d="M-18 -170L-2 -140L14 -170" fill="#f2e6d8" /><path d="M-2 -158l5 30-5 10-5 -10z" fill={C[6][2]} /></Shade>
        <Head y={-194} r={21} skin={skin} />
        <Shade d="M-23 -196Q-24 -224 4 -222Q28 -218 22 -198Q6 -208 -6 -206Q-14 -196 -23 -196Z" tones={["#12081e", "#241036", "#38184c", "#8a5a9a"]} L={L} s={[2, 7, 4]} />
        <circle cx={8} cy={-193} r={7} fill="none" stroke="#231338" strokeWidth={2.4} /><circle cx={19} cy={-193} r={6} fill="none" stroke="#231338" strokeWidth={2.4} />
        <Arm d="M14 -150Q40 -118 38 -92" c={c[1]} hand={[38, -90]} skin={skin} />
        <Shade d={rr(24, -86, 38, 30, 6)} tones={["#2a1410", "#4c261a", "#744030", "#c89070"]} L={L}><path d="M24 -72h38" stroke="#c89070" strokeWidth={2} /></Shade>
      </g></>)}
      {k === 3 && (<><Legs h={30} gap={10} /><g transform={`translate(0 ${b * 1.6})`}>
        <Shade d="M-22 -26Q-28 -76 -14 -88Q0 -96 16 -88Q28 -74 22 -26Q0 -18 -22 -26Z" tones={c} L={L} s={[3, 9, 6]}><path d="M-22 -52h46" stroke="#fff1d2" strokeWidth={9} /></Shade>
        <Head y={-108} r={21} skin={skin} />
        <Shade d="M-22 -112Q-22 -136 2 -134Q26 -132 23 -112Q10 -124 -2 -118Q-12 -126 -22 -112Z" tones={["#160a20", "#2a1236", "#401c50", "#8c5ca0"]} L={L} s={[2, 6, 4]} />
        <path d="M18 -68Q38 -84 40 -112" stroke={c[1]} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d={`M40 -112q${Math.sin(t * 2) * 6} -26 10 -46`} stroke="#fff1d2" strokeWidth={2} fill="none" />
        <circle cx={52 + Math.sin(t * 2) * 6} cy={-172} r={16} fill={C[6][2]} /><circle cx={57 + Math.sin(t * 2) * 6} cy={-178} r={5} fill={C[6][3]} />
      </g></>)}
      {k === 4 && (<><Legs h={40} gap={13} /><g transform={`translate(0 ${b * 0.7})`}>
        <Shade d="M-30 -36Q-44 -92 -24 -118Q-4 -140 24 -122Q36 -96 28 -36Q0 -28 -30 -36Z" tones={c} L={L} s={[4, 12, 7]}><Seam d="M-6 -116V-40" c={c[3]} /></Shade>
        <g transform="translate(14 8)"><Head y={-140} r={21} skin={skin} /><path d="M-22 -142Q-18 -166 6 -162Q20 -158 22 -148Q-2 -154 -22 -142Z" fill="#d8d0de" /><path d="M-20 -132q-4 -8 0 -16" stroke="#d8d0de" strokeWidth={7} /></g>
        <Arm d="M20 -100Q46 -84 48 -68" c={c[1]} hand={[48, -66]} skin={skin} />
        <path d="M46 -68q10 -12 14 2L58 0" stroke="#6a3a22" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g></>)}
      {k === 5 && (<><Legs h={46} /><g transform={`translate(0 ${b})`}>
        <Shade d="M-30 -42Q-38 -120 -18 -138Q2 -150 22 -136Q38 -118 32 -42Q0 -32 -30 -42Z" tones={c} L={L} s={[4, 12, 7]}><path d="M-34 -84Q0 -74 36 -86" stroke={c2[2]} strokeWidth={11} fill="none" /></Shade>
        <g transform="rotate(9 0 -156)"><Head y={-156} r={22} skin={skin} /><Shade d="M-24 -156Q-32 -190 4 -190Q34 -186 24 -160Q8 -174 -8 -166Q-10 -146 -20 -136Q-30 -144 -24 -156Z" tones={["#1c0c0c", "#38180f", "#562a1a", "#b07050"]} L={L} s={[3, 8, 5]} /></g>
        <Arm d="M-16 -116Q-4 -82 30 -104" c={c[1]} hand={[32, -106]} skin={skin} />
        <g transform="rotate(-12 38 -118)"><path d={rr(28, -134, 20, 34, 5)} fill="#150b28" /><path d={rr(31, -130, 14, 25, 3)} fill="#9fe8f0" /></g>
        <circle cx={40} cy={-120} r={30} fill="#9fe8f0" opacity={0.14} />
      </g></>)}
      {k === 6 && (<><g transform={`translate(0 ${b * 0.5})`}>
        <path d="M-6 -48H34L38 -5M-14 -48H22L22 -5" stroke="#2b1b4c" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Shade d="M-32 -44Q-38 -110 -20 -124Q0 -136 18 -122Q30 -104 26 -44Q0 -36 -32 -44Z" tones={c} L={L} s={[4, 12, 7]} />
        <Head y={-142} r={22} skin={skin} />
        <path d="M-24 -144Q-20 -170 6 -168Q26 -162 24 -148Q2 -158 -24 -144Z" fill="#221030" />
        <Arm d="M10 -100Q22 -70 40 -70" c={c[1]} hand={[42, -70]} skin={skin} />
        <path d="M28 -84L58 -90L62 -62L34 -58Z" fill="#fff1d2" /><path d="M34 -77l20 -4M36 -69l20 -4" stroke="#a894b0" strokeWidth={3} />
      </g></>)}
      {k === 7 && (<><Legs h={44} gap={16} /><g transform={`translate(0 ${b})`}>
        <Shade d="M-38 -40Q-46 -114 -24 -134Q2 -148 28 -132Q46 -112 40 -40Q0 -28 -38 -40Z" tones={c} L={L} s={[5, 14, 8]}><path d="M-40 -96H44M-42 -70H44" stroke={c[3]} strokeWidth={4} opacity={0.7} /></Shade>
        <Head y={-153} r={24} skin={skin} />
        <Shade d="M-26 -158Q-24 -184 2 -184Q28 -182 27 -158Z" tones={c2} L={L} s={[2, 8, 5]} /><path d="M-28 -157H29" stroke={c2[0]} strokeWidth={8} strokeLinecap="round" />
        <Arm d="M-26 -108Q-54 -76 -48 -56" c={c[1]} hand={[-48, -54]} skin={skin} />
        <Shade d={rr(-78, -54, 52, 48, 10)} tones={["#4a3418", "#6e5026", "#9c763a", "#e0bc78"]} L={L}><path d="M-78 -30h52M-52 -54v48" stroke="#5a401e" strokeWidth={4} /></Shade>
      </g></>)}
    </g>
  );
};

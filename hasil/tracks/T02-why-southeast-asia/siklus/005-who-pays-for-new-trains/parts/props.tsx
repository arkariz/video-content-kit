// Map temuan auditor (perumpamaan): tanpa teks terbaca dan tanpa lambang lembaga.
import React from "react";
import { Shade, rr, type Tones, type V2 } from "@r3/art";
import { R } from "@r3/kit";

const L: V2 = [0.82, -0.57];
const CARD: Tones = ["#8a5a34", "#b98048", "#e0ac68", "#ffe0a8"];
const PAPER: Tones = ["#b8a8c0", "#dccfd8", "#fff4e6", "#ffffff"];

export const AuditFolder: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <ellipse cx={14} cy={250} rx={180} ry={24} fill="#0f0826" opacity={0.45} />
    <Shade d="M-170 -188Q-170 -214 -144 -214H-52Q-36 -214 -26 -198L-12 -180H146Q170 -180 170 -156V206Q170 230 146 230H-146Q-170 230 -170 206Z" tones={CARD} L={L} s={[6, 18, 10]} />
    <g transform="rotate(4)"><Shade d={rr(-132, -190, 270, 360, 12)} tones={PAPER} L={L} s={[3, 10, 6]} /></g>
    <Shade d={rr(-140, -156, 268, 358, 12)} tones={PAPER} L={L} s={[3, 10, 6]}>
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M-112 ${-112 + i * 26}h${90 + R(i, 4) * 130}`} stroke={i === 4 ? "#e2682f" : "#a894b0"} strokeWidth={i === 4 ? 13 : 8} strokeLinecap="round" />)}
    </Shade>
    <path d="M-170 66Q0 34 170 66V206Q170 230 146 230H-146Q-170 230 -170 206Z" fill="#c88c50" />
    <path d="M-150 84Q0 56 150 82" stroke="#ffe0a8" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="130 24 70" />
    <circle cx={96} cy={158} r={42} fill="none" stroke="#7a4a28" strokeWidth={8} strokeDasharray="16 12" />
    <g transform={`translate(112 -176) rotate(${Math.sin(t * 3) * 4})`}><Shade d="M-26 0H26V128L0 104L-26 128Z" tones={["#8a3010", "#b8481a", "#f2762f", "#ffbe80"]} L={L} s={[3, 9, 5]} /></g>
    {[[-120, 120], [-86, 168], [-130, 190], [40, 108]].map(([x, y], i) => <path key={i} d={`M${x} ${y}h${14 + i * 5}`} stroke="#a06c3a" strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

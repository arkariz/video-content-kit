// Lembar karakter aksolotl T07. Komponen di ../Aksolotl.tsx.
import React from "react";
import { defineShots, Frame, SANS } from "@r3";
import { rr } from "@r3/art";
import { Axo, Head, Expr, Prop } from "../Aksolotl";

const Txt: React.FC<{ x: number; y: number; s?: number; c?: string; children: React.ReactNode }> = ({ x, y, s = 30, c = "#fff1d6", children }) => <text x={x} y={y} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={s} fill={c}>{children}</text>;
const Card: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => <path d={rr(x, y, w, h, 28)} fill="#ffffff" opacity={0.07} />;
const Lembar: React.FC = () => {
  const ex: Expr[] = ["santai", "senang", "kaget", "bingung", "curiga", "sedih", "serius", "ide"];
  const pr: [Prop, string][] = [["kaca", "kaca pembesar"], ["sel", "sel topik"], ["pipet", "pipet"]];
  return (
    <Frame vignette={0.2}>
      <rect width={1920} height={1080} fill="#2a1240" />
      <text x={50} y={64} fontFamily={SANS} fontWeight={900} fontSize={44} fill="#3ed6c4">Aksolotl (Microcosm): badan, benda, ekspresi</text>
      <Card x={40} y={96} w={440} h={470} /><Axo x={230} y={522} s={0.92} /><Txt x={260} y={552}>santai</Txt>
      {pr.map(([p, label], i) => { const x = 500 + i * 465; return <g key={p}><Card x={x} y={96} w={445} h={470} /><Axo x={x + 238} y={522} s={0.88} prop={p} expr={p === "kaca" ? "curiga" : p === "sel" ? "senang" : "serius"} /><Txt x={x + 222} y={552}>{label}</Txt></g>; })}
      {ex.map((e, i) => { const x = 40 + (i % 4) * 465, y = 586 + Math.floor(i / 4) * 242; return <g key={e}><Card x={x} y={y} w={445} h={228} /><g transform={`translate(${x + 180} ${y + 118}) scale(0.64)`}><Head expr={e} /></g><Txt x={x + 378} y={y + 206}>{e}</Txt></g>; })}
    </Frame>);
};
export default defineShots({ lembar: [Lembar, { drift: false as const }] });

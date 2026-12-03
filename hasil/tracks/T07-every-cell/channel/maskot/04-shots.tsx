// Lembar karakter aksolotl T07. Komponen mesin: @r3/cast/T07. Scene `uji`: cek gerak (kedip, bicara, flip).
import React from "react";
import { defineShots, Frame, SANS, shot, useShot } from "@r3";
import { rr } from "@r3/art";
import { Aksolotl, AksolotlHead, Expr, Prop } from "@r3/cast/T07";

const Txt: React.FC<{ x: number; y: number; s?: number; c?: string; children: React.ReactNode }> = ({ x, y, s = 30, c = "#fff1d6", children }) => <text x={x} y={y} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={s} fill={c}>{children}</text>;
const Card: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => <path d={rr(x, y, w, h, 28)} fill="#ffffff" opacity={0.07} />;
const Lembar: React.FC = () => {
  const ex: [Expr, string][] = [["neutral", "neutral / calm"], ["happy", "happy"], ["shock", "shock"], ["confused", "confused"], ["smug", "smug / tired"], ["sad", "sad"], ["stern", "stern / angry / busy"], ["idea", "idea"]];
  const pr: [Prop, string][] = [["kaca", "kaca pembesar"], ["sel", "sel topik"], ["pipet", "pipet"]];
  return (
    <Frame vignette={0.2}>
      <rect width={1920} height={1080} fill="#2a1240" />
      <text x={50} y={64} fontFamily={SANS} fontWeight={900} fontSize={44} fill="#3ed6c4">Aksolotl (Microcosm): badan, benda, ekspresi</text>
      <Card x={40} y={96} w={440} h={470} /><Aksolotl x={230} y={522} s={0.92} /><Txt x={260} y={552}>neutral</Txt>
      {pr.map(([p, label], i) => { const x = 500 + i * 465; return <g key={p}><Card x={x} y={96} w={445} h={470} /><Aksolotl x={x + 238} y={522} s={0.88} prop={p} expr={p === "kaca" ? "smug" : p === "sel" ? "happy" : "stern"} /><Txt x={x + 222} y={552}>{label}</Txt></g>; })}
      {ex.map(([e, label], i) => { const x = 40 + (i % 4) * 465, y = 586 + Math.floor(i / 4) * 242; return <g key={e}><Card x={x} y={y} w={445} h={228} /><g transform={`translate(${x + 180} ${y + 118}) scale(0.64)`}><AksolotlHead expr={e} /></g><Txt x={x + 420 - label.length * 7} y={y + 210} s={26}>{label}</Txt></g>; })}
    </Frame>);
};
/** uji gerak: kedip (t=2.45), bicara, flip, benda, di atas latar terang */
const Uji: React.FC = () => {
  const { T, vertical } = useShot();
  const y = vertical ? 760 : 700, talk = 0.5 + Math.sin(T * 14) * 0.5;
  return (
    <Frame vignette={0.2}>
      <rect width={1920} height={1080} fill="#6a4a96" />
      <Aksolotl x={vertical ? 760 : 420} y={y} s={1.1} t={T} talk={talk} />
      <Aksolotl x={vertical ? 1160 : 960} y={y} s={1.1} t={T} expr="idea" prop="sel" flip />
      {!vertical && <Aksolotl x={1500} y={y} s={1.1} t={T} expr="sad" talk={talk} prop="pipet" />}
      <Txt x={960} y={160} s={44}>t = {T.toFixed(2)}  talk = {talk.toFixed(2)}</Txt>
    </Frame>);
};
export default defineShots({ lembar: [shot(Lembar, { drift: false })], uji: [shot(Uji, { drift: false })] });

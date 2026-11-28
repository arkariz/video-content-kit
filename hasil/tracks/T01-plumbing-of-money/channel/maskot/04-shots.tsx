// Lembar karakter Peli. Komponen ada di produksi/remotion/src/r3/cast/Peli.tsx.
import React from "react";
import { defineShots, Frame, SANS } from "@r3";
import { rr } from "@r3/art";
import { Peli, PeliFront } from "@r3/cast/Peli";
import type { Expr, Hat, Prop } from "@r3/cast/Peli";

const INK = "#241440";
const Txt: React.FC<{ x: number; y: number; s?: number; c?: string; children: React.ReactNode }> = ({ x, y, s = 34, c = "#fff", children }) => <text x={x} y={y} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={s} fill={c}>{children}</text>;
const NAMA: Partial<Record<Expr, string>> = { neutral: "santai", happy: "senang", shock: "kaget", confused: "bingung", smug: "curiga", sad: "sedih", angry: "marah", idea: "ide" };

const Bg: React.FC<{ id: string; title: string }> = ({ id, title }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#160f4a" /><stop offset={1} stopColor="#46248c" /></linearGradient></defs><rect width={1920} height={1080} fill={`url(#${id})`} />
    <text x={50} y={66} fontFamily={SANS} fontWeight={900} fontSize={46} fill="#ffd23f">{title}</text></g>
);
const Card: React.FC<{ x: number; y: number; w: number; h: number; label: string }> = ({ x, y, w, h, label }) => (
  <g><path d={rr(x, y, w, h, 28)} fill="#ffffff" opacity={0.07} /><Txt x={x + w / 2} y={y + h - 18} s={30} c="#d8ccff">{label}</Txt></g>
);
const Lembar: React.FC = () => {
  const ex: Expr[] = ["neutral", "happy", "shock", "confused", "smug", "sad", "angry", "idea"];
  return (
    <Frame vignette={0.2}>
      <Bg id="peliL" title="Peli (Money Plumbing): tampak, ekspresi, ukuran kecil" />
      <Card x={40} y={100} w={440} h={470} label="samping" /><Peli x={230} y={515} s={0.82} />
      <Card x={500} y={100} w={380} h={470} label="depan" /><PeliFront x={690} y={515} s={0.82} />
      <Card x={900} y={100} w={980} h={470} label="foto profil: besar, sedang, kecil" />
      {([[1130, 190], [1500, 110], [1740, 52]] as [number, number][]).map(([cx, r], i) => (
        <g key={i}><clipPath id={`pav${i}`}><circle cx={cx} cy={320} r={r} /></clipPath><circle cx={cx} cy={320} r={r} fill="#14a8b8" /><g clipPath={`url(#pav${i})`}><Peli x={cx - r * 0.5} y={320 + r * 1.84} s={r / 196} /></g></g>
      ))}
      {ex.map((e, i) => { const x = 40 + (i % 4) * 465, y = 582 + Math.floor(i / 4) * 238; return <g key={e}><Card x={x} y={y} w={445} h={230} label="" /><Peli x={x + 200} y={y + 220} s={0.42} expr={e} /><Txt x={x + 370} y={y + 205} s={30} c="#d8ccff">{NAMA[e]}</Txt></g>; })}
    </Frame>
  );
};
const Kostum: React.FC = () => {
  const k: [Hat, Prop, Expr, string][] = [["tambang", "koin", "neutral", "penelusur jalur uang"], ["bankir", "kartu", "smug", "biaya kartu"], ["warung", "ponsel", "happy", "bayar QR di warung"], ["detektif", "kaca", "confused", "siapa yang dapat potongan"]];
  return (
    <Frame vignette={0.2}>
      <Bg id="peliK" title="Peli: kostum dan benda per topik" />
      {k.map(([h, p, e, label], i) => { const x = 40 + (i % 2) * 930, y = 100 + Math.floor(i / 2) * 485; return <g key={h}><Card x={x} y={y} w={910} h={470} label={label} /><Peli x={x + 390} y={y + 415} s={0.74} expr={e} hat={h} prop={p} /></g>; })}
    </Frame>
  );
};
export default defineShots({ lembar: [Lembar], kostum: [Kostum] });

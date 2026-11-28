// Lembar karakter Enggang. Komponen ada di produksi/remotion/src/r3/cast/Enggang.tsx.
import React from "react";
import { defineShots, Frame, SANS } from "@r3";
import { rr } from "@r3/art";
import { Enggang, EnggangFront } from "@r3/cast/Enggang";
import type { Expr, Hat, Prop } from "@r3/cast/Enggang";

const INK = "#241440";
const Txt: React.FC<{ x: number; y: number; s?: number; c?: string; children: React.ReactNode }> = ({ x, y, s = 34, c = "#fff", children }) => <text x={x} y={y} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={s} fill={c}>{children}</text>;
const NAMA: Partial<Record<Expr, string>> = { neutral: "santai", happy: "senang", shock: "kaget", confused: "bingung", smug: "curiga", sad: "sedih", angry: "marah", idea: "ide" };

const Bg: React.FC<{ id: string; title: string }> = ({ id, title }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#ff8a48" /><stop offset={1} stopColor="#b0308a" /></linearGradient></defs><rect width={1920} height={1080} fill={`url(#${id})`} />
    <text x={50} y={66} fontFamily={SANS} fontWeight={900} fontSize={46} fill="#fff">{title}</text></g>
);
const Card: React.FC<{ x: number; y: number; w: number; h: number; label: string }> = ({ x, y, w, h, label }) => (
  <g><path d={rr(x, y, w, h, 28)} fill="#ffffff" opacity={0.16} /><Txt x={x + w / 2} y={y + h - 18} s={30}>{label}</Txt></g>
);
const Lembar: React.FC = () => {
  const ex: Expr[] = ["neutral", "happy", "shock", "confused", "smug", "sad", "angry", "idea"];
  return (
    <Frame vignette={0.2}>
      <Bg id="engL" title="Enggang (Equator Logic): tampak, ekspresi, ukuran kecil" />
      <Card x={40} y={100} w={440} h={470} label="samping" /><Enggang x={240} y={515} s={0.82} />
      <Card x={500} y={100} w={380} h={470} label="depan" /><EnggangFront x={690} y={515} s={0.82} />
      <Card x={900} y={100} w={980} h={470} label="foto profil: besar, sedang, kecil" />
      {([[1130, 190], [1500, 110], [1740, 52]] as [number, number][]).map(([cx, r], i) => (
        <g key={i}><clipPath id={`eav${i}`}><circle cx={cx} cy={320} r={r} /></clipPath><circle cx={cx} cy={320} r={r} fill="#35d0c0" /><g clipPath={`url(#eav${i})`}><Enggang x={cx - r * 0.5} y={320 + r * 1.78} s={r / 196} /></g></g>
      ))}
      {ex.map((e, i) => { const x = 40 + (i % 4) * 465, y = 582 + Math.floor(i / 4) * 238; return <g key={e}><Card x={x} y={y} w={445} h={230} label="" /><Enggang x={x + 200} y={y + 220} s={0.42} expr={e} /><Txt x={x + 370} y={y + 205} s={30}>{NAMA[e]}</Txt></g>; })}
    </Frame>
  );
};
const Kostum: React.FC = () => {
  const k: [Hat, Prop, Expr, string][] = [["penjelajah", "peta", "neutral", "geografi dan pulau"], ["pemadam", "selang", "smug", "kebakaran hutan"], ["masinis", "kereta", "happy", "kereta dan infrastruktur"], ["gamer", "stik", "confused", "internet dan unduhan game"]];
  return (
    <Frame vignette={0.2}>
      <Bg id="engK" title="Enggang: kostum dan benda per topik" />
      {k.map(([h, p, e, label], i) => { const x = 40 + (i % 2) * 930, y = 100 + Math.floor(i / 2) * 485; return <g key={h}><Card x={x} y={y} w={910} h={470} label={label} /><Enggang x={x + 400} y={y + 415} s={0.72} expr={e} hat={h} prop={p} /></g>; })}
    </Frame>
  );
};
export default defineShots({ lembar: [Lembar], kostum: [Kostum] });

// T02-007: bagian bersama s11-s12 (gelagar, cetakan, kendaraan, aula pabrik). Satu proyeksi miring untuk semua benda L1.
// Cahaya kunci dari kiri atas (matahari pagi), jadi bidang atas terang, sisi depan sedang, sisi kanan (ujung) gelap.
import React from "react";
import { R, clamp, mix } from "@r3";
import { Shade, Tones, f1, rr } from "@r3/art";

export type P3 = (x: number, y: number, z: number) => [number, number];
/** Proyeksi kabinet: x ke kanan, y (kedalaman) naik ke kanan, z ke atas. (ox, oy) = titik x=0,y=0,z=0 di layar; u = piksel per meter. */
export const proj = (ox: number, oy: number, u: number): P3 => (x, y, z) => [ox + u * (x + 0.5 * y), oy - u * (z + 0.3 * y)];
export const poly = (pts: [number, number][]) => "M" + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join("L") + "Z";
export const lerp2 = (a: [number, number], b: [number, number], s: number): [number, number] => [mix(a[0], b[0], s), mix(a[1], b[1], s)];

export const LIGHT: [number, number] = [-0.62, -0.78];
export const CONC_TOP: Tones = ["#6b6050", "#a99b84", "#cdbfa5", "#f4e9cf"];
export const CONC_FRONT: Tones = ["#3f382f", "#5e5446", "#8c8070", "#c9bba0"];
export const CONC_END: Tones = ["#3f382f", "#5e5446", "#8f8576", "#b9ab95"];
export const CONC_WEB: Tones = ["#2e2820", "#463d32", "#6b6050", "#8f8576"];
export const STEEL: Tones = ["#2b303b", "#4a5562", "#6f7e8c", "#d6dee3"];
export const STEEL_DK: Tones = ["#1d2129", "#2b303b", "#3a3f4a", "#6f7e8c"];
export const YEL: Tones = ["#6e4a10", "#a5741f", "#d9a33c", "#ffe29a"];

// penampang gelagar kotak (meter): sayap atas 12 m lebar, badan miring menyempit ke dasar 5,6 m
export const W_DECK = 12, H_G = 3, H_FL = 0.5, Y_WEB0 = 1.5, Y_WEB1 = 3.2;

/** Gelagar kotak beton pratekan. (ox, oy) = sudut depan-bawah-kiri. len dalam meter. */
export const Girder: React.FC<{ ox: number; oy: number; u: number; len?: number; rim?: number; seed?: number; ends?: boolean }> = ({ ox, oy, u, len = 32, rim = 1, seed = 5, ends = true }) => {
  const p = proj(ox, oy, u), L = len;
  const web = poly([p(0, Y_WEB0, H_G - H_FL), p(L, Y_WEB0, H_G - H_FL), p(L, Y_WEB1, 0), p(0, Y_WEB1, 0)]);
  const flange = poly([p(0, 0, H_G), p(L, 0, H_G), p(L, 0, H_G - H_FL), p(0, 0, H_G - H_FL)]);
  const deck = poly([p(0, 0, H_G), p(L, 0, H_G), p(L, W_DECK, H_G), p(0, W_DECK, H_G)]);
  // ujung: sayap, badan miring, dua sel berongga
  const end = poly([p(L, 0, H_G), p(L, W_DECK, H_G), p(L, W_DECK, H_G - H_FL), p(L, W_DECK - Y_WEB0, H_G - H_FL), p(L, W_DECK - Y_WEB1, 0), p(L, Y_WEB1, 0), p(L, Y_WEB0, H_G - H_FL), p(L, 0, H_G - H_FL)]);
  const cell = (a: number, b: number) => poly([p(L, a, 0.55), p(L, b, 0.55), p(L, b - 0.25, 2.05), p(L, a + 0.25, 2.05)]);
  const joints = Array.from({ length: 7 }, (_, i) => ((i + 1) * L) / 8);
  return (
    <g>
      <Shade d={web} tones={CONC_WEB} L={LIGHT} s={[2, 5, 0]}>
        {joints.map((x, i) => <path key={i} d={`M${f1(p(x, Y_WEB0, H_G - H_FL)[0])} ${f1(p(x, Y_WEB0, H_G - H_FL)[1])}L${f1(p(x, Y_WEB1, 0)[0])} ${f1(p(x, Y_WEB1, 0)[1])}`} stroke="#3f382f" strokeWidth={1.6} opacity={0.5} />)}
      </Shade>
      <Shade d={flange} tones={CONC_FRONT} L={LIGHT} s={[2, 4, 3]} />
      <Shade d={deck} tones={CONC_TOP} L={LIGHT} s={[3, 8, 0]}>
        {joints.map((x, i) => <path key={i} d={`M${f1(p(x, 0, H_G)[0])} ${f1(p(x, 0, H_G)[1])}L${f1(p(x, W_DECK, H_G)[0])} ${f1(p(x, W_DECK, H_G)[1])}`} stroke="#8f8576" strokeWidth={1.8} opacity={0.55} />)}
        {[3, 6, 9].map((y, i) => <path key={i} d={`M${f1(p(0, y, H_G)[0])} ${f1(p(0, y, H_G)[1])}L${f1(p(L, y, H_G)[0])} ${f1(p(L, y, H_G)[1])}`} stroke="#a99d86" strokeWidth={1.2} opacity={0.45} />)}
      </Shade>
      <path d={deck} fill="#ffd9a0" opacity={0.2} />
      <path d={flange} fill="#ffd9a0" opacity={0.15} />
      {ends && (
        <g>
          <Shade d={end} tones={CONC_END} L={LIGHT} s={[2, 4, 0]}>
            <path d={cell(Y_WEB1 + 0.4, 5.75)} fill="#1d1812" /><path d={cell(6.25, W_DECK - Y_WEB1 - 0.4)} fill="#1d1812" />
            <path d={cell(Y_WEB1 + 0.4, 5.75)} fill="none" stroke="#6b6050" strokeWidth={1.6} />
            <path d={cell(6.25, W_DECK - Y_WEB1 - 0.4)} fill="none" stroke="#6b6050" strokeWidth={1.6} />
            {[1.6, 3.4, 5.2, 7, 8.8, 10.4].map((y, i) => { const q = p(L, y, 2.78); return <circle key={i} cx={q[0]} cy={q[1]} r={u * 0.1} fill="#2b303b" stroke="#8f8576" strokeWidth={1.2} />; })}
          </Shade>
          <path d={poly([p(L, 0, H_G), p(L, W_DECK, H_G)]).replace("Z", "")} stroke="#fff6dc" strokeWidth={0} />
        </g>
      )}
      {rim > 0 && <path d={`M${f1(p(0, 0, H_G)[0])} ${f1(p(0, 0, H_G)[1])}L${f1(p(L, 0, H_G)[0])} ${f1(p(L, 0, H_G)[1])}`} stroke="#fff6dc" strokeWidth={3.2} strokeLinecap="round" opacity={0.9 * rim} />}
    </g>
  );
};

/** Cetakan baja: dinding depan dan belakang berengsel di dasar, membuka sampai 35 derajat (open 0..1). */
export const MouldBack: React.FC<{ ox: number; oy: number; u: number; open: number; len?: number }> = ({ ox, oy, u, open, len = 33.6 }) => {
  const p = proj(ox, oy, u), x0 = -0.8, x1 = x0 + len, th = (open * 50 * Math.PI) / 180, yh = W_DECK + 0.6, hh = 3.5;
  const B0 = p(x0, yh, 0), B1 = p(x1, yh, 0), T0 = p(x0, yh + hh * Math.sin(th), hh * Math.cos(th)), T1 = p(x1, yh + hh * Math.sin(th), hh * Math.cos(th));
  return (
    <g>
      <Shade d={poly([B0, B1, T1, T0])} tones={STEEL_DK} L={LIGHT} s={[2, 4, 2]}>
        {Array.from({ length: 9 }, (_, i) => { const s = (i + 0.5) / 9; const a = lerp2(B0, B1, s), b = lerp2(T0, T1, s); return <path key={i} d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke="#4a5562" strokeWidth={u * 0.14} />; })}
      </Shade>
    </g>
  );
};

export const MouldFront: React.FC<{ ox: number; oy: number; u: number; open: number; len?: number; t: number }> = ({ ox, oy, u, open, len = 33.6, t }) => {
  const p = proj(ox, oy, u), x0 = -0.8, x1 = x0 + len, th = (open * 50 * Math.PI) / 180, yh = -0.7, hh = 3.6;
  const yt = yh - hh * Math.sin(th), zt = hh * Math.cos(th);
  const B0 = p(x0, yh, 0), B1 = p(x1, yh, 0), T0 = p(x0, yt, zt), T1 = p(x1, yt, zt);
  const nRib = 10;
  return (
    <g>
      {/* hidrolik: dua silinder dari lantai ke dinding */}
      {[7, 26].map((x, i) => { const a = p(x, -4.2, -0.5), mid = lerp2(lerp2(B0, T0, 0.55), lerp2(B1, T1, 0.55), (x - x0) / len); const f = lerp2(a, mid, 0.55);
        return <g key={i}><path d={`M${f1(a[0])} ${f1(a[1])}L${f1(f[0])} ${f1(f[1])}`} stroke="#2b303b" strokeWidth={u * 0.5} strokeLinecap="round" /><path d={`M${f1(f[0])} ${f1(f[1])}L${f1(mid[0])} ${f1(mid[1])}`} stroke="#d6dee3" strokeWidth={u * 0.2} strokeLinecap="round" /></g>; })}
      <Shade d={poly([B0, B1, T1, T0])} tones={STEEL} L={LIGHT} s={[3, 7, 4]}>
        {/* pengaku rusuk vertikal dan dua pengaku datar */}
        {Array.from({ length: nRib }, (_, i) => { const s = (i + 0.5) / nRib; const a = lerp2(B0, B1, s), b = lerp2(T0, T1, s);
          return <g key={i}><path d={`M${f1(a[0] + 5)} ${f1(a[1])}L${f1(b[0] + 5)} ${f1(b[1])}`} stroke="#2b303b" strokeWidth={u * 0.2} opacity={0.7} /><path d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke="#eef3f5" strokeWidth={u * 0.22} /></g>; })}
        {[0.33, 0.68].map((s, i) => { const a = lerp2(B0, T0, s), b = lerp2(B1, T1, s); return <path key={i} d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke="#3a3f4a" strokeWidth={u * 0.14} />; })}
        {/* baut sepanjang tepi atas dan bawah */}
        {Array.from({ length: 56 }, (_, i) => { const s = (i + 0.5) / 56; const a = lerp2(lerp2(B0, T0, 0.07), lerp2(B1, T1, 0.07), s), b = lerp2(lerp2(B0, T0, 0.93), lerp2(B1, T1, 0.93), s);
          return <g key={i}><circle cx={a[0]} cy={a[1]} r={u * 0.085} fill="#d6dee3" opacity={0.85} /><circle cx={b[0]} cy={b[1]} r={u * 0.085} fill="#d6dee3" opacity={0.85} /></g>; })}
      </Shade>
      <path d={`M${f1(T0[0])} ${f1(T0[1])}L${f1(T1[0])} ${f1(T1[1])}`} stroke="#fff6dc" strokeWidth={3} strokeLinecap="round" opacity={0.9} />
      {/* engsel di dasar */}
      <path d={`M${f1(B0[0])} ${f1(B0[1])}L${f1(B1[0])} ${f1(B1[1])}`} stroke="#1d2129" strokeWidth={u * 0.3} strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, i) => { const q = lerp2(B0, B1, (i + 0.5) / 6); return <circle key={i} cx={q[0]} cy={q[1]} r={u * 0.2} fill="#6f7e8c" stroke="#1d2129" strokeWidth={2} />; })}
    </g>
  );
};

/** Pelat dasar dan rel geser. x dari x0 sampai xe (meter), rel meluas ke kanan. */
export const RailBed: React.FC<{ ox: number; oy: number; u: number; xe?: number; plate?: boolean }> = ({ ox, oy, u, xe = 76, plate = true }) => {
  const p = proj(ox, oy, u), z = -0.5, x0 = -0.8, x1 = 32.8;
  return (
    <g>
      {Array.from({ length: Math.ceil(xe / 2.2) }, (_, i) => { const x = i * 2.2 + 0.4; const a = p(x, 0.5, z), b = p(x, 11.5, z); return <path key={i} d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke="#5e5446" strokeWidth={u * 0.34} opacity={0.9} />; })}
      {[3, 9].map((y, i) => { const a = p(-6, y, z), b = p(xe, y, z); return <g key={i}><path d={`M${f1(a[0])} ${f1(a[1] + 3)}L${f1(b[0])} ${f1(b[1] + 3)}`} stroke="#1d2129" strokeWidth={u * 0.2} /><path d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke="#a9b6c0" strokeWidth={u * 0.13} /></g>; })}
      {plate && <g><Shade d={poly([p(x0, -1, -0.5), p(x1, -1, -0.5), p(x1, -1, 0.9), p(x0, -1, 0.9)])} tones={STEEL_DK} L={LIGHT} s={[2, 4, 3]} /><Shade d={poly([p(x0, -1, 0.9), p(x1, -1, 0.9), p(x1, 13.6, 0.9), p(x0, 13.6, 0.9)])} tones={STEEL} L={LIGHT} s={[2, 4, 2]} /></g>}
    </g>
  );
};

/** Bus atau truk dari samping (penanda skala). len dalam piksel. */
export const Vehicle: React.FC<{ x: number; base: number; len: number; hgt: number; kind: "bus" | "truk"; t?: number }> = ({ x, base, len, hgt, kind, t = 0 }) => {
  const bodyTones: Tones = kind === "bus" ? ["#4a3f5c", "#7a6f86", "#cfc4c0", "#fff6ea"] : ["#2b3a52", "#4a5f7e", "#7c93b2", "#d6e2ee"];
  const wy = base - hgt * 0.17, wr = hgt * 0.17;
  const bus = kind === "bus";
  const body = bus ? rr(x, base - hgt, len, hgt * 0.86, hgt * 0.12, hgt * 0.04) : rr(x + len * 0.34, base - hgt * 0.62 - hgt * 0.04, len * 0.66, hgt * 0.6, hgt * 0.04, hgt * 0.03);
  return (
    <g>
      <ellipse cx={x + len / 2} cy={base + 4} rx={len * 0.58} ry={hgt * 0.1} fill="#3b2a4a" opacity={0.28} />
      {!bus && <Shade d={rr(x, base - hgt * 0.98, len * 0.3, hgt * 0.94, hgt * 0.12, hgt * 0.03)} tones={bodyTones} L={LIGHT} s={[2, 4, 3]} />}
      {!bus && <path d={rr(x + len * 0.04, base - hgt * 0.88, len * 0.2, hgt * 0.4, hgt * 0.05)} fill="#3b4a66" />}
      <Shade d={body} tones={bodyTones} L={LIGHT} s={[3, 7, 4]}>
        {bus && Array.from({ length: 8 }, (_, i) => <path key={i} d={rr(x + len * 0.07 + i * (len * 0.115), base - hgt * 0.86, len * 0.09, hgt * 0.36, 4)} fill="#34425e" />)}
        {bus && <rect x={x} y={base - hgt * 0.34} width={len} height={hgt * 0.07} fill="#ff9f43" opacity={0.9} />}
        {!bus && <rect x={x + len * 0.34} y={base - hgt * 0.62} width={len * 0.66} height={4} fill="#fff6ea" opacity={0.6} />}
      </Shade>
      {(bus ? [0.18, 0.78] : [0.14, 0.58, 0.82]).map((s, i) => (
        <g key={i} transform={`translate(${f1(x + len * s)} ${f1(wy)})`}><circle r={wr} fill="#23232c" /><circle r={wr * 0.5} fill="#8d97a6" /><circle r={wr * 0.2} fill="#d6dee3" /></g>
      ))}
      <path d={`M${f1(x + 6)} ${f1(base - hgt + (bus ? 3 : 0))}H${f1(x + len - 6)}`} stroke="#fff6dc" strokeWidth={0} />
      {bus && <path d={`M${f1(x + len * 0.06)} ${f1(base - hgt + 3)}H${f1(x + len * 0.94)}`} stroke="#fff6dc" strokeWidth={3} strokeLinecap="round" opacity={0.8} />}
    </g>
  );
};

/** Pekerja kecil berhelm dan rompi. h = tinggi piksel. */
export const Worker: React.FC<{ x: number; base: number; h: number; t: number; seed?: number; wave?: boolean }> = ({ x, base, h, t, seed = 1, wave = false }) => {
  const sway = Math.sin(t * 1.4 + seed) * h * 0.02;
  return (
    <g transform={`translate(${f1(x)} ${f1(base)})`}>
      <ellipse cx={0} cy={2} rx={h * 0.28} ry={h * 0.05} fill="#3b2a4a" opacity={0.3} />
      <rect x={-h * 0.12} y={-h * 0.46} width={h * 0.08} height={h * 0.46} rx={2} fill="#2c2456" />
      <rect x={h * 0.04} y={-h * 0.46} width={h * 0.08} height={h * 0.46} rx={2} fill="#2c2456" />
      <g transform={`translate(${f1(sway)} 0)`}>
        <rect x={-h * 0.18} y={-h * 0.82} width={h * 0.36} height={h * 0.42} rx={h * 0.08} fill="#ff9f43" />
        <rect x={-h * 0.18} y={-h * 0.66} width={h * 0.36} height={h * 0.04} fill="#fff6dc" opacity={0.85} />
        <path d={`M${-h * 0.2} ${-h * 0.78}L${-h * 0.3} ${-h * 0.5}`} stroke="#ff9f43" strokeWidth={h * 0.09} strokeLinecap="round" />
        <path d={`M${h * 0.2} ${-h * 0.78}L${wave ? h * 0.34 : h * 0.3} ${wave ? -h * 1.0 + Math.sin(t * 5) * h * 0.05 : -h * 0.5}`} stroke="#ff9f43" strokeWidth={h * 0.09} strokeLinecap="round" />
        <circle cx={0} cy={-h * 0.92} r={h * 0.1} fill="#d9a07a" />
        <path d={`M${-h * 0.12} ${-h * 0.94}A${h * 0.12} ${h * 0.12} 0 0 1 ${h * 0.12} ${-h * 0.94}Z`} fill="#fff6dc" />
      </g>
    </g>
  );
};

/** Aula pabrik sementara: dinding seng, atap gergaji, berkas cahaya, pintu ke dataran, derek jalan atas. */
export const HallBack: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="hall-wall" gradientUnits="userSpaceOnUse" x1={0} y1={-200} x2={0} y2={720}><stop offset={0} stopColor="#fff6dc" /><stop offset={0.35} stopColor="#f6e6bf" /><stop offset={1} stopColor="#dcc796" /></linearGradient>
      <linearGradient id="hall-beam" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#fffbe8" stopOpacity={0.55} /><stop offset={1} stopColor="#fff6dc" stopOpacity={0} /></linearGradient>
    </defs>
    <rect x={-700} y={-700} width={3400} height={1700} fill="url(#hall-wall)" />
    {/* atap gergaji dari dalam: gigi bayangan dan jendela terang */}
    {Array.from({ length: 9 }, (_, i) => { const x = -420 + i * 400;
      return <g key={i}>
        <path d={poly([[x, -40], [x + 400, -40], [x + 400, 150], [x + 240, 150]])} fill="#d3bd8a" opacity={0.7} />
        <path d={poly([[x + 240, 150], [x + 400, 150], [x + 400, -40], [x + 330, -40]])} fill="#fffdf0" opacity={0.95} />
        <path d={`M${x} -40L${x + 240} 150`} stroke="#a8895c" strokeWidth={10} opacity={0.5} />
      </g>; })}
    {/* berkas cahaya miring dari jendela atap */}
    {Array.from({ length: 9 }, (_, i) => { const x = -420 + i * 400 + 330, w = 120 + R(i, 3) * 40, dx = 560 + Math.sin(t * 0.3 + i) * 12;
      return <path key={i} d={poly([[x - 60, 130], [x + 30, 130], [x + 30 + dx, 760], [x - 60 + dx - 60, 760]])} fill="url(#hall-beam)" opacity={0.5} transform={`translate(0 ${-w * 0})`} />; })}
  </g>
);

export const HallFar: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {/* dinding seng bergelombang */}
    <rect x={-700} y={190} width={3400} height={520} fill="#ecd9ae" />
    {Array.from({ length: 90 }, (_, i) => <rect key={i} x={-700 + i * 38} y={190} width={19} height={520} fill="#d9c294" opacity={0.45} />)}
    <rect x={-700} y={190} width={3400} height={40} fill="#cdb488" opacity={0.45} />
    {/* pintu besar ke dataran: tampak lintasan layang dan deret pilar jauh */}
    <rect x={1230} y={280} width={470} height={380} fill="#5a4a3a" opacity={0.0} />
    <rect x={1244} y={296} width={442} height={414} fill="#fff1c9" />
    <rect x={1244} y={296} width={442} height={160} fill="#fffaf0" opacity={0.8} />
    <path d={poly([[1244, 560], [1686, 520], [1686, 710], [1244, 710]])} fill="#e8d3a8" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={1262 + i * 50} y={540 + i * 2.5} width={7} height={46 - i * 1.5} fill="#cdb488" opacity={0.9} />)}
    <path d="M1244 540H1686" stroke="#cdb488" strokeWidth={8} opacity={0.8} />
    <path d="M1230 280H1700V300H1230Z" fill="#6f7e8c" /><rect x={1230} y={280} width={16} height={430} fill="#6f7e8c" /><rect x={1684} y={280} width={16} height={430} fill="#6f7e8c" />
    <path d="M1230 280H1700" stroke="#d6dee3" strokeWidth={3} />
  </g>
);

/** Derek jalan atas kuning di dekat atap; troli bergeser, kait turun. */
export const OverheadCrane: React.FC<{ t: number; trolley: number; hook: number }> = ({ t, trolley, hook }) => {
  const x = trolley;
  return (
    <g>
      <Shade d={poly([[-300, 176], [2300, 176], [2300, 236], [-300, 236]])} tones={YEL} L={LIGHT} s={[3, 7, 4]}>
        {Array.from({ length: 64 }, (_, i) => <path key={i} d={`M${-300 + i * 42} 176L${-300 + i * 42 + 21} 236L${-300 + i * 42 + 42} 176`} stroke="#6e4a10" strokeWidth={4} fill="none" opacity={0.55} />)}
      </Shade>
      <path d="M-300 177H2300" stroke="#fff6dc" strokeWidth={3} opacity={0.8} />
      <Shade d={poly([[x - 70, 236], [x + 70, 236], [x + 58, 282], [x - 58, 282]])} tones={YEL} L={LIGHT} s={[2, 5, 3]} />
      <rect x={x - 6} y={282} width={12} height={hook} fill="#3a3f4a" /><path d={`M${x - 5} 282V${282 + hook}`} stroke="#a9b6c0" strokeWidth={2} />
      <Shade d={poly([[x - 30, 282 + hook], [x + 30, 282 + hook], [x + 22, 282 + hook + 38], [x - 22, 282 + hook + 38]])} tones={STEEL} L={LIGHT} s={[2, 4, 2]} />
    </g>
  );
};

export const Cone: React.FC<{ x: number; base: number; s?: number }> = ({ x, base, s = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(base)}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={22} ry={5} fill="#3b2a4a" opacity={0.3} />
    <rect x={-20} y={-4} width={40} height={7} fill="#4a3f5c" />
    <path d="M-14 -4L-5 -52H5L14 -4Z" fill="#ff9f43" /><path d="M-12 -18L-9 -32H9L12 -18Z" fill="#fff6dc" opacity={0.9} /><path d="M5 -52L14 -4H8L1 -52Z" fill="#d97a1c" opacity={0.75} />
  </g>
);

/** Tumpukan baja tulangan: batang berlapis dengan ikatan. */
export const RebarStack: React.FC<{ x: number; base: number; s?: number }> = ({ x, base, s = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(base)}) scale(${s})`}>
    <ellipse cx={120} cy={4} rx={150} ry={9} fill="#3b2a4a" opacity={0.28} />
    <rect x={10} y={-8} width={220} height={10} fill="#5e5446" /><rect x={30} y={-16} width={10} height={14} fill="#5e5446" /><rect x={190} y={-16} width={10} height={14} fill="#5e5446" />
    {[0, 1, 2, 3].map((r) => (
      <g key={r}>
        <Shade d={rr(0, -26 - r * 17, 240, 14, 7)} tones={["#2b303b", "#4a5562", "#7d8b97", "#d6dee3"]} L={LIGHT} s={[1.5, 3, 3]} />
        {[30, 110, 190].map((bx, i) => <rect key={i} x={bx} y={-27 - r * 17} width={6} height={16} fill="#1d2129" opacity={0.75} />)}
      </g>
    ))}
  </g>
);

export const Steam: React.FC<{ t: number; x0: number; x1: number; y: number; n?: number; op?: number; seed?: number; scale?: number }> = ({ t, x0, x1, y, n = 12, op = 0.4, seed = 2, scale = 1 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const u = (R(seed + i, 1) + t * (0.09 + R(seed + i, 2) * 0.05)) % 1, px = mix(x0, x1, R(seed + i, 3)) + Math.sin(t * 0.8 + i * 2) * 14 * scale;
      return <ellipse key={i} cx={px} cy={y - u * 150 * scale} rx={(26 + u * 52) * scale} ry={(14 + u * 30) * scale} fill="#fffaf0" opacity={op * Math.sin(Math.min(1, u) * Math.PI) * 0.9} />;
    })}
  </g>
);

export const Motes: React.FC<{ t: number; n?: number; seed?: number; x0?: number; x1?: number; y0?: number; y1?: number }> = ({ t, n = 46, seed = 7, x0 = -200, x1 = 2200, y0 = 100, y1 = 900 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const k = R(seed + i, 4), r = k < 0.6 ? 2.2 : k < 0.9 ? 4 : 7;
      const px = mix(x0, x1, R(seed + i, 1)) + ((t * (8 + R(seed + i, 6) * 14)) % 160) - 80 + Math.sin(t * 0.5 + i) * 12;
      const py = mix(y0, y1, R(seed + i, 2)) - ((t * (6 + R(seed + i, 7) * 10)) % 120) + Math.cos(t * 0.45 + i * 1.3) * 10;
      const star = k > 0.9;
      return star ? <path key={i} d={`M${f1(px)} ${f1(py - 10)}L${f1(px + 2.5)} ${f1(py - 2.5)}L${f1(px + 10)} ${f1(py)}L${f1(px + 2.5)} ${f1(py + 2.5)}L${f1(px)} ${f1(py + 10)}L${f1(px - 2.5)} ${f1(py + 2.5)}L${f1(px - 10)} ${f1(py)}L${f1(px - 2.5)} ${f1(py - 2.5)}Z`} fill="#fffdf0" opacity={0.7 + 0.3 * Math.sin(t * 2 + i)} /> : <circle key={i} cx={px} cy={py} r={r} fill="#fffaf0" opacity={0.35 + 0.25 * Math.sin(t * 1.3 + i)} />;
    })}
  </g>
);

export const clamp01 = (x: number) => clamp(x, 0, 1);

// Dunia dramatis T07 siklus 001: latar hampir hitam, subjek menyala (STYLE.md T07; REFERENSI-GAYA.md T21-T24).
// Subjek: sel darah merah muda yang melontarkan inti (C17-C19, C36), makrofag bertonjolan (C38), celah limpa (C28, C29).
// Semua gerak fungsi dari t (deterministik).
import React from "react";
import { R, lerpColor } from "@r3";
import { Shade, Tones, V2, useSid } from "@r3/art";

export const KUNCI: V2 = [0.56, -0.83]; // cahaya hangat dari kanan atas
export const GELAP = "#0a0520";
export const KORAL: Tones = ["#6e0c36", "#c01f48", "#ff5d57", "#ffb061"];
export const INTI: Tones = ["#160a52", "#33189c", "#6a4bf0", "#9fe9ff"];
export const TOSKA: Tones = ["#04323f", "#0a6b70", "#22bfae", "#b4ffe6"];
export const UNGU: Tones = ["#14083c", "#2b1266", "#4c2196", "#b45ad8"];
export const LIMPA: Tones = ["#1d041a", "#4a0a30", "#851a48", "#e0527a"];

export const garis = (d: string, c: string, w: number, o = 1, dash?: string) => <path d={d} stroke={c} strokeWidth={w} opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />;
const f = (n: number) => n.toFixed(1);
export const bulat = (x: number, y: number, a: number, b = a) => `M${f(x - a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x + a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x - a)} ${f(y)}Z`;
/** gumpalan tak rata: n titik kontrol, jari-jari r ± goyang */
export const gumpal = (x: number, y: number, rx: number, ry: number, seed: number, goyang = 0.1, n = 9, t = 0) => {
  const p = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 + (R(seed + i, 2) - 0.5) * 2 * goyang + Math.sin(t * 1.6 + i * 2.1) * goyang * 0.18; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; });
  const mid = (i: number) => [(p[i][0] + p[(i + 1) % n][0]) / 2, (p[i][1] + p[(i + 1) % n][1]) / 2];
  return `M${f(mid(n - 1)[0])} ${f(mid(n - 1)[1])}` + p.map((q, i) => `Q${f(q[0])} ${f(q[1])} ${f(mid(i)[0])} ${f(mid(i)[1])}`).join("") + "Z";
};
/** pita meruncing sepanjang kurva kuadrat dari (0,0) lewat m ke u: lebar w0 di pangkal, w1 di ujung */
export const tirus = (m: V2, u: V2, w0: number, w1: number, n = 14) => {
  const a: string[] = [], b: string[] = [];
  for (let i = 0; i <= n; i++) { const q = i / n, v = 1 - q, x = 2 * v * q * m[0] + q * q * u[0], y = 2 * v * q * m[1] + q * q * u[1];
    const dx = 2 * v * m[0] + 2 * q * (u[0] - m[0]), dy = 2 * v * m[1] + 2 * q * (u[1] - m[1]), l = Math.hypot(dx, dy) || 1, w = (w1 + (w0 - w1) * (1 - q) ** 1.6) / 2;
    a.push(`${f(x - (dy / l) * w)} ${f(y + (dx / l) * w)}`); b.unshift(`${f(x + (dy / l) * w)} ${f(y - (dx / l) * w)}`); }
  return `M${a.join("L")}L${b.join("L")}Z`;
};
export const redup = (t: Tones, k: number): Tones => t.map((c) => lerpColor(c, GELAP, k)) as Tones;

export const Pendar: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.7 }) => { const id = useSid(); return (
  <g><defs><radialGradient id={`p${id}`}><stop offset={0} stopColor={c} stopOpacity={o} /><stop offset={0.42} stopColor={c} stopOpacity={o * 0.38} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#p${id})`} /></g>); };

export const Kilau: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = "#fff4d0", o = 1 }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r * 0.9} fill={c} opacity={0.16} /><path d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`} fill={c} /></g>);

export const Latar: React.FC<{ a?: string; b?: string }> = ({ a = "#05030f", b = "#170a33" }) => { const id = useSid(); return (
  <g><defs><linearGradient id={`l${id}`} x1={0} y1={0} x2={0.35} y2={1}><stop offset={0} stopColor={a} /><stop offset={0.62} stopColor={b} /><stop offset={1} stopColor={a} /></linearGradient></defs><rect x={-1200} y={-600} width={4320} height={2280} fill={`url(#l${id})`} /></g>); };

/** sinar baji dari belakang subjek (T24) */
export const Sinar: React.FC<{ x: number; y: number; t: number; c: string; o?: number; n?: number }> = ({ x, y, t, c, o = 0.1, n = 16 }) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 2.2})`}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + R(i, 3) * 0.2, w = 0.03 + R(i, 4) * 0.075, r = 2300;
    return <path key={i} d={`M0 0L${f(Math.cos(a - w) * r)} ${f(Math.sin(a - w) * r)}L${f(Math.cos(a + w) * r)} ${f(Math.sin(a + w) * r)}Z`} fill={c} opacity={o * (0.45 + R(i, 5))} />; })}</g>);

export const Busur: React.FC<{ x: number; y: number; r0: number; n: number; t: number; c: string[]; o?: number }> = ({ x, y, r0, n, t, c, o = 0.5 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const r = r0 + i * 58 + R(i, 3) * 26; return <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={c[i % c.length]} strokeWidth={3 + R(i, 4) * 9} strokeLinecap="round" strokeDasharray={`${40 + R(i, 5) * 220} ${90 + R(i, 6) * 300}`} opacity={o * (1 - i / (n + 2))} transform={`rotate(${R(i, 8) * 360 + t * (i % 2 ? 4 : -3)} ${x} ${y})`} />; })}</g>);

/** arus bintik rapat sepanjang kurva kuadrat, mengecil ke ujung (T22) */
export const Arus: React.FC<{ a: V2; k: V2; b: V2; n: number; seed: number; c: string[]; lebar: number; t: number; o?: number; s?: number }> = ({ a, k, b, n, seed, c, lebar, t, o = 0.85, s = 7 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = (R(seed + i, 2) + t * 0.035) % 1, v = 1 - u; const x = v * v * a[0] + 2 * v * u * k[0] + u * u * b[0], y = v * v * a[1] + 2 * v * u * k[1] + u * u * b[1];
    const g = (R(seed + i, 3) - 0.5) * (R(seed + i, 4) + 0.15) * lebar * 1.5, r = s * (0.25 + R(seed + i, 5)) * (1 - u * 0.55);
    return i % 9 ? <circle key={i} cx={x + g * 0.35} cy={y + g} r={r} fill={c[i % c.length]} /> : <path key={i} d={`M${f(x)} ${f(y + g)}l${f(r * 2.6)} ${f(r * (R(seed + i, 6) - 0.5) * 3)}`} stroke={c[i % c.length]} strokeWidth={r * 1.1} strokeLinecap="round" />; })}</g>);

/** sel populasi belakang: bentuk sama, nilai diturunkan (T21) */
export const SelJauh: React.FC<{ x: number; y: number; r: number; k: number; seed: number; t: number; tones?: Tones; inti?: boolean }> = ({ x, y, r, k, seed, t, tones = KORAL, inti = true }) => {
  const tn = redup(tones, k), dy = Math.sin(t * (0.7 + R(seed, 2)) + seed) * r * 0.12;
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${R(seed, 3) * 50 - 25})`}>
      <Shade d={gumpal(0, 0, r, r * 0.9, seed, 0.07, 8, t)} tones={tn} L={KUNCI} s={[r * 0.08, r * 0.24, r * 0.1]}>
        {inti && <><path d={bulat(-r * 0.12, r * 0.1, r * 0.42)} fill={redup(INTI, k)[2]} /><path d={bulat(-r * 0.04, r * 0.04, r * 0.18)} fill={redup(INTI, k)[3]} opacity={0.8} /></>}
      </Shade>
      {garis(`M${r * 0.18} ${-r * 0.74}Q${r * 0.66} ${-r * 0.6} ${r * 0.74} ${-r * 0.12}`, tn[3], r * 0.07, 0.9)}
    </g>);
};

/** massa jaringan bingkai berisi sel bercincin (T22) */
export const Massa: React.FC<{ d: string; sel: [number, number, number, number][]; tones?: Tones; seed: number; t: number }> = ({ d, sel, tones = UNGU, seed, t }) => (
  <g>
    <g transform="translate(18 26)"><path d={d} fill="#02010a" opacity={0.6} /></g>
    {garis(d, "#7b3fe0", 34, 0.22)}
    <Shade d={d} tones={tones} L={KUNCI} s={[14, 44, 18]}>
      {sel.map(([x, y, r, rot], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <path d={gumpal(0, 0, r * 1.22, r * 0.94, seed + i, 0.08, 8, t)} fill="#ff5fb0" opacity={0.85} />
          <path d={gumpal(r * 0.03, r * 0.04, r * 1.06, r * 0.8, seed + i, 0.08, 8, t)} fill={tones[0]} />
          <path d={bulat(-r * 0.12, 0, r * 0.56, r * 0.4)} fill="#2d6ee8" />
          <path d={bulat(-r * 0.02, -r * 0.05, r * 0.24, r * 0.17)} fill="#9fe9ff" />
          {garis(`M${r * 0.36} ${-r * 0.46}Q${r * 0.78} ${-r * 0.26} ${r * 0.76} ${r * 0.16}`, "#ff9ad0", r * 0.09, 0.9)}
        </g>))}
      {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={-300 + R(seed + i, 11) * 2500} cy={-200 + R(seed + i, 12) * 1500} r={3 + R(seed + i, 13) * 8} fill="#b45ad8" opacity={0.55} />)}
    </Shade>
  </g>);

/** makrofag: badan besar bertonjolan panjang (C38), tanpa wajah dan tanpa mulut */
export const Makrofag: React.FC<{ x: number; y: number; r: number; t: number; k?: number; seed?: number; lengan?: [number, number, number][] }> = ({ x, y, r, t, k = 0, seed = 3, lengan = [[-160, 1.5, 0.75], [150, 1.2, -0.8], [190, 1.75, -0.6], [55, 1.15, 0.7], [-75, 1.3, -0.75], [-5, 0.8, 0.55]] }) => {
  const tn = redup(TOSKA, k);
  return (
    <g transform={`translate(${x} ${y})`}>
      {lengan.map(([a, p, bengkok], i) => { const an = ((a + Math.sin(t * 0.9 + i * 1.7) * 4) * Math.PI) / 180, c = Math.cos(an), s = Math.sin(an), L = r * (1 + p * 0.62);
        const m: V2 = [c * L * 0.62 - s * r * bengkok, s * L * 0.62 + c * r * bengkok], u: V2 = [c * L, s * L];
        const d = `M0 0Q${f(m[0])} ${f(m[1])} ${f(u[0])} ${f(u[1])}`;
        return <g key={i}><path d={tirus(m, u, r * 0.74, r * 0.13)} fill={tn[0]} /><g transform={`translate(${f(r * 0.025)} ${f(-r * 0.035)})`}><path d={tirus(m, u, r * 0.58, r * 0.08)} fill={tn[2]} />{garis(d, tn[3], r * 0.03, 0.8, `${r * 0.35} ${r * 0.3}`)}</g><circle cx={u[0]} cy={u[1]} r={r * 0.075} fill={tn[2]} /></g>; })}
      <Shade d={gumpal(0, 0, r, r * 0.92, seed, 0.13, 11, t)} tones={tn} L={KUNCI} s={[r * 0.07, r * 0.22, r * 0.08]}>
        {Array.from({ length: 26 }, (_, i) => { const a = R(seed + i, 21) * 6.28, d = Math.sqrt(R(seed + i, 22)) * r * 0.82, kk = r * (0.035 + R(seed + i, 23) * 0.07); return <g key={i}><circle cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={kk} fill={i % 3 ? tn[0] : tn[3]} opacity={0.8} /><circle cx={Math.cos(a) * d + kk * 0.25} cy={Math.sin(a) * d - kk * 0.3} r={kk * 0.35} fill={tn[3]} /></g>; })}
        <path d={bulat(-r * 0.18, r * 0.12, r * 0.31, r * 0.25)} fill={redup(INTI, k)[1]} /><path d={bulat(-r * 0.13, r * 0.07, r * 0.17, r * 0.13)} fill={redup(INTI, k)[2]} />
      </Shade>
    </g>);
};

/**
 * Sel muda melontarkan inti (hero). (0,0) = pusat badan. e 0..1: inti dari dalam sampai hampir lepas.
 * arah = sudut keluar (derajat, 0 = kanan, 90 = bawah). mata = wajah, HANYA untuk thumbnail (metafora emosi).
 */
export const SelLontar: React.FC<{ r: number; e: number; arah: number; t: number; mata?: boolean }> = ({ r, e, arah, t, mata = false }) => {
  const a = (arah * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), nx = -s, ny = c;
  const rn = r * 0.4, jarak = r * (0.35 + e * 1.74), cx = c * jarak, cy = s * jarak;
  const di = (u: number, v: number) => `${f(c * u + nx * v)} ${f(s * u + ny * v)}`;
  // leher membran: dari badan ke bungkus inti, menyempit di tengah seiring e
  const ujung = jarak - rn * 0.55, pinch = r * (0.34 - e * 0.22), tengah = (r * 0.9 + ujung) / 2;
  const leher = `M${di(r * 0.55, r * 0.5)}C${di(r * 0.95, r * 0.34)} ${di(tengah - r * 0.12, pinch)} ${di(tengah, pinch)}C${di(tengah + r * 0.14, pinch)} ${di(ujung - r * 0.12, rn * 0.8)} ${di(ujung, rn * 0.92)}L${di(ujung, -rn * 0.92)}C${di(ujung - r * 0.12, -rn * 0.8)} ${di(tengah + r * 0.14, -pinch)} ${di(tengah, -pinch)}C${di(tengah - r * 0.12, -pinch)} ${di(r * 0.95, -r * 0.34)} ${di(r * 0.55, -r * 0.5)}Z`;
  const badan = gumpal(0, 0, r, r * 0.95, 41, 0.055, 10, t);
  const guncang = Math.sin(t * 34) * r * 0.006 * e;
  const bungkus = gumpal(cx, cy, rn * 1.13, rn * 1.1, 57, 0.06, 9, t);
  return (
    <g transform={`translate(${guncang} ${-guncang})`}>
      <Pendar x={0} y={0} r={r * 2.15} c="#ff4668" o={0.55} />
      <Pendar x={cx} y={cy} r={rn * 3.6} c="#7c62ff" o={0.85} />
      {/* leher */}
      <path d={leher} fill={KORAL[1]} />
      {garis(`M${di(r * 0.9, -r * 0.26)}Q${di(tengah, -pinch * 0.55)} ${di(ujung - r * 0.05, -rn * 0.6)}`, KORAL[3], r * 0.035, 0.95)}
      {garis(`M${di(r * 0.92, r * 0.16)}Q${di(tengah, pinch * 0.3)} ${di(ujung - r * 0.02, rn * 0.35)}`, KORAL[0], r * 0.03, 0.8)}
      {/* bungkus membran + inti padat (C18) */}
      <Shade d={bungkus} tones={KORAL} L={KUNCI} s={[rn * 0.1, rn * 0.3, rn * 0.12]} />
      <Shade d={gumpal(cx + c * rn * 0.05, cy + s * rn * 0.05, rn * 0.94, rn * 0.9, 63, 0.05, 9, t)} tones={INTI} L={KUNCI} s={[rn * 0.08, rn * 0.28, rn * 0.1]}>
        {Array.from({ length: 15 }, (_, i) => { const aa = R(i, 71) * 6.28, d = Math.sqrt(R(i, 72)) * rn * 0.7, kk = rn * (0.08 + R(i, 73) * 0.13); return <path key={i} d={gumpal(cx + Math.cos(aa) * d, cy + Math.sin(aa) * d, kk, kk * 0.75, 80 + i, 0.2, 6)} fill={i % 3 ? INTI[0] : INTI[2]} opacity={0.9} />; })}
        {garis(`M${cx - rn * 0.5} ${cy + rn * 0.1}q${rn * 0.22} ${-rn * 0.34} ${rn * 0.46} ${-rn * 0.06}t${rn * 0.44} ${rn * 0.02}`, INTI[3], rn * 0.07, 0.9)}
      </Shade>
      {garis(`M${cx + rn * 0.2} ${cy - rn * 0.94}Q${cx + rn * 0.9} ${cy - rn * 0.72} ${cx + rn * 0.98} ${cy - rn * 0.1}`, "#fff1d6", rn * 0.09, 0.95, `${rn * 0.7} ${rn * 0.2}`)}
      {garis(`M${cx - rn * 1.06} ${cy + rn * 0.15}Q${cx - rn * 0.86} ${cy + rn * 0.86} ${cx - rn * 0.2} ${cy + rn * 1.04}`, "#7ff4ff", rn * 0.08, 0.9)}
      {/* badan sel */}
      <Shade d={badan} tones={KORAL} L={KUNCI} s={[r * 0.07, r * 0.23, r * 0.085]}>
        {/* cahaya dalam dari sisi kunci dan pantulan inti */}
        <Pendar x={r * 0.36} y={-r * 0.5} r={r * 1.25} c="#ffb04a" o={0.95} />
        <Pendar x={c * r * 0.92} y={s * r * 0.92} r={r * 0.85} c="#8a5cff" o={0.75} />
        {[[-0.28, 0.42, 0.34, 0.27], [0.46, 0.3, 0.27, 0.33], [-0.5, -0.26, 0.2, 0.17]].map(([x, y, a, b], i) => <path key={i} d={gumpal(x * r, y * r, a * r, b * r, 120 + i, 0.16, 8, t)} fill="#ff8a66" opacity={0.34} />)}
        {/* ceruk bekas inti */}
        <path d={bulat(c * r * 0.34, s * r * 0.34, r * 0.5, r * 0.46)} fill={KORAL[0]} opacity={0.5} />
        <path d={bulat(c * r * 0.42, s * r * 0.42, r * 0.34, r * 0.31)} fill={KORAL[1]} opacity={0.75} />
        {/* gumpalan hemoglobin (C48), bukan jumlah literal */}
        {Array.from({ length: 30 }, (_, i) => { const aa = i * 2.4, d = r * Math.sqrt((i + 8) / 40) * 0.9, kk = r * (0.012 + R(i, 91) ** 2 * 0.042), x = Math.cos(aa) * d, y = Math.sin(aa) * d;
          return i % 4 ? <circle key={i} cx={x} cy={y} r={kk} fill={y < x ? "#ffd27a" : KORAL[0]} opacity={0.6} /> : <path key={i} d={`M${x} ${y}l${kk * 2.6} ${kk * 0.9}`} stroke={KORAL[0]} strokeWidth={kk * 1.5} strokeLinecap="round" opacity={0.55} />; })}
        {garis(bulat(0, 0, r * 0.86, r * 0.81), KORAL[3], r * 0.024, 0.7, `${r * 0.9} ${r * 0.22} ${r * 0.12} ${r * 0.5}`)}
        {garis(bulat(0, 0, r * 0.79, r * 0.745), "#ff9a6a", r * 0.011, 0.55, `${r * 0.3} ${r * 0.34}`)}
      </Shade>
      {/* rim dingin sisi jauh (sebagian), kilap hangat sisi kunci */}
      {garis(`M${-r * 0.97} ${-r * 0.02}Q${-r * 0.93} ${r * 0.62} ${-r * 0.36} ${r * 0.88}`, "#59e8ff", r * 0.045, 0.95, `${r * 0.55} ${r * 0.12} ${r * 0.18} ${r * 0.1}`)}
      <path d={`M${r * 0.24} ${-r * 0.85}Q${r * 0.78} ${-r * 0.68} ${r * 0.86} ${-r * 0.14}Q${r * 0.62} ${-r * 0.52} ${r * 0.2} ${-r * 0.7}Z`} fill="#fff0c8" opacity={0.95} />
      <circle cx={r * 0.02} cy={-r * 0.82} r={r * 0.05} fill="#fff0c8" />
      {/* cincin benang yang mengencang di leher (C18, disederhanakan) */}
      {[-0.05, 0.07].map((g, i) => <g key={i} transform={`translate(${f(c * (tengah + r * g))} ${f(s * (tengah + r * g))}) rotate(${arah})`}>
        <ellipse rx={r * 0.045} ry={pinch + r * (0.06 - i * 0.012)} fill="none" stroke="#ffe24a" strokeWidth={r * (0.045 - i * 0.012)} />
        <ellipse rx={r * 0.045} ry={pinch + r * 0.1} fill="none" stroke="#ffe24a" strokeWidth={r * 0.018} opacity={0.35} /></g>)}
      {mata && <g>
        {([[-0.16, -0.3, 0.225], [0.36, -0.22, 0.19]] as number[][]).map(([x, y, k], i) => (
          <g key={i}>
            <path d={bulat(x * r, y * r + r * 0.025, k * r * 1.08, k * r * 1.2)} fill={KORAL[0]} opacity={0.75} />
            <path d={bulat(x * r, y * r, k * r, k * r * 1.12)} fill="#fff6ee" />
            <circle cx={x * r + c * k * r * 0.34} cy={y * r + s * k * r * 0.38} r={k * r * 0.6} fill="#1b0838" />
            <circle cx={x * r + c * k * r * 0.34} cy={y * r + s * k * r * 0.38} r={k * r * 0.34} fill="#4a28b0" />
            <circle cx={x * r + c * k * r * 0.34 + k * r * 0.22} cy={y * r + s * k * r * 0.38 - k * r * 0.24} r={k * r * 0.19} fill="#fff" />
            <circle cx={x * r + c * k * r * 0.34 - k * r * 0.2} cy={y * r + s * k * r * 0.38 + k * r * 0.2} r={k * r * 0.08} fill="#fff" />
          </g>))}
        {garis(`M${-r * 0.42} ${-r * 0.6}Q${-r * 0.2} ${-r * 0.7} ${r * 0.0} ${-r * 0.62}`, "#4a0a2c", r * 0.052)}
        {garis(`M${r * 0.25} ${-r * 0.55}Q${r * 0.42} ${-r * 0.56} ${r * 0.56} ${-r * 0.44}`, "#4a0a2c", r * 0.048)}
        <path d={bulat(r * 0.1, r * 0.14, r * 0.075, r * 0.1)} fill="#3a0724" /><path d={bulat(r * 0.1, r * 0.175, r * 0.045, r * 0.04)} fill="#ff8a8a" />
      </g>}
      {/* gelombang kejut dan percikan di leher */}
      <g transform={`translate(${f(c * tengah)} ${f(s * tengah)}) rotate(${arah})`}>
        {[0.5, 0.74, 1.02].map((k, i) => <g key={i}>
          {garis(`M${r * 0.05 * i} ${-r * k}Q${r * 0.22} ${-r * k * 0.72} ${r * 0.2} ${-r * k * 0.46}`, "#fff3c2", r * (0.034 - i * 0.008), 0.9 - i * 0.24)}
          {garis(`M${r * 0.05 * i} ${r * k}Q${r * 0.22} ${r * k * 0.72} ${r * 0.2} ${r * k * 0.46}`, "#fff3c2", r * (0.034 - i * 0.008), 0.9 - i * 0.24)}
        </g>)}
        {Array.from({ length: 34 }, (_, i) => { const sisi = i % 2 ? 1 : -1, an = sisi * (0.5 + R(i, 95) * 1.5), d = r * (0.3 + R(i, 96) * 0.85 + ((t * 0.12 + R(i, 97)) % 0.18)), kk = r * (0.012 + R(i, 98) ** 2 * 0.045);
          return <path key={i} d={`M${f(Math.cos(an) * d)} ${f(Math.sin(an) * d)}l${f(Math.cos(an) * kk * 2.4)} ${f(Math.sin(an) * kk * 2.4)}`} stroke={["#ffd27a", "#ff7a62", "#fff3c2", "#9fe9ff"][i % 4]} strokeWidth={kk * 1.4} strokeLinecap="round" />; })}
        <Kilau x={r * 0.02} y={-pinch - r * 0.2} r={r * 0.17} /><Kilau x={-r * 0.08} y={pinch + r * 0.28} r={r * 0.11} />
      </g>
    </g>);
};

/** Sel darah merah menerobos celah limpa (C28, C29). (0,0) = tengah celah; p 0..1 = seberapa jauh lidah menembus. */
export const SelTerobos: React.FC<{ r: number; gap: number; p: number; t: number; mata?: boolean }> = ({ r, gap, p, t, mata = false }) => {
  const h = gap * 0.46, ujung = r * (0.25 + 1.35 * p), kepala = r * (0.1 + 0.36 * p), w = Math.sin(t * 9) * r * 0.012;
  const d = `M${-r * 1.72} ${w}C${-r * 1.78} ${-r * 0.92} ${-r * 0.86} ${-r * 1.08} ${-r * 0.5} ${-r * 0.72}C${-r * 0.3} ${-r * 0.48} ${-r * 0.2} ${-h} 0 ${-h}C${r * 0.24} ${-h} ${ujung - kepala * 1.5} ${-kepala} ${ujung - kepala * 0.5} ${-kepala}C${ujung + kepala * 0.5} ${-kepala} ${ujung + kepala * 0.5} ${kepala} ${ujung - kepala * 0.5} ${kepala}C${ujung - kepala * 1.5} ${kepala} ${r * 0.24} ${h} 0 ${h}C${-r * 0.2} ${h} ${-r * 0.3} ${r * 0.5} ${-r * 0.52} ${r * 0.74}C${-r * 0.9} ${r * 1.08} ${-r * 1.78} ${r * 0.9} ${-r * 1.72} ${w}Z`;
  return (
    <g>
      <Pendar x={-r * 0.9} y={0} r={r * 2.2} c="#ff4668" o={0.45} />
      <Shade d={d} tones={KORAL} L={KUNCI} s={[r * 0.07, r * 0.22, r * 0.08]}>
        {/* cekungan bikonkaf yang tertarik memanjang (C04) */}
        <Pendar x={-r * 0.5} y={-r * 0.55} r={r * 1.3} c="#ffa84a" o={0.85} />
        <path d={bulat(-r * 0.98, r * 0.04, r * 0.5, r * 0.39)} fill={KORAL[1]} opacity={0.42} />
        <path d={bulat(-r * 0.93, r * 0.09, r * 0.42, r * 0.3)} fill="#ff6a5e" opacity={0.8} />
        {[-0.5, -0.18, 0.22, 0.52].map((k, i) => <g key={i}>{garis(`M${-r * 1.4} ${r * k}C${-r * 0.7} ${r * k * 0.8} ${-r * 0.25} ${h * k * 1.4} ${r * 0.05} ${h * k * 1.3}S${ujung - kepala} ${kepala * k} ${ujung - kepala * 0.35} ${kepala * k * 0.9}`, i < 2 ? "#ffc27a" : KORAL[0], r * 0.032, 0.7, `${r * 0.34} ${r * 0.16}`)}</g>)}
      </Shade>
      {garis(`M${-r * 1.66} ${r * 0.12}Q${-r * 1.55} ${r * 0.74} ${-r * 0.98} ${r * 0.88}`, "#59e8ff", r * 0.05, 0.95, `${r * 0.5} ${r * 0.12}`)}
      <path d={`M${-r * 1.34} ${-r * 0.74}Q${-r * 0.9} ${-r * 0.98} ${-r * 0.56} ${-r * 0.74}Q${-r * 0.92} ${-r * 0.8} ${-r * 1.24} ${-r * 0.6}Z`} fill="#fff0c8" />
      <circle cx={ujung - kepala * 0.42} cy={-kepala * 0.5} r={kepala * 0.17} fill="#fff0c8" />
      {mata && <g>{([[-1.16, -0.34, 0.19], [-0.72, -0.28, 0.155]] as number[][]).map(([x, y, k], i) => (
        <g key={i}><path d={bulat(x * r, y * r, k * r, k * r * 1.12)} fill="#fff6ee" /><circle cx={x * r + k * r * 0.34} cy={y * r + k * r * 0.1} r={k * r * 0.56} fill="#1b0838" /><circle cx={x * r + k * r * 0.52} cy={y * r - k * r * 0.14} r={k * r * 0.18} fill="#fff" /></g>))}
        {garis(`M${-r * 1.38} ${-r * 0.54}L${-r * 1.04} ${-r * 0.63}`, "#4a0a2c", r * 0.055)}{garis(`M${-r * 0.82} ${-r * 0.56}L${-r * 0.56} ${-r * 0.45}`, "#4a0a2c", r * 0.05)}
        {garis(`M${-r * 1.14} ${r * 0.2}q${r * 0.08} ${-r * 0.07} ${r * 0.16} 0t${r * 0.16} 0`, "#3a0724", r * 0.045)}
      </g>}
    </g>);
};

/** dua bibir dinding sinus yang hampir bertemu di y=0 (C28). x = tengah celah. */
export const Bibir: React.FC<{ gap: number; t: number; lebar?: number; tinggi?: number; tones?: Tones; polos?: boolean }> = ({ gap, t, lebar = 200, tinggi = 900, tones = LIMPA, polos = false }) => {
  const g = gap / 2, w = lebar;
  const atas = `M${-w * 2.3} ${-tinggi}C${-w * 1.5} ${-tinggi * 0.62} ${-w * 1.35} ${-g - 300} ${-w * 0.95} ${-g - 150}C${-w * 0.75} ${-g - 30} ${-w * 0.35} ${-g} 0 ${-g}C${w * 0.42} ${-g} ${w * 0.98} ${-g - 36} ${w * 1.1} ${-g - 170}C${w * 1.36} ${-g - 330} ${w * 1.4} ${-tinggi * 0.62} ${w * 2.2} ${-tinggi}Z`;
  const bawah = `M${-w * 2.4} ${tinggi}C${-w * 1.55} ${tinggi * 0.62} ${-w * 1.4} ${g + 310} ${-w} ${g + 156}C${-w * 0.8} ${g + 32} ${-w * 0.38} ${g} 0 ${g}C${w * 0.44} ${g} ${w * 0.94} ${g + 38} ${w * 1.08} ${g + 174}C${w * 1.34} ${g + 340} ${w * 1.38} ${tinggi * 0.62} ${w * 2.25} ${tinggi}Z`;
  return (
    <g>{[atas, bawah].map((d, i) => { const s = i ? 1 : -1; return (
      <g key={i}>
        {garis(d, "#ff4f86", 30, 0.18)}
        <Shade d={d} tones={tones} L={KUNCI} s={[14, 46, 18]}>
          {[1, 2, 3, 4].map((k) => <g key={k}>{garis(`M${-w * (1.15 - k * 0.05)} ${s * (g + 96 * k + 40)}C${-w * 0.7} ${s * (g + 96 * k - 40)} ${w * 0.6} ${s * (g + 96 * k - 48)} ${w * 1.12} ${s * (g + 96 * k + 50)}`, k % 2 ? "#c03468" : "#2c0622", 20 - k * 2, 0.9, `${120 + k * 40} ${26 + k * 6}`)}</g>)}
          {Array.from({ length: 40 }, (_, j) => <circle key={j} cx={(R(j + i * 50, 3) - 0.5) * w * 2.3} cy={s * (g + 50 + R(j + i * 50, 4) * 520)} r={4 + R(j, 5) * 11} fill={j % 3 ? "#2c0622" : "#e0527a"} opacity={0.75} />)}
          <path d={bulat(w * 0.1, s * (g + 215 + Math.sin(t + i) * 3), w * 0.46, 66)} fill="#2a1070" /><path d={bulat(w * 0.16, s * (g + 205), w * 0.24, 34)} fill="#7452e0" />
        </Shade>
        {!polos && [0, 1].map((k) => { const y = s * (g + 190 + k * 230), d2 = `M${-w * 2.1} ${y + s * 60}C${-w * 0.9} ${y - s * 26} ${w * 0.9} ${y - s * 20} ${w * 2.1} ${y + s * 74}`; return <g key={k}>{garis(d2, "#1a0318", 40 - k * 8, 0.95)}{garis(d2, "#8e2358", 24 - k * 6)}{garis(d2, "#ff6f9c", 5, 0.8, "90 70 30 120")}</g>; })}
        {garis(`M${-w * 0.78} ${s * (g + 30)}C${-w * 0.45} ${s * (g + 9)} ${w * 0.46} ${s * (g + 9)} ${w * 0.86} ${s * (g + 48)}`, "#ffb0b8", 11, 0.95, "150 22 46 20")}
      </g>); })}
    </g>);
};

/** serat retikuler pulpa merah (C44) */
export const Serat: React.FC<{ seed: number; n: number; c: string; w: number; o?: number; box?: [number, number, number, number] }> = ({ seed, n, c, w, o = 1, box = [-200, -100, 2320, 1280] }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = box[0] + R(seed + i, 2) * box[2], y = box[1] + R(seed + i, 3) * box[3], dx = 200 + R(seed + i, 4) * 520, dy = (R(seed + i, 5) - 0.5) * 520;
    return <g key={i}>{garis(`M${x} ${y}q${dx * 0.45} ${dy * 0.2 - 90 + R(seed + i, 6) * 180} ${dx} ${dy}`, c, w * (0.45 + R(seed + i, 7)))}<circle cx={x} cy={y} r={w * 0.9} fill={c} /></g>; })}</g>);

export const TULANG: Tones = ["#2a1c4e", "#5b4678", "#9c84a8", "#f0d9c8"];

/** balok tulang spons (C43): siluet lengkung tebal berpori, tengara sumsum. */
export const Balok: React.FC<{ d: string; w: number; k?: number; seed: number }> = ({ d, w, k = 0, seed }) => {
  const tn = redup(TULANG, k);
  return (
    <g>
      <g transform={`translate(${w * 0.1} ${w * 0.16})`}>{garis(d, "#02010a", w * 1.12, 0.55)}</g>
      {garis(d, tn[0], w * 1.1)}{garis(d, tn[1], w)}
      <g transform={`translate(${w * 0.06} ${-w * 0.1})`}>{garis(d, tn[2], w * 0.68)}</g>
      <g transform={`translate(${w * 0.13} ${-w * 0.27})`}>{garis(d, tn[3], w * 0.09, 0.9, `${w * 1.4} ${w * 0.5} ${w * 0.3} ${w * 0.7}`)}</g>
      {/* pori: garis putus berujung bulat di sepanjang balok */}
      {garis(d, tn[0], w * 0.2, 0.85, `1 ${w * (0.5 + R(seed, 3) * 0.3)}`)}
      <g transform={`translate(${-w * 0.12} ${w * 0.22})`}>{garis(d, tn[0], w * 0.11, 0.7, `1 ${w * 0.38}`)}</g>
    </g>);
};

/** pembuluh sinus berdinding tipis dengan sel hanyut */
export const Sinus: React.FC<{ d: string; w: number; t: number }> = ({ d, w, t }) => (
  <g>
    {garis(d, "#ff5fb0", w * 1.22, 0.2)}{garis(d, "#8a2360", w)}{garis(d, "#2c0626", w * 0.74)}
    <path d={d} stroke="#ff6b6b" strokeWidth={w * 0.34} fill="none" strokeLinecap="round" strokeDasharray={`1 ${w * 0.9}`} strokeDashoffset={-t * w * 0.5} opacity={0.85} />
    <g transform={`translate(0 ${-w * 0.44})`}>{garis(d, "#ffa0c8", w * 0.07, 0.9, `${w * 1.1} ${w * 0.25}`)}</g>
  </g>);

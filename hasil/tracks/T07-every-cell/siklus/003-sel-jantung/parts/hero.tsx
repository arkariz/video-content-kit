// T07 siklus 003, scene hero putaran still pertama: s02, s10, s11, s25, s36, s46 (03-visual.json).
// Arah gaya sama dengan 001/002: cahaya pusat emas, 2D datar bertingkat tanpa garis tepi. Gerak fungsi dari t.
import React from "react";
import { Easing } from "remotion";
import { Debu, Frame, Lapis, R, mix, seg, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Gelap, Palet } from "../../001-sel-darah-merah/parts/sinema";
import { gumpal as gp } from "../../001-sel-darah-merah/parts/dunia";
import { ABU, Anyaman, BingkaiSel, Buram, Butir, Cahaya, IntiSel, KARBON, Kapiler, LAHIR, LANGIT_OTOT, LANGIT_PLUM, Langit, LatarJauh, OTOT, Organ, Pendukung, RIM, SelOtot, bulat, denyut, pudar, sabit, type Warna } from "./jantung";

const f = (n: number) => n.toFixed(1);
export const atau = (x: number, c: number) => (Number.isFinite(x) ? x : c);

/* ============================== JANTUNG (C03, C10) ============================== */
const JANTUNG = "M-0.14 -0.5C-0.3 -0.66 -0.62 -0.74 -0.8 -0.52C-0.94 -0.36 -0.86 -0.22 -0.8 -0.14C-0.92 0.14 -0.8 0.46 -0.52 0.66C-0.2 0.88 0.18 0.9 0.56 1.08C0.7 1.13 0.78 1.04 0.84 0.92C1.04 0.58 1.1 0.12 0.9 -0.18C1.0 -0.34 0.94 -0.62 0.66 -0.64C0.46 -0.66 0.36 -0.52 0.24 -0.5C0.12 -0.56 -0.04 -0.58 -0.14 -0.5Z";
/** pembuluh besar di atas jantung: vena cava (kiri), batang paru, lengkung aorta */
const PangkalJantung: React.FC<{ w: Warna }> = ({ w }) => (
  <g fill="none" strokeLinecap="round">
    <path d="M-0.58 -0.34L-0.62 -1.02" stroke={w[1]} strokeWidth={0.2} />
    <path d="M-0.02 -0.5C-0.08 -1.12 0.5 -1.2 0.62 -0.72" stroke={w[2]} strokeWidth={0.25} />
    <path d="M0.12 -1.0L0.08 -1.24M0.34 -1.03L0.4 -1.25" stroke={w[2]} strokeWidth={0.09} />
    <path d="M0.22 -0.46C0.16 -0.72 -0.12 -0.74 -0.34 -0.84" stroke={w[1]} strokeWidth={0.19} />
    <path d="M-0.06 -0.62C-0.08 -1.04 0.38 -1.12 0.52 -0.86" stroke={w[3]} strokeWidth={0.04} opacity={0.7} />
  </g>);
const WJ: Warna = ["#3a0a1a", "#8e2236", "#d9545e", "#ffb09a"];

/** bayangan jantung bayi: kecil, amber, tembus; penanda waktu (bukan sel yang sama sejak embrio) */
const JantungHantu: React.FC<{ x: number; y: number; r: number; t: number; o: number; peras: number }> = ({ x, y, r, t, o, peras }) => (
  <g transform={`translate(${x} ${y}) scale(${r * (1 - 0.09 * peras)})`} opacity={o}>
    <Cahaya x={0} y={0.1} r={2.2} c="#ffc060" o={0.95} />
    <g opacity={0.95}><PangkalJantung w={LAHIR} />
      <path d={JANTUNG} fill={LAHIR[2]} />
      <path d="M-0.18 -0.4C-0.6 -0.52 -0.86 -0.16 -0.72 0.22C-0.5 0.04 -0.36 -0.28 -0.18 -0.4Z" fill={LAHIR[3]} />
      <path d="M0.94 -0.14C1.02 0.32 0.74 0.86 0.46 1.1C0.5 0.7 0.82 0.34 0.94 -0.14Z" fill={LAHIR[1]} />
      <path d="M0.16 -0.5C0.02 -0.1 0.32 0.34 0.34 0.86M0.1 -0.08L-0.3 0.2M0.2 0.28L0.62 0.28" stroke={LAHIR[3]} strokeWidth={0.05} fill="none" strokeLinecap="round" />
    </g>
    <path d={JANTUNG} fill="none" stroke={LAHIR[3]} strokeWidth={0.03} strokeDasharray="0.12 0.09" strokeDashoffset={-t * 0.1} strokeLinecap="round" />
  </g>);

/* ============================== DUNIA DINDING BILIK KIRI ============================== */
export const Dinding: React.FC<{ S: V2; t: number; cam: any; vertical: boolean; peras: number; hantu?: number; kilap?: number }> = ({ S, t, cam, vertical, peras, hantu = 0 }) => {
  const a = vertical ? -62 : -20, cx = vertical ? 940 : 830, cy = vertical ? 480 : 520, L = vertical ? 590 : 700;
  const ar = (-a * Math.PI) / 180, Sl: V2 = [(S[0] - cx) * Math.cos(ar) - (S[1] - cy) * Math.sin(ar), (S[0] - cx) * Math.sin(ar) + (S[1] - cy) * Math.cos(ar)];
  const sama = L * (1 - 0.14 * peras);
  return (
    <Palet p={LANGIT_OTOT}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.9} /></Lapis>
        <Lapis cam={cam} d={0.4}><LatarJauh S={S} t={t} a={a} peras={peras} /></Lapis>
        <Lapis cam={cam} d={0.65}><Butir S={S} n={vertical ? 18 : 34} seed={8} t={t} r={[2, 6]} /></Lapis>
        <Lapis cam={cam} d={0.85}>
          <Anyaman S={S} t={t} a={a} L={L * 0.8} cx={cx} cy={cy} baris={[-2, 2]} jarak={0.68} haze={0.5} peras={peras} geser={0.45} seed={5} />
        </Lapis>
        <Lapis cam={cam} d={1}>
          <g transform={`translate(${cx} ${cy}) rotate(${a})`}>
            {/* bayangan kontak di bawah protagonis */}
            <Buram b={14} o={0.65}><ellipse cx={0} cy={L * 0.2} rx={L * 0.62} ry={L * 0.07} fill="#1a0d3d" /></Buram>
            <Kapiler y={L * 0.34} x0={-1500} x1={1500} h={L * 0.12} S={Sl} t={t} jepit={peras * 0.45} xj={0} lebarJepit={L} />
            <Anyaman S={Sl} t={t} a={0} L={L} cx={0} cy={L * 0.64} baris={[0]} haze={0.36} peras={peras} geser={0.3} seed={12} />
            <Anyaman S={Sl} t={t} a={0} L={L * 0.94} cx={0} cy={-L * 0.66} baris={[0]} haze={0.36} peras={peras} geser={0.66} seed={21} />
            <Pendukung x={-L * 0.12} y={-L * 0.35} r={L * 0.1} a={-8} S={Sl} t={t} seed={3} />
            <Pendukung x={L * 0.62} y={-L * 0.44} r={L * 0.08} a={14} S={Sl} t={t} seed={9} />
            {[-1, 1].map((s) => <SelOtot key={s} x={s * sama} y={0} L={L} S={Sl} t={t} peras={peras} haze={0.3} seed={40 + s} />)}
          </g>
          {hantu > 0 && <JantungHantu x={vertical ? 800 : 385} y={vertical ? 430 : 450} r={vertical ? 100 : 135} t={t} o={hantu} peras={peras} />}
          <SelOtot x={cx} y={cy} L={L} a={a} S={S} t={t} peras={peras} rim w={["#4a0a28", "#c02c52", "#ff6a72", "#ffd0c0"]} seed={2} />
        </Lapis>
        <Lapis cam={cam} d={1.2}><Debu t={t} x={S[0]} y={S[1]} n={vertical ? 14 : 26} arah={150} sebar={50} warna="#ffd890" /></Lapis>
        <Lapis cam={cam} d={1.4}><BingkaiSel t={t} a={a} vertical={vertical} /></Lapis>
        <Gelap S={S} o={0.55} />
      </Frame>
    </Palet>);
};

/* ---------------- s02 ---------------- */
/** dua kalimat satu shot (transisi hold): bayangan jantung bayi muncul pada "old", berdenyut seirama, lalu memudar */
export const S02: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("old"), 5.4), muncul = seg(t, w - 0.9, w), pergi = 1 - 0.55 * seg(t, w + 1, w + 1.8);
  return <Dinding S={[vertical ? 1120 : 1490, 230]} t={t} cam={cam} vertical={vertical} peras={denyut(t)} hantu={muncul * pergi} />;
};

/* ---------------- s10 ---------------- */
/** kadar karbon-14 udara, skema (C19): naik curam, puncak di 1963 (u = 0,25), turun landai. Bukan data terukur. */
export const kadar = (u: number) => {
  const naik = 0.1 + 0.9 * Math.pow(Math.max(0, Math.min(1, u / 0.27)), 1.7), turun = 0.1 + 0.9 * Math.exp(-Math.max(0, u - 0.23) * 3.2), k = 36;
  return Math.max(0, -Math.log(Math.exp(-k * naik) + Math.exp(-k * turun)) / k) + 0.018;
};

export const S10a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("calendar"), 1.1), buka = seg(t, w - 0.5, w + 0.9);
  const x0 = vertical ? 690 : 300, lebar = vertical ? 560 : 1330, tanah = 800, tinggi = vertical ? 400 : 440, S: V2 = [vertical ? 830 : 640, 690];
  const px = (u: number) => x0 + u * lebar, py = (u: number) => tanah - 110 - kadar(u) * tinggi;
  const tepi = (d: number) => Array.from({ length: 61 }, (_, i) => `${f(px(i / 60))} ${f(py(i / 60) + d + Math.sin(i * 0.4 + t * 1.5) * 3)}`);
  const n = vertical ? 7 : 12;
  return (
    <Palet p={LANGIT_PLUM}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.15}><Langit S={S} t={t} kuat={0.8} />
          {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={R(i, 41) * 2100 - 90} cy={R(i, 42) * 460 - 40} r={1 + R(i, 43) * 2.4} fill="#e8f0ff" opacity={0.25 + 0.35 * R(i, 44) + 0.2 * Math.sin(t * 2 + i)} />)}
        </Lapis>
        <Lapis cam={cam} d={0.3}>
          <path d="M-400 760C0 640 260 720 520 690C800 650 960 740 1240 700C1520 660 1760 720 2320 650L2320 900L-400 900Z" fill="#5a2058" />
          <path d="M-400 800C80 720 380 790 700 760C1040 726 1300 800 1620 756C1900 720 2100 770 2320 740L2320 940L-400 940Z" fill="#36124a" />
          {/* kota kecil di kejauhan sebagai tipe benda kedua */}
          {Array.from({ length: 26 }, (_, i) => { const x = 1330 + i * 26, h = 24 + R(i, 51) * 56; return <g key={i}><rect x={x} y={760 - h} width={20} height={h + 30} rx={2} fill="#2a0c3c" />{R(i, 52) > 0.4 && <rect x={x + 6} y={768 - h} width={5} height={6} fill="#ffd27a" opacity={0.6 + 0.4 * Math.sin(t * 1.7 + i)} />}</g>; })}
        </Lapis>
        <Lapis cam={cam} d={1}>
          <path d={`M-400 ${tanah}C400 ${tanah - 26} 1400 ${tanah + 18} 2320 ${tanah - 20}L2320 1500L-400 1500Z`} fill="#220a36" />
          <path d={`M-400 ${tanah}C400 ${tanah - 26} 1400 ${tanah + 18} 2320 ${tanah - 20}L2320 ${tanah - 6}C1400 ${tanah + 34} 400 ${tanah - 10} -400 ${tanah + 16}Z`} fill="#8a3a6a" />
          {/* tiang tahun dengan bayangan kontak */}
          {Array.from({ length: n }, (_, i) => { const u = i / (n - 1), x = px(u), y = py(u); return <g key={i}>
            <ellipse cx={x + 22} cy={tanah + 8} rx={46} ry={9} fill="#0e0420" opacity={0.7} />
            <path d={`M${x - 7} ${tanah + 6}L${x - 4} ${y}L${x + 4} ${y}L${x + 7} ${tanah + 6}Z`} fill="#5a2a6a" />
            <path d={`M${x - 7} ${tanah + 6}L${x - 4} ${y}L${x - 1} ${y}L${x - 2} ${tanah + 6}Z`} fill="#d88a8a" opacity={0.8} />
          </g>; })}
          {/* pita karbon-14 */}
          <Buram b={18} o={0.8}><path d={`M${tepi(-20).join("L")}L${tepi(70).reverse().join("L")}Z`} fill={KARBON[2]} /></Buram>
          <path d={`M${tepi(0).join("L")}L${tepi(46).reverse().join("L")}Z`} fill={KARBON[1]} opacity={0.92} />
          <path d={`M${tepi(0).join("L")}L${tepi(18).reverse().join("L")}Z`} fill={KARBON[2]} />
          <path d={`M${tepi(-3).join("L")}L${tepi(5).reverse().join("L")}Z`} fill={KARBON[3]} />
          {/* lembar kalender menggantung di tiap tahun, diwarnai menurut banyaknya toska; membalik berurutan */}
          {Array.from({ length: n }, (_, i) => { const u = i / (n - 1), p = Math.min(1, Math.max(0, buka * (n + 3) - i) ), k = kadar(u), lw = (vertical ? 66 : 92), lh = lw * 1.12, x = px(u), y = py(u) + 62;
            const warna = k > 0.7 ? KARBON[2] : k > 0.45 ? "#4cb0a8" : k > 0.28 ? "#7a98a8" : "#a894b0";
            if (p <= 0) return null;
            return <g key={i} transform={`translate(${f(x)} ${f(y)}) rotate(${f(Math.sin(t * 1.8 + i) * 2.5)}) scale(1 ${f(Easing.out(Easing.back(1.5))(p))})`}>
              <rect x={-lw / 2 + 8} y={8} width={lw} height={lh} rx={9} fill="#0e0420" opacity={0.45} />
              <rect x={-lw / 2} y={0} width={lw} height={lh} rx={9} fill="#f6e8f0" />
              <rect x={-lw / 2} y={lh * 0.26} width={lw} height={lh * 0.74} rx={7} fill={warna} />
              <rect x={-lw / 2} y={0} width={lw} height={lh * 0.26} rx={7} fill="#c8506e" />
              {[-0.24, 0.24].map((o) => <rect key={o} x={o * lw - 4} y={-9} width={8} height={20} rx={4} fill="#ffe0c0" />)}
              {Array.from({ length: 12 }, (_, j) => <rect key={j} x={-lw * 0.38 + (j % 4) * lw * 0.21} y={lh * 0.38 + Math.floor(j / 4) * lh * 0.18} width={lw * 0.12} height={lh * 0.09} rx={2} fill="#ffffff" opacity={R(i * 13 + j, 5) < k ? 0.95 : 0.3} />)}
            </g>; })}
          {/* air tenang di depan tiang: pantulan pita */}
          <path d="M-400 880C300 850 1300 900 2320 862L2320 1500L-400 1500Z" fill="#3a1450" />
          {Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [0, 1].map((k) => <rect key={`${i}.${k}`} x={px(u) - 18 + Math.sin(i * 1.7 + t * 2 + k) * 12} y={894 + kadar(u) * 135 + k * 22} width={36 - k * 10} height={7 - k * 2} rx={3} fill={KARBON[2]} opacity={(0.55 - k * 0.22) * (R(i * 3 + k, 58) > 0.2 ? 1 : 0.25)} />); })}
          {Array.from({ length: 34 }, (_, i) => { const x = ((R(i, 55) * 2200 + t * 12) % 2200) - 100, y = 892 + R(i, 56) * 170; return <rect key={i} x={x} y={y} width={30 + R(i, 57) * 120} height={4} rx={2} fill={i % 3 ? "#c87aa0" : "#7ae8da"} opacity={0.45} />; })}
          {[420, 1180, 1960].map((x, i) => <g key={x}><rect x={x - 4} y={tanah - 130} width={8} height={136} fill="#1c0834" /><Cahaya x={x} y={tanah - 138} r={90} c="#ffd27a" o={0.8} /><rect x={x - 12} y={tanah - 150} width={24} height={24} rx={7} fill="#ffe8a0" />{[0, 1, 2].map((k) => <rect key={k} x={x - 22 + k * 3 + Math.sin(t * 2 + k + i) * 6} y={tanah + 120 + k * 22} width={44 - k * 11} height={6} rx={3} fill="#ffd27a" opacity={0.6 - k * 0.15} />)}</g>)}
          {/* pengamat kecil dan pohon sebagai skala */}
          {(vertical ? [[1215, 862]] : [[1700, 858], [1752, 862]]).map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${i ? 0.78 : 1})`}><ellipse cx={0} cy={4} rx={30} ry={6} fill="#0e0420" opacity={0.7} /><path d="M-18 2L-14 -54C-12 -70 12 -70 14 -54L18 2L6 2L0 -26L-6 2Z" fill="#140628" /><circle cx={0} cy={-80} r={13} fill="#140628" /><path d="M2 -92C14 -90 16 -78 12 -70C12 -80 8 -88 2 -92Z" fill="#ff9a6a" /></g>)}
          {(vertical ? [[700, 850, 0.8]] : [[130, 856, 1.25], [215, 862, 0.85], [1900, 850, 1.1]]).map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><rect x={-5} y={-46} width={10} height={50} fill="#14062a" /><path d={gp(0, -92 + Math.sin(t + i) * 2, 52, 60, 90 + i, 0.16, 10, t * 0.6)} fill="#1c0834" /><path d={sabit(0, -92, 46, 52, -80, 10, 0.1)} fill="#a8506e" /></g>)}
          {([[0, "1955"], [0.25, "1963"]] as [number, string][]).map(([u, s]) => <g key={s}><rect x={px(u) - 52} y={tanah + (vertical ? -62 : 24)} width={104} height={44} rx={9} fill="#f6d6a0" /><text x={px(u)} y={tanah + (vertical ? -30 : 56)} textAnchor="middle" fontSize={31} fontWeight={800} fill="#2a1a2e" fontFamily="inherit">{s}</text></g>)}
          <Cahaya x={px(0.25)} y={py(0.25)} r={150} c="#c8fff4" o={0.65} />
        </Lapis>
        <Lapis cam={cam} d={1.4}>
          <Buram b={6}><path d="M-400 1000C-100 860 140 900 330 1010C420 1060 560 1050 700 1120L-400 1200Z" fill="#0c0420" /><path d="M2320 940C2060 850 1840 930 1700 1050C1620 1100 1520 1090 1420 1140L2320 1200Z" fill="#0c0420" />
            {Array.from({ length: 24 }, (_, i) => { const x = i < 12 ? -40 + i * 34 : 1580 + (i - 12) * 34, y = i < 12 ? 950 + i * 8 : 1040 - (i - 12) * 7; return <path key={i} d={`M${x} ${y + 60}Q${x + 6 + Math.sin(t + i) * 8} ${y} ${x + 16 + Math.sin(t + i) * 12} ${y - 40 - R(i, 9) * 50}Q${x + 18} ${y} ${x + 24} ${y + 60}Z`} fill="#0c0420" />; })}
          </Buram>
        </Lapis>
        <Gelap S={S} o={0.45} />
      </Frame>
    </Palet>);
};

/** hero s10b: sel membelah; untai DNA baru dirakit dari butir karbon yang masuk, sebagian toska; label tahun terpasang (C19, C20) */
export const S10b: React.FC = () => {
  const { t, dur, word, vertical, cam } = useShot();
  const wy = atau(word("year"), Math.max(2.4, dur - 1)), belah = seg(t, 0, Math.max(2, wy + 0.5), Easing.inOut(Easing.sin));
  const cx = 940, cy = 500, S: V2 = [cx + 460, 150], v = vertical;
  const rx = v ? 270 : 400, ry = v ? 250 : 340, d = rx * (0.52 + 0.18 * belah), leher = ry * (0.98 - 0.3 * belah);
  const sel = `M${f(cx - d - rx * 0.8)} ${cy}C${f(cx - d - rx * 0.8)} ${f(cy - ry * 1.22)} ${f(cx - d * 0.35)} ${f(cy - ry * 1.1)} ${cx} ${f(cy - leher)}C${f(cx + d * 0.35)} ${f(cy - ry * 1.1)} ${f(cx + d + rx * 0.8)} ${f(cy - ry * 1.22)} ${f(cx + d + rx * 0.8)} ${cy}C${f(cx + d + rx * 0.8)} ${f(cy + ry * 1.22)} ${f(cx + d * 0.35)} ${f(cy + ry * 1.1)} ${cx} ${f(cy + leher)}C${f(cx - d * 0.35)} ${f(cy + ry * 1.1)} ${f(cx - d - rx * 0.8)} ${f(cy + ry * 1.22)} ${f(cx - d - rx * 0.8)} ${cy}Z`;
  const x0 = cx - (v ? 270 : 520), x1 = cx + (v ? 270 : 520), n = v ? 13 : 22;
  const ox = (u: number) => x0 + u * (x1 - x0), gel = (u: number) => Math.sin(u * Math.PI * 3.4 + t * 0.5);
  const atas = (u: number) => cy - 40 + gel(u) * 66, bawah = (u: number) => cy + 70 - gel(u) * 66;
  const maju = seg(t, 0.1, Math.max(1.4, wy), Easing.inOut(Easing.sin)) * n;
  const tag = seg(t, wy - 0.05, wy + 0.4, Easing.out(Easing.back(2)));
  const jalur = (fn: (u: number) => number, sampai = 1) => "M" + Array.from({ length: 61 }, (_, i) => { const u = (i / 60) * sampai; return `${f(ox(u))} ${f(fn(u))}`; }).join("L");
  return (
    <Palet p={LANGIT_PLUM}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.8} /></Lapis>
        <Lapis cam={cam} d={0.45}><LatarJauh S={S} t={t} a={-20} /></Lapis>
        <Lapis cam={cam} d={0.7}><Butir S={S} n={30} seed={12} t={t} r={[2, 6]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Cahaya x={cx} y={cy} r={rx * 2.2} c="#b46ae0" o={0.35} />
          <Organ d={sel} x={cx} y={cy} r={ry} w={["#220a4a", "#46207e", "#7040a8", "#e0b0e8"]} S={S} terang>
            {[-1, 1].map((s) => <path key={s} d={gp(cx + s * d * (s < 0 ? 0.95 : 1.08), cy + s * 34, rx * (s < 0 ? 0.74 : 0.62), ry * (s < 0 ? 0.62 : 0.68), 20 + s, 0.17, 11, t)} fill="#2e1262" opacity={0.36} />)}
            <path d={gp(cx, cy + 10, rx * 0.9, leher * 0.55, 33, 0.2, 12, t)} fill="#a85ac0" opacity={0.25} />
            {Array.from({ length: 40 }, (_, i) => { const s = i % 2 ? 1 : -1; return <circle key={i} cx={cx + s * d + (R(i, 61) - 0.5) * rx * 1.4} cy={cy + (R(i, 62) - 0.5) * ry * 1.7} r={3 + R(i, 63) * 9} fill="#e0b0e8" opacity={0.25} />; })}
          </Organ>
          {Array.from({ length: 9 }, (_, i) => { const s = i % 2 ? 1 : -1, x = cx + s * (d + (R(i, 65) - 0.35) * rx * 0.75), y = cy + (i % 4 < 2 ? -1 : 1) * ry * (0.58 + R(i, 66) * 0.24), a = R(i, 67) * 180; return <g key={i} transform={`translate(${f(x)} ${f(y)}) rotate(${f(a + Math.sin(t * 0.7 + i) * 8)})`}><ellipse rx={36} ry={17} fill="#a8508e" /><ellipse rx={28} ry={11} fill="#e8809a" /><path d="M-20 0Q-12 -9 -4 0T12 0T24 0" stroke="#7a2a6a" strokeWidth={4} fill="none" strokeLinecap="round" /></g>; })}
          {Array.from({ length: 8 }, (_, i) => { const s = i % 2 ? 1 : -1, x = cx + s * (d + (R(i, 85) - 0.3) * rx * 0.9), y = cy + (i % 3 - 1) * ry * 0.8 + (R(i, 86) - 0.5) * 60, r = 16 + R(i, 87) * 14; return <g key={`v${i}`}><circle cx={x} cy={y} r={r} fill="#5a3a9a" opacity={0.85} /><circle cx={x} cy={y} r={r * 0.82} fill="#8a64d0" /><circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.28} fill="#f4eaff" opacity={0.85} /></g>; })}
          {/* butir karbon dari makanan terus berdatangan dari luar sel */}
          {Array.from({ length: 16 }, (_, i) => { const u = (R(i, 75) + t * 0.16) % 1, s = i % 2 ? 1 : -1, x = mix(cx + (R(i, 76) - 0.5) * 1900, cx + (R(i, 77) - 0.5) * 500, u), y = mix(cy + s * 540, cy + s * 200, u), r = 11 + R(i, 78) * 5, toska = i % 5 === 0; return <g key={i} opacity={Math.sin(Math.PI * u)}>{toska && <Cahaya x={x} y={y} r={r * 3.4} c={KARBON[2]} o={0.8} />}<circle cx={x} cy={y} r={r} fill={toska ? KARBON[2] : ABU[3]} /></g>; })}
          <path d={sabit(cx + d, cy, rx * 0.72, ry * 0.9, -75, -15, 0.05)} fill="#ffe8d0" opacity={0.85} />
          <path d={sabit(cx - d, cy, rx * 0.72, ry * 0.9, -135, -80, 0.04)} fill="#ffe8d0" opacity={0.6} />
          {/* untai lama (abu-lila) penuh, untai baru tumbuh butir demi butir */}
          {Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n; return <path key={i} d={`M${f(ox(u))} ${f(atas(u))}L${f(ox(u))} ${f(i < maju ? bawah(u) : mix(atas(u), bawah(u), 0.42))}`} stroke="#d8c8ff" strokeWidth={7} strokeLinecap="round" opacity={0.35} />; })}
          <path d={jalur(atas)} stroke="#b49cff" strokeWidth={24} fill="none" strokeLinecap="round" />
          <path d={jalur((u) => atas(u) - 6)} stroke="#e8dcff" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={jalur(bawah, Math.min(1, maju / n))} stroke="#f0e4ff" strokeWidth={24} fill="none" strokeLinecap="round" />
          {Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n, p = Math.min(1, Math.max(0, maju - i + 1.6) / 1.6), toska = i % 4 === 1 || i === 10;
            const dx = ox(u) + (R(i, 71) - 0.5) * 420, dy = i % 2 ? 1010 : 40, e = Easing.out(Easing.cubic)(p);
            const x = mix(dx, ox(u), e) + (p < 1 ? Math.sin(t * 3 + i) * 8 : 0), y = mix(dy + (i % 2 ? -R(i, 72) * 120 : R(i, 72) * 120), bawah(u), e), r = (v ? 21 : 24) * (p < 1 ? 0.9 : 1);
            return <g key={i} opacity={p > 0 ? 1 : 0.75}>
              {toska && <Cahaya x={x} y={y} r={r * 3.4} c={KARBON[2]} o={0.85} />}
              <Organ d={bulat(x, y, r)} x={x} y={y} r={r} w={toska ? KARBON : ABU} S={S} terang />
              <circle cx={x - r * 0.3} cy={y - r * 0.38} r={r * 0.2} fill="#ffffff" opacity={0.8} />
            </g>; })}
          {Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n, y = atas(u), toska = i === 3 || i === 15; return <g key={i}>{toska && <Cahaya x={ox(u)} y={y} r={60} c={KARBON[2]} o={0.7} />}<circle cx={ox(u)} cy={y} r={v ? 15 : 17} fill={toska ? KARBON[2] : ABU[2]} /><circle cx={ox(u) - 5} cy={y - 6} r={4} fill="#fff" opacity={0.6} /></g>; })}
          {/* label tahun: lembar kalender kecil yang menjepit ujung untai baru */}
          {tag > 0 && <g transform={`translate(${f(x1 + (v ? 20 : 66))} ${f(bawah(1) + (1 - tag) * -90)}) rotate(${f(-8 + (1 - tag) * 30)}) scale(${f(0.4 + 0.6 * tag)})`}>
            <Cahaya x={0} y={30} r={190} c="#ffe24a" o={0.6} />
            <path d="M-52 0L0 -22" stroke="#ffe0c0" strokeWidth={8} strokeLinecap="round" />
            <rect x={-62} y={-6} width={140} height={132} rx={14} fill="#fff4e0" />
            <rect x={-62} y={-6} width={140} height={36} rx={14} fill="#c8506e" />
            {Array.from({ length: 12 }, (_, j) => <rect key={j} x={-46 + (j % 4) * 30} y={44 + Math.floor(j / 4) * 26} width={19} height={17} rx={4} fill={j === 6 ? KARBON[2] : "#c0a8c0"} />)}
          </g>}
        </Lapis>
        <Lapis cam={cam} d={1.3}><BingkaiSel t={t} a={-20} vertical={v} /></Lapis>
        <Gelap S={S} o={0.55} />
      </Frame>
    </Palet>);
};

/* ---------------- s11 ---------------- */
const Potret: React.FC<{ t: number; cam: any; vertical: boolean; a: number; kilap: number; dna: number }> = ({ t, cam, vertical, a, kilap, dna }) => {
  const S: V2 = [vertical ? 1130 : 1480, 190], cx = 900, cy = 540, L = vertical ? 640 : 860, p = denyut(t, 1.8) * 0.45;
  return (
    <Palet p={LANGIT_PLUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.75} /></Lapis>
        <Lapis cam={cam} d={0.35}><Buram b={8} o={0.8}><Anyaman S={S} t={t} a={-20} L={330} cx={960} cy={540} baris={[-4, -3, 3, 4]} haze={0.6} peras={p} lurik={0.5} seed={77} /><g transform="rotate(-20 960 540)"><Kapiler y={950} x0={-500} x1={2400} h={70} S={S} t={t} haze={0.5} /><Kapiler y={110} x0={-500} x1={2400} h={56} S={S} t={t} haze={0.62} laju={60} /></g></Buram></Lapis>
        <Lapis cam={cam} d={0.6}><Butir S={S} n={34} seed={22} t={t} r={[2, 6]} />
          <Pendukung x={250} y={300} r={96} a={-30} S={S} t={t} seed={4} /><Pendukung x={1660} y={800} r={80} a={18} S={S} t={t} seed={14} />
        </Lapis>
        <Lapis cam={cam} d={1}>
          <Cahaya x={cx} y={cy} r={L * 0.8} c="#ff7a5a" o={0.28} />
          <SelOtot x={cx} y={cy + Math.sin(t * 1.1) * 9} L={L} a={a} S={S} t={t} peras={p} rim dna={dna} kilap={kilap} w={["#4a0a28", "#b4284e", "#f4606e", "#ffd0c0"]} seed={2} />
        </Lapis>
        <Lapis cam={cam} d={1.2}><Debu t={t} x={S[0]} y={S[1]} n={18} arah={150} sebar={50} warna="#ffd890" /></Lapis>
        <Lapis cam={cam} d={1.45}><BingkaiSel t={t} a={-20} vertical={vertical} /></Lapis>
        <Gelap S={S} o={0.55} />
      </Frame>
    </Palet>);
};
/** dua kalimat satu shot: sel berputar seperempat, lalu kamera mendekat ke inti dan untaian DNA menyala */
export const S11: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wb = atau(word("branched"), 5.2), ws = atau(word("striped"), 6.2), wn = atau(word("nucleus"), 8);
  const a = mix(vertical ? -88 : -56, vertical ? -66 : -20, seg(t, 0, wb, Easing.inOut(Easing.sin)));
  const kilap = t < ws - 0.3 ? seg(t, 0.6, 2.2) : seg(t, ws - 0.3, ws + 0.9);
  return <Potret t={t} cam={cam} vertical={vertical} a={a} kilap={kilap} dna={seg(t, wn - 0.5, wn + 0.4)} />;
};

/* ---------------- s25 ---------------- */
/** penampang satu sambungan: paku keling berserat di muka tegak (menahan tarikan), pintu kecil di muka mendatar (C04, C05) */
export const S25: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const wr = atau(word("rivets"), 0.8), wd = atau(word("doors"), 3.4);
  const tarik = seg(t, wr - 0.1, wr + 0.5, Easing.out(Easing.back(1.6))) * (1 - 0.35 * seg(t, wr + 1.2, wr + 2)) + denyut(t, 1.5) * 0.2;
  const buka = seg(t, wd - 0.2, wd + 0.35, Easing.out(Easing.back(1.8))), alir = seg(t, wd, wd + 0.8);
  const k = vertical ? 0.62 : 1, S: V2 = [1420, 130], dx = 16 * tarik;
  const kiri = `M-500 150C0 118 460 176 842 150L842 398L992 398L992 628L1142 628L1142 912C700 884 200 940 -500 900Z`;
  const kananD = `M878 150L878 362L1028 362L1028 592L1178 592L1178 912C1500 944 1900 880 2420 916L2420 146C1800 178 1300 112 878 150Z`;
  const WK: Warna = ["#3a0a2a", "#9c224a", "#e0526a", "#ffb3b8"], WR: Warna = ["#320826", "#86204e", "#c84670", "#ffaab8"];
  const lurik = (a: number, b: number) => Array.from({ length: Math.ceil((b - a) / 96) }, (_, i) => { const x = a + i * 96; return <g key={i}><path d={`M${x} 90Q${x + 46} 530 ${x} 970`} stroke="#5a1038" strokeWidth={34} fill="none" opacity={0.36} /><path d={`M${x + 28} 90Q${x + 74} 530 ${x + 28} 970`} stroke="#ffb3b8" strokeWidth={9} fill="none" opacity={0.24} /></g>; });
  const tegak: [number, number][] = [[860, 218], [860, 312], [1010, 448], [1010, 542], [1160, 682], [1160, 780], [1160, 860]];
  const datar: [number, number][] = [[905, 380], [965, 380], [1055, 610], [1115, 610]];
  return (
    <Palet p={LANGIT_OTOT}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.25}><Langit S={S} t={t} kuat={0.7} /></Lapis>
        <Lapis cam={cam} d={0.45}><LatarJauh S={S} t={t} a={0} /></Lapis>
        <Lapis cam={cam} d={1}>
          <g transform={`translate(960 530) scale(${k}) translate(-1010 -530)`}>
            {/* dasar celah gelap di antara dua membran */}
            <path d="M842 152L878 152L878 362L1028 362L1028 592L1178 592L1178 908L1142 908L1142 628L992 628L992 398L842 398Z" fill="#240620" />
            <g transform={`translate(${f(-dx)} 0)`}>
              <Organ d={kiri} x={560} y={500} r={480} w={WK} S={[S[0] + dx, S[1]]}>
                {lurik(-460, 1240)}
                {Array.from({ length: 9 }, (_, i) => { const x = -300 + R(i, 91) * 1000, y = 250 + R(i, 92) * 640, w = 120 + R(i, 93) * 70; return <g key={`m${i}`} opacity={0.9}><rect x={x - w / 2} y={y - 24} width={w} height={48} rx={24} fill="#8a3a14" /><rect x={x - w / 2 + 4} y={y - 21} width={w - 8} height={22} rx={11} fill="#e08a30" /><path d={`M${x - w * 0.35} ${y + 4}l${w * 0.12} -14l${w * 0.12} 20l${w * 0.12} -20l${w * 0.12} 20l${w * 0.12} -14l${w * 0.12} 14`} stroke="#7a2e10" strokeWidth={5} fill="none" strokeLinejoin="round" /></g>; })}
                {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={R(i, 81) * 1500 - 400} cy={560 + R(i, 82) * 340} r={3 + R(i, 83) * 7} fill="#4a0c30" opacity={0.5} />)}
                <IntiSel x={230} y={520} rx={190} ry={108} S={S} t={t} />
              </Organ>
              <path d="M-480 164C0 134 460 190 836 164L836 188C460 206 0 160 -480 190Z" fill="#ffd8c8" opacity={0.7} />
              <path d="M842 150L842 398L992 398L992 628L1142 628L1142 912" stroke="#ffb09a" strokeWidth={13} fill="none" strokeLinejoin="round" />
            </g>
            <g transform={`translate(${f(dx)} 0)`}>
              <Organ d={kananD} x={1560} y={470} r={480} w={WR} S={[S[0] - dx, S[1]]}>
                {lurik(880, 2380)}
                {Array.from({ length: 9 }, (_, i) => { const x = 1260 + R(i, 91) * 1000, y = 250 + R(i, 92) * 640, w = 120 + R(i, 93) * 70; return <g key={`n${i}`} opacity={0.9}><rect x={x - w / 2} y={y - 24} width={w} height={48} rx={24} fill="#8a3a14" /><rect x={x - w / 2 + 4} y={y - 21} width={w - 8} height={22} rx={11} fill="#e08a30" /><path d={`M${x - w * 0.35} ${y + 4}l${w * 0.12} -14l${w * 0.12} 20l${w * 0.12} -20l${w * 0.12} 20l${w * 0.12} -14l${w * 0.12} 14`} stroke="#7a2e10" strokeWidth={5} fill="none" strokeLinejoin="round" /></g>; })}
                <IntiSel x={1800} y={430} rx={180} ry={100} S={S} t={t} />
                <Cahaya x={1060} y={470} r={620} c="#ffe24a" o={0.55 * alir} />
              </Organ>
              <path d="M878 150L878 362L1028 362L1028 592L1178 592L1178 912" stroke="#ff9aa0" strokeWidth={13} fill="none" strokeLinejoin="round" />
              <path d="M884 164C1300 128 1800 192 2400 162L2400 184C1800 214 1300 150 884 188Z" fill="#ffd8c8" opacity={0.75} />
            </g>
            {/* paku keling: lempeng padat di kedua muka, serat menancap ke kedua sel, benang pengikat melintasi celah */}
            {tegak.map(([x, y], i) => <g key={i}>
              {[-1, 1].map((s) => <g key={s} transform={`translate(${f(x + s * (24 + dx))} ${y})`}>
                {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M0 ${(j - 2.5) * 11}C${s * 60} ${(j - 2.5) * 13} ${s * 96} ${(j - 2.5) * 22 + Math.sin(j + i) * 10} ${s * (150 + R(i * 9 + j, 4) * 80)} ${f((j - 2.5) * (30 - 8 * Math.min(1, tarik)))}`} stroke="#ffd0a0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />)}
                <rect x={-14} y={-38} width={28} height={76} rx={14} fill="#4a1a10" />
                <rect x={s < 0 ? -10 : -4} y={-32} width={13} height={64} rx={6.5} fill="#e08a30" />
                <rect x={-7} y={-26} width={6} height={30} rx={3} fill="#ffe0a8" opacity={0.9} />
              </g>)}
              {[-20, 0, 20].map((o) => <path key={o} d={`M${f(x - 14 - dx)} ${y + o}L${f(x + 14 + dx)} ${y + o + (o ? 0 : 3)}`} stroke="#ffe0a8" strokeWidth={7} strokeLinecap="round" />)}
              {tarik > 0.4 && <Cahaya x={x} y={y} r={70} c="#ffb04a" o={0.5 * Math.min(1, tarik)} />}
            </g>)}
            {/* pintu kecil bulat: tabung berpasangan menjembatani dua membran, membuka pada "doors" */}
            {datar.map(([x, y], i) => { const lubang = 3 + 11 * buka; return <g key={i} transform={`translate(${x} ${y})`}>
              <Cahaya x={0} y={0} r={96} c="#fff08a" o={0.75 * buka} />
              {[-1, 1].map((s) => <g key={s}><rect x={-25 + dx * s * 0.2} y={s < 0 ? -30 : 2} width={50} height={28} rx={11} fill="#0e6a70" /><rect x={-25 + dx * s * 0.2} y={s < 0 ? -30 : 2} width={20} height={28} rx={10} fill="#3ec8bc" /><ellipse cx={0} cy={s * 31} rx={26} ry={10} fill="#a8fff0" /><ellipse cx={0} cy={s * 31} rx={lubang} ry={lubang * 0.38} fill="#06262e" /></g>)}
              <rect x={-lubang * 0.55} y={-30} width={lubang * 1.1} height={60} rx={lubang * 0.5} fill="#fff8c0" opacity={buka * 0.9} />
            </g>; })}
            {/* partikel sinyal: berkumpul di sel kiri-bawah, melompat naik lewat pintu ke sel sebelah */}
            {buka > 0 && datar.map(([x, y], i) => Array.from({ length: 4 }, (_, j) => { const u = (t * 0.9 + j / 4 + i * 0.13) % 1;
              const px = u < 0.45 ? mix(x - 150 - R(i * 5 + j, 3) * 90, x, u / 0.45) : u < 0.6 ? x : mix(x, x + 120 + R(i * 5 + j, 4) * 160, (u - 0.6) / 0.4);
              const py = u < 0.45 ? mix(y + 120 + R(i * 5 + j, 5) * 90, y + 34, u / 0.45) : u < 0.6 ? mix(y + 34, y - 34, (u - 0.45) / 0.15) : mix(y - 34, y - 120 - R(i * 5 + j, 6) * 70, (u - 0.6) / 0.4);
              return <g key={`${i}.${j}`} opacity={alir * Math.min(1, 2.6 * Math.sin(Math.PI * Math.min(1, u * 1.05)))}><Cahaya x={px} y={py} r={44} c="#ffe24a" o={1} /><circle cx={px} cy={py} r={17} fill="#ffe24a" /><circle cx={px - 4} cy={py - 5} r={7} fill="#fffef0" /></g>; }))}
          </g>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Debu t={t} x={S[0]} y={S[1]} n={16} arah={150} sebar={50} warna="#ffd890" /></Lapis>
        <Lapis cam={cam} d={1.45}><BingkaiSel t={t} a={4} vertical={vertical} /></Lapis>
        <Gelap S={S} o={0.5} />
      </Frame>
    </Palet>);
};

/* ---------------- s36 ---------------- */
/** pembuluh jantung sendiri: [titik-titik kurva kuadrat (awal, kendali, akhir), lebar pangkal, lebar ujung, urutan menyala] */
type Cabang = [V2, V2, V2, number, number, number];
const PEMBULUH: Cabang[] = [
  // koroner kanan: dari pangkal aorta menyusuri alur atas lalu turun di dinding kiri layar
  [[0.02, -0.5], [-0.3, -0.36], [-0.62, -0.34], 0.085, 0.062, 0], [[-0.62, -0.34], [-0.82, -0.2], [-0.72, 0.1], 0.062, 0.045, 0.12], [[-0.72, 0.1], [-0.68, 0.34], [-0.5, 0.52], 0.045, 0.016, 0.28],
  [[-0.62, -0.34], [-0.62, -0.18], [-0.74, -0.1], 0.03, 0.008, 0.35], [[-0.72, 0.1], [-0.58, 0.12], [-0.62, 0.28], 0.026, 0.006, 0.5], [[-0.5, 0.52], [-0.36, 0.54], [-0.34, 0.68], 0.022, 0.006, 0.62], [[-0.45, -0.37], [-0.44, -0.52], [-0.58, -0.58], 0.028, 0.006, 0.3],
  // koroner kiri: ke dinding bilik kiri (kanan layar) dan sepanjang sekat
  [[0.08, -0.5], [0.34, -0.34], [0.64, -0.34], 0.09, 0.068, 0], [[0.64, -0.34], [0.92, -0.18], [0.84, 0.16], 0.068, 0.048, 0.12], [[0.84, 0.16], [0.86, 0.5], [0.66, 0.78], 0.048, 0.018, 0.28], [[0.66, 0.78], [0.6, 0.9], [0.6, 0.98], 0.02, 0.006, 0.55],
  [[0.1, -0.46], [0.02, -0.18], [0.1, 0.08], 0.062, 0.046, 0.08], [[0.1, 0.08], [0.1, 0.4], [0.3, 0.66], 0.046, 0.02, 0.22], [[0.3, 0.66], [0.4, 0.8], [0.5, 0.92], 0.022, 0.006, 0.45],
  // ranting yang menyusup ke dalam dinding
  [[0.86, -0.02], [0.68, -0.06], [0.66, 0.08], 0.034, 0.008, 0.42], [[0.84, 0.22], [0.66, 0.2], [0.62, 0.36], 0.036, 0.008, 0.52], [[0.78, 0.5], [0.62, 0.46], [0.56, 0.62], 0.03, 0.007, 0.6], [[0.72, -0.32], [0.76, -0.46], [0.88, -0.48], 0.028, 0.006, 0.4],
  [[0.08, 0.2], [0.04, 0.3], [-0.04, 0.34], 0.024, 0.006, 0.5], [[0.16, 0.46], [0.08, 0.54], [0.1, 0.66], 0.022, 0.006, 0.62], [[0.1, 0.02], [0.2, 0.0], [0.17, -0.1], 0.022, 0.006, 0.4],
];
const meruncing = ([a, m, u]: Cabang, w0: number, w1: number) => {
  const kiri: string[] = [], kanan: string[] = [];
  for (let i = 0; i <= 16; i++) { const q = i / 16, v = 1 - q, x = v * v * a[0] + 2 * v * q * m[0] + q * q * u[0], y = v * v * a[1] + 2 * v * q * m[1] + q * q * u[1];
    const dx = v * (m[0] - a[0]) + q * (u[0] - m[0]), dy = v * (m[1] - a[1]) + q * (u[1] - m[1]), l = Math.hypot(dx, dy) || 1, goyang = Math.sin(q * 11 + a[0] * 9 + a[1] * 5) * 0.026 * Math.sin(q * Math.PI), w = (w0 + (w1 - w0) * q) / 2;
    const nx = -dy / l, ny = dx / l; kiri.push(`${(x + nx * (w + goyang)).toFixed(3)} ${(y + ny * (w + goyang)).toFixed(3)}`); kanan.unshift(`${(x - nx * (w - goyang)).toFixed(3)} ${(y - ny * (w - goyang)).toFixed(3)}`); }
  return `M${kiri.join("L")}L${kanan.join("L")}Z`;
};
export const JantungBelah: React.FC<{ x: number; y: number; r: number; t: number; nyala: number; peras: number; titik?: number; dingin?: number; tebal?: number }> = ({ x, y, r, t, nyala, peras, titik = 1, dingin = 0, tebal = 0 }) => {
  const rongga = (d: string, key: string) => <g key={key}><path d={d} fill="#2a0414" /><path d={d} transform="translate(0.016 0.026)" fill="#5a0c24" /></g>;
  const s = 1 - 0.05 * peras - 0.05 * dingin;
  return (
    <g transform={`translate(${x} ${y}) scale(${r * s} ${r * (2 - s)})`}>
      <PangkalJantung w={WJ} />
      <Organ d={JANTUNG} x={0} y={0.1} r={0.95} w={WJ} S={[2.2, -1.6]} terang />
      <g transform="translate(0.03 0.1) scale(0.82 0.8)">
      {/* muka belahan: dinding otot lebih terang */}
      <path d="M-0.5 -0.44C-0.72 -0.4 -0.76 -0.26 -0.68 -0.14C-0.8 0.16 -0.66 0.44 -0.42 0.6C-0.14 0.78 0.16 0.78 0.52 0.96C0.78 0.76 0.98 0.34 0.88 -0.02C0.82 -0.18 0.74 -0.24 0.8 -0.38C0.76 -0.52 0.52 -0.52 0.3 -0.4C0.16 -0.46 0.0 -0.46 -0.12 -0.4C-0.22 -0.48 -0.38 -0.48 -0.5 -0.44Z" fill="#c24456" />
      <path d="M-0.5 -0.44C-0.72 -0.4 -0.76 -0.26 -0.68 -0.14C-0.8 0.16 -0.66 0.44 -0.42 0.6C-0.6 0.3 -0.66 0.04 -0.58 -0.16C-0.62 -0.3 -0.58 -0.4 -0.5 -0.44Z" fill="#8e2640" />
      {tebal > 0 && <path d="M0.5 0.08C0.55 0.3 0.5 0.5 0.42 0.68L0.52 0.96C0.78 0.76 0.98 0.34 0.88 -0.02C0.74 -0.12 0.6 -0.06 0.5 0.08Z" fill="#ffd27a" opacity={0.55 * tebal} />}
      {/* serat otot melingkar di dinding tebal kiri */}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${0.56 + i * 0.065} ${-0.04 + i * 0.015}Q${0.68 + i * 0.06} ${0.34} ${0.4 + i * 0.075} ${0.74 - i * 0.03}`} stroke="#9a2a44" strokeWidth={0.018} fill="none" strokeLinecap="round" />)}
      {/* empat ruang: kanan jantung di sisi kiri layar (dinding tipis), bilik kiri di kanan layar (dinding tebal) (C03) */}
      {rongga("M-0.6 -0.26C-0.52 -0.44 -0.2 -0.42 -0.08 -0.28C-0.06 -0.12 -0.34 -0.06 -0.58 -0.1Z", "sk")}
      {rongga("M-0.64 0.0C-0.46 0.08 -0.2 -0.04 -0.04 0.06C-0.04 0.3 0.06 0.52 0.2 0.7C-0.16 0.68 -0.56 0.42 -0.64 0.0Z", "bk")}
      {rongga("M0.18 -0.3C0.28 -0.44 0.58 -0.42 0.66 -0.26C0.58 -0.1 0.34 -0.08 0.2 -0.14Z", "sr")}
      {rongga("M0.22 0.02C0.32 -0.06 0.46 -0.04 0.5 0.08C0.55 0.3 0.5 0.5 0.42 0.68C0.3 0.52 0.2 0.26 0.22 0.02Z", "br")}
      <path d="M-0.48 -0.06L-0.34 0.03L-0.22 -0.06M0.26 -0.08L0.35 0.01L0.45 -0.07" stroke="#ffb09a" strokeWidth={0.028} fill="none" strokeLinecap="round" />
      </g>
      <path d="M-0.78 -0.5C-0.62 -0.7 -0.34 -0.66 -0.2 -0.52C-0.42 -0.6 -0.64 -0.6 -0.78 -0.5ZM-0.8 -0.1C-0.88 0.14 -0.78 0.4 -0.6 0.56C-0.7 0.36 -0.76 0.12 -0.8 -0.1Z" fill={WJ[3]} opacity={0.8} />
      {/* pembuluh jantung sendiri: bercabang dari pangkal aorta lalu menyusup ke dinding (C10) */}
      {PEMBULUH.map((c, i) => { const p = Math.min(1, Math.max(0, (nyala - c[5]) / 0.3));
        return <g key={i}>
          <path d={meruncing(c, c[3] * 1.15, c[4] * 1.3)} fill="#6a0a1c" />
          <path d={meruncing(c, c[3] * 0.8, c[4] * 0.9)} fill="#e0283a" />
          {p > 0 && <g opacity={p}><path d={meruncing(c, c[3] * 2.6, c[4] * 3)} fill="#ff7a4a" opacity={0.2} /><path d={meruncing(c, c[3] * 0.4, c[4] * 0.5)} fill="#ff8a5a" /><path d={`M${c[0]}Q${c[1]} ${c[2]}`} stroke="#ffe0b0" strokeWidth={c[4] * 0.45} strokeDasharray="0.012 0.2" strokeDashoffset={-t * 0.22} fill="none" strokeLinecap="round" /></g>}
        </g>; })}
      {dingin > 0 && <path d={JANTUNG} fill="#5a78d8" opacity={0.34 * dingin} />}
      {/* titik protagonis di dinding bilik kiri */}
      {titik > 0 && <g opacity={titik}><circle cx={0.56} cy={0.3} r={0.14 + 0.015 * Math.sin(t * 4)} fill={RIM} opacity={0.32} />
      <circle cx={0.56} cy={0.3} r={0.052} fill={RIM} /></g>}
    </g>);
};

export type PropAula = { t: number; cam: any; vertical: boolean; nyala?: number; peras?: number; titik?: number; dingin?: number; tebal?: number; geser?: number; skala?: number; children?: React.ReactNode; depan?: React.ReactNode };
/** posisi jantung di aula (anak digambar relatif terhadap ini) */
export const posAula = (vertical: boolean, geser = 0, skala = 1) => ({ x: 920 + geser, y: vertical ? 445 : 430, r: (vertical ? 205 : 295) * skala, alas: vertical ? 760 : 800, pr: vertical ? 280 : 520 });
/** peta tetap: jantung terbelah di atas alas bercahaya (jangkar visual) */
export const Aula: React.FC<PropAula> = ({ t, cam, vertical, nyala = 0.9, peras, titik = 1, dingin = 0, tebal = 0, geser = 0, skala = 1, children, depan }) => {
  const S: V2 = [960, 900];
  const { x, y, r, alas, pr } = posAula(vertical, geser, skala);
  return (
    <Palet p={LANGIT_PLUM}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.7} /></Lapis>
        <Lapis cam={cam} d={0.35}><Buram b={12} o={0.45}>{[150, 480, 1430, 1760].map((px, i) => <path key={i} d={`M${px - 44} -200L${px + 44} -200L${px + 70} 860L${px - 70} 860Z`} fill={i % 2 ? "#b46ae0" : "#e0809a"} opacity={0.3 + 0.08 * Math.sin(t + i)} />)}</Buram></Lapis>
        <Lapis cam={cam} d={1}>
          <Cahaya x={x} y={alas} r={pr * 1.7} c="#ffc23a" o={0.55} />
          <ellipse cx={x} cy={alas + 74} rx={pr} ry={pr * 0.18} fill="#200a3a" />
          <path d={`M${x - pr} ${alas}L${x - pr} ${alas + 74}A${pr} ${pr * 0.18} 0 0 0 ${x + pr} ${alas + 74}L${x + pr} ${alas}Z`} fill="#4a1a5a" />
          <path d={`M${x - pr} ${alas}L${x - pr} ${alas + 74}A${pr} ${pr * 0.18} 0 0 0 ${x - pr * 0.45} ${alas + 74 + pr * 0.16}L${x - pr * 0.45} ${alas + pr * 0.16}Z`} fill="#2e0e46" />
          <ellipse cx={x} cy={alas} rx={pr} ry={pr * 0.18} fill="#a8486a" />
          <ellipse cx={x} cy={alas - 3} rx={pr * 0.8} ry={pr * 0.13} fill="#f09a50" />
          <ellipse cx={x} cy={alas - 4} rx={pr * 0.55} ry={pr * 0.085} fill="#ffe0a0" />
          {[0, 1, 2].map((i) => { const u = (t * 0.35 + i / 3) % 1; return <ellipse key={i} cx={x} cy={alas - 2} rx={pr * (0.3 + u * 0.95)} ry={pr * (0.3 + u * 0.95) * 0.17} fill="none" stroke="#ffd27a" strokeWidth={5 * (1 - u)} opacity={0.55 * (1 - u)} />; })}
          <Buram b={14} o={0.55}><ellipse cx={x + 60} cy={alas - 2} rx={r * 0.62} ry={r * 0.07} fill="#8a2a30" /></Buram>
          <Cahaya x={x} y={y} r={r * 1.8} c="#ff6a6a" o={0.32} />
          <JantungBelah x={x} y={y + Math.sin(t * 1.2) * 6} r={r} t={t} nyala={nyala} peras={peras ?? denyut(t)} titik={titik} dingin={dingin} tebal={tebal} />
          {children}
        </Lapis>
        <Lapis cam={cam} d={1.15}>{Array.from({ length: 30 }, (_, i) => { const u = (R(i, 91) + t * (0.05 + R(i, 92) * 0.08)) % 1; return <circle key={i} cx={x + (R(i, 93) - 0.5) * pr * 2.3 + Math.sin(t + i) * 12} cy={alas + 20 - u * 640} r={2 + R(i, 94) * 5} fill="#ffe08a" opacity={Math.sin(Math.PI * u) * 0.75} />; })}</Lapis>
        <Lapis cam={cam} d={1.45}><Buram b={9}>{[[-60, -40, 330, 210], [1990, -30, 320, 230], [-90, 1110, 380, 220], [2000, 1100, 360, 240]].map(([a, b, c, d], i) => <path key={i} d={gp(vertical ? mix(a, 960, 0.58) : a, b, vertical ? c * 0.6 : c, d, 30 + i, 0.14, 10, t * 0.5)} fill="#14062a" />)}</Buram></Lapis>
        {depan}
        <Gelap S={S} o={0.55} />
      </Frame>
    </Palet>);
};

export const S36a: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("vessels"), 1.2);
  return <Aula t={t} cam={cam} vertical={vertical} nyala={seg(t, w - 0.4, w + 1.4)} />;
};

export const S36b: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const w = atau(word("pinches"), 1.4);
  const jepit = Math.min(1, seg(t, w - 0.2, w + 0.45, Easing.inOut(Easing.cubic)) * (1 - 0.12 * seg(t, w + 1.6, w + 2.2)));
  const S: V2 = [vertical ? 1100 : 1500, 200], L = 780, gap = mix(335, 250, jepit), cy = 530, xj = 940;
  return (
    <Palet p={LANGIT_OTOT}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.2}><Langit S={S} t={t} kuat={0.8} /></Lapis>
        <Lapis cam={cam} d={0.4}><LatarJauh S={S} t={t} a={-6} peras={jepit} /></Lapis>
        <Lapis cam={cam} d={0.65}><Butir S={S} n={26} seed={31} t={t} r={[2, 6]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Kapiler y={cy} x0={-300} x1={2220} h={200} S={S} t={t} jepit={jepit} xj={xj} lebarJepit={560} laju={130} />
          {[-1, 1].map((s) => <g key={s}>
            <Buram b={12} o={0.55}><ellipse cx={xj} cy={cy + s * (gap - 118)} rx={380} ry={30} fill="#1a0d3d" /></Buram>
            {[-1, 1].map((u) => <SelOtot key={u} x={xj + u * L * (1 - 0.14 * jepit * 0.85)} y={cy + s * gap} L={L} a={0} S={S} t={t} peras={jepit * 0.7} seed={55 + s * 5 + u} />)}
            <g transform={`translate(${xj} ${cy + s * gap}) scale(1 ${-s})`}><SelOtot x={0} y={0} L={L} a={0} S={[S[0] - xj, (S[1] - cy - s * gap) * -s]} t={t} peras={jepit} rim={s > 0} seed={70 + s} /></g>
          </g>)}
          {jepit > 0.3 && [-1, 1].map((s) => [-150, 0, 150].map((o) => <path key={`${s}${o}`} d={`M${xj + o - 30} ${cy + s * 58}L${xj + o} ${cy + s * 34}L${xj + o + 30} ${cy + s * 58}L${xj + o} ${cy + s * 48}Z`} fill="#ffe24a" opacity={(jepit - 0.3) * 1.2 * (0.7 + 0.3 * Math.sin(t * 6))} />))}
        </Lapis>
        <Lapis cam={cam} d={1.3}><Debu t={t} x={S[0]} y={S[1]} n={16} arah={150} sebar={50} warna="#ffd890" /></Lapis>
        <Lapis cam={cam} d={1.45}><BingkaiSel t={t} a={0} vertical={vertical} /></Lapis>
        <Gelap S={S} o={0.55} />
      </Frame>
    </Palet>);
};

/* ---------------- s46 ---------------- */
export type PropPerahu = { t: number; fase: number; x: number; y: number; skala?: number; bahu?: boolean; sip?: number; teguk?: number; rimTampak?: boolean; haluan?: number };
/** perahu ramping delapan pendayung berjaket koral; (x,y) tengah lambung. Metafora regu (C02, C21). */
export const Perahu: React.FC<PropPerahu> = ({ t, fase, x: px, y: py, skala = 1, bahu = false, sip = -1, teguk = 0, haluan = 0 }) => {
  const ayun = Math.sin(fase), celup = Math.max(0, Math.cos(fase)), condong = ayun * 11;
  return (
    <g transform={`translate(${f(px)} ${f(py)}) scale(${skala}) rotate(-3)`}>
            {/* bayangan dan riak perahu */}
            <Buram b={9} o={0.65}><ellipse cx={10} cy={62} rx={650} ry={22} fill="#081028" /></Buram>
            {[0, 1, 2].map((i) => <path key={i} d={`M${-600 - i * 120} ${46 + i * 9}Q${-760 - i * 130} ${58 + i * 14} ${-900 - i * 150} ${52 + i * 26}`} stroke="#a8d8f0" strokeWidth={6 - i} fill="none" strokeLinecap="round" opacity={0.55 - i * 0.14} />)}
            {/* dayung sisi jauh */}
            {Array.from({ length: 8 }, (_, i) => { const x = -470 + i * 128, ux = x - 30 - ayun * 62; return <path key={i} d={`M${x} -44L${f(ux)} ${f(-64 - (1 - celup) * 22)}`} stroke="#7a4a5a" strokeWidth={7} strokeLinecap="round" />; })}
            {/* delapan pendayung berjaket koral, tanpa wajah */}
            {Array.from({ length: 8 }, (_, i) => { const x = -490 + i * 128, rim = i === 4, minum = i === sip ? teguk : 0;
              return <g key={i} transform={`translate(${x} 0) rotate(${f(condong)})`}>
                {rim && <Cahaya x={0} y={-78} r={132} c={RIM} o={0.6} />}
                <path d="M-30 0C-34 -52 -24 -96 2 -100C28 -96 34 -50 28 0Z" fill={rim ? "#f2647a" : "#d8486a"} />
                <path d="M-30 0C-34 -52 -24 -96 2 -100C-10 -70 -12 -36 -8 0Z" fill="#8e2a56" />
                <path d="M6 -98C26 -92 32 -56 28 -10C22 -48 18 -76 6 -98Z" fill={rim ? RIM : "#ffc878"} />
                <path d="M-14 -6C6 -30 34 -42 52 -26L48 -6Z" fill="#3a1438" />
                <circle cx={4} cy={-122 - R(i, 7) * 6} r={21 + R(i, 8) * 3} fill="#5a2a40" />
                <path d={sabit(4, -122, 21, 21, -80, 40, 0.14)} fill={rim ? RIM : "#ffc878"} />
                <path d={`M6 -76Q22 -42 ${f(52 - ayun * 6)} -44`} stroke={rim ? "#ff8a90" : "#e8607a"} strokeWidth={15} fill="none" strokeLinecap="round" /><circle cx={52 - ayun * 6} cy={-44} r={8} fill="#7a3a48" />
                {rim && <path d="M-27 -4C-32 -52 -22 -96 2 -103" stroke={RIM} strokeWidth={7} fill="none" strokeLinecap="round" />}
                {bahu && i < 7 && <path d="M12 -84Q58 -104 104 -78" stroke={rim ? "#ff8a90" : "#e8607a"} strokeWidth={13} fill="none" strokeLinecap="round" />}
                {minum > 0 && <g transform={`translate(${f(46 - minum * 24)} ${f(-50 - minum * 66)}) rotate(${f(-55 * minum)})`}><rect x={-10} y={-18} width={20} height={36} rx={7} fill="#c8fff4" /><rect x={-5} y={-28} width={10} height={12} rx={4} fill="#13897f" /></g>}
              </g>; })}
            {/* pantulan lambung dan jaket di air */}
            <g opacity={0.5}>
              <path d="M-620 56C-380 74 320 74 640 42C560 86 300 100 0 102C-320 102 -520 94 -620 56Z" fill="#5a2a62" />
              {Array.from({ length: 8 }, (_, i) => [0, 1, 2, 3].map((j) => <rect key={`${i}.${j}`} x={-514 + i * 128 + Math.sin(t * 2.4 + j * 1.9 + i) * 9 + j * 3} y={104 + j * 24} width={48 - j * 9} height={9} rx={4.5} fill={i === 4 ? RIM : "#e8668a"} opacity={0.95 - j * 0.22} />))}
            </g>
            {/* lambung panjang ramping */}
            <path d="M-660 -26C-380 -6 340 -8 700 -34C640 14 500 46 300 52C0 60 -300 56 -470 44C-570 32 -630 6 -660 -26Z" fill="#3a1030" />
            <path d="M-660 -26C-380 -6 340 -8 700 -34C670 -8 610 12 520 22C200 38 -300 36 -570 16C-620 6 -650 -10 -660 -26Z" fill="#a8466a" />
            <path d="M-640 -22C-380 -2 340 -4 686 -30C400 8 -300 14 -640 -22Z" fill="#ffd098" />
            {[8, 22, 36].map((o, k) => <path key={k} d={`M${-600 + k * 24} ${-14 + o * 0.7}C-300 ${-4 + o * 0.6} 300 ${-6 + o * 0.55} ${640 - k * 36} ${-24 + o * 0.5}`} stroke="#5a2040" strokeWidth={3.5} fill="none" opacity={0.55} />)}
            {[-540, -300, -60, 180, 420].map((x) => <rect key={x} x={x} y={-6} width={6} height={44} rx={3} fill="#5a2040" opacity={0.4} />)}
            <path d="M-640 24C-560 34 -480 42 -420 46L-460 34Z" fill="#fff4e8" opacity={0.8} />
            {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={690 + i * 40} cy={46 + i * 6} rx={40 - i * 6} ry={6} fill="#e8f6ff" opacity={0.7 - i * 0.15} />)}
            {/* dayung sisi dekat: serempak */}
            {Array.from({ length: 8 }, (_, i) => { const x = -462 + i * 128, ux = x - 40 - ayun * 108, uy = 78 + celup * 26 - (1 - celup) * 34;
              return <g key={i}><path d={`M${f(x + ayun * 14)} -42L${f(ux)} ${f(uy)}`} stroke="#ffe0b0" strokeWidth={8} strokeLinecap="round" />
                <g transform={`translate(${f(ux)} ${f(uy)}) rotate(${f(38 + ayun * 14)})`}><ellipse cx={0} cy={14} rx={10} ry={30} fill="#e8566e" /><ellipse cx={-3} cy={10} rx={4} ry={22} fill="#ffb3b8" /></g>
                {celup > 0.55 && <ellipse cx={ux - 14} cy={uy + 34} rx={24 + celup * 22} ry={6} fill="#c8e8ff" opacity={(celup - 0.55) * 1.7} />}
              </g>; })}
      {haluan > 0 && <g opacity={haluan}><Cahaya x={612} y={-40} r={120} c={RIM} o={0.9} /><rect x={590} y={-36} width={46} height={10} rx={4} fill="#fff0a0" /></g>}
    </g>);
};

export type PropLaut = { t: number; cam: any; vertical: boolean; sx?: number; fajar?: number; dermaga?: number; children?: React.ReactNode };
/** dunia metafora: sungai lebar senja sampai fajar, dermaga kosong di pantai jauh */
export const Laut: React.FC<PropLaut> = ({ t, cam, vertical, sx: sx0, dermaga = 1680, children }) => {
  const hz = 500, sx = sx0 ?? (vertical ? 1010 : 760), S: V2 = [sx, hz - 10];
  const air = (y: number, seed: number, c: string, o: number) => <g>{Array.from({ length: 22 }, (_, i) => { const x = ((R(seed + i, 2) * 2600 - t * (14 + (y - hz) * 0.08)) % 2600 + 2600) % 2600 - 340, yy = y + R(seed + i, 3) * 60, l = 40 + R(seed + i, 4) * (y - hz) * 0.7; return <path key={i} d={`M${f(x)} ${f(yy)}Q${f(x + l / 2)} ${f(yy - 5)} ${f(x + l)} ${f(yy)}Q${f(x + l / 2)} ${f(yy + 3)} ${f(x)} ${f(yy)}Z`} fill={c} opacity={o} />; })}</g>;
  return (
    <Palet p={{ stops: ["#fffbe0", "#ffd878", "#f09060", "#8a4a7a", "#3a3a78", "#1c2458", "#0a1030"], sinar: "#ffe0a0", gelap: ["#101a48", "#0c123a", "#060820"] }}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.1}><Langit S={S} t={t} kuat={0.9} /><circle cx={S[0]} cy={S[1] + 6} r={74} fill="#fff4c8" /></Lapis>
        <Lapis cam={cam} d={0.18}>
          {[[200, 250, 200], [1230, 180, 260], [1760, 320, 170], [760, 120, 130]].map(([x, y, w], i) => <g key={i} transform={`translate(${f(x + t * 5)} ${y})`} opacity={0.85}><path d={`M${-w} 20C${-w * 0.6} -30 ${-w * 0.25} -6 0 -26C${w * 0.3} -48 ${w * 0.62} -8 ${w} 20Z`} fill="#4a3a72" /><path d={`M${-w} 20C${-w * 0.4} 6 ${w * 0.4} 6 ${w} 20C${w * 0.4} 34 ${-w * 0.4} 34 ${-w} 20Z`} fill="#f0a078" /></g>)}
          {[[1180, 300], [1250, 330], [1120, 342]].map(([x, y], i) => { const k = Math.sin(t * 5 + i * 2) * 9; return <path key={i} d={`M${x - 24 + t * 18} ${y - k}Q${x - 10 + t * 18} ${y - 4} ${x + t * 18} ${y + 3}Q${x + 10 + t * 18} ${y - 4} ${x + 24 + t * 18} ${y - k}Q${x + 10 + t * 18} ${y + 2} ${x + t * 18} ${y + 9}Q${x - 10 + t * 18} ${y + 2} ${x - 24 + t * 18} ${y - k}Z`} fill="#1c1a44" />; })}
        </Lapis>
        <Lapis cam={cam} d={0.3}>
          <path d={`M-400 ${hz}C-100 ${hz - 120} 140 ${hz - 40} 360 ${hz - 74}C520 ${hz - 96} 620 ${hz - 6} 760 ${hz}Z`} fill="#4a3a6e" />
          <path d={`M980 ${hz}C1150 ${hz - 30} 1290 ${hz - 110} 1480 ${hz - 86}C1660 ${hz - 150} 1900 ${hz - 90} 2320 ${hz - 130}L2320 ${hz}Z`} fill="#342a60" />
        </Lapis>
        <Lapis cam={cam} d={0.45}>
          <rect x={-600} y={hz} width={3200} height={900} fill="#1f3a6a" />
          <path d={`M-600 ${hz}H2600V${hz + 70}C1700 ${hz + 96} 700 ${hz + 52} -600 ${hz + 84}Z`} fill="#8a5a86" />
          <path d={`M-600 ${hz}H2600V${hz + 24}C1700 ${hz + 34} 700 ${hz + 16} -600 ${hz + 28}Z`} fill="#e08a78" />
          <path d={`M-600 ${hz + 330}C300 ${hz + 280} 1200 ${hz + 380} 2600 ${hz + 300}V1500H-600Z`} fill="#142a56" />
          {/* kilau matahari di air */}
          {Array.from({ length: 28 }, (_, i) => { const y = hz + 8 + i * 15, w = (60 + R(i, 5) * 90) * (1 - i / 40) * (0.75 + 0.25 * Math.sin(t * 3 + i * 1.7)); return <rect key={i} x={sx - w / 2 + Math.sin(t * 1.4 + i) * 14} y={y} width={w} height={5} rx={2.5} fill="#ffe0a0" opacity={0.9 - i * 0.026} />; })}
          {air(hz + 40, 100, "#e8a890", 0.45)}{air(hz + 150, 200, "#5a8ab8", 0.55)}{air(hz + 250, 250, "#c87aa0", 0.35)}{air(hz + 330, 300, "#5a9ad0", 0.6)}{air(hz + 450, 350, "#3e7ab0", 0.55)}
          {/* dermaga kosong berlentera, jauh */}
          <g transform={`translate(${vertical ? 1170 : dermaga} ${hz + 22}) scale(${vertical ? 0.7 : 1})`}>
            <rect x={-130} y={-4} width={250} height={13} rx={3} fill="#1c1030" />
            {[-118, -64, -8, 48, 104].map((x) => <rect key={x} x={x} y={4} width={8} height={30} fill="#1c1030" />)}
            {[-100, 80].map((x) => <g key={x}><rect x={x} y={-52} width={6} height={52} fill="#1c1030" /><Cahaya x={x + 3 + Math.sin(t * 2 + x) * 3} y={-54} r={52} c="#ffc23a" o={0.9} /><rect x={x - 4 + Math.sin(t * 2 + x) * 3} y={-62} width={14} height={16} rx={4} fill="#ffe8a0" /></g>)}
          </g>
          {[[300, hz + 90], [1400, hz + 130]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 4})`}><path d="M-13 0C-13 -26 13 -26 13 0Z" fill="#e8566e" /><rect x={-15} y={-2} width={30} height={6} rx={3} fill="#fff0dc" /><ellipse cx={0} cy={8} rx={30} ry={4} fill="#a8d8f0" opacity={0.5} /></g>)}
        </Lapis>
        <Lapis cam={cam} d={1}>{children}</Lapis>
        <Lapis cam={cam} d={1.35}>{air(900, 400, "#c8e8ff", 0.45)}{air(960, 450, "#ffd8b8", 0.5)}
          <Buram b={7}><path d={`M-400 ${1010 + Math.sin(t * 1.7) * 10}C-120 930 180 1060 520 1010C840 962 1100 1080 1440 1030C1760 984 2000 1060 2320 980V1300H-400Z`} fill="#0a1638" /></Buram>
        </Lapis>
        <Gelap S={S} o={0.45} />
      </Frame>
    </Palet>);
};

/** metafora: perahu dayung saat fajar, regu yang sama sejak awal, jauh dari dermaga mana pun */
export const S46: React.FC = () => {
  const { t, vertical, cam } = useShot();
  const fase = t * 2.6;
  return <Laut t={t} cam={cam} vertical={vertical}><Perahu t={t} fase={fase} x={960 + t * 14} y={(vertical ? 610 : 640) + Math.sin(fase + 1) * 3} skala={(vertical ? 0.62 : 1) * 1.08} /></Laut>;
};

export { OTOT, pudar };

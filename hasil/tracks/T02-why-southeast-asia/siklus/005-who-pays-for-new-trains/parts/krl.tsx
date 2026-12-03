// KRL baru INKA, ilustrasi disederhanakan (C45, C46, C49): muka bingkai oranye-merah, pita hitam, panel merah bertitik,
// bilah lampu, penyapu rintangan, sisi perak, pantograf. Tanpa logo, nomor, atau tulisan. Empat pintu per sisi adalah penyederhanaan (C47 belum).
import React from "react";
import { Shade, rr, type Tones, type V2 } from "@r3/art";
import { Glow, R } from "@r3/kit";
import { VP } from "./station";

const L: V2 = [0.82, -0.57];
const STEEL: Tones = ["#5b6280", "#8d96ac", "#cfd6df", "#fff6ec"];
const RED: Tones = ["#6e1420", "#9c2126", "#dc4430", "#ff9a6a"];
const DARK: Tones = ["#0c0a1c", "#17132e", "#262248", "#6a5a8a"];
const CX = 1245, BASE = 838; // posisi muka kereta saat k = 1

/** Sisi badan dalam perspektif: u 0 = sambungan dengan muka, makin besar makin jauh. */
const side = (u: number, v: number) => { const x0 = CX - 205, y0 = BASE + v; const k = 1 / (1 + u * 0.9); return [VP[0] + (x0 - VP[0]) * k, VP[1] + (y0 - VP[1]) * k] as const; };
const band = (u0: number, u1: number, v0: number, v1: number) => { const p = [side(u0, v0), side(u1, v0), side(u1, v1), side(u0, v1)]; return `M${p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join("L")}Z`; };

const Side: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[3, 2, 1, 0].map((c) => {
      const a = c * 2.1, b = a + 2.0;
      return (
        <g key={c}>
          <path d={band(a, b, -74, -34)} fill="#1b1534" />
          {[0.16, 0.74].map((f) => { const u = a + 2 * f; return <g key={f}>{[0, 0.17].map((d) => { const [x, y] = side(u + d, -40); const r = 34 / (1 + (u + d) * 0.9); return <g key={d}><circle cx={x} cy={y} r={r} fill="#0f0a20" /><circle cx={x} cy={y} r={r * 0.45} fill="#7a6e98" /></g>; })}</g>; })}
          <path d={band(a, b, -520, -70)} fill={c % 2 ? "#9aa2ba" : "#b7bfd0"} />
          <path d={band(a, b, -520, -478)} fill="#6f7794" />
          <path d={band(a, b, -472, -446)} fill="#dc4430" />
          <path d={band(a, b, -150, -118)} fill="#b52a25" />
          <path d={band(a, b, -112, -100)} fill="#f4f1f4" opacity={0.7} />
          {Array.from({ length: 4 }, (_, i) => { const u = a + 0.1 + i * 0.48; return <g key={i}><path d={band(u, u + 0.2, -420, -92)} fill="#7e87a4" /><path d={band(u + 0.025, u + 0.093, -400, -270)} fill="#2c2750" /><path d={band(u + 0.107, u + 0.175, -400, -270)} fill="#2c2750" />{i < 4 && <><path d={band(u + 0.24, u + 0.43, -396, -264)} fill="#2c2750" /><path d={band(u + 0.25, u + 0.3, -392, -300)} fill="#ffcf9a" opacity={0.55 + 0.25 * R(c * 10 + i, 3)} /></>}</g>; })}
          <path d={band(a, b, -250, -238)} fill="#e7ecf4" />
          {/* baja nirkarat: pita rusuk, pantulan langit dan peron, paku keling */}
          {[-232, -214, -196, -178].map((v) => <path key={v} d={band(a, b, v, v + 4)} fill="#7d86a2" opacity={0.75} />)}
          <path d={band(a, b, -446, -422)} fill="#f3a15f" opacity={0.28} />
          <path d={band(a, b, -96, -78)} fill="#c9855f" opacity={0.5} />
          <path d={`M${side(a + 0.3, -516).join(" ")}L${side(a + 0.62, -516).join(" ")}L${side(a + 0.3, -82).join(" ")}L${side(a + 0.08, -82).join(" ")}Z`} fill="#ffffff" opacity={0.16} />
          {Array.from({ length: 9 }, (_, i) => { const [x, y] = side(a + 0.1 + i * 0.22, -466); return <circle key={i} cx={x} cy={y} r={3 / (1 + (a + i * 0.22) * 0.9)} fill="#5b6280" />; })}
          <path d={band(a + 0.35, a + 0.95, -556, -520)} fill="#58607c" /><path d={band(a + 1.25, a + 1.7, -552, -520)} fill="#58607c" />
        </g>
      );
    })}
    {/* pantograf pada kereta pertama */}
    {(() => { const a = side(0.5, -556), m = side(0.9, -650), b = side(1.15, -556), top = side(0.7, -704); return <g stroke="#241345" strokeWidth={6} fill="none" strokeLinecap="round"><path d={`M${a[0]} ${a[1]}L${m[0]} ${m[1]}L${top[0]} ${top[1] + Math.sin(t * 6) * 1.5}M${b[0]} ${b[1]}L${m[0]} ${m[1]}`} /><path d={`M${top[0] - 34} ${top[1] + 6}L${top[0] + 30} ${top[1] - 6}`} /></g>; })()}
  </g>
);

const Front: React.FC<{ t: number; glow: number }> = ({ t, glow }) => (
  <g transform={`translate(${CX} ${BASE})`}>
    {/* badan perak */}
    <Shade d={rr(-215, -535, 430, 470, 82, 22)} tones={STEEL} L={L} s={[8, 24, 12]} />
    {/* sambungan panel dan paku keling baja */}
    <path d="M-206 -440V-96M206 -440V-96" stroke="#7d86a2" strokeWidth={4} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={i % 2 ? 205 : -205} cy={-420 + Math.floor(i / 2) * 50} r={3.4} fill="#59617e" />)}
    {/* bingkai muka oranye-merah */}
    <Shade d={rr(-196, -520, 392, 418, 66, 30)} tones={RED} L={L} s={[6, 18, 10]} />
    {/* pita atas hitam: papan tujuan kosong dan dua gugus lampu */}
    <Shade d={rr(-174, -502, 348, 74, 44, 12)} tones={DARK} L={L} s={[3, 9, 5]} />
    <path d={rr(-66, -486, 132, 36, 8)} fill="#07050f" />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-54 + (i % 11) * 10.8} cy={-476 + Math.floor(i / 11) * 15} r={2.6} fill="#ffab3d" opacity={0.35 + 0.6 * R(i, 8)} />)}
    {[-128, 128].map((x) => <g key={x}><Glow x={x} y={-465} r={70} color="#ffe8b0" p={glow} /><circle cx={x - 15} cy={-465} r={13} fill="#fff6da" /><circle cx={x + 16} cy={-465} r={10} fill="#ffd98a" /></g>)}
    {/* kaca depan tiga bidang */}
    <Shade d={rr(-172, -420, 344, 174, 18)} tones={["#0d1030", "#171d48", "#2a3566", "#6f7cb4"]} L={L} s={[4, 14, 8]}>
      <path d="M-170 -250L-40 -420H34L-104 -250Z" fill="#8f9ad0" opacity={0.28} />
      <path d="M20 -250L128 -420H146L46 -250Z" fill="#ffd0a0" opacity={0.3} />
      <path d="M-172 -300Q0 -272 172 -308V-246H-172Z" fill="#101438" opacity={0.7} />
    </Shade>
    {[-68, 66].map((x) => <path key={x} d={`M${x} -420V-246`} stroke="#141030" strokeWidth={11} />)}
    <path d="M-122 -250L-52 -318M-140 -262L-104 -300M98 -250L40 -306" stroke="#0a0818" strokeWidth={6} strokeLinecap="round" />
    <path d="M-160 -396Q-158 -410 -142 -412" stroke="#dfe6ff" strokeWidth={6} fill="none" strokeLinecap="round" />
    {/* panel merah berpola titik, bilah lampu, lampu bulat */}
    <path d={rr(-182, -238, 364, 128, 14, 34)} fill="#b52a25" />
    {Array.from({ length: 168 }, (_, i) => { const c = i % 28, r = Math.floor(i / 28); return <circle key={i} cx={-170 + c * 12.6 + (r % 2) * 6} cy={-228 + r * 12} r={Math.max(0.8, 5.6 - r * 0.95)} fill="#2a0c20" />; })}
    <path d={rr(-104, -178, 208, 20, 10)} fill="#fff8ec" /><path d={rr(-120, -190, 240, 44, 22)} fill="#fff2d0" opacity={0.28 * glow} />
    {[-146, 146].map((x) => <g key={x}><Glow x={x} y={-168} r={66} color="#fff0c0" p={glow} /><circle cx={x} cy={-168} r={19} fill="#241238" /><circle cx={x} cy={-168} r={13} fill="#fff4d2" /><circle cx={x + 4} cy={-172} r={4} fill="#fff" /></g>)}
    <path d="M-190 -446Q-188 -508 -132 -516" stroke="#ffb890" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M205 -440V-190" stroke="#ffd9a6" strokeWidth={7} strokeLinecap="round" strokeDasharray="120 26 60" />
    {/* cat mengilap: pantulan langit di bingkai, debu jalan di bawah */}
    <path d="M-182 -300Q-186 -470 -150 -508" stroke="#ffd4c4" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="90 20 30" opacity={0.85} />
    <path d="M130 -112L178 -232H190L146 -112Z" fill="#ffffff" opacity={0.2} />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-180 + R(i, 61) * 360} cy={-20 + R(i, 62) * 36} r={1.5 + R(i, 63) * 2.6} fill="#8a4a38" opacity={0.7} />)}
    {/* bilah perak berkisi */}
    <Shade d={rr(-206, -108, 412, 44, 10)} tones={STEEL} L={L} s={[3, 9, 6]} />
    {[-150, -38, 112].map((x, i) => <g key={x}>{Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${x} ${-98 + k * 8}h${i === 1 ? 78 : 46}`} stroke="#59617e" strokeWidth={4} strokeLinecap="round" />)}</g>)}
    {/* perangkai dan kabel */}
    <Shade d={rr(-112, -70, 224, 54, 8)} tones={DARK} L={L} s={[3, 9, 5]} />
    <Shade d={rr(-34, -60, 68, 46, 14)} tones={["#1a1630", "#2e2848", "#4a4468", "#a89cc0"]} L={L} />
    <path d="M-92 -62Q-96 -12 -52 -26M92 -62Q96 -12 52 -26M-66 -62Q-62 -34 -40 -38M66 -62Q62 -34 40 -38" stroke="#0a0714" strokeWidth={9} fill="none" strokeLinecap="round" />
    {/* penyapu rintangan */}
    <Shade d="M-204 -64H-116L-92 -24H92L116 -64H204L182 26Q0 50 -182 26Z" tones={["#7a1c18", "#b8331f", "#f0602c", "#ffb070"]} L={L} s={[5, 15, 8]} />
    {[-168, -132, -76, -28, 28, 76, 132, 168].map((x, i) => <circle key={x} cx={x} cy={i < 2 || i > 5 ? -6 : 14} r={5} fill="#6a1a1c" />)}
    {/* spion */}
    {[-236, 236].map((x) => <g key={x}><path d={`M${x * 0.9} -384Q${x} -400 ${x} -380`} stroke="#2b1b4c" strokeWidth={7} fill="none" /><path d={rr(x - 11, -382, 22, 52, 9)} fill="#2b1b4c" /></g>)}
    <path d="M0 -535V-556M-120 -535V-548H-60V-535" stroke="#4a4468" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9 + 0.1 * Math.sin(t)} />
  </g>
);

/** Rangkaian penuh; k = jarak (0 jauh di titik hilang, 1 posisi akhir). */
export const Train: React.FC<{ k: number; t: number; glow: number }> = ({ k, t, glow }) => (
  <g transform={`translate(${VP[0]} ${VP[1]}) scale(${k}) translate(${-VP[0]} ${-VP[1] + Math.sin(t * 17) * 0.8})`}>
    <ellipse cx={CX - 40} cy={BASE + 24} rx={330} ry={34} fill="#180c30" opacity={0.55} />
    <Side t={t} />
    <Glow x={CX} y={BASE - 150} r={430} color="#ffd9a0" p={0.35 * glow} />
    <Front t={t} glow={glow} />
  </g>
);

/** Satu rangkaian sebagai satuan hitung: penuh (diterima) atau garis putus (belum). */
export const MiniSet: React.FC<{ x: number; y: number; s: number; off: number; t: number }> = ({ x, y, s, off, t }) => {
  const d = rr(-48, -66, 96, 108, 26, 12);
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 1.7) * 3}) scale(${s})`}>
      <g opacity={1 - off}>
        <Shade d={d} tones={STEEL} L={L} s={[3, 10, 6]} />
        <Shade d={rr(-40, -58, 80, 88, 18, 12)} tones={RED} L={L} s={[2, 7, 4]} />
        <path d={rr(-32, -50, 64, 18, 7)} fill="#17132e" /><path d={rr(-32, -28, 64, 30, 6)} fill="#2a3566" /><path d="M-28 0L-4 -26H8L-16 0Z" fill="#9aa6dc" opacity={0.4} />
        <path d={rr(-22, 9, 44, 7, 3.5)} fill="#fff8ec" />{[-30, 30].map((a) => <circle key={a} cx={a} cy={13} r={6} fill="#fff4d2" />)}
        <path d="M-42 42L-30 58H30L42 42Z" fill="#f0602c" />
      </g>
      {off > 0 && <g opacity={off}><path d={d} fill="#1f7f86" fillOpacity={0.16} stroke="#7fe0d6" strokeWidth={6} strokeDasharray="15 12" strokeLinecap="round" /><path d="M-30 56H30" stroke="#7fe0d6" strokeWidth={6} strokeDasharray="10 12" strokeLinecap="round" /></g>}
      <ellipse cx={0} cy={68} rx={54} ry={7} fill="#0f0826" opacity={0.5} />
    </g>
  );
};

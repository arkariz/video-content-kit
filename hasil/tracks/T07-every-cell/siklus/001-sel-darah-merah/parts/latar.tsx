// Lingkungan adegan T07 001. Tiap tempat dikenali dari ciri aslinya (STYLE.md T07, keterbacaan biologi).
// Dipakai lintas scene supaya subjek dan tempat konsisten. Semua gerak fungsi dari t.
import React from "react";
import { Frame, R, mix, seg } from "@r3";
import { V2 } from "@r3/art";
import { DARAH, Eritrosit, GADING, Pembuluh, SelMuda, SeratPulpa, TulangSpons } from "./biologi";
import { Hamparan, Keping, Limfosit, Megakariosit, PutihMuda } from "./penghuni";
import { Butir, Cahaya, Gelap, Langit, MakrofagKaya, Organ, W, Warna, pudar } from "./sinema";
import { bulat, gumpal, tirus } from "./dunia";
import { OrganBukit, kotak } from "./aset";

/** bingkai dan kamera: dorong atau geser pelan; z0→z1 sepanjang shot, berpusat di (cx, cy) */
export const Layar: React.FC<{ t: number; dur: number; z?: [number, number]; pan?: [number, number]; c?: [number, number]; children: React.ReactNode; v?: number }> = ({ t, dur, z = [1, 1.04], pan = [0, 0], c = [960, 540], children, v = 0.5 }) => {
  const p = seg(t, 0, dur + 0.6), k = mix(z[0], z[1], p);
  return <Frame vignette={v}><g transform={`translate(${c[0] + pan[0] * p} ${c[1] + pan[1] * p}) scale(${k}) translate(${-c[0]} ${-c[1]})`}>{children}</g></Frame>;
};

const tulang = pudar(GADING, "#5a2c78", 0.3), tulangJauh = pudar(GADING, "#6e2c66", 0.58);

/** sumsum merah: hamparan sel, kisi tulang spons, pembuluh berisi sel darah merah, tetangga (C13, C43, C56) */
export const Sumsum: React.FC<{ S: V2; t: number; kosong?: [number, number, number][]; pembuluh?: boolean; tetangga?: boolean; tulangDepan?: boolean; vertical?: boolean; children?: React.ReactNode }> = ({ S, t, kosong = [], pembuluh = true, tetangga = true, tulangDepan = true, vertical, children }) => (
  <g>
    <Langit S={S} t={t} kuat={0.65} />
    <Hamparan S={S} t={t} seed={5} n={vertical ? 70 : 150} box={vertical ? [640, -40, 640, 1160] : [-80, -60, 2080, 1200]} kosong={[[S[0], S[1], vertical ? 150 : 250], ...kosong]} k={0.46} r={vertical ? [15, 32] : [20, 46]} />
    <g opacity={0.82}>
      <TulangSpons p={[[-80, 210], [300, 360], [520, -20], [900, -90]]} w0={96} w1={50} S={S} seed={31} w={tulangJauh} pori={12} />
      <TulangSpons p={[[1140, -80], [1250, 180], [1560, 150], [1720, 420]]} w0={58} w1={80} S={S} seed={35} w={tulangJauh} pori={10} />
      <TulangSpons p={[[780, 1150], [960, 900], [1300, 900], [1700, 640]]} w0={70} w1={66} S={S} seed={37} w={tulangJauh} pori={11} />
    </g>
    <Cahaya x={S[0]} y={S[1]} r={vertical ? 230 : 420} c="#ffae2a" o={0.62} />
    <Cahaya x={S[0]} y={S[1]} r={vertical ? 90 : 160} c="#fff2c0" o={0.8} />
    <Gelap S={S} o={0.62} />
    {tulangDepan && (vertical
      ? <g><TulangSpons p={[[1110, -90], [1180, 120], [1320, 150], [1420, 430]]} w0={105} w1={100} S={S} w={tulang} seed={4} pori={14} /></g>
      : <g><TulangSpons p={[[1640, 110], [1600, 300], [1700, 430], [1860, 500]]} w0={66} w1={88} S={S} w={tulang} seed={14} pori={9} /><TulangSpons p={[[1370, -170], [1530, 190], [1850, 110], [2080, 560]]} w0={170} w1={190} S={S} w={tulang} seed={4} pori={22} /><TulangSpons p={[[1860, 330], [1770, 590], [1930, 800], [1800, 1180]]} w0={90} w1={150} S={S} w={tulang} seed={11} pori={14} /></g>)}
    {tetangga && !vertical && <g><Megakariosit x={1655} y={600} r={128} S={S} t={t} /><PutihMuda x={905} y={150} r={58} S={S} t={t} seed={61} k={0.36} /><PutihMuda x={1480} y={820} r={54} S={S} t={t} seed={71} k={0.3} /></g>}
    {tetangga && vertical && <Megakariosit x={1250} y={730} r={76} S={S} t={t} />}
    {pembuluh && <Pembuluh p={vertical ? [[560, 910], [800, 950], [960, 1110], [1420, 950]] : [[-190, 840], [330, 750], [760, 1150], [2100, 900]]} lebar={vertical ? 170 : 270} S={S} t={t} seed={7} n={vertical ? 5 : 10} />}
    {children}
    <Butir S={S} n={vertical ? 16 : 28} seed={5} t={t} r={[1.6, 4.5]} o={0.7} />
  </g>);

/** pulau sel: makrofag besar dikelilingi sel muda; kumpul 0..1 menggerakkan sel ke cincin, naik 0..1 memunculkan makrofag */
export const Pulau: React.FC<{ x: number; y: number; r: number; S: V2; t: number; kumpul?: number; naik?: number; tahap?: (i: number) => 0 | 1 | 2; rangkul?: number; n?: number }> = ({ x, y, r, S, t, kumpul = 1, naik = 1, tahap = (i) => ([0, 1, 2, 1, 0, 2][i % 6] as 0 | 1 | 2), rangkul = 1, n = 6 }) => {
  const sel = Array.from({ length: n }, (_, i) => { const a = -0.6 + (i / n) * 6.283, j = r * (1.95 + (1 - kumpul) * (1.6 + R(i, 3))); return [x + Math.cos(a) * j * 1.15, y + Math.sin(a) * j * 0.92, a] as const; });
  return (
    <g>
      {naik > 0 && <g transform={`translate(${x} ${y + (1 - naik) * r}) scale(${0.35 + naik * 0.65}) translate(${-x} ${-y})`} opacity={Math.min(1, naik * 1.4)}>
        <MakrofagKaya x={x} y={y} r={r} S={S} t={t} lengan={sel.map(([, , a]) => [(a * 180) / Math.PI + 14, 0.35 + rangkul * 0.85, 0.55] as [number, number, number])} />
      </g>}
      {sel.map(([px, py], i) => <SelMuda key={i} x={px} y={py} r={r * (tahap(i) === 0 ? 0.55 : tahap(i) === 1 ? 0.46 : 0.39)} tahap={tahap(i)} S={S} t={t} seed={i * 7 + 3} />)}
    </g>);
};

/** lorong pembuluh besar tampak samping; isi lain digambar pemanggil di atasnya (lumen kira-kira y 250..830) */
export const Lorong: React.FC<{ S: V2; t: number; arus?: number; children?: React.ReactNode; sel?: boolean; vertical?: boolean }> = ({ S, t, arus = 1, children, sel = true }) => (
  <g>
    <Langit S={S} t={t} kuat={0.5} />
    <Pembuluh p={[[-420, 140], [420, -10], [1300, 150], [2340, 20]]} lebar={150} S={S} t={t * 0.5} seed={91} n={7} sel={0.22} />
    <Pembuluh p={[[-300, 560], [480, 440], [1400, 660], [2220, 520]]} lebar={720} S={S} t={t * arus} seed={5} n={0} />
    {sel && Array.from({ length: 12 }, (_, i) => { const x = ((R(i, 3) * 2300 + t * arus * (70 + R(i, 4) * 90)) % 2300) - 190, y = 330 + R(i, 5) * 420 + Math.sin((x / 2300) * 6) * 40; return <Eritrosit key={i} x={x} y={y} r={26 + R(i, 6) * 30} tilt={0.15 + R(i, 7) * 0.65} rot={R(i, 8) * 140 - 70} S={S} w={pudar(DARAH, "#4a0a30", 0.5)} t={t} seed={i + 9} />; })}
    <Cahaya x={S[0]} y={S[1]} r={520} c="#ffae4a" o={0.42} />
    {children}
    <Butir S={S} n={20} seed={8} t={t * (1 + arus)} r={[1.6, 4]} o={0.6} />
  </g>);

/** bagian dalam sel yang dibelah: lengkung membran di tepi kiri, organel jauh sebagai siluet */
export const Dalam: React.FC<{ S: V2; t: number; w?: Warna; children?: React.ReactNode }> = ({ S, t, w = W.magenta, children }) => (
  <g>
    <Langit S={S} t={t} kuat={0.45} />
    <rect x={-400} y={-200} width={2720} height={1480} fill={w[0]} opacity={0.5} />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={gumpal(R(i, 3) * 2000 - 40 + Math.sin(t * 0.4 + i) * 12, R(i, 4) * 1120 - 30 + Math.cos(t * 0.33 + i) * 10, 30 + R(i, 5) * 70, 20 + R(i, 6) * 40, i + 3, 0.22, 8)} fill={i % 3 ? w[1] : "#3a1c70"} opacity={0.34} />)}
    <Cahaya x={S[0]} y={S[1]} r={560} c="#ff9a6a" o={0.4} />
    <Gelap S={S} o={0.75} />
    <Organ d="M-420 -300H230C40 -40 -40 260 -20 560C0 840 90 1080 300 1380H-420Z" x={-80} y={540} r={170} w={w} S={S}>
      {Array.from({ length: 26 }, (_, i) => { const q = i / 25, x = 190 - Math.sin(q * 3.14) * 215 + q * 60, y = -240 + q * 1560; return <g key={i}><circle cx={x - 46} cy={y} r={20} fill={w[2]} /><circle cx={x - 40} cy={y - 6} r={9} fill={w[3]} opacity={0.8} /></g>; })}
    </Organ>
    {children}
    <Butir S={S} n={26} seed={12} t={t * 0.5} r={[2, 5]} o={0.55} />
  </g>);

/** ruang gelap: jeda dramatis dengan satu berkas cahaya */
export const Sunyi: React.FC<{ S: V2; t: number; children?: React.ReactNode }> = ({ S, t, children }) => (
  <g>
    <rect x={-1200} y={-700} width={4320} height={2480} fill="#0a0524" />
    <Cahaya x={S[0]} y={S[1] + 60} r={900} c="#3c1a72" o={0.85} />
    <path d={`M${S[0] - 90} -300L${S[0] + 90} -300L${S[0] + 420} 1150L${S[0] - 420} 1150Z`} fill="#ffd27a" opacity={0.075} />
    <path d={`M${S[0] - 40} -300L${S[0] + 40} -300L${S[0] + 200} 1150L${S[0] - 200} 1150Z`} fill="#ffe4a8" opacity={0.07} />
    {children}
    <Butir S={S} n={30} seed={19} t={t * 0.4} r={[1.5, 4]} o={0.5} />
  </g>);

/** panggung di tepi jaringan: lantai bertebal, lengkung tulang jauh; untuk perbandingan dan dugaan */
export const Panggung: React.FC<{ S: V2; t: number; lantai?: number; children?: React.ReactNode }> = ({ S, t, lantai = 780, children }) => (
  <g>
    <Langit S={S} t={t} kuat={0.55} />
    <g opacity={0.7}>
      <TulangSpons p={[[-100, 560], [80, 120], [520, -60], [900, -110]]} w0={130} w1={70} S={S} seed={51} w={tulangJauh} pori={14} />
      <TulangSpons p={[[1050, -110], [1450, -40], [1900, 130], [2030, 600]]} w0={70} w1={130} S={S} seed={53} w={tulangJauh} pori={14} />
    </g>
    <Gelap S={S} o={0.65} />
    <Organ d={`M-420 ${lantai + 10}C200 ${lantai - 40} 700 ${lantai + 30} 1200 ${lantai - 6}S1960 ${lantai - 30} 2340 ${lantai + 16}V1400H-420Z`} x={960} y={lantai + 220} r={260} w={["#180a3c", "#2e1862", "#4e2e86", "#a87ac0"]} S={S}>
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={gumpal(R(i, 13) * 2100 - 90, lantai + 40 + R(i, 14) * 330, 14 + R(i, 15) * 40, 8 + R(i, 16) * 14, i, 0.3, 7)} fill="#180a3c" opacity={0.55} />)}
    </Organ>
    {children}
    <Butir S={S} n={22} seed={23} t={t * 0.6} r={[1.5, 4]} o={0.55} />
  </g>);

/** pulpa merah limpa tanpa dinding sinus: jala serat dan sel (C44, C57) */
export const Pulpa: React.FC<{ S: V2; t: number; lebar?: number; vertical?: boolean; children?: React.ReactNode; tetangga?: boolean }> = ({ S, t, lebar = 1060, vertical, children, tetangga = true }) => (
  <g>
    <Langit S={S} t={t} kuat={0.6} />
    <g opacity={0.9}>{Array.from({ length: vertical ? 20 : 42 }, (_, i) => { const x = (vertical ? 660 : -60) + R(i, 301) * (vertical ? 320 : lebar), y = -40 + R(i, 302) * 1160, r = 16 + R(i, 303) * 24;
      return i % 7 === 3 ? <Limfosit key={i} x={x} y={y} r={r * 0.9} S={S} t={t} seed={i + 5} k={0.66} /> : <Eritrosit key={i} x={x} y={y} r={r} tilt={0.15 + R(i, 304) * 0.65} rot={R(i, 305) * 360} S={S} w={pudar(DARAH, "#3a1458", 0.58 + R(i, 306) * 0.14)} t={t} seed={i + 40} />; })}</g>
    <g opacity={0.8}><SeratPulpa S={S} seed={7} vertical={vertical} /></g>
    <Cahaya x={S[0]} y={S[1]} r={vertical ? 300 : 600} c="#ffae2a" o={0.72} />
    <Gelap S={S} o={0.6} />
    {tetangga && !vertical && <g><Limfosit x={110} y={350} r={54} S={S} t={t} seed={91} k={0.26} /><Keping x={560} y={190} r={24} S={S} t={t} seed={7} /><Keping x={300} y={800} r={22} S={S} t={t} seed={21} /><Keping x={880} y={900} r={18} S={S} t={t} seed={33} /></g>}
    {children}
    <Butir S={S} n={vertical ? 16 : 28} seed={29} t={t} r={[1.6, 4.5]} o={0.7} />
  </g>);

/** dua bukit organ: limpa dan hati, dengan kisi tulang jauh sebagai tujuan (C27, C44, C47) */
export const Lembah: React.FC<{ S: V2; t: number; tegak?: boolean; children?: React.ReactNode }> = ({ S, t, tegak, children }) => (
  <g>
    <Langit S={S} t={t} kuat={0.6} />
    <TulangSpons p={[[1500, -100], [1560, 180], [1800, 230], [2060, 480]]} w0={130} w1={150} S={S} seed={61} w={tulang} pori={18} />
    <TulangSpons p={[[1700, 30], [1870, 90], [1940, 210], [2080, 250]]} w0={70} w1={90} S={S} seed={63} w={tulang} pori={8} />
    <Gelap S={S} o={0.6} />
    <Organ d="M-420 760C100 650 640 820 1060 760S1860 690 2340 800V1400H-420Z" x={960} y={980} r={260} w={["#230a34", "#42154e", "#6c2a6a", "#e08a8a"]} S={S} />
    <Pembuluh p={[[-180, 900], [500, 780], [1250, 1040], [2100, 520]]} lebar={110} S={S} t={t} seed={65} n={9} sel={0.22} />
    <OrganBukit x={tegak ? 850 : 430} y={tegak ? 590 : 640} s={tegak ? 0.46 : 0.95} jenis="limpa" S={S} t={t} />
    <OrganBukit x={tegak ? 1070 : 1130} y={tegak ? 520 : 560} s={tegak ? 0.5 : 1.12} jenis="hati" S={S} t={t} />
    {children}
    <Butir S={S} n={24} seed={31} t={t} r={[1.6, 4]} o={0.6} />
  </g>);

/** teras senja berisi aneka sel berinti (C02, C03) */
export const Teras: React.FC<{ S: V2; t: number; children?: React.ReactNode }> = ({ S, t, children }) => (
  <g>
    <Langit S={S} t={t} kuat={0.6} />
    <Gelap S={S} o={0.55} />
    {[470, 660, 860].map((y, i) => <Organ key={i} d={`M-420 ${y}C240 ${y - 50 + i * 8} 760 ${y + 40} 1260 ${y - 14}S1980 ${y - 30} 2340 ${y + 20}V1400H-420Z`} x={960} y={y + 160} r={210} w={([["#26104c", "#3e1e6c", "#5e3488", "#c890b8"], ["#1e0c42", "#341a60", "#4e2c7a", "#b078b0"], ["#160834", "#26124e", "#3c2066", "#9c64a8"]] as Warna[])[i]} S={S} />)}
    {children}
    <Butir S={S} n={22} seed={41} t={t * 0.6} r={[1.5, 4]} o={0.55} />
  </g>);

/** potongan kulit berlapis dengan pembuluh kecil di bawahnya (teaser video berikutnya) */
export const Kulit: React.FC<{ S: V2; t: number; children?: React.ReactNode }> = ({ S, t, children }) => (
  <g>
    <Langit S={S} t={t} kuat={0.6} />
    <Organ d="M-420 360C100 320 520 400 960 350S1760 300 2340 370V1400H-420Z" x={960} y={700} r={150} w={["#8a3a52", "#c4687a", "#f0a498", "#ffe0c0"]} S={S} />
    <Organ d="M-420 470C160 440 600 520 1040 460S1820 420 2340 480V1400H-420Z" x={960} y={780} r={130} w={["#5c1c4a", "#92346a", "#c45882", "#ffb0a0"]} S={S}>
      {Array.from({ length: 70 }, (_, i) => <path key={i} d={gumpal(R(i, 23) * 2100 - 90, 520 + R(i, 24) * 520, 20 + R(i, 25) * 34, 10 + R(i, 26) * 18, i, 0.3, 7)} fill={i % 4 ? "#5c1c4a" : "#e0809a"} opacity={0.5} />)}
    </Organ>
    <Pembuluh p={[[-200, 900], [500, 780], [1300, 1010], [2100, 840]]} lebar={150} S={S} t={t} seed={77} n={9} />
    {children}
    <Butir S={S} n={18} seed={43} t={t * 0.5} r={[1.5, 4]} o={0.5} />
  </g>);

export { bulat, gumpal, kotak, tirus };

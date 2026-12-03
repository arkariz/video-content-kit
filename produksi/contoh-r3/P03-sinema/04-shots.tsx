// P03-sinema: demo mesin R3 gaya sinema (keputusan kreator 2026-12-03). Narasi dan audio dipinjam dari T07 001 (s01, s09, s10, s11);
// bagian gambar T07 dipakai ulang supaya perbandingan dengan master lama adil. Yang diperagakan:
// kamera berkunci (dolly, tarik mundur, geser), paralaks berlapis, bingkai depan gelap yang kabur, sinar besar, debu cahaya,
// kerumunan dengan arah masing-masing, callout lingkaran, akting tokoh (garis tergambar, napas, kedip, gestur),
// dan transisi halus baru (iris organik s01→s09, zoom tembus s09, potong keras berkesinambungan s09→s10→s11).
import React from "react";
import { Easing } from "remotion";
import { Akting, Bingkai, Callout, Debu, Frame, Kerumunan, Lapis, Orang, Pill, R, SinarBesar, defineShots, gumpalan, mix, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { Eritrosit, GADING, SelMuda, TulangSpons } from "../../../hasil/tracks/T07-every-cell/siklus/001-sel-darah-merah/parts/biologi";
import { MakrofagKaya, pudar } from "../../../hasil/tracks/T07-every-cell/siklus/001-sel-darah-merah/parts/sinema";
import { Sumsum } from "../../../hasil/tracks/T07-every-cell/siklus/001-sel-darah-merah/parts/latar";
import { TulangUtuh, kotak } from "../../../hasil/tracks/T07-every-cell/siklus/001-sel-darah-merah/parts/aset";

const kata = (w: (k: string, n?: number) => number, k: string, d: number) => { const v = w(k); return Number.isFinite(v) ? v : d; };
const GELAP_SUMSUM: [string, string, string] = ["#14031c", "#330a36", "#7a2456"];

/* ---------------- s01: satu orang di sore hari, oksigen masuk, callout sel tanpa inti ---------------- */
const S01: React.FC = () => {
  const { t, word, label, cam } = useShot();
  const ox = kata(word, "oxygen", 2), cells = kata(word, "cells", 3), mis = kata(word, "missing", 4.2);
  const S: V2 = [1650, 170];
  const manik = Array.from({ length: 16 }, (_, i) => { // oksigen dari udara menuju kepala (bukan dari matahari: hanya arah gerak udara)
    const u = (t * 0.32 + R(i, 1)) % 1, x = mix(1500 + R(i, 2) * 500, 860, u), y = mix(220 + R(i, 3) * 420, 420, u) + Math.sin(t * 2 + i) * 14;
    return <g key={i} opacity={Math.min(1, u * 5) * (1 - seg(u, 0.85, 1))}><circle cx={x} cy={y} r={20} fill="#c8f4ff" opacity={0.25} /><circle cx={x} cy={y} r={9} fill="#f4fdff" /></g>;
  });
  return (
    <Frame vignette={0.3}>
      <defs><linearGradient id="p3sore" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb04a" /><stop offset="0.5" stopColor="#ff6a55" /><stop offset="1" stopColor="#9a2c6a" /></linearGradient></defs>
      <Lapis cam={cam} d={0.25}>
        <rect x={-2000} y={-1500} width={6000} height={4000} fill="url(#p3sore)" />
        <SinarBesar x={S[0]} y={S[1]} rx={330} ry={290} t={t} rot={-24} />
        <Debu t={t} x={S[0]} y={S[1]} n={45} arah={165} sebar={70} jauh={1700} />
      </Lapis>
      <Lapis cam={cam} d={0.6}>
        <path d="M-1200 760Q-200 560 700 700T2400 640L3200 1600H-1200Z" fill="#d0507a" />
        <path d="M-1200 860Q300 700 1100 820T3100 780L3200 1600H-1200Z" fill="#a83a6e" />
      </Lapis>
      <Lapis cam={cam} d={1}>
        <path d="M-1400 900Q400 860 1200 900T3300 890L3300 1800H-1400Z" fill="#6a2160" />
        <Orang x={830} y={905} s={1.05} t={t} muncul={seg(t, 0, 1.2)} seed={4} lihat={mix(0.4, -0.2, seg(t, cells - 0.3, cells + 0.3))}
          aksi={[{ at: ox - 0.5, pose: "pinggang" }, { at: mis - 0.4, pose: "bahu" }]} ekspresi={t > mis ? "kaget" : "netral"} />
        {manik}
        <Callout p={seg(t, cells - 0.1, cells + 1.1)} titik={[905, 600]} pusat={[1380, 520]} r={200} warna="#ffcf4a" isi="#3a0614">
          {Array.from({ length: 6 }, (_, i) => { const x = ((t * 110 + i * 150) % 900) - 450, y = (i % 2 ? -70 : 60) + Math.sin(t + i) * 8;
            return <Eritrosit key={i} x={x} y={y} r={62} S={[260, -260]} tilt={0.15 + (i % 3) * 0.1} t={t} seed={i} />; })}
          <Eritrosit x={0} y={0} r={92} S={[260, -260]} tilt={0.05} t={t} seed={9} />
          {/* inti yang semestinya ada (sel buku pelajaran): hanya garis putus, tempatnya kosong */}
          <circle cx={0} cy={0} r={36 + Math.sin(t * 6) * 3} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="10 9" opacity={seg(t, mis - 0.3, mis + 0.2)} />
        </Callout>
      </Lapis>
      <Lapis cam={cam} d={1.18}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="daun" warna={["#2a0626", "#4a0f3a", "#7a2456"]} tebal={200} blur={7} seed={3} /></Lapis>
      {/* label di atas bingkai depan supaya tidak tertutup */}
      <Lapis cam={cam} d={1}>
        <Pill x={1240} y={300} text="OXYGEN" p={label("OXYGEN")} bg="#2c8c86" ptr="none" size={44} />
        <Pill x={1380} y={785} text="MISSING" p={label("MISSING")} bg="#d8322b" ptr="up" size={44} />
      </Lapis>
    </Frame>
  );
};

/* ---------------- s09: tulang utuh, kamera mendekat ke ujung yang terbuka, lalu menembus ke sumsum ---------------- */
const S09a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [260, 140];
  const crack = kata(word, "Crack", 4.4), lat = kata(word, "lattice", 6.5);
  return (
    <Frame vignette={0.45}>
      <defs><radialGradient id="p3malam" cx="0.25" cy="0.15" r="1.1"><stop offset="0" stopColor="#3a6aa8" /><stop offset="0.45" stopColor="#1e2c6a" /><stop offset="1" stopColor="#0a0a2a" /></radialGradient></defs>
      <Lapis cam={cam} d={0.2}>
        <rect x={-2000} y={-1500} width={6000} height={4000} fill="url(#p3malam)" />
        <SinarBesar x={S[0]} y={S[1]} rx={300} ry={250} t={t} rot={20} warna={["#f6fcff", "#a8ecff", "#3a7bd5"]} />
        <Debu t={t} x={S[0]} y={S[1]} n={40} arah={35} sebar={60} warna="#d8f4ff" />
      </Lapis>
      <Lapis cam={cam} d={1}>
        <ellipse cx={960} cy={1040} rx={330} ry={34} fill="#000" opacity={0.3} />
        <TulangUtuh x={960} y={600} s={0.9} S={S} buka={seg(t, crack - 0.2, lat)} />
      </Lapis>
      <Lapis cam={cam} d={1.25}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="sel" warna={["#070a22", "#141c4a", "#2e4a8a"]} tebal={200} blur={6} seed={8} /></Lapis>
    </Frame>
  );
};
const S09b: React.FC = () => {
  const { t, cam } = useShot(); const S: V2 = [860, 300];
  return (
    <Frame vignette={0.5}>
      <Lapis cam={cam} d={1}>
        <Sumsum S={S} t={t} kosong={[[900, 560, 260]]} tulangDepan>
          <SelMuda x={1130} y={430} r={92} tahap={0} S={S} t={t} seed={44} /><SelMuda x={1290} y={620} r={70} tahap={1} S={S} t={t} seed={46} /><SelMuda x={980} y={680} r={62} tahap={2} S={S} t={t} seed={48} />
          <TulangSpons p={[[-90, 640], [260, 560], [220, 120], [460, -90]]} w0={150} w1={120} S={S} seed={55} w={pudar(GADING, "#5a2c78", 0.3)} pori={18} />
        </Sumsum>
      </Lapis>
      <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah", "kanan"]} jenis="sel" warna={GELAP_SUMSUM} tebal={210} blur={8} seed={5} /></Lapis>
    </Frame>
  );
};

/* ---------------- s10: pembelahan dibangun bertahap, kamera ikut, callout inti besar ---------------- */
const S10: React.FC = () => {
  const { t, word, label, cam } = useShot(); const S: V2 = [960, 230];
  const d = kata(word, "dividing", 1.2), besar = kata(word, "large", 6), n = kata(word, "nucleus", 8);
  const pisah = seg(t, d - 0.2, d + 1.4), geser = seg(t, d + 1.6, d + 2.8), banding = seg(t, besar - 0.3, besar + 0.3);
  const bx = mix(620 + pisah * 190, 1000, geser), by = mix(520 + pisah * 70, 560, geser), br = mix(165, 235, geser);
  return (
    <Frame vignette={0.45}>
      <Lapis cam={cam} d={1}>
        <Sumsum S={S} t={t} kosong={[[560, 520, 330], [1100, 560, 360]]} tetangga={false}>
          <SelMuda x={mix(620, 470, seg(t, d, d + 1.4))} y={mix(520, 460, pisah)} r={mix(215, 165, pisah)} tahap={0} S={S} t={t} seed={12} />
          {pisah > 0.02 && <SelMuda x={bx} y={by} r={br} tahap={0} S={S} t={t} seed={19} />}
          {banding > 0 && <g opacity={banding}>
            <Eritrosit x={mix(1750, 1500, banding)} y={650} r={118} tilt={0.12} S={S} t={t} seed={3} />
            <path d={kotak(1382, 832, 236 * banding, 9, 4)} fill="#ffe24a" /><path d={kotak(765, 832, 470 * banding, 9, 4)} fill="#ffe24a" />
          </g>}
        </Sumsum>
        <Pill x={470} y={250} text="PARENT CELL" p={label("PARENT CELL")} bg="#e2573d" ptr="down" size={44} />
        <Pill x={1500} y={480} text="2X WIDER" p={label("2X WIDER") * (1 - seg(t, n - 0.4, n - 0.1))} bg="#3f7cac" ptr="down" size={44} />
        <Callout p={seg(t, n - 0.2, n + 1)} titik={[bx - 10, by + 10]} pusat={[1480, 250]} r={130} warna="#9a7cff" isi="#1c0e3a">
          <path d={gumpalan(0, 0, 92, 4, 9, 0.12, t)} fill="#4a2ab0" />
          <path d={gumpalan(-14, -12, 60, 6, 8, 0.15, t)} fill="#6a4ae0" />
          {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-60 + R(i, 2) * 90} ${-50 + R(i, 3) * 90}q${18 + R(i, 4) * 10} ${-20} ${30} ${4}t${26} ${-6}`} stroke="#b8a8ff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />)}
        </Callout>
        <Pill x={1480} y={440} text="BIG NUCLEUS" p={label("BIG NUCLEUS")} bg="#8b6bb1" ptr="up" size={44} />
      </Lapis>
      <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="sel" warna={GELAP_SUMSUM} tebal={200} blur={8} seed={11} /></Lapis>
    </Frame>
  );
};

/* ---------------- s11: kerumunan sel muda berenang ke cincin, makrofag naik, lalu lengan merangkul ---------------- */
const PX = 880, PY = 535, PR = 175, N = 6;
const cincin = (i: number): [number, number] => { const a = -0.6 + (i / N) * 6.283, j = PR * 1.95; return [PX + Math.cos(a) * j * 1.15, PY + Math.sin(a) * j * 0.92]; }; // sama dengan Pulau (latar.tsx)
const S11a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1360, 270];
  const g = kata(word, "gather", 1.2), m = kata(word, "macrophage", 6), naik = seg(t, g + 1.2, m + 0.2, Easing.out(Easing.cubic));
  const lengan = Array.from({ length: N }, (_, i) => [(-0.6 + (i / N) * 6.283) * 57.3 + 14, 0.35 + 0.25 * 0.85, 0.55] as [number, number, number]);
  return (
    <Frame vignette={0.45}>
      <Lapis cam={cam} d={1}>
        <Sumsum S={S} t={t} kosong={[[PX, PY, 520]]} tetangga={false}>
          {naik > 0 && <g transform={`translate(${PX} ${PY + (1 - naik) * PR}) scale(${0.35 + naik * 0.65}) translate(${-PX} ${-PY})`} opacity={Math.min(1, naik * 1.4)}>
            <Akting x={PX} y={PY} t={t} napasKuat={2}><g transform={`translate(${-PX} ${-PY})`}><MakrofagKaya x={PX} y={PY} r={PR} S={S} t={t} lengan={lengan} /></g></Akting>
          </g>}
          <Kerumunan t={t} n={N} area={[0, 0, 1920, 1080]} seed={4} goyang={50} tiba={[g - 0.8, 1.6, 2.4]} formasi={cincin}
            dari={(i) => [PX + Math.cos(i * 2.4 + 0.5) * (640 + R(i, 9) * 260), PY + Math.sin(i * 2.4 + 0.5) * (380 + R(i, 8) * 120)]}
            gambar={({ x, y, a, v, i }) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${1 + Math.min(0.12, v * 0.0007)} ${1 - Math.min(0.08, v * 0.0005)}) rotate(${-a}) translate(${-x} ${-y})`}>
              <SelMuda x={x} y={y} r={PR * 0.55} tahap={0} S={S} t={t} seed={i * 7 + 3} /></g>} />
        </Sumsum>
      </Lapis>
      <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah", "kanan"]} jenis="sel" warna={GELAP_SUMSUM} tebal={190} blur={8} seed={14} rapat={0.8} /></Lapis>
    </Frame>
  );
};
const S11b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1360, 260]; const a = kata(word, "arms", 1.2);
  const rangkul = mix(0.25, 1.05, seg(t, a - 0.4, a + 1, Easing.out(Easing.back(1.2))));
  const lengan = Array.from({ length: N }, (_, i) => [(-0.6 + (i / N) * 6.283) * 57.3 + 14, 0.35 + rangkul * 0.85, 0.55] as [number, number, number]);
  return (
    <Frame vignette={0.5}>
      <Lapis cam={cam} d={1}>
        <Sumsum S={S} t={t} kosong={[[PX, PY, 520]]} tetangga={false}>
          <Akting x={PX} y={PY} t={t} napasKuat={2}><g transform={`translate(${-PX} ${-PY})`}><MakrofagKaya x={PX} y={PY} r={PR} S={S} t={t} lengan={lengan} /></g></Akting>
          {Array.from({ length: N }, (_, i) => { const [x, y] = cincin(i); return <SelMuda key={i} x={x + Math.sin(t * 1.3 + i) * 4} y={y + Math.cos(t * 1.1 + i) * 4} r={PR * 0.55} tahap={0} S={S} t={t} seed={i * 7 + 3} />; })}
        </Sumsum>
      </Lapis>
      <Lapis cam={cam} d={1.35}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="sel" warna={GELAP_SUMSUM} tebal={210} blur={9} seed={21} /></Lapis>
    </Frame>
  );
};

export default defineShots({
  s01: [shot(S01, { labels: "own", paralaks: true, kamera: [{ at: 0, x: 840, y: 480, z: 2.3 }, { at: 2.4, x: 960, y: 540, z: 1, e: "halus" }, { at: "cells", z: 1 }, { at: "cells+1.2", x: 1080, y: 560, z: 1.2 }, { at: "akhir", x: 1100, y: 560, z: 1.24, e: "rata" }] }), null],
  s09: [
    shot(S09a, { paralaks: true, labels: { "SPONGY BONE": [1150, 250, "left"] }, from: [960, 540], kamera: [{ at: 0, x: 960, y: 560, z: 1 }, { at: "Crack", x: 960, y: 420, z: 1.35 }, { at: "lattice+0.6", x: 960, y: 330, z: 2.4 }, { at: "akhir", z: 2.7, e: "rata" }] }),
    null,
    shot(S09b, { paralaks: true, labels: { "RED MARROW": [960, 190, "none"] }, from: [960, 540], kamera: [{ at: 0, x: 900, y: 520, z: 1.45, r: -3 }, { at: "akhir", x: 880, y: 540, z: 1.06, r: 0 }] }),
  ],
  s10: [shot(S10, { labels: "own", paralaks: true, kamera: [{ at: 0, x: 620, y: 520, z: 1.55 }, { at: "dividing+1.6", x: 900, y: 540, z: 1.04 }, { at: "large", x: 1000, y: 540, z: 1.08 }, { at: "akhir", x: 1040, y: 520, z: 1.12 }] }), null],
  s11: [
    shot(S11a, { paralaks: true, labels: { MACROPHAGE: [880, 270, "none"] }, kamera: [{ at: 0, x: 960, y: 540, z: 1.02 }, { at: "macrophage", x: 880, y: 520, z: 1.22 }, { at: "akhir", z: 1.3, e: "rata" }] }),
    null,
    shot(S11b, { paralaks: true, kamera: [{ at: 0, x: 880, y: 535, z: 1.55 }, { at: "akhir", x: 900, y: 520, z: 1.72, e: "rata" }] }),
  ],
});

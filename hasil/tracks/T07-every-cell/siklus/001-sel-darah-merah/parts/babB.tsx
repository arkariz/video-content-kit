// T07 siklus 001, bab B (s09-s16) gaya sinema (04-rencana-sinema.md, keputusan kreator "C").
// s09-s11 dibawa dari demo produksi/contoh-r3/P03-sinema (disetujui kreator); s12-s16 ditulis ulang dengan kamera berkunci,
// latar depan gelap, dan palet per scene. Subjek ilmiah tetap dari parts/ (Paket, HeroLontar, MakrofagKaya, SelMuda).
// s14 dan s15 juga dipakai Short S1 (tegak): kamera x dijaga di 900-1150 dan tata letak tegak memakai `vertical`.
import React from "react";
import { Easing } from "remotion";
import { Akting, Bingkai, Callout, Debu, Frame, Kerumunan, Lapis, Pill, R, SinarBesar, clamp, gumpalan, mix, pop, seg, shot, useShot } from "@r3";
import type { KunciKamera, ShotOpts } from "@r3";
import type { V2 } from "@r3/art";
import { Eritrosit, GADING, SelMuda, TulangSpons } from "./biologi";
import { Angka, Hemoglobin, TulangUtuh, kotak } from "./aset";
import { Dalam, Pulau, Sumsum } from "./latar";
import { Cahaya, HeroLontar, MakrofagKaya, Organ, Palet, W, pudar, sabit } from "./sinema";
import type { PaletLangit, Warna } from "./sinema";
import { gumpal, tirus } from "./dunia";
import { kata } from "./bab1";
import { Paket } from "./bab2";

/* ---------------- palet bab B ---------------- */
type P = PaletLangit;
/** sumsum magenta lebih hangat (hero s14, s15) */
const MAGENTA: P = { stops: ["#fff2c0", "#ffcf6a", "#ff7a5a", "#c02a6a", "#6a1a6a", "#2a0c40", "#0e0418"], sinar: "#ffe08a", gelap: ["#1c0628", "#260a30", "#0e0216"] };
/** plum dengan emas tua (s16) */
const PLUM_EMAS: P = { stops: ["#ffe8a8", "#f0b050", "#c85a5a", "#7a2a6a", "#3e1658", "#1a0a36", "#08041a"], sinar: "#ffd06a", gelap: ["#140826", "#1c0a30", "#080214"] };
/** dalam sel muda (s13): koral, inti ungu */
const KORAL: P = { stops: ["#fff0dc", "#ffc890", "#f07060", "#b02a4a", "#5a1040", "#2a0828", "#0e0210"], sinar: "#ffd8b0", gelap: ["#2a0618", "#36081e", "#10020a"] };

const GELAP_SUMSUM: [string, string, string] = ["#14031c", "#330a36", "#7a2456"];
const MEMBRAN: [string, string, string] = ["#1a0410", "#40081e", "#8a1e36"];
const BADAN: Warna = ["#57041a", "#a50e2a", "#ea3038", "#ff8e48"];
const k = (opts: ShotOpts, kamera: KunciKamera[]) => ({ paralaks: true, ...opts, kamera });

/* ---------------- s09: tulang utuh malam, ujung retak, kamera menyelam lalu tembus ke sumsum (demo P03) ---------------- */
const S09a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [260, 140];
  const crack = kata(word, "Crack", 4.4), lat = kata(word, "lattice", 6.5);
  return (
    <Frame vignette={0.45}>
      <defs><radialGradient id="bbMalam" cx="0.25" cy="0.15" r="1.1"><stop offset="0" stopColor="#3a6aa8" /><stop offset="0.45" stopColor="#1e2c6a" /><stop offset="1" stopColor="#0a0a2a" /></radialGradient></defs>
      <Lapis cam={cam} d={0.2}>
        <rect x={-2000} y={-1500} width={6000} height={4000} fill="url(#bbMalam)" />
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

/* ---------------- s10: pembelahan, anak bergeser, pembanding ukuran, callout inti besar (demo P03) ---------------- */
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

/* ---------------- s11: kerumunan sel muda ke cincin, makrofag naik, lengan merangkul (demo P03) ---------------- */
const PX = 880, PY = 535, PR = 175, N = 6;
const cincin = (i: number): [number, number] => { const a = -0.6 + (i / N) * 6.283, j = PR * 1.95; return [PX + Math.cos(a) * j * 1.15, PY + Math.sin(a) * j * 0.92]; };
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

/* ---------------- s12: lengan makrofag menyerahkan manik besi; sel membelah, hemoglobin menumpuk ---------------- */
const S12: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1300, 250];
  const iron = kata(word, "iron", 1.3), div = kata(word, "divides", 4.8), hb = kata(word, "hemoglobin", 7);
  const pisah = seg(t, div - 0.2, div + 1.1, Easing.out(Easing.back(1.3))), isi = seg(t, div + 0.6, hb + 1);
  const anak = (i: number) => { const dx = [-1, 1][i % 2] * 125 * pisah, dy = (i ? 70 : -70) * pisah; return [1260 + dx, 520 + dy] as const; };
  return (
    <Frame vignette={0.45}>
      <Lapis cam={cam} d={1}>
        <Sumsum S={S} t={t} kosong={[[760, 520, 600]]} tetangga={false} pembuluh={false} tulangDepan={false}>
          <Akting x={300} y={600} t={t} napasKuat={1.5}><g transform="translate(-300 -600)"><MakrofagKaya x={300} y={600} r={270} S={S} t={t} lengan={[[-8, 2.35, -0.22], [36, 1.2, 0.5], [-62, 0.9, -0.5], [150, 0.8, 0.4]]} /></g></Akting>
          {/* manik besi berjalan sepanjang lengan ke sel muda; pendar jingga, bukan sinyal lain */}
          {Array.from({ length: 12 }, (_, i) => { const u = ((t - iron + 0.6) * 0.42 - i * 0.1) % 1.1; if (t < iron - 0.6 + i * 0.22 || u < 0 || u > 1) return null; const x = mix(480, 1150, u), y = mix(590, 520, u) - Math.sin(u * 3.14) * 80;
            return <g key={i}><circle cx={x} cy={y} r={34} fill="#ffb347" opacity={0.22} /><path d={gumpal(x, y, 17, 15, i, 0.15, 7)} fill="#7a4a1c" /><circle cx={x + 5} cy={y - 5} r={6} fill="#ffc46a" /></g>; })}
          {pisah < 0.05 ? <SelMuda x={1260} y={520} r={210} tahap={0} S={S} t={t} seed={30} /> : [0, 1].map((i) => { const [x, y] = anak(i); return <g key={i}><SelMuda x={x} y={y} r={150} tahap={1} S={S} t={t} seed={31 + i} />{Array.from({ length: Math.floor(isi * 9) }, (_, j) => <Hemoglobin key={j} x={x + Math.cos(j * 2.4 + i) * (55 + (j % 3) * 25) + 25} y={y + Math.sin(j * 2.4 + i) * (55 + (j % 3) * 22) - 10} s={17} S={S} t={t} seed={j + i * 20} />)}</g>; })}
          <SelMuda x={1650} y={330} r={92} tahap={1} S={S} t={t} seed={38} /><SelMuda x={1010} y={200} r={80} tahap={0} S={S} t={t} seed={39} />
        </Sumsum>
      </Lapis>
      <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah", "kanan"]} jenis="sel" warna={GELAP_SUMSUM} tebal={190} blur={8} seed={17} rapat={0.85} /></Lapis>
    </Frame>
  );
};

/* ---------------- s13: di dalam sel muda, inti memadat; kamera mendekat sampai garis ukuran awal memenuhi bingkai ---------------- */
const S13: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1350, 280]; const tg = kata(word, "tighter", 3), tenth = kata(word, "tenth", 7.6);
  const p = seg(t, tg - 0.6, tenth - 0.2, Easing.inOut(Easing.sin)); const x = 960, y = 525, r0 = 330, r = mix(r0, 158, p);
  return (
    <Palet p={KORAL}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Dalam S={S} t={t} w={["#57041a", "#a50e2a", "#dc2c3c", "#ff8e48"]}>
            {Array.from({ length: 14 }, (_, i) => <Hemoglobin key={i} x={230 + (i % 2) * 150 + (i > 6 ? 1320 : 0) + R(i, 3) * 90} y={170 + (i % 7) * 118} s={30} S={S} t={t} seed={i} k={0.2} />)}
            {p > 0.1 && <circle cx={x} cy={y} r={r0} fill="none" stroke="#ffe0c8" strokeWidth={7} strokeDasharray="24 22" strokeLinecap="round" opacity={0.75 * seg(p, 0.1, 0.4)} />}
            <Cahaya x={x} y={y} r={r * 1.8} c="#7a5cff" o={0.45} />
            <Organ d={gumpal(x, y, r, r * 0.96, 71, 0.035, 12, t)} x={x} y={y} r={r} w={p > 0.7 ? W.inti : ["#2c1470", "#523cb4", "#9478ee", "#e0d4ff"]} S={S}>
              {Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, q = r * Math.sqrt((i + 0.5) / 23) * mix(0.86, 0.74, p), px = x + Math.cos(a + Math.sin(t * 0.8 + i) * 0.1) * q, py = y + Math.sin(a) * q, pj = mix(96, 20, p), tb = mix(13, 36, p);
                return <path key={i} d={tirus([pj * 0.5, Math.sin(i + t) * 42 * (1 - p)], [pj, Math.cos(i * 2 + t * 0.7) * 30 * (1 - p)], tb, tb * 0.85)} transform={`translate(${px - pj / 2} ${py}) rotate(${R(i, 9) * 360} ${pj / 2} 0)`} fill={i % 3 ? W.inti[0] : W.inti[2]} />; })}
            </Organ>
            {t > tenth - 0.2 && <g><Angka x={x + 420} y={y - 210} teks="1/10" s={120} p={pop(t, tenth - 0.2, 0.3)} c="#ffe24a" /><Angka x={x + 420} y={y - 148} teks="of its volume" s={40} p={pop(t, tenth - 0.1, 0.3)} /></g>}
          </Dalam>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="gumpal" warna={MEMBRAN} tebal={200} blur={9} seed={13} /></Lapis>
      </Frame>
    </Palet>
  );
};

/** langkah berurutan: hanya label terbaru yang tampil (layar tetap, tidak ikut kamera) */
const Langkah: React.FC<{ daftar: string[]; x: number; y: number }> = ({ daftar, x, y }) => {
  const { label } = useShot(); const p = daftar.map((d) => label(d));
  return <g>{daftar.map((d, i) => { const ganti = p.slice(i + 1).some((v) => v > 0.02); return ganti ? null : <Pill key={d} x={x} y={y} text={d} p={p[i]} bg={["#e2573d", "#2d8a86", "#3d78b0", "#7a68b8"][i % 4]} ptr="none" size={46} />; })}</g>;
};

/* ---------------- s14: hero, satu shot panjang; kamera dorong ke leher saat cincin mengencang, tarik saat inti lepas ---------------- */
const S14: React.FC = () => {
  const { t, word, vertical, cam } = useShot();
  const side = kata(word, "side", 8.5), ring = kata(word, "ring", 10.5), keluar = kata(word, "squeezed", 15.5), putus = kata(word, "breaks", 19.5);
  const g = vertical ? { x: 1070, y: 520, r: 192, S: [950, 380] as V2 } : { x: 1200, y: 500, r: 270, S: [940, 290] as V2 };
  const arah = vertical ? [-0.46, 0.89] : [-0.9, 0.43];
  const awal = seg(t, 0.2, side + 0.8), leher = seg(t, ring - 0.4, putus, Easing.inOut(Easing.sin)), lepas = seg(t, putus, putus + 0.7, Easing.out(Easing.back(1.7)));
  const d1 = mix(g.r * 1.16, g.r * 1.52, seg(t, ring, keluar)) + seg(t, keluar, putus) * g.r * 0.46;
  const rn = g.r * 0.43, gtr = Math.sin(t * 26) * 3 * (leher - lepas);
  const jauh = mix(d1, g.r * 2.45, lepas), ix = g.x + arah[0] * jauh, iy = g.y + arah[1] * jauh;
  return (
    <Palet p={MAGENTA}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.6}><Cahaya x={g.x + 80} y={g.y - 120} r={g.r * 2.6} c="#ffd27a" o={0.3} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Sumsum S={g.S} t={t} kosong={[[g.x, g.y, g.r * 1.15], [g.x + arah[0] * g.r * 2, g.y + arah[1] * g.r * 2, g.r * 0.8]]} vertical={vertical}>
            {!vertical && <Pulau x={250} y={290} r={126} S={g.S} t={t} />}
            {vertical && <g><SelMuda x={790} y={330} r={56} tahap={0} S={g.S} t={t} seed={3} /><SelMuda x={1255} y={860} r={60} tahap={2} S={g.S} t={t} seed={9} /></g>}
            <g transform={`translate(${gtr} ${-gtr})`}>
              {t < ring - 0.4 ? <g>
                <Cahaya x={g.x} y={g.y} r={g.r * 1.9} c="#ff4a62" o={0.38} />
                <Organ d={gumpal(g.x, g.y, g.r * (1 + awal * 0.02), g.r * 0.94, 41, 0.055, 11, t)} x={g.x} y={g.y} r={g.r} w={BADAN} S={g.S} terang>
                  {Array.from({ length: 14 }, (_, i) => { const a = i * 2.4 + 1, q = g.r * Math.sqrt((i + 1.2) / 16) * 0.78, kk = g.r * (0.05 + R(i, 91) * 0.08); return <path key={i} d={gumpal(g.x + Math.cos(a) * q, g.y + Math.sin(a) * q, kk, kk * 0.7, 140 + i, 0.22, 7, t)} fill={i % 2 ? "#ff6a48" : "#c01834"} opacity={0.5} />; })}
                  <Cahaya x={g.x + arah[0] * g.r * 0.52 * awal} y={g.y + arah[1] * g.r * 0.52 * awal} r={rn * 1.7} c="#8a5cff" o={0.7} />
                  <Organ d={gumpal(g.x + arah[0] * g.r * 0.5 * awal, g.y + arah[1] * g.r * 0.5 * awal, rn * 0.95, rn * 0.9, 63, 0.045, 10, t)} x={g.x} y={g.y} r={rn} w={W.inti} S={g.S}>
                    {Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, q = rn * Math.sqrt((i + 0.6) / 12) * 0.68, kk = rn * (0.13 + R(i, 73) * 0.13); return <path key={i} d={gumpal(g.x + arah[0] * g.r * 0.5 * awal + Math.cos(a) * q, g.y + arah[1] * g.r * 0.5 * awal + Math.sin(a) * q, kk, kk * 0.74, 80 + i, 0.22, 7)} fill={i % 3 ? W.inti[0] : W.inti[2]} opacity={0.6} />; })}
                  </Organ>
                </Organ>
                <path d={sabit(g.x, g.y, g.r * 0.84, g.r * 0.79, -112, -46, 0.065)} fill="#ffe4cc" opacity={0.9} />
              </g> : lepas <= 0 ? <HeroLontar x={g.x} y={g.y} r={g.r} ix={g.x + arah[0] * d1} iy={g.y + arah[1] * d1} S={g.S} t={t} /> : <g>
                <Cahaya x={g.x} y={g.y} r={g.r * 1.9} c="#ff4a62" o={0.38} />
                <Organ d={gumpal(g.x - arah[0] * lepas * 40, g.y - arah[1] * lepas * 40, g.r * (1 + Math.sin((t - putus) * 14) * 0.05 * Math.exp(-(t - putus) * 3)), g.r * 0.92, 41, 0.075, 11, t)} x={g.x} y={g.y} r={g.r} w={BADAN} S={g.S} terang>
                  <path d={gumpal(g.x + arah[0] * g.r * 0.72, g.y + arah[1] * g.r * 0.72, g.r * 0.34, g.r * 0.3, 9, 0.1, 9, t)} fill={BADAN[1]} opacity={0.7} />
                  {Array.from({ length: 12 }, (_, i) => { const a = i * 2.4 + 1, q = g.r * Math.sqrt((i + 1.2) / 14) * 0.74, kk = g.r * (0.05 + R(i, 91) * 0.1); return <path key={i} d={gumpal(g.x + Math.cos(a) * q, g.y + Math.sin(a) * q, kk, kk * 0.7, 140 + i, 0.22, 7, t)} fill={i % 2 ? "#ff6a48" : "#c01834"} opacity={0.5} />; })}
                </Organ>
                <path d={sabit(g.x, g.y, g.r * 0.84, g.r * 0.79, -112, -46, 0.065)} fill="#ffe4cc" opacity={0.9} />
                <Paket x={ix} y={iy} r={rn} S={g.S} t={t} />
                <Cahaya x={g.x + arah[0] * g.r * 1.35} y={g.y + arah[1] * g.r * 1.35} r={g.r * 0.8} c="#fff0a8" o={0.9 * (1 - seg(t, putus, putus + 0.8))} />
              </g>}
            </g>
          </Sumsum>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={vertical ? ["kiri", "kanan"] : ["kiri", "bawah", "kanan"]} jenis="sel" warna={GELAP_SUMSUM} tebal={200} blur={9} seed={24} rapat={0.8} /></Lapis>
        <Langkah daftar={["DNA AND ALL", "ONE SIDE", "TIGHTENING RING", "BREAKS AWAY"]} x={960} y={vertical ? 200 : 130} />
      </Frame>
    </Palet>
  );
};

/* ---------------- s15: paket bertanda ditelan; tarik mundur jauh ke banyak cincin sumsum dengan penghitung ---------------- */
const S15a: React.FC = () => {
  const { t, word, vertical, cam } = useShot(); const eat = kata(word, "eat", 3.6), takes = kata(word, "takes", 6.6);
  const g = vertical ? { S: [960, 300] as V2, mx: 1100, my: 370, mr: 105, px: 920, py: 650, pr: 100 } : { S: [1010, 260] as V2, mx: 1430, my: 500, mr: 230, px: 600, py: 560, pr: 150 };
  const raih = seg(t, takes - 0.7, takes + 0.1, Easing.out(Easing.cubic)), tarik = seg(t, takes + 0.2, takes + 1.8, Easing.inOut(Easing.cubic));
  const px = mix(g.px, g.mx - (vertical ? 20 : 90), tarik), py = mix(g.py, g.my + (vertical ? 60 : 20), tarik), pr = mix(g.pr, g.pr * 0.55, tarik);
  const a = (Math.atan2(g.py - g.my, g.px - g.mx) * 180) / Math.PI, jarak = Math.hypot(g.px - g.mx, g.py - g.my);
  return (
    <Palet p={MAGENTA}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Sumsum S={g.S} t={t} kosong={[[g.mx, g.my, g.mr * 1.5], [g.px, g.py, g.pr * 1.6]]} tetangga={false} vertical={vertical}>
            <Akting x={g.mx} y={g.my} t={t} napasKuat={1.6} condong={raih * -6}><g transform={`translate(${-g.mx} ${-g.my})`}>
              <MakrofagKaya x={g.mx} y={g.my} r={g.mr} S={g.S} t={t} lengan={[[a, mix(0.7, jarak / g.mr - 0.9, raih) * (1 - tarik) + 0.5 * tarik, 0.18], [a + 55, 0.9, -0.5], [a - 60, 0.9, 0.5], [a + 170, 0.8, 0.4], [a - 130, 0.8, -0.4]]} />
            </g></Akting>
            <Paket x={px} y={py + Math.sin(t * 1.4) * 8 * (1 - tarik)} r={pr} S={g.S} t={t} tanda={seg(t, eat - 0.8, eat + 0.4) * (1 - tarik * 0.5)} />
            {tarik > 0.75 && <path d={gumpal(px, py, pr * 1.6, pr * 1.5, 5, 0.08, 9, t)} fill="#0b6a74" opacity={(tarik - 0.75) * 2.4} />}
          </Sumsum>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={vertical ? ["kiri", "bawah"] : ["kiri", "bawah"]} jenis="sel" warna={GELAP_SUMSUM} tebal={200} blur={9} seed={27} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S15b: React.FC = () => {
  const { t, word, vertical, cam } = useShot(); const m = kata(word, "million", 1.6); const S: V2 = [960, 250];
  const pulau = vertical ? [[850, 560, 52], [1100, 750, 62], [860, 880, 44], [1180, 520, 40], [1010, 360, 34], [1210, 960, 38], [700, 420, 36], [1300, 680, 40]] : [[330, 430, 74], [760, 640, 92], [1230, 420, 66], [1610, 660, 78], [980, 270, 44], [200, 780, 56], [1790, 350, 48], [1300, 820, 52], [560, 230, 40], [1450, 230, 38]];
  const n = Math.round(seg(t, 0.2, m + 0.7, Easing.out(Easing.quad)) * 2000000);
  return (
    <Palet p={MAGENTA}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Sumsum S={S} t={t} kosong={pulau.map(([x, y, r]) => [x, y, r * 2.6] as [number, number, number])} tetangga={false} pembuluh={false} vertical={vertical}>
            {pulau.map(([x, y, r], i) => { const kk = (t * 0.9 + i * 0.37) % 1.4, p = clamp(kk / 0.9); return <g key={i}><Pulau x={x} y={y} r={r} S={S} t={t + i} n={5} />{kk < 0.95 && <Paket x={mix(x + r * 2.1, x + r * 0.3, p)} y={mix(y - r * 1.5, y, p)} r={r * 0.32 * (1 - p * 0.5)} S={S} t={t} />}{kk > 0.85 && kk < 1.15 && <Cahaya x={x} y={y} r={r * 1.6} c="#ffe08a" o={0.5 * (1 - Math.abs(kk - 1) / 0.15)} />}</g>; })}
          </Sumsum>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah", "kanan"]} jenis="sel" warna={GELAP_SUMSUM} tebal={190} blur={9} seed={29} rapat={0.85} /></Lapis>
        {/* penghitung tetap di layar, tidak ikut kamera */}
        <g><ellipse cx={960} cy={vertical ? 320 : 196} rx={vertical ? 290 : 400} ry={vertical ? 104 : 118} fill="#160a3c" opacity={0.7} />
          <Angka x={960} y={vertical ? 290 : 170} teks={n.toLocaleString("en-US")} s={vertical ? 82 : 112} c="#ffe24a" />
          <Angka x={960} y={vertical ? 372 : 256} teks="every second" s={vertical ? 44 : 50} /></g>
      </Frame>
    </Palet>
  );
};

/* ---------------- s16: aturan makrofag; lengan ragu antara paket dan sel; close-up perisai ---------------- */
const S16a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1360, 220]; const sg = kata(word, "signal", 4.4), tk = kata(word, "taken", 5.6);
  const raihKiri = seg(t, 1, 1.8) * (1 - seg(t, 2.2, 3)), tarik = seg(t, sg, tk + 1, Easing.inOut(Easing.cubic)), raihKanan = seg(t, 2.4, 3.2) * (1 - seg(t, 3.5, 4.2));
  return (
    <Palet p={PLUM_EMAS}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Sumsum S={S} t={t} kosong={[[960, 520, 300], [330, 560, 250], [1590, 560, 250]]} tetangga={false}>
            <Akting x={960} y={500} t={t} napasKuat={1.8} condong={(raihKanan - raihKiri) * 7}><g transform="translate(-960 -500)">
              <MakrofagKaya x={960} y={500} r={215} S={S} t={t} lengan={[[176, mix(1.0 + raihKiri * 0.6, 1.75, seg(t, sg - 0.4, sg + 0.1)) * (1 - tarik * 0.6), 0.25], [4, 1.0 + raihKanan * 0.7, -0.25], [120, 0.8, 0.5], [60, 0.8, -0.5], [-90, 0.7, 0.4]]} />
            </g></Akting>
            <Paket x={mix(330, 800, tarik)} y={560} r={mix(120, 66, tarik)} S={S} t={t} tanda={1 - tarik * 0.6} />
            <SelMuda x={1600 + Math.sin(t * 0.6) * 10} y={560} r={150} tahap={2} S={S} t={t} seed={60} />
          </Sumsum>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="sel" warna={GELAP_SUMSUM} tebal={190} blur={9} seed={31} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S16b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1100, 240]; const al = kata(word, "alone", 5.4), per = kata(word, "proteins", 2.8);
  const datang = seg(t, al - 1.8, al - 0.5), mundur = seg(t, al - 0.2, al + 0.6, Easing.out(Easing.back(1.4)));
  return (
    <Palet p={PLUM_EMAS}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Sumsum S={S} t={t} kosong={[[1150, 560, 560]]} tetangga={false} pembuluh={false}>
            <MakrofagKaya x={150} y={620} r={200} S={S} t={t} lengan={[[-5, mix(1.2, 2.35, datang) - mundur * 0.9, -0.15], [55, 0.8, 0.5], [-70, 0.8, -0.5]]} />
            <SelMuda x={1280} y={540} r={330} tahap={2} S={S} t={t} seed={60} />
            {Array.from({ length: 7 }, (_, i) => { const an = Math.PI * 0.62 + i * 0.25, x = 1280 + Math.cos(an) * 336, y = 540 + Math.sin(an) * 320, kk = pop(t, per - 0.4 + i * 0.13, 0.25), nyala = i === 3;
              return <g key={i} transform={`translate(${x} ${y}) rotate(${(an * 180) / Math.PI + 90}) scale(${kk * (nyala ? 1.5 : 1)})`}>{nyala && <circle cx={0} cy={-24} r={46} fill="#7ffff0" opacity={0.25 + 0.3 * seg(t, al - 0.6, al)} />}<path d={kotak(-5, -22, 10, 28, 5)} fill="#2cc2ac" /><path d="M-18 -42Q0 -52 18 -42Q18 -22 0 -14Q-18 -22 -18 -42Z" fill="#5ff0dc" /></g>; })}
          </Sumsum>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "kanan"]} jenis="sel" warna={GELAP_SUMSUM} tebal={200} blur={9} seed={33} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* perisai yang menyala (i = 3) di S16b: sudut 0.62π + 0.75 dari pusat sel (1280, 540) */
const PERISAI: V2 = [1280 + Math.cos(Math.PI * 0.62 + 0.75) * 336, 540 + Math.sin(Math.PI * 0.62 + 0.75) * 320];

export const babB = {
  s09: [
    shot(S09a, k({ labels: { "SPONGY BONE": [1150, 250, "left"] }, from: [960, 540] }, [{ at: 0, x: 960, y: 560, z: 1 }, { at: "Crack", x: 960, y: 420, z: 1.35 }, { at: "lattice+0.6", x: 960, y: 330, z: 2.4 }, { at: "akhir", z: 2.7, e: "rata" }])),
    null,
    shot(S09b, k({ labels: { "RED MARROW": [960, 190, "none"] }, from: [960, 540] }, [{ at: 0, x: 900, y: 520, z: 1.45, r: -3 }, { at: "akhir", x: 880, y: 540, z: 1.06, r: 0 }])),
  ],
  s10: [shot(S10, k({ labels: "own" }, [{ at: 0, x: 620, y: 520, z: 1.55 }, { at: "dividing+1.6", x: 900, y: 540, z: 1.04 }, { at: "large", x: 1000, y: 540, z: 1.08 }, { at: "akhir", x: 1040, y: 520, z: 1.12 }])), null],
  s11: [
    shot(S11a, k({ labels: { MACROPHAGE: [880, 270, "none"] } }, [{ at: 0, x: 960, y: 540, z: 1.02 }, { at: "macrophage", x: 880, y: 520, z: 1.22 }, { at: "akhir", z: 1.3, e: "rata" }])),
    null,
    shot(S11b, k({}, [{ at: 0, x: 880, y: 535, z: 1.55 }, { at: "akhir", x: 900, y: 520, z: 1.72, e: "rata" }])),
  ],
  s12: [shot(S12, k({ labels: { IRON: [820, 400], HEMOGLOBIN: [1260, 230] } }, [{ at: 0, x: 520, y: 560, z: 1.5 }, { at: "iron+0.4", x: 620, y: 560, z: 1.45 }, { at: "iron+2.2", x: 1000, y: 540, z: 1.35 }, { at: "divides", x: 1080, y: 520, z: 1.2 }, { at: "hemoglobin+0.6", x: 1000, y: 530, z: 1.02 }, { at: "akhir", x: 990, y: 530, z: 1.0, e: "rata" }])), null],
  s13: [shot(S13, k({ labels: "own", from: [960, 525] }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "tighter", x: 960, y: 530, z: 1.12 }, { at: "tenth", x: 1010, y: 500, z: 1.5 }, { at: "akhir", x: 1020, y: 495, z: 1.56, e: "rata" }])), null],
  s14: [shot(S14, k({ labels: "own" }, [{ at: 0, x: 1090, y: 520, z: 1.0, r: -2 }, { at: "side", x: 1060, y: 540, z: 1.15, r: 0 }, { at: "ring", x: 990, y: 600, z: 1.42 }, { at: "breaks", x: 970, y: 610, z: 1.48 }, { at: "breaks+1.2", x: 1010, y: 560, z: 1.06 }, { at: "akhir", x: 1010, y: 555, z: 1.02, e: "rata" }])), null, null],
  s15: [
    shot(S15a, k({ labels: { "EAT ME": [960, 200, "none"], SWALLOWED: [960, 200, "none"] } }, [{ at: 0, x: 900, y: 560, z: 1.25 }, { at: "eat+0.4", x: 920, y: 540, z: 1.3 }, { at: "takes", x: 1060, y: 530, z: 1.12 }, { at: "akhir", x: 1120, y: 520, z: 1.2, e: "rata" }])),
    null,
    shot(S15b, k({ labels: "own", from: [960, 540] }, [{ at: 0, x: 960, y: 540, z: 1.7 }, { at: "million+1", x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 960, y: 540, z: 0.96, e: "rata" }])),
  ],
  s16: [
    shot(S16a, k({ labels: { "EAT ME": [330, 380] } }, [{ at: 0, x: 960, y: 530, z: 1.05 }, { at: 1.4, x: 700, y: 540, z: 1.15 }, { at: 2.9, x: 1220, y: 540, z: 1.15 }, { at: "signal", x: 640, y: 540, z: 1.2 }, { at: "taken+1", x: 960, y: 530, z: 1.0 }, { at: "akhir", x: 960, y: 530, z: 1.0, e: "rata" }])),
    null,
    shot(S16b, k({ labels: { "LEAVE ME": [PERISAI[0], PERISAI[1] - 150, "down"] } }, [{ at: 0, x: 1000, y: 540, z: 1.05 }, { at: "proteins", x: 1080, y: 560, z: 1.15 }, { at: "alone-1.6", x: PERISAI[0], y: PERISAI[1] - 30, z: 1.6 }, { at: "akhir", x: PERISAI[0] - 20, y: PERISAI[1] - 30, z: 1.64, e: "rata" }])),
  ],
};

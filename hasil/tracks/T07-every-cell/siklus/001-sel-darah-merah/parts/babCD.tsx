// T07 siklus 001, bab C (s17-s21, kurir jadi) dan bab D (s22-s27, perjalanan) gaya sinema (04-rencana-sinema.md, keputusan kreator "C").
// Subjek ilmiah tetap dari parts/ (Retik, Potongan, Kapiler, Lipat, Hemoglobin, Peta); yang berubah: palet per scene, kamera berkunci,
// latar depan gelap, cahaya besar, dan teks huruf kecil di layar dihapus (temuan R8).
import React from "react";
import { Easing } from "remotion";
import { Bingkai, Debu, Frame, Kerumunan, Lapis, Pill, R, SinarBesar, clamp, mix, pop, seg, shot, useShot } from "@r3";
import type { KunciKamera, ShotOpts } from "@r3";
import type { V2 } from "@r3/art";
import { DARAH, Eritrosit, Pembuluh } from "./biologi";
import { Angka, Butiran, Coret, Hemoglobin, Jantung, KantongParu, Protagonis, SeratOtot, kotak } from "./aset";
import { Dalam, Lorong, Panggung, Pulau, Sumsum } from "./latar";
import { Peta } from "./peta";
import { Cahaya, Langit, Organ, Palet } from "./sinema";
import type { PaletLangit, Warna } from "./sinema";
import { bulat, gumpal } from "./dunia";
import { kata } from "./bab1";
import { Potongan, Retik } from "./bab2";
import { Kapiler, Lipat } from "./bab3";

/* ---------------- palet bab C dan D ---------------- */
type P = PaletLangit;
/** fajar mawar-persik, cahaya putih kebiruan dari pembuluh (bab C) */
const FAJAR: P = { stops: ["#f4fbff", "#ffe0d4", "#ff9a90", "#d0587a", "#7a2a6a", "#341a52", "#120a2a"], sinar: "#e8f6ff", gelap: ["#2a0c2a", "#341034", "#120414"] };
/** plasma pembuluh lebar: merah anggur */
const ANGGUR: P = { stops: ["#fff0e4", "#ffb48c", "#f0605a", "#a8203e", "#5a0c30", "#2a0620", "#0e0210"], sinar: "#ffc8a0", gelap: ["#2a0618", "#3a0820", "#12020c"] };
/** paru: biru-toska dingin */
const PARU: P = { stops: ["#f0fcff", "#bfeaf4", "#7cc8d8", "#3a8aa8", "#1e4a7a", "#10284e", "#060e24"], sinar: "#f4fbff", gelap: ["#0a1a36", "#0e2240", "#040a1a"] };
/** jantung: merah tua */
const JANTUNG: P = { stops: ["#ffe8d8", "#ffb090", "#e8504a", "#9a1830", "#56081e", "#2a0414", "#0e0208"], sinar: "#ffd0b0", gelap: ["#2a0410", "#360616", "#100206"] };
/** otot: kuning tembaga ke merah */
const OTOT: P = { stops: ["#fff0d8", "#ffcf8a", "#e8904a", "#a8503a", "#5a2430", "#2a1020", "#0e060c"], sinar: "#ffe0a8", gelap: ["#2a1008", "#36140c", "#100604"] };
/** siang untuk peta rute (s21 sampai s27) */
const SIANG: P = { stops: ["#ffffff", "#fff4c8", "#ffd27a", "#ff9a6a", "#b0508a", "#4a2a7a", "#161040"], sinar: "#fffbe8", gelap: ["#1a1446", "#22184e", "#0a0828"] };

const MAWAR_GELAP: [string, string, string] = ["#2a0618", "#561030", "#a03a5a"];
const ANGGUR_GELAP: [string, string, string] = ["#1a0410", "#3e0a22", "#8a2040"];
const PARU_GELAP: [string, string, string] = ["#04101e", "#0c2238", "#1e4a6a"];
const OTOT_GELAP: [string, string, string] = ["#140604", "#341208", "#6a2a14"];
const DAUN_SIANG: [string, string, string] = ["#120a2a", "#24164a", "#4a2a6a"];
const GELAP_DARAH: Warna = ["#26020f", "#560622", "#8e1238", "#c8485c"];
const k = (opts: ShotOpts, kamera: KunciKamera[]) => ({ paralaks: true, ...opts, kamera });

/** cahaya siang hangat di atas peta (sama polanya dengan pagi s07, lebih putih) */
const TerangSiang: React.FC = () => (
  <g><defs><radialGradient id="cdSiang" cx="0.5" cy="-0.1" r="1.1"><stop offset="0" stopColor="#fffbe8" stopOpacity={0.7} /><stop offset="0.5" stopColor="#ffe0b0" stopOpacity={0.3} /><stop offset="1" stopColor="#ffc8a0" stopOpacity={0} /></radialGradient></defs>
    <rect x={-1200} y={-900} width={4320} height={2880} fill="url(#cdSiang)" style={{ mixBlendMode: "screen" }} /></g>);

/* ================= bab C: kurir jadi ================= */

/* s17: sel muda meninggalkan sumsum menuju dinding pembuluh yang terang; lalu di aliran darah, isi sisa terlihat */
const S17a: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const S: V2 = [1700, 300]; const f = kata(word, "finished", 2.8);
  const p = seg(t, 0.6, dur + 0.4, Easing.inOut(Easing.sin)), x = mix(620, 1330, p), y = mix(480, 690, p) + Math.sin(t * 3) * 14;
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.5}><SinarBesar x={S[0]} y={S[1]} rx={260} ry={300} t={t} rot={-10} o={0.85} warna={["#f4fbff", "#cfeaff", "#7aa8e0"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Sumsum S={S} t={t} kosong={[[900, 550, 330]]} tetangga={false}>
            <Pulau x={330} y={400} r={135} S={S} t={t} />
            <Retik x={x} y={y} r={175} S={S} t={t} />
            {t > f - 0.2 && <Cahaya x={x} y={y} r={260} c="#ffe24a" o={0.22 * seg(t, f - 0.2, f + 0.3)} />}
          </Sumsum>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="sel" warna={MAWAR_GELAP} tebal={180} blur={8} seed={71} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S17b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1500, 300]; const lf = kata(word, "leftover", 3.4);
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={0.8}>
            <SinarBesar x={S[0]} y={S[1]} rx={200} ry={240} t={t} rot={0} o={0.7} warna={["#f4fbff", "#cfeaff", "#7aa8e0"]} />
            <Retik x={mix(560, 960, seg(t, 0, 2, Easing.out(Easing.cubic)))} y={530} r={330} S={S} t={t} isi={t > 1.4} />
            {t > lf - 0.3 && <Cahaya x={960} y={530} r={300 + Math.sin(t * 5) * 14} c="#c8f8ff" o={0.22} />}
          </Lorong>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={MAWAR_GELAP} tebal={160} blur={8} seed={73} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s18: isi sisa dibungkus dan dikeluarkan (serpih keluar sebagai debu); membran dilepas, bentuk merapat jadi cakram */
const S18a: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const S: V2 = [1500, 300]; const two = kata(word, "two", 1.2);
  const p = seg(t, 0.4, dur, Easing.linear);
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={0.5}>
            <Retik x={900} y={530} r={320} S={S} t={t} isi sisa={1 - p} />
            {Array.from({ length: 10 }, (_, i) => { const mulai = 0.5 + i * (dur - 1.4) / 10, u = clamp((t - mulai) / 1.6); if (u <= 0 || u >= 1) return null; const a = i * 2.4, x = 900 + Math.cos(a) * mix(120, 640, u), y = 530 + Math.sin(a) * mix(90, 380, u);
              return <g key={i} opacity={1 - u * 0.6}><circle cx={x} cy={y} r={48} fill="#ff9a8a" opacity={0.5} /><circle cx={x} cy={y} r={34} fill="#c02c44" /><circle cx={x - 6} cy={y + 4} r={14} fill={i % 3 === 0 ? "#2cc27c" : "#d8a8f0"} /></g>; })}
          </Lorong>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah", "kanan"]} jenis="sel" warna={MAWAR_GELAP} tebal={170} blur={8} seed={75} /></Lapis>
        {/* penanda hari tetap di layar */}
        {[0, 1].map((i) => { const on = seg(t, two + i * 0.7, two + i * 0.7 + 0.3); return <g key={i}><circle cx={820 + i * 280} cy={150} r={52} fill={on > 0.5 ? "#ffd23f" : "#4c347c"} /><text x={820 + i * 280} y={170} textAnchor="middle" fontFamily="'Avenir Next',sans-serif" fontWeight={800} fontSize={54} fill={on > 0.5 ? "#4a2a00" : "#c8b0ff"}>{i + 1}</text></g>; })}
      </Frame>
    </Palet>
  );
};
const S18b: React.FC = () => {
  const { t, dur, cam } = useShot(); const S: V2 = [1500, 300];
  const kk = seg(t, 0.6, dur - 0.6); const r = mix(320, 255, kk);
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={0.5}>
            {kk < 0.8 ? <Retik x={960} y={530} r={r} S={S} t={t} kulit={1 - kk} /> : <Eritrosit x={960} y={530} r={mix(270, 255, (kk - 0.8) * 5)} tilt={0.18} rot={-12} S={S} t={t} seed={2} />}
            {Array.from({ length: 16 }, (_, i) => { const mulai = 0.4 + (i / 16) * (dur - 1.4), u = clamp((t - mulai) / 1.4); if (u <= 0 || u >= 1) return null; const a = i * 2.4, x = 960 + Math.cos(a) * mix(r, r + 280, u), y = 530 + Math.sin(a) * mix(r * 0.86, r + 170, u);
              return <path key={i} d={gumpal(x, y, 30 - u * 14, 18 - u * 8, i, 0.3, 6)} fill="#ff6a5e" opacity={1 - u} />; })}
          </Lorong>
        </Lapis>
        <Lapis cam={cam} d={1.15}><Debu t={t} x={960} y={530} n={34} arah={0} sebar={180} jauh={900} warna="#ffb8a8" /></Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "atas"]} jenis="sel" warna={MAWAR_GELAP} tebal={170} blur={8} seed={77} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s19: cakram di alas senja-fajar dengan cahaya samping; potongan; pembanding bola */
const S19a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1500, 220]; const th = kata(word, "thousandths", 2.6), rim = kata(word, "rim", 5), hole = kata(word, "hole", 7.6);
  const belah = seg(t, hole - 1.4, hole - 0.6);
  const miring = t < rim - 0.6 ? 0.08 + Math.sin(t * 0.7) * 0.04 : mix(0.08, 0.62, seg(t, rim - 0.6, rim + 0.8)) * (1 - belah) + 0.08 * belah;
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.5}><SinarBesar x={S[0]} y={S[1]} rx={240} ry={260} t={t} rot={-20} o={0.8} warna={["#f4fbff", "#cfeaff", "#7aa8e0"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={800}>
            <ellipse cx={960} cy={820} rx={430} ry={50} fill="#08021e" opacity={0.5} />
            {belah < 0.5 ? <g><Eritrosit x={960} y={510} r={320} tilt={miring} rot={-8} S={S} t={t} seed={2} />{t > th - 0.2 && t < rim + 0.4 && <g opacity={seg(t, th - 0.2, th + 0.2)}><path d={kotak(640, 880, 640, 10, 5)} fill="#ffe24a" /><path d={kotak(640, 860, 9, 50, 4)} fill="#ffe24a" /><path d={kotak(1271, 860, 9, 50, 4)} fill="#ffe24a" /></g>}</g>
              : <g><Potongan x={960} y={510} s={520} S={S} /><path d={kotak(780, 506, 360 * seg(t, hole - 0.3, hole + 0.3), 9, 4)} fill="#ffe24a" /></g>}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="gumpal" warna={MAWAR_GELAP} tebal={170} blur={9} seed={79} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S19b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 160]; const sf = kata(word, "surface", 1.8);
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={800}>
            <ellipse cx={570} cy={805} rx={280} ry={40} fill="#08021e" opacity={0.5} /><ellipse cx={1370} cy={805} rx={250} ry={36} fill="#08021e" opacity={0.5} />
            <Eritrosit x={570} y={530} r={265} tilt={0.34} rot={-10} S={S} t={t} seed={2} />
            <Organ d={bulat(1370, 540, 215)} x={1370} y={540} r={215} w={["#3c2c5c", "#6a5890", "#a494c4", "#e8e0fa"]} S={S} terang />
            {Array.from({ length: 26 }, (_, i) => { const kiri = i < 18, u = seg(t, 0.4 + (i % 13) * 0.16, 1.5 + (i % 13) * 0.16); const a = -Math.PI * 0.95 + (i % (kiri ? 18 : 8)) * (Math.PI * 0.9) / (kiri ? 17 : 7);
              const tx = kiri ? 570 + Math.cos(a) * 270 : 1370 + Math.cos(a) * 222, ty = kiri ? 530 + Math.sin(a) * 215 : 540 + Math.sin(a) * 222;
              return <Butiran key={i} x={mix(tx + Math.cos(a) * 330, tx, u)} y={mix(ty + Math.sin(a) * 330, ty, u)} r={15} o={clamp(u * 3)} />; })}
            {t > sf - 0.2 && <Cahaya x={570} y={500} r={360} c="#7ffff0" o={0.2 * seg(t, sf - 0.2, sf + 0.4)} />}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={MAWAR_GELAP} tebal={150} blur={9} seed={81} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s20: hantu yang menyedot oksigennya dicoret; sel asli lewat utuh; percikan gula jauh dari hemoglobin */
const S20: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1500, 300]; const ex = kata(word, "expect", 0.8), none = kata(word, "none", 3.6), way = kata(word, "way", 6.6);
  const coret = seg(t, none - 0.3, none + 0.2), hilang = seg(t, none + 0.2, none + 0.9), masuk = seg(t, way - 1.4, way - 0.4);
  const x = mix(1270, 960, masuk), r = mix(230, 390, masuk);
  const butir = (cx: number, cy: number, rr: number, sedot: number) => Array.from({ length: 12 }, (_, i) => { const a = i * 0.524 + t * 0.2, q = rr * (0.8 - sedot * ((i % 3) * 0.2 + 0.2) * (0.5 + Math.sin(t * 3 + i) * 0.5)); return <Butiran key={i} x={cx + Math.cos(a) * q} y={cy + Math.sin(a) * q * 0.82} r={rr * 0.06} />; });
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={0.5}>
            {hilang < 1 && <g opacity={(1 - hilang) * 0.65}><Eritrosit x={580} y={520} r={230} tilt={0.14} S={S} t={t} w={["#4a3c6a", "#7a6a9c", "#aa9cc8", "#e0d8f4"]} seed={5} />{butir(580, 520, 230, seg(t, ex - 0.4, ex + 0.4))}<Coret x={580} y={520} r={260} p={coret} /></g>}
            <Eritrosit x={x} y={520} r={r} tilt={0.14} S={S} t={t} seed={2} />
            {butir(x, 520, r, 0)}
            {masuk > 0.5 && <g opacity={(masuk - 0.5) * 2}><Cahaya x={x} y={520} r={90 + Math.sin(t * 9) * 12} c="#fff0a0" o={0.95} />{[0, 1, 2, 3, 4].map((i) => { const a = i * 1.256 + t * 2; return <path key={i} d={gumpal(x + Math.cos(a) * 62, 520 + Math.sin(a) * 46, 15, 12, i, 0.2, 6)} fill="#ffd23f" />; })}</g>}
          </Lorong>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={MAWAR_GELAP} tebal={150} blur={8} seed={83} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S20c: React.FC = () => {
  const { t, cam } = useShot(); const S: V2 = [1480, 300];
  const px = 1480, py = 560;
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Dalam S={S} t={t} w={["#46020f", "#a8081f", "#d82430", "#ff8a3c"]}>
            {Array.from({ length: 17 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 17); return <Hemoglobin key={i} x={560 + Math.cos(a) * q * 470} y={520 + Math.sin(a) * q * 320} s={48} S={S} t={t} seed={i + 3} isi={4} />; })}
            <Cahaya x={px} y={py} r={300 + Math.sin(t * 6) * 24} c="#ffd23f" o={0.55} />
            <Organ d={gumpal(px, py, 128, 118, 33, 0.08, 10, t)} x={px} y={py} r={125} w={["#7a3c04", "#c4740a", "#ffc02c", "#fff2b0"]} S={S} terang />
            {Array.from({ length: 6 }, (_, i) => { const a = i * 1.047 + t * 1.6; return <path key={i} d={gumpal(px + Math.cos(a) * 196, py + Math.sin(a) * 150, 24, 19, i, 0.22, 6)} fill="#ffe478" />; })}
            {[0, 1, 2].map((i) => { const u = (t * 0.55 + i / 3) % 1, x = mix(1880, px + 90, u), y = mix(190 + i * 60, py - 50, u); return <g key={`g${i}`} opacity={1 - u * 0.5}><path d={`M${x} ${y - 30}L${x + 26} ${y - 15}V${y + 15}L${x} ${y + 30}L${x - 26} ${y + 15}V${y - 15}Z`} fill="#f4e8ff" /><circle cx={x} cy={y} r={9} fill="#c8a0e8" /></g>; })}
          </Dalam>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kanan", "bawah"]} jenis="gumpal" warna={ANGGUR_GELAP} tebal={170} blur={9} seed={85} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s21: terbang di antara barisan hemoglobin, satu dekat dengan empat kursi, ladang menyala; lalu peta siang hari 1 */
const S21a: React.FC = () => {
  const { t, word, label, cam } = useShot(); const S: V2 = [960, 200]; const mil = kata(word, "million", 2.4), four = kata(word, "four", 6.2), bil = kata(word, "billion", 9.6);
  const dekat = seg(t, four - 1.4, four - 0.5, Easing.out(Easing.back(1.2)));
  const n = Math.round(seg(t, 0.4, mil + 0.5, Easing.out(Easing.quad)) * 300);
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Dalam S={S} t={t} w={["#46020f", "#a8081f", "#d82430", "#ff8a3c"]}>
            {/* barisan hemoglobin menjauh: kisi berlapis, makin jauh makin kecil dan pudar */}
            <Kerumunan t={t} n={54} area={[-200, 120, 2320, 860]} seed={21} goyang={14} tiba={[0, 0.01, 0.01]}
              formasi={(i) => { const lapis = 2 - Math.floor(i / 18), j = i % 18, kol = j % 6, bar = Math.floor(j / 6), s = [1.25, 0.66, 0.38][lapis]; return [960 + (kol - 2.5) * 340 * s, 470 + lapis * -40 + (bar - 1) * 250 * s]; }}
              gambar={({ x, y, i }) => { const lapis = 2 - Math.floor(i / 18); if (dekat > 0.5 && lapis === 0 && i % 6 > 1 && i % 6 < 4 && Math.floor((i % 18) / 6) === 1) return null; return <g key={i} opacity={[1, 0.6, 0.35][lapis]}><Hemoglobin x={x} y={y} s={62 * [1.25, 0.66, 0.38][lapis]} S={S} t={t} seed={i + 5} k={[0, 0.3, 0.55][lapis]} isi={seg(t, bil - 0.8, bil + 1) * 60 - (2 - lapis) * 18 - (i % 18) > 0 ? 4 : 0} /></g>; }} />
          </Dalam>
          {dekat > 0 && <g transform={`translate(960 520) scale(${dekat}) translate(-960 -520)`}><Cahaya x={960} y={520} r={320} c="#ffd27a" o={0.35} /><Hemoglobin x={960} y={520} s={205} S={S} t={t} seed={1} isi={seg(t, four - 0.5, four + 1.4, Easing.linear) * 4} /></g>}
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="gumpal" warna={ANGGUR_GELAP} tebal={170} blur={10} seed={87} /></Lapis>
        {/* angka tetap di layar */}
        {t < four - 1 ? <Angka x={960} y={200} teks={`${n} MILLION`} s={112} c="#ffe24a" /> : t > bil - 0.2 && <Angka x={960} y={190} teks="1,000,000,000+" s={104} p={pop(t, bil - 0.2, 0.3)} c="#ffe24a" />}
        <Pill x={420} y={430} text="4 EACH" p={label("4 EACH")} bg="#2d8a86" ptr="none" size={46} />
      </Frame>
    </Palet>
  );
};
const S21b: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const b = kata(word, "begun", 3.6);
  const pos = seg(t, 0.6, dur + 0.4) * 0.22;
  return (
    <Palet p={SIANG}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={1}><Peta t={t} nyala={[1 - pos * 2, pos * 4, 0.25, 0.25]} pos={pos} hari={t > b - 0.4 ? 1 / 120 : 0} sorotHari={seg(t, b - 0.3, b + 0.2)} /><TerangSiang /></Lapis>
        <Lapis cam={cam} d={0.5}><SinarBesar x={960} y={-120} rx={320} ry={220} t={t} rot={0} warna={["#ffffff", "#fff4c8", "#ffc870"]} o={0.85} /></Lapis>
        <Lapis cam={cam} d={1.25}><Bingkai t={t} sisi={["bawah", "kiri"]} jenis="daun" warna={DAUN_SIANG} tebal={160} blur={7} seed={89} /></Lapis>
        {t > b - 0.2 && <Angka x={960} y={600} teks="DAY 1" s={130} p={pop(t, b - 0.2, 0.3)} c="#ffe24a" />}
      </Frame>
    </Palet>
  );
};

/* ================= bab D: perjalanan ================= */

/* s22: turun ke gugus kantong udara biru dingin; iris ke dinding tipis; oksigen mengunci; aliran berubah merah terang */
const S22a: React.FC = () => {
  const { t, dur, cam } = useShot(); const S: V2 = [1500, 200]; const p = seg(t, 0.4, dur + 0.3, Easing.inOut(Easing.sin));
  return (
    <Palet p={PARU}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.3}><Langit S={S} t={t} kuat={0.6} /><SinarBesar x={S[0]} y={S[1]} rx={280} ry={240} t={t} rot={-15} o={0.9} warna={["#ffffff", "#dff6ff", "#7cc8e8"]} /></Lapis>
        <Lapis cam={cam} d={0.7}><Cahaya x={1300} y={300} r={700} c="#dff6ff" o={0.35} /><KantongParu x={380} y={180} r={260} S={S} t={t} fase={1.2} /><KantongParu x={1860} y={900} r={230} S={S} t={t} fase={3.1} /></Lapis>
        <Lapis cam={cam} d={1}>
          <KantongParu x={1450} y={330} r={470} S={S} t={t} /><KantongParu x={180} y={640} r={200} S={S} t={t} fase={2.4} />
          <Pembuluh p={[[-200, 800], [400, 620], [900, 1020], [2100, 760]]} lebar={230} S={S} t={t} seed={9} n={6} />
          <Protagonis x={mix(300, 1180, p)} y={mix(760, 850, p) - Math.sin(p * 3.14) * 40} r={105} S={S} t={t} />
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri"]} jenis="gumpal" warna={PARU_GELAP} tebal={170} blur={9} seed={91} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S22b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const d = kata(word, "drifts", 0.4), l = kata(word, "locks", 3), br = kata(word, "bright", 5.6);
  const merah = seg(t, br - 1.4, br + 0.3);
  const nada: Warna = merah > 0.5 ? DARAH : GELAP_DARAH;
  return (
    <Palet p={PARU}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Langit S={S} t={t} kuat={0.4} />
          <Organ d="M-420 -300H2340V330C1700 380 1200 320 960 345S320 380 -420 325Z" x={960} y={150} r={190} w={["#1e4a7a", "#3a8aa8", "#9cd8e8", "#effcff"]} S={S}><Cahaya x={960} y={60} r={760} c="#effcff" o={0.6} /></Organ>
          <Organ d="M-420 325C320 380 720 320 960 345S1700 380 2340 330V440C1700 490 1200 430 960 455S320 490 -420 435Z" x={960} y={385} r={70} w={["#7c2c5c", "#b8587c", "#ee9aa0", "#ffdcc8"]} S={S} terang />
          <rect x={-420} y={455} width={2760} height={620} fill="#3c0420" />
          <Cahaya x={960} y={640} r={820} c="#c22c4c" o={0.3} />
          {Array.from({ length: 24 }, (_, i) => <Butiran key={`a${i}`} x={(R(i, 41) * 2100 - 90 + t * (10 + (i % 4) * 5)) % 2100} y={40 + R(i, 42) * 230 + Math.sin(t * 1.3 + i) * 14} r={9 + R(i, 43) * 8} o={0.75} />)}
          {Array.from({ length: 6 }, (_, i) => { const x = 90 + i * 360, y = 384 + Math.sin(i * 2.1) * 12; return <g key={`n${i}`}><path d={bulat(x, y, 96, 30)} fill="#c8607c" /><path d={bulat(x + 12, y - 4, 44, 14)} fill="#7a40a8" /></g>; })}
          {Array.from({ length: 15 }, (_, i) => <path key={`k${i}`} d={gumpal((R(i, 51) * 2100 + t * 34) % 2100 - 90, 520 + R(i, 52) * 460, 15 + R(i, 53) * 15, 10 + R(i, 54) * 9, i, 0.3, 7, t)} fill={i % 3 ? "#e8907a" : "#b8689c"} opacity={0.65} />)}
          <Eritrosit x={960 + Math.sin(t * 0.5) * 18} y={725} r={255} tilt={0.3} rot={-4} S={S} t={t} w={nada} seed={2} />
          {[[300, 790, 130, 0.55, 20, 6], [1620, 700, 120, 0.4, -28, 8], [80, 960, 110, 0.5, 10, 11], [1880, 930, 120, 0.45, 40, 12]].map(([x0, y0, r0, ti, ro, sd], i) => <Eritrosit key={i} x={x0 + t * 26} y={y0} r={r0} tilt={ti} rot={ro} S={S} t={t} w={seg(t, br - 1.4 + i * 0.25, br + 0.3 + i * 0.25) > 0.5 ? DARAH : GELAP_DARAH} seed={sd} />)}
          {Array.from({ length: 14 }, (_, i) => { const u = clamp((t - d - i * 0.17) / 1.4); const x0 = 420 + R(i, 3) * 1080, y0 = 90 + R(i, 4) * 200, x1 = 800 + (i % 5) * 80, y1 = 640 + Math.floor(i / 5) * 75; return <Butiran key={i} x={mix(x0, x1, u) + Math.sin(t * 2 + i) * 10 * (1 - u)} y={mix(y0, y1, u)} r={17} />; })}
          {t > l - 0.2 && <Cahaya x={960} y={720} r={330} c="#7ffff0" o={0.4 * seg(t, l - 0.2, l + 0.1) * (1 - seg(t, l + 0.6, l + 1.4))} />}
          {merah > 0.2 && <Cahaya x={960} y={730} r={620} c="#ff7048" o={0.28 * merah} />}
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={["#14020a", "#2e0616", "#5a1028"]} tebal={160} blur={9} seed={93} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s23: jantung sebagai aula merah tua, cakram terlontar lewat katup; peta siang dengan jam pasir dan putaran */
const S23a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1500, 260]; const h = kata(word, "heart", 0.8), body = kata(word, "body", 2.4);
  const remas = Math.max(0, Math.sin((t - h) * 4.6)) * (t > h - 0.3 ? 1 : 0.2); const lontar = seg(t, h + 0.4, body + 0.6, Easing.in(Easing.cubic));
  return (
    <Palet p={JANTUNG}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.3}><Langit S={S} t={t} kuat={0.55} /><SinarBesar x={S[0]} y={S[1]} rx={240} ry={220} t={t} rot={-10} o={0.75} warna={["#fff0e0", "#ffb890", "#e05040"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Pembuluh p={[[900, 560], [1250, 420], [1700, 760], [2300, 420]]} lebar={300} S={S} t={t * 1.8} seed={13} n={7} />
          <Jantung x={620} y={590} r={310} S={S} remas={remas} />
          <Protagonis x={mix(700, 1900, lontar)} y={540 + Math.sin(lontar * 3.14) * 40} r={mix(110, 150, lontar)} tilt={mix(0.3, 0.6, lontar)} S={S} t={t} />
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "atas", "bawah"]} jenis="gumpal" warna={["#140206", "#360612", "#6a1022"]} tebal={170} blur={9} seed={95} rapat={0.8} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S23b: React.FC = () => {
  const { t, word, cam } = useShot(); const m = kata(word, "minute", 3);
  const p = t < m + 0.4 ? seg(t, 0.2, m + 0.4, Easing.linear) : (t - m - 0.4) * 0.55;
  const laps = Math.floor(Math.max(0, p)), pasir = Math.min(1, p);
  return (
    <Palet p={SIANG}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={1}>
          <Peta t={t} nyala={[0.5, 0.5, 0.5, 0.5]} pos={p % 1} hari={0} sorotHari={0}>
            <g transform="translate(960 560)">
              <path d={kotak(-86, -178, 172, 26, 13)} fill="#c89ae0" /><path d={kotak(-86, 152, 172, 26, 13)} fill="#c89ae0" />
              <path d="M-68 -152H68Q68 -60 14 -6V6Q68 60 68 152H-68Q-68 60 -14 6V-6Q-68 -60 -68 -152Z" fill="#cfe8ff" opacity={0.28} />
              <clipPath id="cdJam"><path d="M-62 -146H62Q62 -62 10 -8H-10Q-62 -62 -62 -146Z" /></clipPath><rect x={-70} y={mix(-130, -6, pasir)} width={140} height={150} fill="#ffd23f" clipPath="url(#cdJam)" />
              <path d={`M-62 152Q-58 ${mix(150, 62, pasir)} 0 ${mix(150, 46, pasir)}Q58 ${mix(150, 62, pasir)} 62 152Z`} fill="#ffd23f" />
              {pasir < 1 && <rect x={-3} y={-8} width={6} height={150} fill="#ffe478" />}
            </g>
            {Array.from({ length: Math.min(6, laps) }, (_, i) => <ellipse key={i} cx={960} cy={560} rx={648 + i * 26} ry={326 + i * 18} fill="none" stroke="#ffe24a" strokeWidth={9} opacity={0.5 - i * 0.06} />)}
          </Peta>
          <TerangSiang />
        </Lapis>
        <Lapis cam={cam} d={0.5}><SinarBesar x={960} y={-120} rx={320} ry={220} t={t} rot={0} warna={["#ffffff", "#fff4c8", "#ffc870"]} o={0.85} /></Lapis>
        <Lapis cam={cam} d={1.25}><Bingkai t={t} sisi={["bawah", "kanan"]} jenis="daun" warna={DAUN_SIANG} tebal={160} blur={7} seed={97} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s24: tumpukan koin di pembuluh lebar; jalan menyempit jadi kapiler di antara serat otot tembaga */
const S24a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1500, 300]; const st = kata(word, "stack", 2.4);
  const rapat = seg(t, st - 0.8, st + 0.5, Easing.out(Easing.back(1.2)));
  return (
    <Palet p={ANGGUR}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={0.7} sel={false}>
            {[[560, 540, 0], [1330, 600, 1], [-160, 470, 2]].map(([cx, cy, kk]) => <g key={kk} transform={`translate(${t * 30} 0)`}>{Array.from({ length: 6 }, (_, i) => { const j = i - 2.5; return <Eritrosit key={i} x={cx + j * mix(150, 74, rapat) + (1 - rapat) * R(i + kk * 9, 3) * 60} y={cy + (1 - rapat) * (R(i + kk * 7, 4) - 0.5) * 260 + j * 5} r={150} tilt={0.82} rot={90 + (1 - rapat) * (R(i + kk, 5) - 0.5) * 70} S={S} t={t} seed={i + kk * 20} />; })}</g>)}
          </Lorong>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={ANGGUR_GELAP} tebal={160} blur={8} seed={99} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S24b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1700, 380]; const n = kata(word, "narrower", 5);
  const x = mix(300, 1020, seg(t, 0.5, n));
  return (
    <Palet p={OTOT}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.4}><Langit S={S} t={t} kuat={0.5} /><SinarBesar x={S[0]} y={S[1]} rx={220} ry={200} t={t} rot={0} o={0.75} warna={["#fff4e0", "#ffcf8a", "#e8904a"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <SeratOtot y={90} h={260} S={S} t={t} x0={900} /><SeratOtot y={990} h={260} S={S} t={t + 1} x0={900} />
          <Kapiler y={540} kiri={600} kanan={190} mulai={620} ujung={1320} S={S} />
          {[0, 1, 2, 3].map((i) => <Eritrosit key={i} x={90 + i * 70 + ((t * 30) % 60)} y={400 + i * 90} r={96} tilt={0.5} rot={i * 40} S={S} t={t} seed={i + 3} />)}
          <Protagonis x={x} y={540} r={150} S={S} t={t} tilt={0.14} rot={-4} />
          {t > n - 0.4 && <g opacity={seg(t, n - 0.4, n)}><path d={kotak(1560, 445, 11, 190, 5)} fill="#ffe24a" /><path d={kotak(1536, 445, 60, 10, 5)} fill="#ffe24a" /><path d={kotak(1536, 625, 60, 10, 5)} fill="#ffe24a" /><path d={kotak(x - 205, 390, 11, 300, 5)} fill="#ffe24a" /><path d={kotak(x - 229, 390, 60, 10, 5)} fill="#ffe24a" /><path d={kotak(x - 229, 680, 60, 10, 5)} fill="#ffe24a" /></g>}
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri"]} jenis="gumpal" warna={OTOT_GELAP} tebal={170} blur={9} seed={101} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s25: mulut kapiler dekat; jaring pegas, lipat seperti parasut, lewat, memantul */
const S25a: React.FC = () => {
  const { t, dur, cam } = useShot(); const S: V2 = [1600, 360]; const maju = seg(t, 0.2, 1.4, Easing.out(Easing.back(1.5)));
  return (
    <Palet p={OTOT}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.4}><Langit S={S} t={t} kuat={0.5} /></Lapis>
        <Lapis cam={cam} d={1}>
          <SeratOtot y={60} h={300} S={S} t={t} /><SeratOtot y={1030} h={300} S={S} t={t + 1} />
          <Kapiler y={540} kiri={620} kanan={210} mulai={760} ujung={1240} S={S} />
          <Lipat x={mix(520, 900, maju)} y={540} r={215} tinggi={mix(600, 380, maju)} lipat={seg(t, 1, dur) * 0.3} S={S} t={t} />
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri"]} jenis="gumpal" warna={OTOT_GELAP} tebal={160} blur={9} seed={103} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S25b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1600, 360]; const sp = kata(word, "springy", 0.4), fo = kata(word, "fold", 2.6);
  const keluar = kata(word, "back", 6.6);
  const x = t < keluar ? mix(840, 1330, seg(t, fo - 0.2, keluar)) : mix(1330, 1660, seg(t, keluar, keluar + 0.7));
  const lipat = seg(t, fo - 0.4, fo + 0.8) * (1 - seg(t, keluar + 0.1, keluar + 0.8, Easing.out(Easing.back(2.2))));
  return (
    <Palet p={OTOT}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.4}><Langit S={S} t={t} kuat={0.5} /></Lapis>
        <Lapis cam={cam} d={1}>
          <SeratOtot y={60} h={300} S={S} t={t} /><SeratOtot y={1030} h={300} S={S} t={t + 1} />
          <Kapiler y={540} kiri={620} kanan={210} mulai={760} ujung={1000} S={S} />
          <Lipat x={x} y={540} r={215} tinggi={x > 880 && t < keluar + 0.4 ? 200 : 420} lipat={lipat} S={S} t={t} jaring={seg(t, sp - 0.2, sp + 0.5)} />
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri"]} jenis="gumpal" warna={OTOT_GELAP} tebal={160} blur={9} seed={105} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s26: serat otot bekerja, manik oksigen habis; hemoglobin melepas, manik menyeberang, serat menyala */
const S26: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const fast = kata(word, "fast", 3.4), lets = kata(word, "lets", 4.6), work = kata(word, "work", 8.4);
  const tarik = 1 + Math.max(0, Math.sin(t * 3.2)) * 0.04;
  return (
    <Palet p={OTOT}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={0.4}><Langit S={S} t={t} kuat={0.45} /><SinarBesar x={S[0]} y={S[1] - 80} rx={300} ry={160} t={t} rot={0} o={0.6} warna={["#fff4e0", "#ffcf8a", "#e8904a"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <g transform={`translate(960 150) scale(1 ${tarik}) translate(-960 -150)`}><SeratOtot y={150} h={330} S={S} t={t} terang={seg(t, work - 1, work)} /></g>
          <Kapiler y={555} kiri={300} kanan={300} mulai={900} ujung={1000} S={S} tebal={52} />
          <g transform={`translate(960 925) scale(1 ${tarik}) translate(-960 -925)`}><SeratOtot y={925} h={330} S={S} t={t + 0.9} terang={seg(t, work - 1, work)} /></g>
          {Array.from({ length: 16 }, (_, i) => { const habis = seg(t, 0.4 + i * 0.18, fast + 0.4 + i * 0.05); return <Butiran key={i} x={130 + i * 112} y={(i % 2 ? 900 : 170) + Math.sin(i * 3) * 55} r={15} o={Math.max(0, 1 - habis * 1.1) + seg(t, lets + 1 + i * 0.12, lets + 1.6 + i * 0.12) * 0.9} />; })}
          {[[560, 1], [1180, 2], [1760, 3]].map(([x0, kk]) => <Eritrosit key={kk} x={x0 + t * 18} y={555} r={118} tilt={0.4} rot={kk * 25} S={S} t={t} w={t > lets + kk * 0.4 ? GELAP_DARAH : DARAH} seed={kk} />)}
          <Protagonis x={820 + t * 18} y={555} r={135} S={S} t={t} />
          {Array.from({ length: 12 }, (_, i) => { const u = clamp((t - lets - i * 0.22) / 1.5); if (u <= 0 || u >= 1) return null; const x = 620 + (i % 5) * 190; return <Butiran key={`u${i}`} x={x + t * 14} y={mix(555, i % 2 ? 860 : 220, u)} r={17} />; })}
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="gumpal" warna={OTOT_GELAP} tebal={150} blur={9} seed={107} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s27: kembali merah anggur gelap; hantu biru dicoret; peta siang dengan cincin putaran dan penanda hari */
const S27a: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const S: V2 = [300, 300]; const dk = kata(word, "darker", 1);
  const g = seg(t, 0.2, dk + 0.5), x = mix(1250, 800, seg(t, 0, dur));
  return (
    <Palet p={ANGGUR}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={-0.6} sel={false}>
            <Protagonis x={x} y={540} r={235} S={S} t={t} />
            <g opacity={g}><Eritrosit x={x} y={540} r={235} tilt={0.3} rot={-16} S={S} t={t} w={GELAP_DARAH} seed={1} /></g>
            <Eritrosit x={mix(1750, 1450, seg(t, 0, dur))} y={650} r={110} tilt={0.55} rot={30} S={S} t={t} w={GELAP_DARAH} seed={5} />
            <Eritrosit x={mix(1900, 1650, seg(t, 0, dur))} y={330} r={90} tilt={0.5} rot={-20} S={S} t={t} w={GELAP_DARAH} seed={7} />
          </Lorong>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "kanan"]} jenis="sel" warna={ANGGUR_GELAP} tebal={170} blur={8} seed={109} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S27b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 200]; const b = kata(word, "blue", 0.8);
  return (
    <Palet p={ANGGUR}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={-0.3} sel={false}>
            <Eritrosit x={620} y={540} r={240} tilt={0.3} rot={-16} S={S} t={t} w={GELAP_DARAH} seed={1} />
            <g opacity={0.85 * (1 - seg(t, b + 0.7, b + 1.4))}><Eritrosit x={1340} y={540} r={240} tilt={0.3} rot={-16} S={S} t={t} w={["#0c2a66", "#1c50a8", "#4a8ce0", "#b8e0ff"]} seed={3} /><Coret x={1340} y={540} r={270} p={seg(t, b - 0.1, b + 0.35)} /></g>
          </Lorong>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="sel" warna={ANGGUR_GELAP} tebal={160} blur={8} seed={111} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S27c: React.FC = () => {
  const { t, dur, cam } = useShot();
  const p = t * 0.5; const hari = seg(t, 0.4, dur, Easing.linear) * 0.4;
  return (
    <Palet p={SIANG}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={1}>
          <Peta t={t} nyala={[0.6, 0.6, 0.6, 0.4]} pos={p % 1} hari={hari} sorotHari={1}>{Array.from({ length: Math.min(6, Math.floor(p * 1.6)) }, (_, i) => <ellipse key={i} cx={960} cy={560} rx={648 + i * 24} ry={326 + i * 16} fill="none" stroke="#ff8a6a" strokeWidth={8} opacity={0.5 - i * 0.06} />)}</Peta>
          <TerangSiang />
        </Lapis>
        <Lapis cam={cam} d={0.5}><SinarBesar x={960} y={-120} rx={320} ry={220} t={t} rot={0} warna={["#ffffff", "#fff4c8", "#ffc870"]} o={0.85} /></Lapis>
        <Lapis cam={cam} d={1.25}><Bingkai t={t} sisi={["bawah", "kanan"]} jenis="daun" warna={DAUN_SIANG} tebal={160} blur={7} seed={113} /></Lapis>
      </Frame>
    </Palet>
  );
};

export const babCD = {
  s17: [
    shot(S17a, k({ labels: { "NOT FINISHED": [960, 280, "none"] }, from: [960, 540] }, [{ at: 0, x: 700, y: 500, z: 1.3 }, { at: "finished", x: 960, y: 580, z: 1.2 }, { at: "akhir", x: 1200, y: 640, z: 1.3, e: "rata" }])),
    shot(S17b, k({ labels: { LEFTOVERS: [640, 220, "none"], "POWER STATIONS": [1300, 220, "none"] } }, [{ at: 0, x: 860, y: 530, z: 1.05 }, { at: "leftover", x: 960, y: 530, z: 1.25 }, { at: "akhir", x: 960, y: 530, z: 1.3, e: "rata" }])),
  ],
  s18: [
    shot(S18a, k({ labels: { "1-2 DAYS": [960, 290, "none"] } }, [{ at: 0, x: 900, y: 530, z: 1.3 }, { at: "akhir", x: 900, y: 540, z: 1.0 }])),
    shot(S18b, k({ labels: { "20-30% SHED": [1480, 300, "none"] } }, [{ at: 0, x: 960, y: 530, z: 1.2 }, { at: "akhir", x: 1000, y: 520, z: 1.05, e: "rata" }])),
  ],
  s19: [
    shot(S19a, k({ labels: { "7-8 MICRONS": [960, 160, "none"], "THICK RIM": [1250, 330], "NO HOLE": [960, 340] } }, [{ at: 0, x: 960, y: 520, z: 1.25 }, { at: "thousandths", x: 960, y: 560, z: 1.05 }, { at: "rim", x: 1080, y: 500, z: 1.3 }, { at: "hole", x: 960, y: 520, z: 1.15 }, { at: "akhir", x: 960, y: 520, z: 1.1, e: "rata" }])),
    null,
    shot(S19b, k({ labels: { "MORE SURFACE": [570, 140, "none"], "PER VOLUME": [570, 225, "none"] }, from: [960, 520] }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "surface", x: 800, y: 520, z: 1.15 }, { at: "akhir", x: 760, y: 520, z: 1.18, e: "rata" }])),
  ],
  s20: [
    shot(S20, k({ labels: { "USES SOME?": [580, 200], "USES NONE": [1270, 200] } }, [{ at: 0, x: 700, y: 520, z: 1.25 }, { at: "none", x: 960, y: 520, z: 1.05 }, { at: "way", x: 960, y: 520, z: 1.0 }, { at: "akhir", x: 960, y: 520, z: 1.05, e: "rata" }])),
    null,
    shot(S20c, k({ labels: "own", from: [960, 520] }, [{ at: 0, x: 620, y: 520, z: 1.3 }, { at: "spark", x: 1300, y: 540, z: 1.25 }, { at: "akhir", x: 960, y: 530, z: 1.0 }])),
  ],
  s21: [
    shot(S21a, k({ labels: "own", from: [960, 520] }, [{ at: 0, x: 960, y: 520, z: 0.9 }, { at: "million", x: 960, y: 520, z: 1.25 }, { at: "four-1.2", x: 960, y: 520, z: 1.15 }, { at: "billion", x: 960, y: 520, z: 1.0 }, { at: "akhir", x: 960, y: 520, z: 0.92, e: "rata" }])),
    null,
    shot(S21b, k({ labels: "own" }, [{ at: 0, x: 600, y: 560, z: 1.35 }, { at: "begun", x: 800, y: 560, z: 1.15 }, { at: "akhir", x: 960, y: 560, z: 1.05, e: "rata" }])),
  ],
  s22: [
    shot(S22a, k({ labels: { "AIR SAC": [1450, 300] }, from: [960, 540] }, [{ at: 0, x: 1000, y: 440, z: 1.0 }, { at: 2, x: 800, y: 560, z: 1.1 }, { at: "akhir", x: 1060, y: 600, z: 1.15, e: "rata" }])),
    shot(S22b, k({ labels: { "LOCKS ON": [1360, 560, "none"], "BRIGHT RED": [520, 540, "none"] }, from: [960, 700] }, [{ at: 0, x: 960, y: 480, z: 1.1 }, { at: "locks", x: 960, y: 640, z: 1.3 }, { at: "bright", x: 960, y: 600, z: 1.0 }, { at: "akhir", x: 960, y: 600, z: 1.0, e: "rata" }])),
    null,
  ],
  s23: [
    shot(S23a, k({ labels: { HEART: [1060, 270, "left"] } }, [{ at: 0, x: 680, y: 580, z: 1.25 }, { at: "heart+0.6", x: 760, y: 560, z: 1.15 }, { at: "body+0.8", x: 1300, y: 540, z: 1.1 }, { at: "akhir", x: 1400, y: 540, z: 1.12, e: "rata" }])),
    shot(S23b, k({ labels: { "ABOUT 1 MINUTE": [960, 150, "none"] }, from: [960, 560] }, [{ at: 0, x: 960, y: 560, z: 1.2 }, { at: "minute", x: 960, y: 560, z: 1.05 }, { at: "akhir", x: 960, y: 560, z: 1.0, e: "rata" }])),
  ],
  s24: [
    shot(S24a, k({ labels: { STACKED: [960, 190, "none"] } }, [{ at: 0, x: 620, y: 540, z: 1.2 }, { at: "akhir", x: 1250, y: 560, z: 1.15 }])),
    shot(S24b, k({ labels: { CAPILLARY: [1560, 400], NARROWER: [1700, 780, "none"] }, from: [1000, 540] }, [{ at: 0, x: 700, y: 540, z: 1.0 }, { at: "capillaries", x: 1000, y: 540, z: 1.1 }, { at: "narrower", x: 1250, y: 540, z: 1.2 }, { at: "akhir", x: 1260, y: 540, z: 1.22, e: "rata" }])),
  ],
  s25: [
    shot(S25a, k({}, [{ at: 0, x: 900, y: 540, z: 1.2 }, { at: "akhir", x: 1000, y: 540, z: 1.35 }])),
    shot(S25b, k({ labels: { FOLDS: [640, 180, "none"], "SPRINGS BACK": [1400, 180, "none"] }, from: [1000, 540] }, [{ at: 0, x: 940, y: 540, z: 1.2 }, { at: "fold", x: 1000, y: 540, z: 1.2 }, { at: "back", x: 1300, y: 540, z: 1.15 }, { at: "akhir", x: 1440, y: 540, z: 1.1, e: "rata" }])),
  ],
  s26: [shot(S26, k({ labels: { "USED FAST": [520, 260, "none"], "LETS GO": [1360, 390, "none"] } }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "fast", x: 760, y: 420, z: 1.25 }, { at: "lets", x: 1000, y: 555, z: 1.3 }, { at: "work", x: 960, y: 540, z: 1.05 }, { at: "akhir", x: 960, y: 540, z: 1.02, e: "rata" }])), null],
  s27: [
    shot(S27a, k({ labels: { "DARKER RED": [960, 190, "none"] } }, [{ at: 0, x: 1200, y: 540, z: 1.2 }, { at: "akhir", x: 860, y: 540, z: 1.15 }])),
    shot(S27b, k({ labels: { "NEVER BLUE": [960, 180, "none"] } }, [{ at: 0, x: 980, y: 540, z: 1.05 }, { at: "akhir", x: 1100, y: 540, z: 1.15 }])),
    shot(S27c, k({ labels: { "DAY AFTER DAY": [960, 600, "none"] } }, [{ at: 0, x: 960, y: 560, z: 1.15 }, { at: "akhir", x: 960, y: 560, z: 1.0 }])),
  ],
};

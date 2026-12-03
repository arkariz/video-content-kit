// Scene s33-s43: harga yang dibayar, celah limpa (Short 2), akhir, daur ulang, jawaban, dan ajakan.
// Dinding sinus: sel panjang sejajar dengan juluran samping dan simpai serat (C55); celah digambar lebih lebar dari nyata.
import React from "react";
import { Easing } from "remotion";
import { Pill, R, cast, clamp, mix, pop, seg, shot, useShot } from "@r3";
import type { V2 } from "@r3/art";
import { DARAH, DindingSinus, Eritrosit, GADING, Pembuluh, SelMuda, SelTua, TulangSpons } from "./biologi";
import { Alas, Angka, Buku, Butiran, Hemoglobin, JaringRangka, OrganBukit, Perakit, Protagonis, Protein, kotak } from "./aset";
import { Dalam, Kulit, Layar, Lembah, Lorong, Panggung, Pulau, Pulpa, Sumsum } from "./latar";
import { Peta } from "./peta";
import { Keping, Limfosit } from "./penghuni";
import { Arus, bulat, gumpal, tirus } from "./dunia";
import { Cahaya, HeroLontar, Langit, MakrofagKaya, Organ, SelTerobosKaya, W, Warna, pudar, sabit } from "./sinema";
import { kata } from "./bab1";
import { Paket } from "./bab2";

const { Aksolotl } = cast.T07;
const GELAP_DARAH: Warna = ["#26020f", "#560622", "#8e1238", "#c8485c"];

/* s33 */
const S33a: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [1380, 330]; const p = seg(t, 0, dur + 0.4);
  return (
    <Layar t={t} dur={dur}>
      <Lorong S={S} t={t} arus={0.8} sel={false}>
        <g opacity={1 - p * 0.55} transform={`translate(${-p * 240} ${p * 30})`}><Alas x={420} y={650} w={330} S={S} t={t} tinggi={90} /><Buku x={420} y={510} s={140} S={S} t={t} /></g>
        <Protagonis x={mix(820, 1420, p)} y={500} r={210} S={S} t={t} />
      </Lorong>
    </Layar>
  );
};
export const Jepit: React.FC<{ x: number; y: number; r: number; k: number; S: V2 }> = ({ x, y, r, k, S }) => {
  const h = r * 0.82, p = h * (1 - k * 0.72);
  const d = `M${x - r * (1 + k * 0.24)} ${y}C${x - r * (1 + k * 0.24)} ${y - h} ${x - r * 0.35} ${y - h * 1.02} ${x} ${y - p}C${x + r * 0.35} ${y - h * 1.02} ${x + r * (1 + k * 0.24)} ${y - h} ${x + r * (1 + k * 0.24)} ${y}C${x + r * (1 + k * 0.24)} ${y + h} ${x + r * 0.35} ${y + h * 1.02} ${x} ${y + p}C${x - r * 0.35} ${y + h * 1.02} ${x - r * (1 + k * 0.24)} ${y + h} ${x - r * (1 + k * 0.24)} ${y}Z`;
  return <g><Organ d={d} x={x} y={y} r={r} w={DARAH} S={S} terang>{[-1, 1].map((s) => <path key={s} d={bulat(x + s * r * (0.32 + k * 0.24), y, r * (0.42 - k * 0.1), r * 0.34)} fill={DARAH[1]} opacity={0.65} />)}</Organ><path d={sabit(x, y, r * 0.85, r * 0.7, -120, -64, 0.07)} fill="#ffdcc4" opacity={0.85} /><path d={sabit(x, y, r * 1.03, r * 0.84, 22, 72, 0.045)} fill="#ffe24a" /></g>;
};
const S33b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1340, 300]; const dv = kata(word, "divide", 2.4);
  const k = t < dv + 0.3 ? seg(t, dv - 1.6, dv + 0.3) : 1 - seg(t, dv + 0.4, dv + 0.9, Easing.out(Easing.back(2.6)));
  return (
    <Layar t={t} dur={dur} z={[1.02, 1.08]}>
      <Lorong S={S} t={t} arus={0.4} sel={false}><g transform={`translate(${Math.sin(t * 30) * 5 * (t > dv - 0.6 && t < dv + 0.4 ? 1 : 0)} 0)`}><Jepit x={960} y={530} r={280} k={k * 0.85} S={S} /></g>
        <g opacity={seg(t, dv - 1.6, dv - 0.8)}><path d="M960 250V810" stroke="#fff3d0" strokeWidth={9} strokeDasharray="28 24" strokeLinecap="round" fill="none" />{t > dv + 0.2 && <g transform={`translate(960 280) scale(${pop(t, dv + 0.2, 0.3)})`}><circle r={66} fill="#12062e" /><path d="M-30 -30L30 30M30 -30L-30 30" stroke="#ff4f6e" strokeWidth={17} strokeLinecap="round" /></g>}</g></Lorong>
    </Layar>
  );
};
const S33c: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1300, 240]; const m = kata(word, "marrow", 3.6);
  const belah = seg(t, 0.8, 2.2), naik = seg(t, 2.2, dur + 0.3);
  return (
    <Layar t={t} dur={dur} z={[1.1, 1]} c={[800, 600]}>
      <Sumsum S={S} t={t} kosong={[[720, 600, 340]]} pembuluh={false}>
        <Pembuluh p={[[-190, 260], [500, 150], [1200, 420], [2100, 220]]} lebar={220} S={S} t={t} seed={17} n={9} />
        <SelMuda x={mix(700, 560, belah)} y={mix(680, 710, belah)} r={mix(190, 150, belah)} tahap={0} S={S} t={t} seed={52} />
        {belah > 0.05 && <SelMuda x={mix(720, 900, belah) + naik * 420} y={mix(670, 640, belah) - naik * 330} r={mix(170, 105, naik)} tahap={naik > 0.6 ? 2 : 1} S={S} t={t} seed={54} />}
        <Pulau x={1500} y={720} r={96} S={S} t={t} />
      </Sumsum>
    </Layar>
  );
};

/* s34: tidak ada protein baru */
const S34a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1250, 300]; const bd = kata(word, "builders", 1.8), pr = kata(word, "proteins", 5);
  const hilangBuku = seg(t, 0.4, 1.4), hilang = seg(t, bd - 0.2, bd + 0.9), retak = seg(t, pr - 0.8, pr + 0.2);
  return (
    <Layar t={t} dur={dur} pan={[-50, 0]}>
      <Dalam S={S} t={t} w={["#46020f", "#a8081f", "#d82430", "#ff8a3c"]}>
        <Cahaya x={1000} y={520} r={760} c="#ff8a4a" o={0.25} />
        {Array.from({ length: 26 }, (_, i) => <g key={`hb${i}`} opacity={0.4}><Hemoglobin x={R(i, 61) * 1900 + Math.sin(t * 0.7 + i) * 14} y={i % 2 ? 90 + R(i, 62) * 190 : 800 + R(i, 62) * 200} s={22 + R(i, 63) * 22} S={S} t={t} seed={i + 70} /></g>)}
        <Organ d={kotak(260, 520, 430, 52, 26)} x={475} y={546} r={60} w={W.nila} S={S} terang /><Organ d={kotak(1180, 700, 620, 58, 28)} x={1490} y={729} r={70} w={W.nila} S={S} terang />
        <g opacity={1 - hilangBuku} transform={`translate(0 ${-hilangBuku * 120})`}><Buku x={475} y={400} s={130} S={S} t={t} /></g>
        <path d={kotak(375, 300, 200, 220, 18)} fill="none" stroke="#ffe0c8" strokeWidth={7} strokeDasharray="22 20" strokeLinecap="round" opacity={hilangBuku * 0.8} />
        {[1290, 1500, 1700].map((x, i) => <g key={i}><g opacity={1 - hilang} transform={`translate(0 ${-hilang * 100})`}><Perakit x={x} y={620} s={74} S={S} t={t} kerja={1 - hilang} /></g><ellipse cx={x} cy={688} rx={74} ry={15} fill="none" stroke="#ffe0c8" strokeWidth={6} strokeDasharray="18 16" opacity={hilang * 0.75} /></g>)}
        <Protein x={920} y={520} s={130} jenis={1} S={S} t={t} retak={retak} />
        {t > pr - 0.2 && <path d={kotak(700, 790, 440 * seg(t, pr, pr + 0.8), 16, 8)} fill="#4c347c" />}
      </Dalam>
    </Layar>
  );
};
const S34b: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [1260, 320]; const aus = seg(t, 0.4, dur);
  return (
    <Layar t={t} dur={dur} z={[1, 1.08]}>
      <Dalam S={S} t={t} w={["#46020f", "#a8081f", "#d82430", "#ff8a3c"]}>
        <Cahaya x={1000} y={520} r={760} c="#ff8a4a" o={0.25} />
        {Array.from({ length: 22 }, (_, i) => <g key={`hb${i}`} opacity={0.4}><Hemoglobin x={R(i, 64) * 1900 + Math.sin(t * 0.7 + i) * 14} y={i % 2 ? 90 + R(i, 65) * 240 : 810 + R(i, 65) * 190} s={22 + R(i, 66) * 22} S={S} t={t} seed={i + 40} /></g>)}
        <Organ d={kotak(300, 650, 1420, 60, 30)} x={1010} y={680} r={80} w={W.nila} S={S} terang />
        {[470, 740, 1010, 1280, 1550].map((x, i) => <g key={i}><Protein x={x} y={555} s={92} jenis={i} S={S} t={t} /><g opacity={clamp(aus * 5 - i * 0.7)}>{[0, 1, 2].map((j) => <path key={j} d={gumpal(x - 36 + j * 34, 535 + (j % 2) * 34, 17, 10, i * 3 + j, 0.45, 6)} fill="#1c0420" opacity={0.7} />)}</g></g>)}
      </Dalam>
    </Layar>
  );
};

/* s35: keausan */
export const Gelembung: React.FC<{ x: number; y: number; r: number; S: V2 }> = ({ x, y, r, S }) => <Organ d={bulat(x, y, r)} x={x} y={y} r={r} w={DARAH} S={S} terang />;
const S35a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1300, 300]; const fifth = kata(word, "fifth", 7.4), bub = kata(word, "bubbles", 3.2);
  const p = seg(t, bub - 0.4, fifth + 0.8);
  const bentur = Math.exp(-(((t % 2) - 1) ** 2) * 14);
  const x = 880 + Math.sin(t * 1.7) * 90, y = 540 + Math.sin(t * 3.14) * 120, r = mix(260, 226, p);
  return (
    <Layar t={t} dur={dur} z={[1, 1.06]}>
      <Lorong S={S} t={t} arus={1.6}>
        <g transform={`translate(${x} ${y}) scale(${1 + bentur * 0.07} ${1 - bentur * 0.09}) translate(${-x} ${-y})`}><Protagonis x={x} y={y} r={r} S={S} t={t} tilt={mix(0.3, 0.14, p)} /></g>
        {Array.from({ length: 9 }, (_, i) => { const u = clamp((t - bub - i * 0.45) / 1.8); if (u <= 0 || u >= 1) return null; const a = i * 2.4; return <g key={i} opacity={1 - u}><Gelembung x={x + Math.cos(a) * mix(r * 0.9, r + 220, u) - u * 260} y={y + Math.sin(a) * mix(r * 0.7, r + 90, u)} r={30 - u * 10} S={S} /></g>; })}
      </Lorong>
    </Layar>
  );
};
export const Banding: React.FC<{ x: number; y: number; r: number; tekuk: number; S: V2; tua?: boolean }> = ({ x, y, r, tekuk, S, tua }) => {
  const w = r * (1 - tekuk * 0.42), h = r * (0.72 + tekuk * 0.28);
  const d = `M${x - w} ${y}C${x - w} ${y - h} ${x - w * 0.4} ${y - h} ${x} ${y - h * (1 - tekuk * 0.5)}C${x + w * 0.4} ${y - h} ${x + w} ${y - h} ${x + w} ${y}C${x + w} ${y + h} ${x + w * 0.4} ${y + h * 1.04} ${x} ${y + h}C${x - w * 0.4} ${y + h * 1.04} ${x - w} ${y + h} ${x - w} ${y}Z`;
  return <g><Organ d={d} x={x} y={y} r={r} w={tua ? GELAP_DARAH : DARAH} S={S} terang><path d={bulat(x, y + tekuk * h * 0.14, w * 0.46, h * 0.4)} fill={(tua ? GELAP_DARAH : DARAH)[1]} opacity={0.65} /></Organ><path d={sabit(x, y, w * 0.82, h * 0.8, -150, -100, 0.07)} fill="#ffdcc4" opacity={0.8} /></g>;
};
const S35b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 160]; const k = Math.max(0, Math.sin(t * 3.4));
  return (
    <Layar t={t} dur={dur}>
      <Panggung S={S} t={t} lantai={820}>
        <ellipse cx={590} cy={830} rx={260} ry={38} fill="#08021e" opacity={0.5} /><ellipse cx={1350} cy={830} rx={220} ry={32} fill="#08021e" opacity={0.5} />
        <Banding x={590} y={540} r={260} tekuk={k * 0.9} S={S} /><Banding x={1350} y={560} r={215} tekuk={k * 0.2} S={S} tua />
        <Angka x={590} y={275} teks="young" s={60} /><Angka x={1350} y={305} teks="old" s={60} />
      </Panggung>
    </Layar>
  );
};

/* s36: peta mendekati hari 120 */
const S36a: React.FC = () => {
  const { t, dur, word } = useShot(); const tw = kata(word, "twenty", 3.6);
  const h = mix(0.7, 0.97, seg(t, 0.3, tw + 0.6));
  return <Layar t={t} dur={dur} z={[1, 1.12]} c={[960, 760]}><Peta t={t * 0.6} nyala={[0.2, 0.2, 0.2, seg(t, tw - 0.4, tw + 0.6)]} pos={mix(0.48, 0.7, seg(t, 0, dur))} hari={h} sorotHari={0.6} malam={1} /></Layar>;
};
const S36b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 200]; const sp = kata(word, "spare", 1.8);
  const g = seg(t, 0.2, sp);
  return (
    <Layar t={t} dur={dur} z={[1.04, 1.1]}>
      <Panggung S={S} t={t} lantai={860}>
        <circle cx={960} cy={525} r={330} fill="#ffe24a" opacity={0.2 * g} />
        <circle cx={960} cy={525} r={330} fill="none" stroke="#ffe24a" strokeWidth={9} strokeDasharray="30 24" strokeDashoffset={-t * 30} strokeLinecap="round" opacity={g} />
        <Eritrosit x={960} y={525} r={mix(325, 250, g)} tilt={0.14} rot={-8} S={S} t={t} seed={2} />
      </Panggung>
    </Layar>
  );
};

/* ---------------- limpa ---------------- */
export type G = { x: number; y: number; r: number; gap: number; h: number; w: number; vx: number; vy: number };
export const geo = (vertical: boolean): G => (vertical ? { x: 1110, y: 620, r: 132, gap: 62, h: 195, w: 105, vx: 330, vy: -190 } : { x: 1130, y: 520, r: 232, gap: 104, h: 300, w: 190, vx: 960, vy: -345 });
const barisDari = (c: G): [number, number][] => { const a = c.y - c.gap / 2, b = c.y + c.gap / 2; return [[a - c.h * 1.5 - 42, c.h], [a - c.h / 2, c.h], [b + c.h / 2, c.h], [b + c.h * 1.5 + 42, c.h]]; };
export const sumber = (c: G): V2 => [c.x + c.vx * 0.42, c.y + c.vy * 0.2];
export const Dinding: React.FC<{ c: G; t: number; children?: React.ReactNode }> = ({ c, t, children }) => { const S = sumber(c); return (
  <g><DindingSinus x={c.x} baris={barisDari(c)} lebar={c.w} vx={c.vx} vy={c.vy} S={S} t={t} /><Cahaya x={c.x + c.w * 0.42} y={c.y} r={c.gap * 1.7} c="#ffe08a" o={0.75} />{children}</g>); };

/* s37: Short 2 */
const S37a: React.FC = () => {
  const { t, dur, word, vertical } = useShot(); const sp = kata(word, "spleen", 3.2); const c = geo(vertical), S = sumber(c);
  const p = seg(t, 0, dur + 0.2, Easing.in(Easing.quad));
  const x = mix(vertical ? 850 : 120, c.x - c.w * 0.5 - c.r * 0.9, p), y = mix(vertical ? 430 : 430, c.y, seg(t, 0, dur));
  return (
    <Layar t={t} dur={dur} z={[1, 1.1]} c={[c.x, c.y]}>
      <Pulpa S={S} t={t * 2} vertical={vertical}>
        <Dinding c={c} t={t} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${x - c.r * (0.9 + i * 0.12)} ${y + (i - 2) * c.r * 0.34})`}><path d={tirus([-c.r * 0.5, 0], [-c.r * (1.1 + (i % 3) * 0.3), 0], c.r * 0.075, 1)} fill={i % 2 ? "#ff7a8a" : "#ffc27a"} opacity={0.7} /></g>)}
        <Protagonis x={x} y={y} r={c.r * 0.72} S={S} t={t} tilt={0.3} />
      </Pulpa>
    </Layar>
  );
};
const S37b: React.FC = () => {
  const { t, dur, word, vertical } = useShot(); const less = kata(word, "less", 5), acr = kata(word, "across", 11.4);
  const c = geo(vertical), S = sumber(c); const tekan = Math.max(0, Math.sin(t * 2.2));
  const skala = seg(t, acr - 2.2, acr - 1);
  const x = c.x - c.w * 0.5 - c.r * 0.66 + tekan * c.r * 0.1, r = c.r * 0.72;
  return (
    <Layar t={t} dur={dur} z={[1.1, 1.24]} c={[c.x - c.w * 0.4, c.y]}>
      <Pulpa S={S} t={t} vertical={vertical} tetangga={false}>
        <Dinding c={c} t={t} />
        <g transform={`translate(${x} ${c.y}) scale(${1 - tekan * 0.07} ${1 + tekan * 0.05}) translate(${-x} ${-c.y})`}><Protagonis x={x} y={c.y} r={r} S={S} t={t} tilt={0.12} rot={-4} /></g>
        {t > less - 0.3 && <g opacity={seg(t, less - 0.3, less + 0.2)}><path d={kotak(c.x + c.w * 0.62, c.y - c.gap / 2, 10, c.gap, 5)} fill="#ffe24a" /><path d={kotak(c.x + c.w * 0.62 - 22, c.y - c.gap / 2, 54, 9, 4)} fill="#ffe24a" /><path d={kotak(c.x + c.w * 0.62 - 22, c.y + c.gap / 2 - 9, 54, 9, 4)} fill="#ffe24a" /></g>}
        {skala > 0 && <g opacity={skala}><path d={kotak(x - r - 48, c.y - r, 11, r * 2, 5)} fill="#ffe24a" />{Array.from({ length: Math.floor(seg(t, acr - 1.4, acr + 0.6) * 9) }, (_, i) => <path key={i} d={kotak(x - r - 74, c.y - r + (i * r * 2) / 8 - 4, 62, 9, 4)} fill="#ffe24a" />)}</g>}
      </Pulpa>
    </Layar>
  );
};

/* s38 */
const S38a: React.FC = () => {
  const { t, dur, word, vertical } = useShot(); const th = kata(word, "through", 3.6); const c = geo(vertical), S = sumber(c);
  const masuk = seg(t, 0.2, 1.4), p = seg(t, 1.2, th + 0.8, Easing.inOut(Easing.sin)), keluar = seg(t, th + 0.8, th + 1.6, Easing.out(Easing.back(1.8)));
  return (
    <Layar t={t} dur={dur} z={[1.12, 1.16]} c={[c.x, c.y]}>
      <Pulpa S={S} t={t} vertical={vertical} tetangga={false}>
        <Dinding c={c} t={t} />
        {p <= 0.01 ? <Protagonis x={mix(c.x - c.r * 2.6, c.x - c.w * 0.5 - c.r * 0.7, masuk)} y={c.y} r={c.r * 0.72} S={S} t={t} tilt={0.2} />
          : keluar <= 0 ? <g transform={`translate(${c.x - c.w * 0.08 + p * c.r * 0.12} ${c.y})`}><SelTerobosKaya r={c.r * 0.86} gap={c.gap} p={p} t={t} S={[S[0] - c.x, -c.r * 1.1]} /></g>
          : <Protagonis x={mix(c.x + c.r * 0.7, c.x + c.w * 0.6 + c.r * (vertical ? 0.8 : 1.5), keluar)} y={c.y - keluar * 26} r={c.r * 0.7} S={S} t={t} tilt={0.3} />}
      </Pulpa>
    </Layar>
  );
};
const S38b: React.FC = () => {
  const { t, dur, word, vertical } = useShot(); const c = geo(vertical), S = sumber(c);
  const dorong = Math.max(0, Math.sin((t - 0.4) * 3.6)) * (t < 4.2 ? 1 : 0.2);
  return (
    <Layar t={t} dur={dur} z={[1.14, 1.2]} c={[c.x - 60, c.y]}>
      <Pulpa S={S} t={t} vertical={vertical} tetangga={false}>
        <Dinding c={c} t={t} />
        <SelTua x={c.x - c.w * 0.5 - c.r * 0.34 + dorong * c.r * 0.2 + (1 - seg(t, 0, 0.9)) * -c.r * 2} y={c.y} r={c.r * 0.56} S={S} t={t} rot={-6} />
      </Pulpa>
    </Layar>
  );
};

/* s39 */
const S39a: React.FC = () => {
  const { t, dur, word, vertical } = useShot(); const m = kata(word, "macrophages", 4.2); const c = geo(vertical), S = sumber(c);
  const raih = seg(t, 0.6, m - 0.8, Easing.out(Easing.cubic)), tarik = seg(t, m - 0.4, m + 1.2);
  const sx = c.x - c.w * 0.5 - c.r * 0.34, mx = vertical ? 830 : 470, my = vertical ? 420 : 760, mr = vertical ? 88 : 170;
  const a = (Math.atan2(c.y - my, sx - mx) * 180) / Math.PI, j = Math.hypot(sx - mx, c.y - my);
  return (
    <Layar t={t} dur={dur} z={[1.1, 1.18]} c={[sx - 120, c.y + 120]}>
      <Pulpa S={S} t={t} vertical={vertical} tetangga={false}>
        <Dinding c={c} t={t} />
        <MakrofagKaya x={mx} y={my} r={mr} S={S} t={t} redam={0.18} lengan={[[a, mix(0.6, j / mr - 0.5, raih) * (1 - tarik) + 0.3 * tarik, 0.2], [a - 60, 0.9, 0.5], [a + 55, 0.8, -0.5], [150, 0.8, 0.4], [-150, 0.7, -0.4]]} />
        <SelTua x={mix(sx, mx + mr * 0.3, tarik)} y={mix(c.y, my - mr * 0.2, tarik)} r={c.r * mix(0.54, 0.32, tarik)} S={S} t={t} rot={-6} />
        {tarik > 0.8 && <path d={gumpal(mx + mr * 0.3, my - mr * 0.2, c.r * 0.46, c.r * 0.42, 5, 0.1, 9, t)} fill="#0b6a74" opacity={(tarik - 0.8) * 2.6} />}
      </Pulpa>
    </Layar>
  );
};
const S39b: React.FC = () => {
  const { t, dur, word, vertical } = useShot(); const b = kata(word, "billion", 3.4); const S: V2 = [960, 200];
  const titik = (i: number) => { const hati = i % 2, cx = vertical ? (hati ? 1070 : 850) : hati ? 1130 : 430, cy = vertical ? (hati ? 520 : 590) : hati ? 560 : 640, k = vertical ? 0.46 : 1; return [cx + (R(i, 3) - 0.5) * (hati ? 520 : 270) * k, cy + (R(i, 4) - 0.5) * (hati ? 230 : 220) * k] as const; };
  return (
    <Layar t={t} dur={dur} z={vertical ? [1, 1.02] : [1.1, 1]} c={vertical ? [960, 560] : [800, 560]}>
      <g>
        <Lembah S={S} t={t} tegak={vertical}>
          {Array.from({ length: 34 }, (_, i) => { const [x, y] = titik(i), k = (t * 1.1 + R(i, 5) * 1.6) % 1.6; if (k > 0.9 || t < 0.3 + (i / 34) * 2) return null; return <g key={i}><circle cx={x} cy={y} r={(14 + k * 34) * (vertical ? 0.4 : 1)} fill="#5ff0dc" opacity={(vertical ? 0.4 : 0.65) * (1 - k)} /><circle cx={x} cy={y} r={9 * (1 - k) * (vertical ? 0.55 : 1)} fill="#e01c30" /></g>; })}
        </Lembah>
      </g>
      {t > 0.4 && <Angka x={960} y={vertical ? 330 : 250} teks={`${Math.round(seg(t, 0.4, b + 0.4) * 100)} billion+`} s={vertical ? 76 : 112} c="#ffe24a" />}
      <Angka x={960} y={vertical ? 400 : 322} teks="every day" s={vertical ? 38 : 48} />
      <Pill x={vertical ? 830 : 330} y={vertical ? 684 : 470} text="SPLEEN" p={seg(t, 0.4, 0.7)} bg="#7a2c8c" ptr="none" size={vertical ? 32 : 42} />
      <Pill x={vertical ? 1130 : 1330} y={vertical ? 450 : 440} text="LIVER" p={seg(t, 0.6, 0.9)} bg="#a8503c" ptr="none" size={vertical ? 32 : 42} />
    </Layar>
  );
};

/* s40: callback */
export const Ceruk: React.FC<{ x: number; t: number; S: V2; tua: boolean; tarik: number; pudarP: number }> = ({ x, t, S, tua, tarik, pudarP }) => {
  const mx = x + 140, my = 560;
  return (
    <g opacity={pudarP}>
      <path d={gumpal(x, 560, 440, 360, tua ? 7 : 5, 0.06, 12)} fill="#33196e" opacity={0.95} />
      <MakrofagKaya x={mx} y={my} r={165} S={S} t={t} seed={tua ? 33 : 31} redam={tua ? 0.1 : 0.2} lengan={[[180, mix(1.5, 0.6, tarik), 0.45], [135, mix(1.0, 0.8, tarik), -0.6], [-135, mix(1.0, 0.7, tarik), 0.6], [30, 0.8, 0.4], [-45, 0.7, -0.4]]} />
      {tua ? <SelTua x={mix(x - 260, mx - 50, tarik)} y={my} r={mix(120, 76, tarik)} S={S} t={t} /> : <Paket x={mix(x - 260, mx - 50, tarik)} y={my} r={mix(92, 56, tarik)} S={S} t={t} />}
    </g>);
};
const S40a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [960, 170]; const z = kata(word, "zero", 2.6), tw = kata(word, "twenty", 5.6);
  return (
    <Layar t={t} dur={dur} z={[1, 1.05]}>
      <Panggung S={S} t={t} lantai={1040}>
        <Ceruk x={490} t={t} S={S} tua={false} tarik={seg(t, 0.8, z + 1)} pudarP={1} />
        <Ceruk x={1430} t={t} S={S} tua tarik={seg(t, tw - 0.4, tw + 1.8)} pudarP={seg(t, tw - 1.6, tw - 0.4)} />
      </Panggung>
    </Layar>
  );
};
const S40b: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [960, 220];
  return (
    <Layar t={t} dur={dur} z={[1.06, 1.12]}>
      <Panggung S={S} t={t} lantai={920}>
        <SelTua x={960} y={540} r={235} S={S} t={t * 0.4} />
        {Array.from({ length: 5 }, (_, i) => { const a = -2.7 + i * 1.28, on = Math.floor(t * 1.5 + i * 2.3) % 5 === 0; const x = 960 + Math.cos(a) * 420, y = 540 + Math.sin(a) * 300;
          return <g key={i}><circle cx={x} cy={y} r={on ? 96 : 70} fill="#ffe24a" opacity={on ? 0.22 : 0.05} /><circle cx={x} cy={y} r={56} fill={on ? "#ffd23f" : "#4c347c"} /><text x={x} y={y + 24} textAnchor="middle" fontFamily="'Avenir Next',sans-serif" fontWeight={800} fontSize={68} fill={on ? "#4a2a00" : "#c8b0ff"}>?</text></g>; })}
      </Panggung>
    </Layar>
  );
};

/* s41: besi kembali */
export const Besi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={34} fill="#ffb347" opacity={0.22} /><path d={gumpal(0, 0, 19, 16, 3, 0.15, 7)} fill="#7a4a1c" /><circle cx={5} cy={-5} r={7} fill="#ffc46a" /></g>;
const S41a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1560, 250]; const ir = kata(word, "iron", 0.8);
  const jalur = (u: number, ke: number): [number, number] => ke === 0 ? [mix(520, 1130, u), mix(700, 540, u) - Math.sin(u * 3.14) * 180] : [mix(520, 1900, u), mix(720, 470, u) + Math.sin(u * 6.28) * 90];
  return (
    <Layar t={t} dur={dur} pan={[-110, 0]}>
      <Lembah S={S} t={t}>
        <MakrofagKaya x={360} y={760} r={105} S={S} t={t} redam={0.2} lengan={[[-20, 1.1, 0.4], [-80, 0.9, -0.5], [40, 0.8, 0.4], [170, 0.7, -0.4]]} />
        {Array.from({ length: 12 }, (_, i) => { const u = clamp((t - ir - i * 0.34) / 3); if (u <= 0 || u >= 1) return null; const [x, y] = jalur(u, i % 3 === 0 ? 0 : 1); return <g key={i}><path d={`M${x - 46} ${y + 20}Q${x} ${y + 52} ${x + 46} ${y + 20}Q${x} ${y + 34} ${x - 46} ${y + 20}Z`} fill="#2cc27c" /><Besi x={x} y={y} /></g>; })}
        <g transform="translate(1130 510)"><Cahaya x={0} y={0} r={190} c="#ffc46a" o={0.55} /><path d={gumpal(0, 0, 100, 84, 12, 0.07, 10, t)} fill="#5c2418" /><path d={gumpal(4, -4, 86, 70, 13, 0.07, 10, t)} fill="#ffb066" opacity={0.4} />{[[-38, -14], [8, -34], [40, 2], [-8, 14], [-44, 28], [26, 36]].map(([a, b], i) => <Besi key={i} x={a} y={b} s={0.62 + 0.08 * Math.sin(t * 3 + i)} />)}</g>
      </Lembah>
    </Layar>
  );
};
const S41b: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [1320, 260]; const y = kata(word, "young", 1);
  const isi = seg(t, y - 0.4, dur);
  return (
    <Layar t={t} dur={dur} z={[1.12, 1.04]} c={[900, 540]}>
      <Sumsum S={S} t={t} kosong={[[780, 520, 520]]} tetangga={false}>
        <Pulau x={560} y={500} r={170} S={S} t={t} />
        <SelMuda x={1300} y={500} r={230} tahap={1} S={S} t={t} seed={66} />
        {Array.from({ length: Math.floor(isi * 14) }, (_, i) => <Hemoglobin key={i} x={1360 + Math.cos(i * 2.4) * (40 + (i % 4) * 34)} y={470 + Math.sin(i * 2.4) * (40 + (i % 4) * 32)} s={18} S={S} t={t} seed={i} />)}
        {Array.from({ length: 6 }, (_, i) => { const u = (t * 0.5 + i / 6) % 1; return <Besi key={i} x={mix(720, 1200, u)} y={mix(520, 510, u) - Math.sin(u * 3.14) * 120} s={0.85} />; })}
      </Sumsum>
    </Layar>
  );
};

/* s42: jawaban */
const S42a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [940, 290]; const why = kata(word, "why", 0.6), wk = kata(word, "worked", 7), cd = kata(word, "control", 2.6);
  const e = seg(t, 0.4, cd + 1.6), telan = seg(t, cd + 2.2, wk - 0.2);
  const x = 1200, y = 500, r = 270, arah = [-0.9, 0.43], d = mix(r * 1.16, r * 2.05, e);
  return (
    <Layar t={t} dur={dur} z={[1, 1.07]} c={[900, 560]}>
      <Sumsum S={S} t={t} kosong={[[x, y, r * 1.15], [x + arah[0] * d, y + arah[1] * d, 220]]} tetangga={false}>
        <MakrofagKaya x={180} y={640} r={175} S={S} t={t} lengan={[[-2, mix(1.0, 2.3, seg(t, cd + 1.2, cd + 2.2)) - telan * 1.4, 0.3], [-55, 0.9, 0.5], [48, 0.8, -0.5], [-140, 0.8, 0.4]]} />
        {telan <= 0 ? <HeroLontar x={x} y={y} r={r} ix={x + arah[0] * d} iy={y + arah[1] * d} S={S} t={t * 0.6} /> : <g><Retak x={x} y={y} r={r} S={S} t={t} /><Paket x={mix(x + arah[0] * d, 330, telan)} y={mix(y + arah[1] * d, 650, telan)} r={mix(r * 0.43, 62, telan)} S={S} t={t} /></g>}
        {t > why - 0.2 && <g><Cahaya x={960} y={230} r={120 + Math.sin(t * 5) * 12} c="#fff0a0" o={0.65} /><Angka x={960} y={285} teks="?" s={170} p={pop(t, why - 0.2, 0.3)} c="#ffe24a" /></g>}
      </Sumsum>
    </Layar>
  );
};
export const Retak: React.FC<{ x: number; y: number; r: number; S: V2; t: number }> = ({ x, y, r, S, t }) => <g><Organ d={gumpal(x, y, r, r * 0.9, 41, 0.07, 11, t)} x={x} y={y} r={r} w={["#57041a", "#a50e2a", "#ea3038", "#ff8e48"]} S={S} terang><path d={gumpal(x - r * 0.6, y + r * 0.28, r * 0.34, r * 0.3, 9, 0.1, 9, t)} fill="#a50e2a" opacity={0.7} /></Organ><path d={sabit(x, y, r * 0.84, r * 0.76, -112, -48, 0.065)} fill="#ffe4cc" opacity={0.9} /></g>;
const S42b: React.FC = () => {
  const { t, dur, word } = useShot(); const mo = kata(word, "months", 8);
  const pos = seg(t, 0.6, dur + 0.6) * 1.6, hari = seg(t, 1, mo + 0.8);
  return (
    <Layar t={t} dur={dur} z={[1.18, 1]} c={[420, 560]}>
      <Peta t={t} nyala={[1, 0.7, 0.7, 0.7]} pos={pos % 1} hari={hari} sorotHari={seg(t, mo - 0.5, mo + 0.3)}>
        <Alas x={150} y={800} w={220} S={[960, 300]} t={t} tinggi={60} /><Buku x={150} y={710} s={86} S={[960, 300]} t={t} />
      </Peta>
    </Layar>
  );
};

/* s43: ajakan */
export const Bakteri: React.FC<{ x: number; y: number; r: number; t: number; i: number }> = ({ x, y, r, t, i }) => <g transform={`translate(${x + Math.sin(t * 2 + i) * 6} ${y + Math.cos(t * 1.7 + i) * 6}) rotate(${i * 53 + Math.sin(t + i) * 15})`}><path d={kotak(-r, -r * 0.45, r * 2, r * 0.9, r * 0.45)} fill="#2c8c3c" /><path d={kotak(-r * 0.8, -r * 0.34, r * 1.5, r * 0.5, r * 0.25)} fill="#8ce860" /></g>;
export const Serpih: React.FC<{ y: number; S: V2 }> = ({ y, S }) => <g transform={`translate(0 ${y})`}><Organ d="M1230 -300L1360 -300L1010 590L972 646L976 570Z" x={1150} y={140} r={70} w={["#3c1c0c", "#74401c", "#b87430", "#ffd08a"]} S={S} />{[0, 1, 2].map((i) => <path key={i} d={tirus([-40, 100], [-130 - i * 18, 340 + i * 40], 14, 4)} transform={`translate(${1280 - i * 40} ${-230 + i * 90})`} fill="#74401c" />)}</g>;
const S43a: React.FC = () => {
  const { t, dur, word } = useShot(); const S: V2 = [560, 170]; const sp = kata(word, "splinter", 1);
  const tusuk = seg(t, sp - 0.6, sp + 0.5, Easing.in(Easing.cubic)), masuk = seg(t, sp + 0.5, dur);
  return (
    <Layar t={t} dur={dur} z={[1, 1.1]} c={[1000, 620]}>
      <g transform={`translate(0 ${Math.sin((t - sp - 0.5) * 30) * 9 * Math.exp(-Math.max(0, t - sp - 0.5) * 5) * (t > sp + 0.5 ? 1 : 0)})`}>
        <Kulit S={S} t={t}>
          <Serpih y={mix(-420, 90, tusuk)} S={S} />
          {masuk > 0 && Array.from({ length: 9 }, (_, i) => <Bakteri key={i} x={mix(975, 975 + Math.cos(i * 2.4) * (90 + (i % 3) * 70), masuk)} y={mix(720, 700 + Math.abs(Math.sin(i * 2.4)) * 120, masuk)} r={26} t={t} i={i} />)}
        </Kulit>
      </g>
    </Layar>
  );
};
const S43b: React.FC = () => {
  const { t, dur } = useShot(); const S: V2 = [560, 170]; const keluar = seg(t, 0.4, dur);
  return (
    <Layar t={t} dur={dur} z={[1.1, 1.16]} c={[1000, 640]}>
      <Kulit S={S} t={t}>
        <Serpih y={90} S={S} />
        {Array.from({ length: 9 }, (_, i) => <Bakteri key={i} x={975 + Math.cos(i * 2.4) * (90 + (i % 3) * 70)} y={700 + Math.abs(Math.sin(i * 2.4)) * 120} r={26} t={t} i={i} />)}
        {(() => { const x = mix(1690, 1330, keluar), y = mix(850, 680, keluar); return <g><Cahaya x={x} y={y} r={300} c="#dfe8ff" o={0.55} /><Organ d={gumpal(x, y, 138, 128, 88, 0.1, 11, t)} x={x} y={y} r={130} w={["#6a5a9c", "#a99cd2", "#e6defa", "#ffffff"]} S={[600, 200]} terang>{Array.from({ length: 22 }, (_, i) => <path key={i} d={gumpal(x + Math.cos(i * 2.4) * Math.sqrt((i + 1) / 24) * 104, y + Math.sin(i * 2.4) * Math.sqrt((i + 1) / 24) * 96, 9 + (i % 3) * 3, 8 + (i % 3) * 2, i + 5, 0.2, 6, t)} fill="#8d7cc0" opacity={0.5} />)}</Organ><path d={sabit(x, y, 118, 110, -140, -70, 0.07)} fill="#ffffff" opacity={0.9} /></g>; })()}
        <Aksolotl x={430} y={900} s={1.1} t={t} expr="happy" />
      </Kulit>
    </Layar>
  );
};

const o = (C: React.FC, labels?: Record<string, [number, number] | [number, number, "down" | "up" | "left" | "right" | "none"]>, extra: object = {}) => shot(C, { ...(labels ? { labels } : {}), ...extra });
const tegak = { focus: 1010 };
export const bab4 = {
  s33: [o(S33a), o(S33b, { "CAN'T DIVIDE": [960, 150, "none"] }), o(S33c, { "MARROW ONLY": [700, 380] })],
  s34: [o(S34a, { "NO BUILDERS": [1500, 480], "NO NEW PROTEINS": [920, 270] }), null, o(S34b)],
  s35: [o(S35a, { "UP TO 20%": [1550, 220, "none"] }), null, o(S35b, { "LESS BENDY": [1350, 200] })],
  s36: [o(S36a, { "NEAR DAY 120": [960, 600, "none"] }), o(S36b, { "LESS SPARE": [960, 160, "none"] })],
  s37: [o(S37a, { "YOUR SPLEEN": [960, 160, "none"] }, tegak), o(S37b, { "UNDER 1 MICRON": [960, 170, "none"], SLIT: [1260, 380, "none"], "7-8 MICRONS": [620, 250, "none"] }, tegak), null],
  s38: [o(S38a, { PASSES: [960, 180, "none"] }, { focus: 1070 }), o(S38b, { STUCK: [960, 180, "none"] }, { focus: 1070 })],
  s39: [o(S39a, { MACROPHAGE: [960, 180, "none"] }, tegak), shot(S39b, { labels: "own", focus: 960 })],
  s40: [o(S40a, { "DAY 0": [490, 200, "none"], "DAY ~120": [1430, 200, "none"] }), null, o(S40b)],
  s41: [o(S41a, { IRON: [820, 420] }), o(S41b, { "NEW CELLS": [1300, 220] })],
  s42: [o(S42a, { "WHY?": [1500, 190, "none"], "STILL OPEN": [420, 230, "none"] }), null, o(S42b, { "ABOUT 4 MONTHS": [960, 560, "none"] })],
  s43: [o(S43a, { SPLINTER: [1330, 300, "left"] }), o(S43b)],
};
export { Arus, Butiran, Dalam, GADING, Keping, Limfosit, OrganBukit, JaringRangka, TulangSpons, pudar };

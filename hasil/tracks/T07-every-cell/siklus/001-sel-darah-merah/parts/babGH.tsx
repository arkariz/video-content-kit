// T07 siklus 001, bab G (s37-s41, celah limpa sampai daur besi) dan bab H (s42-s43, jawaban dan ajakan), gaya sinema (04-rencana-sinema.md).
// G: merah anggur hampir hitam, satu-satunya cahaya jingga dari balik celah; sel dinding sinus hampir hitam sebagai bingkai.
// s37-s39 juga dipakai Short S2 (tegak): kamera x dijaga di 900-1150 dan tata letak tegak memakai `vertical` dari geo().
// H: s42 kembali ke sumsum yang lebih tenang lalu peta akhir emas hangat (kamera paling lebar); s43 kulit siang.
// Teks huruf kecil s39b (billion+, every day) diganti huruf besar (temuan R8).
import React from "react";
import { Easing } from "remotion";
import { Akting, Bingkai, Debu, Frame, Lapis, Pill, R, SinarBesar, cast, clamp, mix, pop, seg, shot, useShot } from "@r3";
import type { KunciKamera, ShotOpts } from "@r3";
import type { V2 } from "@r3/art";
import { SelMuda, SelTua } from "./biologi";
import { Alas, Angka, Buku, Hemoglobin, Protagonis } from "./aset";
import { Kulit, Lembah, Panggung, Pulau, Pulpa, Sumsum } from "./latar";
import { Peta } from "./peta";
import { Cahaya, HeroLontar, MakrofagKaya, Organ, Palet, SelTerobosKaya, sabit } from "./sinema";
import type { PaletLangit } from "./sinema";
import { gumpal, tirus } from "./dunia";
import { kata } from "./bab1";
import { Paket } from "./bab2";
import { Bakteri, Besi, Ceruk, Dinding, Retak, Serpih, geo, sumber } from "./bab4";

const { Aksolotl } = cast.T07;

/* ---------------- palet ---------------- */
type P = PaletLangit;
/** limpa: anggur ke hampir hitam, inti jingga menyala dari balik celah (bab G) */
const LIMPA: P = { stops: ["#fff0d0", "#ffb870", "#e0603a", "#8a1a32", "#4a0a1e", "#22040e", "#0c0206"], sinar: "#ffd08a", gelap: ["#140208", "#22040e", "#060104"] };
/** kenangan hari 0 dan 120: anggur pudar keunguan (s40) */
const KENANG: P = { stops: ["#f4e0e8", "#d0a0b8", "#a0607e", "#6a2a52", "#3e1438", "#1e0a20", "#0a040e"], sinar: "#f0d0e0", gelap: ["#160a18", "#1e0a20", "#08040a"] };
/** malam ke fajar untuk perjalanan besi (s41) */
const MALAM: P = { stops: ["#e8e4ff", "#a8a8e0", "#6a6ab8", "#3a3a7e", "#1e1a4e", "#0e0c2c", "#040314"], sinar: "#fff0d8", gelap: ["#0a0a24", "#0e0c2c", "#03030c"] };
const FAJAR: P = { stops: ["#fff4e8", "#ffd0b0", "#f0909a", "#b04a7a", "#6a2460", "#341238", "#140818"], sinar: "#ffe8c8", gelap: ["#1a0a1e", "#2a0e2e", "#0a040c"] };
/** sumsum yang lebih tenang dari bab B (s42a) */
const TENANG: P = { stops: ["#fff0f4", "#f0c0d8", "#c880b0", "#8a4a8e", "#4e2662", "#26123a", "#0e0618"], sinar: "#ffe0f0", gelap: ["#180c26", "#26123a", "#08040e"] };
/** peta akhir emas hangat (s42b) */
const EMAS: P = { stops: ["#fffbe8", "#ffe6a8", "#f8b868", "#d0784e", "#8a3e4e", "#42203a", "#180c18"], sinar: "#fff4c8", gelap: ["#201022", "#2e1630", "#0c060c"] };
/** kulit siang (s43) */
const SIANG: P = { stops: ["#ffffff", "#e8f6ff", "#b8e0f8", "#80b8e8", "#5a7cc0", "#3a4a8a", "#1a2050"], sinar: "#fffbe8", gelap: ["#1a1e40", "#22284e", "#0a0c1c"] };

const SINUS: [string, string, string] = ["#0a0104", "#1e0410", "#4a0e26"];
const k = (opts: ShotOpts, kamera: KunciKamera[]) => ({ paralaks: true, ...opts, kamera });

/** pendar jingga dari balik celah: satu-satunya kunci cahaya bab G */
const CahayaCelah: React.FC<{ x: number; y: number; gap: number; t: number; o?: number }> = ({ x, y, gap, t, o = 1 }) => (
  <g opacity={o} style={{ mixBlendMode: "screen" }}>
    <Cahaya x={x} y={y} r={gap * 4.2} c="#ff8a2a" o={0.55 + Math.sin(t * 2.3) * 0.05} />
    <Cahaya x={x} y={y} r={gap * 1.6} c="#ffe8a0" o={0.8} />
    <path d={`M${x} ${y - gap * 0.32}L${x + gap * 9} ${y - gap * 2.6}L${x + gap * 9} ${y + gap * 2.6}L${x} ${y + gap * 0.32}Z`} fill="#ffb060" opacity={0.12} />
  </g>);

/** dinding sinus digelapkan ke anggur hampir hitam; cahaya celah digambar sesudahnya */
const GelapSinus: React.FC<{ o?: number }> = ({ o = 0.82 }) => <rect x={-600} y={-600} width={3120} height={2280} fill="#3a0814" opacity={o} style={{ mixBlendMode: "multiply" }} />;

/* ================= bab G: celah limpa ================= */

/* s37a: hero, cakram melaju ke dinding bercelah; kamera dolly ke celah */
const S37a: React.FC = () => {
  const { t, dur, vertical, cam } = useShot(); const c = geo(vertical), S = sumber(c);
  const p = seg(t, 0, dur + 0.2, Easing.in(Easing.quad));
  const x = mix(vertical ? 850 : 120, c.x - c.w * 0.5 - c.r * 0.9, p), y = mix(430, c.y, seg(t, 0, dur));
  return (
    <Palet p={LIMPA}>
      <Frame vignette={0.6}>
        <Lapis cam={cam} d={1}>
          <Pulpa S={S} t={t * 2} vertical={vertical}>
            <Dinding c={c} t={t} />
            <GelapSinus />
            <CahayaCelah x={c.x + c.w * 0.42} y={c.y} gap={c.gap} t={t} />
            {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${x - c.r * (0.9 + i * 0.12)} ${y + (i - 2) * c.r * 0.34})`}><path d={tirus([-c.r * 0.5, 0], [-c.r * (1.1 + (i % 3) * 0.3), 0], c.r * 0.075, 1)} fill={i % 2 ? "#ff7a8a" : "#ffc27a"} opacity={0.7} /></g>)}
            <Protagonis x={x} y={y} r={c.r * 0.72} S={S} t={t} tilt={0.3} />
          </Pulpa>
        </Lapis>
        <Lapis cam={cam} d={1.15}><Debu t={t} x={c.x} y={c.y} n={vertical ? 16 : 30} arah={180} sebar={40} warna="#ffb070" /></Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={SINUS} tebal={vertical ? 150 : 180} blur={9} seed={161} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s37b: cakram menekan celah, kurung tinggi celah, lalu skala lebar sel */
const S37b: React.FC = () => {
  const { t, word, vertical, cam } = useShot(); const less = kata(word, "less", 5), acr = kata(word, "across", 11.4);
  const c = geo(vertical), S = sumber(c); const tekan = Math.max(0, Math.sin(t * 2.2));
  const skala = seg(t, acr - 2.2, acr - 1);
  const x = c.x - c.w * 0.5 - c.r * 0.66 + tekan * c.r * 0.1, r = c.r * 0.72;
  return (
    <Palet p={LIMPA}>
      <Frame vignette={0.6}>
        <Lapis cam={cam} d={1}>
          <Pulpa S={S} t={t} vertical={vertical} tetangga={false}>
            <Dinding c={c} t={t} />
            <GelapSinus />
            <CahayaCelah x={c.x + c.w * 0.42} y={c.y} gap={c.gap} t={t} />
            <g transform={`translate(${x} ${c.y}) scale(${1 - tekan * 0.07} ${1 + tekan * 0.05}) translate(${-x} ${-c.y})`}><Protagonis x={x} y={c.y} r={r} S={S} t={t} tilt={0.12} rot={-4} /></g>
            {t > less - 0.3 && <g opacity={seg(t, less - 0.3, less + 0.2)}><path d={`M${c.x + c.w * 0.62} ${c.y - c.gap / 2}h10v${c.gap}h-10z`} fill="#ffe24a" /><path d={`M${c.x + c.w * 0.62 - 22} ${c.y - c.gap / 2}h54v9h-54z`} fill="#ffe24a" /><path d={`M${c.x + c.w * 0.62 - 22} ${c.y + c.gap / 2 - 9}h54v9h-54z`} fill="#ffe24a" /></g>}
            {skala > 0 && <g opacity={skala}><path d={`M${x - r - 48} ${c.y - r}h11v${r * 2}h-11z`} fill="#ffe24a" />{Array.from({ length: Math.floor(seg(t, acr - 1.4, acr + 0.6) * 9) }, (_, i) => <path key={i} d={`M${x - r - 74} ${c.y - r + (i * r * 2) / 8 - 4}h62v9h-62z`} fill="#ffe24a" />)}</g>}
          </Pulpa>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={SINUS} tebal={vertical ? 150 : 170} blur={9} seed={163} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s38a: sel muda melipat, mengalir lewat celah, mengembang di sisi lain (kamera ikut) */
const S38a: React.FC = () => {
  const { t, word, vertical, cam } = useShot(); const th = kata(word, "through", 3.6); const c = geo(vertical), S = sumber(c);
  const masuk = seg(t, 0.2, 1.4), p = seg(t, 1.2, th + 0.8, Easing.inOut(Easing.sin)), keluar = seg(t, th + 0.8, th + 1.6, Easing.out(Easing.back(1.8)));
  return (
    <Palet p={LIMPA}>
      <Frame vignette={0.6}>
        <Lapis cam={cam} d={1}>
          <Pulpa S={S} t={t} vertical={vertical} tetangga={false}>
            <Dinding c={c} t={t} />
            <GelapSinus />
            <CahayaCelah x={c.x + c.w * 0.42} y={c.y} gap={c.gap} t={t} o={1 - keluar * 0.3} />
            {p <= 0.01 ? <Protagonis x={mix(c.x - c.r * 2.6, c.x - c.w * 0.5 - c.r * 0.7, masuk)} y={c.y} r={c.r * 0.72} S={S} t={t} tilt={0.2} />
              : keluar <= 0 ? <g transform={`translate(${c.x - c.w * 0.08 + p * c.r * 0.12} ${c.y})`}><SelTerobosKaya r={c.r * 0.86} gap={c.gap} p={p} t={t} S={[S[0] - c.x, -c.r * 1.1]} /></g>
              : <Protagonis x={mix(c.x + c.r * 0.7, c.x + c.w * 0.6 + c.r * (vertical ? 0.8 : 1.5), keluar)} y={c.y - keluar * 26} r={c.r * 0.7} S={S} t={t} tilt={0.3} />}
          </Pulpa>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={SINUS} tebal={vertical ? 150 : 170} blur={9} seed={165} /></Lapis>
      </Frame>
    </Palet>
  );
};
/* s38b: potong keras ke sel tua yang mendorong dua kali lalu tersangkut */
const S38b: React.FC = () => {
  const { t, vertical, cam } = useShot(); const c = geo(vertical), S = sumber(c);
  const dorong = Math.max(0, Math.sin((t - 0.4) * 3.6)) * (t < 4.2 ? 1 : 0.2);
  return (
    <Palet p={LIMPA}>
      <Frame vignette={0.62}>
        <Lapis cam={cam} d={1}>
          <Pulpa S={S} t={t} vertical={vertical} tetangga={false}>
            <Dinding c={c} t={t} />
            <GelapSinus />
            <CahayaCelah x={c.x + c.w * 0.42} y={c.y} gap={c.gap} t={t} o={0.7} />
            <g transform={`translate(${Math.sin(t * 40) * 3 * dorong} 0)`}><SelTua x={c.x - c.w * 0.5 - c.r * 0.34 + dorong * c.r * 0.2 + (1 - seg(t, 0, 0.9)) * -c.r * 2} y={c.y} r={c.r * 0.56} S={S} t={t} rot={-6} /></g>
          </Pulpa>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={SINUS} tebal={vertical ? 150 : 170} blur={9} seed={167} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s39a: makrofag di jaring serat meraih sel tersangkut dan menariknya masuk */
const S39a: React.FC = () => {
  const { t, word, vertical, cam } = useShot(); const m = kata(word, "macrophages", 4.2); const c = geo(vertical), S = sumber(c);
  const raih = seg(t, 0.6, m - 0.8, Easing.out(Easing.cubic)), tarik = seg(t, m - 0.4, m + 1.2);
  const sx = c.x - c.w * 0.5 - c.r * 0.34, mx = vertical ? 830 : 470, my = vertical ? 420 : 760, mr = vertical ? 88 : 170;
  const a = (Math.atan2(c.y - my, sx - mx) * 180) / Math.PI, j = Math.hypot(sx - mx, c.y - my);
  return (
    <Palet p={LIMPA}>
      <Frame vignette={0.6}>
        <Lapis cam={cam} d={1}>
          <Pulpa S={S} t={t} vertical={vertical} tetangga={false}>
            <Dinding c={c} t={t} />
            <GelapSinus />
            <CahayaCelah x={c.x + c.w * 0.42} y={c.y} gap={c.gap} t={t} o={0.75} />
            <Cahaya x={mx} y={my} r={mr * 2.2} c="#3ed6c4" o={0.22} />
            <MakrofagKaya x={mx} y={my} r={mr} S={S} t={t} redam={0.18} lengan={[[a, mix(0.6, j / mr - 0.5, raih) * (1 - tarik) + 0.3 * tarik, 0.2], [a - 60, 0.9, 0.5], [a + 55, 0.8, -0.5], [150, 0.8, 0.4], [-150, 0.7, -0.4]]} />
            <SelTua x={mix(sx, mx + mr * 0.3, tarik)} y={mix(c.y, my - mr * 0.2, tarik)} r={c.r * mix(0.54, 0.32, tarik)} S={S} t={t} rot={-6} />
            {tarik > 0.8 && <path d={gumpal(mx + mr * 0.3, my - mr * 0.2, c.r * 0.46, c.r * 0.42, 5, 0.1, 9, t)} fill="#0b6a74" opacity={(tarik - 0.8) * 2.6} />}
          </Pulpa>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={SINUS} tebal={vertical ? 150 : 170} blur={9} seed={169} /></Lapis>
      </Frame>
    </Palet>
  );
};
/* s39b: tarik mundur jauh ke limpa dan hati; telanan berkedip, penghitung naik */
const S39b: React.FC = () => {
  const { t, word, vertical, cam } = useShot(); const b = kata(word, "billion", 3.4); const S: V2 = [960, 200];
  const titik = (i: number) => { const hati = i % 2, cx = vertical ? (hati ? 1070 : 850) : hati ? 1130 : 430, cy = vertical ? (hati ? 520 : 590) : hati ? 560 : 640, kk = vertical ? 0.46 : 1; return [cx + (R(i, 3) - 0.5) * (hati ? 520 : 270) * kk, cy + (R(i, 4) - 0.5) * (hati ? 230 : 220) * kk] as const; };
  return (
    <Palet p={LIMPA}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Lembah S={S} t={t} tegak={vertical}>
            {Array.from({ length: 46 }, (_, i) => { const [x, y] = titik(i), kk = (t * 1.1 + R(i, 5) * 1.6) % 1.6; if (kk > 0.9 || t < 0.3 + (i / 46) * 2) return null; return <g key={i}><circle cx={x} cy={y} r={(14 + kk * 34) * (vertical ? 0.4 : 1)} fill="#ffb060" opacity={(vertical ? 0.45 : 0.6) * (1 - kk)} /><circle cx={x} cy={y} r={9 * (1 - kk) * (vertical ? 0.55 : 1)} fill="#ff3a4a" /></g>; })}
            <Pill x={vertical ? 830 : 330} y={vertical ? 684 : 470} text="SPLEEN" p={seg(t, 0.4, 0.7)} bg="#7a2c8c" ptr="none" size={vertical ? 32 : 42} />
            <Pill x={vertical ? 1130 : 1330} y={vertical ? 450 : 440} text="LIVER" p={seg(t, 0.6, 0.9)} bg="#a8503c" ptr="none" size={vertical ? 32 : 42} />
          </Lembah>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={SINUS} tebal={vertical ? 120 : 140} blur={9} seed={171} /></Lapis>
        {t > 0.4 && <Angka x={960} y={vertical ? 330 : 250} teks={`${Math.round(seg(t, 0.4, b + 0.4) * 100)} BILLION+`} s={vertical ? 70 : 108} c="#ffe24a" />}
        <Angka x={960} y={vertical ? 400 : 322} teks="EVERY DAY" s={vertical ? 36 : 46} />
      </Frame>
    </Palet>
  );
};

/* s40: layar terbelah kenangan: kiri hari 0 pudar, kanan hari 120 menutup dengan gerak yang sama; lalu tag sinyal berkedip */
const S40a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 170]; const z = kata(word, "zero", 2.6), tw = kata(word, "twenty", 5.6);
  return (
    <Palet p={KENANG}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={1040}>
            <g opacity={0.6} style={{ filter: "saturate(0.45)" }}><Ceruk x={490} t={t} S={S} tua={false} tarik={seg(t, 0.8, z + 1)} pudarP={1} /></g>
            <path d="M960 -100V1200" stroke="#f0d0e0" strokeWidth={6} strokeDasharray="30 26" opacity={0.35} />
            <Ceruk x={1430} t={t} S={S} tua tarik={seg(t, tw - 0.4, tw + 1.8)} pudarP={seg(t, tw - 1.6, tw - 0.4)} />
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={["#08040a", "#1e0a20", "#4a2048"]} tebal={130} blur={9} seed={173} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S40b: React.FC = () => {
  const { t, cam } = useShot(); const S: V2 = [960, 220];
  return (
    <Palet p={KENANG}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={920}>
            <SelTua x={960} y={540} r={235} S={S} t={t * 0.4} />
            {Array.from({ length: 5 }, (_, i) => { const a = -2.7 + i * 1.28, on = Math.floor(t * 1.5 + i * 2.3) % 5 === 0; const x = 960 + Math.cos(a) * 420, y = 540 + Math.sin(a) * 300;
              return <g key={i}><path d={`M${x} ${y}L${960 + Math.cos(a) * 240} ${540 + Math.sin(a) * 170}`} stroke="#c8b0ff" strokeWidth={4} strokeDasharray="10 10" opacity={0.35} /><circle cx={x} cy={y} r={on ? 96 : 70} fill="#ffe24a" opacity={on ? 0.22 : 0.05} /><circle cx={x} cy={y} r={56} fill={on ? "#ffd23f" : "#4c347c"} /><text x={x} y={y + 24} textAnchor="middle" fontFamily="'Avenir Next',sans-serif" fontWeight={800} fontSize={68} fill={on ? "#4a2a00" : "#c8b0ff"}>?</text></g>; })}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="gumpal" warna={["#08040a", "#1e0a20", "#4a2048"]} tebal={140} blur={9} seed={175} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s41a: malam, manik besi berlayar dari makrofag ke gudang hati dan ke arah tulang */
const S41a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1560, 250]; const ir = kata(word, "iron", 0.8);
  const jalur = (u: number, ke: number): [number, number] => ke === 0 ? [mix(520, 1130, u), mix(700, 540, u) - Math.sin(u * 3.14) * 180] : [mix(520, 1900, u), mix(720, 470, u) + Math.sin(u * 6.28) * 90];
  return (
    <Palet p={MALAM}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.4}><SinarBesar x={1700} y={160} rx={150} ry={150} t={t} rot={0} o={0.6} warna={["#ffffff", "#dfe4ff", "#8a90d8"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Lembah S={S} t={t}>
            <MakrofagKaya x={360} y={760} r={105} S={S} t={t} redam={0.2} lengan={[[-20, 1.1, 0.4], [-80, 0.9, -0.5], [40, 0.8, 0.4], [170, 0.7, -0.4]]} />
            {Array.from({ length: 12 }, (_, i) => { const u = clamp((t - ir - i * 0.34) / 3); if (u <= 0 || u >= 1) return null; const [x, y] = jalur(u, i % 3 === 0 ? 0 : 1); return <g key={i}><path d={`M${x - 46} ${y + 20}Q${x} ${y + 52} ${x + 46} ${y + 20}Q${x} ${y + 34} ${x - 46} ${y + 20}Z`} fill="#2cc27c" /><Besi x={x} y={y} /></g>; })}
            <g transform="translate(1130 510)"><Cahaya x={0} y={0} r={190} c="#ffc46a" o={0.55} /><path d={gumpal(0, 0, 100, 84, 12, 0.07, 10, t)} fill="#5c2418" /><path d={gumpal(4, -4, 86, 70, 13, 0.07, 10, t)} fill="#ffb066" opacity={0.4} />{[[-38, -14], [8, -34], [40, 2], [-8, 14], [-44, 28], [26, 36]].map(([a, b], i) => <Besi key={i} x={a} y={b} s={0.62 + 0.08 * Math.sin(t * 3 + i)} />)}</g>
          </Lembah>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah", "kiri"]} jenis="gumpal" warna={["#03030c", "#0e0c2c", "#2a2a5e"]} tebal={140} blur={9} seed={177} /></Lapis>
      </Frame>
    </Palet>
  );
};
/* s41b: fajar di sumsum: lengan makrofag menyerahkan besi, sel muda terisi hemoglobin */
const S41b: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const S: V2 = [1320, 260]; const y = kata(word, "young", 1);
  const isi = seg(t, y - 0.4, dur);
  return (
    <Palet p={FAJAR}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Sumsum S={S} t={t} kosong={[[780, 520, 520]]} tetangga={false}>
            <Pulau x={560} y={500} r={170} S={S} t={t} />
            <SelMuda x={1300} y={500} r={230} tahap={1} S={S} t={t} seed={66} />
            {Array.from({ length: Math.floor(isi * 14) }, (_, i) => <Hemoglobin key={i} x={1360 + Math.cos(i * 2.4) * (40 + (i % 4) * 34)} y={470 + Math.sin(i * 2.4) * (40 + (i % 4) * 32)} s={18} S={S} t={t} seed={i} />)}
            {Array.from({ length: 6 }, (_, i) => { const u = (t * 0.5 + i / 6) % 1; return <Besi key={i} x={mix(720, 1200, u)} y={mix(520, 510, u) - Math.sin(u * 3.14) * 120} s={0.85} />; })}
          </Sumsum>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="sel" warna={["#0a040c", "#2a0e2e", "#6a2a5a"]} tebal={150} blur={9} seed={179} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* ================= bab H: jawaban ================= */

/* s42a: adegan pembuka diulang lebih tenang; inti ditelan, lampu tanya tetap setengah menyala */
const S42a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [940, 290]; const why = kata(word, "why", 0.6), wk = kata(word, "worked", 7), cd = kata(word, "control", 2.6);
  const e = seg(t, 0.4, cd + 1.6), telan = seg(t, cd + 2.2, wk - 0.2);
  const x = 1200, y = 500, r = 270, arah = [-0.9, 0.43], d = mix(r * 1.16, r * 2.05, e);
  return (
    <Palet p={TENANG}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Sumsum S={S} t={t} kosong={[[x, y, r * 1.15], [x + arah[0] * d, y + arah[1] * d, 220]]} tetangga={false}>
            <MakrofagKaya x={180} y={640} r={175} S={S} t={t} lengan={[[-2, mix(1.0, 2.3, seg(t, cd + 1.2, cd + 2.2)) - telan * 1.4, 0.3], [-55, 0.9, 0.5], [48, 0.8, -0.5], [-140, 0.8, 0.4]]} />
            {telan <= 0 ? <HeroLontar x={x} y={y} r={r} ix={x + arah[0] * d} iy={y + arah[1] * d} S={S} t={t * 0.6} /> : <g><Retak x={x} y={y} r={r} S={S} t={t} /><Paket x={mix(x + arah[0] * d, 330, telan)} y={mix(y + arah[1] * d, 650, telan)} r={mix(r * 0.43, 62, telan)} S={S} t={t} /></g>}
            {t > why - 0.2 && <g><Cahaya x={1500} y={330} r={120 + Math.sin(t * 5) * 12} c="#fff0a0" o={mix(0.65, 0.35, telan)} /><Angka x={1500} y={385} teks="?" s={170} p={pop(t, why - 0.2, 0.3)} c="#ffe24a" /></g>}
          </Sumsum>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="sel" warna={["#08040e", "#26123a", "#5a3070"]} tebal={150} blur={9} seed={181} /></Lapis>
      </Frame>
    </Palet>
  );
};
/* s42b: peta akhir emas; buku tertutup di tepi sumsum, cakram berangkat mengitari pasak hari; kamera naik paling lebar */
const S42b: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const mo = kata(word, "months", 8);
  const pos = seg(t, 0.6, dur + 0.6) * 1.6, hari = seg(t, 1, mo + 0.8);
  return (
    <Palet p={EMAS}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={0.5}><SinarBesar x={1500} y={-40} rx={300} ry={220} t={t} rot={0} o={0.7} warna={["#fffbe8", "#ffe0a0", "#f0a060"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Peta t={t} nyala={[1, 1, 1, 1]} pos={pos % 1} hari={hari} sorotHari={seg(t, mo - 0.5, mo + 0.3)}>
            <Alas x={150} y={800} w={220} S={[960, 300]} t={t} tinggi={60} /><Buku x={150} y={710} s={86} S={[960, 300]} t={t} />
          </Peta>
        </Lapis>
      </Frame>
    </Palet>
  );
};

/* s43a: kulit siang, serpih menembus, bakteri masuk; guncang saat tembus */
const S43a: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const S: V2 = [560, 170]; const sp = kata(word, "splinter", 1);
  const tusuk = seg(t, sp - 0.6, sp + 0.5, Easing.in(Easing.cubic)), masuk = seg(t, sp + 0.5, dur);
  return (
    <Palet p={SIANG}>
      <Frame vignette={0.35}>
        <Lapis cam={cam} d={0.4}><SinarBesar x={S[0]} y={S[1]} rx={220} ry={200} t={t} rot={0} o={0.8} warna={["#ffffff", "#fff6d8", "#b8e0f8"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <g transform={`translate(0 ${Math.sin((t - sp - 0.5) * 30) * 9 * Math.exp(-Math.max(0, t - sp - 0.5) * 5) * (t > sp + 0.5 ? 1 : 0)})`}>
            <Kulit S={S} t={t}>
              <Serpih y={mix(-420, 90, tusuk)} S={S} />
              {masuk > 0 && Array.from({ length: 9 }, (_, i) => <Bakteri key={i} x={mix(975, 975 + Math.cos(i * 2.4) * (90 + (i % 3) * 70), masuk)} y={mix(720, 700 + Math.abs(Math.sin(i * 2.4)) * 120, masuk)} r={26} t={t} i={i} />)}
            </Kulit>
          </g>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "atas"]} jenis="daun" warna={["#0e2a1a", "#1e4a2a", "#3a7a3a"]} tebal={170} blur={8} seed={183} /></Lapis>
      </Frame>
    </Palet>
  );
};
/* s43b: aksolotl condong menunjuk ke sel pucat yang keluar dari pembuluh, sebagian besar dalam bayangan */
const S43b: React.FC = () => {
  const { t, dur, cam } = useShot(); const S: V2 = [560, 170]; const keluar = seg(t, 0.4, dur);
  const x = mix(1690, 1360, keluar), y = mix(850, 690, keluar);
  return (
    <Palet p={SIANG}>
      <Frame vignette={0.4}>
        <Lapis cam={cam} d={1}>
          <Kulit S={S} t={t}>
            <Serpih y={90} S={S} />
            {Array.from({ length: 9 }, (_, i) => <Bakteri key={i} x={975 + Math.cos(i * 2.4) * (90 + (i % 3) * 70)} y={700 + Math.abs(Math.sin(i * 2.4)) * 120} r={26} t={t} i={i} />)}
            <ellipse cx={1520} cy={760} rx={420} ry={260} fill="#1a1030" opacity={0.55} />
            <g><Cahaya x={x} y={y} r={240} c="#dfe8ff" o={0.25} /><Organ d={gumpal(x, y, 138, 128, 88, 0.1, 11, t)} x={x} y={y} r={130} w={["#3a2e5c", "#6a5c94", "#a89cc8", "#e6defa"]} S={[600, 200]} terang>{Array.from({ length: 22 }, (_, i) => <path key={i} d={gumpal(x + Math.cos(i * 2.4) * Math.sqrt((i + 1) / 24) * 104, y + Math.sin(i * 2.4) * Math.sqrt((i + 1) / 24) * 96, 9 + (i % 3) * 3, 8 + (i % 3) * 2, i + 5, 0.2, 6, t)} fill="#4a3c78" opacity={0.5} />)}</Organ><path d={sabit(x, y, 118, 110, -140, -70, 0.07)} fill="#ffffff" opacity={0.55} /></g>
            <Akting x={430} y={900} t={t} napasKuat={1.2} condong={6} angguk={[1.0, 2.6]}><g transform="translate(-430 -900)"><Aksolotl x={430} y={900} s={1.1} t={t} expr="happy" /></g></Akting>
          </Kulit>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kanan", "atas"]} jenis="daun" warna={["#0e2a1a", "#1e4a2a", "#3a7a3a"]} tebal={160} blur={8} seed={185} /></Lapis>
      </Frame>
    </Palet>
  );
};

const tegak = { focus: 960 };
export const babGH = {
  s37: [
    shot(S37a, k({ ...tegak, labels: { "YOUR SPLEEN": [960, 160, "none"] } }, [{ at: 0, x: 940, y: 500, z: 1.0 }, { at: "spleen", x: 1000, y: 510, z: 1.12 }, { at: "akhir", x: 1040, y: 520, z: 1.25 }])),
    shot(S37b, k({ ...tegak, labels: { "UNDER 1 MICRON": [960, 170, "none"], SLIT: [1260, 380, "none"], "7-8 MICRONS": [620, 250, "none"] } }, [{ at: 0, x: 1020, y: 520, z: 1.2 }, { at: "less", x: 1040, y: 520, z: 1.3 }, { at: "across-1.6", x: 1000, y: 520, z: 1.12 }, { at: "akhir", x: 1000, y: 520, z: 1.1, e: "rata" }])),
    null,
  ],
  s38: [
    shot(S38a, k({ ...tegak, labels: { PASSES: [960, 180, "none"] } }, [{ at: 0, x: 960, y: 520, z: 1.2 }, { at: "through", x: 1080, y: 520, z: 1.25 }, { at: "akhir", x: 1150, y: 510, z: 1.2 }])),
    shot(S38b, k({ ...tegak, labels: { STUCK: [960, 180, "none"] } }, [{ at: 0, x: 980, y: 520, z: 1.25 }, { at: "not", x: 990, y: 520, z: 1.34 }, { at: "akhir", x: 990, y: 520, z: 1.36, e: "rata" }])),
  ],
  s39: [
    shot(S39a, k({ ...tegak, labels: { MACROPHAGE: [960, 180, "none"] } }, [{ at: 0, x: 960, y: 540, z: 1.12 }, { at: "macrophages", x: 920, y: 540, z: 1.1 }, { at: "akhir", x: 920, y: 540, z: 1.12, e: "rata" }])),
    shot(S39b, k({ labels: "own", focus: 960 }, [{ at: 0, x: 960, y: 580, z: 1.3 }, { at: "billion", x: 960, y: 560, z: 1.06 }, { at: "akhir", x: 960, y: 560, z: 1.02, e: "rata" }])),
  ],
  s40: [
    shot(S40a, k({ labels: { "DAY 0": [490, 200, "none"], "DAY ~120": [1430, 200, "none"] } }, [{ at: 0, x: 700, y: 560, z: 1.15 }, { at: "twenty-1.4", x: 760, y: 560, z: 1.05 }, { at: "twenty", x: 960, y: 560, z: 1.0 }, { at: "akhir", x: 1000, y: 560, z: 1.02, e: "rata" }])),
    null,
    shot(S40b, k({}, [{ at: 0, x: 960, y: 540, z: 1.06 }, { at: "akhir", x: 960, y: 540, z: 1.18 }])),
  ],
  s41: [
    shot(S41a, k({ labels: { IRON: [820, 420] } }, [{ at: 0, x: 620, y: 620, z: 1.2 }, { at: "iron+1", x: 800, y: 600, z: 1.1 }, { at: "akhir", x: 1150, y: 560, z: 1.05 }])),
    shot(S41b, k({ labels: { "NEW CELLS": [1300, 220] } }, [{ at: 0, x: 800, y: 540, z: 1.05 }, { at: "young", x: 1100, y: 520, z: 1.15 }, { at: "akhir", x: 1200, y: 520, z: 1.22 }])),
  ],
  s42: [
    shot(S42a, k({ labels: { "WHY?": [1500, 190, "none"], "STILL OPEN": [420, 230, "none"] } }, [{ at: 0, x: 980, y: 560, z: 1.05 }, { at: "control", x: 900, y: 560, z: 1.08 }, { at: "akhir", x: 820, y: 580, z: 1.12 }])),
    null,
    shot(S42b, k({ labels: { "ABOUT 4 MONTHS": [960, 560, "none"] } }, [{ at: 0, x: 420, y: 640, z: 1.35 }, { at: 2.4, x: 700, y: 600, z: 1.15 }, { at: "months", x: 960, y: 560, z: 1.0 }, { at: "akhir", x: 960, y: 550, z: 1.0, e: "rata" }])),
  ],
  s43: [
    shot(S43a, k({ labels: { SPLINTER: [1330, 300, "left"] } }, [{ at: 0, x: 960, y: 520, z: 1.0 }, { at: "splinter", x: 1000, y: 600, z: 1.08 }, { at: "akhir", x: 1000, y: 640, z: 1.14 }])),
    shot(S43b, k({}, [{ at: 0, x: 900, y: 660, z: 1.12 }, { at: "akhir", x: 1080, y: 660, z: 1.16 }])),
  ],
};

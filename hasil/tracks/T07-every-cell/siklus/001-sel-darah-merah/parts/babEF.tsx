// T07 siklus 001, bab E (s28-s32, kenapa dibuang) dan bab F (s33-s36, harganya) gaya sinema (04-rencana-sinema.md, keputusan kreator "C").
// E: museum malam nila-biru, satu lampu sorot per alas, maskot dengan Akting. F: senja mauve kelabu yang makin pudar.
// Subjek dan dugaan bergaris putus tetap dari parts/bab3 dan bab4; teks huruf kecil (young/old) diganti huruf besar (temuan R8).
import React from "react";
import { Easing } from "remotion";
import { Akting, Bingkai, Debu, Frame, Lapis, R, SinarBesar, cast, clamp, mix, pop, seg, shot, useShot } from "@r3";
import type { KunciKamera, ShotOpts } from "@r3";
import type { V2 } from "@r3/art";
import { Eritrosit, Pembuluh, SelMuda } from "./biologi";
import { Alas, Angka, Buku, Burung, CincinHari, Hemoglobin, Hewan, Perakit, Protagonis, Protein, SelBurung, Timbangan, kotak } from "./aset";
import { Dalam, Lorong, Panggung, Pulau, Sumsum } from "./latar";
import { Peta } from "./peta";
import { Cahaya, Organ, Palet, W } from "./sinema";
import type { PaletLangit } from "./sinema";
import { bulat, gumpal } from "./dunia";
import { kata } from "./bab1";
import { Cabang, GelasIde, Ide, PipaIde } from "./bab3";
import { Banding, Gelembung, Jepit } from "./bab4";

const { Aksolotl } = cast.T07;

/* ---------------- palet bab E dan F ---------------- */
type P = PaletLangit;
/** museum malam nila-biru (bab E) */
const MUSEUM: P = { stops: ["#e8f0ff", "#a8c0f0", "#6a80d0", "#3a3a8a", "#1e1a5a", "#0e0c34", "#04041a"], sinar: "#f4f0d8", gelap: ["#0a0a2a", "#0e0c34", "#04040f"] };
/** senja mauve kelabu (bab F awal) */
const SENJA: P = { stops: ["#f8ece0", "#e8c0a8", "#c08a98", "#7a5a7a", "#4a3a5a", "#262036", "#0e0c18"], sinar: "#f0d8c0", gelap: ["#1a1420", "#221a2a", "#0a080e"] };
/** senja makin pudar (s35, s36) */
const PUDAR: P = { stops: ["#e8e0e0", "#c8b0b0", "#9a8090", "#665470", "#3e3450", "#201c30", "#0a0a14"], sinar: "#dcc8b8", gelap: ["#16121c", "#1c1824", "#08060c"] };

const RAK: [string, string, string] = ["#04041a", "#0e0e36", "#262a6a"];
const KELABU: [string, string, string] = ["#120e18", "#2a2236", "#5a4a6a"];
const k = (opts: ShotOpts, kamera: KunciKamera[]) => ({ paralaks: true, ...opts, kamera });

/** lampu sorot kerucut dari atas dengan genangan cahaya di lantai */
const Sorot: React.FC<{ x: number; lantai: number; w?: number; o?: number }> = ({ x, lantai, w = 300, o = 1 }) => (
  <g opacity={o} style={{ mixBlendMode: "screen" }}>
    <path d={`M${x - 60} -300L${x + 60} -300L${x + w} ${lantai}L${x - w} ${lantai}Z`} fill="#f4ecc8" opacity={0.1} />
    <path d={`M${x - 28} -300L${x + 28} -300L${x + w * 0.55} ${lantai}L${x - w * 0.55} ${lantai}Z`} fill="#fff6d8" opacity={0.08} />
    <ellipse cx={x} cy={lantai + 10} rx={w * 1.05} ry={w * 0.16} fill="#f4ecc8" opacity={0.22} />
  </g>);

/** lapisan warna mauve kelabu: lingkungan bab F memudar tanpa mengubah bentuk */
const Kelabu: React.FC<{ o: number; c?: string }> = ({ o, c = "#6a5a78" }) => (
  <g pointerEvents="none"><rect x={-400} y={-400} width={2720} height={1880} fill={c} opacity={o} style={{ mixBlendMode: "color" }} /><rect x={-400} y={-400} width={2720} height={1880} fill="#2a2236" opacity={o * 0.35} style={{ mixBlendMode: "multiply" }} /></g>);

/* ================= bab E: kenapa dibuang ================= */

/* s28: museum malam; maskot menoleh dari buku ke cakram yang lewat, mengangguk; dua alas bertutup naik di bawah sorot */
const S28: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const why = kata(word, "why", 2), sus = kata(word, "suspicions", 5.4);
  const naik = seg(t, sus - 1.4, sus, Easing.out(Easing.back(1.1)));
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={790}>
            <Sorot x={250} lantai={790} w={220} /><Sorot x={1260} lantai={790} w={240} o={naik} /><Sorot x={1670} lantai={790} w={240} o={naik} />
            <Alas x={250} y={700} w={300} S={S} t={t} tinggi={110} /><Buku x={250} y={560} s={130} S={S} t={t} />
            <g transform={`translate(0 ${(1 - naik) * 520})`}><Alas x={1260} y={640} w={320} S={S} t={t} tutup={1} tinggi={180} /><Alas x={1670} y={650} w={320} S={S} t={t + 1} tutup={1} tinggi={170} /></g>
            <Akting x={680} y={880} t={t} napasKuat={1.2} angguk={[why + 0.4, sus + 0.2]} condong={mix(-6, 5, seg(t, why - 0.6, why))}><g transform="translate(-680 -880)"><Aksolotl x={680} y={880} s={1.15} t={t} expr={t > why ? "confused" : "neutral"} /></g></Akting>
            <Eritrosit x={mix(-100, 1050, seg(t, 0, why + 1.5))} y={380} r={92} tilt={0.35} rot={-14} S={S} t={t} seed={1} />
            {t > why - 0.2 && <Angka x={690} y={330} teks="?" s={170} p={pop(t, why - 0.2, 0.3)} c="#ffe24a" />}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={RAK} tebal={120} blur={9} seed={121} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s29: alas satu terbuka (model pipa, bergaris putus), lalu geser ke alas dua (ruang untuk hemoglobin) */
const S29a: React.FC = () => {
  const { t, cam } = useShot(); const S: V2 = [960, 120]; const buka = seg(t, 0.2, 1.2);
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={800}>
            <Sorot x={570} lantai={800} w={380} /><Sorot x={1450} lantai={800} w={320} o={0.5} />
            <Alas x={570} y={760} w={620} S={S} t={t} tinggi={90} /><Alas x={1450} y={760} w={560} S={S} t={t} tutup={1} tinggi={90} />
            <g opacity={buka}><Ide x={570} y={490} w={640} h={440} t={t}><PipaIde t={t} S={S} x={570} y={490} /></Ide></g>
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={RAK} tebal={150} blur={9} seed={123} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S29b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const room = kata(word, "room", 3.4);
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={800}>
            <Sorot x={570} lantai={800} w={380} o={0.5} /><Sorot x={1450} lantai={800} w={380} />
            <Alas x={570} y={760} w={620} S={S} t={t} tinggi={90} /><Alas x={1450} y={760} w={620} S={S} t={t} tinggi={90} />
            <g opacity={0.55}><Ide x={570} y={490} w={640} h={440} t={t}><PipaIde t={t} S={S} x={570} y={490} /></Ide></g>
            <g opacity={seg(t, 0, 0.8)}><Ide x={1450} y={490} w={620} h={440} t={t}><GelasIde t={t} S={S} x={1450} y={500} tuang={seg(t, room - 1.4, room + 0.4)} /></Ide></g>
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={RAK} tebal={150} blur={9} seed={125} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s30: burung di dahan, setetes darah membesar; jendela oval berinti vs cakram; rak siluet hewan */
const S30a: React.FC = () => {
  const { t, dur, cam } = useShot(); const S: V2 = [1500, 200]; const tetes = seg(t, 0.3, dur * 0.8);
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.4}><SinarBesar x={S[0]} y={S[1]} rx={240} ry={220} t={t} rot={-10} o={0.75} warna={["#fbf8ec", "#d8e0ff", "#7a8ae0"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={960}>
            <Cabang S={S} />
            <Burung x={520} y={610} s={190} S={S} t={t} />
            {tetes > 0 && <g><Cahaya x={mix(640, 1330, tetes)} y={mix(620, 470, tetes)} r={mix(40, 460, tetes)} c="#ff4a62" o={0.4} /><circle cx={mix(640, 1330, tetes)} cy={mix(620, 470, tetes)} r={mix(16, 330, tetes)} fill="#5c0628" />
              <circle cx={mix(640, 1330, tetes)} cy={mix(620, 470, tetes)} r={mix(16, 330, tetes)} fill="none" stroke="#ffcf4a" strokeWidth={8} opacity={tetes} />
              {tetes > 0.4 && Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.4) / 9) * 240 * tetes; return <SelBurung key={i} x={mix(640, 1330, tetes) + Math.cos(a) * q} y={mix(620, 470, tetes) + Math.sin(a) * q} r={68 * tetes} S={S} t={t} rot={i * 37} seed={i} />; })}</g>}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="daun" warna={RAK} tebal={160} blur={8} seed={127} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S30b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const kp = kata(word, "keep", 3);
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={940}>
            <Cahaya x={640} y={510} r={520} c="#8a9aff" o={0.25} /><Cahaya x={1500} y={510} r={420} c="#ff8a9a" o={0.2} />
            <circle cx={640} cy={510} r={400} fill="#5c0628" /><circle cx={640} cy={510} r={400} fill="none" stroke="#c8d0ff" strokeWidth={7} opacity={0.6} />
            {Array.from({ length: 8 }, (_, i) => { const a = i * 2.4, q = i === 0 ? 0 : 90 + Math.sqrt(i) * 78; return <SelBurung key={i} x={640 + Math.cos(a) * q + Math.sin(t * 0.5 + i) * 14} y={510 + Math.sin(a) * q * 0.9} r={i === 0 ? 185 : 96} S={S} t={t} rot={i === 0 ? -14 : i * 49} seed={i} />; })}
            <circle cx={1500} cy={510} r={300} fill="#4a0420" /><circle cx={1500} cy={510} r={300} fill="none" stroke="#ffd0d8" strokeWidth={7} opacity={0.5} />
            <Eritrosit x={1500} y={490} r={165} tilt={0.22} rot={-14} S={S} t={t} seed={2} /><Eritrosit x={1360} y={680} r={72} tilt={0.6} rot={30} S={S} t={t} seed={7} /><Eritrosit x={1660} y={330} r={64} tilt={0.4} rot={-40} S={S} t={t} seed={9} />
            <g transform="translate(150 190)"><Hewan x={0} y={0} jenis="burung" s={1.1} /></g><g transform="translate(1790 190)"><Hewan x={0} y={0} jenis="mamalia" s={1.1} /></g>
            {t > kp - 0.2 && <Cahaya x={640} y={510} r={170 + Math.sin(t * 7) * 12} c="#c0a8ff" o={0.45 * seg(t, kp - 0.2, kp + 0.2)} />}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={RAK} tebal={140} blur={9} seed={129} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S30c: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const m = kata(word, "mammals", 0.8);
  const daftar = [["burung", 270], ["kadal", 620], ["katak", 960], ["ikan", 1300], ["mamalia", 1660]] as const;
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={900}>
            {daftar.map(([j, x]) => <Sorot key={j} x={x} lantai={680} w={150} o={j === "mamalia" ? 0.5 + 0.5 * seg(t, m - 0.2, m + 0.2) : 0.6} />)}
            <Organ d={kotak(60, 640, 1800, 70, 34)} x={960} y={675} r={90} w={["#141a4a", "#2a3472", "#4a5aa8", "#c8d0ff"]} S={S} terang />
            {daftar.map(([j, x], i) => { const mam = j === "mamalia", p = pop(t, 0.15 + i * 0.22, 0.3);
              return <g key={j}><Hewan x={x} y={560} jenis={j} s={1.2} /><g transform={`translate(${x} 330) scale(${p})`}>{mam ? <g><circle r={92} fill="#fff" opacity={0.08} /><circle r={92} fill="none" stroke="#ffe24a" strokeWidth={8} strokeDasharray="26 20" strokeLinecap="round" /></g> : <g><Cahaya x={0} y={0} r={150} c="#a88cff" o={0.55} /><circle r={80} fill="#4b2ab0" /><circle cx={6} cy={-8} r={58} fill="#7253ff" /><circle cx={20} cy={-24} r={20} fill="#c8d8ff" /></g>}</g></g>; })}
            {t > m - 0.2 && <Cahaya x={1660} y={330} r={190} c="#ffe24a" o={0.35 * seg(t, m - 0.2, m + 0.2)} />}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={RAK} tebal={140} blur={9} seed={131} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s31: alas dua bergoyang, timbangan terisi hampir sama; potongan sel burung dengan hemoglobin di inti (garis putus) */
const S31a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const sim = kata(word, "similar", 5);
  const masuk = seg(t, 1.6, 2.6);
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={910}>
            <Sorot x={960} lantai={910} w={420} />
            {masuk < 1 && <g opacity={1 - masuk} transform={`rotate(${Math.sin(t * 9) * 3.5 * (1 - masuk)} 960 780)`}><Alas x={960} y={700} w={620} S={S} t={t} tinggi={150} /><Ide x={960} y={450} w={600} h={400} t={t}><GelasIde t={t} S={S} x={960} y={460} tuang={1} /></Ide></g>}
            <g opacity={masuk}><Timbangan x={960} y={580} S={S} t={t} isi={seg(t, 2.4, sim + 0.4)} /></g>
            {t > sim - 0.2 && <Angka x={960} y={420} teks="≈" s={200} p={pop(t, sim - 0.2, 0.3)} c="#ffe24a" />}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="gumpal" warna={RAK} tebal={150} blur={9} seed={133} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S31b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const pos = kata(word, "possible", 0.6), nu = kata(word, "nucleus", 4);
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={940}>
            <Cahaya x={960} y={520} r={760} c="#8a9aff" o={0.22} />
            <SelBurung x={960} y={520} r={520} S={S} t={t} rot={-6} seed={3} hbInti={seg(t, pos + 0.8, nu + 0.6)} />
            {Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 13) * 0.78; return <path key={`kr${i}`} d={gumpal(960 + Math.cos(a) * q * 205, 520 + Math.sin(a) * q * 118, 34 - (i % 3) * 7, 22 - (i % 3) * 4, i + 90, 0.25, 7, t)} fill={i % 3 ? "#34188c" : "#9a7cff"} opacity={0.75} />; })}
            <ellipse cx={960} cy={522} rx={228} ry={136} fill="none" stroke="#fff3d0" strokeWidth={7} strokeDasharray="28 22" strokeDashoffset={-t * 34} strokeLinecap="round" transform="rotate(-6 960 520)" />
            {Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, q = 0.58 + (i % 5) * 0.07; return <Hemoglobin key={i} x={960 + Math.cos(a) * 500 * q} y={520 + Math.sin(a) * 300 * q} s={22} S={S} t={t} seed={i} />; })}
            {[0, 1, 2, 3].map((i) => { const u = clamp((t - pos - i * 0.6) / 1.6); if (u <= 0 || u >= 1) return null; return <Hemoglobin key={`m${i}`} x={mix(960 + [-420, 430, -300, 330][i], 960 + (i - 1.5) * 84, u)} y={mix(520 + [-90, -60, 170, 150][i], 520 + (i % 2 ? 36 : -36), u)} s={26} S={S} t={t} seed={i + 50} />; })}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="gumpal" warna={RAK} tebal={150} blur={9} seed={135} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s32: dua cincin hari di lantai, kamera tarik mundur; maskot menutup buku catatan, alas ditutup lagi */
const S32a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 100]; const fo = kata(word, "weeks", 3), tw = kata(word, "twenty", 5.6), diff = kata(word, "Different", 6.6);
  const jauh = seg(t, diff - 0.2, diff + 1.6);
  const x1 = mix(520, 420, jauh), x2 = mix(1320, 1450, jauh);
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={430}>
            <Sorot x={x1} lantai={720} w={300} /><Sorot x={x2} lantai={700} w={440} />
            <CincinHari x={x1} y={720} rx={180} ry={96} n={14} p={seg(t, 0.8, fo + 0.3, Easing.linear)} t={t} />
            <CincinHari x={x2} y={700} rx={390} ry={185} n={42} p={seg(t, 0.8, tw + 0.5, Easing.linear)} t={t} />
            <SelBurung x={x1} y={690} r={105} S={S} t={t} rot={-10} seed={2} /><Eritrosit x={x2} y={670} r={125} tilt={0.35} rot={-12} S={S} t={t} seed={1} />
            <Hewan x={x1} y={420} jenis="burung" /><Hewan x={x2} y={330} jenis="mamalia" />
            {jauh > 0 && Array.from({ length: 12 }, (_, i) => { const kiri = i < 6, a = (i % 6) * 1.047 + t * 0.5; const cx = (kiri ? x1 : x2) + Math.cos(a) * (kiri ? 270 : 470), cy = (kiri ? 700 : 690) + Math.sin(a) * (kiri ? 150 : 250);
              return <path key={i} opacity={jauh} d={i % 3 === 0 ? bulat(cx, cy, 24) : i % 3 === 1 ? kotak(cx - 22, cy - 22, 44, 44, 9) : `M${cx} ${cy - 28}L${cx + 27} ${cy + 20}H${cx - 27}Z`} fill={["#3ed6c4", "#e8488c", "#ffa53c", "#8f7aff"][i % 4]} />; })}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={RAK} tebal={140} blur={9} seed={137} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S32b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const op = kata(word, "open", 3.4);
  const tutup = seg(t, 0.3, op);
  return (
    <Palet p={MUSEUM}>
      <Frame vignette={0.55}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={800}>
            <Sorot x={1080} lantai={800} w={260} o={1 - tutup * 0.5} /><Sorot x={1580} lantai={800} w={260} o={1 - tutup * 0.5} /><Sorot x={480} lantai={800} w={300} />
            <Alas x={1080} y={660} w={400} S={S} t={t} tutup={tutup} tinggi={160} /><Alas x={1580} y={660} w={400} S={S} t={t + 1} tutup={tutup} tinggi={160} />
            <Akting x={480} y={890} t={t} napasKuat={1.2} angguk={[op - 0.6]}><g transform="translate(-480 -890)"><Aksolotl x={480} y={890} s={1.2} t={t} expr="calm" /></g></Akting>
            {t > op - 0.2 && <Angka x={1330} y={300} teks="?" s={200} p={pop(t, op - 0.2, 0.3)} c="#ffe24a" />}
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="gumpal" warna={RAK} tebal={150} blur={9} seed={139} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* ================= bab F: harganya ================= */

/* s33: buku tertinggal menjauh; sel gagal membelah; jauh di bawah, sel induk sumsum membelah dan mengirim sel muda */
const S33a: React.FC = () => {
  const { t, dur, cam } = useShot(); const S: V2 = [1600, 260]; const p = seg(t, 0, dur + 0.4);
  return (
    <Palet p={SENJA}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={0.4}><SinarBesar x={S[0]} y={S[1]} rx={220} ry={200} t={t} rot={0} o={0.7} warna={["#fff0e0", "#f0c8a8", "#c08a98"]} /></Lapis>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={0.8} sel={false}>
            <g opacity={1 - p * 0.55} transform={`translate(${-p * 240} ${p * 30})`}><Alas x={420} y={650} w={330} S={S} t={t} tinggi={90} /><Buku x={420} y={510} s={140} S={S} t={t} /></g>
            <Protagonis x={mix(820, 1420, p)} y={500} r={210} S={S} t={t} />
          </Lorong>
        </Lapis>
        <Kelabu o={0.45} />
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={KELABU} tebal={150} blur={8} seed={141} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S33b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1600, 260]; const dv = kata(word, "divide", 2.4);
  const kk = t < dv + 0.3 ? seg(t, dv - 1.6, dv + 0.3) : 1 - seg(t, dv + 0.4, dv + 0.9, Easing.out(Easing.back(2.6)));
  return (
    <Palet p={SENJA}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={0.4} sel={false}><g transform={`translate(${Math.sin(t * 30) * 5 * (t > dv - 0.6 && t < dv + 0.4 ? 1 : 0)} 0)`}><Jepit x={960} y={530} r={280} k={kk * 0.85} S={S} /></g>
            <g opacity={seg(t, dv - 1.6, dv - 0.8)}><path d="M960 250V810" stroke="#fff3d0" strokeWidth={9} strokeDasharray="28 24" strokeLinecap="round" fill="none" />{t > dv + 0.2 && <g transform={`translate(960 280) scale(${pop(t, dv + 0.2, 0.3)})`}><circle r={66} fill="#12062e" /><path d="M-30 -30L30 30M30 -30L-30 30" stroke="#ff4f6e" strokeWidth={17} strokeLinecap="round" /></g>}</g>
          </Lorong>
        </Lapis>
        <Kelabu o={0.45} />
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="sel" warna={KELABU} tebal={160} blur={8} seed={143} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S33c: React.FC = () => {
  const { t, dur, cam } = useShot(); const S: V2 = [1300, 240];
  const belah = seg(t, 0.8, 2.2), naik = seg(t, 2.2, dur + 0.3);
  return (
    <Frame vignette={0.5}>
      <Lapis cam={cam} d={1}>
        <Sumsum S={S} t={t} kosong={[[720, 600, 340]]} pembuluh={false}>
          <Pembuluh p={[[-190, 260], [500, 150], [1200, 420], [2100, 220]]} lebar={220} S={S} t={t} seed={17} n={9} />
          <SelMuda x={mix(700, 560, belah)} y={mix(680, 710, belah)} r={mix(190, 150, belah)} tahap={0} S={S} t={t} seed={52} />
          {belah > 0.05 && <SelMuda x={mix(720, 900, belah) + naik * 420} y={mix(670, 640, belah) - naik * 330} r={mix(170, 105, naik)} tahap={naik > 0.6 ? 2 : 1} S={S} t={t} seed={54} />}
          <Pulau x={1500} y={720} r={96} S={S} t={t} />
        </Sumsum>
      </Lapis>
      <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "bawah"]} jenis="sel" warna={["#14031c", "#330a36", "#7a2456"]} tebal={170} blur={8} seed={145} /></Lapis>
    </Frame>
  );
};

/* s34: di dalam cakram: rak kosong tempat buku, bangku kosong perakit, alat retak; rak alat yang tersisa aus */
const S34a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1250, 300]; const bd = kata(word, "builders", 1.8), pr = kata(word, "proteins", 5);
  const hilangBuku = seg(t, 0.4, 1.4), hilang = seg(t, bd - 0.2, bd + 0.9), retak = seg(t, pr - 0.8, pr + 0.2);
  return (
    <Palet p={SENJA}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Dalam S={S} t={t} w={["#3a0a1a", "#7a2236", "#b04a52", "#e89a80"]}>
            <Cahaya x={1000} y={520} r={760} c="#e8a080" o={0.18} />
            {Array.from({ length: 26 }, (_, i) => <g key={`hb${i}`} opacity={0.35}><Hemoglobin x={R(i, 61) * 1900 + Math.sin(t * 0.7 + i) * 14} y={i % 2 ? 90 + R(i, 62) * 190 : 800 + R(i, 62) * 200} s={22 + R(i, 63) * 22} S={S} t={t} seed={i + 70} /></g>)}
            <Organ d={kotak(260, 520, 430, 52, 26)} x={475} y={546} r={60} w={W.nila} S={S} terang /><Organ d={kotak(1180, 700, 620, 58, 28)} x={1490} y={729} r={70} w={W.nila} S={S} terang />
            <g opacity={1 - hilangBuku} transform={`translate(0 ${-hilangBuku * 120})`}><Buku x={475} y={400} s={130} S={S} t={t} /></g>
            <path d={kotak(375, 300, 200, 220, 18)} fill="none" stroke="#ffe0c8" strokeWidth={7} strokeDasharray="22 20" strokeLinecap="round" opacity={hilangBuku * 0.8} />
            {[1290, 1500, 1700].map((x, i) => <g key={i}><g opacity={1 - hilang} transform={`translate(0 ${-hilang * 100})`}><Perakit x={x} y={620} s={74} S={S} t={t} kerja={1 - hilang} /></g><ellipse cx={x} cy={688} rx={74} ry={15} fill="none" stroke="#ffe0c8" strokeWidth={6} strokeDasharray="18 16" opacity={hilang * 0.75} /></g>)}
            <Protein x={920} y={520} s={130} jenis={1} S={S} t={t} retak={retak} />
          </Dalam>
        </Lapis>
        <Kelabu o={0.25} />
        <Lapis cam={cam} d={1.15}><Debu t={t} x={960} y={-100} n={30} arah={90} sebar={70} warna="#e8c8c0" /></Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={["#1a0410", "#3a0c20", "#6a2a3a"]} tebal={110} blur={9} seed={147} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S34b: React.FC = () => {
  const { t, dur, cam } = useShot(); const S: V2 = [1260, 320]; const aus = seg(t, 0.4, dur);
  return (
    <Palet p={SENJA}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Dalam S={S} t={t} w={["#3a0a1a", "#7a2236", "#b04a52", "#e89a80"]}>
            <Cahaya x={1000} y={520} r={760} c="#e8a080" o={0.18} />
            {Array.from({ length: 22 }, (_, i) => <g key={`hb${i}`} opacity={0.35}><Hemoglobin x={R(i, 64) * 1900 + Math.sin(t * 0.7 + i) * 14} y={i % 2 ? 90 + R(i, 65) * 240 : 810 + R(i, 65) * 190} s={22 + R(i, 66) * 22} S={S} t={t} seed={i + 40} /></g>)}
            <Organ d={kotak(300, 650, 1420, 60, 30)} x={1010} y={680} r={80} w={W.nila} S={S} terang />
            {[470, 740, 1010, 1280, 1550].map((x, i) => <g key={i}><Protein x={x} y={555} s={92} jenis={i} S={S} t={t} /><g opacity={clamp(aus * 5 - i * 0.7)}>{[0, 1, 2].map((j) => <path key={j} d={gumpal(x - 36 + j * 34, 535 + (j % 2) * 34, 17, 10, i * 3 + j, 0.45, 6)} fill="#1c0420" opacity={0.7} />)}</g></g>)}
          </Dalam>
        </Lapis>
        <Kelabu o={0.25} />
        <Lapis cam={cam} d={1.15}><Debu t={t} x={960} y={-100} n={24} arah={90} sebar={70} warna="#e8c8c0" /></Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas"]} jenis="gumpal" warna={["#1a0410", "#3a0c20", "#6a2a3a"]} tebal={150} blur={9} seed={149} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s35: kamera terguncang di tikungan; gelembung membran lepas; muda lentur vs tua kaku */
const S35a: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [1600, 260]; const fifth = kata(word, "fifth", 7.4), bub = kata(word, "bubbles", 3.2);
  const p = seg(t, bub - 0.4, fifth + 0.8);
  const bentur = Math.exp(-(((t % 2) - 1) ** 2) * 14);
  const x = 880 + Math.sin(t * 1.7) * 90, y = 540 + Math.sin(t * 3.14) * 120, r = mix(260, 226, p);
  return (
    <Palet p={PUDAR}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Lorong S={S} t={t} arus={1.6}>
            <g transform={`translate(${x} ${y}) scale(${1 + bentur * 0.07} ${1 - bentur * 0.09}) translate(${-x} ${-y})`}><Protagonis x={x} y={y} r={r} S={S} t={t} tilt={mix(0.3, 0.14, p)} /></g>
            {Array.from({ length: 9 }, (_, i) => { const u = clamp((t - bub - i * 0.45) / 1.8); if (u <= 0 || u >= 1) return null; const a = i * 2.4; return <g key={i} opacity={1 - u}><Gelembung x={x + Math.cos(a) * mix(r * 0.9, r + 220, u) - u * 260} y={y + Math.sin(a) * mix(r * 0.7, r + 90, u)} r={30 - u * 10} S={S} /></g>; })}
          </Lorong>
        </Lapis>
        <Kelabu o={0.6} />
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["atas", "bawah"]} jenis="sel" warna={KELABU} tebal={150} blur={8} seed={151} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S35b: React.FC = () => {
  const { t, cam } = useShot(); const S: V2 = [960, 120]; const kk = Math.max(0, Math.sin(t * 3.4));
  return (
    <Palet p={PUDAR}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={820}>
            <ellipse cx={590} cy={830} rx={260} ry={38} fill="#08021e" opacity={0.5} /><ellipse cx={1350} cy={830} rx={220} ry={32} fill="#08021e" opacity={0.5} />
            <Banding x={590} y={540} r={260} tekuk={kk * 0.9} S={S} /><Banding x={1350} y={560} r={215} tekuk={kk * 0.2} S={S} tua />
            <Angka x={590} y={240} teks="YOUNG" s={56} /><Angka x={1350} y={300} teks="OLD" s={56} />
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["bawah"]} jenis="gumpal" warna={KELABU} tebal={140} blur={9} seed={153} /></Lapis>
      </Frame>
    </Palet>
  );
};

/* s36: peta senja, pasak hampir 120; garis luar sel muda di atas sel tua yang lebih rapat */
const S36a: React.FC = () => {
  const { t, dur, word, cam } = useShot(); const tw = kata(word, "twenty", 3.6);
  const h = mix(0.7, 0.97, seg(t, 0.3, tw + 0.6));
  return (
    <Palet p={SENJA}>
      <Frame vignette={0.45}>
        <Lapis cam={cam} d={1}><Peta t={t * 0.6} nyala={[0.2, 0.2, 0.2, seg(t, tw - 0.4, tw + 0.6)]} pos={mix(0.48, 0.7, seg(t, 0, dur))} hari={h} sorotHari={0.6} malam={0.45} />
          {/* bayang senja menutup sisi kanan peta (otot) agar fokus ke cincin hari */}
          <defs><radialGradient id="bayangSenja36"><stop offset="0" stopColor="#0e0a1a" stopOpacity={0.94} /><stop offset="0.6" stopColor="#120e20" stopOpacity={0.8} /><stop offset="1" stopColor="#120e20" stopOpacity={0} /></radialGradient></defs>
          <ellipse cx={1720} cy={540} rx={470} ry={430} fill="url(#bayangSenja36)" /></Lapis>
        <Lapis cam={cam} d={0.5}><SinarBesar x={2000} y={-60} rx={260} ry={200} t={t} rot={0} o={0.75} warna={["#fff0d8", "#f8b888", "#c86a7a"]} /></Lapis>
        <Lapis cam={cam} d={1.25}><Bingkai t={t} sisi={["kiri"]} jenis="daun" warna={["#0e0a1a", "#1e1630", "#3a2a4a"]} tebal={120} blur={7} seed={155} /></Lapis>
      </Frame>
    </Palet>
  );
};
const S36b: React.FC = () => {
  const { t, word, cam } = useShot(); const S: V2 = [960, 120]; const sp = kata(word, "spare", 1.8);
  const g = seg(t, 0.2, sp);
  return (
    <Palet p={PUDAR}>
      <Frame vignette={0.5}>
        <Lapis cam={cam} d={1}>
          <Panggung S={S} t={t} lantai={860}>
            <circle cx={960} cy={525} r={330} fill="#ffe24a" opacity={0.2 * g} />
            <circle cx={960} cy={525} r={330} fill="none" stroke="#ffe24a" strokeWidth={9} strokeDasharray="30 24" strokeDashoffset={-t * 30} strokeLinecap="round" opacity={g} />
            <Eritrosit x={960} y={525} r={mix(325, 250, g)} tilt={0.14} rot={-8} S={S} t={t} seed={2} />
          </Panggung>
        </Lapis>
        <Lapis cam={cam} d={1.3}><Bingkai t={t} sisi={["kiri", "kanan"]} jenis="gumpal" warna={KELABU} tebal={150} blur={9} seed={157} /></Lapis>
      </Frame>
    </Palet>
  );
};

export const babEF = {
  s28: [shot(S28, k({ labels: { "WHY?": [690, 200, "none"], SUSPICIONS: [1470, 270, "none"] }, from: [680, 700] }, [{ at: 0, x: 560, y: 620, z: 1.25 }, { at: "why+0.6", x: 640, y: 600, z: 1.2 }, { at: "suspicions", x: 1150, y: 560, z: 1.0 }, { at: "akhir", x: 1180, y: 560, z: 1.02, e: "rata" }])), null],
  s29: [
    shot(S29a, k({ labels: { "BENDS EASIER?": [570, 200, "none"] } }, [{ at: 0, x: 600, y: 520, z: 1.3 }, { at: "akhir", x: 640, y: 520, z: 1.2 }])),
    shot(S29b, k({ labels: { "MORE ROOM?": [1450, 200, "none"] }, from: [1450, 500] }, [{ at: 0, x: 960, y: 520, z: 1.0 }, { at: "room", x: 1380, y: 520, z: 1.25 }, { at: "akhir", x: 1400, y: 520, z: 1.28, e: "rata" }])),
  ],
  s30: [
    shot(S30a, k({}, [{ at: 0, x: 640, y: 620, z: 1.3 }, { at: 1.2, x: 760, y: 600, z: 1.2 }, { at: "akhir", x: 1100, y: 520, z: 1.05 }])),
    shot(S30b, k({ labels: { "NUCLEUS KEPT": [640, 160, "none"] }, from: [1330, 470] }, [{ at: 0, x: 960, y: 520, z: 1.0 }, { at: "keep", x: 820, y: 520, z: 1.1 }, { at: "akhir", x: 800, y: 520, z: 1.12, e: "rata" }])),
    shot(S30c, k({ labels: { "ONLY MAMMALS": [1500, 150, "none"] }, from: [1660, 400] }, [{ at: 0, x: 600, y: 500, z: 1.3 }, { at: "mammals-0.4", x: 1450, y: 470, z: 1.3 }, { at: "akhir", x: 1200, y: 500, z: 1.05 }])),
  ],
  s31: [
    shot(S31a, k({ labels: { SIMILAR: [960, 190, "none"] } }, [{ at: 0, x: 960, y: 520, z: 1.2 }, { at: 2.6, x: 960, y: 560, z: 1.0 }, { at: "akhir", x: 960, y: 560, z: 1.05, e: "rata" }])),
    null,
    shot(S31b, k({ labels: { POSSIBLY: [960, 160, "none"] }, from: [960, 520] }, [{ at: 0, x: 960, y: 520, z: 1.0 }, { at: "akhir", x: 960, y: 520, z: 1.22 }])),
  ],
  s32: [
    shot(S32a, k({ labels: { "~6 WEEKS": [470, 230, "none"], "~120 DAYS": [1390, 165, "none"] } }, [{ at: 0, x: 960, y: 620, z: 1.2 }, { at: "twenty", x: 960, y: 600, z: 1.05 }, { at: "akhir", x: 960, y: 580, z: 0.95 }])),
    null,
    shot(S32b, k({ labels: { "OPEN QUESTION": [1330, 150, "none"] } }, [{ at: 0, x: 800, y: 620, z: 1.2 }, { at: "open", x: 1000, y: 560, z: 1.02 }, { at: "akhir", x: 1000, y: 560, z: 1.0, e: "rata" }])),
  ],
  s33: [
    shot(S33a, k({ from: [960, 540] }, [{ at: 0, x: 600, y: 540, z: 1.35 }, { at: "akhir", x: 1100, y: 520, z: 1.0 }])),
    shot(S33b, k({ labels: { "CAN'T DIVIDE": [960, 150, "none"] } }, [{ at: 0, x: 960, y: 530, z: 1.0 }, { at: "divide", x: 960, y: 520, z: 1.15 }, { at: "akhir", x: 960, y: 520, z: 1.1, e: "rata" }])),
    shot(S33c, k({ labels: { "MARROW ONLY": [700, 380] } }, [{ at: 0, x: 760, y: 640, z: 1.25 }, { at: 2.4, x: 860, y: 600, z: 1.15 }, { at: "akhir", x: 1100, y: 420, z: 1.1 }])),
  ],
  s34: [
    shot(S34a, k({ labels: { "NO BUILDERS": [1500, 480], "NO NEW PROTEINS": [920, 300] }, from: [960, 520] }, [{ at: 0, x: 520, y: 480, z: 1.3 }, { at: "builders", x: 1400, y: 560, z: 1.2 }, { at: "proteins", x: 960, y: 520, z: 1.25 }, { at: "akhir", x: 960, y: 520, z: 1.2, e: "rata" }])),
    null,
    shot(S34b, k({}, [{ at: 0, x: 600, y: 560, z: 1.3 }, { at: "akhir", x: 1400, y: 560, z: 1.3 }])),
  ],
  s35: [
    shot(S35a, k({ labels: { "UP TO 20%": [1550, 240, "none"] } }, [{ at: 0, x: 900, y: 540, z: 1.15, r: -2 }, { at: 1.0, x: 930, y: 520, z: 1.18, r: 2.5 }, { at: 2.0, x: 880, y: 560, z: 1.15, r: -2.5 }, { at: 3.0, x: 920, y: 530, z: 1.12, r: 1.5 }, { at: "fifth", x: 960, y: 540, z: 1.05, r: 0 }, { at: "akhir", x: 960, y: 540, z: 1.05, r: 0, e: "rata" }])),
    null,
    shot(S35b, k({ labels: { "LESS BENDY": [1350, 170] } }, [{ at: 0, x: 960, y: 540, z: 1.05 }, { at: "akhir", x: 1100, y: 540, z: 1.12 }])),
  ],
  s36: [
    shot(S36a, k({ labels: { "NEAR DAY 120": [960, 600, "none"] }, from: [960, 760] }, [{ at: 0, x: 960, y: 560, z: 1.0 }, { at: "twenty", x: 960, y: 680, z: 1.2 }, { at: "akhir", x: 960, y: 700, z: 1.24, e: "rata" }])),
    shot(S36b, k({ labels: { "LESS SPARE": [960, 160, "none"] } }, [{ at: 0, x: 960, y: 525, z: 1.1 }, { at: "akhir", x: 960, y: 525, z: 1.2 }])),
  ],
};

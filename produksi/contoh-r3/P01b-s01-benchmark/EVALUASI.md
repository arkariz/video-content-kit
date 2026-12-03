# P01b s01: cara membuat naskah dan gambar seperti contoh (wajib dibaca)

**Status:** acuan semua produksi, disetujui kreator (still 2026-11-26, animasi 2026-11-27). **Disetujui dengan pengecualian:** pada still, material dan polesan dinilai agent 3, di bawah ambang gate (`pengecualian_kreator` di `04-still.json`). Yang ditiru prosesnya; skor 3 bukan standar lulus. Angka evaluasi lengkap ada di `RIWAYAT.md`.

Alurnya satu arah: **klaim → brief → naskah + shots → arah visual → kode → still → kritik → perbaikan → animasi.** Gambar yang bagus lahir dari empat langkah pertama; jangan mulai dari kode.

## Gambar target

Buka dan lihat sebelum menulis arah visual atau kode:

- `04-still/putaran-7/s01-Master16x9-t2.9.jpg` (16:9) dan `s01-Short9x16-t2.9.jpg` (9:16).
- `04-still/putaran-0-P01/s01-Master16x9-t3.3.jpg`: topik yang sama sebelum proses ini. Inilah hasil yang ditolak.

Bila gambar tidak bisa dibuka di sesimu, katakan itu, jangan menebak isinya, dan jangan mengisi skor still.

Yang membuat putaran 7 bekerja:

| Yang terlihat | Aturannya untuk topik lain |
| --- | --- |
| Tetes cyan besar adalah satu-satunya benda sejenuh itu | Subjek utama (L1) paling jenuh, paling kontras, paling detail |
| Bentuk roti burger, dasar pipih cekung, beda dari tetes kecil dan siluet air mata | Siluet dirancang dari klaim fakta dan lolos uji satu warna |
| Air punya 4 nada, sabit putih, rim jingga putus, pantulan kota | Material dibangun dari bidang datar bertingkat, bukan gradien |
| Kota: gedung 3/4 beda tipe, menara air, kereta, atap gelap di depan | Lingkungan adalah dunia dengan tengara dan 3 tipe benda |
| Yang jauh pucat ke warna langit, yang depan gelap | Kedalaman dari geser warna, bukan blur |
| Senja dari kanan bawah mengenai tetes dan gedung | Satu arah cahaya untuk semua benda |
| Label di langit kiri atas, caption bawah tidak menutup subjek | Ruang negatif disiapkan untuk label |
| Atap dan talang terlihat di bawah | Lingkungan menunjuk ke scene berikutnya |

## Urutan baca

Panduan ini ditambah baris tahap yang dikerjakan. **Untuk kode adegan, still, dan video: baris 4 dan 5 beserta gambar target.** File lain dibuka bila perlu; baris 6 berisi contoh kritik lengkap.

| # | Tahap | Baca | Pelajari |
| --- | --- | --- | --- |
| 1 | Riset fakta | `../P01-tetes-air/01-riset-viral.md`, bagian Riset fakta | Format klaim, status jujur, miskonsepsi |
| 2 | Brief | `../P01-tetes-air/02-brief.md` | Pertanyaan utama, alur pengungkapan, jangkar |
| 3 | Naskah + shots | `03-script.json` | Shot, label per kata, `sources`, `visual_spec` |
| 4 | Arah visual | `03-visual.json` | Kedalaman detail yang diharapkan per subjek dan scene |
| 5 | Kode | `04-shots.tsx`, `parts/ghost.tsx`; `produksi/remotion/src/r3/art/water.tsx` sebagai contoh aset L1 | Susunan lapisan, waktu, aset |
| 6 | Putaran still | `04-still.json` → `scenes.s01.riwayat` | Cara menulis kritik |
| 7 | Animasi | `RIWAYAT.md`, bagian "Phase D" | Lembar frame per 0,5 dtk, cek determinisme |
| 8 | Jejak teknis | `04-proses.jsonl` | Dicatat otomatis oleh `render.mjs` |

Dokumen gaya yang paling menentukan gambar: `produksi/STYLE.md` bagian 2 sampai 5 dan `produksi/PIPELINE.md` "Mesin R3" 9 dan 10.

## Tahap 1-2: klaim dan brief

1. Tulis dulu semua yang akan **digambar**: bentuk, bagian, ukuran relatif, lingkungan, gerak. Tiap hal jadi klaim `C01…` dengan URL, kutipan, status (`terverifikasi`, `disederhanakan`, `belum`). Contoh: C01 "tetes besar memipih seperti roti burger" nantinya mengunci siluet.
2. Catat miskonsepsi. Di contoh, miskonsepsi "air mata" menjadi hook dan gambar pertama.
3. Yang tidak ada sumbernya ditulis `belum` dan tidak digambar sebagai fakta (C15 satu tetes yang dilacak = `metaphor`).
4. Brief: satu pertanyaan utama, alur pengungkapan per scene dengan id klaim, satu jangkar visual yang muncul di awal dan akhir.

## Tahap 3: naskah

Contoh s01, satu kalimat:

> Raindrops are not teardrops: big ones flatten like hamburger buns.

- Kalimat pertama membongkar miskonsepsi dengan benda yang bisa digambar, lalu memberi bandingan sehari-hari.
- `shots[].show` menyebut **benda, keadaan, dan tempat**: "satu tetes besar jatuh melewati kota senja; siluet air mata muncul pudar lalu dicoret; tetes kecil tetap bulat; udara naik di bawah tetes". "Tampilkan tetes hujan" tidak cukup.
- `shots[].motion` menyebut apa yang berubah.
- Label maksimal 3 kata, dipasang pada kata yang diucapkan: `{"text": "FLATTENS", "word": "flatten"}`.
- Scene faktual punya `sources` dengan id klaim; tingkat atas punya `anchor`, `cast`, `visual_spec`.

## Tahap 4: arah visual (`03-visual.json` versi 2)

Ukuran cukup: **animator lain bisa menggambar tanpa bertanya.** Untuk tiap scene:

| Bidang | Tingkat detail di contoh |
| --- | --- |
| `subjects[]` L1: `silhouette`, `proportions` | "lebar 1,5 kali tinggi, kubah atas, dasar rata cekung 8%"; "tinggi 300 px logis pada 16:9" |
| `material` | jenis dari `STYLE.md` 2.4, 4 warna hex, letak tiap highlight, transparansi |
| `details`, `must_show`, `must_not` | "sabit highlight kiri atas"; dilarang "ujung lancip, wajah, garis tinta" |
| `treatment`, `claims` | `literal`, `simplified`, atau `metaphor`, merujuk id klaim |
| `environment` | tengara, ≥3 tipe benda, 2-3 kejadian hidup, isi tiap lapisan `bg/far/mid/subject/fg/atmos` |
| `light` | arah dan warna kunci, warna bayangan, rim, sumber nyata, bayangan kontak |
| `composition` | posisi dalam pecahan bingkai ("x 0,38, y 0,42"), fokus, ruang untuk label |
| `animation` | awal, urutan dengan kata pemicu, kamera, gerak sekunder, deformasi, akhir |
| `art_refs`, `simplifications`, `assets` | teknik T1-T13 yang diminta; apa yang tidak literal; aset yang harus dibuat |

Fakta mengunci bentuk dan perilaku. Gaya hanya menafsirkan. Gambar tidak boleh menambah fakta.

## Tahap 5: menggambar

### 1. Subjek utama dulu (`parts/` di folder siklus)

Cek `@r3/art` dulu (daftar di `PIPELINE.md` "Mesin R3" 9). Subjek L1 topik baru hampir selalu digambar sendiri, meniru `Drop2`:

1. **Satu fungsi path** dari kurva bezier, dengan parameter keadaan (`flat` 0..1). Bukan tumpukan lingkaran dan kotak.
2. **Badan bertingkat:** `Shade` dengan 4 nada `[inti, bayangan, dasar, highlight]` yang hue-nya bergeser, `L` = arah cahaya.
3. **Isi di dalam badan** (anak `Shade`): detail yang menjelaskan, lobus nada terang pemecah bidang luas, inti bayangan, satu garis permukaan.
4. **Tepi material:** untuk air, meniskus (cincin gelap lalu garis terang di dalam).
5. **Rim** berwarna sumber cahaya, garis putus berujung bulat.
6. **Sabit highlight besar** dan 2-3 titik kilap untuk material mengilap saja.
7. **Bayangan kontak** bila menyentuh permukaan.

### 2. Susun lapisan (urutan di `04-shots.tsx`)

| `Layer d` | Isi di contoh | Perlakuan |
| --- | --- | --- |
| 0 | langit gradien + matahari | tanpa detail |
| 0,08 | awan gugus lobus | bawah menyala |
| 0,2 | dua lapis kota jauh, celah untuk matahari, pita kabut | 1-2 nada, digeser ke warna langit |
| 0,35 | jembatan kereta layang | siluet bergerak |
| 0,6 | gedung 3/4 beberapa tipe, menara air, pohon, lampu, kabut | 3-4 nada, 2-3 keluarga warna |
| (tanpa `Layer`) | hujan dua kedalaman, sapuan cahaya hangat radial | di belakang subjek |
| 1 | subjek, pendukung, metafora, garis sebab | rendering penuh |
| 1,5 | sudut atap gelap | latar depan, sebagian keluar bingkai |

### 3. Komposisi

- 16:9 (1920×1080): subjek di sekitar sepertiga kiri, y 455, radius 205; tengara di sepertiga kanan; label di ruang kosong atas; benda penting di atas y 860.
- 9:16: disusun ulang lewat `vertical`, bukan dipotong: posisi dan ukuran subjek, geseran kota (`cityShift`, `cityDrop`), `focus` pada `shot()`.

### 4. Gerak

- Waktu dari kata: `word("flatten")`, selalu dengan nilai cadangan.
- Semua gerak fungsi dari `t` (deterministik; tanpa `Math.random`).
- Perubahan utama: `Easing.back` untuk overshoot lalu goyang teredam; volume benda lunak dijaga (`sx·sy ≈ 1`).
- Kamera punya tujuan: dolly 8% lalu tilt kecil yang mengungkap tempat berikutnya.
- Tiap lapisan punya gerak sekunder kecil.

## Kerangka awal `04-shots.tsx`

Salin, lalu **ganti subjek, lingkungan, palet, kata pemicu, dan posisi** sesuai `03-visual.json`. Kerangka ini hanya susunan; dibiarkan apa adanya hasilnya generik dan tidak lulus.

<!-- kerangka:mulai -->
```tsx
import React from "react";
import { Easing } from "remotion";
import { Frame, Layer, defineShots, mix, seg, shot, useShot } from "@r3";
import { Block, FarCity, Gables, MistBand, RoofCorner, Shade, Sky, TEAL, Tones, VIOLET } from "@r3/art";

const atau = (x: number, cadangan: number) => (Number.isFinite(x) ? x : cadangan);

// Subjek L1: satu fungsi path + parameter keadaan. Pindahkan ke parts/ bila sudah jadi.
const NADA: Tones = ["#5a1f3a", "#9c2f55", "#e0517a", "#ffb3c4"];
const bentuk = (r: number, buka: number) => {
  const w = r * (1 + 0.25 * buka), h = r * (1 - 0.2 * buka);
  return `M${-w} 0C${-w} ${-h * 0.7} ${-w * 0.5} ${-h * 1.05} ${w * 0.05} ${-h}C${w * 0.7} ${-h * 0.95} ${w} ${-h * 0.45} ${w} ${h * 0.1}C${w} ${h * 0.75} ${w * 0.45} ${h} ${-w * 0.1} ${h * 0.95}C${-w * 0.7} ${h * 0.9} ${-w} ${h * 0.5} ${-w} 0Z`;
};
const Subjek: React.FC<{ x: number; y: number; r: number; buka: number; t: number }> = ({ x, y, r, buka, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.2) * 6})`}>
    <Shade d={bentuk(r, buka)} tones={NADA} L={[-0.3, -0.95]} s={[r * 0.1, r * 0.26, r * 0.14]}>
      {/* detail dalam yang menjelaskan subjek */}
      <ellipse cx={r * 0.15} cy={r * 0.1} rx={r * 0.35} ry={r * 0.28} fill={NADA[0]} opacity={0.55} />
    </Shade>
    {/* rim sumber cahaya, lalu highlight */}
    <path d={`M${r * 0.9} ${r * 0.1}Q${r * 0.85} ${r * 0.7} ${r * 0.35} ${r * 0.82}`} stroke="#ffb36b" strokeWidth={r * 0.045} fill="none" strokeLinecap="round" strokeDasharray={`${r * 0.4} ${r * 0.12}`} />
    <path d={`M${-r * 0.75} ${-r * 0.15}Q${-r * 0.6} ${-r * 0.7} ${-r * 0.05} ${-r * 0.78}Q${-r * 0.45} ${-r * 0.5} ${-r * 0.62} ${-r * 0.1}Z`} fill="#fff" opacity={0.85} />
  </g>
);

const Pertama: React.FC = () => {
  const { t, word, vertical, dur } = useShot();
  const picu = atau(word("flatten"), 2); // ganti dengan kata dari narasimu
  const masuk = seg(t, 0, 0.9, Easing.out(Easing.cubic));
  const buka = seg(t, picu, picu + 0.5, Easing.out(Easing.back(1.4)));
  const cam = { x: 960 + Math.sin(t * 0.37) * 8, y: mix(540, 580, seg(t, picu + 0.7, dur + 0.6)), z: mix(1, 1.08, seg(t, 0, dur + 0.6, Easing.inOut(Easing.sin))) };
  const x = vertical ? 760 : 720, y = (vertical ? 500 : 460) + mix(-160, 0, masuk), r = vertical ? 170 : 200;
  const geser = vertical ? -390 : 0;
  return (
    <Frame vignette={0.45}>
      <Layer cam={cam} d={0}><Sky t={t} /></Layer>
      <Layer cam={cam} d={0.2}>
        <FarCity x0={-500} x1={2500} base={800} seed={21} fill="#4c3a86" hi="#e0868a" t={t} gap={[930, 1180]} />
        <MistBand y={660} h={260} color="#b0609a" op={0.5} />
      </Layer>
      <Layer cam={cam} d={0.6}>
        <g transform={`translate(${geser} 0)`}>
          <Gables x={620} base={1180} n={4} w={170} h={190} seed={4} t={t} />
          <Block x={300} base={1190} w={260} h={330} side={40} seed={8} t={t} top="dome" tones={VIOLET} />
          <Block x={1300} base={1200} w={300} h={580} side={56} seed={2} t={t} />
          <Block x={1700} base={1220} w={290} h={700} side={50} seed={9} t={t} top="step" tones={TEAL} />
        </g>
      </Layer>
      <Layer cam={cam} d={1}><Subjek x={x} y={y} r={r} buka={buka} t={t} /></Layer>
      <Layer cam={cam} d={1.5}><RoofCorner x={vertical ? 320 : -60} y={vertical ? 1095 : 975} t={t} /></Layer>
    </Frame>
  );
};

// Teks label harus sama dengan shots[].labels; posisinya di ruang kosong atas agar tidak menutup subjek.
export default defineShots({ s01: [shot(Pertama, { labels: { "NOT A TEARDROP": [560, 80, "none"], "FLATTENS": [560, 170, "none"] }, drift: false, focus: 760 })] });
```
<!-- kerangka:selesai -->

Kerangka ini sudah diuji (typecheck dan still 16:9 serta 9:16) memakai naskah s01 contoh. Hasilnya adegan datar yang rapi, masih jauh dari gambar target: jarak itu diisi oleh Tahap 4 sampai 6.

## Tahap 6: putaran still

Perintah untuk siklus track: `node scripts/pipeline/still.mjs --track <ID> --siklus <NNN>`. Preview cepat dan contoh ini:

```
node scripts/produksi/render.mjs --track _contoh --siklus P01 --script produksi/contoh-r3/P01b-s01-benchmark/03-script.json --still s01 --at 0.6,1.5,2.9,3.9
node scripts/produksi/render.mjs --track _contoh --siklus P01 --script produksi/contoh-r3/P01b-s01-benchmark/03-script.json --still s01 --at 2.9 --comp Short9x16
```

Satu putaran: render → lihat berdampingan dengan gambar target → tulis `skor` dan `kritik` di `04-still.json` → baru ubah kode → commit. Tiap kritik: **masalah yang terlihat → penyebab di kode → perbaikan → hasil**. Contoh sampai lulus butuh 7 putaran; satu putaran saja hampir pasti belum cukup.

Masalah yang benar-benar muncul di contoh. Periksa semuanya pada still-mu:

| Terlihat | Penyebab | Perbaikan |
| --- | --- | --- |
| Subjek seperti jeli opak | gradien radial sebagai shading | `Shade` bertingkat |
| Subjek terbaca benda lain (kacang, bantal) | angka proporsi dan titik kontrol | ubah proporsi di fungsi path, cocokkan dengan klaim |
| Gedung seperti kotak berulang | satu persegi + grid jendela seragam | muka samping, atap, perabot, beberapa tipe |
| Warna dunia seragam | satu keluarga nada | tambah 1-2 keluarga warna |
| Bagian tengah kosong | hanya benda besar | benda L2 dan kejadian hidup |
| Sumber cahaya tidak terlihat | tertutup benda, atau gradien jatuh di luar layar | celah, `gradientUnits="userSpaceOnUse"` |
| Benda tampak melayang | tanpa bayangan kontak | elips gelap di bawahnya |
| Garis sebab terbaca cipratan | arah kurva salah | gambar arah gerak yang sebenarnya |
| Isi tertutup caption | benda di y > 860 | naikkan grup |
| Subjek tertutup label di akhir | tilt kamera terlalu besar | kecilkan tilt, periksa frame akhir |

### Cek sebelum menyerahkan still

- [ ] Isi subjek satu warna di kepala: masih dikenali dan beda dari benda lain?
- [ ] Subjek paling jenuh dan kontras? Masih terbaca dalam abu-abu?
- [ ] Tidak ada gradien sebagai shading benda L1/L2, tidak ada garis luar hitam?
- [ ] Satu arah cahaya; bayangan kontak ada?
- [ ] Tengara, ≥3 tipe benda, latar depan, dan kejadian hidup ada?
- [ ] 16:9 dan 9:16 sama-sama bersih dari caption dan label?
- [ ] Semua yang tampak sebagai fakta punya klaim?

Lalu ikuti gate di `PIPELINE.md` "Mesin R3" 10: skor, kemudian persetujuan kreator. Animasi setelah itu.

## Yang tidak disalin

Tetes air, kota senja, menara air, palet ungu-jingga, dan susunan label kiri atas adalah isi contoh. Topik baru memakai subjek, tempat, tengara, dan palet track sendiri dengan proses yang sama. Contoh ini hanya satu scene 6 detik: banyak scene, transisi antar-scene, dan re-hook belum dicontohkan. Putaran 1-4 hanya catatan; putaran 0 dan 5-7 punya gambar.

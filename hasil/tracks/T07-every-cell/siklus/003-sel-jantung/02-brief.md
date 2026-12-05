# Brief: T07 siklus 003

- **Janji video:** setelah menonton, kamu bisa menjelaskan kenapa sebagian besar sel otot jantungmu seumur denganmu, bagaimana ilmuwan mengetahuinya lewat karbon-14 dari uji bom nuklir, dan tiga cara satu sel bertahan bekerja puluhan tahun: bekerja sebagai satu tim lewat sambungan di ujungnya, jeda yang mencegahnya kram, dan makan di sela denyut.
- **Penonton:** orang awam berbahasa Inggris yang penasaran soal tubuhnya. Tahu jantung itu otot dan memompa darah; tahu kulit dan tulang bisa pulih. Belum tentu tahu jantung terdiri dari sel-sel bercabang yang saling tersambung, bahwa denyut dimulai di jantung sendiri, atau bahwa jantung diberi makan oleh pembuluhnya sendiri.
- **Format:** master sekitar 7 menit (naskah sekitar 1.000 kata Inggris, 47 scene, gaya "in a nutshell" dengan humor kering; durasi ditambah atas permintaan kreator), 2 Shorts potongan master, 2 Shorts potongan master, audio Indonesia otomatis YouTube (`bahasa_konten` T07; narasi `id` tetap ditulis sebagai bahan terjemahan dan judul).
- **Tayang:** long-form di luar paket V2 (keputusan kreator 2026-12-05). Playlist seri `Your Bloodstream, Cell by Cell`.
- **Sudut:** sudut A dari `01-riset-viral.md` dengan judul dan hook bom karbon (keputusan kreator 2026-12-05).
- **Kata kunci channel:** `human cells`, `inside the human body`, `anatomy and physiology`, `cell biology`. Tag topik: `heart cell`, `cardiomyocyte`, `heart muscle`, `how your heart beats`, `carbon dating`, `human heart`.

## Pertanyaan dan pesan

- **Pertanyaan utama:** kalau kulit dan tulang bisa memperbarui diri, kenapa sel yang memeras jantungmu hampir tidak pernah diganti, dan bagaimana sel setua itu tetap bekerja?
- **Pesan inti:** sebagian besar sel otot jantung lahir sekitar waktu kamu lahir dan menemanimu seumur hidup; bom nuklir Perang Dingin tanpa sengaja memberi cap tanggal di DNA-nya. Karena hampir tidak ada pengganti, tiap sel bertahan dengan tiga cara: terkunci dan tersambung ke tetangganya, dikunci dari sinyal kedua sampai ia rileks, dan makan saat rileks.

## Gaya penjelasan: "in a nutshell" (arahan kreator 2026-12-05)

Cerita harus asik dan seru, tidak terlalu kompleks, dengan humor kering yang sering:
- kalimat pendek, satu gagasan per kalimat, bahasa obrolan;
- humor kering di pilihan kata, kira-kira satu tiap 20 sampai 30 detik, tidak pernah di kalimat yang memuat klaim inti dan tidak menyindir orang: "a terrible way to learn anything", "global teamwork, completely by accident", "not a job you put on a business card", "you would absolutely forget", "the wave in an empty stadium", "a very committed fist", "pinches your straw", "it keeps snacks", "lunch", "it just doesn't have a bench", "longer than any friend, any phone, or any haircut";
- angka yang diucapkan: 4 minggu, 4 bulan (sel darah merah, C23), kurang dari 1% per tahun, 60% di usia 50, lebih dari 100 ribu denyut sehari, hampir 3 miliar, 5 liter per menit (dengan ember cat sebagai pembanding);
- istilah teknis dikurangi: kalsium dan mitokondria tidak disebut, "lock up" dipakai untuk jeda anti-remasan menetap (bukan "kram", karena kram kaki punya mekanisme lain);
- tiap mekanisme diterangkan lewat regu dayung.

## Suara: emosi lewat ElevenLabs v3 (permintaan kreator 2026-12-05)

Narasi versi 1 dan 2 terasa monoton karena pipeline memakai `eleven_multilingual_v2` tanpa arah emosi. Siklus ini memakai `eleven_v3` (`voice.en` di `03-script.json`, stability 0,5 Natural) dan arah per kalimat di `scenes[].tts.en` berupa audio tag ([deadpan], [sarcastic], [curious], [amazed], [warmly], [whispers], [sighs], ...) dan jeda "...". `narration.en` tetap bersih untuk caption dan deskripsi; `tts.mjs` membuang tag dari alignment. Sampel satu kalimat sudah diuji (status 200, alignment memuat tag dan dibersihkan). Peta emosi: penasaran di hook, datar-kering di lelucon, kagum di angka besar, tegas di tebakan yang dipatahkan, hangat dan pelan di penutup.

## Alur pengungkapan

Mengikuti aturan uji detik 20 sampai 60 (`hasil/learnings-global.md`): sesudah hook langsung ke cerita bom, tanpa blok fondasi, daftar pemain, atau peta jalan.

| Bab | Scene | Isi | Klaim | Perkiraan waktu |
| --- | --- | --- | --- | --- |
| 1. Hook | s01-s03 | tubuh terus membangun ulang diri (kulit 4 minggu, tulang tanpa bekas); sel otot jantung sebagian besar seumur denganmu; kita tahu berkat bom nuklir | C17, C18, C21, C19 | 0:00-0:25 |
| 2. Kalender dari bom | s04-s18 | uji di udara terbuka; karbon-14 ke langit, diaduk angin ke seluruh planet; tumbuhan → makanan → kamu; cap tanggal pada semua yang makan; traktat 1963; langit jadi kalender; sel otot jantung dikenalkan; harus ada yang mengukur; 2009; detektif kelahiran 1940; ada karbon bom, jadi sebagian dibuat belakangan; kurang dari 1% per tahun; usia 50: 60%; bandingkan sel darah merah 4 bulan | C03, C07, C19-C21, C23 | 0:25-2:45 |
| 3. Regu tanpa cadangan | s19-s22 | perahu tanpa dermaga; lebih dari 100 ribu denyut sehari; kamu tidak perlu ingat; peta jantung | C02, C14-C16, C21 | 2:45-3:30 |
| 4. Tiga masalah | s23-s39 | tidak bisa sendirian (stadion kosong, ujung ke ujung, paku keling dan pintu kecil, bergerak bersama, ember cat 5 liter, aba-aba dari sel pacu, otak seperti pelatih di tepi sungai); tidak boleh terkunci (jantung yang tidak bisa melepas tidak terisi, kepalan, sel menutup pintu, dayung keluar dari air); harus makan (makan siang, bahan bakar, camilan, pembuluh terjepit, sedotan, makan di sela denyut, "tidak pernah istirahat" dipatahkan) | C02, C04, C05, C09-C12, C14, C16 | 3:30-6:10 |
| 5. Bagian jujur | s40-s43 | ide buruk? jumlah stabil, sel sekitar diperbarui; harganya perbaikan; regu berpengalaman tanpa cadangan | C06, C08, C21, C22 | 6:10-6:45 |
| 6. Penutup | s44-s47 | dua jari di leher; lebih lama dari teman, ponsel, potongan rambut; regu yang sama; ajakan ke video sel pacu | C14, C20, C21 | 6:45-7:20 |

Perkiraan dari 1.000 kata; tag emosi dan jeda biasanya memperlambat bacaan, jadi durasi pasti baru diketahui setelah TTS (sasaran sekitar 7 sampai 7,5 menit).

## Opening

| Beat | Scene | Isi | Detik |
| --- | --- | --- | --- |
| 1 dikenal | s01 | tubuhmu terus membangun ulang diri | 0-10 |
| 2 keanehan | s02 | sel otot jantungmu sebagian besar seumur denganmu | 10-16 |
| 3 kejutan + lelucon + pertanyaan kedua | s03 | berkat bom nuklir, "a terrible way to learn anything" | 16-23 |
| 4 langsung ke kejadian | s04-s08 | uji bom, karbon-14, angin, makanan; tiap scene pendek dan menambah satu hal | 23-70 |

Pertanyaan utama ditutup di s17, sekitar menit 2,5.

## Cerita

- **Metafora besar: regu dayung seumur hidup** (`metaphor`, C02, C21): s19 (tanpa cadangan), s26 (tangan di bahu), s28 (siapa berteriak mendayung, pelatih di tepi sungai), s32 (dayung keluar dari air), s39 (minum di sela kayuhan), s43 (tanpa bangku cadangan), s46 (regu yang sama). Shot berikutnya kembali ke gambar sel.
- **Peta tetap:** jantung seukuran kepalan di atas alas bercahaya: s22, s27, s28, s30, s36, s40, s47.
- **Jangkar bab bom:** pita kurva karbon-14 yang menjadi kalender (s05, s06, s09, s10, s14, s15), kembali sebagai "kalender kecil" di s44.
- **Protagonis:** sel otot jantung berim kuning, s02 sampai s44.
- **Tebakan dipatahkan:** "tidak pernah diganti" (s15-s16), "otak memberi aba-aba" (s28), "jantung tidak pernah istirahat" (s39).
- **Callback:** kalender DNA (s10) → denyut di leher (s44); jeda (s31) → waktu makan (s33, s39); "siapa berteriak mendayung" (s28) → ajakan (s47); dermaga kosong (s19) → bangku kosong (s43).
- **Steelman:** s40 sampai s43 dengan aksolotl.
- **Re-hook:** s03, s14 (jawaban jelas), s19, s23, s29, s33, s40.

## Anggaran konsep (maksimal 8)

Konsep baru: sel otot jantung, karbon-14, sambungan (paku keling dan pintu kecil dihitung satu), sel pacu, jeda (sel menutup pintu), pembuluh yang memberi makan jantung. Total 6. Sel darah merah sudah dikenal dari 001.

Tidak diucapkan: kardiomiosit, kalsium, mitokondria, diskus interkalaris, desmosom, gap junction, periode refrakter, tetani, arteri koroner, nodus SA.

## Pendalaman teknis (satu)

Membaca kalender karbon-14 (s04 sampai s17, C19 sampai C21), termasuk logika detektif kelahiran 1940 (s15-s16). Adegan ini juga menjadi Short S1.

## Arah visual awal (pra-visual)

- **Sama dengan 001 dan 002:** dramatis dan sinematik, cahaya emas-jingga di pusat, bayangan ungu dan biru malam, 2D datar bertingkat seperti P01b tanpa garis tepi (`produksi/STYLE.md` T07). Biologi harus langsung terbaca.
- **Subjek L1:**
  - sel otot jantung: batang pendek bercabang seperti huruf Y, lurik melintang halus, satu inti lonjong di tengah, ujung bertangga tempat sambungan (C03, C04); warna koral (warna sel yang dibahas di palet T07), protagonis dengan rim kuning;
  - sambungan ujung: paku pengikat dan pintu kecil, digambar sebagai detail di garis tangga (C04, C05);
  - peta jantung seukuran kepalan dengan dinding kiri tebal (C15, C16);
  - kapiler di sela sel yang terjepit saat sel memeras (C10).
- **Bab bom (warna berbeda):** palet senja jingga-abu 1950-an untuk awan uji di kejauhan (siluet, tanpa ledakan dekat, tanpa korban), lalu karbon-14 sebagai butir toska yang mengalir: langit → daun → makanan → sel → DNA. Butir toska adalah satu-satunya toska terang di bab itu, supaya callback s44 terbaca.
- **Metafora visual** (ditandai `metaphor`): regu dayung (s19, s26, s28, s32, s39, s43, s46), kalender di DNA (s10, s44). Tiap metafora kembali ke gambar biologinya di shot berikutnya.
- **Hero (still dibuat lebih dulu):** s02 (dinding jantung berdenyut, satu sel menyala), s10 (butir karbon masuk ke DNA baru), s11 (potret sel otot jantung), s25 (sambungan: paku keling dan pintu), s36 (kapiler terjepit lalu terbuka), s46 (regu dayung).
- **Maskot aksolotl:** s03 (lirikan ke awan uji), s06 (tepuk tangan datar), s21 (catatan yang terlupa), s40 sampai s43 (bagian jujur), dan s47 (ajakan). Tidak di opening dan tidak di adegan mekanisme.

## Judul dan thumbnail

| Varian | Judul | Teks thumbnail |
| --- | --- | --- |
| **A** (diunggah pertama) | It Took Nuclear Bombs to Learn How Old Your Heart Cells Are | AS OLD AS YOU |
| **B** | Most of Your Heart Cells Are as Old as You | DATED BY BOMBS |
| C (cadangan, tidak diuji) | Why Your Heart Can't Swap Out Its Cells | |

Judul Indonesia: *Butuh Bom Nuklir untuk Tahu Umur Sel Jantungmu*.

- **Rencana uji A/B:** kejutan sebab (A, bom) melawan klaim pribadi (B, seumur denganmu). Gambar thumbnail sama: satu sel otot jantung bercabang raksasa menyala di depan cahaya pusat, dengan siluet awan uji kecil di cakrawala jauh; huruf putih `gaya: "polos"`. Penentu porsi watch time di A/B testing YouTube Studio, dipasang kreator.

## Shorts (potongan master, 20 sampai 45 detik)

| Nama | Scene | Kalimat pertama (hook_override) | Jawaban mulai | Thumbnail |
| --- | --- | --- | --- | --- |
| S1-bomb-dated | s05, s07, s10, s17 | Nuclear bomb tests left a date stamp inside your heart cells. | kalimat 2 (karbon-14 melonjak, lalu makanan dan DNA) | DATED BY BOMBS |
| S2-eat-between-beats | s36-s39 | Your heart muscle gets most of its blood between beats. | kalimat 2 (pembuluh terjepit saat memeras) | IT EATS BETWEEN BEATS |

Detik pertama: butir toska jatuh dari langit ke daun (S1); kapiler terjepit lalu terbuka di sela sel berdenyut (S2).

## Learnings yang diterapkan

- `learnings.md` T07: opening dari fenomena yang dikenal; biologi langsung terbaca dan dicek dengan still berlabel; tanpa garis tegas; musik dramatis per babak emosi (sunyi detektif di bab bom, tegang di re-hook, hangat di penutup); metadata mengikuti `channel/channel.md`; uji A/B judul.
- `learnings-global.md`: aturan uji detik 20 sampai 60 long-form (pertama diuji di siklus ini), fondasi dicicil, anggaran konsep 8, definisi saat pertama muncul, satu peta tetap, satu pendalaman, Short menjawab janji sejak awal dan detik pertama Short diprioritaskan, transisi halus.

## Sengaja dihindari

- Serangan jantung, aritmia, alat pacu, cangkok, sel punca, dan semua nasihat medis atau gaya hidup.
- "Never replaced" untuk semua sel; yang dipakai "most" (C21).
- "Sel yang sama sejak minggu ketiga kehamilan" (C01 vs C06).
- Ledakan bom dari dekat, korban, atau nuansa sensasional; uji bom hanya siluet jauh sebagai sumber karbon.
- Kuliah potensial aksi: kanal ion, fase, dan nama ion (termasuk kalsium) tidak disebut.
- Persona pakar dan judul pesaing (Inked Anatomy, Cambridge).

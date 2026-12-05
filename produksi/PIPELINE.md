# Pipeline produksi otomatis

Satu perintah menjalankan satu siklus dari riset sampai paket review. Pipeline berhenti di persetujuan still dan di QA; publish lewat bagian "Alat rilis".

```
node --env-file=.env scripts/pipeline/run.mjs --track T01 --siklus 001        # jalankan / lanjutkan
node --env-file=.env scripts/pipeline/run.mjs --track T01 --siklus 001 --dry  # lihat status tahap
node scripts/pipeline/autofix.mjs --track T01 --siklus 001                    # perbaikan mekanis (salah ucap)
node --env-file-if-exists=.env scripts/rilis/dashboard.mjs                    # periksa, setujui, kirim (atau Rilis.command)
```

Gaya wajib: ilustrasi gerak penjelas R3 (`instruksi/referensi/gaya-visual.md`); QA menandai kritis bila scene siklus baru tidak punya `shots`. Scene dengan `shots` dirender mesin R3 (bagian "Mesin R3" di bawah). Mesin lama (kartun datar dan diorama) dihapus 2026-12-03, sehingga T01-001 dan 5 scene tanpa `shots` di T02-001 tidak bisa dirender ulang tanpa memulihkan kode dari git (commit `410b8ab`).

## Tahap

| Tahap | Jenis | Hasil | Idempotent |
| --- | --- | --- | --- |
| riset-brief | LLM | `01-riset-viral.md`, `02-brief.md` | ya |
| naskah | LLM | `03-script.json`, `03-naskah.md` (sumber per klaim, stop-slop ≥ 35) | ya |
| visual | LLM | `anchor`, `cast`, dan `shots` per kalimat di `03-script.json`, arah visual per scene di `03-visual.json`, dan komponen adegan `04-shots.tsx` | ya |
| kontrak | skrip | `build-visual.mjs --check`: shots, anchor, cast, dan komponen tiap scene di `04-shots.tsx` | ya |
| tts-en, caption-en | skrip | audio + waktu per karakter, caption berejaan naskah, transkrip balik scene berpronunciations (bagian "Narasi dan caption") | ya |
| still | skrip + gate | `scripts/pipeline/still.mjs`: still per scene R3 → `04-still.json` dinilai rubrik (agent) lalu disetujui kreator. Hanya naskah `visual_spec` versi 2; berhenti kode 3 sampai lulus. Berlaku juga di mode `otomatis`. | ya |
| qa-pra | skrip | `qa.mjs --pra`: `05-qa.pra.json/.md` tanpa pemeriksaan hasil render; **kritis = berhenti** | sampai master dirender |
| qa-anti-slop | agen (prompt `qa-pra`) | `05-qa.md` dengan keputusan dan `Sidik isi:`; **harus LULUS sebelum render** | sampai laporan LULUS untuk isi sekarang |
| render | skrip | Master16x9 + semua Shorts di `shorts_cuts` | ya |
| qa | skrip | `05-qa.auto.json/.md`; **kritis = berhenti** | selalu jalan |
| paket-review | skrip | `hasil/review/<ID>-<siklus>/index.html` | selalu jalan |

Tahap LLM berjalan lewat `claude -p` bila CLI `claude` ada di PATH. Kalau tidak, penggerak mencetak prompt (`scripts/pipeline/prompts/`) dan keluar dengan kode 3. Di sesi Claude Code, "lanjut T01" menjalankan tahap itu. Bagian `claude -p` belum teruji di mesin ini karena CLI belum terpasang.

## Narasi dan caption

- **`tts.mjs`** memanggil [`/v1/text-to-speech/{voice_id}/with-timestamps`](https://elevenlabs.io/docs/api-reference/text-to-speech/convert-with-timestamps) hanya untuk scene yang belum punya mp3. Hasilnya `produksi/audio/<ID>/<NNN>/<lang>/<scene>.mp3` dan `<scene>.align.json` (hash mp3, naskah, ejaan fonetik yang dikirim, waktu per karakter).
- **Emosi suara (opsional per naskah, mulai T07 003):** `voice.<lang>` di `03-script.json` (`model_id`, mis. `eleven_v3`, dan `voice_settings`) serta `scenes[].tts.<lang>`, yaitu narasi yang sama ditambah audio tag v3 (`[curious]`, `[sarcastic]`, `[deadpan]`, `[whispers]`, `[sighs]`, ...) dan jeda `...`. `tts.mjs` mengirim teks bertag, lalu membuang tag dan sisipan dari alignment supaya caption tetap berejaan naskah (`narration`). Naskah tanpa bidang ini tetap `eleven_multilingual_v2`. `eleven_v4` hanya tersedia lewat Text to Dialogue API (dokumentasi ElevenLabs, dicek 2026-12-05), belum didukung.
- **`captions.mjs`** menyusun `produksi/captions/<ID>/<NNN>/<lang>.json` per kata (`text`, `startMs`, `endMs`) dari alignment itu, tanpa API. Waktu dihitung dari teks fonetik yang diucapkan, lalu dipetakan kembali ke ejaan naskah.
- **Speech-to-text hanya untuk cek salah ucap (A2):** scene EN yang memuat istilah `pronunciations`, dan hanya bila audionya berubah. Hasilnya di `en.raw.json`. `<lang>.cache.json` (ikut di-commit) mencatat hash audio untuk caption dan transkrip, jadi menjalankan ulang tanpa perubahan audio tidak memanggil API dan perbaikan caption dengan tangan bertahan.
- **Cadangan:** audio tanpa `align.json` (atau yang alignment-nya tidak cocok) dan belum punya caption untuk audio itu memakai speech-to-text. Siklus lama yang audio dan captionnya tidak berubah dibiarkan apa adanya.
- **Mengulang:** `captions.mjs --lang en --scenes s01,s02` membatasi scene. Untuk membuat ulang suara, hapus mp3 scene itu lalu jalankan `tts.mjs` dan `captions.mjs`. Untuk menyusun ulang caption atau transkrip tanpa membuat ulang suara, hapus entri scene itu di `<lang>.cache.json` **dan** di `<lang>.json` / `en.raw.json`.
- **Master tanpa caption terbakar** (keputusan kreator 2026-12-03, siklus baru): `render.mjs` memberi `captionMode: "none"` untuk `Master16x9` bergaya transisi halus; penonton memakai CC dari SRT yang diunggah alat rilis. Shorts tetap bercaption. `--caption` memaksa caption terbakar; siklus `KLASIK` tidak berubah.
- **QA:** A2 membandingkan `en.raw.json` dengan istilahnya; A6 (kritis) bila transkrip scene berpronunciations belum ada atau berasal dari audio lama.
- Uji tanpa kredit (API tiruan): `node scripts/produksi/uji-caption.mjs`.

## Mesin R3 (`shots`): spesifikasi animasi

Bagian ini adalah sumber kebenaran untuk **cara menggerakkan dan merender** di Remotion. Tampilan (bentuk, rendering, material, cahaya, kedalaman, tipografi) diatur di `produksi/STYLE.md`; arsitektur aset dan gate kualitas visual ada di bagian 9 dan 10 di bawah. Apa yang harus digambar per scene datang dari penulis lewat `shots` (di `03-script.json`) dan `03-visual.json` (`instruksi/referensi/gaya-visual.md`). Penulis tidak menulis kode; lapisan ini memutuskan *bagaimana* sebuah arah visual dianimasikan.

Kode bersama ada di `produksi/remotion/src/r3/`:

| Modul | Isi |
| --- | --- |
| `kit.tsx` | primitif 2D SVG, waktu, warna, kamera 2D, parallax |
| `count.tsx` | penghitung |
| `engine.tsx` | waktu shot, transisi, label, efek suara, Shorts, kamera berkunci |
| `film.tsx` | alat sinema: `KunciKamera`/`kameraPada`/`Lapis` (kamera dan parallax), `Bingkai` (latar depan organik gelap, boleh kabur), `SinarBesar`, `Debu`, `Kerumunan`, `Callout`, `gumpalan`, `Kabur` |
| `akting.tsx` | akting: `kedip`, `napas`, `gestur`, `pose` berkunci, `Akting` (lompat, napas, angguk untuk maskot), `Orang` (sosok manusia datar dengan pose, kepala menoleh, bicara, garis tergambar) |
| `registry.ts` | pemindai `04-shots.tsx` |
| `cast/` | pemeran 2D per track |
| `three/` (`@r3/three`) | lapisan 3D: `World`, `Post`, `s3` |
| `soft/kit.tsx` | pustaka 3D lembut: `sc`, kamera bernama, benda dan wajah |
| `art/` (`@r3/art`) | pustaka aset ilustrasi 2D/2.5D bersama (bagian 9): `Shade`, air, langit, kota, atmosfer |

Logika waktu dan validasi di Node ada di `scripts/produksi/r3.mjs`, dipakai oleh `build-visual.mjs`, `render.mjs`, dan `scripts/pipeline/qa-r3.mjs`. Contoh scene 2D lengkap: `produksi/contoh-r3/T02-001-s06/` (s06 naskah T02-001 ditulis ulang; render T02-001 tidak berubah). Contoh 3D yang dipakai sebagai acuan: T02 siklus 002 sampai 004 (pustaka `soft`) dan T01 siklus 004 (`s3` sendiri di `parts/base.tsx`). T02-001 bukan acuan gaya.

### Alur per siklus
1. Naskah: `anchor`, `cast`, dan `shots` per scene di `03-script.json`. Arah visual rinci per scene ada di `03-visual.json`, yang wajib bila naskah menulis `"visual_spec": "03-visual.json"`. Kontrak di `produksi/CONTRACT.md`.
2. Agent menulis `04-shots.tsx` di folder siklus (di samping `03-script.json`): satu komponen React per shot.
   - Gambar dan geraknya mengikuti `show`/`motion` shot dan entri `03-visual.json` scene itu (subjek, anatomi, lingkungan, perilaku, komposisi, animasi).
   - Mesin mengurus waktu, transisi, label, efek suara, dan Shorts.
3. `build-visual.mjs` memvalidasi kontrak dan memastikan tiap scene punya komponen. Scene R3 ditulis ke `04-stage.json` sebagai `{ "engine": "r3" }`.
4. Setelah TTS dan caption, `render.mjs` menghitung waktu tiap shot dan label dari caption per kata, lalu mengirimnya ke komposisi. `Video.tsx` memakai mesin R3 untuk scene yang punya `shots`.

### 1. Waktu (dikunci ke caption per kata)
- **Batas shot:**
  - Shot ke-n mulai di kata pertama kalimat `sentence`-nya.
  - Shot pertama mulai di awal scene.
  - Shot berakhir saat shot berikutnya mulai.
  - Kalimat yang tidak punya shot sendiri ikut shot sebelumnya.
- **Label:** membesar dengan pantulan (±0,2 dtk) tepat di awal `word`-nya, lalu mengecil hilang ±0,25 dtk sebelum transisi berikutnya.
- **Waktu kata:** selalu diambil lewat `word()` (2D) atau `a.w()` (3D). Detik dari caption tidak boleh ditulis tangan.
- **Pemetaan ke `03-visual.json`:**
  - `animation.sequence` dipetakan ke kunci waktu dalam shot.
  - Langkah yang terikat kata ("saat kata *engulf*") memakai `word("engulf")`.
  - Langkah tanpa kata dibagi rata pada sisa durasi shot dengan `seg`/`keys`.
- **Kalimat pendek** (kurang dari 4 kata) boleh berbagi shot dengan kalimat sebelumnya. Jeda dramatis boleh nyaris diam, tapi kamera tetap melayang.

### 2. Kamera
Kamera melayani penjelasan: setiap gerak kamera harus menjawab "apa yang sekarang perlu dilihat penonton". Gerak dekoratif hanya berupa drift bawaan.

**Kamera berkunci (siklus baru, keputusan kreator 2026-12-03).** Drift 5% terlalu kecil; kamera boleh dan sebaiknya bergerak besar: tarik mundur dari close-up ke sosok utuh, dolly ke ujung benda lalu menembus, geser dari satu subjek ke subjek lain. Tulis di `shot(C, { kamera: [...] })`:
- kunci `{ at, x, y, z, r, e }`: `at` detik shot atau kata narasi (`"cells"`, `"lattice+0.6"`, `"akhir"`); `x,y` titik dunia di tengah layar; `z` zoom (diinterpolasi geometris); `r` putar; `e` easing (`halus` bawaan, `keluar`, `masuk`, `rata`). Nilai yang tidak ditulis meneruskan kunci sebelumnya.
- kamera berlanjut lewat shot `hold`, jadi satu gerak bisa melintasi dua atau tiga kalimat.
- tanpa `paralaks`, mesin menggeser seluruh gambar. Dengan `paralaks: true`, komponen membaca `useShot().cam` dan membungkus lapisan dengan `<Lapis cam={cam} d={…}>`: langit 0,2 sampai 0,3, lingkungan 0,6, subjek 1, latar depan 1,15 sampai 1,35.
- label posisi tetap (koordinat dunia) dipetakan ke layar dan tidak ikut membesar.
- jaga tepi dunia: pada zoom `z`, pusat `x` harus berada dalam `960/z` dari tepi gambar yang tersedia.

| Gerak | Kapan dipakai | 2D (`kit.tsx`) | 3D (`soft` / `three`) | Waktu dan easing |
| --- | --- | --- | --- | --- |
| Drift (bawaan) | selalu, supaya tidak ada frame mati | otomatis di `engine.tsx` (±9 px, zoom naik 4,5% sepanjang shot); `drift: false` bila komponen mengatur kamera sendiri | jarak dan yaw `[a, b]` berbeda sedikit | sepanjang shot, sinus pelan |
| Dolly masuk/keluar | memperkenalkan detail / mengembalikan konteks | `Layer` dengan `cam.z` naik/turun | `CAMS.push` / `CAMS.pull`, atau `d` dari besar ke kecil | 1,5 sampai 4 dtk, `inOut(cubic)` |
| Pan | memindah perhatian di bidang yang sama | `cam.x` bergeser | yaw berubah, `at` tetap | 1 sampai 3 dtk, `inOut(sin)` |
| Tracking | mengikuti subjek bergerak | `cam.x/y` = posisi subjek dikurangi offset tetap, dihaluskan | `at` = posisi subjek tiap frame | ikut subjek; offset berubah pelan |
| Orbit | memperlihatkan bentuk 3D atau sisi lain | (tidak; pakai 3D) | yaw `a→b` minimal 20° (`CAMS.left`/`right`) | 3 sampai 8 dtk |
| Parallax | menegaskan kedalaman saat kamera bergerak | `Layer d`: latar 0 sampai 0,3, lingkungan 0,6, subjek 1, latar depan 1,3 sampai 1,8 | otomatis dari perspektif | mengikuti gerak kamera |
| Push-through | masuk ke dalam benda (pipa, sel) | transisi `push`, atau `cam.z` membesar sampai benda memenuhi layar lalu disilang ke shot baru | `d` menuju 0 menembus permukaan, `Post` blur naik di akhir | 0,6 sampai 1,2 dtk, `in(cubic)` lalu shot baru `out(cubic)` |
| Transisi skala | pindah skala (kota → jalan → pipa) | iris dari titik pada benda, atau dolly + crossfade lapisan | dolly sangat besar, lingkungan skala baru diganti saat layar penuh | 0,45 sampai 1,5 dtk |
| Focus shift | narasi pindah dari satu subjek ke subjek lain | `Blur b` dipindah antar `Layer` | DOF `Post` (fokus pada jarak subjek baru) | 0,4 sampai 0,8 dtk |
| Reveal | membuka konteks yang tadinya tertutup | `cam.z` mundur, latar depan bergeser keluar bingkai | `CAMS.pull` atau `pitch` naik ke `top`/`map` | 1,5 sampai 3 dtk |

Kamera 3D bernama di `soft` (`CamName`):
- Sudut dan jarak: `wide`, `mid`, `close`, `top`, `low`, `left`, `right`, `map`.
- Gerak: `push`, `pull`.

Masing-masing berupa pasangan `[awal, akhir]` yang diinterpolasi sepanjang shot. Kamera bebas berbentuk `[Cam, Cam]` dengan `{ at, d, yaw, pitch, fov }`.

### 3. Gerak benda
| Prinsip | Aturan | Alat |
| --- | --- | --- |
| Easing | Tidak ada gerak linier, kecuali aliran kontinu (sungai, partikel). Masuk/keluar memakai `inOut(cubic)`; muncul memakai `pop` (back 1,8); hilang memakai `out` (back 1,5). | `seg`, `pop`, `out`, `keys`, `go` |
| Anticipation | Gerak besar didahului gerak kecil berlawanan (5 sampai 10% jarak, 0,1 sampai 0,2 dtk). | `keys(t, [a-0.15, a, b], [0, -0.08, 1])` |
| Follow-through | Benda berhenti dengan sedikit melewati target lalu kembali (overshoot 3 sampai 6%). Bagian lunak (ekor, rambut, pseudopodia) berhenti lebih lambat dari badan. | `Easing.out(Easing.back(1.2))`, delay 0,05 sampai 0,15 dtk per bagian |
| Secondary motion | Subjek utama punya satu gerak kecil yang terus jalan (napas, denyut membran, kedip) dengan amplitudo kecil (2 sampai 4% ukuran). | `float`, `bob`, sinus dengan seed berbeda |
| Organik | Bentuk lunak berubah bentuk saat bergerak: memanjang ke arah gerak, memendek saat berhenti. | path SVG dengan titik kontrol dari `t`; skala non-seragam |
| Floating | Benda di cairan atau udara melayang dengan dua sinus berbeda frekuensi di x dan y. | `float(t, amp, seed)` |
| Rotasi | Benda bebas berputar pelan (≤ 15°/dtk), kecuali mesin yang memang berputar. | `R(i)` untuk arah dan laju |
| Pulse | Sorotan berdenyut 1,5 sampai 2 Hz, maksimal 3 denyut, lalu tetap. | `Glow pulse`, `GlowEdge` |
| Morph | Perubahan keadaan pada benda yang sama (tetes → uap, bentuk A → B) lewat interpolasi titik path atau skala/opasitas silang 0,4 sampai 0,8 dtk. | `mix` per titik, `lerpColor` |
| Squash and stretch | Hanya untuk benda lunak atau yang jatuh/memantul (tetes air, sel). Volume dijaga: `sx × sy ≈ 1`, maksimal 25%. | skala non-seragam dari kecepatan |
| Partikel | Atmosfer (lapisan 5) tipis dan lambat; partikel bermakna (molekul, tetes hujan) punya arah sesuai fisika. | `Particles`, `Sparks`, `Flow` (`soft`) |
| Akting tokoh | Tokoh (manusia, maskot, sel berwajah) tidak pernah beku: kedip acak 2,4 sampai 4,6 dtk, napas 0,25 Hz, gestur memakai antisipasi dan pantulan, muncul pertama boleh lewat garis putih yang tergambar lalu isi masuk. | `akting.tsx`: `Orang` (`aksi` pose berkunci, `lihat`, `bicara`, `muncul`), `Akting` (lompat squash/stretch, napas, angguk), `pose`, `kedip`, `napas` |
| Kerumunan | Banyak benda sejenis (sel, partikel bermakna) bergerak dengan irama dan arah masing-masing, lalu bisa menuju formasi dengan kedatangan bertahap; badan meregang sedikit ke arah gerak. | `Kerumunan` (`formasi`, `tiba`, `dari`, `arus`) |
| Acak terkendali | Semua variasi dari seed: `R(i, k)` dan `pick`. **Dilarang `Math.random`, state, dan efek.** Hasil render sama setiap kali dijalankan. | `R`, `pick` |

Batas: maksimal tiga benda bergerak menonjol bersamaan; selebihnya bergerak kecil. Gerak yang tidak menjelaskan apa pun dibuang.

### 4. Transisi
Transisi dipilih menurut makna naratif (kolom `transition` di `shots`, rinciannya di `03-visual.json` `animation.transition`).

**Gaya halus** (keputusan kreator 2026-12-03, bawaan semua siklus baru; direvisi hari yang sama setelah membandingkan dengan video acuan): sebagian besar pergantian adalah **potong keras yang bersambung** (subjek, posisi, atau gerak kamera berlanjut), lalu sedikit transisi bergaya: iris organik ke hitam, panel geser, dan zoom menembus. **Dilarang:** kilat putih, ledakan terang dengan blur, cincin atau garis putih di batas gambar. Siklus yang sudah dirender sebelum keputusan ini (daftar `KLASIK` di `scripts/produksi/render.mjs`) tetap memakai gaya klasik; `--transisi halus|klasik` mengganti untuk satu render. Periksa batas shot dengan lembar gerak (bagian 10), bukan hanya still.

| Transisi | Makna | Cara (gaya halus) |
| --- | --- | --- |
| `cut` | gambar bersambung, atau topik baru yang tegas | potong keras. Sambungkan posisi subjek, warna, atau arah kamera antar shot |
| `hold` | kalimat masih bicara gambar yang sama | isi `null` di `04-shots.tsx`; waktu dan kamera berlanjut, label tetap muncul di katanya |
| `iris` | bab baru, pindah tempat jauh, kilas balik | 1,0 dtk: gumpalan organik menutup ke hitam di tengah gambar lama, lalu membuka dari titik `from` gambar baru |
| `wipe` | tempat atau sudut lain di skala yang sama | 0,75 dtk: panel gambar baru menggeser masuk dari kanan dengan bayangan tepi gelap; gambar lama mundur ke kiri dan meredup |
| `push` | masuk ke dalam benda | 0,9 dtk: kamera menembus titik `from` (gambar lama membesar sampai 3,2×), gambar baru keluar dari lubang organik sambil mengendap 0,45× ke 1×. Akhiri shot sebelumnya dengan kamera sudah dekat ke titik itu |
| `silang` | pergantian waktu yang tenang | 0,6 dtk larut |
| Match cut | dua benda berbentuk sama di dua skala/tempat | `cut` dengan posisi dan ukuran dikunci sama di akhir shot A dan awal shot B |
| Camera transition | kamera terus bergerak melintasi batas kalimat | shot kedua `hold` dengan `kamera` berkunci |
| Shape morph, mask reveal, object-based | benda berubah, konteks dibuka, benda menutup layar | ditulis dalam komponen (`clipPath` dari `gumpalan`, benda latar depan melintas) |

Aturan:
- Transisi shot pertama scene hanya berlaku bila scene sebelumnya juga R3; selain itu potong langsung.
- Efek suara otomatis: `pop` di setiap label, `whoosh` pelan di setiap `iris`, `wipe`, dan `push` (dari pustaka ElevenLabs, bagian "Suara" di bawah).
- Kontrak `transition`: `cut`, `iris`, `wipe`, `push`, `hold`, `silang`. Pada gaya klasik `silang` sama dengan `cut`.

### 5. Cahaya dan atmosfer
| Efek | 2D | 3D | Aturan |
| --- | --- | --- | --- |
| Ambient | warna latar `Backdrop` | `SKY.<nama>.amb`, hemisphere light di `World` | sesuai suasana di STYLE.md 3.4 |
| Kunci + bayangan | shading datar bertingkat dengan `clipPath` (bagian 9), bayangan kontak | directional light + shadow map; `soft()` | satu arah per scene, bayangan memakai hue latar |
| Rim | `GlowEdge` tipis | `soft(c, glow)` | memisahkan subjek dari latar gelap |
| Glow | `Glow` (opsional `pulse`) | `glow` pada material | hanya sumber cahaya nyata atau sorotan |
| Sumber cahaya besar | `SinarBesar` (elips sangat terang, boleh keluar bingkai, garis putus berputar) + `Debu` | `glow` + bloom `Post` | satu per scene; arah bayangan semua benda menghadap ke sana |
| Bingkai depan | `Bingkai` (gumpalan, daun, atau dinding sel hampir hitam di 2 sampai 3 tepi) pada `Lapis d` 1,15 sampai 1,35, `blur` 5 sampai 9 | benda dekat kamera + DOF | gelap, satu hue dengan palet scene; mengarahkan mata ke subjek, tidak menutupi label |
| Kabut / kedalaman | geser warna ke langit (`lerpColor`) per lapisan; kabur (`Kabur`, `blur` di `Bingkai`) hanya untuk lapisan latar depan, karena kabur di seluruh layar memperlambat render | `fog` di `World`, DOF di `Post` | makin jauh makin dekat ke warna langit (STYLE.md 4.2) |
| Partikel atmosfer | `Backdrop particles`, `Particles` | `Env` di `soft` | tipis, lambat, tidak menutupi subjek |
| Langit / matahari / vinyet | `Backdrop`, `Frame vignette` | `Post` (gradien langit, matahari, vinyet) | vinyet 0,4 sampai 0,6 |

### 6. Tipografi di layar
- **Label:**
  - Opsi `labels` di `shot(...)` memberi posisi tetap.
  - `"own"` dipakai bila komponen menggambar label sendiri (`useLabel` + `Pill`). Ini wajib untuk label pada benda bergerak.
  - Di 3D, label berupa pin `L(teks, [x,y,z], penunjuk, warna)`, yang diproyeksikan dan dijepit ke zona aman.
- **Teks lain:**
  - Angka yang dihitung memakai `count.tsx`: `Dots`, `Items`, `Timeline`, `Split`.
  - Catatan kaki memakai `Footnote`.
  - Bubble memakai `Bubble`, otomatis dari kontrak.
- **Callout:** `Callout` (titik pada benda, garis yang tergambar, lingkaran pembesar dengan cincin berwarna) untuk memperlihatkan isi kecil tanpa memotong ke shot lain. Satu callout per shot.
- **Zona aman:**
  - 16:9: label di atas y 860 (master tanpa caption terbakar tetap memakai batas ini supaya Shorts dan CC aman).
  - 9:16: label dijepit ke setengah lebar 303 px dari `focus`, dan tidak masuk sepertiga bawah.
- **Animasi teks:** masuk dengan `pop`, keluar dengan `out`. Teks tidak diketik huruf demi huruf.

### 7. 2D, 2.5D, dan 3D
| Perlakuan | Dipakai untuk | Alat | Catatan |
| --- | --- | --- | --- |
| **2D** (bahasa utama) | diagram, penghitung, perbandingan, potongan datar, label padat | `kit.tsx`, `count.tsx`, `cast/` | paling cepat dirender, kontrol bentuk organik paling halus (path SVG) |
| **2.5D** | lingkungan berlapis, parallax, kamera bergerak di bidang, transisi kedalaman | `Layer` (`d`, `blur`) + `Blur` + `float` | default untuk scene lingkungan; murah, tetap lembut |
| **3D** | kamera benar-benar berputar (orbit, permukaan dilihat miring lalu diputar, terbang menembus struktur), benda yang bentuknya harus dipahami dari banyak sisi | `soft` (`sc`, `CAMS`, `SKY`) untuk adegan bertokoh dan benda membulat; `three` (`s3`, `env`) untuk set yang sudah ada dan peta | butuh `--gl=angle`; lebih lambat; jaga bentuk tetap membulat (STYLE.md 2.2) |

Aturan pemilihan:
- `dimension` di `03-visual.json` menyatakan kebutuhan. Mesin memilih alatnya.
- 3D hanya bila nilai penjelasannya nyata. Jangan memaksa semua scene jadi 3D.
- `three_d` di `shots` hanya penanda informatif. 3D dipilih lewat import `@r3/three` atau `r3/soft/` di file adegan.

**Lapisan 3D `three` (`s3`):**
- Bentuk panggilan: `s3({ env, cam: [dari, ke], items: (a) => <>…</>, labels: [[teks, [x,y,z], penunjuk, warna]], vx, vd })`.
  - `a.t` adalah detik shot.
  - `a.w("kata", cadangan)` adalah detik kata.
- Koordinat:
  - x ke kanan, y ke atas (tanah 0), z ke arah kamera.
  - Bidang utama kira-kira x -10..10.
  - Kamera ditulis `{ at, d, yaw, pitch, fov }`.
- `env`: jkt, hot, jktDay, jktGrey, tokyo, yard, yardDusk, yardNight, paper, grey, night, dusk, sea, map, mapStudio.
- Benda:
  - `props.tsx`: kereta, rel, kapal, pabrik, angka yang bisa dihitung.
  - `map.tsx`: peta jangkar.
  - `sets.tsx`: set siap pakai.
  - `cast/T02.tsx`: pemeran 3D.

**Pustaka `soft` (`r3/soft/kit.tsx`):**
- Cara memuat: diimpor dengan path relatif, misalnya `../../../../../produksi/remotion/src/r3/soft/kit`.
- Bentuk panggilan: `sc(sky, (a) => <>…</>, [L("1 HOUR", [x,y,z], "down", GRN)], { cam, vx, vd, floor })`.
- Langit:
  - `SKY`: night, lamp, cold, day, warm, sea, mint, grey, dan lainnya.
- Bentuk dasar:
  - `Ball`, `Box` (`rr` membulat), `Cyl`.
  - `Hose`/`Rod` untuk tangan selang.
- Gerak:
  - `In` (muncul), `Move` (pindah dengan lengkung `lift`), `go`, `bob`, `lerp3`.
- Wajah dan tokoh:
  - `Face` dengan `Expr` calm, happy, sad, shock, stern, smug, busy.
  - Tokoh `Guy` dengan aksesori `Acc`.
- Benda siap pakai:
  - Uang dan dokumen: `Coin`, `Stack`, `Pile`, `Bills`, `Wallet`, `Card`, `Envelope`.
  - Aliran: `Flow`, `Pipe` (pipa berisi aliran air), `Cable`.
  - Tempat dan bangunan: `House`, `Shop`, `City`, `Road`, `Gate`, `Bank`, `Tower`, `Server`.
  - Perangkat: `Phone`, `Router`, `Terminal`.
  - Lain-lain: `Cell`, `Bucket`, `Clock`, `Grid`.

**Shorts:** `vx` adalah titik dunia di tengah layar, `vd` adalah pengali jarak kamera (default 1,75 di `three`, 1,7 di `soft`). Kamera direka ulang, tidak sekadar dipotong.

### 8. Batasan implementasi
- **Koordinat:** logis 1920×1080 untuk 2D. Komposisi menskalakan ke 1080×1920 (`Short9x16`, `ClipID9x16`, `ThumbnailShort`). Untuk 2D vertikal, mesin memotong strip 607 px di sekitar `focus`.
- **Determinisme:** semua gerak adalah fungsi murni dari `t`. Tanpa `Math.random`, `useState`, `useEffect`, atau waktu dinding. Acak hanya lewat `R`/`pick`.
- **WebGL:** siklus yang mengimpor `@r3/three` atau `r3/soft/` dirender dengan `--gl=angle`. `render.mjs` memeriksa `04-shots.tsx` dan semua `.tsx` di folder siklus, termasuk `parts/`.
- **Cache:** geometri, material, dan tekstur 3D di-cache per modul. Jangan membuat geometri baru per frame.
- **Komponen hilang:** dirender sebagai "ADEGAN BELUM ADA" dan ditandai kritis oleh QA G6.
- **Komponen baru:**
  - Dibuat dulu di folder siklus atau contoh.
  - Dipindah ke `kit.tsx`/`soft` hanya setelah terbukti dipakai ulang. Jangan membuat modul kosong.

### 9. Arsitektur aset ilustrasi (Fase 3.5)
Pembagian tanggung jawab:

| Lapisan | Menentukan | Tempat |
| --- | --- | --- |
| **Aset ilustrasi** | seperti apa benda terlihat: siluet, bagian, material, keadaan | pustaka bersama `@r3/art` (lihat daftar di bawah); aset baru dibuat di `parts/` siklus, lalu dipromosikan ke `r3/art/` setelah lulus gate still |
| **Scene** | susunan benda, lapisan, kamera | komponen shot di `04-shots.tsx` |
| **Animasi** | gerak dan deformasi | parameter aset sebagai fungsi `t` (`seg`, `keys`, `pop`), di komponen shot |
| **Engine** | waktu, label, transisi, render, Shorts | `r3/engine.tsx` (tidak berubah untuk gaya) |

**Pustaka `@r3/art`** (Fase 3.5, dari benchmark P01b yang lulus putaran 6):

| Modul | Komponen | Pakai untuk |
| --- | --- | --- |
| `core` | `Shade` (T1: nada bertingkat + highlight), `rr` (path kotak membulat), `useSid`, tipe `Tones` | setiap benda L1/L2: gambar path badan, bungkus dengan `Shade` |
| `water` | `Drop2` (tetes, parameter `flat`, `refl`, squash `sx/sy`), `dropPath`, `WATER` | tetes, gelembung, permukaan air kecil |
| `sky` | `Sky` (gradien senja + matahari), `Cloud` (gugus lobus, bawah menyala), `SKY` | langit senja dan awan |
| `city` | `Block` (gedung 3/4 + perabot atap), `Gables` (pelana), `Office`, `WaterTower`, `FarCity` (siluet jauh, opsi `gap`), `Elevated` (kereta layang), `Tree`, `Lamp`, `RoofCorner` (latar depan atap + talang), keluarga nada `MID`, `TEAL`, `VIOLET`, `RIM` | lingkungan kota di semua track |
| `atmos` | `RainLayer`, `MistBand` | hujan berlapis, kabut antar-lapisan |

Contoh pemakaian lengkap: `produksi/contoh-r3/P01b-s01-benchmark/04-shots.tsx`. Mengubah komponen pustaka mengubah semua siklus yang memakainya. Jadi ubah hanya dengan menambah parameter baru (nilai bawaan tetap), lalu cek hash still P01b tidak berubah (bagian Cek).

**Alur hibrida pembuatan aset:**
1. **Aset tulisan tangan (wajib untuk L1).**
   - Siluet dan bagian ditulis sebagai `path` (bezier) yang dirancang, bukan rakitan lingkaran dan kotak.
   - Bentuk dikendalikan beberapa parameter keadaan, misalnya `flat` 0..1 atau `open` 0..1, lewat interpolasi titik kontrol.
   - Boleh dibuat di editor vektor lalu disalin sebagai data path, asalkan semua warnanya diambil dari keluarga palet.
2. **Aset parametrik (L2, L3).** Satu komponen per tipe (`Building type="pelana"`, `Tree lobes={5}`) dengan variasi ber-seed `R()` dan irama yang terencana.
3. **3D** (`soft`, `three`) hanya bila nilai penjelasannya nyata (bagian 7). 3D tidak dipakai untuk "menambah detail".
4. **Raster tidak dipakai** untuk ilustrasi, karena tidak bisa diwarnai ulang, dideformasi, atau dianimasikan per bagian.

**Teknik rendering datar bertingkat di SVG** (`produksi/STYLE.md` 2.2, resep `REFERENSI-GAYA.md`):

| Teknik | Cara | Status alat |
| --- | --- | --- |
| Bayangan dan highlight bentuk (T1) | `clipPath` dari path badan, lalu di dalamnya salinan badan yang digeser ke arah cahaya, diisi nada dasar di atas isian bayangan | primitif SVG; helper `Shade` diusulkan bila terbukti berulang |
| Highlight garis (T2) | path yang di-inset dengan `stroke-linecap="round"` + `stroke-dasharray` | primitif SVG |
| Detail permukaan (T3) | sebaran ber-seed `R()` dalam `clipPath` badan, kepadatan menurut posisi | primitif SVG |
| Gugus lobus (T4) | beberapa lingkaran dengan isian sama dalam satu `<g>`, ditambah satu lapisan bayangan yang di-clip | primitif SVG |
| Geser warna kedalaman (T5) | `lerpColor(warna, langit, k)` per lapisan | `kit.tsx` (ada); opsi `haze` pada `Layer` diusulkan |
| Kaca/air tembus (T9, T10) | `fillOpacity` + latar tembus + T1/T2 | primitif SVG |

**Klasifikasi kemampuan** (bukti di `hasil/review/2026-11-26-audit-visual-P01.md`):

| Kelas | Arti | Kemampuan |
| --- | --- | --- |
| A | Sudah ada dan cukup | path kustom, `clipPath`, gradien, opasitas, transform, `Layer`, kamera, `R()` |
| B | Ada tapi belum dipakai dengan baik | `clipPath` untuk shading bertingkat, `stroke-dasharray`, `lerpColor` untuk kedalaman |
| C | Butuh komponen ilustrasi reusable | aset per subjek, bangunan bertipe, gugus lobus, helper bayangan kontak |
| D | Butuh kemampuan engine baru | **belum ada yang terbukti** |
| E | Lebih baik aset tulisan tangan | siluet dan bagian subjek L1 |

**Perubahan engine hanya berdasarkan bukti.** Setiap usulan perubahan wajib menjawab:
1. Masalah visual apa yang diselesaikan.
2. Kenapa kemampuan yang ada tidak cukup, dibuktikan dengan benchmark.
3. Apakah perubahan itu milik engine atau milik aset.
4. Dampaknya ke track yang sudah berjalan.
5. Cara mengujinya.

Engine tetap fokus pada waktu, kamera, dan render; ia tidak menjadi editor ilustrasi.

### 10. Alur still-dulu dan gate kualitas visual
0. **Prasyarat baku** (`AGENTS.md`, "Aturan baku sebelum still dan video"): panduan contoh P01b sudah dibaca dan gambar targetnya dilihat di sesi ini, tabel Riset fakta ada, `03-visual.json` versi 2 ada. Naskah lama tanpa versi 2 dilengkapi dulu, termasuk saat produksi ulang.
1. **Spesifikasi lengkap.** Scene lulus gate kesiapan (`gaya-visual.md` bagian 7, termasuk bidang versi 2). Validator: QA G7 (`validateVisualSpec`, aturan V-1 sampai V-14 di CONTRACT.md).
2. **Still dulu.**
   - Gambar komposisi utama sebagai satu frame diam. Selama menggambar, preview dengan `render.mjs ... --still <scene> --at <detik>`.
   - Putaran yang **dinilai** dijalankan dengan `scripts/pipeline/still.mjs` (memanggil `render.mjs`, menulis `04-still.json`, menyimpan riwayat). Preview langsung lewat `render.mjs` tidak dihitung sebagai putaran. Pengecualian: naskah tanpa `visual_spec` versi 2 dengan gate still manual (lihat "Riwayat dan jejak proses").
   - Tambahkan close-up subjek L1, detail lingkungan, dan, bila berguna, satu sudut kamera alternatif.
   - Still harus sudah tampak di-art-direct tanpa bantuan gerak, kamera, atau efek.
3. **Nilai still** dengan rubrik di bawah, berdampingan dengan galeri acuan `produksi/acuan-visual/` (indeks di `STYLE.md` 10.1). Isi `04-still.json`: skor per dimensi, catatan, dan `lulus`. Minta kreator melihat still dan mengisi `kreator.disetujui`.
4. **Animasi** hanya setelah still lulus. Gerak menghidupkan ilustrasi yang sudah bagus, bukan menutupi kekurangannya.
5. **Lembar gerak** (keputusan kreator 2026-12-03): `node scripts/pipeline/gerak.mjs --track <ID> --siklus <NNN> [--scenes ...]` merender 5 frame di setiap batas shot dan 5 frame sepanjang segmen terpanjang, disusun per scene di `produksi/render/<ID>/<NNN>/gerak/`. Lihat sebelum render penuh: transisi tanpa kilat atau garis, subjek bersambung di potong keras, kamera tidak memperlihatkan tepi dunia, label tidak tertutup bingkai depan.
6. **Render video** dan nilai ulang dimensi gerak.

**Rubrik kualitas visual** (skor 1 sampai 5):
- 5 berarti siap produksi.
- 3 berarti jalan, tapi masih tampak generik.
- 1 berarti syarat tidak terpenuhi.

| Dimensi | Pertanyaan | Batas minimum |
| --- | --- | --- |
| Siluet | Apakah subjek utama khas dan dirancang? | **4** |
| Kompleksitas bentuk | Apakah geometri sepadan dengan kerumitan subjek? | |
| Hierarki detail | Apakah detail penting diutamakan (L1 > L2 > L3)? | |
| Material | Apakah material bisa dibedakan satu sama lain? | **4** (bersama cahaya) |
| Cahaya | Apakah cahaya memperlihatkan bentuk dan kedalaman? | **4** (bersama material) |
| Lingkungan | Apakah scene terasa sebagai satu dunia yang utuh? | **4** (bersama komposisi) |
| Komposisi | Apakah hierarki fokus jelas? | **4** (bersama lingkungan) |
| Kedalaman | Apakah latar depan, tengah, dan belakang meyakinkan? | |
| Gerak | Apakah gerak halus dan bertujuan? (dinilai setelah animasi) | |
| Kontinuitas | Apakah hubungan ruang terjaga? (dinilai setelah animasi) | |
| Akurasi fakta | Apakah ciri fisik dan ilmiah benar? | **4** |
| Polesan | Apakah scene terasa di-art-direct secara profesional? | **4** |

- Penilaian agent dari still adalah perkiraan. Skor lulus final butuh penilaian manusia. Bila alat tidak memungkinkan penilaian objektif, misalnya karena still hanya dilihat sebagai JPEG kecil, tulis keterbatasannya, jangan klaim lulus.
- Render yang berhasil tidak sama dengan kualitas visual yang berhasil.

**Riwayat dan jejak proses (wajib, contoh: `produksi/contoh-r3/P01b-s01-benchmark/EVALUASI.md` baris 6-8):**
- `render.mjs` otomatis menambah satu baris ke `04-proses.jsonl` di folder siklus setiap kali merender still atau video. Isinya waktu, commit, hash kode adegan, hash gambar, dan perintah lengkap.
- Satu putaran still berjalan begini:
  1. render still;
  2. tulis `skor`, `catatan`, dan `kritik` (`[{masalah, penyebab, perbaikan, hasil}]`) di `04-still.json`, **sebelum** mengubah kode;
  3. perbaiki kode;
  4. commit;
  5. jalankan putaran berikutnya.
- `still.mjs` menutup putaran sebelumnya secara otomatis saat merender ulang. Bisa juga ditutup manual lewat `--tutup`, yang juga berlaku untuk gate still manual tanpa `visual_spec` versi 2.
- Saat putaran ditutup, skor dan kritik dipindah ke `scenes.<id>.riwayat`, dan still disalin sebagai JPEG kecil ke `04-still/putaran-N/` supaya ikut di-commit.

**Gate di pipeline:**
- Tahap `still` di `run.mjs` (setelah caption, sebelum render) hanya lolos bila `04-still.json` memenuhi semua syarat berikut:
  - setiap scene R3 punya skor minimal 4 pada dimensi wajib;
  - setiap scene bernilai `lulus: true`;
  - `kreator.disetujui: true`;
  - file itu lebih baru dari `04-shots.tsx`.
- **Pengecualian kreator:** scene dengan `pengecualian_kreator` (teks alasan, tidak kosong) dibebaskan dari dua syarat pertama, tetapi hanya bila `kreator.disetujui: true`. Skor agent tidak dinaikkan; skor rendahnya dicetak sebagai temuan oleh `--cek` dan `run.mjs`, seperti `pengecualian_qa` di QA. Contoh: `produksi/contoh-r3/P01b-s01-benchmark/04-still.json`.
- Perintah:
  - render dan buat kerangka penilaian: `node scripts/pipeline/still.mjs --track <ID> --siklus <NNN>`;
  - cek status: tambah `--cek`.
- Agent yang tidak bisa melihat gambar tidak boleh mengisi skor. Ia menyerahkan still ke kreator.

### Menulis `04-shots.tsx`
```tsx
import React from "react";
import { Backdrop, Frame, Layer, Pill, cast, defineShots, seg, shot, useLabel, useShot } from "@r3";
const { Komo } = cast.T02;

const Pertama: React.FC = () => {
  const { t, word } = useShot();             // t = detik sejak shot mulai
  const dingin = seg(t, word("air-conditioned"), word("air-conditioned") + 0.9);
  return <Frame><Backdrop stops={["#f08a3c", "#fde6b4"]} t={t} />{/* ... */}</Frame>;
};
const Kedua: React.FC = () => { const { t } = useShot(); const p = useLabel("ROOF RIDERS"); return <Frame>{/* ... */}<Pill x={900} y={400} text="ROOF RIDERS" p={p} /></Frame>; };

export default defineShots({
  s06: [shot(Pertama, { labels: { "FIRST AC TRAIN": [1100, 236] }, from: [1100, 520] }), shot(Kedua, { labels: "own" })],
});
```
- **Struktur:** kunci = id scene, isi = komponen per shot dengan urutan sama seperti `shots`. Komponen polos (tanpa `shot(...)`) juga boleh.
- **`useShot()`** mengembalikan:
  - waktu: `t` (detik sejak shot), `T` (detik sejak scene), `dur`;
  - kata: `word(teks, n)` (detik kata diucapkan, relatif shot), `label(teks)`;
  - kontrak: `faces`, `mood`, `bubble`, `vertical`, `shot`.
- **Opsi `shot(C, {...})`:**
  - `labels`:
    - Posisi tetap ditulis `[x, y, penunjuk]` per teks.
    - `"own"` dipakai bila komponen menggambar label sendiri.
    - Tanpa opsi ini, label dijajarkan di atas.
  - `from`: titik asal iris atau dorong.
  - `focus`: x yang dijaga di tengah untuk Shorts 9:16.
  - `drift: false`: komponen mengatur kamera sendiri.
  - `bubble: "own"` / `bubbleAt`.
- **Primitif (`kit.tsx`):**
  - Bingkai dan latar: `Frame`, `Backdrop`, `Particles`.
  - Kedalaman: `Layer`, `Blur`.
  - Cahaya: `Glow`, `GlowEdge`, `Sparks`.
  - Teks: `Pill`, `Bubble`, `Footnote`.
  - Bentuk: `FlatRect`, `Shadow`.
  - Waktu: `seg`, `pop`, `out`, `keys`, `mix`, `float`.
  - Warna: `shade`, `tint`, `fade`, `lerpColor`.
  - Acak: `R`, `pick`.
- **Pemeran 2D:** `cast.T02` (Komo, Sepuh, Aturan, Cicak, `Warga`, `Gerbong`, `Rel`, `Kabel`, `Pantograf`, `Matahari`, `Awan`, `Gedung`, `Kelapa`).
  - Untuk track baru, tambah `src/r3/cast/<ID>.tsx`, lalu daftarkan di `cast/index.ts` dan di `CAST` pada `scripts/produksi/r3.mjs`.

### Cek sebelum produksi penuh
```
npm --prefix produksi/remotion run typecheck
node scripts/produksi/build-visual.mjs --track T02 --siklus 002 --check
node scripts/produksi/render.mjs --track T02 --siklus 002 --still s06            # satu gambar per shot (atau --at 1.2,5)
node scripts/produksi/render.mjs --track T02 --siklus 002 --scenes s05,s06       # render pendek, tidak dicatat di 04-assets.json
node scripts/pipeline/qa-r3.mjs --track T02 --siklus 002 [--scene s06]           # G1-G7
node scripts/pipeline/still.mjs --track T02 --siklus 005 [--cek]                  # gate still (visual_spec versi 2)
```
- Naskah di luar siklus (contoh): tambah `--script produksi/contoh-r3/<nama>/03-script.json`. Hasilnya masuk ke `produksi/render/_contoh/<nama>/`.
- Registri hanya memindai `hasil/tracks/**/04-shots.tsx` dan `produksi/contoh-r3/**/04-shots.tsx`.
- Tata letak tegak dicek dengan `--still <scene> --comp Short9x16`.
- Thumbnail:
  - Ditulis `stage: { "engine": "r3", "module": "<path 04-shots.tsx>", "scene": "thumbA" }`.
  - Thumbnail Shorts wajib ditulis di `shorts_cuts[].thumbnail`, satu per Short (lihat CONTRACT.md).
  - Caption siklus baru tampil per kalimat (`src/lib/SentenceCaptions.tsx`).

### Suara: efek ElevenLabs (wajib untuk semua konten, keputusan kreator 2026-11-27)
- **Pustaka bersama** `produksi/sfx/el/<nama>.mp3`, daftar dan prompt di `produksi/sfx/el.json`. Pakai ulang dulu; efek sintesis `produksi/sfx/*.wav` tidak dipakai untuk siklus baru.
- **Menambah efek:** tulis entri di `el.json` (urutan = prioritas, 40 kredit per detik, minimal 0,5 dtk), lalu `node --env-file=.env scripts/produksi/audio-extra.mjs --library`. Hening awal dibuang dan puncak disamakan ke -3 dBFS.
- **Per siklus** (`04-audio.json`, wajib): `music`, `mood_music`, dan `cues` = `{ "scene", "word"?, "offset"?, "sfx", "vol" }`. Efek dipasang di kejadian yang terlihat (pindai, berhasil, ditolak, kirim, buka/tutup) dan ambience di adegan tempat. `pop` dan `whoosh` sudah otomatis, jangan diulang di cues.
- **Musik utama berbeda tiap konten** (keputusan kreator 2026-11-27): `music` = `{ "prompt", "length_ms", "volume" }`. Tulis prompt baru yang mengikuti topik dan tempat video (alat musik, tempo, suasana), jangan menyalin `music.mp3` atau prompt siklus lain.
- **Musik mood untuk scene tertentu:** `mood_music` = daftar `{ "name", "from", "to", "volume"?, "prompt", "length_ms" }`, minimal satu, biasanya 2 sampai 4 per video panjang dan mengikuti ritme emosi di brief (misalnya penasaran, tegang, jujur, hangat). `from`/`to` = id scene. File: `produksi/audio/<ID>/<NNN>/extra/music-<name>.mp3`. Rentang antar mood tidak boleh tumpang tindih. Musik utama otomatis mengecil dan bersilang 1,2 dtk; Short ikut bila scene-nya masuk rentang.
- **Buat musik:** `node --env-file=.env scripts/produksi/audio-extra.mjs --track <ID> --siklus <NNN>` (Music API, berbayar kredit). Bila kredit tidak cukup, beri tahu kreator; jangan diam-diam memakai ulang musik lama. QA menandai A4/A5.
- **Campur:** tahap `campur-audio` (`scripts/produksi/mix.mjs`) setelah render; mencari efek di `extra/` siklus dulu, lalu pustaka.

### Belum ada
- Shorts versi 2D masih memotong bagian tengah 16:9 di titik `focus`.
- `dissolve` bukan jenis transisi kontrak tersendiri; `cut` sudah disilang pendek pada gaya halus.

## Alat rilis (dashboard, YouTube dan Facebook)

Kode di `scripts/rilis/`, tanpa dependensi.

**Pemakaian sehari-hari tanpa terminal.** Klik dua kali `Rilis.command` di akar repo untuk membuka dashboard. Di halaman Pengaturan: *Aktifkan penjadwal* dan *Jalankan otomatis saat login* (layanan launchd, `layanan.mjs`; setelahnya cukup buka `http://127.0.0.1:4747`, dan *Mulai ulang* setelah kode alat diperbarui). Izin tulis YouTube diberikan lewat tombol *Hubungkan channel* di langkah Setujui dan kirim. Tombol-tombol itu hanya ditekan kreator; agent tidak memasang layanan atau menghubungkan channel tanpa diminta. Perintah di bawah setara dan tetap berlaku. Keputusan kreator 2026-11-27: master penuh di YouTube dan Facebook, Short Facebook mengarah ke master Facebook, Instagram hanya Short, penjadwal berjalan di Mac.

```
node --env-file=.env scripts/rilis/dashboard.mjs                       # http://127.0.0.1:4747 (atau preview "dashboard-rilis")
node scripts/rilis/rilis.mjs plan   --track T01 --siklus 006           # menulis 06-rilis.json
node scripts/rilis/rilis.mjs cek    --track T01 --siklus 006           # masalah dan tugas manual
node scripts/rilis/rilis.mjs setuju --track T01 --siklus 006           # kreator mengetik SETUJU
node --env-file=.env scripts/rilis/rilis.mjs kirim --track T01 --siklus 006 --uji   # satu Short, privat
node --env-file=.env scripts/rilis/rilis.mjs kirim --track T01 --siklus 006
node --env-file=.env scripts/rilis/rilis.mjs pasca --track T01 --siklus 006         # setelah video publik
node --env-file=.env scripts/rilis/rilis.mjs reset --track T01 --siklus 006         # lupakan video yang sudah dihapus di Studio
node scripts/rilis/jadwal.mjs pasang | status | copot                   # penjadwal Mac (launchd)
node scripts/rilis/uji.mjs                                             # uji dengan API tiruan
```

**Persiapan (kreator).** Aktifkan Advanced features di tiap channel (untuk thumbnail, pin, video terkait, A/B test, multi audio), ubah OAuth consent screen ke *In production*, lalu `node --env-file=.env scripts/youtube/auth.mjs --track <ID> --tulis` (izin `youtube.upload` dan `youtube.force-ssl`, disimpan sebagai `YOUTUBE_PUBLISH_TOKEN_<ID>`; channel harus sama dengan `YOUTUBE_CHANNEL_ID_<ID>`). Mulai ulang dashboard setelahnya.

- **Dashboard:** tiga halaman. *Pantau* (tab per track, angka ringkas, agenda per hari, siklus berjalan), *Siklus* (semua siklus, "Catat yang sudah tayang", arsip), *Pengaturan* (akun per track, penjadwal, jalan otomatis, alat uji). Tiap siklus punya tiga langkah: *Isi konten* (tersimpan otomatis), *Setujui dan kirim*, *Tugas dan URL*.
- **Persiapan otomatis** (tahap `rilis`, `teks-rilis`, `rilis-teks` di akhir `run.mjs`, atau `node scripts/rilis/siapkan.mjs --track <ID> --siklus <NNN>`): membuat subtitle `publish/<item>.<en|id>.srt` dari caption dan narasi (`subtitle.mjs`; file yang ada tidak ditimpa; waktu Indonesia dibagi per scene, periksa sekilas), menulis `06-rilis.json`, lalu agen menulis `06-teks-rilis.json` (komentar, playlist, terjemahan; format di `scripts/pipeline/prompts/teks-rilis.md`) yang diterapkan ke rencana. Rencana yang sudah disetujui atau terunggah tidak diubah.
- **Sumber teks:** naskah, lalu `06-publish-manual.md` bila ada (`panduan.mjs`: label `Judul:`, `Deskripsi:`, `Tag:`, `Komentar pin:` diikuti blok kode, di bawah `## Master` / `## Short ...`), lalu `06-teks-rilis.json`. Tombol "Isi ulang teks dari produksi" menimpa ulang. "Buat rencana" di dashboard juga membuat subtitle yang belum ada.
- **`06-rilis.json`** (per siklus) memuat rencana, persetujuan, hasil, dan checklist. Persetujuan mengikat teks, jadwal, komentar, dan file; perubahan apa pun membatalkannya. QA otomatis `GAGAL` atau belum ada memblokir persetujuan. Selama masih ada yang belum terunggah, `05-qa.md` juga harus `LULUS` (atau `DILEWATI` atas permintaan kreator) untuk isi sekarang (bagian "Gate QA sebelum render").
- **Kirim** mengunggah video (dapat dilanjutkan bila terputus), playlist, subtitle, dan thumbnail; jadwal memakai `publishAt`. Thumbnail Shorts menunggu pemrosesan YouTube (sampai 10 menit) lalu dipasang otomatis. Langkah yang sudah selesai dilewati.
- **Penggunaan AI** (`containsSyntheticMedia`) tidak dikirim: keputusan kreator 2026-11-27, bidang itu dibiarkan kosong dan diisi di Studio bila perlu.
- **Ubah jadwal:** jadwal rencana yang berbeda dari video terjadwal di YouTube (hasil alat atau unggahan manual) ditampilkan di langkah *Setujui dan kirim*; setelah disetujui, "Terapkan jadwal ke YouTube" (atau Kirim, atau `rilis.mjs jadwal`) mengubah `publishAt`. Hanya video privat yang belum tayang; judul, deskripsi, dan jadwal Facebook tidak diubah alat.
- **Pasca-tayang** melengkapi thumbnail atau subtitle yang tertunda dan memposting komentar pertama sekali saja pada video publik atau unlisted. Dijalankan manual atau oleh penjadwal.
- **Penjadwal Mac** (`jadwal.mjs`, launchd tiap 5 menit selama kreator login, diaktifkan kreator): menjalankan pasca-tayang hanya untuk siklus yang persetujuannya masih berlaku. Tidak mengunggah video dan tidak mengetik SETUJU. Tanpa pekerjaan jatuh tempo, API tidak dipanggil. Komentar terlambat lebih dari 60 menit ditandai terlewat (notifikasi sekali) dan menunggu kreator. Berhenti mencoba setelah 5 kegagalan; kelengkapan dicoba sampai 24 jam sejak unggah. Mac tidur atau mati menunda putaran. Status di halaman Pantau dan `.rilis-penjadwal.json` (tidak di-commit). Pasang dari folder repo utama; copot bila folder dipindah.
- **Kunci unggah:** siklus berstatus `tayang`, sudah terkirim lewat Upload-Post, atau berpanduan unggah manual tidak bisa diunggah alat ini. Catat URL tayang di dashboard agar checklist dan komentar bisa dipakai. Kreator bisa membuka (ketik `BUKA`; persetujuan batal) atau memasang kunci lewat dashboard; agent tidak mengetik `BUKA`.
- **Data dari platform diperbarui otomatis** (`segarkan.mjs`, baca saja): saat dashboard dibuka dan oleh penjadwal, paling sering tiap 5 menit; baris "Terakhir diperbarui dari ..." menunjukkan waktunya. Dari YouTube diambil jadwal, visibilitas, judul, dan deskripsi; dari Facebook status tayang atau jadwal; video yang hilang ditandai "tidak ditemukan". Perubahan dashboard yang belum diterapkan tidak ditimpa; teks tidak diambil bila masih dipakai untuk kiriman Facebook; deskripsi kosong di platform tidak menghapus teks dashboard. Persetujuan dipertahankan kecuali jadwal konten yang belum dikirim ke Facebook berubah. Tag, thumbnail, subtitle, pin, video terkait, dan teks Facebook tidak diperbarui. Unggahan manual baru tetap dicatat lewat "Catat yang sudah tayang". Manual: `segarkan.mjs [--track] [--siklus]`.
- **Catat yang sudah tayang** (bagian dari Segarkan, atau `catat-tayang.mjs [--lihat]`): mencari unggahan manual di channel (token tulis atau token analitik), Page (`videos`, `scheduled_posts`), `06-publish.json`, dan baris `- <item>: URL` di `06-publish.md`; mencocokkan judul, hook, atau kalimat pertama deskripsi serta durasi. Yang cocok dicatat sebagai manual dan siklusnya dikunci; isian yang ada tidak ditimpa. Jalankan sebelum mengirim siklus lama.
- **Arsipkan siklus** menyembunyikannya dari agenda dan menghentikan penjadwal untuk siklus itu. Halaman Siklus punya "Arsipkan yang sudah tayang" untuk sekaligus.
- **Pengaman unggah ganda** (`ganda.mjs`): sebelum Kirim, judul (atau kalimat pertama) tiap konten dibandingkan dengan video channel (200 terbaru, termasuk terjadwal dan draf) atau video dan postingan terjadwal Page (100 terbaru). Satu saja sama, tidak ada yang diunggah; gagal membaca platform juga berarti tidak mengirim. Judul yang diubah saat unggah manual bisa lolos.
- **Samakan status TRACK.md** (halaman Siklus, atau `status.mjs [--lihat]`): menaikkan status dan tanggal siklus menurut master YouTube yang tercatat (`siap-publish` atau `tayang`), tidak pernah menurunkan, dan menambah satu baris di LOG.md track. `STATE.md` tetap diperbarui agent.
- **Akun:** tiap track punya sambungan sendiri (halaman Pengaturan). Akun Facebook lain harus punya peran di aplikasi Meta.
- **Periksa di YouTube / Facebook** (baca saja) mencocokkan keadaan di platform dengan rencana. Visibilitas publik Facebook tetap diperiksa dari jendela tanpa login.
- **Manual:** pin komentar (YouTube dan Facebook), video terkait, end screen, cards, A/B test, multi audio, mid-roll, serta Instagram dan TikTok (belum ada adaptor).

### Facebook (`facebook.mjs`)

Master sebagai video Page, Short sebagai Reel (3–90 detik), dengan jadwal, subtitle `en_US`/`id_ID`, sampul, dan komentar. Komentar Short bawaannya `Full video: {master}` dan baru diposting setelah Short dan master Facebook tayang (juga oleh penjadwal). Dinyalakan per siklus ("Kirim siklus ini ke Facebook lewat alat"), memakai persetujuan yang sama, dan mengikuti kunci unggah. `is_ai_generated` tidak dikirim (bawaan Facebook: tidak), sejalan dengan keputusan "Penggunaan AI dikosongkan". Master diunggah bertahap (`upload_phase` start, transfer, finish) karena satu permintaan ditolak HTTP 413 untuk file sekitar 120 MB (2026-11-27); sesi dicatat dan dilanjutkan bila terputus. Parameter tahap ini ada di referensi Meta, tetapi urutannya tidak diberi contoh. Bila balasan tahap akhir hilang, alat menolak mengulang sampai Page diperiksa.

**Persiapan di Meta (kreator, sekali; dokumentasi Meta dibaca 2026-11-27, tampilan bisa berbeda).**
1. Pastikan punya akses penuh ke Page tiap track, lalu daftar akun developer (developers.facebook.com).
2. Buat aplikasi (developers.facebook.com/apps/creation): nama dan email, use case **Manage everything on your Page**, business portfolio boleh "I don't want to connect a business portfolio yet". Di Customize use case tambahkan `pages_manage_posts`, `pages_read_engagement`, `pages_manage_engagement`, `pages_show_list`, dan `pages_read_user_content` bila tersedia.
3. Di Graph API Explorer pilih aplikasi itu, jenis **User** token, centang izin yang sama, *Generate Access Token*, pilih Page-nya.
   Aplikasi baru berstatus *Development*: peran admin bisa memakai izin tanpa App Review, tetapi data yang dibuat hanya terlihat oleh pemegang peran. Agar video terlihat publik, aplikasi perlu **Publish / Go live** (meminta antara lain Privacy Policy URL, Terms URL, ikon, kategori). Uji visibilitas dari jendela tanpa login.
4. Di dashboard, langkah *Setujui dan kirim* → *Kirim ke Facebook*: isi App ID, App Secret, dan token itu, lalu pilih Page (dashboard memperingatkan bila ada izin wajib yang tidak diberikan; tanpa `pages_manage_engagement` komentar ditolak). Hanya `FACEBOOK_PAGE_ID_<ID>` dan `FACEBOOK_PAGE_TOKEN_<ID>` yang ditulis ke `.env`.

Naskah Privacy Policy dan Terms ada di `hasil/legal/` (isi email kontak sebelum dipublikasikan).

**Teruji sungguhan (T01, 2026-11-27, aplikasi sudah dipublikasikan):** menghubungkan Page, Reel draf, unggah master dan Short (terjadwal dan segera), tayang otomatis, subtitle en dan id, sampul, komentar lewat pasca-tayang setelah token memuat `pages_manage_engagement`. Master tampil dengan tautan `/reel/`. **Belum teruji:** komentar oleh penjadwal di Facebook, unggah master panjang (sekitar 8 menit), visibilitas tanpa login belum dicatat hasilnya, dan reset video terhapus. App Review untuk Page sendiri tidak diminta selama uji ini.
- **Skenario uji** (halaman Pengaturan, `skenario.mjs`): membuat `9NN-uji-alat` (tidak di-commit) berisi master 45 detik dan satu Short dari render terbaru track itu, dijadwalkan 5 dan 6 menit lagi (khusus siklus uji batas minimumnya 1 menit). Facebook menolak jadwal di bawah 10 menit, jadi video uji di sana tayang segera. Videonya benar-benar publik pada jadwalnya (tanpa notifikasi subscriber, playlist unlisted); persetujuan tetap perlu SETUJU kreator; video dan playlist dihapus kreator di Studio. Tombol "Periksa di YouTube" (baca saja) mencocokkan channel, judul, bahasa, terjemahan, jadwal, tayang otomatis, subtitle, playlist, thumbnail, dan komentar.
- **Teruji ke API sungguhan** (T01, 2026-11-27): unggah uji privat, lalu unggah penuh T01-005 lewat dashboard: master dan 2 Short, `publishAt` (ketiganya publik sesuai jadwal), playlist, judul Indonesia, subtitle en dan id, thumbnail (Short setelah pemrosesan), `defaultAudioLanguage`, dan komentar pertama lewat pasca-tayang. Layanan launchd dashboard dan penjadwal terpasang dan berjalan (2026-11-27; satu putaran penjadwal tanpa pekerjaan, keluar 0). Penjadwal sungguhan juga teruji pada skenario uji T01 (2026-11-27): memasang playlist yang tertunda, menunda komentar saat masih privat, lalu memposting komentar master dan Short setelah publik. **Belum teruji:** jalan otomatis setelah login ulang, `Rilis.command`, Hubungkan channel dengan Google, komentar tidak dobel pada pasca-tayang kedua di API sungguhan, melanjutkan unggahan terputus, dan tampilan deskripsi Indonesia (cek di Studio).
- Analitik (`analitik.mjs`) mencocokkan video ke siklus lewat ID di `06-rilis.json`, lalu hasil publish lama dan judul.

## Data YouTube (riset dan analitik)

Skrip `scripts/youtube/`, tanpa dependensi, hanya membaca (izin tulis hanya diminta `auth.mjs --tulis` untuk alat rilis). Dijalankan dari root repo.

```
node --env-file=.env scripts/youtube/riset.mjs --q "why indonesia" --q "jakarta explained" --track T02 --siklus 005
node --env-file=.env scripts/youtube/auth.mjs --track T02            # sekali per track, oleh kreator
node --env-file=.env scripts/youtube/auth.mjs --cek                  # kredensial dan channel tiap track
node --env-file=.env scripts/youtube/analitik.mjs --track T02 [--hari 28] [--video ID1,ID2] [--retensi]
```

| Variabel `.env` | Isi | Cakupan |
| --- | --- | --- |
| `YOUTUBE_API_KEY` | API key (riset) | bersama |
| `YOUTUBE_API_KEY_<ID>` | API key khusus satu track | opsional, menggantikan yang bersama |
| `YOUTUBE_CLIENT_ID`, `YOUTUBE_CLIENT_SECRET` | OAuth client tipe Desktop app | bersama |
| `YOUTUBE_CLIENT_ID_<ID>`, `YOUTUBE_CLIENT_SECRET_<ID>` | OAuth client khusus satu track (harus sepasang) | opsional |
| `YOUTUBE_REFRESH_TOKEN_<ID>`, `YOUTUBE_CHANNEL_ID_<ID>` | ditulis `auth.mjs` | wajib per track untuk analitik |
| `YOUTUBE_PUBLISH_TOKEN_<ID>` | ditulis `auth.mjs --tulis` | wajib per track untuk alat rilis |

**Persiapan di Google Cloud (kreator).** Buat project, aktifkan YouTube Data API v3, YouTube Analytics API, dan YouTube Reporting API, buat API key (batasi ke Data API) dan OAuth client ID tipe *Desktop app*. Di OAuth consent screen (user type External) tambahkan akun pemilik channel sebagai test user. Pada status *Testing*, refresh token kedaluwarsa setelah 7 hari; ubah ke *In production*, lalu jalankan ulang `auth.mjs`.

**Banyak track, banyak akun.** Satu OAuth client cukup untuk semua akun; yang membedakan adalah token per track. Jalankan `auth.mjs --track <ID>` untuk tiap track dan pilih akun atau channel (termasuk Brand Account) milik track itu. Tidak ada token default. Skrip menampilkan nama channel sebelum menyimpan, memperingatkan bila channel itu sudah dipakai track lain, dan `analitik.mjs` hanya memasukkan video yang cocok ke siklus track bila channelnya dipakai bersama.

**Riset** (`instruksi/03`): view >= 3x median sampai 10 video terakhir channel, 90 hari. Hasil di folder siklus (`01-outlier-youtube.md`), `validasi/`, atau `00-riset-niche/`. Tiap `--q` memakai satu panggilan `search.list`, yang jatah hariannya terpisah (default 100; panggilan lain 10.000 unit per hari; diperiksa 2026-11-27 di [determine_quota_cost](https://developers.google.com/youtube/v3/determine_quota_cost)).

**Analitik** (`instruksi/08`): hasil di `tracks/<ID>/analitik/youtube-<tanggal>.md`. `--retensi` menulis CSV retensi per video dan mencetak perintah `retensi.mjs`. Video dicocokkan ke siklus lewat ID di `06-rilis.json` dan hasil publish, lalu judul (`03-script.json`, `06-publish.json`) tanpa hashtag di akhir, juga bila ada tambahan di belakang judul yang cukup panjang; judul yang diubah lebih jauh tampil sebagai `?`. Pendapatan tidak diminta (scope hanya `youtube.readonly` dan `yt-analytics.readonly`). Format Short ditebak dari durasi (maksimal 3 menit). Viewed vs swiped away tidak diambil; isi dari YouTube Studio.

| Bagian laporan | Sumber |
| --- | --- |
| Angka terkini (view, like, komentar; untuk cek 48 jam) | Data API |
| View, engaged views, retensi rata-rata, durasi, share, subscriber | Analytics API (tertinggal 2 sampai 3 hari) |
| Impressions dan CTR thumbnail | Reporting API, `channel_reach_basic_a1` |
| Sumber trafik, kata kunci pencarian, negara, subscriber vs bukan | Analytics API |

**CTR.** `auth.mjs` atau `analitik.mjs` membuat job laporan sekali per channel. Menurut [dokumentasi](https://developers.google.com/youtube/reporting/v1/reports), laporan pertama muncul dalam sekitar 48 jam, mencakup 30 hari sebelum job dibuat, dan hanya disimpan Google 30 sampai 60 hari. Jalankan `analitik.mjs` minimal sekali sebulan; data diarsipkan di `hasil/youtube-reach/<channelId>.json` (ikut di-commit). Dokumentasi tidak menyebut skala CTR maupun apakah kata kunci pencarian didukung untuk `YT_SEARCH`: cocokkan satu angka CTR dengan Studio, dan bila API menolak sebuah query, laporan tetap dibuat dengan catatan.

Status uji (2026-11-27): riset, login T02, dan `analitik.mjs` jalan dengan akun sungguhan. Retensi, CTR, trafik, negara, dan kata kunci belum punya data, jadi baru teruji dengan respons API tiruan.

## Gate yang tidak bisa dilewati otomatis
- Rencana validasi terkunci, jadwal tayang, dan batas kapasitas dibaca dari file, tidak diubah.
- Salah ucap (A2) yang sudah didengar dan diterima kreator dicatat per siklus di `04-assets.json` `ucapan_diterima` (`tanggal`, `scenes`); QA menurunkannya ke sedang dan tetap menampilkannya. Hanya diisi atas jawaban kreator.
- QA kritis menghentikan pipeline (kode 2). QA otomatis tidak pernah menyatakan LULUS final; ada pemeriksaan manual (dengar audio, tonton, cek fakta, thumbnail).
- Publish hanya setelah kreator mengetik `SETUJU` untuk siklus itu. Alat publish: alat rilis (YouTube dan Facebook, lihat bagian Alat rilis).
- Pengecualian QA dari kreator dicatat di TRACK.md (`pengecualian_qa`) dan tetap tampil sebagai temuan.

## Gate QA sebelum render

Keputusan kreator 2026-11-27: QA anti-slop pindah ke sebelum render penuh agar kegagalan tidak memaksa render ulang. `qa-gate.mjs` membaca baris `Keputusan:` (`LULUS`, `GAGAL`, atau `DILEWATI` atas permintaan kreator) dan `Sidik isi:` di `05-qa.md`. Sidik dihitung dari naskah (tanpa durasi) dan semua `.tsx` siklus; mengubah salah satunya membuat laporan kedaluwarsa. `GAGAL` menghentikan pipeline (kode 2), belum diperiksa berhenti dengan kode 3. Tahap `render` memeriksa gate lagi, juga untuk `--only` dan `--from`; memanggil `render.mjs` langsung tidak diperiksa dan tidak boleh dipakai untuk render penuh sebelum gate lulus. Lapisan visual memakai still; gerak, irama, dan campuran musik dicek manual kreator. Siklus yang sudah punya master tidak terkena gate. QA otomatis sesudah render tetap jalan.

## Yang dicek QA otomatis
Durasi ≥ 8:00 (jeda variabel: 0,65 dtk, 1,4 dtk sebelum re-hook/payoff/CTA), jarak re-hook, gaya R3 (G1 scene tanpa shots, G2 shot kurang dari kalimat, G3 shot tanpa show/motion, G4 label tidak di kalimatnya, G5 tanpa anchor, G6 kontrak atau komponen adegan bermasalah, G7 arah visual `03-visual.json` belum siap), kelengkapan adegan, pola slop (em dash, kontras palsu, pembuka basa-basi, frasa slop ID), bubble yang mengulang narasi, jumlah sumber, salah ucap lewat transkrip balik (A2, dan A6 bila transkripnya belum ada atau basi), catatan suara, musik latar (berbeda tiap konten, musik mood), thumbnail. Kemasan (lapisan "Kemasan", selalu saran, tidak pernah kritis; `scripts/pipeline/kemasan.mjs`): pasangan judul dan teks thumbnail dilint dengan `title.py` (youtube-agent-skill, MIT, `scripts/vendor/`): terpotong di 40/60 karakter, kata kabur, thumbnail mengulang judul. Chapter dicek terhadap aturan YouTube: mulai 00:00, minimal 3, masing-masing minimal 10 dtk. Analitik retensi setelah tayang: `scripts/pipeline/retensi.mjs` (`instruksi/08`).

## Kebutuhan agar benar-benar tanpa tangan
1. CLI `claude` terpasang (tahap LLM), atau tetap pakai sesi Claude Code.
2. `YOUTUBE_API_KEY` untuk angka outlier, dan OAuth per track untuk analitik (bagian Data YouTube).
3. Paket ElevenLabs berbayar, dan catatan jenis suara di `04-assets.json` (`voice.type`).
4. Penjadwalan mingguan (launchd/cron atau scheduled task) yang memanggil `run.mjs` sesuai jadwal di `validasi/rencana.md`.

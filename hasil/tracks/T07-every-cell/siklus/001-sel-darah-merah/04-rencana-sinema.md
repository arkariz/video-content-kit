# Rencana produksi ulang siklus 001 gaya sinema (keputusan kreator 2026-12-03: "C")

Semua 43 scene ditulis ulang dengan alat mesin baru (`produksi/PIPELINE.md` bagian 2 sampai 6 dan 10, `produksi/STYLE.md` 3.3, 4.2, 5; demo `produksi/contoh-r3/P03-sinema` yang dinilai kreator "Sudah bagus"). Temuan yang dijawab: `04-review-sinema.md` R1 sampai R8.

## Yang tetap dan yang berubah

- **Tetap:** narasi EN dan ID, audio, caption, kalimat per shot, teks label, klaim dan sumber, subjek ilmiah dan anatominya (bagian `parts/biologi.tsx`, `penghuni.tsx`, `sinema.tsx` dipakai ulang), maskot aksolotl, thumbnail, judul, rencana rilis.
- **Berubah:** komposisi, palet per bab, cahaya, latar depan, kamera, transisi (`transition` di `03-script.json`, hanya `cut`/`hold`/`iris`/`wipe`/`push`/`silang`; jumlah shot dan `sentence` tidak berubah), panjang segmen (kalimat yang masih di tempat sama dijadikan `hold`), akting tokoh, master tanpa caption terbakar.
- **Spesifikasi dulu:** setiap scene yang ditulis ulang memperbarui entrinya di `03-visual.json` (palette, light, composition, camera, subjects baru seperti sosok manusia di s01 bertanda konteks, bukan klaim) sebelum kode. Gambar tidak boleh menambah fakta di luar spesifikasi.
- **Gate:** still putaran baru lewat `scripts/pipeline/still.mjs` per bab (skor dan kritik sebelum kode diubah, satu putaran satu commit), lembar gerak `scripts/pipeline/gerak.mjs`, persetujuan kreator per bab, QA ulang lapisan visual di `05-qa.md`, lalu render ulang master, Shorts, dub ID, dan campuran musik. `T07/001` dikeluarkan dari daftar `KLASIK` di `scripts/produksi/render.mjs`.

## Palet per bab

| Bab | Scene | Keluarga warna | Cahaya besar | Latar depan (`Bingkai`) |
| --- | --- | --- | --- | --- |
| A Pengenalan | s01-s08 | sore jingga-koral-merah muda (dunia "kamu"), lalu merah anggur plasma untuk dalam pembuluh dan sel | matahari sore (s01), pendar ujung lorong | daun gelap (s01), dinding pembuluh merah tua |
| B Hari nol, sumsum | s09-s16 | magenta-plum dengan emas | sumber emas di rongga sumsum | dinding sel ungu hampir hitam, tulang spons gelap |
| C Kurir jadi | s17-s21 | fajar mawar-persik, aksen cyan pucat | cahaya putih kebiruan dari pembuluh | dinding pembuluh mawar gelap |
| D Perjalanan | s22-s27 | paru biru-toska dingin; jantung merah tua; otot kuning tembaga-merah | putih dingin (paru), jingga hangat (otot) | kantong udara gelap, serat otot gelap |
| E Kenapa dibuang | s28-s32 | museum malam nila-biru, satu lampu sorot per alas | lampu sorot kerucut | kain penutup dan rak gelap |
| F Harganya | s33-s36 | senja mauve kelabu, makin pudar | matahari rendah redup | dinding pembuluh kelabu-ungu |
| G Celah limpa | s37-s41 | merah anggur dan hampir hitam, celah jingga menyala | cahaya dari balik celah | sel dinding sinus hampir hitam |
| H Jawaban | s42-s43 | kembali ke B yang lebih tenang, peta akhir emas hangat; s43 kulit siang | emas | daun gelap (s43) |

Peta rute (s07, s21, s23, s27, s36, s41, s42) tetap satu jangkar; cahayanya mengikuti hari: pagi di s07, siang s21 sampai s27, senja s36, malam lalu fajar s41 sampai s42.

## Rencana per scene

Kolom transisi: urutan `transition` per shot. Kamera: kunci utama (`kamera`). Alat: komponen baru yang dipakai.

| Scene | Transisi | Kamera | Alat dan catatan |
| --- | --- | --- | --- |
| s01 | cut, hold | close-up dada lalu tarik mundur ke sosok utuh, dorong ke lengan di "cells" | seperti demo P03: `Orang` muncul dari garis, `SinarBesar`, manik oksigen, `Callout` sel tanpa inti, `Bingkai` daun |
| s02 | iris | dolly pelan ke sel kuning, geser mengikuti inti yang terlempar | sumsum magenta (kilas balik), label DNA INSIDE di inti |
| s03 | silang, push | sel sendiri di ruang gelap, lalu kamera jatuh ke kisi tulang, zoom tembus ke rongga | `Debu`, inti hanyut ke bayangan |
| s04 | push, hold, cut | dolly dari sel utuh ke ruang kendali inti, geser ke meja kerja | buku membuka jadi pita DNA, protein disusun satu per satu; salinan meluncur keluar dengan `Kerumunan` |
| s05 | wipe, push | geser panjang mengikuti cakram melewati pasak hari; zoom tembus ke jalur bercabang | `Callout` CO2 di sisi otot |
| s06 | iris, hold, cut | dolly masuk ke hemoglobin, tarik mundur saat ladang memadat | `Kerumunan` hemoglobin dengan formasi kisi, potong keras ke buku di rak |
| s07 | wipe, hold, cut | tampak atas peta, geser ke tiap tempat saat menyala, tarik mundur ke cincin hari | peta pagi, label tempat di dunia |
| s08 | wipe, cut, push | teras ramai lalu geser ke sel kuning yang menyendiri; lantai token; dolly ke penggaris | `Kerumunan` sel tubuh, token berkumpul membentuk 84% |
| s09 | iris, hold, push | seperti demo P03 | `TulangUtuh` membuka, zoom tembus ke sumsum |
| s10 | cut, hold | seperti demo P03 | `Callout` inti besar |
| s11 | cut, hold, cut | seperti demo P03 | `Kerumunan` ke cincin, makrofag naik dengan `Akting` |
| s12 | cut, hold | dolly ke lengan makrofag, ikuti manik besi; tarik mundur saat sel membelah | manik besi sebagai `Kerumunan` beralur |
| s13 | iris, hold | dolly ke inti yang memadat sampai memenuhi bingkai | garis luar ukuran awal tetap |
| s14 | cut, hold, hold | hero: kamera mengitari pelan, dorong ke leher saat cincin mengencang, tarik saat inti lepas | satu shot panjang 22 detik dibangun bertahap; `Callout` cincin protein |
| s15 | cut, hold, push | ikuti paket berlabel, tarik mundur jauh ke banyak cincin sumsum | `Kerumunan` kejadian telan berkedip, penghitung |
| s16 | wipe, hold, cut | geser antara paket dan sel; close-up perisai | makrofag dengan `Akting` (lengan ragu) |
| s17 | push, wipe | ikuti sel keluar ke dinding pembuluh, panel geser ke aliran darah | palet fajar mulai |
| s18 | hold, cut | dolly ke dalam sel, gelembung keluar satu per satu | serpih membran sebagai `Debu` arah keluar |
| s19 | cut, hold, push | cakram berputar di alas, tarik ke potongan, geser ke bola pembanding | label luas per volume tetap |
| s20 | cut, hold, iris | ikuti cakram berlayar | hantu dicoret, percikan gula |
| s21 | push, hold, wipe | dolly ke barisan hemoglobin yang menjauh, tarik mundur saat ladang menyala, panel ke peta siang | `Kerumunan` kisi |
| s22 | push, iris, hold | turun ke gugus kantong udara biru dingin, iris ke dinding tipis | `SinarBesar` putih dingin |
| s23 | cut, push | jantung sebagai aula merah tua, kamera ikut tersapu katup; peta | `Bingkai` dinding jantung |
| s24 | wipe, push | geser sepanjang tumpukan koin, dolly ke kapiler di antara serat otot | palet otot tembaga |
| s25 | hold, push | close-up mulut kapiler, ikuti sel melipat dan memantul | squash/stretch pada cakram |
| s26 | cut, hold | geser ke serat otot yang menyala saat manik masuk | `Kerumunan` manik keluar |
| s27 | hold, cut, wipe | ikuti cakram merah anggur kembali; peta | hantu biru dicoret |
| s28 | iris, hold | museum malam, aksolotl dengan `Akting` (menoleh, angguk), alas naik | lampu sorot |
| s29 | cut, push | geser dari alas satu ke alas dua | model bergaya sketsa tetap |
| s30 | wipe, iris, push | burung di dahan, `Callout` setetes darah; rak siluet hewan | burung bergerak kepala |
| s31 | cut, hold, push | alas bergoyang, timbangan terisi, potongan sel burung | garis putus untuk kemungkinan |
| s32 | wipe, hold, cut | tarik mundur dari dua cincin hari, aksolotl menutup buku catatan | `Akting` |
| s33 | push, cut, wipe | buku tertinggal di rak menjauh (tarik mundur panjang), sel gagal membelah | palet senja mulai |
| s34 | iris, hold, cut | dalam cakram: rak kosong, alat retak | `Debu` redup |
| s35 | wipe, hold, cut | kamera terguncang ikut aliran di tikungan | gelembung membran `Kerumunan` |
| s36 | push, cut | peta senja, pasak hampir 120 | garis luar sel muda |
| s37 | cut, push, hold | hero limpa: kamera melaju di belakang cakram menuju celah, dolly ke celah | cahaya jingga dari balik celah, `Bingkai` sel dinding |
| s38 | hold, cut | ikuti sel muda melewati celah; potong keras ke sel tua tersangkut | squash/stretch |
| s39 | push, wipe | makrofag meraih; tarik mundur jauh ke limpa dan hati | kejadian telan berkedip `Kerumunan` |
| s40 | iris, hold, cut | layar terbelah: kiri pudar hari 0, kanan hari 120 | tag sinyal berkedip |
| s41 | wipe, push | peta malam: manik besi berlayar ke hati dan ke tulang, dolly ke sumsum | `Kerumunan` manik beralur |
| s42 | iris, hold, push | ulang adegan pembuka lebih tenang, lalu tarik mundur ke peta akhir emas | kamera paling lebar di video |
| s43 | wipe, push | kulit siang tergores serpih, bakteri masuk; aksolotl menunjuk sel pucat | `Akting` (menunjuk), `Bingkai` daun |

## Urutan kerja (satu bab per sesi)

1. Bab A (s01-s08): `03-visual.json`, kode, still putaran, lembar gerak, commit.
2. Bab B (s09-s16), 3. Bab C dan D (s17-s27), 4. Bab E dan F (s28-s36), 5. Bab G dan H (s37-s43). Tiap bab berhenti untuk persetujuan still kreator.
6. QA ulang visual, render master (tanpa caption), Shorts, dub ID, campuran musik, paket review.

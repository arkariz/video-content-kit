# Review siklus 001 terhadap gaya sinema (2026-12-03)

Diminta kreator: "review dan enhance siklus 001". Acuan: aturan baru di `produksi/PIPELINE.md` (bagian 2 sampai 6 dan 10) dan `produksi/STYLE.md` 3.3, 4.2, 5 (commit ae73d87), demo `produksi/contoh-r3/P03-sinema`. Bahan: satu frame per scene dari `Master16x9-en.mp4` (43 scene), `03-script.json` (108 shot), `04-still.json`, `03-visual.json`.

Isi, fakta, dan gambar subjek tidak dipersoalkan: QA `LULUS` (Sidik isi b410d56a454c), still 43 scene disetujui kreator, akurasi dan siluet tiap subjek terbaca. Review ini hanya soal kualitas sinematik.

## Temuan

| # | Aspek | Keadaan master sekarang | Aturan baru | Dampak |
| --- | --- | --- | --- | --- |
| R1 | Palet | Hampir semua frame memakai campuran yang sama: latar ungu-nila, satu pendar emas-jingga di tengah, aksen koral. Bab sumsum, perjalanan paru-otot, burung, dan limpa terasa satu tempat | Satu keluarga analog per scene, boleh berganti per bab | tinggi: 10 menit terasa monoton |
| R2 | Hierarki nilai | Tepi bingkai bernilai tengah (ungu sedang), tanpa latar depan gelap kecuali beberapa tulang spons; pendar paling terang selalu di tengah | Latar depan hampir hitam di 2 sampai 3 tepi, satu sumber cahaya besar | tinggi: kedalaman lemah |
| R3 | Kamera | Hanya drift (±9 px, zoom 4,5%) atau `Layar` dengan zoom 1 ke 1,2; tidak ada tarik mundur, dolly ke detail, atau geser antar subjek | Kamera berkunci yang bergerak besar dan bertujuan | tinggi |
| R4 | Transisi | Gaya klasik (kilat, cincin, garis putih) di 52 dari 80 pergantian; kreator sudah menilainya kasar | Potong keras bersambung, iris organik, panel geser, zoom tembus | tinggi |
| R5 | Panjang shot | 80 segmen dalam 640 detik (rata-rata 8 detik), banyak ganti gambar di kalimat yang masih membahas tempat sama | Shot 6 sampai 12 detik yang dibangun bertahap, callout untuk detail kecil | sedang |
| R6 | Caption | Caption kalimat terbakar di master | Master tanpa caption terbakar, CC dari SRT | sedang (mudah) |
| R7 | Akting | Aksolotl (s29, s43) dan sel berwajah cukup hidup, tetapi belum ada gestur dengan antisipasi atau lompatan | `Akting` dan `pose` | rendah |
| R8 | Teks kecil | s20, s21: teks huruf kecil di layar ("oxygen stays on board", "energy from sugar", "oxygen molecules") selain pil label | Label pil maksimal 3 kata | rendah |

## Tiga tingkat enhance

| Tingkat | Isi | Kerja | Gate ulang |
| --- | --- | --- | --- |
| A. Mesin saja | Render ulang dengan transisi halus baru (`--transisi halus`), master tanpa caption terbakar. Kode adegan tidak diubah; titik `from` diperiksa dengan lembar gerak | sekitar 1 jam render + periksa 80 batas shot | lembar gerak, QA visual singkat; still tidak berubah |
| B. Mesin + sinema pada adegan kunci | A ditambah: palet per bab (bab 1 merah-koral pembuluh, bab 2 sumsum magenta-emas, bab 3 paru dan otot biru-toska, bab 4 limpa ungu senja-merah tua), `Bingkai` latar depan gelap di semua scene lewat pembungkus per bab, dan kamera berkunci + callout di sekitar 12 scene kunci (s01, s02, s03, s09, s10, s11, s14, s19, s24, s37, s39, s42) | 1 sampai 2 sesi kode, putaran still untuk scene yang berubah, render ulang | still berubah harus disetujui kreator; QA ulang lapisan visual |
| C. Tulis ulang penuh | Semua 43 scene ditulis ulang dengan alat baru (shot panjang bertahap, kerumunan, akting) | beberapa sesi | still semua scene, QA ulang |

Rekomendasi: **B**. A memperbaiki transisi dan caption tetapi R1 sampai R3 (yang paling terasa dibanding video acuan) tetap. C memakan waktu sebanyak satu video baru; lebih baik waktunya dipakai untuk siklus 002 dengan gaya baru sejak naskah.

Catatan: keputusan kreator sebelumnya untuk siklus ini adalah "Tidak, video berikutnya" (transisi baru hanya untuk video berikutnya). Opsi A sampai C mengubah keputusan itu, jadi butuh jawaban kreator. Rencana rilis (`06-rilis.json`) tetap berlaku untuk render apa pun yang dipilih; thumbnail tidak berubah.

## Keputusan

2026-12-03, kreator: "C" (tulis ulang penuh). Rencana: `04-rencana-sinema.md`.

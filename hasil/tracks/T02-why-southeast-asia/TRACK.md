---
id: T02
slug: why-southeast-asia
niche: "Indonesia dan Asia Tenggara dijelaskan dari dalam"
sudut: "Why Southeast Asia works like this: geografi, infrastruktur, dan warisan sejarah masa kini"
tahap: validasi
channel: "Equator Logic (channel Asia Tenggara; TikTok @equator.logic)"
bahasa_konten: "master-en + audio-id"
jam_per_minggu: 6
siklus_aktif: "007-bullet-train-half-price"
langkah_berikutnya: "siklus 007-bullet-train-half-price: semua 48 scene dan 2 thumbnail sudah punya kode R3 dan still (parts/tpl.tsx, parts/lain.tsx, 04-shots.tsx); hero s11 dan s12 disetujui kreator dengan pengecualian (2026-12-08). Scene lain sudah melewati putaran per dimensi (cahaya, material, siluet, kompleksitas, kedalaman, akurasi, polesan, hierarki, komposisi) tetapi belum ada yang punya semua dimensi di 4; lihat 04-still.json dan LOG.md. Berikutnya: kreator melihat stills lalu memutuskan pengecualian untuk scene baru atau putaran lagi per scene (sisa: kompleksitas, lingkungan, material, cahaya); lalu TTS ID dan audio-extra, QA anti-slop (05-qa.md LULUS), render lewat run.mjs. Belum diperiksa: 9:16 setelah zoom baru, gambar target 16:9. Cek data 7 hari video 005 sekitar 2026-12-10; 006 ditunda."
pengecualian_qa: ["bukti-kreator"]   # keputusan kreator 2026-11-25: klip CC BY (credits.md) menggantikan rekaman sendiri; QA tetap mencatat sebagai temuan sedang. Risiko kebijakan konten AI/inauthentic ditanggung kreator
menunggu_keputusan: null
dibuat: 2026-11-24
asal: "analisa-niche"         # usulan U1-A di 00-riset-niche/analisa-niche-nontech.md
---

# TRACK T02: Indonesia dan Asia Tenggara dijelaskan dari dalam, Why Southeast Asia works like this: geografi, infrastruktur, dan warisan sejarah masa kini

## Hipotesis

Penonton global yang suka video geografi dan infrastruktur mau menonton penjelasan 10 sampai 15 menit tentang kenapa Indonesia dan tetangganya bekerja seperti sekarang, dari kreator yang tinggal di Indonesia, membaca sumber berbahasa Indonesia, dan merekam footage sendiri.

## Kenapa track ini

Skor niche 79. "why indonesia" punya 11 video di atas 10 ribu view dalam 90 hari, tertinggi dari kata kunci non-tech yang dicek. Outlier datang dari channel sangat kecil (The Odd Decision 943 subscriber: 506 ribu view; TheLanguageMap 5,5 ribu: 222 ribu) dan hampir semuanya dibuat orang luar Indonesia.

## Pilar konten

1. Keputusan infrastruktur: ibu kota baru, kereta cepat, MRT, KRL bekas Jepang
2. Geografi yang membentuk negara: pulau, gunung api, kepadatan Jawa
3. Warisan sejarah yang masih terasa: bahasa, setir kiri, batas negara
4. Perbandingan antarnegara Asia Tenggara dengan data

## Tidak akan dibahas

- Politik berjalan: pemilu, krisis politik terkini, tokoh yang masih aktif
- Agama sebagai perdebatan (hanya sebagai fakta sejarah dan demografi)
- Konflik separatis yang masih berjalan
- Gambar AI fotorealistis untuk tempat atau orang nyata

## KPI

| Tahap | Metrik | Target |
| --- | --- | --- |
| Validasi | lihat `validasi/rencana.md` | |
| Aktif (90 hari) | Long-form average percentage viewed; subscriber per 1.000 view | ditetapkan setelah validasi |

## Jadwal konten (disetujui kreator 2026-11-26)

| Tanggal | Konten atau tugas | Status bahan |
| --- | --- | --- |
| 2026-11-26 | 001 kereta Tokyo: 1 long-form + 2 Shorts | tayang |
| 2026-11-28 | cek awal analitik 001 | |
| 2026-12-01 | 002 GTA 6: long-form | riset selesai |
| 2026-12-02 | 002 Short: "1 jam vs 9 jam" | |
| 2026-12-03 | 002 Short: "HP lebih cepat dari WiFi rumah"; analitik lengkap 001 | |
| 2026-12-08 | analitik lengkap long-form 002 | |
| 2026-12-10 | ~~Short C1: kenapa Indonesia setir kiri~~ ditunda (keputusan 2026-12-04); cek data 7 hari 005 | draf di branch T02-006 |
| 2026-12-14 | ~~Short C2: 700 bahasa, satu bahasa resmi~~ ditunda (keputusan 2026-12-04); diganti Shorts pilar 1 | |
| 2026-12-27 | batas akhir tayang uji V2 | |
| 2027-01-03 | penilaian V2 | |
| 2027-01-05 | 003 Jawa: long-form + 2 Shorts | naskah di siklus/003-why-half-lives-on-one-island, belum disetujui |

Catatan: 002 tayang sebelum jendela V2 (2026-12-07) dan menggantikan judul Jawa; ini penyimpangan isi dan jadwal, `validasi/rencana.md` dan ambang tidak diubah. Cadangan bila uji gaya mulus belum lolos pada 2026-11-29: usulan agent memakai gaya 3D yang sekarang (keputusan kreator saat itu).

## Siklus

| Siklus | Topik | Status | Tanggal tayang | Catatan |
| --- | --- | --- | --- | --- |
| 001-jakarta-refused-tokyo-trains | Jakarta Just Refused Tokyo's Old Trains. Here's Why | tayang | 2026-11-26 | uji-V2, variasi A; tayang di semua platform (YouTube, Facebook, TikTok: master + 2 Shorts; Instagram: 2 Shorts), unggah manual; tanpa QA anti-slop manual |
| 002-gta6-download-9-hours | GTA 6: Singapore Is Already Playing. Indonesia Has 8 Hours Left. | tayang | 2026-11-27 | uji-V2, variasi B; master 8:47 + 2 Shorts + thumbnail dirender 2026-11-26; QA otomatis lulus, QA manual belum; master dan 2 Shorts tayang di YouTube (01.00, 03.00, 06.30 WIB), dicatat dari platform; platform lain belum tercatat; 05-qa.md tidak ada |
| 003-why-half-lives-on-one-island | Why Half of Indonesia Lives on One Island | tayang | 2026-11-29 | uji-V2, variasi B; master 8:12 + 2 Shorts + thumbnail dirender 2026-11-26; QA manual belum; master dan 2 Shorts terjadwal di YouTube 28 Nov 01.00, 03.00, 06.30 WIB (dicatat dari platform); 05-qa.md tidak ada |
| 004-karhutla-who-lit-the-match | Indonesia Is Burning. Who Lit the Match? | tayang | 2026-11-30 | di luar V2; permintaan kreator; topik sensitif, wajib cek fakta sebelum publish; 05-qa.md LULUS atas keputusan kreator 2026-11-27 tanpa pemeriksaan |
| 005-who-pays-for-new-trains | Indonesia Rejected Japan's Old Trains. Who Pays for the New Ones? (judul kerja) | tayang | 2026-12-03 | di luar V2; brief versi 2 disetujui; naskah revisi 2 disetujui 2026-11-30; angka Rp193 miliar dipakai dengan dua sumber |
| 007-bullet-train-half-price | China Builds Bullet Trains for Half the Price. Why Couldn't Indonesia? | visual | | di luar V2; long-form 1 dari 3 pilar 1; 03-visual.json v2 lulus gate 2026-12-08; riset fakta diperbaiki dari PDF World Bank (patokan US$17-21 jt tanpa lahan, kereta, bunga; pembanding total-ke-total ~2x); brief ditulis 2026-12-08 |

Status: `riset`, `brief`, `naskah`, `produksi`, `qa`, `siap-publish`, `tayang`, `dianalisis`.

## Keputusan

| Tanggal | Keputusan | Alasan (data) | Sumber |
| --- | --- | --- | --- |
| 2026-11-24 | Dipilih untuk validasi | Skor niche 81/79 di analisa non-tech; kreator memilih U2-A + U1-A | analisa-niche-nontech.md |
| 2026-11-24 | V1 LULUS (5/5) | 10 video relevan >10K dalam 90 hari; 4 channel <10K subs dengan outlier (The Odd Decision 945 subs: 507K; Rules of the Land 519 subs: 194K); 15 ide dengan bukti milik kreator; ~6,2 jam/minggu | validasi/rencana.md |
| 2026-11-24 | Rencana V2 disetujui dan dikunci | Kreator memilih opsi 1: paket dan periode sama dengan T01 supaya perbandingan adil | validasi/rencana.md |
| 2026-11-26 | Sudut siklus 003 (Jawa): A (Why Half of Indonesia Lives on One Island) + hitungan transmigrasi (B) sebagai babak tengah | Pola judul terbukti (hoser 3,58 jt untuk Maldives); data SUPAS 2025 belum dipakai channel luar; celah transmigrasi 9,2 juta vs +95 juta | siklus/002-why-half-lives-on-one-island/01-riset-viral.md |
| 2026-11-24 | Sudut siklus 001: A (Jakarta Just Refused Tokyo's Old Trains) | Behind Asia sudah membuat sudut B (302K); A memakai babak pembatalan impor 5 Nov 2026 yang belum ada versi Inggrisnya | siklus/001-jakarta-refused-tokyo-trains/01-riset-viral.md |
| 2026-11-26 | Naskah versi gaya cerita + R3 dipakai untuk produksi ulang, dengan visual 3D berkedalaman | Kreator memerintahkan produksi baru dengan gaya baru dan bergaya 3D seperti contoh video (dianggap persetujuan naskah); instalasi three.js disetujui | sesi 2026-11-26 |
| 2026-11-26 | Sudut siklus 002: A (GTA 6 Takes 1 Hour to Download in Singapore. In Indonesia, 9.), mengisi slot long-form B V2 | Momen rilis GTA VI 2026-11-19; celah: tidak ada video Inggris yang menjelaskan kenapa fixed broadband Indonesia (51,40 Mbps) kalah dari selulernya (66,34 Mbps); topik infrastruktur, risiko kebijakan rendah | siklus/002-gta6-download-9-hours/01-riset-viral.md |
| 2026-11-26 | 002 (GTA) dikerjakan penuh lebih dulu dengan target tayang 2026-12-01; Jawa jadi siklus 003 setelah penilaian V2 | Mengejar hype GTA VI (rilis 2026-11-19 menurut riset); paket uji V2 tetap 2 long-form + 6 Shorts | sesi 2026-11-26 |
| 2026-11-28 | Cara hitung V2 untuk video yang tayang sebelum 2026-12-07: semua video bertanda uji-V2 dihitung, termasuk yang tayang lebih awal; video di luar V2 tidak dihitung; ambang dan aturan keputusan tetap, `validasi/rencana.md` tidak diubah | Ditetapkan sebelum penilaian 2027-01-03, setelah sebagian angka awal (24 sampai 72 jam) sudah terlihat; penyimpangan periode tayang disebut saat penilaian | sesi 2026-11-28, disetujui kreator |
| 2026-11-30 | Siklus 005 dibuka dengan sudut "Who Pays for Indonesia's Bet on New Trains?"; menurut dokumen kreator siklus 004 ditahan | Komentar dan retensi video 001; dokumen induk 005 (tanggal keputusan di dokumen: 2026-11-29) | siklus/005-who-pays-for-new-trains/00-dokumen-induk.md |
| 2026-11-30 | Siklus 004 dibiarkan tayang sesuai jadwal 2-4 Des; menggantikan catatan "ditahan" di dokumen 005 | Pilihan kreator setelah diberi tahu jadwal masih aktif; temuan s25 dan s30 di 004/05-cek-fakta.md tidak diperbaiki | sesi 2026-11-30 |

| 2026-11-30 | Siklus 005 diperkuat ke akuntabilitas lewat temuan audit BPK; korupsi, kickback, dan motif politik tidak dipakai | Kreator meminta sudut korupsi dan motif politik; tidak ditemukan bukti untuk pengadaan KRL (C22), temuan audit ada (C36-C40) | siklus/005-who-pays-for-new-trains/02-brief.md |

| 2026-11-30 | Brief 005 versi 2 disetujui; judul kerja yang disarankan di brief dipakai sampai naskah dikunci | Persetujuan kreator | siklus/005-who-pays-for-new-trains/02-brief.md |
| 2026-12-04 | Fokus 3 long-form berikutnya hanya pilar 1 (infrastruktur dan transportasi Indonesia); Shorts mengikuti topik yang sama; Short C1 setir kiri (branch T02-006) dan C2 bahasa ditunda; data 7 hari 005 dipakai memilih sudut long-form pertama; siklus baru memakai nomor 007 karena 006 sudah dipakai draf di branch | 5 long-form dengan 4 topik dalam 8 hari; 002 sampai 004 CTR 1,6 sampai 2,4% vs 001 5,2%; penilaian feedback luar di learnings.md | Kreator memilih opsi 1, sesi 2026-12-04 |
| 2026-12-08 | Siklus 007: topik Whoosh, judul A "China Builds Bullet Trains for a Third of the Price. Why Couldn't Indonesia?"; dipakai hanya bila riset fakta membenarkan rasio biaya per km sekitar 1:3, bila tidak judul diganti lewat gate | Long-form hidup dari beranda (91-98%); topik kereta satu-satunya di atas 1.000 impresi; retensi 005 runtuh di bab aliran dana; permintaan Whoosh 90 hari (The Odd Decision 656K, Tempo 252K) dan momen restrukturisasi Desember 2026 | Kreator memilih judul A, analitik/2026-12-08.md |
| 2026-12-08 | Judul siklus 007 diganti ke A1 "China Builds Bullet Trains for Half the Price. Why Couldn't Indonesia?"; folder menjadi 007-bullet-train-half-price | Riset fakta: Whoosh ~US$51 jt/km vs patokan China US$17-21 jt/km (harga 2014), 2,4-3,0x nominal dan 1,9-2,3x setelah inflasi; "a third" tidak memenuhi syarat keputusan sebelumnya | Kreator memilih A1, siklus/007-bullet-train-half-price/01-riset-viral.md |
| 2026-12-08 | Naskah 007 versi 2 disetujui (48 scene, ~7-7,5 menit); narasi terkunci, lanjut arah visual | Perpanjangan lewat contoh dan analogi tanpa konsep baru; anti-slop teks EN 39, ID 38 | Kreator menyetujui, siklus/007-bullet-train-half-price/03-naskah.md |


## Log

Di [LOG.md](LOG.md): tambahkan satu baris di akhirnya. Tidak perlu dibaca saat boot.

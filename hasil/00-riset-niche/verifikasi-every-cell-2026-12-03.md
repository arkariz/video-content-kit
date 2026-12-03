# Verifikasi riset eksternal: Every Cell in Your Body

Tanggal: 2026-12-03. Bahan: `rencana-lengkap.md` dan `riset-pasar.md` (disusun kreator di ChatGPT, tersimpan di luar repo). Angka diperiksa lewat YouTube Data API pada tanggal ini, kecuali disebut lain.

Status: **diputuskan 2026-12-03.** Kreator memilih A untuk P2 sampai P7 dan C untuk P1. Lanjutannya di `tracks/T07-every-cell/`. Cek V1 awal di bawah digantikan oleh `tracks/T07-every-cell/validasi/rencana.md` (cek awal hanya mengambil video 4 sampai 20 menit).

## 1. Verifikasi angka riset pasar

Kesimpulan: angka yang dicek **cocok**. Selisihnya wajar karena snapshot lebih lama.

| Item | Riset | API 2026-12-03 | Catatan |
| --- | --- | --- | --- |
| Kurzgesagt, Immune System Explained I | 54,7 jt | 54,69 jt (2014-07-01) | cocok |
| Kurzgesagt, Why Are You Alive | 12,11 jt | 12,16 jt | cocok |
| Nucleus, Cell Structure | 35,36 jt | 35,59 jt | cocok |
| Nucleus, Cell Transport | 1,61 jt | 1,63 jt | cocok |
| Amoeba, Mitosis (2016) | 15,36 jt | 15,45 jt | cocok |
| Amoeba, DNA Replication | 11,15 jt | 11,44 jt | cocok |
| Amoeba, Cellular Respiration | 7,93 jt | 8,28 jt | cocok |
| Amoeba, Mitosis (2026) | 412,9 rb | 634,6 rb | angka riset lebih lama |
| Amoeba, Meiosis (2026) | 159,4 rb | 359,5 rb | angka riset lebih lama |
| Science ABC, Immune System | 3,39 jt | 3,42 jt | cocok |
| Journey to the Microcosmos, Tardigrades dan Stentors | 2,5 jt dan 2,6 jt | 2,56 jt dan 2,63 jt | cocok |
| Demystifying, Rabies | 343,5 rb | 362,9 rb (tayang 2026-11-13) | cocok |
| Subscriber: Nucleus, Kurzgesagt, Amoeba, Science ABC, Microcosmos, Demystifying | 6,9 jt; 25,8 jt; 3 jt; 546 rb; 927 rb; 82,6 rb | 6,91 jt; 25,8 jt; 3 jt; 546 rb; 927 rb; 84,9 rb | cocok |

Tidak dicek: 30 video Amoeba satu per satu, rincian tiap video Microcosmos, dan frekuensi unggah Demystifying.

### Kelemahan kesimpulan

1. Hampir semua bukti permintaan adalah **lifetime views video lama dari channel besar**. Itu tidak menjawab apakah channel baru bisa mendapat penonton sekarang.
2. Skor permintaan (9,5/10 dan seterusnya) adalah penilaian, bukan ukuran. Dokumennya sendiri mengakui ini.
3. Pilot 2 memakai judul **"Why Are You Alive?"**, sama dengan judul video Kurzgesagt. Alur pilot 1 (bakteri masuk lewat luka) juga sangat dekat dengan "The Immune System Explained I". Judul dan susunan perlu dibuat sendiri.
4. Data kanker Kurzgesagt yang disebut tidak konsisten ternyata bisa diambil: Peto's Paradox 27,5 jt; Your Body Killed Cancer 10,5 jt.

### Cek V1 sistem (awal, belum lengkap)

Lima kata kunci, tayang 90 hari, video 4 sampai 20 menit, 50 hasil teratas menurut view.

| Kata kunci | Video di atas 10 rb view |
| --- | --- |
| red blood cells explained | 9 dari 50 |
| immune system animation | 7 dari 50 |
| how your cells work | 4 dari 46 |
| cancer cells explained animation | 2 dari 45 |
| mitochondria ATP explained | 0 dari 50 |

- **Permintaan nyata:** terpenuhi secara angka (22 hasil, syarat 5), tetapi sebagian hasil di luar sudut ini (Hindi, tes darah, terapi lampu merah).
- **Channel kecil bisa menang:** **belum terbukti**. Hanya 4 video di atas 10 rb dari channel di bawah 10 rb subscriber, dan tidak satu pun dokumenter biologi sel (skenario sekolah, zombie, daftar kekurangan vitamin, tes darah berbahasa Hindi).
- Permintaan baru untuk topik energi sel (calon pilot 2) lemah di sampel ini.
- Batas cek: satu halaman hasil per kata kunci, video di atas 20 menit tidak ikut, median channel tidak dihitung.

## 2. Koreksi fakta

| Di dokumen | Masalah | Perbaikan |
| --- | --- | --- |
| Contoh hook "kuat" di spesifikasi 2.1: "Most cells in your body carry a nucleus. But the cells responsible for delivering oxygen have thrown theirs away." | **Salah menurut jumlah sel.** Sekitar 90% sel manusia tidak berinti, terutama sel darah merah dan trombosit (Sender, Fuchs, Milo 2016, [PLOS Biology](https://pmc.ncbi.nlm.nih.gov/articles/4991899); dicek lewat ringkasan pencarian, teks penuh belum dibuka) | Balik hook-nya: "Most of the cells in your body have no nucleus." Klaim ini wajib masuk tabel riset sebelum dipakai |

Dokumen spesifikasi belum diaudit klaim per klaim. Itu terjadi di tahap riset fakta tiap siklus.

## 3. Pemetaan spesifikasi ke sistem

### Sudah tersedia, tidak perlu dibangun

| Spesifikasi ChatGPT | Padanan di kit |
| --- | --- |
| Repo baru `every-cell-in-your-body/` dengan apps, packages, scripts | Track baru di repo ini, mesin Remotion bersama |
| Dossier riset, claim registry, source registry (YAML) | Tabel klaim `C01…` di `01-riset-viral.md` |
| `episode.yaml`, `script.yaml`, `scenes.yaml` | `02-brief.md`, `03-script.json`, `03-visual.json`, `04-shots.tsx` |
| Scene registry bertipe tetap (hook, anatomy, mechanism) | Komponen per shot, satu kalimat satu gambar |
| Style bible baru | `produksi/STYLE.md` ditambah palet dan pemeran per track |
| Sinkron narasi, musik, efek | TTS, caption per kata, `04-audio.json` |
| Validasi sebelum dan sesudah render | `build-visual --check`, QA G1 sampai G7, `05-qa.md` |
| Aturan metafora dan akurasi visual | `treatment` literal, simplified, metaphor dengan `claims` |

Instruksi "Claude Code handoff" di bagian 11 dan 16 dokumen tidak dijalankan: tugas ini verifikasi dan penyesuaian.

### Disesuaikan langsung (aturan kit berlaku)

| Spesifikasi | Menjadi |
| --- | --- |
| 4 tingkat keyakinan klaim | 3 status. Emerging dan hypothesis menjadi `belum`: dilunakkan atau dibuang |
| 5 gate manusia | Gate kit: naskah, still, QA `LULUS`, publish dengan SETUJU |
| Struktur 7 babak | Boleh sebagai kerangka brief; `gaya-cerita.md` tetap wajib |
| "Jangan menetapkan benchmark CTR/retention kaku" | Kit mewajibkan ambang dikunci sebelum konten uji pertama tayang |
| Aturan tanpa antropomorfisme | Cocok: wajah dilarang saat mekanisme dijelaskan secara literal |

### Celah mesin yang nyata

1. Short 2D masih memotong bagian tengah 16:9; spesifikasi minta komposisi vertikal sendiri. Adegan 3D sudah direka ulang untuk vertikal.
2. Belum ada aset sel, organel, atau molekul. Setiap sel L1 harus digambar dan lolos still. Di benchmark s01 itu butuh beberapa putaran.
3. Belum ada gate peninjau ilmiah manusia terpisah.

## 4. Kendala portfolio

- `batas_track_validasi` 2 sudah penuh (T01, T02). Kapasitas 11,5 dari 12 jam per minggu.
- Periode V2 terkunci T01 dan T02: 2026-12-07 sampai 2026-12-27.
- Niche beda berarti channel baru. Upload-Post sudah 2 profil; channel baru memakai alat rilis (`scripts/rilis`).
- Profil kreator (Flutter, fintech) tidak memberi keunggulan biologi. Syarat V1 "10 ide dengan bukti milik kreator" kemungkinan gagal, kecuali kreator mengecualikannya. Keputusan 2026-11-27 menghapus syarat bukti di layar, tetapi baris V1 itu masih ada di `instruksi/02`.
- Topik kesehatan dengan suara AI termasuk kategori yang diawasi (`aturan-platform.md`, kebijakan inauthentic content). Biologi dasar lebih aman daripada kanker dan penyakit.
- `learnings-global.md`: maksimal 8 konsep baru per video panjang, satu pendalaman teknis. Pilot respirasi sel (glikolisis, Krebs, rantai elektron, gradien proton, ATP synthase) melewatinya.

## 5. Pilihan untuk kreator

### P1. Kapan track masuk
- **A (disarankan):** buat `T07` berstatus `usulan` sekarang, selesaikan V1 tanpa produksi, naikkan ke `validasi` setelah penilaian V2 T01 dan T02 (sesudah 2026-12-27).
- **B:** jeda T01 atau T02 sekarang. Paket uji V2 track itu rusak.
- **C:** naikkan batas track dan kapasitas. Perlu sekitar 6 jam per minggu tambahan atau lebih (perkiraan agent).

### P2. Mesin dan repo
- **A (disarankan):** pakai kit ini; spesifikasi ChatGPT menjadi bahan hipotesis, brief, dan palet track.
- **B:** pakai kit, ditambah registry aset sel berulang dan Short 2D yang dikomposisi vertikal, dikerjakan di sesi mesin terpisah.
- **C:** bangun repo dan mesin baru sesuai spesifikasi. Menduplikasi yang sudah ada dan menunda video pertama.

### P3. Durasi dan frekuensi
- **A (disarankan):** master 8 sampai 10 menit; paket V2 standar (6 Shorts dan 2 long-form dalam 3 minggu).
- **B:** 10 sampai 14 menit, 2 video per bulan (ChatGPT). Sekitar 1,5 kali shot yang harus digambar, dan paket V2 harus diubah sebelum dikunci.
- **C:** mulai Shorts saja untuk menguji niche dengan biaya aset kecil, long-form menyusul. Metrik long-form tidak teruji.

### P4. Pilot pertama
- **A (disarankan):** sel darah merah tanpa inti (hook paradoks, konsep sedikit, risiko kebijakan rendah, permintaan 90 hari tertinggi di sampel), lalu imun melawan bakteri.
- **B:** imun melawan bakteri dulu (permintaan lifetime terbesar, aset paling banyak, paling dekat dengan video Kurzgesagt).
- **C:** urutan ChatGPT: imun, energi sel, kanker.

### P5. Bahasa
- **A (disarankan):** master Inggris, audio Indonesia (default kit).
- **B:** Inggris saja (ChatGPT). Hemat waktu per siklus.

### P6. Peninjauan ilmiah
- **A (disarankan):** tabel klaim dengan sumber primer atau buku ajar, ditambah pemeriksaan visual terhadap klaim; kreator menyetujui. Risiko: tidak ada ahli biologi, kesalahan halus bisa lolos.
- **B:** tambah gate wajib peninjau berlatar biologi sebelum publish. Perlu orangnya.

### P7. Syarat V1 "bukti milik kreator"
- **A (disarankan):** diganti untuk track ini dengan "10 ide yang punya sudut visual atau mekanisme yang belum digambar pesaing", ditulis di rencana validasi sebelum dikunci.
- **B:** dipertahankan. V1 hampir pasti gagal dan track tidak lanjut.

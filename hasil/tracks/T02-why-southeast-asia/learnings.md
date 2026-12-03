# Learnings: T02

Diisi oleh langkah analitik dan hasil validasi track ini. Setiap siklus baru di track ini wajib membaca file ini. Tulis pelajaran sebagai aturan yang bisa diuji, dengan bukti (siklus + angka). Pelajaran yang juga terbukti di track lain dinaikkan ke `hasil/learnings-global.md` saat review portfolio.

## Hook yang bertahan

## Hook yang gagal

## Topik dan sudut yang mendatangkan view

## Titik penonton keluar (retensi)

## Judul dan thumbnail

## Per platform

## Aturan yang sedang diuji

- Shorts: jawaban atas janji hook mulai di kalimat kedua (paling lambat detik 6), konteks menyusul. Bukti awal, 1 video (001 A1, 2026-11-26): retensi 100% di detik 4,7 turun ke 43% di detik 15 saat narasi membahas penolakan dan harga; setelah jawaban mulai, turun hanya 43% ke 22% dalam 35 detik. Viewed 57,4%, rata-rata tonton 0:27 dari 0:51. Uji pada 2 Short berikutnya. Pembanding: Short 003 B1 (jawaban mulai detik 16,9) dan B2 (jawaban "kenapa" detik 24,7) ditayangkan tanpa diubah (keputusan kreator 2026-11-27); bandingkan retensi detik 15 dan viewed vs swiped.
  - Tambahan 2026-11-28 (001 A2, bukan Short uji): rata-rata ditonton 61,5% vs A1 43,5%; retensi sekitar detik 15 kira-kira 68% vs 43%. Penyebab belum bisa dipisahkan (topik, durasi 44 vs 51 detik, pembuka narasi).
  - Tambahan 2026-11-28 (Studio): tetap menonton A1 57,9%, A2 35,8%, 002 B1 31,4%. A2 menahan yang tetap menonton tetapi banyak dilewati di awal; narasinya mulai di tengah cerita ("Parliament's committee agreed"), hook hanya di judul. Dugaan, 1 video: kalimat pertama Short harus berdiri sendiri.

### Long-form: 90 detik pertama (2026-11-28, dari 001, 1 video, sekitar 2 hari)

**Bukti:** retensi 91,4% di awal, 62,96% di 0:30, 39,51% di 1:34, lalu hampir datar sampai 34,57% di 7:28. CTR 5,41% dari 2.844 impresi, rata-rata ditonton 36,32%. Rincian di `analitik/studio-2026-11-28-001-longform.md`. Dugaan penyebab: di 0:21 sampai 1:41 empat pihak disebut berderet, lalu tahun dan harga beruntun sebelum alasan utama dijelaskan. Belum terbukti.

Uji pada long-form T02 berikutnya yang naskahnya belum dikunci. Aturan ini melengkapi `learnings-global.md` ("Fondasi dulu"), bukan menggantikannya: pemain, tahap, dan analogi tetap hadir dalam 60 sampai 90 detik.

1. Sebelum memperkenalkan pihak, tunjukkan konfliknya dengan satu perbandingan angka paling mencolok, supaya jelas mengapa ini masalah.
2. Tanpa absen pemain berderet. Tiap pihak dikenalkan lewat keinginan atau tindakannya dalam konflik itu.
3. Dalam 90 detik pertama, hanya angka dan tahun yang dibutuhkan untuk memahami konflik; rincian lain pindah ke bab sesudahnya (tanpa menambah konsep).

**Dipertahankan:** rantai sebab-akibat yang menghubungkan fakta teknis atau sejarah dengan dampaknya hari ini (001 bagian tengah, misalnya lebar rel 1.067 mm dan listrik 1.500 V DC), sesuai `gaya-cerita.md`.

**Interaksi:** komentar pertama berisi satu pertanyaan terbuka tentang topik, lalu disematkan (bidang `komentar` di `06-teks-rilis.json`; pin manual). Penutup narasi tetap sesuai `gaya-cerita.md`: membingkai ulang plus satu ajakan ke video berikutnya, tanpa pertanyaan atau ajakan tambahan dan tanpa "like, comment, subscribe". 001: 0 komentar, komentar di rencana rilisnya kosong.

**Cara mengukur:** retensi di 0:30 (001: 62,96%) dan 1:34 (001: 39,51%), rata-rata ditonton, dan jumlah komentar. Dinaikkan ke `learnings-global.md` hanya bila terbukti di track lain atau diminta kreator.

### Saringan topik (uji, disetujui kreator 2026-11-29)

**Sumber:** [bedah Basically Primitive](../../00-riset-niche/2026-11-29-basically-primitive/analisis.md). Di channel itu topik "diri" bermedian 45 ribu view (29 video) vs 12 ribu (49 video). Tag manual setelah hasil terlihat, satu channel, korelasi. **Belum ada bukti dari track ini.**

1. Sebelum tayang, tulis di `02-brief.md`: `saringan topik: memenuhi` atau `tidak`, dengan alasan satu kalimat. Syaratnya ada di `backlog.md`.
2. Video yang sudah tayang tidak ditandai mundur.
3. Bandingkan setelah minimal 5 video per kelompok, long-form dan Shorts terpisah. Bila salah satu kelompok kurang dari 5, belum disimpulkan.

**Cara mengukur:** CTR long-form dan tetap menonton (Shorts), median per kelompok, pada umur tayang yang sama (7 hari). Paket V2 dan ambang di `validasi/rencana.md` tidak berubah.
  - Data 7 hari 001 (2026-12-03, `analitik/retensi-001-2026-12-03.md`): 64,9% di 0:30, 42,1% di 1:34; penurunan tajam di detik 6, 12, 18, 24, 29, termasuk saat "Four players run this story". Mendukung dugaan, masih 1 video; ini angka dasar pembanding.
  - Data 2026-12-03 (Studio): 003 B1 27,3% dan B2 27,8% tetap menonton. Keduanya Short pembanding yang jawabannya baru mulai detik 16,9 dan 24,7; Short 001 dan 002 36,5 sampai 58,0%. Searah dengan aturan uji, tetapi topik dan tanggal tayang ikut berbeda, dan belum ada Short yang memakai aturan ini.

# Learnings global (lintas track)

Hanya berisi pelajaran yang terbukti di minimal 2 track berbeda, misalnya pola hook, durasi, gaya thumbnail, atau jam tayang. Pelajaran yang baru terbukti di satu track tetap disimpan di `tracks/<ID>/learnings.md`. Review portfolio yang memindahkan pelajaran ke sini.

## Arahan kreator, berlaku semua track (belum terbukti dengan data)

Bagian ini pengecualian atas syarat "terbukti di 2 track": dimasukkan atas permintaan kreator, dan dinilai ulang pada review portfolio setelah ada data penonton. **Baca sebelum menulis brief dan naskah siklus apa pun.**

### Jangan terlalu padat; perlihatkan, jelaskan fondasinya (2026-11-25, dari T01 siklus 001)

Penilaian kreator atas hasil jadi: isi terlalu kompleks, penjelasan hampir hanya lewat audio dan caption, gambaran visual yang mudah dimengerti kurang, dan teori dasar tidak dijelaskan cukup. Bukti terukur ada di `tracks/T01-plumbing-of-money/learnings.md`.

1. **Fondasi dicicil, bukan diblok** (direvisi 2026-12-05, lihat "Aturan uji: detik 20 sampai 60 long-form"): pemain, tahap, dan analogi sehari-hari tetap dikenalkan di 2 sampai 3 menit pertama, tetapi satu per satu tepat saat cerita membutuhkannya, di dalam aksi. Short: kalimat awal.
2. **Anggaran konsep:** maksimal 8 istilah atau konsep baru per video panjang dan 3 per Short, tidak lebih dari satu per 45 detik.
3. **Definisikan saat pertama muncul** dengan bahasa awam, contoh, dan gambar. Yang tidak sempat didefinisikan dibuang.
4. **Perlihatkan prosesnya:** setiap shot memperlihatkan benda bergerak atau berubah; tanpa papan teks.
5. **Satu peta yang tetap** (alur, peta wilayah, atau garis waktu) muncul berulang dengan posisi saat ini disorot.
6. **Satu pendalaman teknis per video.**
7. **Penjelasan dibawa gambar dan label pada benda** dengan bahasa awam; bubble hanya untuk sikap atau lelucon.
8. **Jangan menambah konsep demi durasi.** Tambah contoh atau ulangi lewat analogi; bila tetap kurang, kreator yang memutuskan.

**Gaya wajib:** ilustrasi gerak penjelas R3 (`instruksi/referensi/gaya-visual.md`, sejak 2026-11-26). Poin 4 dan 5 dipenuhi lewat `shots` (satu kalimat satu gambar, wajib ada `motion`) dan `anchor`.

Referensi gaya dari kreator (latar kaya, banyak aset, banyak gerakan): `produksi/REFERENSI-GAYA.md`.

Uji sebelum publish: bisakah orang awam menjelaskan ulang inti video setelah sekali menonton?

Aturan ini belum dicek otomatis oleh QA dan belum ada komponen visual baru untuk poin 4 dan 5, jadi dipenuhi lewat naskah dan spec adegan, lalu diperiksa manual.

### Lebih mulus, tanpa garis kaku: jangan terlihat seperti kartun balok (2026-11-26, dari T02 siklus 001 versi 3D)

Penilaian kreator atas render 3D: hasilnya **masih terlihat kartun, dengan garis kaku yang tegas, dan tidak mulus**. Arah untuk video berikutnya: tampilan dan gerak yang mulus seperti video Kurzgesagt (In a Nutshell). Yang ditiru tetap hanya teknik; tokoh, aset, huruf, warna merek, dan susunan adegannya tidak disalin. Kedalaman 3D tetap dipertahankan.

Terjemahan ke produksi sekarang ada di `produksi/STYLE.md` (bagian 2.2 dan 11) dan `produksi/PIPELINE.md` bagian "Mesin R3" (gerak dengan awalan dan susulan). Persetujuan gayanya lewat 3 sampai 5 still dan satu klip 10 sampai 20 detik (prototipe `produksi/contoh-r3/P01-tetes-air/`), berlaku juga dalam mode `otomatis`. T02 siklus 001 versi 3D tidak dijadikan acuan gaya.

### Gaya cerita wajib (2026-11-26)

Semua naskah memakai `instruksi/referensi/gaya-cerita.md` sebagai acuan utama dan mencentang checklist ceritanya. Sumber: teknik dari 3 transkrip (Kurzgesagt x2, OverSimplified) yang dipilih kreator. Dinilai ulang di review portfolio setelah analitik T01-002.

### Aturan uji: Short menjawab janjinya sejak awal (2026-11-27, dari T02 siklus 001)

Dimasukkan atas permintaan kreator sebagai **aturan uji**, belum terbukti: buktinya baru satu video di satu track. Berlaku saat menulis dan memotong Short yang belum diproduksi; Short yang sudah jadi (termasuk T02 siklus 003) tidak diubah.

1. Kalimat pertama bisa dipahami tanpa konteks: tidak diawali "So" atau "Then", dan tidak menyebut orang, benda, atau pihak yang belum dikenalkan di Short itu.
2. Jawaban atas janji hook atau judul mulai di kalimat kedua, paling lambat detik 6. Konteks menyusul.

**Bukti awal:** T02 001 Short A1 (data 2026-11-25 sampai 11-26, 1 video): retensi sekitar 100% di detik 4,7, turun ke 43% di detik 15 saat narasi membahas konteks, lalu 43% ke 22% dalam 35 detik setelah jawaban mulai. Viewed vs swiped 57,4%; rata-rata tonton 0:27 dari 0:51. Rincian di `tracks/T02-why-southeast-asia/analitik/`. Poin 1 belum punya data retensi pembanding.

**Cara mengukur:** retensi detik 15 (A1: 43%) dan viewed vs swiped (A1: 57,4%), dicatat per track di `learnings.md`. Dinilai pada review portfolio setelah data dari minimal 2 Short berikutnya dan satu track lain; bila tidak didukung, dicabut.

### Aturan uji: detik pertama Short adalah prioritas (2026-12-03)

Dimasukkan atas persetujuan kreator sebagai **aturan uji**, belum terbukti: kedua track menunjukkan masalah yang sama, belum ada bukti bahwa aturan ini obatnya. Berlaku untuk Short yang belum diproduksi.

1. Di brief dan penilaian still, gambar dan kalimat pada detik pertama Short diprioritaskan: dikerjakan dan dinilai lebih dulu.
2. Gambar pertama memperlihatkan subjek hook yang sudah bergerak dan terbaca di layar HP.

Melengkapi, bukan menggantikan, aturan "Short menjawab janjinya sejak awal".

**Data awal (sementara, 2026-12-03, bukan penilaian V2):** median Short uji-V2, tetap menonton T01 38,0% (2 Short, `viewed vs swiped` dari API) dan T02 44,1% (6 Short); rata-rata ditonton 45,0% dan 55,0%. Ambang lulus 65% dan 70%. Sumber: `analitik/2026-12-03.md` di kedua track. Topik, durasi, dan tanggal tayang berbeda-beda.

**Cara mengukur:** tetap menonton per Short pada umur tayang 7 hari, dicatat di `learnings.md` track bersama apa yang tampil di detik pertama. Dinilai di review portfolio setelah minimal 2 Short yang memakai aturan ini per track; bila tidak didukung, dicabut.

### Aturan uji: detik 20 sampai 60 long-form (2026-12-05)

Diminta kreator ("retensi selalu turun tajam setelah 30 detik pertama"). **Aturan uji**, belum terbukti: buktinya baru satu long-form dengan sampel cukup.

**Bukti:** T02 001 (3.431 view): retensi 95% di detik 5, 70% di detik 21, 60% di detik 32, 50% di detik 48, lalu landai (47% di detik 59, 40% di detik 103). Penurunan tercuram (detik 20 sampai 45) jatuh tepat di s03: daftar empat pemain dan peta jalan "We'll cover why…" selama 24 detik. T02 002 (106 view, sampel kecil) turun dari 85% ke 35% di detik 9 sampai 44, saat s02 sampai s03 berisi angka berlapis lalu analogi air. Pembacaan pembuka semua naskah (T01 001-005, T02 001-005, T07 001-002) menunjukkan pola yang sama di detik 20 sampai 45:
- peta jalan atau janji isi: "By the end, you'll know", "We'll cover", "This video follows each one", "Here is the route we will follow";
- daftar pemain: "Four players run this story", "Meet the players", "Three players matter too";
- blok definisi dan analogi sebelum ada ketegangan baru: "That code is called a cryptogram", "That control center is called the nucleus…", "Speed is counted in megabits", "Think of the internet as water";
- jawaban hook dibuka penuh terlalu cepat sehingga tidak ada lagi yang ditunggu: T02 003 s04 "The short answer is under your feet" (detik 20), T01 002 s03 seluruh pembagian biaya (detik 14 sampai 27).

Penyebab yang ikut andil: aturan lama "fondasi dulu dalam 60 sampai 90 detik pertama" diterjemahkan menjadi satu blok penjelasan tepat setelah hook.

**Aturan (berlaku untuk naskah long-form yang belum diproduksi):**
1. Detik 0 sampai 60 tanpa peta jalan, daftar pemain, atau kalimat "in this video / by the end / we'll". Pemain dikenalkan saat ia pertama kali bertindak.
2. Hook membuka satu pertanyaan. Sebelum detik 30 beri jawaban sebagian yang **memunculkan pertanyaan kedua yang lebih tajam**; jangan menutup pertanyaan utama sebelum menit 2.
3. Di detik 20 sampai 60 setiap scene maksimal sekitar 10 detik dan menambah satu hal baru: kejadian, angka yang mengejutkan, atau pertanyaan. Definisi masuk sebagai anak kalimat di dalam kejadian, bukan scene sendiri.
4. Analogi besar boleh muncul di menit pertama hanya bila dipakai langsung untuk menjelaskan kejadian yang sedang terjadi, bukan sebagai pengantar.
5. Sesudah hook, langsung masuk ke kejadian yang dijanjikan judul (bukan ke latar).

**Cara mengukur:** retensi absolut di detik 30 dan 60 serta kemiringan detik 20 sampai 60 dari CSV retensi YouTube, dibandingkan dengan T02 001 (60% dan 47%). Pertama diuji di T07 siklus 003. Dinilai di review portfolio setelah minimal 2 long-form yang memakai aturan ini dari 2 track; bila tidak membaik, dicabut.

### Efek suara ElevenLabs di semua konten (2026-11-27)

Permintaan kreator: setiap video memakai efek suara berkualitas dari ElevenLabs, mulai T01 siklus 005. Cara pakai dan pustaka bersama: `produksi/PIPELINE.md` bagian "Suara". Siklus baru tidak siap render tanpa `04-audio.json` berisi cues.

### Musik latar bervariasi (2026-11-27)

Permintaan kreator: tiap konten punya musik latar sendiri, dan scene tertentu punya musik mood sendiri. Cara: `produksi/PIPELINE.md` bagian "Suara".

### Bukti kreator di layar tidak lagi disyaratkan (2026-11-27)

Keputusan kreator: syarat bukti nyata kreator di layar dihapus untuk semua konten. Dicabut dari QA, skill anti-slop, instruksi, dan `check_kit.py`.

## Format dan struktur

## Hook dan judul

## Produksi (suara, visual, caption)

## Distribusi per platform

## Yang tidak berlaku lintas track

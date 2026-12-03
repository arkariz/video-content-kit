# Rencana validasi: T07

**Dikunci: 2026-12-03 (disetujui kreator). Paket, variasi, tanggal, ambang, dan aturan keputusan di file ini tidak boleh diubah lagi.**

Ditulis: 2026-12-03 · V1 dinilai 2026-12-03.

## Hipotesis yang diuji

Penonton umum berbahasa Inggris yang penasaran soal tubuhnya mau menonton dokumenter animasi 8 sampai 10 menit (dan Shorts) yang mengikuti satu jenis sel memecahkan satu masalah, karena mekanismenya digambar bergerak dan setiap klaim bersumber.

## Tahap V1: validasi riset (tanpa publish)

Data: YouTube Data API, 2026-12-03. Outlier 90 hari: `outlier-youtube-2026-12-03.md` (14 kata kunci, minimal 10 ribu view).

| Pertanyaan | Bukti yang dibutuhkan | Hasil | Lulus? |
| --- | --- | --- | --- |
| Ada permintaan nyata? | Minimal 5 video 90 hari terakhir di atas 10 ribu view | 183 kandidat di atas 10 ribu view (termasuk Shorts, bahasa lain, dan hasil di luar sudut) | Lulus |
| Channel kecil bisa menang? | Minimal 2 outlier dari channel di bawah 10 ribu subscriber | Relevan: [Walking protein: kinesin](https://www.youtube.com/watch?v=Crdxon_Mmy0) (Animiotics, 7,0 rb subs, 1,67 jt, 0:34); [What if a white blood cell found you?](https://www.youtube.com/watch?v=myhTTn00D-0) (6,2 rb, 142 rb, 1:27); [The White Tip of a Pimple](https://www.youtube.com/watch?v=ch076SZQXzw) (324, 85 rb, 2:14); long-form: [Where Mitochondria Came From](https://www.youtube.com/watch?v=W4q8KgGCvNk) (3,9 rb, 59 rb, 23:06) dan [Inside a Living Cell at Real Scale and Speed](https://www.youtube.com/watch?v=oswXygwZ3WQ) (3,9 rb, 52 rb, 17:37) | Lulus |
| Ide punya sudut visual yang belum digambar pesaing? (pengganti "bukti milik kreator", keputusan P7) | Minimal 10 ide; di 10 hasil pencarian teratas tidak ada video 100 ribu view atau lebih dengan sudut yang sama | 10 ide ditandai di `backlog.md` dari 22 pencarian | Lulus, tipis (lihat catatan) |
| Bisa diproduksi rutin? | Estimasi jam per video sesuai kapasitas | Perkiraan agent: long-form 8 sampai 10 menit 8 jam (riset 2,5; naskah 2; still dan produksi 3; QA dan publish 0,5), Short 0,75 jam. Paket V2 = 20,5 jam dalam 3 minggu, sekitar 7 jam per minggu. Kapasitas 19 | Lulus, belum terukur |
| Risiko kebijakan aman? | Bukan topik sensitif dengan suara AI | Biologi dasar, tanpa nasihat medis dan tanpa persona pakar. Tema tubuh berdekatan dengan kesehatan ([Tubefilter](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/)) | Lulus, bersyarat pada "Tidak akan dibahas" di TRACK.md |

**Hasil V1: LULUS** (5 dari 5), dengan catatan.

Catatan V1:
- Definisi operasional baris ketiga (ambang 100 ribu view, 10 hasil teratas) ditetapkan agent **saat menilai**, setelah sebagian data terlihat. Penilaian "sudut sama" dilakukan dari judul, bukan dengan menonton video.
- Sudut pilot "sel darah merah membuang inti" sudah dipakai banyak Short 2026 (9 dari 10 hasil teratas), semuanya di bawah 400 view. Judul itu saja tidak membedakan; long-form harus membawa cerita lebih jauh (akibat tanpa inti, umur sekitar 120 hari, akhir di limpa; semua masih harus jadi klaim bersumber).
- Banyak outlier kecil berupa Shorts, sebagian kemungkinan konten AI massal (`belum terverifikasi`).

## Tahap V2: validasi pasar

- **Channel:** channel YouTube baru "Every Cell in Your Body" (dibuat kreator; ketersediaan nama dan handle belum dipastikan). Penilaian hanya dari YouTube.
- **Paket uji:** 6 Shorts + 2 long-form dalam 3 minggu, master Inggris + audio Indonesia.
- **Variasi yang sengaja diuji:**

| Variasi | Sub-sudut | Konten | Hook |
| --- | --- | --- | --- |
| A | Sel yang aneh | Long-form: sel darah merah tanpa inti. Shorts: 2 potongan | Paradoks tentang "kamu" |
| B | Satu kejadian pertahanan | Long-form: bakteri masuk lewat luka kecil dan yang dilakukan neutrofil. Shorts: 2 potongan | Kejadian ("You just got a splinter") |
| C | Satu fakta, satu gambar | 2 Shorts berdiri sendiri (trombosit pecahan sel; lensa mata tanpa inti) | Tebakan dipatahkan |

- **Tanggal mulai / selesai:** konten pertama 2026-12-28, terakhir paling lambat 2027-01-17, dinilai 2027-01-24. Persiapan 7 sampai 27 Des (channel, palet, aset sel), tidak bertabrakan tayang dengan periode V2 T01 dan T02.
- **Data minimal sebelum dinilai:** setiap konten tayang minimal 7 hari. Total view Shorts di bawah 3.000 = data kurang, diperpanjang 1 minggu (maksimal sekali).

| Metrik (median paket uji) | Lulus | Gagal | Sumber data |
| --- | --- | --- | --- |
| Shorts: viewed vs swiped away | 65% atau lebih | di bawah 50% | YouTube Studio |
| Shorts: average percentage viewed | 70% atau lebih | di bawah 50% | YouTube Studio |
| Long-form: impressions CTR | 3% atau lebih | di bawah 2% | YouTube Studio |
| Long-form: average percentage viewed | 30% atau lebih | di bawah 20% | YouTube Studio |
| Sinyal kualitatif: komentar bertanya lanjutan atau share | minimal 3 | 0 | Komentar, dashboard |
| Waktu kreator per konten | long-form 8 jam atau kurang, Short 0,75 atau kurang | long-form di atas 12 jam atau Short di atas 1,1 jam | Catatan kreator |

Variasi pemenang: median viewed vs swiped (Shorts) dan average percentage viewed (long-form) per variasi.

## Aturan keputusan

- **Lulus** (minimal 4 dari 6 metrik lulus, tanpa zona gagal): track `aktif`.
- **Gagal** (2 metrik atau lebih di zona gagal): `drop` atau pivot sudut.
- **Di tengah:** perpanjang 1 sprint dengan perubahan spesifik, atau pivot.

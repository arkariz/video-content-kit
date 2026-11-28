# Opsi A/B judul dan thumbnail master: T01 siklus 005 (QRIS)

Dibuat 2026-11-28 atas permintaan kreator: 3 pasangan untuk A/B test, gaya baru (acuan `produksi/acuan-visual/`, teknik saja). **Disetujui kreator 2026-11-28: A, B, dan C untuk A/B test. Pemasangan di YouTube dilakukan kreator; belum ada yang diubah di platform atau di `06-rilis.json` saat catatan ini ditulis.**

Gambar: `produksi/render/T01/005/thumbnail-v2/`. Render ulang: `node hasil/tracks/T01-plumbing-of-money/siklus/005-qris-one-sticker/thumbnail-v2/render.mjs`.

## Tiga pasangan

| Paket | Judul | Thumbnail | Hipotesis yang diuji | Dijawab di | Skor lint |
| --- | --- | --- | --- | --- | --- |
| **A (kontrol)** | Indonesia's QRIS: One Sticker, 72 Million Users | `Thumbnail-A.png` "EVERY APP?!" | skala dan mekanisme | s02, s04-s15 | 100 |
| B | QRIS: Why This Rp50,000 Sale Costs the Shop Nothing | `Thumbnail-B.png` "ZERO FEE?!" | uang: siapa membayar | s16-s23 | 100 |
| C | QRIS in Bali: Thai Baht In, Rupiah Out | `Thumbnail-C.png` "NO US DOLLARS" | lintas negara | s33-s40 | 98 |

Skor dari `title.py` (saran, bukan gate). Judul A sama dengan judul yang sekarang.

Terjemahan judul (Indonesia): A "QRIS Indonesia: Satu Stiker, 72 Juta Pengguna" · B "QRIS: Kenapa Penjualan Rp50.000 Ini Tidak Memotong Uang Toko" · C "QRIS di Bali: Masuk Baht Thailand, Keluar Rupiah"

Tiap pasangan diuji utuh (judul dan thumbnail bersama), jadi hasilnya menunjukkan sudut yang menang, bukan apakah judul atau gambarnya yang berpengaruh. C baru dijawab di bagian akhir video, sehingga retensinya perlu diperhatikan.

## Putaran gambar
| Putaran | Masalah yang terlihat | Penyebab | Perbaikan | Hasil |
| --- | --- | --- | --- | --- |
| 1 (`putaran-1/`) | A: stiker terpotong bawah, daun menutupi "WARUNG MI" | skala dan posisi stiker, daun kanan terlalu besar | stiker naik dan diperkecil, daun digeser | utuh |
| 1 | C: simbol dolar hilang, stiker terpotong, ponsel kena judul | `Cross` sebesar koin, posisi terlalu ke tepi | "$" besar dengan satu coretan, ponsel dan stiker digeser | dolar terbaca (putaran 3) |
| 1 | B: tidak ada masalah yang mengganggu | | | dipakai |

Dicek pada lebar 240 px: teks ketiga thumbnail terbaca. Penilaian oleh agent.

## Batas klaim
- 72 juta pengguna: 71,91 juta per Oktober 2026 (C09), dibulatkan.
- "ZERO FEE?!" dan "Costs the Shop Nothing": MDR 0% sampai Rp100.000 untuk usaha non-mikro dan sampai Rp500.000 untuk mikro sejak 1 Oktober 2026 (C12). Berlaku untuk penjualan Rp50.000 ini, bukan semua transaksi.
- "EVERY APP?!": berlaku untuk aplikasi penyedia QRIS di Indonesia; aplikasi asing hanya dari negara yang tersambung (s32-s34).
- "NO US DOLLARS": pembayaran QRIS antarnegara diselesaikan dalam mata uang lokal (C16, disederhanakan).
- Stiker, pemeran, mangkuk, dan koin adalah ilustrasi orisinal; pola QR tidak bisa dipindai.

## Memakai A/B test
Di YouTube Studio, pakai "Test & compare" pada video master bila tersedia, lalu masukkan ketiga pasangan. Fitur ini tidak berlaku untuk Facebook; di sana pakai paket A.

- [ ] Ketiga pasangan dipasang di Test & compare (YouTube)

## Contoh thumbnail dengan maskot (2026-11-28)
`Thumbnail-Peli.png` (`node .../thumbnail-v2/render.mjs tP`): gambar paket A dengan Peli. Contoh diterima kreator 2026-11-28; belum dipilih sebagai pengganti. Paket A/B/C yang disetujui tidak diubah.

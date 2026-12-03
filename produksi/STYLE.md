# Visual Style Bible (semua track)

Sumber kebenaran untuk **tampilan**: identitas visual, bentuk dan rendering, hierarki detail, material, warna, cahaya, kedalaman, lingkungan, komposisi, tipografi, palet dan pemeran per track. Dokumen lain hanya menautkan ke sini.

**Bila berbeda dengan `03-visual.json`:** arah visual scene memilih di dalam aturan dokumen ini, dan hanya nilai yang di sini disebut default (misalnya arah cahaya kunci) yang boleh diganti per scene. Selain itu dokumen ini yang berlaku: perbaiki spesifikasi scene, atau minta keputusan kreator. Bentuk dan perilaku faktual tetap dikunci klaim riset (`claims`).

- Cara menulis spesifikasi scene dan pola komposisi (untuk penulis): `instruksi/referensi/gaya-visual.md`.
- Cara menggerakkan dan merender (kamera, gerak, transisi, cahaya, 2D/2.5D/3D di Remotion): `produksi/PIPELINE.md` bagian "Mesin R3".
- Analisis video referensi dan palet terukurnya: `produksi/REFERENSI-GAYA.md` (bahan belajar, bukan palet track).

Arah: ilustrasi gerak penjelas (R3), terinspirasi teknik bercerita visual Kurzgesagt. **Yang ditiru hanya teknik** (lapisan kedalaman, metafora yang digambar harfiah, kamera sinematik, koreografi benda). Tokoh, aset, ilustrasi, huruf, warna merek, musik, dan susunan adegan mereka tidak disalin; tokoh dari kartun lain juga tidak.

## 1. Identitas

Gaya ini adalah ilustrasi vektor penjelas dengan **rendering datar bertingkat**. Ciri-cirinya:
- bentuk datar berlapis yang dirancang satu per satu;
- siluet yang unik dan warna jenuh yang terkurasi;
- kedalaman dibangun lewat geseran warna dan susunan lapisan;
- dunia ilustrasi yang hidup.

Setiap gambar harus **menjelaskan sesuatu**. Lingkungan juga ikut menjelaskan: tempat, skala, dan sebab-akibat.

Analisis teknik dari referensi ada di `produksi/REFERENSI-GAYA.md` (resep T1 sampai T13). Standar di dokumen ini adalah turunannya.

Empat sifat yang dijaga di semua track:
1. **Kredibel secara struktur.** Subjek nyata (sel, mesin, kota, uang) digambar dengan bagian-bagian yang benar dan proporsi yang masuk akal, lalu distilisasi. Penyederhanaan tidak boleh mengubah mekanisme (`gaya-visual.md` bagian 4).
2. **Dirancang, bukan dirakit.** Subjek utama adalah satu ilustrasi utuh dengan siluet, proporsi, bagian, dan material yang disengaja. Ia bukan tumpukan lingkaran, kotak, dan silinder.
3. **Lembut tapi tegas.** Sudut membulat dan tanpa garis tinta hitam. Batas bentuk tetap tegas karena dibentuk oleh beda nada datar, bukan oleh blur atau gradien.
4. **Terbaca dalam sedetik.** Satu fokus per frame. Fokus selalu menjadi bagian paling jenuh dan paling kontras.

Hindari:
- **Jebakan primitif:** gedung dari `rect`, awan atau pohon dari satu elips, tangki dari kotak membulat, detail dari pola acak yang berulang.
- **Gaya clip-art:** gradien lembut dan blur di semua benda, satu kilap generik, bayangan sama untuk semua material.
- Ikon datar ala slide dan papan teks.
- Efek tebal: bloom, lens flare, glitch.

## 2. Bentuk dan rendering

### 2.1 Bahasa bentuk
- **Organik:** makhluk hidup, cairan, alam, emosi.
  - Kurva kontinu dan asimetris dengan ketidakteraturan terkendali.
  - Benda lunak bergugus (pohon, awan, busa, semak) dibentuk dari **gugus lobus**: lingkaran beda ukuran yang menyatu dalam satu isian.
- **Geometris berkarakter:** buatan manusia.
  - Kerangka dibuat dari path dengan proporsi khas tipe bendanya (atap pelana bertumpuk, kubah, menara air, tangki silinder dengan cincin dan tangga, pipa bersambung flensa).
  - Sudut membulat, tapi siluetnya harus langsung dikenali sebagai benda itu.
- **Campuran:** kendaraan dan perangkat. Kerangka geometris dengan detail organik.
- **Uji siluet:** isi bentuk dengan satu warna gelap. Subjek harus tetap dikenali, dan harus berbeda dari subjek lain di frame.
- Primitif murni (lingkaran, kotak membulat) hanya boleh untuk tingkat L3 (bagian 2.3) dan diagram.

### 2.2 Rendering datar bertingkat (wajib untuk L1 dan L2)
| Lapisan | Aturan |
| --- | --- |
| Nada dasar | Isian datar, warna lokal material |
| Bayangan bentuk | Bentuk sabit di sisi jauh dari cahaya: nada dasar digeser ke warna bayangan scene (bukan sekadar lebih gelap); tepi tegas mengikuti bentuk |
| Inti bayangan | Bentuk lebih kecil dan lebih gelap di dalam bayangan, untuk benda bervolume besar |
| Highlight bentuk | Sabit sempit di sisi dekat cahaya, nada dasar digeser ke warna cahaya kunci |
| Highlight garis | Garis terang tipis berujung bulat, sejajar tepi dalam, sering terputus (T2) |
| Kilap | Titik atau sabit putih hanya untuk material mengilap (air, kaca, logam poles, mata) |
| Garis dalam | Kontur atau lipatan di dalam bentuk dengan nada isian ±, ujung bulat; **tidak ada garis luar hitam** |
| Bayangan jatuh/kontak | Bentuk datar gelap ber-opasitas di bawah benda yang menyentuh permukaan, mengikuti bentuk alas; benda tidak boleh tampak mengapung |

- **Gradien** hanya untuk langit, latar jauh, glow, cairan dalam, dan pemudaran atmosfer. Gradien tidak boleh menjadi pengganti shading benda.
- **Blur** hanya untuk lapisan latar depan ekstrem dan latar sangat jauh (bagian 4).
- Arah cahaya sama untuk semua benda di satu scene.

### 2.3 Hierarki detail
| Tingkat | Untuk | Detail | Rendering |
| --- | --- | --- | --- |
| **L1: subjek utama** | benda yang sedang dijelaskan (tetes, sel, mesin, gedung kunci) | Siluet dirancang khusus. Bagian dalam yang relevan terlihat. Detail permukaan T3. Semua lapisan 2.2. | Path tulisan tangan (aset), bukan rakitan primitif |
| **L2: pendukung** | benda yang berinteraksi atau menjelaskan konteks (pipa di sekitar tangki, bakteri di sekitar sel, mobil dan pohon) | Siluet khas tipenya, 3 nada, satu highlight garis | Komponen reusable dengan variasi parameter |
| **L3: latar dan atmosfer** | gedung jauh, partikel, bukit, awan jauh | Siluet 1 sampai 2 nada, tanpa detail kecil | Primitif dan path sederhana boleh; warna digeser ke langit |

- Detail dipusatkan di tempat yang membantu pemahaman, tidak ditambahkan acak demi tampak rumit.
- Rasio kepadatan detail L1 : L2 : L3 kira-kira 3 : 2 : 1.
- Ukuran minimum subjek L1:
  - 16:9: sekitar 12% tinggi frame saat sedang dijelaskan.
  - 9:16: sekitar 18%.

### 2.4 Sistem material
Setiap permukaan L1 dan L2 diberi satu material. Material menentukan nada, highlight, tepi, transparansi, dan tekstur.

| Material | Nada | Highlight | Tepi | Transparansi | Detail permukaan |
| --- | --- | --- | --- | --- | --- |
| Matte (cat, plastik, kulit buah) | 3 | sabit lebar lembut, tanpa kilap | tegas | opak | sedikit atau tidak ada |
| Glossy (logam poles, plastik keras) | 3–4 | sabit sempit + kilap titik + garis T2 | tegas | opak | tanpa |
| Translucent (gel, sitoplasma, daun tipis) | 3 | sabit + rim terang | rim lebih terang dari badan | 0,6–0,85; isi dalam terlihat samar | partikel dalam |
| Cairan / air | 3–4 nada cyan, sabit bawah lebih gelap | sabit putih besar + titik kilap + garis T2 putus | meniskus: tepi sedikit lebih gelap, lalu rim terang | 0,7–0,9; latar tembus sedikit | riak berupa garis pendek putih, pantulan berupa pita siluet dua nada yang melengkung mengikuti badan |
| Kaca | warna latar +terang | garis T2 tebal satu sisi + sabit putih besar + kilau 4 sudut | garis terang | 0,25–0,5 | tanpa |
| Jaringan organik | 3 nada hangat | sabit lembut | tidak rata, bergelombang | opak / translucent | bintik dan kapsul T3 |
| Membran biologis | 2 nada berlapis | garis T2 di sisi luar | ganda (dua garis sejajar) | translucent | butir atau ekor lipid berulang dengan variasi |
| Logam (baja, besi) | 3–4 nada dingin | pita highlight memanjang searah bentuk | tegas; flensa, baut, sambungan sebagai detail L1/L2 | opak | goresan atau karat hanya bila relevan |
| Beton / batu | 3 nada netral hangat atau dingin | sabit lebar matte | sedikit tidak rata | opak | bintik halus T3 dan retak sebagai garis dalam |
| Kain | 3 | sabit lembut mengikuti lipatan | lipatan sebagai garis dalam | opak | jahitan bila relevan |
| Tanah | 3 nada cokelat-jingga | sabit pada gundukan | bergelombang | opak | kerikil sebagai T3, akar sebagai garis dalam |
| Vegetasi | 3–4 nada hijau, geser ke kuning di sisi cahaya | sabit di lobus atas | gugus lobus | opak | urat daun sebagai garis dalam (L1 saja) |
| Atmosfer (kabut, uap, awan) | 2 nada | tepi atas lebih terang | gugus lobus lembut | 0,3–0,7 | tanpa |

### 2.5 Konsistensi antar-scene
- Subjek yang sama memakai komponen aset yang sama di semua scene: satu fungsi gambar, dengan parameter untuk keadaannya.
- Proporsi antar-subjek dicatat sekali di `03-visual.json` (`subjects[].scale_ref`, `proportions`) dan dipakai di semua scene.
- Perubahan keadaan ditunjukkan pada benda yang sama (warna, ekspresi, bentuk), bukan dengan mengganti benda.

## 3. Sistem warna

### 3.1 Struktur palet
Setiap track punya palet sendiri (bagian 8), dan setiap scene punya palet turunan di `03-visual.json`. Strukturnya sama:

| Peran | Fungsi | Jumlah |
| --- | --- | --- |
| Latar | Langit atau ruang; sering gelap (indigo, ungu tua, biru malam) agar warna lain menyala | 2 sampai 3 nilai |
| Primer | Warna identitas, dipakai pada subjek utama atau jangkar | 1 sampai 2 keluarga (masing-masing 3 sampai 4 nada) |
| Sekunder | Lingkungan dan subjek pendukung, analog dengan primer | 2 sampai 3 keluarga |
| Aksen | Komplementer hangat (oranye, kuning, merah muda) untuk fokus, cahaya, label | 1 |
| Semantik | Hidup/berhasil, mati/gagal, bahaya, netral (3.2) | 4 |
| Cahaya | Warna cahaya kunci, warna bayangan, warna rim | 3 |

- **Keluarga nada:** setiap warna dipakai sebagai keluarga 3 sampai 4 nada (bayangan inti, bayangan, dasar, highlight) yang digeser hue-nya, bukan hanya lightness. Contoh: bayangan biru bergeser ke ungu, highlight hijau bergeser ke kuning.
- **Saturasi tinggi dan terkurasi.** Hindari abu-abu netral kusam. Netral pun diberi warna, misalnya abu-biru atau abu-ungu.

### 3.2 Warna bermakna (bukan pemetaan kaku)
- Hangat dan terang untuk hidup, aktif, atau berhasil. Dingin, pudar, atau kelabu untuk mati, pasif, gagal, atau ditolak. Perubahan keadaan ditunjukkan sebagai perubahan warna pada benda yang sama.
- Makna warna ditetapkan per video di `03-visual.json` (`palette.meaning`) dan dipakai konsisten sepanjang video itu.
- Warna yang punya makna nyata dipertahankan: air bersih biru-cyan, darah merah, daun hijau. Warna semantik tidak boleh melawan warna nyata subjek.

### 3.3 Kontras dan keterbacaan
- **Hierarki nilai (keputusan kreator 2026-12-03, dari video acuan):** adegan boleh kaya dan ramai, asalkan nilainya bertingkat: latar depan hampir hitam, sumber cahaya hampir putih, subjek di nilai tengah-terang dengan saturasi tertinggi, lingkungan di antaranya. Jangan semua tepi bernilai tengah.
- **Palet per adegan:** setiap scene memilih satu keluarga analog (misalnya sore jingga-merah muda, malam biru-indigo, sumsum merah-ungu-emas) dari palet track; pergantian bab boleh berganti keluarga. Hindari satu campuran warna yang sama di setiap frame video.
- Subjek utama adalah yang **paling jenuh dan paling kontras** di frame. Kontras lightness-nya terhadap latar di sekitarnya minimal sekitar 25 poin.
- Teks label: kontras minimal 4,5:1 terhadap isian pilnya.
- Satu aksen komplementer per frame, kecuali saat membandingkan dua pihak.
- Uji dalam skala abu-abu sebelum dikunci. Fokus harus tetap terbaca, dan tiap lapisan kedalaman harus punya rentang nilai yang terpisah.

## 4. Cahaya, kedalaman, dan lingkungan

### 4.1 Model cahaya
| Unsur | Aturan |
| --- | --- |
| Ambient | Warna latar mewarnai semua bayangan. Bayangan memakai hue latar, bukan hitam. |
| Kunci | Satu arah per scene (default kiri atas). Menentukan sisi highlight dan bayangan semua benda. |
| Isi (fill) | Bayangan tidak pernah hitam pekat; nilai terendah dibatasi agar bentuk tetap terbaca |
| Rim | Garis T2 berwarna sumber cahaya atau warna langit di tepi yang membelakangi cahaya. Memisahkan subjek dari latar gelap. |
| Bayangan kontak dan jatuh | Wajib bila benda menyentuh permukaan. Datar, gelap, ber-opasitas, mengikuti alas. |
| Oklusi | Lipatan, sudut dalam, dan bagian yang tertutup diberi nada bayangan inti |
| Sumber cahaya nyata | Lampu, matahari, inti aktif: glow radial lembut + kilau 4 sudut; benda di dekatnya mendapat rim berwarna sumber. Adegan pembuka bab sebaiknya punya satu sumber cahaya **besar** (`SinarBesar`, boleh keluar bingkai) yang menjadi titik paling terang frame |
| Suasana | Hangat (senja, matahari): cahaya kuning-oranye, bayangan ungu. Dingin (malam, dalam tubuh, laut): cahaya cyan, bayangan biru tua-ungu. |

### 4.2 Lapisan kedalaman
| Lapisan | Isi | Perlakuan |
| --- | --- | --- |
| 1. Latar | Langit, ruang, dinding jauh | Gradien boleh, tanpa detail, bergerak paling lambat |
| 2. Lingkungan jauh | Siluet kota, bukit, hutan | L3, 1 sampai 2 nada, warna digeser **40 sampai 70%** ke warna langit |
| 3. Lingkungan tengah | Struktur tempat (gedung dekat, dinding pembuluh, jalan) | L2, 3 nada, warna digeser **10 sampai 30%** ke langit |
| 4. Subjek | Benda utama dan pendukung yang berinteraksi | L1/L2, rendering penuh, tidak digeser |
| 5. Latar depan | Daun, batu, awan, dinding sel, benda yang lewat dekat kamera | Besar, hampir hitam, sebagian keluar bingkai, di 2 sampai 3 tepi (`Bingkai`). Boleh kabur ringan (blur 5 sampai 9) karena sangat dekat kamera. |
| 6. Atmosfer | Partikel, hujan, kabut, kilau | Tipis, tidak menutupi subjek |

- **Perspektif udara** dibuat dengan menggeser warna ke langit, bukan dengan blur. Pengecualian (keputusan kreator 2026-12-03, melonggarkan aturan P01b "kedalaman dari geser warna, bukan blur"): kabur boleh dipakai untuk lapisan latar depan, atau untuk seluruh bidang yang sengaja tidak fokus saat label tajam di atasnya. Kabur tidak dipakai pada subjek L1. Makin jauh, makin kecil, makin sedikit detail, dan makin dekat ke warna langit.
- **Tumpang tindih** wajib di setiap frame.
- **Parallax:** kecepatan geser tiap lapisan sebanding dengan kedekatannya ke kamera (angka di PIPELINE.md).
- **Transisi skala:** lapisan subjek pada skala lama menjadi latar pada skala baru.

### 4.3 Desain lingkungan
- **Lingkungan adalah dunia yang dirancang**, bukan latar berulang:
  - Satu tengara (landmark) yang dikenali per tempat, misalnya menara air atau jembatan.
  - Tipe benda yang bervariasi: minimal 3 tipe bangunan dengan siluet berbeda di kota, bukan satu kotak yang diulang.
  - Detail permukaan di lapisan tengah: atap, tangki di atap, balkon, papan tanpa teks, pohon gugus lobus, lampu jalan.
- **Lingkungan ikut menjelaskan:** tempat menyatakan skala dan konteks proses. Di adegan hujan kota, misalnya, terlihat talang, atap, dan saluran sebagai petunjuk ke mana air akan pergi.
- **Dunia yang hidup:** di setiap lapisan ada 1 sampai 3 kejadian kecil (burung, kendaraan, lampu menyala, uap), dengan gerak sekunder kecil yang tidak mencuri fokus.
- Irama, bukan acak: jarak dan tinggi benda berulang dengan variasi terencana (pola besar-kecil-sedang), bukan sebaran `R()` murni.

## 5. Komposisi

- **Satu fokus per frame.** Fokus diletakkan di titik sepertiga, atau di tengah bila subjek simetris atau sedang diperkenalkan.
- **Struktur:** pakai diagonal, horizon melengkung, atau jalur berkelok yang membawa mata ke fokus.
- **Pembingkai:** latar depan gelap di dua atau tiga tepi (`Bingkai`), satu hue dengan palet scene.
- **Subjek kecil di dunia besar** boleh dipakai untuk skala; fokus tetap dijaga lewat nilai, saturasi, cahaya, dan gerak kamera.
- **Ruang negatif** di arah gerak dan arah pandang subjek.
- **Hierarki:** subjek > pendukung > lingkungan tengah > lingkungan jauh > latar, dibangun lewat ukuran, kontras, saturasi, dan detail.
- **Sudut kamera bermakna:**
  - sejajar mata untuk empati;
  - dari atas untuk peta dan sistem;
  - dari bawah untuk skala besar dan ancaman;
  - potongan (cutaway) untuk isi dalam.
- **Zona aman:** label dan benda penting di atas y 860 pada 16:9 (pita caption; master siklus baru tanpa caption terbakar tetap memakai batas ini untuk CC dan Shorts) dan di sepertiga tengah pada 9:16. Tepi 5% kosong dari teks.
- **Vertikal (9:16):** subjek ditumpuk tegak. Jangan memotong tengah 16:9 bila subjek atau label jadi keluar bingkai (cara reframe di PIPELINE.md).

## 6. Adaptasi per jenis subjek

| Jenis | Bentuk | Warna | Gerak | Komposisi | Hindari |
| --- | --- | --- | --- | --- | --- |
| Biologi (sel, organ, organisme) | Organik, struktur dalam terlihat lewat potongan atau membran tembus (material translucent/membran) | Sesuai pewarnaan yang dikenali, distilisasi jenuh, latar cairan gelap | Lunak, berdenyut, deformasi, gerak acak kecil (Brown) | Potongan, perbandingan skala, lingkungan cairan | Sel bulat polos tanpa struktur; semua sel sama; bakteri bola berduri generik |
| Mekanik dan infrastruktur | Geometris, sambungan dan bagian yang benar | Material terbaca (logam, beton, plastik) | Mekanis: berputar, bergeser, katup membuka; awalan dan susulan kecil | Potongan teknis, isometrik, alur | Mesin tanpa logika gerak; pipa yang tidak tersambung |
| Abstrak (ekonomi, hukum, waktu) | Metafora benda konkret, ditandai sebagai metafora | Palet track, warna bermakna | Simbolis tapi tetap fisik (berat, mengalir, menumpuk) | Satu metafora besar sebagai jangkar | Ikon datar; metafora yang menggantikan penjelasan |
| Finansial dan bisnis | Diagram terstruktur, benda uang dan dokumen sebagai aktor | Palet track, aksen untuk arus uang | Arus, penumpukan, pemotongan | Editorial, alur kiri ke kanan, panel perbandingan | Grafik saham generik, uang beterbangan tanpa arah |
| Geografi dan kota | Peta stilisasi, gedung sederhana berlapis | Siang/senja/malam sesuai cerita | Kamera terbang, titik menyala, arus | Peta sebagai jangkar, skala kota → jalan → benda | Peta tanpa orientasi; skala yang melompat tanpa transisi |

## 7. Tipografi

- Huruf: sans geometris tebal (sekarang Avenir Next 700) untuk label, angka, dan judul. Huruf khusus merek lain tidak dipakai.
- Hierarki: angka besar (count) > label pil > legenda > catatan kaki. Ukuran logis (kanvas 1920×1080): angka 72 sampai 140, label 32 sampai 44, legenda 26 sampai 30, catatan kaki 20 sampai 22.
- **Label pil:** isian warna rata dari palet, sudut membulat kecil, teks putih tebal huruf kapital, maksimal 3 kata atau satu angka, segitiga penunjuk ke benda.
- **Caption:** per kalimat, di pita bawah, ditangani komponen `SentenceCaptions` (aturan di `produksi/CONTRACT.md`).
- **Anotasi diagram:** garis penunjuk tipis membulat, warna netral terang; teks rata kiri dekat ujung garis.
- **Angka:** satuan ditulis kecil di samping angka; angka yang dihitung naik memakai lebar digit tetap supaya tidak bergetar.
- Teks tidak pernah menjadi isi utama frame; tanpa papan teks.

## 8. Palet per track

### T01 (uang)
Krem #fff4da, hijau uang #2f8f6b, koin #ffd23f, biru malam #172447, koral #e4572e. Peran: latar krem/biru malam; primer hijau uang; aksen koin; koral untuk pembeli dan biaya.

### T02 (Asia Tenggara)
Krem hangat #fff6dc, senja #f3a15f → #6d3f7a, malam #1c1f4a → #3b1f5e; teal #2c8c86. KRL memakai warna aslinya per jenis (dari klaim riset siklus): KRL baru INKA CLI-225 perak #cfd6df dengan oranye-merah #dc4430 dan penyapu rintangan #f0602c, tanpa kuning; KRL bekas dan ilustrasi lama merah #d83c33 dan kuning #f2b632. Sumber: uji pemeran 2026-11-26; koreksi CLI-225 atas keputusan kreator 2026-12-03 (T02 siklus 005, C45).

### T07 (sel manusia)
Plum dan indigo senja (latar, mis. #2a1240), koral #ff6b6b (sel yang dibahas), toska #3ed6c4, kuning judul #ffe24a, magenta insang #e8488c. Sumber: identitas channel disetujui kreator 2026-12-03 (`hasil/tracks/T07-every-cell/channel/channel.md`).

**Arah video dan thumbnail: dramatis dan sinematik** (keputusan kreator 2026-12-03, acuan R12 sampai R14 dan deskripsi gaya tertulis; resep T21 sampai T28). Sasarannya terasa seperti bingkai dokumenter sains animasi beranggaran besar. Banner dan foto profil tidak diubah. **Untuk video dan thumbnail T07, tabel ini mengalahkan aturan 2.2 hanya soal arah cahaya (menuju sumber pusat).**

| Hal | Aturan |
| --- | --- |
| Perspektif | sudut lebar yang menyelam ke dalam dunia mikro: struktur raksasa di depan, benda sedang di tengah, jalinan rumit di belakang; komposisi diagonal, tabung dan membran melengkung mengantar mata ke satu fokus |
| Cahaya | sumber emas-jingga terang di dekat pusat lingkungan; sorot tiap benda menghadap sumber itu, bayangan ungu, nila, dan biru; hamburan cahaya, tepi menyala, bloom lembut, butir bercahaya |
| Warna | bayangan ungu tua dan biru malam; cahaya pusat jingga dan emas; struktur toska, sian, zamrud; aksen magenta dan koral |
| Rendering | seperti contoh P01b (2.2): nada datar bertingkat dan sabit highlight terisi, peralihan cahaya lembut, **tanpa garis tepi dan tanpa detail yang digambar sebagai garis** (kreator 2026-12-03, mengganti "garis tepi bersih"); tekstur sangat halus; bagian dalam yang dirancang |
| Bentuk | tiap jenis struktur punya siluet, lapisan permukaan, dan isi sendiri; tidak ada bentuk generik yang diulang |
| Hindari | foto realistis, model 3D generik, infografik datar, kartun sederhana (termasuk sel bermata), keramaian berlebihan |
| Keterbacaan biologi | **mengalahkan hiasan** (kreator 2026-12-03): tiap benda di bingkai punya nama dan klaim; adegan tentang sel darah merah selalu memperlihatkan cakram cekungnya; tempat dikenali dari ciri aslinya (tulang berpori gading, pembuluh berdinding sel berisi sel darah, sel panjang bersimpai di limpa). Tabung, jalinan, atau sel hias tanpa arti dibuang. Cek: buat versi berlabel; benda yang tidak bisa diberi label dihapus atau digambar ulang |
| Thumbnail | T24: judul besar di sisi gelap, satu subjek raksasa di depan cahaya pusat. Huruf judul **putih saja, berat sedang, tanpa garis luar, bayangan, atau kemiringan** (`"gaya": "polos"`, keputusan kreator 2026-12-03) |

### Contoh (`produksi/contoh-r3/`)
Contoh di luar track boleh punya palet sendiri, ditulis di `03-visual.json` contoh itu.

Palet track tetap sepanjang track. Perubahan palet adalah keputusan kreator.

## 9. Pemeran

### 9.1 Bahasa bentuk pemeran
1. **Badan satu bentuk dasar** (kacang, bola, kapsul, kotak membulat) yang sekaligus menjadi kepala. Siluet harus terbaca dari bayangannya saja.
2. **Tangan dan kaki seperti selang karet**: garis melengkung tanpa sendi, ujung bulat. Kaki pendek.
3. **Mata titik** dengan satu titik putih kilap; alis pendek hanya bila ekspresi butuh. Mulut sederhana.
4. **Satu aksesori penanda** per tokoh (topi, kumis, dasi, ransel) supaya dikenali dari jauh.
5. **Benda dan lembaga boleh jadi tokoh** (kereta, dokumen, sel) bila ceritanya butuh emosi atau motif (mesin insentif di `gaya-cerita.md`). Subjek ilmiah yang sedang dijelaskan mekanismenya digambar tanpa wajah; wajah hanya ditambahkan di shot yang membahas emosi atau motif, dan ditandai `metaphor` di `03-visual.json`.
6. Ekspresi baku: neutral, happy, sad, shock, tired, angry, smug (2D, `r3/cast`); pustaka `soft` memakai set sendiri (calm, happy, sad, shock, stern, smug, …). Keadaan berubah lewat ekspresi dan warna, bukan bubble.
7. Pemeran adalah warga sehari-hari, bukan kostum etnis atau stereotip.

### 9.2 Pemeran T01 (disetujui bersama naskah 002, 2026-11-26)
Digambar dengan `produksi/remotion/src/r3/soft/kit.tsx` di `04-shots.tsx` siklus.

| id | Peran | Bentuk |
| --- | --- | --- |
| you | pembeli | badan kacang koral, syal biru |
| owner | pemilik toko sepatu | badan bulat toska, celemek |
| bank | bank pembeli | gedung berwajah beratap hijau uang |
| network | jaringan kartu | menara pengawas berlampu sorot, tanpa logo |
| terminal | perusahaan terminal | server berheadset |
| cash | pembayar tunai | badan bulat ungu, topi pet, uang kertas |
| switch | lembaga switch (penerus pesan pembayaran) | stasiun bundar logam biru malam, tiga kumparan kabel tembaga di atap, meja putar berpanah di dalam (disetujui bersama naskah 005, 2026-11-27) |
| yourapp | aplikasi pembayaran pembeli | menara tinggi berbentuk ponsel, fasad layar bercahaya, jarum ukur saldo di atap, pintu tirai toko (005) |
| tourist | turis dari negara mitra | badan kapsul biru muda, topi pantai lebar krem, tas selempang, ponsel kuning (005) |
| centralbank | bank sentral | gedung krem berkubah bertiang, pintu tinggi berbentuk pelat stopkontak, tanpa lambang lembaga nyata (005) |
| peli | **maskot channel**: pemandu yang muncul berulang di video dan thumbnail | pelikan: badan krem, sayap lavender, jambul satu lengkung, paruh panjang berkantong jingga, kelopak setengah turun saat santai; berkostum sesuai topik (disetujui 2026-11-28) |

**Maskot T01 dan T02.** Kode: `r3/cast/Peli.tsx` dan `r3/cast/Enggang.tsx`, diimpor dari `@r3/cast/T01` atau `@r3/cast/T02`. Properti: `t` (gerak), `expr` (nama ekspresi mesin, plus `confused` dan `idea`), `pose` (`idle`, `cheer`, `walk`), `talk` 0..1, `flip`, `hat`, `prop`. Ciri badan tidak diubah per topik; kostum baru ditambahkan sebagai nilai `hat` atau `prop`. Lembar: `hasil/tracks/<ID>/channel/maskot/`.

### 9.3 Pemeran T02
| Tokoh | Peran | Status |
| --- | --- | --- |
| Komo | penumpang sehari-hari, tokoh utama: badan kacang sawo matang, topi bucket teal, ransel merah | usulan, menunggu persetujuan kreator |
| Sepuh | kereta eks-Tokyo yang menua: tampak depan, livery KRL, kumis dan alis putih, karat, tongkat | usulan |
| Pak Aturan | aturan dan pemerintah: selembar dokumen resmi, dasi kupu-kupu, stempel | usulan |
| Cicak | pengamat kecil yang menempel di mana saja | usulan |
| Enggang | **maskot channel** (disetujui 2026-11-28; nama belum ditentukan) | balung merah di atas paruh kuning, badan indigo, dada krem, ekor putih berpita gelap, lingkar mata koral; berkostum sesuai topik. Makna budaya enggang belum diriset: cek sebelum dipakai publik |

Kode: 2D di `produksi/remotion/src/r3/cast/T02.tsx` (Komo, Sepuh, Pak Aturan, Cicak, figuran `Warga`, benda T02 seperti `Gerbong`); 3D di `r3/three/cast/T02.tsx`.

### 9.4 Pemeran T07 (lembar disetujui kreator 2026-12-03)
| id | Peran | Bentuk |
| --- | --- | --- |
| aksolotl | **maskot channel** (nama belum ditentukan): pemandu yang muncul berulang | aksolotl tampak depan: badan merah muda pucat, kepala lebar, tiga pasang insang luar magenta berbulu, mata kecil berjauhan, ekor bersirip |

- Kode: `r3/cast/Aksolotl.tsx`, diimpor dari `@r3/cast/T07`: `Aksolotl` (badan, `(0,0)` = tengah dasar badan), `AksolotlHead` (kepala, pusat), serta `Sel` (sel topik koral) dan `Lensa`.
- Properti: `t` (kedip, napas, insang, ekor), `expr`, `talk` 0..1, `flip`, `prop` (`kaca`, `sel`, `pipet`).
- `expr` memakai nama mesin yang dipetakan ke delapan wajah lembar: `neutral`/`calm`, `happy`, `shock`, `confused`, `smug`/`tired`, `sad`, `stern`/`angry`/`busy`, `idea` (bintang toska; jangan di atas latar toska).
- Belum ada kostum (`hat`), tampak samping, dan pose jalan atau sorak. Menambahnya butuh gambar baru yang disetujui kreator.
- Maskot distilisasi, **tidak dipakai di adegan mekanisme literal**. Ciri badan tidak diubah per topik.
- Lembar: `hasil/tracks/T07-every-cell/channel/maskot/lembar.png`.

## 10. Galeri acuan dan contoh visual

### 10.1 Galeri acuan (target visual yang dipakai agent)
Gambar di `produksi/acuan-visual/` adalah **render kita sendiri** yang menjadi target kualitas. Gambar referensi pihak ketiga tidak disimpan di sini.

Cara memakainya:
- Agent membandingkan setiap still dengan acuan yang paling dekat jenis adegannya, memakai rubrik di `produksi/PIPELINE.md` bagian "Mesin R3" 10.
- Acuan baru ditambahkan hanya setelah kreator menyetujui still-nya.

| File | Jenis adegan | Yang dicontohkan | Status |
| --- | --- | --- | --- |
| `P01b-s01-Master16x9-t2.9.jpg` | subjek L1 di atas lingkungan kota senja | material air (T1, T2, T9, T10), blok kota 3/4, tengara, kedalaman lewat geser warna, cahaya senja | **disetujui kreator 2026-11-26** |
| `P01b-s01-Master16x9-t1.5.jpg` | miskonsepsi dicoret | metafora ditandai: siluet pucat bergaris putus + coretan | disetujui |
| `P01b-s01-closeup-tetes-t2.9.jpg` | close-up subjek L1 | 4 nada datar, sabit putih, rim jingga putus, pantulan siluet kecil | disetujui |
| `P01b-s01-detail-lingkungan-t2.9.jpg` | detail lingkungan L2 | menara air, perabot atap dengan bayangan kontak, balkon, jendela kaca memantulkan langit | disetujui |
| `P01b-s01-Short9x16-t2.9.jpg` | tata letak vertikal | subjek di tengah, label di atas, caption di sepertiga bawah | disetujui |
| `P01b-banding-P01-vs-P01b-s01.jpg` | sebelum dan sesudah | kiri: jebakan primitif (P01); kanan: standar ini | disetujui |

### 10.2 Acuan eksternal dari kreator (lokal, tidak di-commit)

Ada 11 still pihak ketiga yang dikirim kreator pada 2026-11-26 sebagai acuan tingkat kematangan, ditambah 3 pada 2026-12-03 (R12 sampai R14, acuan dramatis T07). Lokasinya `produksi/acuan-visual/eksternal/`.

- **Folder ini diabaikan git (`.gitignore`).** Hak cipta gambar milik pemiliknya dan repo ini tersambung ke GitHub. Agent di mesin lain (cloud, clone baru) tidak punya folder ini. Di sana, pakai resep tertulis `produksi/REFERENSI-GAYA.md` (T1–T13) dan galeri 10.1.
- **Pemakaian:** hanya untuk membandingkan tingkat polesan, kepadatan detail, cara shading, warna, dan kedalaman, sesuai resep T1–T13. **Dilarang** menyalin tokoh, komposisi, bentuk aset, atau palet persisnya, dan dilarang menampilkannya di video atau thumbnail.

| File | Isi | Teknik yang paling terlihat |
| --- | --- | --- |
| `R01-lanskap-prasejarah-air-terjun.webp` | lanskap prasejarah dengan air terjun | T4 gugus lobus, T5 geser warna, T6 pembingkai, T9 air |
| `R02-pembuluh-sel-imun.webp` | pembuluh dan sel imun (tegak) | T1 nada bertingkat, T3 detail konfeti, T10 tembus |
| `R03-koloni-planet-senja.webp` | koloni planet saat senja | T10 kaca/kubah, T12 horizon melengkung |
| `R04-penyelam-bakteri.webp` | penyelam di antara bakteri | T5 blur hanya dekat kamera, T13 garis dalam |
| `R05-membran-lipid.webp` | membran lipid dan molekul air | T3 pola berulang bervariasi, T2 kilap |
| `R06-sel-imun-mengepung.webp` | sel imun mengepung sel terinfeksi | T1, T7 warna jenuh di latar gelap, T10 |
| `R07-kota-di-atas-awan.webp` | kota di atas awan | T11 dunia hidup, T4 bangunan berkarakter, T8 kilau |
| `R08-lapisan-bintang.webp` | lapisan bintang yang dibelah | T3 bintik halus, potongan (P04) |
| `R09-garis-waktu-spiral.webp` | garis waktu spiral dinosaurus | P08 garis waktu, T12 jalur spiral |
| `R10-gua-cahaya.webp` | gua cahaya | T5 lapisan berpita, T13 |
| `R11-observatorium-malam.webp` | observatorium malam | T1, T8 lampu dengan glow |
| `R12-medan-sel-imun-gelap.webp` | medan sel imun di latar hampir hitam | T21, T22 |
| `R13-potongan-sel-raksasa.jpg` | potongan sel raksasa dengan judul | T23 |
| `R14-thumbnail-judul-raksasa.webp` | thumbnail judul raksasa, satu subjek | T24 |

### 10.3 Contoh visual lain

| Yang diperlihatkan | File |
| --- | --- |
| Scene R3 lengkap per kalimat | `produksi/contoh-r3/T02-001-s06/` (render ke `produksi/render/_contoh/`) |
| Prototipe pertama (sebelum standar ini; contoh jebakan primitif) | `produksi/contoh-r3/P01-tetes-air/` |
| Benchmark standar ini (s01 tetes di atas kota) | `produksi/contoh-r3/P01b-s01-benchmark/` (Fase 3.5) |

## 11. Status
- **Fase 3.5 (2026-11-26):** bagian 1 sampai 5 ditulis ulang setelah audit visual P01 (`hasil/review/2026-11-26-audit-visual-P01.md`) dan analisis still referensi dari kreator (`REFERENSI-GAYA.md`). Versi sebelumnya (gradien dua nilai, satu bayangan, satu kilap) terbukti menghasilkan ikon datar.
- **Persetujuan visual:** standar ini diuji di benchmark s01 (`produksi/contoh-r3/P01b-s01-benchmark/`) lewat still dulu, animasi kemudian.
- **Transisi:** garis putih tegas pada iris dan wipe tetap berlaku sampai kreator memutuskan lain.

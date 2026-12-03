# Kunci visual T07 001: catatan putaran

Ini uji arah (kreator 2026-12-03: dramatis dan sinematik, acuan R12 sampai R14, `produksi/STYLE.md` T07). **Bukan gate still**: `04-still.json` dibuat nanti oleh `scripts/pipeline/still.mjs` setelah audio dan 43 scene ada. Penilaian di sini penilaian agent dari JPEG kecil.

## Putaran 1 (thumb A, still s37)

| Masalah | Penyebab | Perbaikan | Hasil |
| --- | --- | --- | --- |
| Judul menutup sebagian mata sel | huruf 150/180 px dan sel terlalu tinggi | huruf diperkecil, sel diturunkan | putaran 2 |
| Leher tidak terbaca; inti tampak seperti bola terpisah | jarak inti hampir sama dengan jumlah dua jari-jari | jarak inti diperbesar, bungkus ditipiskan | putaran 2 |
| Badan sel seperti planet berbintik datar | bintik seragam, sedikit nada | bintik dikurangi, ditambah cahaya dalam, membran ganda, sisi kunci jingga | putaran 2 |
| Dinding limpa seperti dua sosis; sel tampak bisa memutari | dua kolom sempit tanpa sambungan | lapisan dinding tambahan di belakang, pita serat pengikat, tepi tak rata | putaran 2 |
| Cekungan sel menyerupai lubang donat (bertentangan C04) | cincin gelap kontras tinggi | cekungan dilunakkan | putaran 2 |
| Garis laju seperti strip antarmuka; kurung ukuran mengganggu | garis lurus seragam; kurung di atas lidah sel | garis lengkung meruncing; kurung dibuang | putaran 2 |
| Makrofag seperti virus kartun | lengan tipis seragam berujung bola | lengan meruncing, badan sebagian keluar bingkai | putaran 2 |

## Putaran 2 (thumb A, still s37)

Hasil putaran 1: judul tidak lagi menutup mata, leher terbaca, badan sel bervolume, dinding lebih tebal, cekungan tidak lagi seperti donat.

| Masalah | Penyebab | Perbaikan | Hasil |
| --- | --- | --- | --- |
| Makrofag masih terbaca virus yang menyerang | badan kecil utuh dengan lengan lurus menyebar | di thumbnail: besar, sebagian keluar bingkai, dua lengan melengkung menjangkau inti; bawaan lengan lebih bengkok | putaran 3 |
| Pita serat di limpa seperti klem pipa | pita digambar di depan bibir, sejajar dan rapi | pita dipindah ke dinding belakang, bibir depan polos | putaran 3 |
| Serat latar depan seperti tongkat hitam | garis tajam | diburamkan (hanya latar depan ekstrem) | putaran 3 |
| Inti terlontar mepet tepi bawah | sel terlalu rendah | sel dinaikkan sedikit, arah keluar lebih mendatar | putaran 3 |

## Putaran 3 (semua gambar)

Hasil putaran 2: makrofag terbaca sel besar yang menunggu di tepi, dinding limpa terbaca penghalang, judul terbaca pada lebar 320 px.

| Masalah | Penyebab | Perbaikan | Hasil |
| --- | --- | --- | --- |
| Still s14 terbaca planet di ruang angkasa, bukan sumsum | busur konsentris dan sinar tanpa tengara sumsum | versi video: balok tulang spons sebagai tengara, pembuluh sinus, sel muda berinti di tengah jarak; busur dan sinar dikurangi (thumbnail tetap) | putaran 4 |
| Short S1: inti di wilayah yang tertutup antarmuka Shorts | sel terlalu rendah | sel dinaikkan | putaran 4 |

## Putaran 4 (still s14, Short S1, thumb A)

Hasil putaran 3: s14 kini punya tengara (balok tulang), pembuluh sinus, dan sel muda di tengah jarak; inti Short S1 naik.

## Penilaian agent setelah putaran 4 (perkiraan, dari JPEG kecil)

| Gambar | Yang bekerja | Yang masih lemah |
| --- | --- | --- |
| Thumbnail A dan B | satu subjek besar, emosi terbaca, judul terbaca di lebar 320 px | makrofag kiri sebagian tertutup judul dan bisa terbaca tentakel |
| Still s14 | momen pelontaran dramatis, kedalaman tiga tingkat | balok tulang masih agak seperti selang; badan sel tanpa mata terasa polos seperti bola |
| Still s37 dan Short S2 | penghalang dan celah sempit terbaca, cahaya dari balik celah | dinding agak seragam; makrofag latar bersiluet mirip satu sama lain |
| Short S1 | subjek terbaca di layar HP | inti dekat wilayah antarmuka Shorts; cek di HP |

Skor gate (minimum 4) belum diisi: gate still resmi dijalankan setelah audio dan 43 scene ada, dan butuh persetujuan kreator.

## Putaran 5: ditolak kreator, arah diperjelas (2026-12-03)

Kreator menilai putaran 4 **masih belum sesuai** dan menempelkan deskripsi gaya (bingkai dokumenter sains animasi beranggaran besar).

| Masalah terhadap deskripsi | Penyebab di kode | Perbaikan |
| --- | --- | --- |
| Tidak ada sumber cahaya pusat; sel diterangi dari satu arah tetap | `KUNCI` tetap untuk semua benda | cahaya emas-jingga di dekat pusat; arah sorot tiap benda dihitung menuju sumber itu |
| Terasa ruang angkasa kosong, bukan dunia mikro yang dijelajahi | sedikit struktur, busur konsentris | depan raksasa, tengah, dan latar berjalin; tabung bercabang dan membran menyilang diagonal menuju fokus |
| Bentuk kartun sederhana dan berulang (sel bermata, bola polos) | satu bentuk bulat dipakai ulang | mata dibuang; tiap jenis struktur punya siluet, lapisan membran, dan isi sendiri |
| Bidang datar, kurang peralihan warna dan bloom | isian datar bertingkat saja | gradien melukis, garis tepi warna gelap sewarna, rim terang, bloom, hamburan cahaya, butir bercahaya |
| Palet sempit (ungu dan koral) | tanpa toska, zamrud, emas | bayangan ungu dan biru malam; struktur toska, sian, zamrud; aksen magenta dan koral |

### Hasil render putaran 5 (still s14, thumb A) terhadap deskripsi

Sudah cocok: cahaya emas di pusat, tabung dan membran menyilang diagonal, struktur beragam bergaris tepi, butir bercahaya, kedalaman tiga tingkat.

| Masalah yang terlihat | Penyebab di kode | Perbaikan | Hasil |
| --- | --- | --- | --- |
| Sel utama gelap marun, kalah oleh latar | gradien badan cepat jatuh ke nada bayang; cahaya di samping, bukan di belakang | gradien hero ditahan terang lebih lama, tembus cahaya, sumber digeser ke belakang tepi sel | putaran 6 |
| Latar pucat susu, bayangan ungu-biru kurang dalam | kabut buram dan bloom terlalu kuat | tepi didorong ke biru malam, opasitas jalinan dan bloom diturunkan | putaran 6 |
| Sel kecil bertonjolan terbaca virus corona | jenis `granul` punya 13 paku berbutir | paku dibuang, siluet tak beraturan | putaran 6 |
| Gumpalan hemoglobin seperti bunga berulang; titik tepi seperti manik | satu pola diulang 15 kali; deret manik di semua tepi | bercak lembut beragam ukuran, manik dikurangi | putaran 6 |
| Thumbnail: judul menutup sel dan cahaya | sel tinggi | sel dan sumber diturunkan, latar judul digelapkan | putaran 6 |

### Putaran 6 (still s14, thumb A)

Hasil putaran 5: sel utama jadi fokus terang, bayangan ungu-biru dalam, tanpa bentuk mirip virus.

| Masalah yang terlihat | Penyebab di kode | Perbaikan | Hasil |
| --- | --- | --- | --- |
| Isi sel utama terbaca seperti wajah tertidur | dua tumpukan lengkung berpasangan di atas satu butir bulat | tumpukan lengkung dipindah ke tepi, arah dan panjang berbeda | putaran 7 |
| Toska dan zamrud pudar jadi biru; warna kurang terpisah | penggelapan tepi diterapkan di atas semua lapisan | penggelapan hanya untuk lapisan jauh; makrofag dan tabung dinaikkan cahayanya | putaran 7 |

### Putaran 7 (still s14, thumb A, Short S1)

Hasil putaran 6: wajah hilang, toska dan zamrud kembali terpisah; still s14 paling dekat dengan deskripsi sejauh ini.

| Masalah yang terlihat | Penyebab di kode | Perbaikan | Hasil |
| --- | --- | --- | --- |
| Thumbnail: cahaya pusat tertelan latar gelap judul | sumber di belakang judul; gelap judul terlalu luas | sumber diturunkan ke antara judul dan inti; gelap judul dipersempit | putaran 8 |

### Putaran 8 (semua gambar, celah limpa digambar ulang)

Hasil putaran 7: cahaya pusat terlihat di thumbnail. Celah limpa kini diterangi dari balik celah, dengan tabung, makrofag berisi, jalinan serat.

| Masalah yang terlihat | Penyebab di kode | Perbaikan | Hasil |
| --- | --- | --- | --- |
| Cekungan sel penerobos terbaca inti (bertentangan C04) | oval jingga terang berbatas tegas | cekungan lembut tanpa oval terang | putaran 9 |
| Dinding limpa masih datar dibanding unsur lain | memakai bayangan tiga nada lama | dinding digambar dengan badan berlukis yang disorot dari balik celah, permukaan dan isi diperkaya | putaran 9 |
| Short S1: latar pudar di sekitar sel | cahaya terlalu luas untuk bingkai sempit | cahaya dipersempit, bayangan diperdalam | putaran 9 |

### Putaran 9 dan 10 (celah limpa, Shorts, thumbnail)

Putaran 9 gagal render (baris impor ganda dari sunting sebelumnya) dan tidak menghasilkan gambar. Putaran 10: dinding limpa dilukis dan disorot dari balik celah; cekungan tidak lagi terbaca inti; Short S1 lebih berkontras.

Permintaan kreator di putaran ini: teks thumbnail **putih saja, tanpa garis luar, berat sedang** (`gaya: "polos"`). Terbaca pada lebar 320 px.

| Masalah yang terlihat | Penyebab di kode | Perbaikan | Hasil |
| --- | --- | --- | --- |
| Sel penerobos terbaca balon polos; cekungan nyaris hilang | cekungan terlalu pudar setelah oval dibuang | cekungan lembut dipertegas | putaran 11 |

### Putaran 11 (celah limpa, Short S2)

Cekungan sel terbaca sebagai lekukan (dinding dalam diterangi dari balik celah), bukan inti.

## Penilaian agent setelah putaran 11 (perkiraan, dari JPEG kecil)

| Gambar | Yang bekerja | Yang masih lemah |
| --- | --- | --- |
| Still s14 | cahaya pusat, kedalaman tiga tingkat, fokus jelas, struktur beragam | balok tulang spons kalah menonjol dibanding tabung; kekhasan sumsum masih tipis |
| Still s37 dan Short S2 | cahaya dari balik celah, penghalang terbaca | dua dinding masih mirip tiang; sisi gelap sel agak polos |
| Thumbnail A dan B, Short S1 | judul putih terbaca di lebar 320 px, inti ungu berkontras dengan cahaya | huruf tanpa garis luar bergantung pada latar gelap di belakangnya |

Render still ini berat (banyak buram dan campuran lapisan); kecepatan render video penuh belum diukur. Skor gate belum diisi.

## Putaran 12: ditolak kreator, "terlalu abstrak" (2026-12-03)

Kreator: gambar terlalu abstrak, kurang menggambarkan sel darah merah dan bagian biologis yang ada. Penilaian agent sebelumnya tidak menangkap ini.

| Masalah | Penyebab | Perbaikan |
| --- | --- | --- |
| Tidak ada satu pun sel darah merah berbentuk khas (cakram cekung) di still s14 dan thumbnail | hanya sel muda bulat; cakram cuma titik kecil di dalam pembuluh | cakram bikonkaf besar dan jelas dari beberapa sudut hadir di tiap gambar |
| Tempatnya tidak terbaca sumsum | balok ungu seperti selang, jalinan serat hias | tulang spons berwarna gading dengan pori, pembuluh sinus berdinding sel berisi cakram, sel lemak, pulau sel muda mengelilingi makrofag (C13, C16, C38, C43) |
| Struktur hias tanpa arti (tabung warna-warni, membran bermanik, sel aneka jenis acak) | mengejar keramaian deskripsi gaya | dibuang; tiap benda di bingkai harus punya nama dan klaim |
| Celah limpa seperti dua tiang | hanya dua bentuk tanpa konteks dinding | dinding sinus sebagai deretan sel panjang sejajar diikat serat melintang, dengan beberapa sel darah merah mengantre dan menembus |
| Bloom, butir, dan buram melarutkan bentuk | lapisan efek terlalu banyak | butir dan buram dikurangi, subjek dan benda tengah tajam |

### Hasil render putaran 12

Sudah terbaca: sel darah merah cakram cekung (besar dan di dalam pembuluh), makrofag dikelilingi sel muda berinti, inti terlontar, tulang berpori, dinding limpa sebagai sel panjang sejajar bersimpai, sel tua tersangkut.

| Masalah yang terlihat | Perbaikan | Hasil |
| --- | --- | --- |
| Tulang spons terbaca satu pita berpori, bukan kisi | balok penghubung yang membentuk rongga | putaran 13 |
| Sisi kiri celah limpa kosong, tidak terbaca jaringan limpa | serat retikuler pulpa merah samar | putaran 13 |

### Putaran 13 (semua gambar dan versi berlabel)

Tulang menjadi kisi, sisi korda limpa berisi serat retikuler. Versi berlabel (`kv14label`, `kv37label`) dipakai untuk memeriksa bahwa tiap benda utama punya nama.

| Gambar | Yang terbaca | Yang masih lemah (penilaian agent) |
| --- | --- | --- |
| Still s14 | tulang, makrofag dengan sel muda, pembuluh berisi cakram, inti terlontar, sel muda merah | makrofag masih bergaya makhluk bertentakel; balok tulang belum rapat seperti spons |
| Still s37 | cakram cekung, celah, sel dinding bersimpai, sel tua tersangkut, makrofag, jala serat | simpai terbaca pagar; proporsi celah dibuat lebih lebar dari nyata agar sel penerobos terlihat |
| Thumbnail dan Shorts | sel darah merah khas hadir di tiap gambar | thumbnail A/B tidak memuat makrofag; sengaja agar sederhana |

## Putaran 14: kreator, "terlalu bergaris tegas dibanding contoh" (2026-12-03)

Acuan yang dikirim kreator: still contoh P01b (`s01-Master16x9`). Bertentangan dengan "garis tepi bersih" pada deskripsi sebelumnya; permintaan terbaru yang dipakai, dan selaras dengan `learnings-global.md` ("tanpa garis kaku").

| Beda dari contoh | Penyebab di kode | Perbaikan |
| --- | --- | --- |
| Setiap benda dikelilingi garis gelap | `Organ` memberi stroke tepi `tepi` dan rim garis penuh | tanpa stroke; bentuk dipisahkan nada, memakai `Shade` (T1) seperti contoh |
| Banyak garis halus: putus-putus, cincin, busur kejut, serat memanjang, deret manik | detail digambar sebagai stroke | dibuang atau diganti bidang datar (sabit highlight terisi) |
| Dinding pembuluh, simpai, dan serat bergaris ganda | lapisan stroke gelap di bawah warna | satu bidang warna, satu nada terang lembut |
| Latar ramai bintik dan butiran kuas | butir banyak, tekstur kuat | butir dan tekstur dikurangi; kedalaman lewat geser warna |

### Hasil putaran 14, dibandingkan berdampingan dengan contoh

Sudah seperti contoh: tanpa garis tepi, nada datar bertingkat, sabit highlight terisi, latar tenang.

| Masalah yang terlihat | Perbaikan | Hasil |
| --- | --- | --- |
| Cekungan sel darah merah dan ceruk sel muda terbaca lubang (bertentangan C04) | nada cekungan dilunakkan, pusat tetap terisi | putaran 15 |
| Tulang gading lebih kontras daripada subjek utama | warna tulang digeser ke warna langit | putaran 15 |
| Subjek utama belum punya rim hangat dan kilap seperti contoh | rim jingga sebagian (bidang terisi) di sisi cahaya | putaran 15 |

### Putaran 15 dan 16

Tulang lebih redup, cekungan sel dilunakkan (termasuk sel penerobos di putaran 16).

| Gambar | Dibanding contoh P01b (penilaian agent) | Yang masih kalah |
| --- | --- | --- |
| Still s14 | tanpa garis, bidang datar bertingkat, fokus jelas | contoh punya lebih banyak detail terkendali di lingkungan; makrofag paling jenuh, bersaing dengan sel utama |
| Still s37 | bentuk lunak, ruang tenang | sel dinding mirip pipa; sisi kiri kosong dibanding contoh |
| Thumbnail dan Shorts | bersih dan terbaca | rim hangat pada sel utama hampir tidak terlihat |

## Putaran 17: kreator meminta tiga kelemahan putaran 16 diperbaiki (2026-12-03)

| Masalah | Penyebab | Perbaikan |
| --- | --- | --- |
| Lingkungan sumsum dan limpa lebih sepi daripada contoh | latar hanya tulang, pembuluh, dan beberapa sel | isi nyata dengan klaim: hamparan sel sumsum yang berdesakan, megakariosit, sel darah putih muda (C13, C56); di limpa limfosit, keping darah, makrofag menempel di serat, sel darah merah berlapis (C44, C57) |
| Makrofag paling menyala, bersaing dengan sel utama | toska jenuh penuh dan pendar kuat | nada digeser ke warna latar, pendar dikurangi |
| Sel dinding limpa seperti pipa; sisi kiri kosong | batang silinder lurus seragam | tepi bergelombang, inti menonjol di badan, juluran samping yang menyambung antar-sel sehingga terbentuk celah (C55); sisi kiri diisi pulpa merah |

### Hasil putaran 17

Sudah membaik: megakariosit dan sel darah putih muda mengisi sumsum; makrofag tidak lagi bersaing; dinding limpa terbaca sel berinti dengan juluran yang membentuk celah; pulpa merah berisi.

| Masalah yang terlihat | Perbaikan | Hasil |
| --- | --- | --- |
| Hamparan sel sumsum jauh hampir tak terlihat | warna sedikit diangkat, ruang kosong di sekitar cahaya diperkecil, jumlah ditambah | putaran 18 |
| Simpai bercabang dan juluran menambah banyak garis tipis (berisiko kembali "bergaris") | cabang dan garis putus simpai dibuang, juluran lebih sedikit dan lebih tebal | putaran 18 |
| Ujung sel dinding berhenti di dalam bingkai | sel diperpanjang keluar bingkai | putaran 18 |

### Putaran 18

| Gambar | Yang membaik | Yang masih lemah (penilaian agent) |
| --- | --- | --- |
| Still s14 | sumsum berisi beberapa jenis sel dengan nama; sel utama jelas paling menyala | hamparan sel jauh masih halus; kekayaan belum setara jendela dan atap di contoh |
| Still s37, Short S2 | dinding terbaca sel berinti bersambung juluran; pulpa merah berisi | juluran samping bisa terbaca seperti tali pengikat |
| Thumbnail | megakariosit menambah tempat tanpa mengganggu judul | tidak berubah banyak |

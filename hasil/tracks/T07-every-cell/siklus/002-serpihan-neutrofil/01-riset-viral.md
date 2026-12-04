# Riset viral: T07 siklus 002

Tanggal: 2026-12-04 · Niche: biologi sel manusia (Every Cell in Your Body) · Learnings yang dibaca: ya (`learnings.md` T07: baru aturan uji dan arahan kreator dari 001, belum ada data; `learnings-global.md`)

Topik sudah dikunci rencana V2: **variasi B, satu kejadian pertahanan**: long-form bakteri masuk lewat luka kecil dan yang dilakukan neutrofil, 2 Shorts potongan, hook kejadian ("You just got a splinter"). Yang dipilih di file ini adalah sudut di dalam topik itu.

Metode: YouTube Data API (tabel lengkap di `01-outlier-youtube.md`: 8 kata kunci, 156 kandidat, 120 outlier, banyak di luar topik seperti potongan rambut dan GTA). Komentar diambil lewat API (sampai 100 komentar teratas per video, disaring yang bertanya atau bereaksi). **Thumbnail tidak diperiksa dan video tidak ditonton.** Transkrip tidak bisa diambil di sesi ini (akses langsung ke YouTube ditolak izin); sebagai gantinya **deskripsi resmi video dibaca lewat API** (revisi 2026-12-04). Banyak deskripsi berisi ringkasan narasi, tetapi kalimat pertama video tetap `belum terverifikasi`. Sumber fakta dibuka di browser bawaan (PMC, PubMed) dan lewat fetch (OpenStax, AAFP, CDC, MSD, Cincinnati Children's) pada 2026-12-04.

Batas kesimpulan: view publik hanya menunjukkan video mana yang jauh di atas median channel-nya. CTR, retensi, dan peran thumbnail kompetitor tidak bisa dilihat dari data ini, jadi "pola" di bawah adalah pengamatan korelasional, bukan sebab. Median channel mencampur Shorts dan long-form (lihat catatan di `01-outlier-youtube.md`). Komentar teratas dipakai sebagai sumber pertanyaan, bukan survei penonton.

## Outlier

Umur dihitung per 2026-12-04, tanggal terbit menurut zona Asia/Jakarta (konvensi kit). Dipilih yang relevan dengan luka, neutrofil, dan nanah.

| Video | Channel (subscriber) | View | Median channel | Rasio | Umur | Pola judul | Pembuka menurut deskripsi (bukan transkrip) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [What Happens Inside Your Skin When You Pop A Pimple](https://www.youtube.com/watch?v=y-Q0LO7iXGc) (1:44) | Blender4u (14,2 rb) | 1.897.359 | 6.275 | 302x | 45 hari | "what happens inside" + tindakan sehari-hari | "This pimple started growing weeks before you ever saw it." |
| [La punta blanca de tu grano son células tuyas, muertas](https://www.youtube.com/watch?v=C1EKNoBzl28) (2:25, Spanyol) | 1Cell1Life (129 rb) | 1.947.004 | 28.034 | 69,5x | 40 hari | tebakan dipatahkan ("ujung putih = selmu yang mati") | deskripsi mulai dari pori ("Todo empieza en un poro"); pembuka video belum terverifikasi |
| [This Is How Your Body Fights the Flu](https://www.youtube.com/watch?v=w-D1a12-Pww) (2:52) | The Brain Maze (456 rb) | 1.094.579 | 16.997 | 64,4x | 38 hari | "this is how your body" | deskripsi berupa pertanyaan ("What happens inside your body when you get the flu?") |
| [Kıymık Batınca İçeride Ne Olur?](https://www.youtube.com/watch?v=B0HkUBGcU9o) (0:38, Turki) | Bay Denek (19,7 rb) | 415.530 | 56.859 | 7,3x | 31 hari | "apa yang terjadi di dalam saat serpihan masuk" | "kebanyakan orang mengira serpihan hanya goresan" lalu "di bawah kulit kenyataannya lebih brutal" |
| [How Your Body Hunts Bacteria](https://www.youtube.com/watch?v=SCHwU4_hVl0) (0:52) | The Brain Maze (456 rb) | 297.074 | 16.997 | 17,5x | 39 hari | pemburu dan mangsa | "A microscopic hunt happens inside you every day." |
| [The Immune System's Hungriest Soldier](https://www.youtube.com/watch?v=OdBQGtbUZxI) (30:36) | Phy The Neutrophil (121 rb) | 164.935 | 12.152 | 13,6x | 51 hari | julukan sel | isi tentang **makrofag**, bukan neutrofil (deskripsi) |
| [What if a white blood cell found you?](https://www.youtube.com/watch?v=myhTTn00D-0) (1:27) | What If Animations (6,2 rb) | 141.990 | 302 | 471x | 61 hari | "what if" + sudut pandang bakteri | "You are a bacterium that got in through a cut." |
| [Types of White Blood Cells, Immune Cells Types & Role](https://www.youtube.com/watch?v=pETqJ1nJKSI) (8:01) | Demystifying Science (85,2 rb) | 101.533 | 8.659 | 11,7x | 53 hari | daftar jenis | bab: gambaran umum, granulosit, neutrofil, eosinofil, basofil, agranulosit |
| [How One White Blood Cell Hunts Bacteria](https://www.youtube.com/watch?v=VZZs3Lm3_yE) (1:32) | Blender4u (14,2 rb) | 99.182 | 6.275 | 15,8x | 32 hari | ikuti satu sel + tebakan dipatahkan | "One of your white blood cells is chasing a bacterium right now, and it has no eyes." |
| [The White Tip of a Pimple Isn't Oil. It's Dead Soldiers.](https://www.youtube.com/watch?v=ch076SZQXzw) (2:14) | WHYSCOPE (323) | 84.660 | 1.657 | 51,1x | 29 hari | tebakan dipatahkan | "That white tip isn't oil — it's thousands of your own white blood cells that died fighting." |
| [Pus Is Full of Dead White Blood Cells](https://www.youtube.com/watch?v=-IMSstsUIQA) (0:25) | Qualora (1,9 rb) | 32.101 | 696 | 46,2x | 35 hari | fakta jijik langsung di judul | menjawab pertanyaan penonton ("is pus just white blood cells? Not quite.") |
| [How Your Body Pushes Out a Splinter](https://www.youtube.com/watch?v=wchcZZXePys) (0:26) | Danny Studio (67) | 28.942 | 1.397 | 20,7x | 53 hari | "how your body" + serpihan | "Your immune system flags a splinter as an invader..." |

Catatan: ada sekitar 15 Short serpihan berbahasa Inggris 5 rb sampai 30 rb view dari channel di bawah 2 rb subscriber dengan judul nyaris sama ("What Happens When a Splinter Gets Stuck Under Your Skin?"); kemungkinan sebagian konten AI massal (`belum terverifikasi`). Deskripsi Bay Denek sendiri mencantumkan bahwa channel itu memakai alat AI.

### Struktur dan isi (dari deskripsi resmi, durasi, dan komentar; video tidak ditonton)

Revisi 2026-12-04: versi pertama tabel ini menebak isi dari judul dan keliru untuk beberapa video. Deskripsi menunjukkan kompetitor sudah membahas sebagian besar mekanisme yang kita rencanakan.

| Kelompok | Isi menurut deskripsi | Yang tidak ada / lemah |
| --- | --- | --- |
| Jerawat dan nanah: 1Cell1Life dan WHYSCOPE | Pori tersumbat → C. acnes → alarm → neutrofil menggelinding, mengerem, memipih, menyelinap keluar pembuluh → menelan bakteri → hipoklorit → mati, sebagian melempar jaring DNA → nanah (putih = tubuh sel, kental = DNA, kehijauan = MPO) → makrofag memakan yang gugur (1Cell1Life) → ~100 miliar neutrofil per hari. Deskripsi WHYSCOPE ringkasan Inggris dari alur yang sama | Semua dalam 2 menit 25 detik; pemicunya pori, bukan benda asing; tidak ada makrofag penjaga yang sudah ada di jaringan; tidak ada garis waktu |
| Jerawat dan nanah: Blender4u Pimple, Qualora | Blender4u: pori, C. acnes, radang (merah, panas, bengkak), sel darah putih menelan lalu mati jadi nanah, makrofag membersihkan, nasihat jangan memencet. Qualora: pembuluh melebar, sel menyelinap keluar, menelan, mati, menumpuk bersama kuman, jaringan mati, dan cairan, lalu dipagari (abses) | Dangkal soal neutrofil (tidak disebut namanya); Qualora 25 detik |
| Pemburu bakteri: Blender4u Hunts | Luka kecil → bakteri membelah tiap ~30 menit → neutrofil mencium zat kimia → menyelinap keluar pembuluh → reseptor permukaan → kerangka aktin di depan → antibodi sebagai penanda → menelan → enzim dan asam hipoklorit → ~100 miliar per hari, hidup sehari dua hari → jaring DNA | Kejadian dimampatkan ke 1,5 menit; titik berat antibodi |
| Pemburu bakteri: What If, Brain Maze Hunts | What If: sudut pandang bakteri yang menempel di dinding vena, neutrofil menggelinding, jejak kimia, menelan, hipoklorit, 10-20 µm/menit, 100 miliar/hari. Brain Maze: jejak kimia, mengepung, enzim, fagositosis | What If tidak memperlihatkan sel keluar pembuluh (bakteri di dalam pembuluh); Brain Maze 52 detik |
| Short serpihan: Danny Studio, Bay Denek | Danny: tubuh memagari serpihan dengan sel darah putih dan kantung nanah, tekanan dan kulit baru mendorong serpihan keluar dalam beberapa hari. Bay Denek: serpihan "tombak beracun berisi jutaan bakteri", lalu "dimuntahkan" dalam kapsul cairan | Klaim pendorongan keluar tidak ada di sumber yang kami buka (C34); Bay Denek melebih-lebihkan |
| Long-form: Phy 30:36, Demystifying Science 8:01 | Phy: makrofag (jenis dan tugasnya), meski channel bertokoh neutrofil. Demystifying: daftar jenis leukosit per bab | Tidak mengikuti satu kejadian |

## Pola yang berulang

1. **Pola: fakta jijik yang dibalik jadi heroik ("nanah = prajurit yang gugur").** Bukti: 1Cell1Life (69,5x, 1,9 jt), WHYSCOPE (51x), Qualora (46x). Ini satu-satunya kelompok dengan view jutaan di topik ini selain Blender4u.
2. **Pola: tindakan sehari-hari sebagai pintu masuk ("when you pop a pimple", "when a splinter gets stuck").** Bukti: Blender4u (302x), Bay Denek (7,3x, 415 rb), belasan Short serpihan. Pintu masuknya kejadian yang pernah dialami penonton.
3. **Pola: sel imun sebagai pemburu dengan sudut pandang.** Bukti: What If (471x, sudut pandang bakteri), Brain Maze Hunts Bacteria (17,5x), Blender4u Hunts (15,8x). Komentar teratas What If (592 suka) bereaksi pada "film horor terjadi tiap milidetik di darahku".
4. **Pola (tambahan revisi): mekanisme padat dalam 1 sampai 2,5 menit, dengan sumber dan catatan penyederhanaan di deskripsi.** Bukti: 1Cell1Life (9 rujukan jurnal), Qualora (MedlinePlus, Kobayashi 2015), Blender4u Hunts, What If ("timing is sped up"). Akurasi bersumber bukan lagi pembeda di topik ini.

Semua pola korelasional: tidak menjelaskan apakah view datang dari judul, thumbnail, hook, atau distribusi.

## Pertanyaan penonton yang belum terjawab (dari komentar)

Sampel kecil, diparafrasa tanpa nama.

- "Dari mana semua isi itu? Kok muat?" (Blender4u, 283 suka): volume nanah butuh penjelasan asal sel (C05, C17).
- "Sel kecil putih yang mirip sel darah itu apa?" (What If): penonton tidak membedakan jenis sel; subtipe harus disebut dan digambar beda.
- "Kenapa jantung berdetak lebih cepat saat bakterinya terancam?" (What If, 341 suka): penonton memperhatikan detail visual yang tidak konsisten. Gambar harus setia ke klaim.
- "Antibodi itu apa?" dan "bagaimana antibiotik bekerja?" (Blender4u Hunts): di luar anggaran; tidak dibahas.
- Penonton Phy meminta video soal jenis-jenis makrofag dan sel dendritik: ada permintaan untuk sel imun lain sebagai seri lanjutan (backlog).

## Celah yang bisa diisi kreator

Revisi 2026-12-04: mekanisme neutrofil (keluar pembuluh, jejak kimia, hipoklorit, jaring DNA, MPO, makrofag) **sudah diceritakan** 1Cell1Life, WHYSCOPE, dan Blender4u Hunts dalam format 1,5 sampai 2,5 menit. Klaim "belum ada yang membahas mekanisme ini" dicabut. Pembeda yang tersisa:

1. **Benda asing, bukan pori.** Serpihan menembus lapisan kulit dan membawa tusukan nyata. Ada dua nasib yang belum dijelaskan kompetitor: serpihan dangkal yang kecil bisa ikut terkelupas bersama lapisan kulit (C21), sedangkan serpihan kayu yang tertinggal memicu radang kuat dan bisa berakhir jadi granuloma (C20). Klaim "tubuh mendorong keluar lewat nanah" tetap tidak didukung sumber yang kami buka (C34).
2. **Garis waktu yang terasa.** Kompetitor memadatkan hari menjadi detik. Long-form bisa memberi penanda waktu (menit, jam, hari 1 sampai 3; C09) sehingga penonton merasakan denyut di menit pertama sampai titik putih di hari kedua.
3. **Urutan pertahanan yang benar.** Makrofag penjaga sudah ada di jaringan; neutrofil datang sebagai bala bantuan pertama dari darah (C08, OS21). Kompetitor langsung ke neutrofil.
4. **Nanah bersyarat.** Serpihan tidak otomatis menghasilkan nanah; nanah muncul bila bakteri berkembang dan infeksi terjadi (C04 radang bisa tanpa infeksi, C17, C28). Ini membuat payoff lebih jujur dan bisa jadi ketegangan ("apakah ini akan jadi nanah?").
5. **Skala.** S. aureus sekitar 1 µm, neutrofil 10 sampai 12 µm, sel darah merah lebih kecil dari neutrofil, serpihan raksasa dibanding semuanya (C06, C27). Skala diberi pembanding, sesuai `gaya-cerita.md`.

Batas: hook serpihan sudah dipakai banyak Short 2026 berview kecil dan mekanismenya sudah ada di Short jerawat. Pembeda datang dari konteks serpihan, garis waktu, urutan pertahanan, dan gambar, bukan dari "fakta baru".

## Usulan sudut

| # | Judul kerja | Hook draf | Kenapa sekarang | Risiko slop |
| --- | --- | --- | --- | --- |
| A | You Just Got a Splinter. Here Is What Happens Next (alternatif: The Next 3 Days Inside a Splinter) | lihat hook revisi di bawah | Pola 2 (kejadian sehari-hari) + pola 1 (nanah) jadi satu garis waktu; penanda waktu adalah tulang punggung (teknik Kurzgesagt). Sesuai hook yang dikunci V2 | Judul serpihan sudah ramai di Short tiruan; mekanisme sudah ada di Short jerawat; garis waktu bisa jadi daftar tahap kalau tiap tahap tidak memunculkan pertanyaan berikutnya |
| B | The Cell That Dies to Make Pus | "You just got a splinter. The white stuff that shows up two days later is not dirt. It is the cells that came to save you." | Pola 1 adalah kelompok dengan view terbesar (1,9 jt) | Payoff persis milik 1Cell1Life dan WHYSCOPE; dekat topik jerawat; "selalu muncul nanah" tidak akurat (C28) |
| C | How a White Blood Cell Escapes Your Blood | "You just got a splinter. The cells that can fix it are inside a pipe, moving fast, and they have to get out." | Satu mekanisme dalam (pendalaman teknis) | Paling sempit; mekanisme sudah disebut di 3 Short; bisa terasa kuliah |

**Rekomendasi: A, dengan payoff B sebagai klimaks bersyarat dan mekanisme C sebagai satu pendalaman teknis.** Ini hipotesis kreatif yang diuji V2, bukan formula terbukti.

**Hook draf A (revisi):** draf pertama ("...cells you have never heard of start leaving your blood to come and die for it") ditarik: "come and die for it" menyiratkan mati adalah tujuan neutrofil, dan seolah setiap serpihan berakhir dengan kematian sel. Calon pengganti untuk brief:

1. "You just got a splinter. That throb is an alarm, and somewhere in your blood, a cell just started squeezing its way out to answer it." (tanpa angka; denyut = radang C04, keluar pembuluh C10)
2. "You just got a splinter. Your skin has been breached, and if bacteria get through, your body has a problem. Some defenders are already waiting in the tissue. Others have to escape your blood to get there." (urutan pertahanan C08; lebih panjang dari batas 2 kalimat di scene 1, perlu dipadatkan)

Usulan dari feedback "millions of cells are tearing through your blood vessel walls" tidak dipakai: "millions" dalam menit tidak bersumber, dan "tearing" salah (sel menyelinap di antara sel dinding, C10).

**Calon Short (dipilih 2 di brief):** (1) neutrofil menyelinap keluar pembuluh (C10), pembeda visual terkuat; (2) jaring DNA (C15), sebagai salah satu senjata, bukan yang selalu terjadi; (3) "apa isi putih di nanah" (C17, C28), payoff paling mudah, tetapi paling mirip kompetitor. Tiap Short punya hook dan payoff sendiri.

**Keputusan (mode gate `otomatis`, 2026-12-04):** A dipilih sesuai rekomendasi; gate "pilih sudut" bukan pengecualian mode otomatis. Setelah verifikasi feedback eksternal, A tetap dipilih dengan revisi di atas. Kreator bisa membatalkannya sebelum naskah disetujui. Judul final dan uji A/B diputuskan di brief.

## Riset fakta

Catatan metode: kutipan PMC dan PubMed diambil dari teks halaman yang dibuka di browser bawaan pada 2026-12-04; OpenStax, AAFP, CDC, dan MSD lewat fetch halaman. Halaman NCBI Bookshelf (StatPearls, Janeway) menolak fetch otomatis dan tidak dipakai. Untuk artikel PubMed yang hanya abstraknya dibaca, ditulis "(abstrak)". Studi yang dirujuk di dalam sumber tidak dibuka satu per satu. Tidak ada peninjau berlatar biologi (risiko diterima kreator).

Sumber kunci: [OS21] https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response · [OS18] https://openstax.org/books/anatomy-and-physiology-2e/pages/18-4-leukocytes-and-platelets · [OS4] https://openstax.org/books/anatomy-and-physiology-2e/pages/4-6-tissue-injury-and-aging · [DeLeo] https://pmc.ncbi.nlm.nih.gov/articles/PMC10050134/ (Immunol Rev 2022, "Microbes and the Fate of Neutrophils") · [Ellis] https://pmc.ncbi.nlm.nih.gov/articles/PMC6244748/ (Curr Dermatol Rep 2018, "Immunology of Wound Healing")

| id | Klaim | Sumber (URL) | Kutipan / halaman | Status | Catatan |
| --- | --- | --- | --- | --- | --- |
| C01 | Kulit adalah penghalang utama masuknya mikroorganisme | OS21 | "The primary barrier to the entrance of microorganisms into the body is the skin." | terverifikasi | serpihan = celah di penghalang (kesimpulan langsung) |
| C02 | Staphylococcus aureus hidup di kulit banyak orang; sekitar 30% orang membawanya di hidung; biasanya tidak berbahaya | https://www.cdc.gov/staphylococcus-aureus/about/index.html | "about 30% of people carry in their noses"; "Most of the time, staph does not cause any harm" | terverifikasi | **Bukan** bukti bahwa serpihan membawa S. aureus atau bahwa serpihan selalu membawa bakteri; dua fakta ini tidak boleh dirangkai sebagai sebab-akibat. Narasi: "bacteria that live on your skin *can* get in" (bersyarat) |
| C03 | Saat jaringan rusak, sel mast melepas histamin; histamin melebarkan pembuluh dan membuat kapiler bocor sehingga plasma keluar | OS4; OS21 | "mast cells present in tissue degranulate, releasing the potent vasodilator histamine"; "increases the permeability of local capillaries, causing plasma to leak out" | terverifikasi | sel mast = konsep tambahan; bisa digambar tanpa disebut namanya ("alarm cells") |
| C04 | Tanda radang: merah, panas, bengkak, nyeri (kadang hilang fungsi). Merah dan panas dari pelebaran pembuluh, bengkak dari cairan yang bocor, nyeri dari jaringan bengkak yang menekan reseptor nyeri dan dari prostaglandin | OS21; OS4 | "heat, redness, pain, and swelling"; "responsible for the heat and redness"; "swollen tissues squeezing pain receptors" | terverifikasi | jembatan dari yang dirasakan penonton ke yang terjadi di dalam |
| C05 | Neutrofil adalah leukosit paling banyak: 50 sampai 70% dari jumlah leukosit | OS18 | "neutrophils will normally comprise 50–70 percent of total leukocyte count" | terverifikasi | |
| C06 | Ciri neutrofil: diameter 10 sampai 12 µm (lebih besar dari sel darah merah), inti berlobus 2 sampai 5, butiran halus (lilac dengan pewarnaan) | OS18 | "10–12 µm in diameter, significantly larger than erythrocytes"; "may have two to five lobes"; "granules are numerous but quite fine" | terverifikasi | warna lilac = warna pewarnaan, bukan warna asli (sama seperti 001); digambar bergaya |
| C07 | Sumsum tulang membuat sekitar 100 miliar (10^11) granulosit per hari; neutrofil beredar di darah kurang dari sehari, waktu paruh 6 sampai 19 jam | DeLeo | "typically 10^11 per day"; "circulate in the bloodstream for less than a day, with a circulating PMN half-life ranging from 6-19 hours" | disederhanakan | angka untuk **granulosit**, bukan neutrofil saja (neutrofil bagian terbesarnya, C05). Bila diucapkan: "about a hundred billion white cells of this family a day" atau tidak dipakai. Kompetitor menyebutnya "neutrophils" tanpa kualifikasi |
| C08 | Neutrofil termasuk sel yang paling cepat tiba; di luka, neutrofil adalah sel pertama yang bermigrasi ke dasar luka, dipanggil sinyal seperti IL-8 | Ellis; DeLeo | "neutrophils are the first cells to migrate to the wound bed, brought in by pro-inflammatory signals including IL-8"; "among the first-responder cells" | disederhanakan | OS21: makrofag jaringan yang sudah ada adalah garis pertama, neutrofil datang sesudahnya. Narasi: neutrofil "pertama yang datang dari darah"; makrofag penjaga sudah ada di tempat |
| C09 | Platelet dan sel rusak melepas sinyal bahaya; platelet melepas IL-8 (penarik neutrofil kuat); fase hemostasis berlangsung menit sampai jam, radang hari 1 sampai 3 | Ellis | "Danger signals are released from platelets and damaged cells"; "IL-8, or CXCL8 (a potent neutrophil chemoattractant)"; "hemostasis (minutes to hours after injury), inflammation (days 1–3), proliferation and repair (days 4–21)" | terverifikasi | penanda waktu video: menit, jam, hari 1 sampai 3 |
| C10 | Leukosit keluar dari pembuluh dengan menyelinap di antara sel dinding pembuluh (emigrasi, diapedesis). Langkahnya: menggelinding, aktivasi, menempel kuat, merayap di dalam pembuluh, lalu menembus dinding di antara atau melalui sel | OS18; https://pubmed.ncbi.nlm.nih.gov/17717539/ (Ley dkk. 2007, abstrak) | "they squeeze through adjacent cells in a blood vessel wall"; "rolling, activation and firm adhesion ... intraluminal crawling and paracellular and transcellular migration" | terverifikasi | nama molekul (selektin, integrin) tidak diucapkan |
| C11 | Neutrofil bergerak mengikuti zat kimia (kemotaksis positif); kemokin dan protein komplemen menarik sel dari jauh | OS18; OS21 | "positive chemotaxis (literally 'movement in response to chemicals')"; "attract cells (chemotaxis) from longer distances" | terverifikasi | analogi "jejak bau" = `metaphor` |
| C12 | Di kulit tikus yang dilukai, neutrofil langsung bergerak lurus ke pusat luka dengan kecepatan 10 sampai 20 µm per menit, lebih cepat dari makrofag/monosit (3 sampai 5 µm per menit), dan berkerumun (swarm); neutrofil saling meneruskan sinyal (LTB4) sehingga kerumunan datang dari jarak lebih dari 200 µm | https://pmc.ncbi.nlm.nih.gov/articles/PMC3879961/ (Lämmermann dkk. 2013, Nature) | "highly directed chemotaxis towards the wound centre at high speeds (10–20 µm min−1)"; "intercellular signal relay among neutrophils"; "from distances >200 µm and formed large clusters" | disederhanakan | data tikus dan luka laser steril; di narasi "in experiments" atau tanpa angka. Pembanding skala: 20 µm per menit ≈ dua kali panjang tubuhnya per menit (dari C06, hitungan sendiri) |
| C13 | Fagositosis: sel menelan bakteri ke dalam fagosom yang lalu menyatu dengan lisosom berisi enzim pencerna | OS21 | "takes the organism inside itself as a phagosome, which subsequently fuses with a lysosome and its digestive enzymes" | terverifikasi | |
| C14 | Neutrofil membunuh dengan oksidan seperti hidrogen peroksida dan defensin yang melubangi membran bakteri; enzim NADPH oksidase membuat superoksida (ledakan respirasi) | OS18; DeLeo | "oxidants such as hydrogen peroxide; and defensins, proteins that bind to and puncture bacterial ... membranes"; "a process known as the respiratory burst" | terverifikasi | "pemutih" sebagai analogi tidak dipakai (MPO menghasilkan asam hipoklorit, tidak dicek di sumber ini) |
| C15 | Neutrofil yang aktif dapat melepas kromatin (DNA) dan protein butiran yang membentuk serat di luar sel (NET); jaring ini mengikat bakteri, mencegah penyebaran, dan membunuhnya | https://pubmed.ncbi.nlm.nih.gov/15001782/ (Brinkmann dkk. 2004, Science, abstrak); DeLeo | "release granule proteins and chromatin that together form extracellular fibers that bind ... bacteria"; "prevents them from spreading" | terverifikasi | DeLeo: pembentukan NET dikaitkan dengan kematian sel (sitolisis). Seberapa sering terjadi di luka serpihan manusia: `belum`, jadi digambar sebagai salah satu senjata, tidak sebagai yang utama |
| C16 | Butiran neutrofil kaya enzim mieloperoksidase (MPO) yang berwarna hijau; MPO sekitar 5% protein neutrofil dan memberi rona hijau pada nanah dan dahak | https://pmc.ncbi.nlm.nih.gov/articles/PMC3545676/ (Klebanoff dkk. 2013) | "green heme enzyme MPO"; "distinctive green tinge that it gives pus and phlegm"; "∼5% of total neutrophil protein" | terverifikasi | nanah hijau juga bisa dari pigmen bakteri tertentu (belum dicek sumber primer); narasi cukup "a tint of green" |
| C17 | Nanah adalah campuran leukosit mati dan cairan yang menumpuk di luka; sisa sel yang menumpuk terlihat sebagai nanah | OS4; OS21 | "a mixture of dead leukocytes and fluid called pus"; "their accumulated cellular remains are visible as pus" | terverifikasi | jangan "nanah = neutrofil mati" saja: lihat C28 (juga sel hidup, sisa jaringan, fibrin, bakteri hidup). "Mostly neutrophils" = `disederhanakan` |
| C18 | Apoptosis adalah nasib bawaan neutrofil; sel yang mati ditelan makrofag (eferositosis), dan penelanan ini membantu menutup fase radang | DeLeo; Ellis | "programmed for rapid cell death ... This is the default fate of all neutrophils"; "Local macrophage uptake of apoptotic neutrophils then triggers a transition out of inflammatory phase" | terverifikasi | di jaringan meradang masa hidupnya bisa diperpanjang (C26), dan mikroba bisa memicu kematian lain (sitolisis, DeLeo). Narasi tidak boleh "mereka datang untuk mati" |
| C19 | Monosit dari darah berubah menjadi makrofag; makrofag membersihkan sisa di lokasi radang, lalu (bersama sinyal lain) mendorong fibroblas membangun jaringan granulasi | OS21; OS18; Ellis | "more macrophages are recruited to clean up the debris"; "Macrophages are monocytes that have left the circulation"; "signal fibroblasts to lay down granulation tissue" | terverifikasi | perbaikan kulit hanya sebagai penutup singkat (di luar anggaran) |
| C20 | Serpihan kayu, duri, dan benda nabati sangat memicu radang; serpihan yang tertinggal dapat menyebabkan radang, infeksi, reaksi toksik, dan granuloma; serpihan kayu sulit terlihat di rontgen | https://www.aafp.org/pubs/afp/issues/2003/0615/p2557.html (AAFP 2003) | "Wood, thorns, spines, and other vegetative foreign bodies are considered highly inflammatory"; "inflammation, infection, toxic reactions, and granuloma formation" | terverifikasi | sumber 2003; tanpa nasihat cara mencabut |
| C21 | Serpihan yang dangkal, kecil, banyak, dan tidak nyeri pada akhirnya terlepas sendiri bersama pengelupasan kulit normal | https://www.cincinnatichildrens.org/health/s/splinters (materi edukasi pasien, diperbarui 01/2025) | "superficial, tiny, numerous and pain-free will eventually be shed naturally with the normal skin shedding process" | disederhanakan | sumber kelas 2, satu sumber. Hanya serpihan dangkal; mekanisme (pergantian epidermis) tidak dijelaskan sumber |
| C22 | Abses adalah kumpulan nanah di ruang jaringan yang tertutup, biasanya karena infeksi bakteri, paling sering S. aureus; jaringan ikat kaya pembuluh dapat mengelilingi jaringan mati, leukosit, dan sisa, sehingga membatasi penyebaran | https://www.msdmanuals.com/professional/infectious-diseases/biology-of-infectious-disease/abscesses | "collections of pus in confined tissue spaces"; "Highly vascularized connective tissue may then surround the necrotic tissue, leukocytes, and debris" | terverifikasi | sumber kelas 2 (manual klinis); dipakai hanya sebagai satu kalimat "kalau tidak selesai, tubuh memagari" atau dibuang |
| C23 | Neutrofil tidak mutlak diperlukan untuk penyembuhan luka normal (model tanpa gangguan), tetapi diperlukan bila risiko infeksi tinggi | Ellis | "neutrophils are not considered an essential cell type in non-impaired wound healing"; "where infection risk is higher, neutrophils are clearly required" | terverifikasi | bahan steelman: radang punya harga (jaringan ikut rusak, DeLeo) dan tidak selalu perlu. Data sebagian dari tikus |
| C24 | Reaksi bawaan tidak spesifik, sehingga jaringan tubuh bisa ikut rusak bersama mikroba | DeLeo | "host tissue can be damaged along with insulting microorganisms" | terverifikasi | steelman / harga |
| C25 | Bakteri membelah tiap sekitar 20 sampai 30 menit di luka | (tidak dicek sumber primer; deskripsi Blender4u Hunts menulis "about every half hour" dalam kondisi baik) | | belum | tidak dipakai; ketegangan "bakteri berkembang biak" tanpa angka |
| C26 | Neutrofil di jaringan meradang hidup lebih lama daripada di darah | DeLeo | "focused migration ... and an extended lifespan" | disederhanakan | angka tidak ditemukan; narasi tanpa angka |
| C27 | Staphylococcus berbentuk bola (kokus) yang bergerombol seperti anggur, diameter sekitar 0,5 sampai 1 µm | https://cwoer.ccbcmd.edu/science/microbiology/lab%20manual/lab1/gpstaph.html (manual lab mikrobiologi kampus); https://www.news-medical.net/health/Staphylococcus-Aureus-Microbiology.aspx | "coccus-shaped bacteria arranged in irregular grape-like clusters"; "about 0.5 – 1.0 μm in diameter" | disederhanakan | dua sumber kelas 2, ukuran dari satu sumber. Dipakai untuk bentuk dan skala gambar (sekitar sepersepuluh neutrofil, C06); angka tidak diucapkan |
| C28 | Pusat abses S. aureus berisi eksudat radang: banyak neutrofil hidup dan mati, sisa jaringan, fibrin, dan bakteri hidup; abses dibentuk sebagian untuk mengurung sumber infeksi, lalu dikelilingi kapsul fibrosa | https://pmc.ncbi.nlm.nih.gov/articles/PMC4450319/ (Kobayashi, Malachowa, DeLeo 2015, Am J Pathol) | "composed of many viable and necrotic PMNs, tissue debris, fibrin, and live bacteria"; "formed, in part, to contain the nidus of infection" | terverifikasi | memperbaiki C17. Nanah muncul pada infeksi; serpihan tidak otomatis menimbulkan nanah |
| C29 | Platelet bukan sel, melainkan pecahan sitoplasma megakariosit; kecil, 2 sampai 4 µm | OS18 | "Platelets are relatively small, 2–4 µm in diameter"; "not a cell but rather a fragment of the cytoplasm of a cell called a megakaryocyte" | terverifikasi | ditambah saat brief 2026-12-04; memperbaiki acuan gambar 04 |
| C30 | Leukosit keluar dari kapiler atau pembuluh kecil lain; venula dan kapiler adalah tempat utama emigrasi (diapedesis); venula berdiameter 8 sampai 100 µm | OS18; https://openstax.org/books/anatomy-and-physiology-2e/pages/20-1-structure-and-function-of-blood-vessels | "they leave the capillaries—the smallest blood vessels—or other small vessels"; "Venules as well as capillaries are the primary sites of emigration or diapedesis" | terverifikasi | narasi "a small blood vessel"; gambar pembuluh kecil (venula) yang muat neutrofil, bukan kapiler tersempit |
| C31 | Monosit (asal makrofag) berukuran besar, 12 sampai 20 µm, inti berlekuk atau seperti tapal kuda | OS18 | "large size of 12–20 µm and indented or horseshoe-shaped nuclei" | disederhanakan | ukuran monosit; makrofag jaringan digambar sedikit lebih besar dari neutrofil dengan inti berlekuk (ukuran makrofag sendiri tidak dikutip) |
| C32 | Epidermis tidak punya pembuluh darah; dermis di bawahnya berisi pembuluh darah dan limfe, saraf, folikel rambut, kelenjar keringat | https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin | "It does not have any blood vessels within it (i.e., it is avascular)"; dermis "contains blood and lymph vessels, nerves" | terverifikasi | serpihan yang membuat berdarah sudah mencapai dermis (kesimpulan langsung); peta kulit |
| C33 | Diameter lumen kapiler 5 sampai 10 µm; yang terkecil hampir tidak cukup untuk dilewati satu sel darah merah | idem 20-1 | "ranges from 5–10 micrometers; the smallest are just barely wide enough for an erythrocyte to squeeze through" | terverifikasi | alasan gambar keluar pembuluh memakai venula (C30) |
| C34 | Tubuh mendorong keluar serpihan lewat kantung nanah atau tekanan | (tidak ditemukan di AAFP, StatPearls Foreign Body Imaging, MSD, Cincinnati Children's) | AAFP: pasien bisa mencabut serpihan dangkal sendiri; yang tertinggal bisa jadi granuloma (C20) | belum | klaim deskripsi Short Danny Studio dan Bay Denek. Tidak ditemukan di sumber yang kami buka; itu juga bukan bukti bahwa tidak pernah terjadi. Tidak diucapkan sebagai fakta, tanpa nasihat medis |
| C35 | Di infeksi atau radang akut, neutrofil dikerahkan cepat dari darah oleh zat penarik seperti IL-8 (CXCL8), leukotrien B4, PAF, dan peptida N-formil yang dihasilkan di lokasi infeksi | DeLeo | "rapidly mobilized from the blood compartment by chemoattractants, such as interleukin 8 (CXCL8), leukotriene B4 (LTB4), platelet-activating factor (PAF), and N-formyl peptide" | terverifikasi | peptida N-formil berasal dari bakteri (pengetahuan umum, tidak dikutip); narasi: "signals from the wound and from the bacteria" = `disederhanakan` |

**Subjek yang akan digambar** (dengan id klaim). Acuan rupa dari kreator: `04-kunci-visual/acuan-subjek/` (7 gambar, selisihnya dengan klaim di `catatan.md` di folder itu).

- **Neutrofil (L1, protagonis):** bulat saat beredar, sekitar 10 sampai 12 µm, sedikit lebih besar dari sel darah merah di sebelahnya (C06); inti berlobus 2 sampai 5 tersambung benang tipis, butiran halus banyak (C06, DeLeo "segmented nuclei connected by thin strands of chromatin"); di jaringan memanjang dengan ujung depan melebar saat merayap (bentuk merayap: `simplified`, tidak ada kutipan bentuk; C12 untuk arah dan kecepatan). Butiran dengan rona hijau (C16).
- **Pembuluh kapiler dan dinding sel endotel:** neutrofil menggelinding, berhenti, merayap, menyelinap di antara dua sel dinding (C10); plasma bocor keluar (C03).
- **Serpihan kayu:** batang berserat di kulit, membawa bakteri dari permukaan kulit (C01, C02; bakteri di serpihan itu sendiri `metaphor` kecil, lihat C02); kulit di sekitarnya memerah dan bengkak (C04).
- **Bakteri (S. aureus):** bola kecil bergerombol seperti anggur, sekitar sepersepuluh diameter neutrofil (C27, C06); hadir hanya bila skenario infeksi (C02 bersyarat).
- **Platelet dan sel mast:** platelet di sumbat luka melepas sinyal (C09); sel mast melepas histamin (C03). Sinyal digambar sebagai awan/jejak berwarna = `metaphor` (C11).
- **Fagositosis dan senjata:** fagosom + lisosom (C13), ledakan oksidan (C14), jaring DNA NET (C15).
- **Nanah (bila infeksi):** neutrofil hidup dan mati, sisa jaringan, fibrin, bakteri, cairan; ujung putih kekuningan dengan rona hijau (C16, C17, C28).
- **Makrofag:** sel besar yang menelan neutrofil mati (C18, C19).
- **Peta tetap:** penampang kulit dengan pembuluh di bawah serpihan, penanda waktu menit → jam → hari 1 sampai 3 (C09).

**Miskonsepsi umum:**

- "Nanah itu kotoran atau bakteri." Isinya terutama sel darah putihmu sendiri, hidup dan mati, bercampur sisa jaringan, fibrin, dan bakteri (C17, C28).
- "Tubuh mendorong keluar serpihan sendiri." Hanya serpihan dangkal kecil yang disebut terlepas bersama pengelupasan kulit (C21); pendorongan lewat nanah tidak ditemukan di sumber yang dicek (C34).
- "Setiap serpihan berakhir dengan nanah." Nanah muncul bila terjadi infeksi (C04, C28).
- "Neutrofil adalah yang pertama bertindak." Makrofag penjaga sudah ada di jaringan; neutrofil bala bantuan pertama dari darah (C08).
- "Semua sel darah putih sama." Neutrofil, makrofag, monosit berbeda bentuk dan tugas (C06, C19).
- "Radang = infeksi." Radang adalah respons tubuh terhadap cedera, bisa tanpa infeksi (OS21: "even in the absence of breaks in physical barriers"; dipakai hati-hati, `disederhanakan`).
- "Sel darah putih hidup lama sebagai penjaga." Neutrofil beredar kurang dari sehari (C07).

**Belum pasti / sengaja tidak dipakai:**

- C34 (serpihan didorong keluar lewat nanah), C25 (waktu membelah bakteri), seberapa sering NET di luka serpihan manusia (C15 catatan).
- Kecepatan dan kerumunan (C12) berasal dari tikus.
- Nasihat cara mencabut serpihan, antibiotik, kapan ke dokter: di luar cakupan (TRACK "Tidak akan dibahas").
- Jerawat dan perawatan kulit: tidak dijadikan judul atau gambar pembuka (dekat dengan konten kesehatan/kosmetik).

**Anggaran konsep (usulan untuk brief, revisi):** konsep baru untuk long-form: radang, pembuluh kapiler, neutrofil, jejak kimia (kemotaksis, diucapkan "chemical trail"), menelan (fagositosis, diucapkan "swallow"), makrofag = 6. Bakteri dan nanah dianggap kata sehari-hari, tetapi tetap digambar dan dijelaskan isinya. Jaring DNA (NET) dipilih di brief: hanya di Short, atau jadi konsep ke-7 di long-form. Histamin, sel mast, IL-8, selektin, integrin, MPO tidak diucapkan.

## Verifikasi feedback eksternal (2026-12-04)

Dua tinjauan dari luar repo ditempel kreator. Dicek dengan deskripsi resmi video (YouTube Data API), metadata API, dan sumber primer. Transkrip tidak bisa diambil di sesi ini, jadi kutipan "hook aktual" dari tinjauan yang tidak cocok dengan deskripsi tetap `belum terverifikasi`.

| Poin feedback | Hasil cek | Tindakan |
| --- | --- | --- |
| 1Cell1Life dan WHYSCOPE sudah membahas hampir seluruh mekanisme (keluar pembuluh, hipoklorit, NET, isi nanah, MPO, makrofag, 100 miliar per hari) | **Benar** menurut deskripsi kedua video (makrofag hanya di 1Cell1Life) | Tabel struktur, pola 4, dan celah ditulis ulang |
| Blender4u Hunts menyebut keluar pembuluh, reseptor, aktin, NET; What If tidak memperlihatkan sel keluar pembuluh | **Benar** menurut deskripsi | Tabel struktur diperbaiki |
| Brain Maze Hunts menjelaskan aktin dan opsonisasi | Deskripsi hanya menyebut jejak kimia, mengepung, enzim, fagositosis; sisanya `belum terverifikasi` | Tidak dipakai |
| Phy The Neutrophil sebenarnya tentang makrofag | **Benar** menurut deskripsi | Dicatat di tabel |
| Qualora "berhenti di permukaan" | **Keliru**: deskripsinya menjelaskan pembuluh melebar, sel keluar, menelan, mati, tumpukan dengan kuman, jaringan mati, cairan, lalu dipagari (abses) | Tidak diikuti |
| Koreksi umur +1 hari (1Cell1Life 41, Blender4u Hunts 33, Phy 52) | Selisihnya karena zona waktu: tanggal UTC 10-24, 11-01, 10-13 adalah 10-25, 11-02, 10-14 di Asia/Jakarta (konvensi kit) | Umur tetap; konvensi ditulis di atas tabel |
| Hook aktual per video | Yang cocok dengan awal deskripsi dipakai (Blender4u Pimple, Blender4u Hunts, What If, WHYSCOPE, Bay Denek). Kutipan Spanyol 1Cell1Life dan kalimat pembuka Danny Studio tidak cocok dengan deskripsi | Kolom tabel diganti "pembuka menurut deskripsi" |
| C21: serpihan dangkal lepas bersama pergantian kulit, yang dalam jadi granuloma | Sebagian didukung: Cincinnati Children's (dangkal, kecil, tidak nyeri) dan AAFP (granuloma). "Terdorong keluar saat kantung nanah pecah" tidak ditemukan | C21 dipecah jadi C21 (`disederhanakan`) dan C34 (`belum`) |
| S. aureus kokus bergerombol, 0,5 sampai 1 µm | Didukung dua sumber kelas 2 | Ditambah C27 |
| Serpihan tidak otomatis menyebabkan infeksi atau nanah; isi nanah lebih dari neutrofil mati | **Benar** (OS21 radang tanpa infeksi; Kobayashi 2015) | C17 diperjelas, ditambah C28, nanah jadi klimaks bersyarat |
| C02 30% di hidung tidak membuktikan serpihan membawa S. aureus | **Benar** | Catatan C02 diperbaiki |
| 100 miliar adalah granulosit, bukan neutrofil saja | **Benar** (kutipan DeLeo) | C07 jadi `disederhanakan` |
| Neutrofil "diprogram mati" terlalu mutlak; "come and die for it" menyesatkan | **Benar** (C26, DeLeo sitolisis) | C18 diberi catatan; hook draf ditarik |
| Hook usulan "millions of cells are tearing through your blood vessel walls" | "millions" dalam menit tidak bersumber, "tearing" salah (menyelinap di antara sel, C10) | Tidak dipakai |
| Struktur long-form sekitar 5 menit | Bertentangan dengan rencana V2 dan TRACK (8 sampai 10 menit, terkunci) | Tidak diikuti; urutan babak (breach, alarm, escape, hunt, cost, white stuff) dibawa ke brief sebagai bahan |
| Anggaran konsep: bakteri dan nanah bukan konsep baru, NET hanya di Short | Masuk akal; keputusan di brief | Lihat anggaran di atas |
| Median per format dan umur, data publik tidak membuktikan CTR/AVD, komentar teratas tidak representatif | **Benar** | Paragraf batas kesimpulan ditambah; median per format tidak dihitung ulang di siklus ini |
| View count YouTube sejak 24 Agustus 2026 menghitung autoplay | Tidak dicek dan tidak memengaruhi keputusan | Tidak dipakai |
| Tonton minimal 3 video outlier sebelum naskah | Video tidak bisa dibuka di sesi agent (YouTube ditolak). Deskripsi sudah menjawab pertanyaan utamanya (mekanisme sudah ada di kompetitor) | Bila kreator mau, tonton 1Cell1Life, Blender4u Hunts, dan satu Short serpihan sebelum menyetujui naskah |
| Ukur keputusan A dari CTR per sumber traffic, retensi 30 detik, retensi di adegan keluar pembuluh dan menjelang nanah | Selaras dengan rencana V2 | Dicatat untuk langkah analitik siklus 002 |

## Sumber

URL ada di kolom sumber tabel klaim. Data outlier: `01-outlier-youtube.md`. Komentar diambil 2026-12-04 lewat YouTube Data API, diparafrasa tanpa nama.

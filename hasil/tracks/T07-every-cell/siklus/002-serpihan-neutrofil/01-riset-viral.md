# Riset viral: T07 siklus 002

Tanggal: 2026-12-04 · Niche: biologi sel manusia (Every Cell in Your Body) · Learnings yang dibaca: ya (`learnings.md` T07: baru aturan uji dan arahan kreator dari 001, belum ada data; `learnings-global.md`)

Topik sudah dikunci rencana V2: **variasi B, satu kejadian pertahanan**: long-form bakteri masuk lewat luka kecil dan yang dilakukan neutrofil, 2 Shorts potongan, hook kejadian ("You just got a splinter"). Yang dipilih di file ini adalah sudut di dalam topik itu.

Metode: YouTube Data API (tabel lengkap di `01-outlier-youtube.md`: 8 kata kunci, 156 kandidat, 120 outlier, banyak di luar topik seperti potongan rambut dan GTA). Komentar diambil lewat API (sampai 100 komentar teratas per video, disaring yang bertanya atau bereaksi). **Thumbnail tidak diperiksa, transkrip dan video tidak dibuka**, jadi kolom hook berisi `belum terverifikasi` kecuali yang terbaca dari judul. Sumber fakta dibuka di browser bawaan (PMC, PubMed) dan lewat fetch (OpenStax, AAFP, CDC, MSD) pada 2026-12-04.

## Outlier

Umur dihitung per 2026-12-04. Dipilih yang relevan dengan luka, neutrofil, dan nanah.

| Video | Channel (subscriber) | View | Median channel | Rasio | Umur | Pola judul | Hook (kalimat pertama) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [What Happens Inside Your Skin When You Pop A Pimple](https://www.youtube.com/watch?v=y-Q0LO7iXGc) (1:44) | Blender4u (14,2 rb) | 1.897.359 | 6.275 | 302x | 45 hari | "what happens inside" + tindakan sehari-hari | belum terverifikasi |
| [La punta blanca de tu grano son células tuyas, muertas](https://www.youtube.com/watch?v=C1EKNoBzl28) (2:25, Spanyol) | 1Cell1Life (129 rb) | 1.947.004 | 28.034 | 69,5x | 40 hari | tebakan dipatahkan ("ujung putih = selmu yang mati") | belum terverifikasi |
| [This Is How Your Body Fights the Flu](https://www.youtube.com/watch?v=w-D1a12-Pww) (2:52) | The Brain Maze (456 rb) | 1.094.579 | 16.997 | 64,4x | 38 hari | "this is how your body" | belum terverifikasi |
| [Kıymık Batınca İçeride Ne Olur?](https://www.youtube.com/watch?v=B0HkUBGcU9o) (0:38, Turki) | Bay Denek (19,7 rb) | 415.530 | 56.859 | 7,3x | 31 hari | "apa yang terjadi di dalam saat serpihan masuk" | belum terverifikasi |
| [How Your Body Hunts Bacteria](https://www.youtube.com/watch?v=SCHwU4_hVl0) (0:52) | The Brain Maze (456 rb) | 297.074 | 16.997 | 17,5x | 39 hari | pemburu dan mangsa | belum terverifikasi |
| [The Immune System's Hungriest Soldier](https://www.youtube.com/watch?v=OdBQGtbUZxI) (30:36) | Phy The Neutrophil (121 rb) | 164.935 | 12.152 | 13,6x | 51 hari | julukan sel | belum terverifikasi |
| [What if a white blood cell found you?](https://www.youtube.com/watch?v=myhTTn00D-0) (1:27) | What If Animations (6,2 rb) | 141.990 | 302 | 471x | 61 hari | "what if" + sudut pandang bakteri | belum terverifikasi |
| [Types of White Blood Cells, Immune Cells Types & Role](https://www.youtube.com/watch?v=pETqJ1nJKSI) (8:01) | Demystifying Science (85,2 rb) | 101.533 | 8.659 | 11,7x | 53 hari | daftar jenis | belum terverifikasi |
| [How One White Blood Cell Hunts Bacteria](https://www.youtube.com/watch?v=VZZs3Lm3_yE) (1:32) | Blender4u (14,2 rb) | 99.182 | 6.275 | 15,8x | 32 hari | ikuti satu sel | belum terverifikasi |
| [The White Tip of a Pimple Isn't Oil. It's Dead Soldiers.](https://www.youtube.com/watch?v=ch076SZQXzw) (2:14) | WHYSCOPE (323) | 84.660 | 1.657 | 51,1x | 29 hari | tebakan dipatahkan | belum terverifikasi |
| [Pus Is Full of Dead White Blood Cells](https://www.youtube.com/watch?v=-IMSstsUIQA) (0:25) | Qualora (1,9 rb) | 32.101 | 696 | 46,2x | 35 hari | fakta jijik langsung di judul | belum terverifikasi |
| [How Your Body Pushes Out a Splinter](https://www.youtube.com/watch?v=wchcZZXePys) (0:26) | Danny Studio (67) | 28.942 | 1.397 | 20,7x | 53 hari | "how your body" + serpihan | belum terverifikasi |

Catatan: ada sekitar 15 Short serpihan berbahasa Inggris 5 rb sampai 30 rb view dari channel di bawah 2 rb subscriber dengan judul nyaris sama ("What Happens When a Splinter Gets Stuck Under Your Skin?"); kemungkinan sebagian konten AI massal (`belum terverifikasi`).

### Struktur dan kelemahan (dari judul, durasi, dan komentar; video tidak ditonton)

| Kelompok | Struktur yang terlihat | Kelemahan |
| --- | --- | --- |
| Short serpihan (Danny Studio, Bay Denek, belasan tiruan) | 20 sampai 40 detik, satu kejadian | Banyak judul menjanjikan "tubuh mendorong keluar serpihan"; klaim itu tidak kami temukan di sumber medis (C21). Tidak ada ruang untuk mekanisme |
| Jerawat dan nanah (Blender4u, 1Cell1Life, WHYSCOPE, Qualora) | 25 detik sampai 2,5 menit, payoff "ujung putih = sel mati" | Berhenti di fakta jijik; sel mana, kenapa mati, dan ke mana sisanya tidak dijelaskan (dari judul) |
| Pemburu bakteri (Brain Maze, Blender4u, What If) | satu sel mengejar satu bakteri | Kejar-kejaran tanpa bagaimana sel itu keluar dari pembuluh dan bagaimana ia tahu arah |
| Long-form (Phy 30:36, Demystifying Science 8:01) | ensiklopedia sel atau daftar jenis | Tidak mengikuti satu kejadian dari awal sampai akhir; Phy sangat padat teks (komentar memuji "walls of text") |

## Pola yang berulang

1. **Pola: fakta jijik yang dibalik jadi heroik ("nanah = prajurit yang gugur").** Bukti: 1Cell1Life (69,5x, 1,9 jt), WHYSCOPE (51x), Qualora (46x). Ini satu-satunya kelompok dengan view jutaan di topik ini selain Blender4u.
2. **Pola: tindakan sehari-hari sebagai pintu masuk ("when you pop a pimple", "when a splinter gets stuck").** Bukti: Blender4u (302x), Bay Denek (7,3x, 415 rb), belasan Short serpihan. Pintu masuknya kejadian yang pernah dialami penonton.
3. **Pola: sel imun sebagai pemburu dengan sudut pandang.** Bukti: What If (471x, sudut pandang bakteri), Brain Maze Hunts Bacteria (17,5x), Blender4u Hunts (15,8x). Komentar teratas What If (592 suka) bereaksi pada "film horor terjadi tiap milidetik di darahku".

## Pertanyaan penonton yang belum terjawab (dari komentar)

Sampel kecil, diparafrasa tanpa nama.

- "Dari mana semua isi itu? Kok muat?" (Blender4u, 283 suka): volume nanah butuh penjelasan asal sel (C05, C17).
- "Sel kecil putih yang mirip sel darah itu apa?" (What If): penonton tidak membedakan jenis sel; subtipe harus disebut dan digambar beda.
- "Kenapa jantung berdetak lebih cepat saat bakterinya terancam?" (What If, 341 suka): penonton memperhatikan detail visual yang tidak konsisten. Gambar harus setia ke klaim.
- "Antibodi itu apa?" dan "bagaimana antibiotik bekerja?" (Blender4u Hunts): di luar anggaran; tidak dibahas.
- Penonton Phy meminta video soal jenis-jenis makrofag dan sel dendritik: ada permintaan untuk sel imun lain sebagai seri lanjutan (backlog).

## Celah yang bisa diisi kreator

1. **Satu kejadian diikuti dari menit 0 sampai nanah.** Outlier memotong-motong: Short serpihan berhenti di "tubuh melawan", Short nanah mulai dari ujung putih. Belum ada yang menyambungkan serpihan → alarm → neutrofil keluar pembuluh → membunuh → mati → nanah dalam satu garis waktu.
2. **Bagaimana neutrofil tahu arah dan keluar dari pembuluh.** Menggelinding, berhenti, menyelinap di antara sel dinding pembuluh, lalu mengikuti jejak kimia (C08 sampai C11). Mekanisme ini sangat visual dan tidak terlihat di judul outlier mana pun.
3. **Kematian yang direncanakan.** Neutrofil memang diprogram mati cepat dan dibersihkan makrofag (C12, C17, C18); sebagian melempar DNA-nya sendiri sebagai jaring (C15). Outlier berhenti di "dead soldiers" tanpa "kenapa".
4. **Koreksi jujur soal "tubuh mendorong keluar serpihan".** Sumber medis yang kami buka tidak mendukung klaim itu dan menyebut serpihan kayu sangat memicu radang (C20, C21). Tanpa nasihat medis: cukup "ini yang kami temukan, ini yang tidak".

Batas: hook serpihan sudah dipakai banyak Short 2026 berview kecil. Pembeda harus datang dari garis waktu yang utuh, gambar mekanismenya, dan neutrofil sebagai protagonis, bukan dari judul.

## Usulan sudut

| # | Judul kerja | Hook draf | Kenapa sekarang | Risiko slop |
| --- | --- | --- | --- | --- |
| A | You Just Got a Splinter. Here Is What Happens Next (alternatif: The Next 3 Days Inside a Splinter) | "You just got a splinter. Within minutes, cells you have never heard of start leaving your blood to come and die for it." | Pola 2 (kejadian sehari-hari) + pola 1 (nanah) jadi satu garis waktu; penanda waktu adalah tulang punggung (teknik Kurzgesagt). Sesuai hook yang dikunci V2 | Judul serpihan sudah ramai di Short tiruan; garis waktu bisa jadi daftar tahap kalau tiap tahap tidak memunculkan pertanyaan berikutnya |
| B | The Cell That Dies to Make Pus | "You just got a splinter. The white stuff that shows up two days later is not dirt. It is the cells that came to save you." | Pola 1 adalah kelompok dengan view terbesar (1,9 jt); neutrofil sebagai sel aneh yang mati sesuai program | Mendekati topik jerawat dan perawatan kulit; judul bergantung pada rasa jijik; payoff sudah dipakai outlier |
| C | How a White Blood Cell Escapes Your Blood | "You just got a splinter. The cells that can fix it are inside a pipe, moving fast, and they have to get out." | Celah 2 belum digambar pesaing menurut judul; satu mekanisme dalam (pendalaman teknis) | Paling sempit; permintaan untuk mekanisme ini lebih kecil (outlier ekstravasasi tidak muncul); bisa terasa kuliah |

**Rekomendasi: A, dengan payoff B sebagai klimaks dan mekanisme C sebagai satu pendalaman teknis.** Garis waktu menit 0 → jam → hari 2 sampai 3 memberi struktur yang belum dimiliki outlier, menjaga hook terkunci V2, dan memberi tiga Short alami: (1) neutrofil menyelinap keluar pembuluh (C10), (2) jaring DNA (C15), (3) ujung putih = neutrofil mati (C17). Dua dipilih di brief.

**Keputusan (mode gate `otomatis`, 2026-12-04):** A dipilih sesuai rekomendasi; gate "pilih sudut" bukan pengecualian mode otomatis. Kreator bisa membatalkannya sebelum naskah disetujui. Judul final dan uji A/B diputuskan di brief.

## Riset fakta

Catatan metode: kutipan PMC dan PubMed diambil dari teks halaman yang dibuka di browser bawaan pada 2026-12-04; OpenStax, AAFP, CDC, dan MSD lewat fetch halaman. Halaman NCBI Bookshelf (StatPearls, Janeway) menolak fetch otomatis dan tidak dipakai. Untuk artikel PubMed yang hanya abstraknya dibaca, ditulis "(abstrak)". Studi yang dirujuk di dalam sumber tidak dibuka satu per satu. Tidak ada peninjau berlatar biologi (risiko diterima kreator).

Sumber kunci: [OS21] https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response · [OS18] https://openstax.org/books/anatomy-and-physiology-2e/pages/18-4-leukocytes-and-platelets · [OS4] https://openstax.org/books/anatomy-and-physiology-2e/pages/4-6-tissue-injury-and-aging · [DeLeo] https://pmc.ncbi.nlm.nih.gov/articles/PMC10050134/ (Immunol Rev 2022, "Microbes and the Fate of Neutrophils") · [Ellis] https://pmc.ncbi.nlm.nih.gov/articles/PMC6244748/ (Curr Dermatol Rep 2018, "Immunology of Wound Healing")

| id | Klaim | Sumber (URL) | Kutipan / halaman | Status | Catatan |
| --- | --- | --- | --- | --- | --- |
| C01 | Kulit adalah penghalang utama masuknya mikroorganisme | OS21 | "The primary barrier to the entrance of microorganisms into the body is the skin." | terverifikasi | serpihan = celah di penghalang (kesimpulan langsung) |
| C02 | Staphylococcus aureus hidup di kulit banyak orang; sekitar 30% orang membawanya di hidung; biasanya tidak berbahaya | https://www.cdc.gov/staphylococcus-aureus/about/index.html | "about 30% of people carry in their noses"; "Most of the time, staph does not cause any harm" | terverifikasi | serpihan membawa bakteri dari kulit atau kayu: tidak ada kutipan langsung (lihat C20); narasi "bacteria that already live on your skin" cukup dari C02 |
| C03 | Saat jaringan rusak, sel mast melepas histamin; histamin melebarkan pembuluh dan membuat kapiler bocor sehingga plasma keluar | OS4; OS21 | "mast cells present in tissue degranulate, releasing the potent vasodilator histamine"; "increases the permeability of local capillaries, causing plasma to leak out" | terverifikasi | sel mast = konsep tambahan; bisa digambar tanpa disebut namanya ("alarm cells") |
| C04 | Tanda radang: merah, panas, bengkak, nyeri (kadang hilang fungsi). Merah dan panas dari pelebaran pembuluh, bengkak dari cairan yang bocor, nyeri dari jaringan bengkak yang menekan reseptor nyeri dan dari prostaglandin | OS21; OS4 | "heat, redness, pain, and swelling"; "responsible for the heat and redness"; "swollen tissues squeezing pain receptors" | terverifikasi | jembatan dari yang dirasakan penonton ke yang terjadi di dalam |
| C05 | Neutrofil adalah leukosit paling banyak: 50 sampai 70% dari jumlah leukosit | OS18 | "neutrophils will normally comprise 50–70 percent of total leukocyte count" | terverifikasi | |
| C06 | Ciri neutrofil: diameter 10 sampai 12 µm (lebih besar dari sel darah merah), inti berlobus 2 sampai 5, butiran halus (lilac dengan pewarnaan) | OS18 | "10–12 µm in diameter, significantly larger than erythrocytes"; "may have two to five lobes"; "granules are numerous but quite fine" | terverifikasi | warna lilac = warna pewarnaan, bukan warna asli (sama seperti 001); digambar bergaya |
| C07 | Sumsum tulang membuat sekitar 100 miliar (10^11) granulosit per hari; neutrofil beredar di darah kurang dari sehari, waktu paruh 6 sampai 19 jam | DeLeo | "typically 10^11 per day"; "circulate in the bloodstream for less than a day, with a circulating PMN half-life ranging from 6-19 hours" | terverifikasi | angka untuk granulosit (sebagian besar neutrofil); narasi "about a hundred billion a day" + pembanding |
| C08 | Neutrofil termasuk sel yang paling cepat tiba; di luka, neutrofil adalah sel pertama yang bermigrasi ke dasar luka, dipanggil sinyal seperti IL-8 | Ellis; DeLeo | "neutrophils are the first cells to migrate to the wound bed, brought in by pro-inflammatory signals including IL-8"; "among the first-responder cells" | disederhanakan | OS21: makrofag jaringan yang sudah ada adalah garis pertama, neutrofil datang sesudahnya. Narasi: neutrofil "pertama yang datang dari darah"; makrofag penjaga sudah ada di tempat |
| C09 | Platelet dan sel rusak melepas sinyal bahaya; platelet melepas IL-8 (penarik neutrofil kuat); fase hemostasis berlangsung menit sampai jam, radang hari 1 sampai 3 | Ellis | "Danger signals are released from platelets and damaged cells"; "IL-8, or CXCL8 (a potent neutrophil chemoattractant)"; "hemostasis (minutes to hours after injury), inflammation (days 1–3)" | terverifikasi | penanda waktu video: menit, jam, hari 1 sampai 3 |
| C10 | Leukosit keluar dari pembuluh dengan menyelinap di antara sel dinding pembuluh (emigrasi, diapedesis). Langkahnya: menggelinding, aktivasi, menempel kuat, merayap di dalam pembuluh, lalu menembus dinding di antara atau melalui sel | OS18; https://pubmed.ncbi.nlm.nih.gov/17717539/ (Ley dkk. 2007, abstrak) | "they squeeze through adjacent cells in a blood vessel wall"; "rolling, activation and firm adhesion ... intraluminal crawling and paracellular and transcellular migration" | terverifikasi | nama molekul (selektin, integrin) tidak diucapkan |
| C11 | Neutrofil bergerak mengikuti zat kimia (kemotaksis positif); kemokin dan protein komplemen menarik sel dari jauh | OS18; OS21 | "positive chemotaxis (literally 'movement in response to chemicals')"; "attract cells (chemotaxis) from longer distances" | terverifikasi | analogi "jejak bau" = `metaphor` |
| C12 | Di kulit tikus yang dilukai, neutrofil langsung bergerak lurus ke pusat luka dengan kecepatan 10 sampai 20 µm per menit, lebih cepat dari makrofag/monosit (3 sampai 5 µm per menit), dan berkerumun (swarm); neutrofil saling meneruskan sinyal (LTB4) sehingga kerumunan datang dari jarak lebih dari 200 µm | https://pmc.ncbi.nlm.nih.gov/articles/PMC3879961/ (Lämmermann dkk. 2013, Nature) | "highly directed chemotaxis towards the wound centre at high speeds (10–20 µm min−1)"; "intercellular signal relay among neutrophils"; "from distances >200 µm and formed large clusters" | disederhanakan | data tikus dan luka laser steril; di narasi "in experiments" atau tanpa angka. Pembanding skala: 20 µm per menit ≈ dua kali panjang tubuhnya per menit (dari C06, hitungan sendiri) |
| C13 | Fagositosis: sel menelan bakteri ke dalam fagosom yang lalu menyatu dengan lisosom berisi enzim pencerna | OS21 | "takes the organism inside itself as a phagosome, which subsequently fuses with a lysosome and its digestive enzymes" | terverifikasi | |
| C14 | Neutrofil membunuh dengan oksidan seperti hidrogen peroksida dan defensin yang melubangi membran bakteri; enzim NADPH oksidase membuat superoksida (ledakan respirasi) | OS18; DeLeo | "oxidants such as hydrogen peroxide; and defensins, proteins that bind to and puncture bacterial ... membranes"; "a process known as the respiratory burst" | terverifikasi | "pemutih" sebagai analogi tidak dipakai (MPO menghasilkan asam hipoklorit, tidak dicek di sumber ini) |
| C15 | Neutrofil yang aktif dapat melepas kromatin (DNA) dan protein butiran yang membentuk serat di luar sel (NET); jaring ini mengikat bakteri, mencegah penyebaran, dan membunuhnya | https://pubmed.ncbi.nlm.nih.gov/15001782/ (Brinkmann dkk. 2004, Science, abstrak); DeLeo | "release granule proteins and chromatin that together form extracellular fibers that bind ... bacteria"; "prevents them from spreading" | terverifikasi | DeLeo: pembentukan NET dikaitkan dengan kematian sel (sitolisis). Seberapa sering terjadi di luka serpihan manusia: `belum`, jadi digambar sebagai salah satu senjata, tidak sebagai yang utama |
| C16 | Butiran neutrofil kaya enzim mieloperoksidase (MPO) yang berwarna hijau; MPO sekitar 5% protein neutrofil dan memberi rona hijau pada nanah dan dahak | https://pmc.ncbi.nlm.nih.gov/articles/PMC3545676/ (Klebanoff dkk. 2013) | "green heme enzyme MPO"; "distinctive green tinge that it gives pus and phlegm"; "∼5% of total neutrophil protein" | terverifikasi | nanah hijau juga bisa dari pigmen bakteri tertentu (belum dicek sumber primer); narasi cukup "a tint of green" |
| C17 | Nanah adalah campuran leukosit mati dan cairan yang menumpuk di luka; sisa sel yang menumpuk terlihat sebagai nanah | OS4; OS21 | "a mixture of dead leukocytes and fluid called pus"; "their accumulated cellular remains are visible as pus" | terverifikasi | "kebanyakan neutrofil": didukung Klebanoff (neutrofil sumber MPO nanah) secara tidak langsung → `disederhanakan` bila diucapkan "mostly neutrophils" |
| C18 | Neutrofil diprogram mati cepat lewat apoptosis (nasib bawaan semua neutrofil); sel yang mati ditelan makrofag (eferositosis), dan penelanan ini membantu menutup fase radang | DeLeo; Ellis | "programmed for rapid cell death ... This is the default fate of all neutrophils"; "Local macrophage uptake of apoptotic neutrophils then triggers a transition out of inflammatory phase" | terverifikasi | eferositosis tidak diucapkan |
| C19 | Monosit dari darah berubah menjadi makrofag; makrofag membersihkan sisa di lokasi radang, lalu (bersama sinyal lain) mendorong fibroblas membangun jaringan granulasi | OS21; OS18; Ellis | "more macrophages are recruited to clean up the debris"; "Macrophages are monocytes that have left the circulation"; "signal fibroblasts to lay down granulation tissue" | terverifikasi | perbaikan kulit hanya sebagai penutup singkat (di luar anggaran) |
| C20 | Serpihan kayu, duri, dan benda nabati sangat memicu radang; serpihan yang tertinggal dapat menyebabkan radang, infeksi, reaksi toksik, dan granuloma; serpihan kayu sulit terlihat di rontgen | https://www.aafp.org/pubs/afp/issues/2003/0615/p2557.html (AAFP 2003) | "Wood, thorns, spines, and other vegetative foreign bodies are considered highly inflammatory"; "inflammation, infection, toxic reactions, and granuloma formation" | terverifikasi | sumber 2003; tanpa nasihat cara mencabut |
| C21 | Tubuh mendorong keluar serpihan dengan sendirinya | (tidak ditemukan di AAFP, StatPearls Foreign Body Imaging, MSD) | AAFP hanya menyebut pasien bisa mencabut serpihan dangkal sendiri | belum | judul banyak Short. Tidak diucapkan sebagai fakta; bila disinggung: "sources we checked do not say that" (tanpa saran medis) |
| C22 | Abses adalah kumpulan nanah di ruang jaringan yang tertutup, biasanya karena infeksi bakteri, paling sering S. aureus; jaringan ikat kaya pembuluh dapat mengelilingi jaringan mati, leukosit, dan sisa, sehingga membatasi penyebaran | https://www.msdmanuals.com/professional/infectious-diseases/biology-of-infectious-disease/abscesses | "collections of pus in confined tissue spaces"; "Highly vascularized connective tissue may then surround the necrotic tissue, leukocytes, and debris" | terverifikasi | sumber kelas 2 (manual klinis); dipakai hanya sebagai satu kalimat "kalau tidak selesai, tubuh memagari" atau dibuang |
| C23 | Neutrofil tidak mutlak diperlukan untuk penyembuhan luka normal (model tanpa gangguan), tetapi diperlukan bila risiko infeksi tinggi | Ellis | "neutrophils are not considered an essential cell type in non-impaired wound healing"; "where infection risk is higher, neutrophils are clearly required" | terverifikasi | bahan steelman: radang punya harga (jaringan ikut rusak, DeLeo) dan tidak selalu perlu. Data sebagian dari tikus |
| C24 | Reaksi bawaan tidak spesifik, sehingga jaringan tubuh bisa ikut rusak bersama mikroba | DeLeo | "host tissue can be damaged along with insulting microorganisms" | terverifikasi | steelman / harga |
| C25 | Bakteri membelah tiap sekitar 20 menit di luka | (tidak dicek sumber primer) | | belum | tidak dipakai; ketegangan "bakteri berkembang biak" tanpa angka |
| C26 | Neutrofil di jaringan meradang hidup lebih lama daripada di darah | DeLeo | "focused migration ... and an extended lifespan" | disederhanakan | angka tidak ditemukan; narasi tanpa angka |

**Subjek yang akan digambar** (dengan id klaim):

- **Neutrofil (L1, protagonis):** bulat saat beredar, sekitar 10 sampai 12 µm, sedikit lebih besar dari sel darah merah di sebelahnya (C06); inti berlobus 2 sampai 5 tersambung benang tipis, butiran halus banyak (C06, DeLeo "segmented nuclei connected by thin strands of chromatin"); di jaringan memanjang dengan ujung depan melebar saat merayap (bentuk merayap: `simplified`, tidak ada kutipan bentuk; C12 untuk arah dan kecepatan). Butiran dengan rona hijau (C16).
- **Pembuluh kapiler dan dinding sel endotel:** neutrofil menggelinding, berhenti, merayap, menyelinap di antara dua sel dinding (C10); plasma bocor keluar (C03).
- **Serpihan kayu:** batang berserat di kulit, membawa bakteri dari permukaan kulit (C01, C02; bakteri di serpihan itu sendiri `metaphor` kecil, lihat C02); kulit di sekitarnya memerah dan bengkak (C04).
- **Bakteri (S. aureus):** bulat kecil berkelompok (bentuk kokus bergerombol belum diberi klaim; tambahkan sumber di brief atau gambar sebagai bulatan kecil tanpa label spesies).
- **Platelet dan sel mast:** platelet di sumbat luka melepas sinyal (C09); sel mast melepas histamin (C03). Sinyal digambar sebagai awan/jejak berwarna = `metaphor` (C11).
- **Fagositosis dan senjata:** fagosom + lisosom (C13), ledakan oksidan (C14), jaring DNA NET (C15).
- **Nanah:** tumpukan neutrofil mati + cairan, ujung putih kekuningan dengan rona hijau (C16, C17).
- **Makrofag:** sel besar yang menelan neutrofil mati (C18, C19).
- **Peta tetap:** penampang kulit dengan pembuluh di bawah serpihan, penanda waktu menit → jam → hari 1 sampai 3 (C09).

**Miskonsepsi umum:**

- "Nanah itu kotoran atau bakteri." Sebagian besar sel tubuhmu sendiri yang mati (C17).
- "Tubuh mendorong keluar serpihan sendiri." Tidak ditemukan di sumber yang dicek (C21).
- "Semua sel darah putih sama." Neutrofil, makrofag, monosit berbeda bentuk dan tugas (C06, C19).
- "Radang = infeksi." Radang adalah respons tubuh terhadap cedera, bisa tanpa infeksi (OS21: "even in the absence of breaks in physical barriers"; dipakai hati-hati, `disederhanakan`).
- "Sel darah putih hidup lama sebagai penjaga." Neutrofil beredar kurang dari sehari (C07).

**Belum pasti / sengaja tidak dipakai:**

- C21 (serpihan keluar sendiri), C25 (waktu membelah bakteri), seberapa sering NET di luka serpihan manusia (C15 catatan).
- Kecepatan dan kerumunan (C12) berasal dari tikus.
- Nasihat cara mencabut serpihan, antibiotik, kapan ke dokter: di luar cakupan (TRACK "Tidak akan dibahas").
- Jerawat dan perawatan kulit: tidak dijadikan judul atau gambar pembuka (dekat dengan konten kesehatan/kosmetik).

**Anggaran konsep (usulan untuk brief):** neutrofil, bakteri, radang, pembuluh kapiler, jejak kimia (kemotaksis, diucapkan "chemical trail"), menelan (fagositosis, diucapkan "swallow"), jaring DNA (NET), makrofag, nanah = 9; satu harus digabung atau dibuang di brief (usul: "jaring DNA" hanya di Short, atau bakteri dianggap sudah dikenal penonton). Histamin, sel mast, IL-8, selektin, integrin, MPO tidak diucapkan.

## Sumber

URL ada di kolom sumber tabel klaim. Data outlier: `01-outlier-youtube.md`. Komentar diambil 2026-12-04 lewat YouTube Data API, diparafrasa tanpa nama.

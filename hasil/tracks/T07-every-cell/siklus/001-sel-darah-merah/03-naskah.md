# Naskah: T07 siklus 001

**The Cell That Throws Away Its Brain** (uji A/B dengan "Why Would a Cell Delete Its Own DNA?", rencana di `02-brief.md`)

43 scene, 108 shot, 1496 kata Inggris. Perkiraan durasi 9 sampai 11 menit (belum diukur; sasaran 8 sampai 10, dipastikan setelah TTS). Sumber data mesin: `03-script.json`; arah visual: `03-visual.json`; klaim: `01-riset-viral.md`.

## Ringkasan

- **Janji:** Setelah menonton, penonton bisa menjelaskan bahwa sel darah merah membuang nukleus (pusat kendali berisi DNA), apa yang didapat dan dibayarnya, dan ke mana ia pergi setelah sekitar 120 hari.
- **Opening (s01 sampai s03):** "Right now, your blood is carrying oxygen all over your body. The tiny cells doing that job are missing something. Before they ever reached your blood, they threw away their control center, the cell's so-called brain. Why would your body build a cell that gives up something that important? To find out, we will follow one of these cells from the start, deep inside your bones."
- **Alur:** darah dan oksigen, sesuatu yang hilang, pusat kendali dibuang, pertanyaan, nukleus dan DNA, kurir, hari nol di sumsum, putaran, kenapa (jujur), harga, celah limpa, jawaban dan ajakan.
- **Judul:** The Cell That Throws Away Its Brain / Why Would a Cell Delete Its Own DNA? / The Cell That Throws Away Its Own Nucleus
- **Teks thumbnail:** THREW OUT ITS BRAIN / THREW OUT ITS DNA
- **Shorts:** S1-throws-out-dna (s14, s15, 93 kata); S2-spleen-gap (s37, s38, s39, 114 kata)

## Checklist cerita (`gaya-cerita.md`)

- [x] Scene 1: "your" di momen kunci, 2 kalimat; paradoks tentang "kamu" (rencana V2 variasi A) selesai di s02.
- [x] Metafora "pusat kendali berisi buku petunjuk" di fondasi (s02, s04, s06) dan penutup (s42).
- [x] Tebakan dipatahkan: s08 (sel seaneh ini pasti langka), s20 (memakai oksigen), s27 (biru).
- [x] Mesin insentif: aturan makrofag (s15, s16).
- [x] Callback dengan twist: inti ditelan (s15) kembali sebagai nasib seluruh sel (s40).
- [x] Momen jujur: s28 sampai s32 dan s42 (alasan evolusi belum pasti).
- [x] Penutup membingkai ulang (s42) dan ajakan spesifik ke video serpihan kayu (s43).
- [x] Klaim narasi dan label bersumber (`sources` per scene, C01 sampai C54).
- [x] Subtipe disebut spesifik: sel darah merah mamalia, eritroblas, retikulosit ("young cell"), makrofag.

## Judul terbayar

Pembuangan "pusat kendali / brain" selesai diucapkan pada sekitar kata ke-36 (perkiraan 12 sampai 15 detik). Ambang skill anti-slop adalah 10 detik; gambarnya sudah memperlihatkan keanehan sejak kalimat kedua. Diukur setelah TTS; bila lewat jauh, kalimat s01 dipendekkan. Judul versi DNA terbayar di s02 (gambar) dan s04 (kata "DNA", perkiraan sekitar detik 30).

## Anti-slop teks (dinilai agent, 2026-12-03)

| Dimensi | EN | ID |
| --- | --- | --- |
| Directness | 8 | 8 |
| Rhythm | 7 | 7 |
| Trust | 8 | 8 |
| Authenticity | 7 | 6 |
| Density | 8 | 8 |
| **Total (ambang 35)** | **38** | **37** |

Catatan: dinilai dengan aturan skill `video-anti-slop` lapisan Teks oleh penulis yang sama; ini bukan QA `LULUS`.

## Gate kesiapan visual

- 43 scene punya entri `03-visual.json` versi 2; `build-visual --check` tanpa temuan selain `04-shots.tsx` yang memang belum ditulis (tahap produksi).
- Tidak ada scene dengan `needs`.
- Klaim `belum` (C31, C34, C35) hanya mendukung subjek `metaphor` atau dihindari: dugaan di s28 dan s29 digambar bergaris putus.
- Belum diriset, digambar sebagai token bergaya: warna asli inti, sel punca, rupa dalam alveolus, serat otot, bakteri di teaser s43.
- Gate ini menilai kelengkapan spesifikasi, bukan gambar; gambar dinilai di tahap still.

## Penyederhanaan yang perlu kamu tahu

- "Pusat kendali" disederhanakan dari buku ajar (C54); "brain" adalah julukan awam, dibatasi di s05. Tidak ada otak yang digambar.
- "Sekitar satu menit per putaran" dihitung dari curah jantung dan volume darah (C12).
- "Tidak ada protein baru" adalah inferensi dari hilangnya inti dan ribosom (C24).
- "Tanda makan aku" mewakili fosfatidilserin; "tanda jangan" mewakili protein permukaan (C20, C33).
- Umur sel burung "sekitar empat puluh hari" dari satu ulasan, berbeda antar jenis (C42); naskah tidak menarik sebab-akibat.
- Tidak ada peninjau berlatar biologi (risiko diterima kreator 2026-12-03).

## Naskah

### The missing piece

**s01** (hook)

- EN: Right now, your blood is carrying oxygen all over your body. The tiny cells doing that job are missing something.
- ID: Saat ini darahmu sedang mengantarkan oksigen ke seluruh tubuh. Sel-sel kecil yang mengerjakan tugas itu kehilangan sesuatu.
- Gambar: a stream of red cells through a broad vessel past rounded air sacs into tissue, one cell with a thin yellow rim leading as the protagonist, oxygen beads loading and unloading
- Klaim: C04, C45, C46

**s02** (context)

- EN: Before they ever reached your blood, they threw away their control center, the cell's so-called brain.
- ID: Sebelum sampai ke darahmu, mereka sudah membuang pusat kendalinya, yang sering dijuluki otak sel.
- Gambar: the same yellow-rimmed cell, earlier, inside red marrow and still holding a dark violet control center, pushes it out of its side
- Klaim: C36, C54

**s03** (context)

- EN: Why would your body build a cell that gives up something that important? To find out, we will follow one of these cells from the start, deep inside your bones.
- ID: Kenapa tubuhmu membuat sel yang melepas sesuatu sepenting itu? Untuk tahu jawabannya, kita ikuti satu sel dari awal, jauh di dalam tulangmu.
- Gambar: the yellow-rimmed cell alone in the middle of a dark plum space, the cast-off centre drifting away into shadow
- Klaim: C13, C43

### The control center

**s04** (context)

- EN: That control center is called the nucleus. Inside it sits your DNA, a book of instructions for building proteins, the small tools that do much of a cell's work. Copies of those instructions travel out into the cell, where the building happens.
- ID: Pusat kendali itu disebut nukleus, atau inti sel. Di dalamnya tersimpan DNA-mu, buku petunjuk untuk membuat protein, alat-alat kecil yang mengerjakan banyak tugas sel. Salinan petunjuk itu dikirim keluar ke badan sel, tempat protein dirakit.
- Gambar: cutaway of a large cell with its violet nucleus at the centre drawn as a small lit control room
- Klaim: C37, C49, C54

**s05** (context)

- EN: The brain nickname only goes so far, because your red cells keep working for months without it. Their job is to be couriers, picking up oxygen in your lungs, handing it over to the rest of you, and helping carry carbon dioxide back.
- ID: Julukan otak itu ada batasnya, karena sel darah merahmu tetap bekerja berbulan-bulan tanpanya. Tugas mereka adalah menjadi kurir: mengambil oksigen di paru-paru, menyerahkannya ke bagian tubuh lain, dan ikut membawa pulang karbon dioksida.
- Gambar: the yellow-rimmed disc with its empty centre glides past a ring of day pegs lighting one after another
- Klaim: C01, C45, C46, C50

**s06** (context)

- EN: Inside each one, the cargo rides on hemoglobin, a protein with iron in it that grabs oxygen. The more of it a cell can hold, the more places there are for oxygen. Keep that in mind, along with the instruction book.
- ID: Di dalam tiap sel, muatan itu menumpang pada hemoglobin, protein berisi besi yang menangkap oksigen. Makin banyak yang muat di dalam sel, makin banyak tempat bagi oksigen. Ingat itu, bersama buku petunjuknya.
- Gambar: push into the coral disc: a dense field of small four-lobed hemoglobin shapes, one in the foreground with a warm iron centre catching an oxygen bead
- Klaim: C45, C53

### The route

**s07** (context)

- EN: Here is the route we will follow. It starts in the marrow inside your bones, passes through your lungs and a working muscle, and often ends in an organ called the spleen. A red blood cell that reaches your blood lasts about a hundred and twenty days.
- ID: Inilah rute yang akan kita ikuti. Mulainya di sumsum di dalam tulangmu, lewat paru-paru dan otot yang sedang bekerja, dan sering berakhir di organ bernama limpa. Sel darah merah yang sampai ke darah bertahan sekitar seratus dua puluh hari.
- Gambar: a circular vessel canal seen from above as a miniature landscape with four places on its banks, a coral cell floating at the start
- Klaim: C13, C43, C44

**s08** (context)

- EN: You might think a cell this odd must be rare. You carry about twenty-five trillion of them, around eighty-four percent of all your cells by count. Each one is so tiny that more than a hundred, lined up edge to edge, would fit across a single millimeter.
- ID: Kamu mungkin mengira sel seaneh ini pasti langka. Kamu membawa sekitar dua puluh lima triliun, kira-kira delapan puluh empat persen dari seluruh selmu menurut jumlah. Masing-masing begitu kecil sampai lebih dari seratus, dijajarkan tepi ke tepi, muat di rentang satu milimeter.
- Gambar: twilight terraces crowded with assorted body cells that have violet centres, the single yellow-rimmed red cell standing apart as if it were the odd one
- Klaim: C02, C04

### Day zero

**s09** (rehook)

- EN: So where does a cell go to lose its nucleus? Crack open a spongy bone and you find a lattice full of small spaces. In some of those spaces sits red marrow, where your blood is made.
- ID: Lalu di mana sebuah sel melepas intinya? Buka sepotong tulang spons dan kamu menemukan kisi penuh rongga kecil. Di sebagian rongga itu ada sumsum merah, tempat darahmu dibuat.
- Gambar: the coral cell on the route map hovers over the bone place, a question of light circling its missing nucleus
- Klaim: C13, C43

**s10** (body)

- EN: Parent cells there keep dividing. One line of their offspring is headed for the job of red blood cell, and early on each of those is large, round, and built around a big nucleus.
- ID: Sel induk di sana terus membelah. Satu garis keturunannya menuju tugas sebagai sel darah merah, dan pada awalnya masing-masing besar, bulat, dan berpusat pada inti yang besar.
- Gambar: a single rounded parent cell on a marrow ledge splits into two, then one daughter moves to a lit side path
- Klaim: C13, C40

**s11** (body)

- EN: These young cells often gather in a ring around one very large cell. That big one is a macrophage, a cell built to swallow and digest things. It reaches out with soft arms and holds the young cells close.
- ID: Sel-sel muda ini sering berkumpul membentuk cincin di sekitar satu sel yang sangat besar. Si besar itu makrofag, sel yang bertugas menelan dan mencerna. Ia menjulurkan lengan lunak dan mendekap sel-sel muda itu.
- Gambar: young round cells drift in from the marrow pocket and settle into a ring around an empty center where a large shadow rises
- Klaim: C38

**s12** (body)

- EN: The macrophage passes them iron and signals while they grow. Each young cell divides several more times, and hemoglobin piles up inside it.
- ID: Makrofag menyalurkan besi dan sinyal kepada mereka selagi mereka tumbuh. Tiap sel muda membelah beberapa kali lagi, dan hemoglobin menumpuk di dalamnya.
- Gambar: close view of one macrophage arm handing small dark iron beads and soft light pulses to a ringed young cell
- Klaim: C40, C48

**s13** (body)

- EN: Meanwhile the nucleus is changing. Its DNA packs tighter and tighter until the whole thing shrinks to a small, dark ball, about a tenth of its first volume.
- ID: Sementara itu intinya berubah. DNA di dalamnya memadat makin rapat sampai seluruh inti menyusut menjadi bola kecil yang gelap, sekitar sepersepuluh volume awalnya.
- Gambar: push into one young cell: a large violet nucleus with loose looping threads
- Klaim: C48

**s14** (body, Short S1-throws-out-dna)

- EN: Inside your bone marrow, a young red blood cell is about to push out its own control center, DNA and all. The shrunken nucleus slides to one side, and a ring of protein threads tightens around the neck behind it. Then the nucleus is squeezed out in a bulge, wrapped in a little membrane, and breaks away.
- ID: Di dalam sumsum tulangmu, sebuah sel darah merah muda akan mendorong keluar pusat kendalinya sendiri, beserta DNA di dalamnya. Inti yang sudah menyusut bergeser ke satu sisi, lalu cincin benang protein mengencang di leher di belakangnya. Inti itu pun terperas keluar dalam sebuah tonjolan, terbungkus selaput kecil, lalu terlepas.
- Gambar: hero shot: one young coral cell large in frame inside the marrow ring, its dark nucleus glowing at the center and already drifting
- Klaim: C36

**s15** (body, Short S1-throws-out-dna)

- EN: That cast-off package carries a signal on its surface that works like a label saying eat me. The big macrophage nearby takes it in whole. In your body, this happens about two million times a second.
- ID: Bungkusan yang dibuang itu membawa sinyal di permukaannya yang bekerja seperti label bertuliskan makan aku. Makrofag besar di dekatnya menelannya utuh. Di tubuhmu, ini terjadi sekitar dua juta kali per detik.
- Gambar: the wrapped nucleus tumbling free, small bright tags rising from its membrane
- Klaim: C39

**s16** (body)

- EN: The macrophage follows a simple rule here. Whatever wears that signal gets taken in. The young cell has kept its own useful surface proteins, including one that tells macrophages to leave it alone.
- ID: Di sini makrofag mengikuti aturan sederhana. Apa pun yang memakai sinyal itu ditelan. Sel muda menyimpan protein permukaan yang berguna baginya, termasuk satu yang menyuruh makrofag membiarkannya.
- Gambar: the macrophage between a tagged package on one side and an untagged coral cell on the other, its arms hovering over both
- Klaim: tanpa klaim (ajakan)

### The finished courier

**s17** (rehook)

- EN: What is left has no nucleus, and it still is not finished. It slips out of the marrow into your blood carrying leftover machinery, including protein builders and small power stations that use oxygen.
- ID: Yang tersisa tidak punya inti, dan ia masih belum jadi. Ia menyelinap keluar dari sumsum ke darah sambil membawa sisa mesin, termasuk perakit protein dan pembangkit tenaga kecil yang memakai oksigen.
- Gambar: a slightly lumpy coral young cell leaves the marrow ring and heads for the thin vessel wall
- Klaim: tanpa klaim (ajakan)

**s18** (body)

- EN: Over the next day or two it clears all of that out. It also sheds twenty to thirty percent of its outer membrane on the way to its final shape.
- ID: Dalam satu atau dua hari berikutnya, semua itu dibersihkan. Ia juga melepas dua puluh sampai tiga puluh persen selaput luarnya dalam perjalanan menuju bentuk akhirnya.
- Gambar: inside the drifting young cell, small bubbles wrap each leftover and carry it out through the surface
- Klaim: tanpa klaim (ajakan)

**s19** (body)

- EN: What comes out is a disc about seven or eight thousandths of a millimeter across, thick around the rim and thin in the middle. It has no hole, only a dent on each side. That shape gives gases more surface to cross than a ball of the same width would.
- ID: Hasilnya sebuah cakram berdiameter sekitar tujuh atau delapan per seribu milimeter, tebal di tepi dan tipis di tengah. Tidak ada lubang, hanya cekungan di tiap sisi. Bentuk itu memberi gas permukaan lintas yang lebih luas daripada bola dengan lebar yang sama.
- Gambar: the finished coral disc turns slowly on a twilight plinth of tissue, thick rim and dented center clear in side light
- Klaim: C04

**s20** (body)

- EN: You might expect a cell loaded with oxygen to use some of it. It uses none. With the power stations gone, it makes energy another way, so the whole load can be delivered.
- ID: Kamu mungkin mengira sel yang penuh oksigen akan memakai sebagiannya. Ia tidak memakai sama sekali. Setelah pembangkit tenaganya hilang, ia membuat energi dengan cara lain, sehingga seluruh muatan bisa diantar.
- Gambar: a faint ghost version of the cell sips from its own oxygen beads
- Klaim: tanpa klaim (ajakan)

**s21** (body)

- EN: One finished cell can hold about three hundred million hemoglobin molecules. Each carries up to four oxygen molecules, which adds up to more than a billion in a single cell. On our route, the courier has left the marrow and its working life has begun.
- ID: Satu sel yang sudah jadi bisa memuat sekitar tiga ratus juta molekul hemoglobin. Tiap molekul membawa sampai empat molekul oksigen, sehingga jumlahnya lebih dari satu miliar dalam satu sel. Di rute kita, si kurir sudah meninggalkan sumsum dan masa kerjanya dimulai.
- Gambar: deep inside the disc, ranks of hemoglobin shapes recede into the distance
- Klaim: tanpa klaim (ajakan)

### The round trip

**s22** (rehook)

- EN: The first stop is a lung, where blood runs past tiny air sacs behind a very thin wall. Oxygen drifts across, enters the red cell, and locks onto the iron in its hemoglobin. The blood turns a bright red.
- ID: Perhentian pertama adalah paru-paru, tempat darah lewat di samping kantong udara kecil yang dibatasi dinding sangat tipis. Oksigen menyeberang, masuk ke sel darah merah, dan mengunci pada besi di hemoglobinnya. Darah berubah menjadi merah terang.
- Gambar: clusters of rounded air sacs wrapped by fine vessels, our disc entering one of them
- Klaim: C11, C45

**s23** (body)

- EN: Your heart then pushes it out into the body. At rest, your blood makes a full round trip in roughly a minute, so this cell will pass through your heart again and again for months.
- ID: Lalu jantungmu mendorongnya ke seluruh tubuh. Saat istirahat, darahmu menempuh satu putaran penuh dalam kira-kira satu menit, jadi sel ini akan melewati jantungmu berulang-ulang selama berbulan-bulan.
- Gambar: cutaway of a beating heart chamber as a great rounded hall, the disc swept through an opening valve
- Klaim: C12

**s24** (body)

- EN: In wide vessels, red cells can stack up like a roll of coins. Then the road narrows into capillaries, your thinnest blood tubes, and many of them are narrower than the cell itself.
- ID: Di pembuluh lebar, sel darah merah bisa bertumpuk seperti gulungan koin. Lalu jalannya menyempit menjadi kapiler, pipa darah paling tipis yang kamu punya, dan banyak di antaranya lebih sempit daripada selnya sendiri.
- Gambar: discs line up face to face into short stacks drifting down a broad vessel
- Klaim: C10, C51

**s25** (body)

- EN: The cell does not get stuck. A springy mesh of proteins under its surface lets it fold in on itself, squeeze through, and spring back on the other side.
- ID: Selnya tidak tersangkut. Jalinan protein yang lentur di bawah permukaannya membuatnya bisa melipat, menyusup lewat, dan memantul kembali di sisi lain.
- Gambar: the disc meets the narrow mouth, pauses and presses against the wall
- Klaim: C10

**s26** (body)

- EN: Here, beside a working muscle, oxygen is being used up fast. The hemoglobin lets go, oxygen slips out through the thin capillary wall, and the muscle puts it to work.
- ID: Di sini, di samping otot yang sedang bekerja, oksigen cepat terpakai. Hemoglobin melepas pegangannya, oksigen keluar menembus dinding kapiler yang tipis, dan otot memanfaatkannya.
- Gambar: striped muscle fibers pull and relax beside the capillary, their stores of oxygen beads running low
- Klaim: C46

**s27** (body)

- EN: The cell heads back a darker, duskier red. It never turns blue. Then the lungs load it again, and the loop repeats day after day.
- ID: Sel itu pulang dengan warna merah yang lebih gelap dan redup. Ia tidak pernah menjadi biru. Lalu paru-paru mengisinya lagi, dan putaran itu berulang hari demi hari.
- Gambar: the disc leaves the muscle in a deep wine red, flowing back up a returning vessel
- Klaim: C11, C12

### Why delete it

**s28** (rehook)

- EN: Now back to the question from the start: why give up the DNA at all? Scientists have good suspicions about this, and no proof that settles it.
- ID: Sekarang kembali ke pertanyaan awal: kenapa DNA itu harus dilepas? Ilmuwan punya dugaan yang masuk akal soal ini, tanpa bukti yang menuntaskannya.
- Gambar: the axolotl mascot sits on the shelf beside the closed instruction book, looking from the book to a passing coral disc
- Klaim: tanpa klaim (ajakan)

**s29** (body)

- EN: One idea is that a cell without a nucleus bends more easily through narrow capillaries and is less likely to block them. Another is that losing the nucleus frees room for hemoglobin.
- ID: Satu dugaan: sel tanpa inti lebih mudah menekuk lewat kapiler sempit dan lebih kecil kemungkinannya menyumbat. Dugaan lain: hilangnya inti memberi ruang bagi hemoglobin.
- Gambar: first plinth unveiled as a model: two glass capillaries, a cell with a hard ball inside snagging in one, a plain disc passing the other, both in sketchy dashed style marked as idea
- Klaim: tanpa klaim (ajakan)

**s30** (body)

- EN: Then look at a bird. Its red blood cells are ovals, and they keep their nucleus. Only mammals push theirs out.
- ID: Lalu lihat burung. Sel darah merahnya lonjong, dan intinya tetap disimpan. Hanya mamalia yang mendorong intinya keluar.
- Gambar: a small bird perches on a branch of tissue-like coral beside the plinths, a drop of its blood enlarging into view
- Klaim: C41

**s31** (body)

- EN: That is awkward for the idea about room. Bird blood carries a similar amount of hemoglobin to ours, packed into its cells at a similar concentration. One possible reason is that birds can put hemoglobin inside the nucleus too.
- ID: Ini merepotkan dugaan soal ruang. Darah burung membawa hemoglobin dalam jumlah yang mirip dengan darah kita, dengan kepekatan yang juga mirip di dalam selnya. Salah satu kemungkinannya, burung bisa menaruh hemoglobin di dalam inti juga.
- Gambar: the second plinth model wobbles on its base
- Klaim: tanpa klaim (ajakan)

**s32** (body)

- EN: Bird red cells also have a shorter run, around forty days against your hundred and twenty. Different animals differ in many ways, so that proves nothing by itself. Why mammals alone throw the nucleus out is still an open question.
- ID: Sel darah merah burung juga berumur lebih pendek, sekitar empat puluh hari dibanding seratus dua puluh harimu. Hewan yang berbeda berbeda dalam banyak hal, jadi itu sendiri tidak membuktikan apa pun. Kenapa hanya mamalia yang membuang intinya masih menjadi pertanyaan terbuka.
- Gambar: two day rings laid on the ground: a short one for the bird with the oval cell, a long one for the human disc
- Klaim: C42

### The price

**s33** (rehook)

- EN: What is certain is the price. Without a nucleus, a red blood cell can never divide. When you need more, the only source is new cells made from the parent cells in your marrow.
- ID: Yang pasti adalah harganya. Tanpa inti, sel darah merah tidak akan pernah bisa membelah. Kalau kamu butuh lebih banyak, sumbernya hanya sel baru yang dibuat dari sel induk di sumsummu.
- Gambar: the instruction book lies behind on its shelf, a gap growing between it and the departing disc
- Klaim: tanpa klaim (ajakan)

**s34** (body)

- EN: The instruction book is gone, and so are the builders that read its copies. That means no new proteins. The tools it left the marrow with have to last.
- ID: Buku petunjuknya hilang, begitu pula para perakit yang membaca salinannya. Artinya tidak ada protein baru. Alat yang dibawanya dari sumsum harus awet.
- Gambar: inside the disc: an empty shelf where the book stood and empty benches where builders worked
- Klaim: C49

**s35** (body)

- EN: Its working life is rough. As the months pass, small bubbles of membrane pinch off, and the cell can lose as much as a fifth of its surface. It also gets less bendy.
- ID: Masa kerjanya keras. Seiring bulan berlalu, gelembung kecil selaput terlepas, dan sel bisa kehilangan sampai seperlima permukaannya. Ia juga makin kurang lentur.
- Gambar: the disc buffeted in fast flow, knocking against a bend of the vessel
- Klaim: C26

**s36** (body)

- EN: On our route, the day marker creeps toward a hundred and twenty. The courier now has less spare skin to fold with than the day it left the marrow.
- ID: Di rute kita, penanda hari merayap mendekati seratus dua puluh. Kurir itu sekarang punya lebih sedikit selaput cadangan untuk melipat dibanding saat meninggalkan sumsum.
- Gambar: the canal map at dusk, marker near the end of the day ring, the disc moving a little slower
- Klaim: C26

### The gap

**s37** (rehook, Short S2-spleen-gap)

- EN: Your red blood cells have to survive a tight test inside your spleen, an organ that filters your blood. In one part of it, they must squeeze through slits in a vessel wall that average less than a thousandth of a millimeter high. The cell trying to get through is about seven or eight thousandths across.
- ID: Sel darah merahmu harus lolos ujian sempit di dalam limpa, organ yang menyaring darahmu. Di salah satu bagiannya, mereka harus menyusup lewat celah di dinding pembuluh yang tinggi rata-ratanya kurang dari seperseribu milimeter. Sel yang mencoba lewat lebarnya sekitar tujuh atau delapan per seribu milimeter.
- Gambar: hero shot: a coral disc already hurtling toward a wall with a very thin slit inside the dark red spleen tissue
- Klaim: C04, C44

**s38** (body, Short S2-spleen-gap)

- EN: A young cell folds, pours itself through the gap, and pops out the other side. An old cell that has lost surface and stiffened may not make it.
- ID: Sel muda melipat, mengalir lewat celah itu, dan muncul di sisi lain. Sel tua yang sudah kehilangan permukaan dan mengeras bisa jadi tidak lolos.
- Gambar: a young disc stretches into a thin tongue, threads the slit and reinflates on the far side
- Klaim: C26

**s39** (body, Short S2-spleen-gap)

- EN: Cells that are held back can be swallowed by macrophages waiting there. The macrophages of your liver and spleen remove more than a hundred billion worn-out red cells a day.
- ID: Sel yang tertahan bisa ditelan makrofag yang menunggu di sana. Makrofag di hati dan limpamu menyingkirkan lebih dari seratus miliar sel darah merah aus setiap hari.
- Gambar: a large macrophage in the fiber mesh beside the slit reaches out and draws the wedged cell in
- Klaim: C44

**s40** (payoff)

- EN: Remember the nucleus that was swallowed on day zero. About a hundred and twenty days later, the rest of the cell ends up inside a macrophage too. Scientists are still sorting out which signals matter most at that final moment.
- ID: Ingat inti yang ditelan pada hari nol. Sekitar seratus dua puluh hari kemudian, sisa selnya juga berakhir di dalam makrofag. Ilmuwan masih menelusuri sinyal mana yang paling menentukan pada saat terakhir itu.
- Gambar: split memory: on the left the day zero swallow of the violet nucleus replayed in faded tones
- Klaim: tanpa klaim (ajakan)

**s41** (body)

- EN: The iron from its hemoglobin can be stored, or carried back to the red marrow for new cells. There, new young cells are already filling up with hemoglobin.
- ID: Besi dari hemoglobinnya bisa disimpan, atau dibawa kembali ke sumsum merah untuk sel-sel baru. Di sana, sel-sel muda yang baru sudah mulai terisi hemoglobin.
- Gambar: dark iron beads leave the macrophage on a carrier boat shape, some into a storage vault in the liver, others down the canal toward bone
- Klaim: C47, C48

### The answer

**s42** (payoff)

- EN: So why would a cell throw out its control center, DNA and all? The deepest reason is still being worked out. The trade is easier to see: the cell leaves its instruction book behind, makes more room inside, and goes to work for about four months with the tools it already has.
- ID: Jadi kenapa sebuah sel membuang pusat kendalinya, beserta DNA-nya? Alasan terdalamnya masih diteliti. Pertukarannya lebih mudah dilihat: sel itu meninggalkan buku petunjuknya, melegakan ruang di dalam, lalu bekerja sekitar empat bulan dengan alat yang sudah ada.
- Gambar: the opening shot again: the young cell and its departing nucleus in the marrow, calmer light
- Klaim: C53

**s43** (cta)

- EN: Next, a splinter breaks your skin and lets bacteria in. Watch that one to meet the cell your body sends after them.
- ID: Berikutnya, serpihan kayu menembus kulitmu dan membawa masuk bakteri. Tonton video itu untuk berkenalan dengan sel yang dikirim tubuhmu mengejar mereka.
- Gambar: a splinter pierces a layered skin surface seen in cutaway and a few small rod bacteria slip in
- Klaim: tanpa klaim (ajakan)

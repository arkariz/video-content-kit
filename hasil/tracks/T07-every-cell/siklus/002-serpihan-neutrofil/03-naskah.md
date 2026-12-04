# Naskah: T07 siklus 002

**You Just Got a Splinter. Here's What Happens Next** (uji A/B dengan "The Cell That Squeezes Out of Your Blood", rencana di `02-brief.md`)

45 scene, 109 shot, 1310 kata Inggris. Perkiraan durasi 8,7 sampai 9,5 menit (belum diukur; sasaran 8 sampai 10, dipastikan setelah TTS). Sumber data mesin: `03-script.json`; arah visual: `03-visual.json`; klaim: `01-riset-viral.md`.

## Ringkasan

- **Janji:** Setelah menonton, penonton bisa menjelaskan apa yang terjadi di bawah kulit setelah tertusuk serpihan: alarm radang, neutrofil keluar dari pembuluh dan memburu bakteri, kenapa ia cepat mati, dan kapan serta dari apa nanah terbentuk.
- **Opening (s01 sampai s04):** "You just got a splinter. Somewhere in the blood under your skin, a cell is about to do something strange: squeeze out through the wall of the vessel it's riding in. It's tiny, and it barely hurts, so you might not even bother pulling it out. Your skin is a wall that keeps microbes out. The splinter just punched through its top layer, into the living layer underneath, where the blood vessels are. Bacteria that live on your skin can follow it in. What happens over the next few days depends on whether they do, and on cells like that one. For now, all you can see is a thin dark line under the skin. To follow it, you need to know who is already there, and who has to travel."
- **Alur:** serpihan masuk, siapa yang ada (penjaga, keramaian di pembuluh, neutrofil, staph), alarm (menit nol, trombosit, sinyal, sel alarm, empat tanda, radang bukan infeksi), keluar dari pembuluh, perburuan, jaring DNA, pengatur waktu, titik putih (bersyarat infeksi), bagian jujur, perbaikan, rekap, penutup dan ajakan.
- **Judul:** You Just Got a Splinter. Here's What Happens Next / The Cell That Squeezes Out of Your Blood / Why Pus Is Mostly Your Own Cells
- **Teks thumbnail:** WHAT HAPPENS NEXT / IT ESCAPES YOUR BLOOD
- **Shorts:** S1-squeeze-out (s18, s19, s20, s21, 95 kata); S2-white-dot (s35, s36, s37, 84 kata)

## Checklist cerita (`gaya-cerita.md`)

- [x] Scene 1: "you" di momen kunci, 2 kalimat; hook kejadian "You just got a splinter" (rencana V2 variasi B).
- [x] Metafora "dinding jebol, penjaga, jalan" di opening (s02), fondasi (s06, s11), alarm (s17), dan penutup (s45, "the guard that ate them").
- [x] Tebakan dipatahkan: s16 (merah berarti infeksi), s37 dan s44 (nanah itu kuman atau kotoran), s39 (nanah mendorong serpihan keluar).
- [x] Mesin insentif: kenapa pembela dibuat singkat (s31 sampai s34): senjata merusak jaringan sendiri (C14, C24), nasib bawaan mati rapi dan dimakan makrofag (C18).
- [x] Callback dengan twist: enzim hijau s28 ke rona nanah s37; penjaga makrofag s06 menjadi pemakan neutrofil s33 dan ajakan s45; bidikan pembuka s01 kembali di s44 dengan titik putih.
- [x] Steelman: s40 dan s41 (luka bersih bisa sembuh tanpa neutrofil; paling dibutuhkan saat bakteri masuk).
- [x] Penutup membingkai ulang (s44) dan ajakan spesifik ke video makrofag (s45).
- [x] Klaim narasi dan label bersumber (`sources` per scene, C01 sampai C35; C25 tidak dipakai, C34 hanya sebagai mitos yang tidak ditemukan).
- [x] Subtipe disebut spesifik: neutrofil, makrofag, Staphylococcus ("staph"), trombosit sebagai pecahan sel.
- [x] Anggaran konsep: 6 konsep baru + 2 nama sekali-sebut (dermis, staph) = 8.

## Judul terbayar

- Judul A: "splinter" terucap di detik pertama; "what happens next" dibayar sepanjang video lewat cincin waktu (menit nol s12, jam pertama s18, hari 4 s42, rekap s43).
- Judul B: "squeeze out through the wall of the vessel" terucap di s01 kalimat 2, sekitar kata ke-25 (perkiraan 9 sampai 11 detik). Gambar keluar dari pembuluh tampil penuh di s18 sampai s21.
- Diukur setelah TTS.

## Anti-slop teks (dinilai agent, 2026-12-04)

| Dimensi | EN | ID |
| --- | --- | --- |
| Directness | 8 | 8 |
| Rhythm | 8 | 7 |
| Trust | 8 | 8 |
| Authenticity | 7 | 6 |
| Density | 7 | 7 |
| **Total (ambang 35)** | **38** | **36** |

Pola yang diperiksa dan diperbaiki:

- Kontras palsu di s44 ("you're not just looking at germs" / "bukan sekadar kuman") ditulis ulang.
- Struktur "that's the redness / swelling / pain" di s15 dibiarkan, karena mengajarkan empat tanda radang dengan sebabnya, bukan hiasan.
- Empat pertanyaan semuanya langsung dijawab (s31, s37, s39, s40). Tidak ada pembuka basa-basi, kata penekan kosong, atau penutup ringkasan.
- Durasi ID per scene dicek lewat panjang karakter. s04, s20, dan s35 dipendekkan; totalnya 1,12 kali EN dan diukur ulang setelah TTS.

Dinilai dengan aturan skill `video-anti-slop` lapisan Teks oleh penulis yang sama, jadi ini bukan QA `LULUS`. QA resmi `05-qa.md` dijalankan pipeline setelah audio, caption, dan still.

## Gate kesiapan visual

- 45 scene punya entri `03-visual.json` versi 2.
- `validateVisualSpec` tanpa temuan. `validateR3` hanya menandai `04-shots.tsx`, yang memang ditulis di tahap produksi. `check_kit.py` OK.
- Tidak ada scene dengan `needs`.
- Klaim `belum`:
  - C34 hanya mendukung sketsa mitos `metaphor` yang pudar (s39);
  - C25 tidak dipakai.
- Acuan subjek dari kreator dipakai dengan koreksi di `04-kunci-visual/acuan-subjek/catatan.md`:
  - staph berupa bola bergerombol;
  - jaring DNA keluar dari inti yang terurai;
  - trombosit kecil;
  - pembuluh adalah venula.
- Metafora visual (kota berdinding, bola dan anggur, mobil, dapur, jaring ikan, jam) ditandai `metaphor` dan selalu kembali ke gambar biologi di shot berikutnya.
- Gate ini menilai kelengkapan spesifikasi, bukan gambar. Gambar dinilai di tahap still.

## Penyederhanaan yang perlu kamu tahu

- "A hundred billion cells of its family every day" adalah angka granulosit, keluarga neutrofil (C07 `disederhanakan`).
- Kecepatan 10 sampai 20 µm per menit dan kerumunan berasal dari percobaan di kulit tikus, dan narasi menyebutnya (C12). "An hour or more per millimeter" adalah hitungan dari angka itu.
- Isi nanah diambil dari penelitian abses S. aureus (C28) lalu diterapkan ke titik nanah kecil di kulit. Narasi tidak menyebut abses.
- Ukuran makrofag memakai ukuran monosit asalnya (C31 `disederhanakan`).
- "Built-in ending" dan alasannya adalah penalaran dari C18 dan C24, bukan kutipan bahwa tubuh "merancang" umur singkat.
- Bola sepak dan anggur membulatkan perbandingan ukuran ke sepersepuluh. Staph sebenarnya sepersepuluh atau lebih kecil.
- Serpihan dangkal yang lepas sendiri (C21) bersumber dari materi edukasi pasien rumah sakit anak, bukan jurnal.
- Mitos "nanah mendorong serpihan" disebut tidak ditemukan "in any medical source we checked" (C34). Kalimat itu tidak menyatakan mitos itu salah.
- Tidak ada peninjau berlatar biologi (risiko yang sama dengan 001).

## Naskah


### The splinter


**s01** (hook)

- EN: You just got a splinter. Somewhere in the blood under your skin, a cell is about to do something strange: squeeze out through the wall of the vessel it's riding in.
- ID: Kamu baru saja kemasukan serpihan kayu. Di dalam darah di bawah kulitmu, sebuah sel akan melakukan hal yang aneh: menyelinap keluar menembus dinding pembuluh yang sedang ia tumpangi.
- Gambar 1: hero: a wooden splinter, fibrous and pale, slides into the ridged skin of a fingertip in close-up; skin dimples around it under warm central light [SPLINTER]
- Gambar 2: the camera dives along the splinter through the skin into a small blood vessel below; one neutrophil with a thin yellow rim tumbles among red cells close to the vessel wall [THE WALL]
- Klaim: C01, C10, C30, C32

**s02** (context)

- EN: It's tiny, and it barely hurts, so you might not even bother pulling it out. Your skin is a wall that keeps microbes out. The splinter just punched through its top layer, into the living layer underneath, where the blood vessels are.
- ID: Ukurannya kecil dan nyaris tidak sakit, jadi mungkin kamu tidak repot mencabutnya. Kulitmu adalah dinding yang menahan mikroba di luar. Serpihan tadi baru saja menembus lapisan atasnya, masuk ke lapisan hidup di bawahnya, tempat pembuluh darah berada.
- Gambar 1: close on the fingertip: a thumb rubs over the tiny dark sliver under the skin and moves on [BARELY HURTS]
- Gambar 2: cutaway of the fingertip skin as a layered wall: tight flat outer layers on top, softer living tissue below; tiny round microbes sit harmlessly on the surface [MICROBES]
- Gambar 3: the splinter drives through the top layers into the dermis; small blood vessels in the dermis now sit right beside its tip [TOP LAYER, BLOOD VESSELS]
- Klaim: C01, C32

**s03** (context)

- EN: Bacteria that live on your skin can follow it in. What happens over the next few days depends on whether they do, and on cells like that one. For now, all you can see is a thin dark line under the skin.
- ID: Bakteri yang hidup di kulitmu bisa ikut masuk lewat lubang itu. Apa yang terjadi beberapa hari ke depan bergantung pada apakah mereka masuk, dan pada sel seperti sel tadi. Untuk sekarang, yang terlihat hanya garis gelap tipis di bawah kulit.
- Gambar 1: small grape-like clusters of round bacteria slide off the skin surface and down along the splinter shaft into the wound [BACTERIA]
- Gambar 2: split frame: the wound channel with bacteria on one side, the rimmed neutrophil in its vessel on the other; a day marker ring at the edge shows day 0 to day 3 [NEXT FEW DAYS]
- Gambar 3: outside view again: the fingertip surface, the splinter only a faint dark line beneath translucent skin [DARK LINE]
- Klaim: C02, C09, C27

**s04** (rehook)

- EN: To follow it, you need to know who is already there, and who has to travel.
- ID: Untuk mengikutinya, kenali dulu siapa yang sudah di sana, dan siapa yang harus datang.
- Gambar 1: the wound tissue with two dim silhouettes waiting beside the splinter, and far below a vessel where shapes rush past [ALREADY THERE, TRAVEL]
- Klaim: C08

### Who is there


**s05** (context)

- EN: Picture a slice through your fingertip. On top, the outer skin, with no blood vessels at all. Below it, the dermis, threaded with small blood vessels. We'll keep coming back to this slice as the clock runs.
- ID: Bayangkan irisan ujung jarimu. Di atas, kulit luar, sama sekali tanpa pembuluh darah. Di bawahnya, dermis, dianyam pembuluh-pembuluh darah kecil. Kita akan terus kembali ke irisan ini selama waktunya berjalan.
- Gambar 1: anchor map: a cross-section slice of the fingertip lies like a landscape on a glowing plinth, the splinter standing in it [FINGERTIP]
- Gambar 2: the outer skin band on the map highlights: stacked flat cells, no vessels anywhere in it [NO VESSELS]
- Gambar 3: the dermis band below highlights: soft fibrous tissue with branching small vessels, nerve threads and a hair root [DERMIS]
- Gambar 4: a time ring appears around the plinth of the anchor slice, its marker at zero [THE CLOCK]
- Klaim: C32

**s06** (body)

- EN: Already waiting in that tissue are guards: big cells called macrophages, and alarm cells packed with chemical signals. Think of them as the night watch: already on site when something breaks.
- ID: Di jaringan itu sudah ada penjaga yang menunggu: sel-sel besar bernama makrofag, dan sel alarm yang penuh sinyal kimia. Anggap mereka penjaga malam: sudah di tempat ketika sesuatu jebol.
- Gambar 1: in the dermis near the splinter, a large macrophage with a kidney-shaped nucleus spreads soft arms, and a round mast cell crowded with granules sits beside a vessel [MACROPHAGES, ALARM CELLS]
- Gambar 2: the macrophage and mast cell glow softly at their posts near the splinter while the rest of the tissue stays dim [NIGHT WATCH]
- Klaim: C03, C08, C31

**s07** (body)

- EN: Inside the vessels, a crowd is passing: red cells, platelets, and white cells. Platelets help plug leaks, and white cells defend. The most common white cell is the one we're following, the neutrophil.
- ID: Di dalam pembuluh, ada keramaian yang lewat: sel darah merah, trombosit, dan sel darah putih. Trombosit membantu menyumbat kebocoran, dan sel darah putih bertugas membela. Sel darah putih yang paling banyak adalah yang sedang kita ikuti, neutrofil.
- Gambar 1: tracking shot inside a small vessel: biconcave red discs, tiny platelet fragments and a few larger white cells drift past in three depths [RED CELLS, PLATELETS]
- Gambar 2: a platelet fragment snags on a tiny nick in the vessel lining while a white cell glides by watchfully [PLUG LEAKS, DEFEND]
- Gambar 3: the camera locks on the yellow-rimmed neutrophil among the crowd; a ring of other white cells around it shows it is the most common kind [NEUTROPHIL]
- Klaim: C05, C09, C29

**s08** (body)

- EN: It's a little bigger than a red cell, with a nucleus split into two to five lobes and a body full of tiny granules. Those lobes are how you'd spot one under a microscope.
- ID: Ukurannya sedikit lebih besar dari sel darah merah, dengan inti yang terbagi menjadi dua sampai lima lobus dan badan yang penuh butiran kecil. Lobus-lobus itulah ciri untuk mengenalinya di bawah mikroskop.
- Gambar 1: hero portrait: the neutrophil beside a red disc for scale, translucent body showing a purple nucleus in four linked lobes and many fine granules [2-5 LOBES, GRANULES]
- Gambar 2: the neutrophil seen as if through a microscope eyepiece: a pale round cell with a dark lobed nucleus among red discs [MICROSCOPE]
- Klaim: C06

**s09** (body)

- EN: Your bone marrow makes about a hundred billion cells of its family every day, and each one rides the blood for less than a day. So the neutrophils in your blood right now are not the ones that were there yesterday.
- ID: Sumsum tulangmu membuat sekitar seratus miliar sel dari keluarganya setiap hari, dan masing-masing hanya beredar di darah kurang dari sehari. Jadi neutrofil di darahmu sekarang bukan yang ada di sana kemarin.
- Gambar 1: a river of new white cells pours out of spongy bone marrow into a vessel, and a day dial above the vessel sweeps once around as cells leave the stream [100 BILLION, UNDER A DAY]
- Gambar 2: two strips of the same vessel labelled by day: yesterday's cells fade out while a fresh set flows in [YESTERDAY]
- Klaim: C07

**s10** (body)

- EN: The bacteria are much smaller. One common skin bacterium, staph, is a round grain about a tenth of the neutrophil's width, growing in clusters like grapes. If the neutrophil were a football, a staph cell would be about the size of a grape.
- ID: Bakterinya jauh lebih kecil. Salah satu bakteri kulit yang umum, stafilokokus, berupa butir bulat kira-kira sepersepuluh lebar neutrofil, tumbuh bergerombol seperti anggur. Kalau neutrofil sebesar bola sepak, satu sel stafilokokus kira-kira sebesar sebutir anggur.
- Gambar 1: the neutrophil fills half the frame; a tiny bacterium appears beside it, barely visible
- Gambar 2: close on a grape-like cluster of round staph cells next to the neutrophil's edge, a scale bar between them [STAPH, 1/10]
- Gambar 3: metaphor: a football on grass with a single grape beside it, same proportion as the neutrophil and the staph cell [FOOTBALL, GRAPE]
- Klaim: C02, C06, C27

**s11** (body)

- EN: So think of it as a breach in a wall: guards on duty at the hole, and reinforcements still on the road. The wall is your skin, the guards live in the tissue, and the road is your blood.
- ID: Jadi bayangkan ini sebagai jebolnya sebuah dinding: penjaga yang berjaga di lubang, dan bala bantuan yang masih di jalan. Dindingnya adalah kulitmu, para penjaga tinggal di jaringan, dan jalannya adalah darahmu.
- Gambar 1: anchor map returns: the skin slice as a walled town with a breach where the splinter is; guard cells at the breach and a vessel drawn as a road with cells travelling on it [BREACH, REINFORCEMENTS]
- Gambar 2: the metaphor dissolves back into the real slice: the town wall becomes skin layers, the guard figures become the macrophage and mast cell, the road becomes the vessel [SKIN, BLOOD]
- Klaim: C08

### The alarm


**s12** (body)

- EN: Minute zero. Blood fills the hole, and platelets, which aren't whole cells but fragments of one, pile up to plug it.
- ID: Menit nol. Darah mengisi lubang itu, dan trombosit, yang bukan sel utuh melainkan pecahan sebuah sel, menumpuk untuk menyumbatnya.
- Gambar 1: time marker ring on the anchor map snaps to 0 minutes [MINUTE ZERO]
- Gambar 2: at the torn vessel by the splinter, small flat platelet fragments stick to the torn edge and to each other, building a plug among red cells [FRAGMENTS, PLUG]
- Klaim: C09, C29

**s13** (body)

- EN: As they plug it, platelets and torn cells release danger signals into the tissue. Some of those signals are a call meant for neutrophils.
- ID: Sambil menyumbat, trombosit dan sel-sel yang robek melepaskan sinyal bahaya ke jaringan. Sebagian sinyal itu adalah panggilan yang ditujukan kepada neutrofil.
- Gambar 1: from the plug and from broken tissue cells, soft coloured haze spreads outward into the dermis [DANGER SIGNALS]
- Gambar 2: one colour of the haze drifts down toward the vessel and touches the wall where neutrophils pass [A CALL]
- Klaim: C09

**s14** (body)

- EN: Nearby alarm cells empty their granules, releasing a chemical that widens the vessels and makes their walls leaky.
- ID: Sel alarm di dekatnya mengosongkan butirannya, melepaskan zat kimia yang melebarkan pembuluh dan membuat dindingnya bocor.
- Gambar 1: the mast cell beside the vessel bursts its granules outward; the vessel next to it swells wider and fluid beads out between its wall cells [WIDENS, LEAKY]
- Klaim: C03

**s15** (body)

- EN: Wider vessels bring more blood: that's the redness and the heat. Leaky walls let fluid seep out: that's the swelling. Swollen tissue presses on nerves: that's the pain.
- ID: Pembuluh yang lebih lebar membawa lebih banyak darah: itulah merah dan panasnya. Dinding yang bocor membiarkan cairan merembes keluar: itulah bengkaknya. Jaringan yang bengkak menekan saraf: itulah nyerinya.
- Gambar 1: split view: outside, the fingertip skin flushes red around the splinter; inside, the widened vessels packed with red cells glow warm [REDNESS, HEAT]
- Gambar 2: inside view: fluid pools in the tissue around the vessel; outside, the fingertip puffs up slightly [SWELLING]
- Gambar 3: a fine nerve thread in the dermis gets squeezed by the swollen tissue and pulses bright [PAIN]
- Klaim: C04

**s16** (body)

- EN: This response has a name: inflammation. It starts from the damage itself, before any germ has to do anything. Redness means your body is responding, not that you're infected. That's why even a clean scratch can turn red.
- ID: Respons ini punya nama: peradangan. Ia dimulai dari kerusakannya sendiri, sebelum ada kuman yang berbuat apa-apa. Kulit yang merah berarti tubuhmu sedang merespons, bukan berarti kamu terinfeksi. Itulah sebabnya goresan yang bersih pun bisa memerah.
- Gambar 1: the anchor map: the wound area of the slice glows warm as one region [INFLAMMATION]
- Gambar 2: the alarm chain plays again without any bacteria present: torn cells, signals, wider vessels [DAMAGE]
- Gambar 3: two panels: a red fingertip labelled as a guess 'infected?' fades, the panel with responding vessels stays [RESPONDING]
- Gambar 4: a clean fingertip scratch with no bacteria anywhere slowly flushes red along its edges [CLEAN SCRATCH]
- Klaim: C03, C04

**s17** (rehook)

- EN: But most of the reinforcements aren't at the wound yet. They're inside the vessels, swept along with the blood. To reach the splinter, they'll have to get through the vessel wall.
- ID: Tapi sebagian besar bala bantuan belum sampai di luka. Mereka masih di dalam pembuluh, terbawa arus darah. Untuk mencapai serpihan, mereka harus menembus dinding pembuluh.
- Gambar 1: the wound is quiet except the guard macrophage; the space around the bacteria is empty
- Gambar 2: dive into the vessel: the rimmed neutrophil and its kind rush by with red cells [SWEPT ALONG]
- Gambar 3: from inside the vessel, the wall seen as a curved surface of tile-like cells, the wound glow faintly visible behind it [VESSEL WALL]
- Klaim: C08, C09

### The escape


**s18** (body)

- EN: Within the first hours, the vessel walls near the splinter change. Our neutrophil starts to catch on them, slows down, and rolls along the wall. Picture a car on a highway that brakes and crawls along the hard shoulder.
- ID: Dalam beberapa jam pertama, dinding pembuluh di dekat serpihan berubah. Neutrofil kita mulai tersangkut di sana, melambat, lalu menggelinding di sepanjang dinding. Bayangkan mobil di jalan tol yang mengerem lalu merayap di bahu jalan.
- Gambar 1: time ring on the map jumps to the first hours; inside a small vessel (venule) the wall cells near the splinter brighten [FIRST HOURS]
- Gambar 2: hero: side view along the vessel wall; the neutrophil touches the wall, slows sharply and rolls like a ball along it while red cells race past [ROLLS]
- Gambar 3: metaphor: a night highway seen from above, traffic streaking; one car brakes and drifts onto the shoulder, crawling [HARD SHOULDER]
- Klaim: C09, C10, C30

**s19** (body)

- EN: Then it grips, stops, and flattens against the wall while the rest of the blood keeps rushing past.
- ID: Lalu ia mencengkeram, berhenti, dan memipih menempel di dinding, sementara sisa darah terus melaju melewatinya.
- Gambar 1: the neutrophil stops dead on the wall and spreads flat like a pancake; streaks of red cells blur past above it [GRIPS, FLATTENS]
- Klaim: C10

**s20** (body)

- EN: It crawls along the wall to a seam between two wall cells.
- ID: Ia merayap di dinding menuju sambungan antara dua sel dinding.
- Gambar 1: the flattened neutrophil crawls with a leading edge, toward the soft seam line where two tile-like wall cells meet [SEAM]
- Klaim: C10

**s21** (body)

- EN: And it squeezes through, its soft body stretching thin, until it is out in the tissue.
- ID: Lalu ia menyelinap lewat celah itu, badannya yang lunak memanjang tipis, sampai ia keluar ke jaringan.
- Gambar 1: hero: cutaway through the vessel wall; the neutrophil pushes part of itself into the seam, stretches into an hourglass, and pops out below into the dermis [SQUEEZES, OUT]
- Klaim: C10, C30

**s22** (body)

- EN: Most of the time it goes between cells. Sometimes it goes straight through one. Either way, it ends up in the tissue around the wound.
- ID: Biasanya ia lewat di antara sel. Kadang ia lewat menembus satu sel. Lewat jalan mana pun, ia sampai di jaringan sekitar luka.
- Gambar 1: two small insets on the vessel wall: a neutrophil passing through a seam between two wall cells [BETWEEN]
- Gambar 2: second inset: a neutrophil passing through the body of a single wall cell, which closes behind it [THROUGH]
- Gambar 3: both insets close; the neutrophil is now outside the vessel in the fibrous dermis near the splinter [THE TISSUE]
- Klaim: C10

### The hunt


**s23** (body)

- EN: Out here, there's no current to ride. So it follows a chemical trail: signals from the wound and from the bacteria, stronger the closer it gets. It's a little like following a smell to the kitchen.
- ID: Di luar sini, tidak ada arus untuk ditumpangi. Jadi ia mengikuti jejak kimia: sinyal dari luka dan dari bakteri, yang makin kuat makin dekat. Mirip seperti mengikuti bau masakan sampai ke dapur.
- Gambar 1: the neutrophil alone in fibrous dermis, the vessel behind it, no flow
- Gambar 2: a soft gradient haze spreads from the wound and the bacteria clusters; the neutrophil turns and moves up the gradient [CHEMICAL TRAIL]
- Gambar 3: metaphor: a dark hallway with a warm-lit kitchen door at the end, a visible ribbon of scent curling out of it [SMELL]
- Klaim: C11, C35

**s24** (body)

- EN: In experiments in mice, neutrophils headed straight for a wound at ten to twenty micrometers a minute. That's about two of their own body lengths every minute. At that pace, crossing a single millimeter of tissue takes an hour or more.
- ID: Dalam percobaan pada tikus, neutrofil langsung menuju luka dengan kecepatan sepuluh sampai dua puluh mikrometer per menit. Itu sekitar dua kali panjang badannya sendiri setiap menit. Dengan kecepatan itu, menyeberangi satu milimeter jaringan butuh satu jam atau lebih.
- Gambar 1: tracking shot: neutrophils moving in straight lines across the dermis toward a glowing wound point, a small speed readout riding next to the lead cell [10-20 µM/MIN]
- Gambar 2: the lead neutrophil leaves two ghost copies of its own body behind it as it advances [2 BODY LENGTHS]
- Gambar 3: a one-millimetre scale bar laid across the dermis on the anchor slice, a tiny neutrophil at one end, a clock face ticking beside it [1 MM, 1 HOUR+]
- Klaim: C06, C12

**s25** (body)

- EN: And they don't come alone. In those experiments, arriving neutrophils passed the signal on and drew a swarm from farther away. The first ones to arrive call for backup.
- ID: Dan mereka tidak datang sendirian. Dalam percobaan itu, neutrofil yang tiba meneruskan sinyalnya dan menarik kerumunan dari tempat yang lebih jauh. Yang tiba duluan memanggil bantuan.
- Gambar 1: more neutrophils appear at the edges of the frame
- Gambar 2: signal rings pass from one arriving neutrophil to the next, outward; a dense cluster forms at the wound centre [SWARM]
- Gambar 3: the first neutrophils at the wound pulse bright, and faint rings travel outward from them [BACKUP]
- Klaim: C12

**s26** (body)

- EN: Our neutrophil reaches a cluster of bacteria. It wraps around one and swallows it into a bubble inside itself. Then it moves on to the next one, and the next.
- ID: Neutrofil kita sampai di gerombolan bakteri. Ia membungkus satu bakteri dan menelannya ke dalam sebuah gelembung di dalam tubuhnya. Lalu ia beralih ke bakteri berikutnya, dan berikutnya lagi.
- Gambar 1: the rimmed neutrophil arrives at a grape-like cluster of staph beside the splinter's wooden fibres
- Gambar 2: hero: arms of the neutrophil curl around one bacterium and close; the bacterium now sits in a membrane bubble inside the cell [SWALLOWS, BUBBLE]
- Gambar 3: the neutrophil, already holding one bubble, reaches for a second staph cell, a third waiting beside it [NEXT]
- Klaim: C13, C27

**s27** (body)

- EN: Then its granules pour into the bubble: digestive enzymes, proteins that punch holes in bacteria, and oxidants like hydrogen peroxide. The bacterium is destroyed inside that bubble, sealed away from the rest of the cell.
- ID: Lalu butirannya tumpah ke dalam gelembung itu: enzim pencerna, protein yang melubangi bakteri, dan oksidan seperti hidrogen peroksida. Bakteri itu dihancurkan di dalam gelembung tersebut, terpisah dari bagian sel lainnya.
- Gambar 1: inside the neutrophil: granules drift to the bubble, fuse and empty into it; the trapped bacterium is pitted and fades [ENZYMES, OXIDANTS]
- Gambar 2: cutaway of the neutrophil: the bubble's membrane holds all the flashes inside while the rest of the cell stays calm [SEALED AWAY]
- Klaim: C13, C14

**s28** (body)

- EN: One of those enzymes is green. Remember that.
- ID: Salah satu enzim itu berwarna hijau. Ingat itu.
- Gambar 1: one granule glows a distinct green as it empties into the bubble [GREEN]
- Gambar 2: hold on the green tinted bubble while the cell drifts on
- Klaim: C16

### The net


**s29** (body)

- EN: Some neutrophils have one more move. They throw out their own DNA, spun with antibacterial proteins, as a sticky net that traps bacteria and stops them spreading. Think of a fishing net thrown over a school of fish.
- ID: Sebagian neutrofil punya satu jurus lagi. Mereka melemparkan DNA mereka sendiri, terjalin dengan protein antibakteri, menjadi jaring lengket yang menjerat bakteri dan menghentikan penyebarannya. Bayangkan jaring ikan yang dilempar ke segerombolan ikan.
- Gambar 1: a second neutrophil near the cluster; its lobed nucleus loosens and spreads
- Gambar 2: the cell bursts and fine glowing strands fan out into a web; bacteria stick in it and stop drifting [DNA, NET]
- Gambar 3: metaphor: a fishing net spreads in dark water over a small school of fish, which slow and tangle [FISHING NET]
- Klaim: C15

**s30** (body)

- EN: Not every neutrophil does this, and the ones that do don't survive it.
- ID: Tidak semua neutrofil melakukannya, dan yang melakukannya tidak selamat.
- Gambar 1: wide: several neutrophils keep swallowing normally; one empty membrane remnant hangs where the net came from [NOT EVERY]
- Klaim: C15

### The timer


**s31** (rehook)

- EN: Which raises a question. Why would your body build its defenders to last so briefly?
- ID: Ini memunculkan pertanyaan. Kenapa tubuhmu membuat pembelanya hanya bertahan sesingkat itu?
- Gambar 1: the swarm at the wound seen from above, cells glowing
- Gambar 2: the day dial from earlier appears over the swarm and sweeps less than one turn [SO BRIEFLY]
- Klaim: C07, C18

**s32** (body)

- EN: Look at what they carry. The same chemicals that kill bacteria damage your own tissue too. A defender that lingered would keep leaking those chemicals into healthy tissue.
- ID: Lihat apa yang mereka bawa. Zat kimia yang sama yang membunuh bakteri juga merusak jaringanmu sendiri. Pembela yang berlama-lama akan terus membocorkan zat itu ke jaringan yang sehat.
- Gambar 1: close on a neutrophil's granules glowing inside its body
- Gambar 2: oxidant flashes spill out at the wound edge and scorch nearby healthy tissue fibres and cells, which darken [YOUR TISSUE]
- Gambar 3: a neutrophil that stays on and on: around it, the scorched ring of tissue keeps widening [HEALTHY TISSUE]
- Klaim: C14, C24

**s33** (body)

- EN: So neutrophils come with a built-in ending. Their default fate is a quiet, tidy death, and the guards from the start, the macrophages, eat them.
- ID: Jadi neutrofil dibuat dengan akhir yang sudah tertanam. Nasib bawaannya adalah mati dengan tenang dan rapi, lalu penjaga dari awal tadi, makrofag, memakan mereka.
- Gambar 1: a neutrophil's glow fades, its body shrinks and folds into a compact rounded package [BUILT-IN ENDING]
- Gambar 2: the guard macrophage from the start rolls in, wraps the folded neutrophil and takes it inside [MACROPHAGES]
- Klaim: C18, C08

**s34** (body)

- EN: When macrophages eat dying neutrophils, that helps switch the whole response from fighting to repair. The cleanup is also the signal to stand down.
- ID: Saat makrofag memakan neutrofil yang sekarat, itu membantu memindahkan seluruh respons dari bertarung ke memperbaiki. Pembersihan itu sekaligus menjadi sinyal untuk mundur.
- Gambar 1: anchor map: the warm glow over the wound cools from orange toward calm teal as macrophages fill with eaten neutrophils [REPAIR]
- Gambar 2: on the anchor slice, the arriving stream of neutrophils from the vessel thins and stops [STAND DOWN]
- Klaim: C18

### The white stuff


**s35** (rehook)

- EN: That's if it goes well. If the bacteria keep multiplying, more neutrophils pour in, and many die where they fight.
- ID: Itu kalau lancar. Kalau bakterinya terus membelah, makin banyak neutrofil datang, dan banyak yang mati di tempat bertarung.
- Gambar 1: the anchor map glow turns warm again at the wound
- Gambar 2: bacteria clusters double; streams of neutrophils exit the vessel; spent cells pile up beside the splinter [MULTIPLYING, PILE UP]
- Klaim: C28, C35

**s36** (payoff)

- EN: The pile builds: living and dead neutrophils, broken tissue, strands of clotting protein, and bacteria. That's pus. Pus only forms when bacteria get in and the fight drags on.
- ID: Tumpukan itu membesar: neutrofil yang hidup dan yang mati, sisa jaringan, serat protein pembeku, dan bakteri. Itulah nanah. Nanah hanya terbentuk ketika bakteri masuk dan pertarungannya berlarut.
- Gambar 1: cutaway of the pile beside the splinter: rounded neutrophils, collapsed dead ones, tissue fragments, fine fibrin strands and staph clusters in fluid [NEUTROPHILS, TISSUE, BACTERIA]
- Gambar 2: pull back to the skin surface: a pale yellow-white dot shows under the skin next to the splinter [PUS]
- Gambar 3: two small panels side by side: a clean wound with no pile, and an infected one where the pale pile grows [BACTERIA GET IN]
- Klaim: C17, C28, C22

**s37** (payoff)

- EN: It looks white or yellow because it's mostly your own cells. And the green tint some pus has? That's the green enzyme from the neutrophils' granules.
- ID: Warnanya putih atau kuning karena isinya sebagian besar sel-selmu sendiri. Lalu rona hijau yang ada pada sebagian nanah? Itu enzim hijau dari butiran neutrofil tadi.
- Gambar 1: two panels: a guess panel 'dirt?' fades; the real panel shows the dot made of tightly packed pale cells [YOUR OWN CELLS]
- Gambar 2: the dot gains a faint green tint
- Gambar 3: callback: zoom into a granule like the earlier green one, glowing green inside a dead neutrophil in the pile [GREEN ENZYME]
- Klaim: C16, C17, C28

**s38** (body)

- EN: If it can't be cleared, the body can wall the pile off inside a capsule of tissue.
- ID: Kalau tidak bisa dibersihkan, tubuh bisa memagari tumpukan itu di dalam kapsul jaringan.
- Gambar 1: a layer of fibrous tissue grows around the pus pocket like a shell, with small vessels feeding its rim [CAPSULE]
- Klaim: C22, C28

**s39** (body)

- EN: And the splinter? Tiny, shallow ones can leave with the skin you shed. The idea that pus pushes a splinter out is one we couldn't find in any medical source we checked.
- ID: Lalu serpihannya? Serpihan yang kecil dan dangkal bisa ikut lepas bersama kulit yang mengelupas. Anggapan bahwa nanah mendorong serpihan keluar tidak kami temukan di sumber medis mana pun yang kami periksa.
- Gambar 1: the anchor map, the splinter standing in the slice
- Gambar 2: a second, tiny splinter lies only in the outer skin; the outer layers rise and flake away, carrying it with them [SHALLOW]
- Gambar 3: a sketch of pus pushing a splinter out appears pale and dotted, then fades with a question mark beside it [NOT FOUND]
- Klaim: C20, C21, C34

### The honest part


**s40** (body)

- EN: Is all this worth the throb? Not always. The fight damages your own tissue, and studies of clean wounds suggest they can heal fine even without neutrophils. A wound with no germs still gets the full alarm.
- ID: Apakah semua ini sepadan dengan nyerinya? Tidak selalu. Pertarungan itu merusak jaringanmu sendiri, dan penelitian pada luka bersih menunjukkan luka bisa sembuh dengan baik bahkan tanpa neutrofil. Luka tanpa kuman tetap mendapat alarm penuh.
- Gambar 1: the axolotl mascot sits on the edge of the anchor plinth, chin on hand, looking at the glowing wound
- Gambar 2: the mascot shrugs
- Gambar 3: two panels: a clean wound closing with few neutrophils, and a damaged edge where neutrophils scorched tissue [CLEAN WOUNDS]
- Gambar 4: the clean wound panel: alarm haze, wider vessels and arriving neutrophils, with no bacteria in sight [FULL ALARM]
- Klaim: C23, C24, C04

**s41** (body)

- EN: They matter most when bacteria get in. Then a little damaged tissue is a fair price for stopping an infection from spreading.
- ID: Mereka paling dibutuhkan ketika bakteri berhasil masuk. Saat itu, sedikit jaringan yang rusak adalah harga yang wajar untuk menghentikan infeksi menyebar.
- Gambar 1: the infected wound panel: bacteria clusters, and neutrophils swallowing them fast [BACTERIA GET IN]
- Gambar 2: the axolotl mascot nods at the infected panel, where the scorched edge is small and the bacteria are contained [FAIR PRICE]
- Klaim: C23, C24, C15

### Repair


**s42** (body)

- EN: Days later, macrophages are still at work, clearing what's left and signaling the cells that rebuild the skin. The redness fades, the swelling goes down, and new skin closes over the gap.
- ID: Beberapa hari kemudian, makrofag masih bekerja, membersihkan sisa-sisanya dan memberi sinyal kepada sel-sel yang membangun kembali kulit. Merahnya memudar, bengkaknya surut, dan kulit baru menutup celah itu.
- Gambar 1: time ring on the map moves past day 3 toward day 4; macrophages clear debris while spindle-shaped repair cells lay down new fibres under the closing skin [DAYS LATER]
- Gambar 2: outside view of the fingertip: the red flush fades, the puffiness settles, and a smooth new surface covers the entry point [REDNESS FADES]
- Klaim: C09, C19, C04

**s43** (body)

- EN: Let's run the clock once more. Minute zero: platelets plug the hole and sound the alarm. First hours: neutrophils roll, grip, and squeeze out of the vessel. Then they follow the trail, swallow bacteria, and some throw nets. If the bacteria hold on, the spent cells pile up into pus. And days later, macrophages clean up while the skin rebuilds.
- ID: Mari putar ulang jamnya sekali lagi. Menit nol: trombosit menyumbat lubang dan membunyikan alarm. Jam-jam pertama: neutrofil menggelinding, mencengkeram, dan menyelinap keluar dari pembuluh. Lalu mereka mengikuti jejak, menelan bakteri, dan sebagian melempar jaring. Kalau bakterinya bertahan, sel-sel yang habis menumpuk menjadi nanah. Dan beberapa hari kemudian, makrofag membersihkan sementara kulit dibangun kembali.
- Gambar 1: anchor map: the time ring rewinds to zero around the fingertip slice [THE CLOCK]
- Gambar 2: anchor map at minute zero: miniature platelet plug at the wound, a pulse of alarm haze [MINUTE 0]
- Gambar 3: anchor map at first hours: tiny neutrophils roll and slip out of the vessel under the wound [FIRST HOURS]
- Gambar 4: anchor map: the neutrophils travel up the trail to the splinter, a few nets glint [TRAIL]
- Gambar 5: anchor map, infected branch: a pale pile builds beside the splinter [PUS]
- Gambar 6: anchor map at day four: macrophages clear the pile and the skin knits over [DAYS LATER]
- Klaim: C09, C10, C13, C15, C17, C19

**s44** (payoff)

- EN: So the next time you see a white dot around a splinter, remember what it's made of. Most of it is what's left of the cells that squeezed out of your blood to meet the germs.
- ID: Jadi lain kali kamu melihat titik putih di sekitar serpihan, ingat dari apa titik itu dibuat. Sebagian besar isinya adalah sisa sel-sel yang menyelinap keluar dari darahmu untuk menghadapi kuman.
- Gambar 1: callback to the opening close-up: the same fingertip and splinter, now with a pale dot beside it [WHITE DOT]
- Gambar 2: the camera dives through the dot and back to the vessel wall where the rimmed neutrophil squeezed out, now an empty seam [SQUEEZED OUT]
- Klaim: C10, C17, C28

**s45** (cta)

- EN: Next: the guard that ate them, the macrophage, and the other jobs it does all over your body.
- ID: Berikutnya: penjaga yang memakan mereka, makrofag, dan tugas-tugas lain yang dikerjakannya di seluruh tubuhmu.
- Gambar 1: the macrophage turns toward the camera in the wound, lit from the central light; the axolotl mascot points at it from the plinth edge [MACROPHAGE]
- Klaim: C08, C19

## Shorts

- **S1-squeeze-out** (s18, s19, s20, s21): kalimat pertama "This cell has to escape your blood to save you."; thumbnail IT ESCAPES YOUR BLOOD.
- **S2-white-dot** (s35, s36, s37): kalimat pertama "That white dot by your splinter is mostly you."; thumbnail MOSTLY YOUR CELLS.

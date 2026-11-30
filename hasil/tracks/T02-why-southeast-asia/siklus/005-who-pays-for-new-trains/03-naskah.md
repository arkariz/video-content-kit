# Naskah: siklus 005 (T02)

Status: **draf, menunggu persetujuan kreator** (2026-11-30). Dibuat dari `03-script.json`.

- Judul kerja: Indonesia's Auditor Flagged Its New Train Deal. Who Pays?
- 36 scene, 73 shot, 1156 kata EN, 968 kata ID. Perkiraan durasi sekitar 8-9 menit; baru pasti setelah TTS.
- Anti-slop teks (dinilai sendiri oleh agent): EN 40/50, ID 38/50. Lulus ambang 35.
- **Cek ulang 1 Des sebelum dikunci:** status rangkaian ke-8 (s22) dan kontrak 23 rangkaian (s32).
- **Rp193 miliar tidak dipakai:** sumber kedua yang bisa dibuka belum ada; Monitor Indonesia tidak memuatnya.

## Checklist cerita (`gaya-cerita.md`)

- [x] Scene 1: "you" di momen kunci, 2 kalimat.
- [x] Analogi rumah di fondasi (s05), kembali di s30 dan penutup (s35).
- [x] Tebakan dipatahkan: s03 (temuan audit bukan putusan atau angka akhir).
- [x] Mesin insentif: dibawa lewat tindakan tiap pihak (s12-s13, s17, s29), tanpa absen pemain. Paling lemah: motif tiap pihak tidak diucapkan tersurat karena tidak ada klaim motif.
- [x] Callback dengan twist: rumah (s30, tukang kehabisan uang bata).
- [x] Steelman: s14, s16, s27.
- [x] Penutup membingkai ulang (s35-s36) dan satu ajakan ke video 001.
- [x] Klaim fakta merujuk id riset berstatus terverifikasi atau disederhanakan; ketiadaan temuan (s15, s27) dinyatakan sebagai batas riset.
- [x] Subtipe: KRL INKA baru, peremajaan, dan impor baru disebut terpisah.

Konsep baru (6): trainset, price estimate, state capital, state auditor, working capital, credit rating.

## Gate kesiapan visual

36 scene punya entri `03-visual.json` versi 2, tanpa `needs`. Kelemahan: entri dibuat dari pustaka subjek dan lingkungan bersama, sehingga komposisi per scene masih bertumpu pada `show` di shot. Bentuk KRL, bagian bawah, dan pabrik digambar sebagai `metaphor` sampai ada klaim bentuk.

## Narasi

### A flag on a new train purchase

**s01** (C27, C28, C36)

EN: You're waiting on a Jakarta platform for a new train that public money helped buy. The state auditor says the way new trains were bought did not follow procurement guidelines.

ID: Kamu menunggu di peron Jakarta, menanti kereta baru yang ikut dibeli dengan uang negara. Auditor negara menyatakan pengadaan kereta baru itu tidak sesuai pedoman pengadaan barang dan jasa.

**s02** (C01, C04)

EN: In July, sixteen new trains were on order from the Indonesian maker INKA, and seven were running. Each of those trains is a trainset, twelve cars that travel as one unit.

ID: Pada Juli, enam belas rangkaian kereta baru dipesan dari INKA, pabrik kereta Indonesia, dan tujuh sudah beroperasi. Satu rangkaian berarti dua belas kereta yang berjalan sebagai satu kesatuan.

**s03** (C36, C37)

EN: A finding like this is a flag raised on a process. It is neither a court ruling nor a final figure for money lost, so the useful question is what exactly got flagged.

ID: Temuan seperti ini adalah tanda yang diangkat atas sebuah proses. Ia bukan putusan pengadilan dan bukan angka akhir uang yang hilang, jadi pertanyaan yang berguna: apa persisnya yang dipersoalkan?

### The price line

**s04** (C36)

EN: Indonesia's state auditor questioned how Jakarta's new trains were bought. The finding, as reported, is that the purchase did not follow procurement guidelines.

ID: Auditor negara Indonesia mempersoalkan cara kereta baru Jakarta dibeli. Temuannya, seperti diberitakan: pengadaan itu tidak sesuai pedoman pengadaan.

**s05** (C37, C28)

EN: Start with a house: you set a budget, a builder bids above it, you sign anyway, and you pay as the walls go up.

ID: Bayangkan rumah: kamu menetapkan batas anggaran, tukang menawar di atasnya, kamu tetap tanda tangan, lalu membayar seiring temboknya berdiri.

**s06** (C37, C19)

EN: A buyer here also draws that line first, as its own estimate of a fair price. The operator is KAI Commuter, which runs Jakarta's commuter trains.

ID: Pembeli di sini juga menarik garis itu lebih dulu, berupa perkiraan harga wajar menurut hitungannya sendiri. Pembelinya KAI Commuter, operator KRL Jabodetabek.

**s07** (C37, C01)

EN: According to iNews, which reported the audit, INKA's bid came in above the buyer's own price estimate, passed evaluation anyway, and the contract was signed above it too. The contract covered sixteen trains for almost three point eight three trillion rupiah.

ID: Menurut iNews yang memberitakan hasil audit itu, penawaran INKA melampaui perkiraan harga pembeli, tetap lolos evaluasi, dan kontraknya diteken di atasnya. Kontraknya mencakup enam belas rangkaian dengan nilai hampir Rp3,83 triliun.

**s08** (C37)

EN: The same report describes a second job, rebuilding older trains, where the bid was about two point three five trillion rupiah against an estimate of about two point two four. It says that bid passed as well.

ID: Laporan yang sama juga menyebut pekerjaan kedua, peremajaan kereta lama: penawarannya sekitar Rp2,35 triliun, sedangkan perkiraan harganya sekitar Rp2,24 triliun. Menurut laporan itu, penawaran tersebut juga diloloskan.

**s09** ()

EN: That gap is a difference between two numbers on paper. On its own, it is not a proven loss.

ID: Selisih itu adalah jarak antara dua angka di atas kertas. Dengan sendirinya, itu belum kerugian yang terbukti.

### Whose money

**s10** (C27)

EN: So whose money is waiting on the other side of that line? The wider train program was put at about nine point one eight trillion rupiah, as KAI's chief told parliament in June.

ID: Lalu uang siapa yang menunggu di balik garis itu? Program kereta yang lebih luas disebut bernilai sekitar Rp9,18 triliun, seperti disampaikan Dirut KAI di DPR pada Juni.

**s11** (C27)

EN: About fifty-eight percent of it was state capital, money the government puts into its own company. Another three point six nine trillion was bank loans, and about one hundred ninety billion came from the operator's own cash.

ID: Sekitar 58 persen berupa penyertaan modal negara, yaitu uang yang ditanam pemerintah ke perusahaan miliknya sendiri. Sekitar Rp3,69 triliun berupa pinjaman bank, dan sekitar Rp190 miliar dari kas operator sendiri.

**s12** (C28)

EN: Money like this moves in steps. State capital from twenty twenty-five, one point eight trillion rupiah, reached KAI Commuter in May, and about seven hundred forty-four billion had been paid to INKA. The rest follows progress on nine trains still being delivered, like paying for the walls as they rise.

ID: Uang seperti ini bergerak bertahap. Modal negara tahun 2025 sebesar Rp1,8 triliun sampai ke KAI Commuter pada Mei, dan sekitar Rp744 miliar sudah dibayarkan ke INKA. Sisanya mengikuti kemajuan sembilan rangkaian yang masih dikirim, seperti membayar tembok seiring ia berdiri.

**s13** (C27, C28, C10)

EN: Follow one coin along the route. It can leave the state or a bank, reach the operator, move on to the factory, and become parts for a train that later pulls into your station. Each stop is a fair place to ask how much, and when.

ID: Ikuti satu keping uang di sepanjang jalurnya. Uang itu berangkat dari negara atau bank, sampai ke operator, lanjut ke pabrik, menjadi komponen, lalu menjadi kereta yang kelak masuk stasiunmu. Di tiap perhentian, wajar bertanya: berapa, dan kapan.

### The answers

**s14** ()

EN: The operator has an answer. On July twenty-third, KAI Commuter said the finding had already been answered and followed up by its parent, KAI, in line with the auditor's recommendations.

ID: Operator punya jawaban. Pada 23 Juli, KAI Commuter menyatakan temuan itu sudah ditanggapi dan ditindaklanjuti oleh induknya, KAI, sesuai rekomendasi BPK.

**s15** ()

EN: The public statement seen here doesn't spell out which steps were taken. No reply from INKA on the price question turned up in the search for this video.

ID: Pernyataan publik yang dipakai di sini tidak merinci langkah apa saja yang diambil. Tanggapan INKA soal harga tidak ditemukan dalam pencarian untuk video ini.

**s16** (C40)

EN: The auditor also went further than the local trains. As Monitor Indonesia reported it, the auditor could not confirm that a one hundred eighty-one million dollar purchase of eleven new imported trains was reasonably priced.

ID: Auditor juga tidak hanya menyoroti kereta buatan dalam negeri. Menurut Monitor Indonesia, BPK tidak dapat meyakini kewajaran pengadaan sebelas rangkaian impor baru senilai 181 juta dolar.

**s17** (C16, C40)

EN: So the question reaches imported and local trains alike. Buying at home is now the plan: after cancelling an import of used trains on November fifth, KAI said supply would come from home.

ID: Jadi pertanyaannya menyentuh kereta impor maupun lokal. Membeli dari dalam negeri kini jadi rencananya: setelah membatalkan impor kereta bekas pada 5 November, KAI menyatakan pasokan akan datang dari dalam negeri.

### The delay

**s18** (C34)

EN: Jakarta's train maker was expected to build eight trains a year. In September, KAI's chief told parliament it had managed only two to three.

ID: Pabrik kereta untuk Jakarta diproyeksikan membuat delapan rangkaian per tahun. Pada September, Dirut KAI menyampaikan di DPR bahwa realisasinya hanya dua sampai tiga.

**s19** (C34)

EN: By September twenty-third, nine of the sixteen had not arrived, more than a year behind. For riders, that means promised trains still missing from the platform.

ID: Per 23 September, sembilan dari enam belas rangkaian belum diterima, terlambat lebih dari setahun. Bagi penumpang, itu berarti kereta yang dijanjikan tetapi belum tiba di peron.

**s20** (C07, C08)

EN: Ordered, delivered, and running are three different steps. On November twenty-third, INKA said trains nine through sixteen had not yet been delivered, and that the operator wants them in commercial service by July twenty twenty-seven.

ID: Dipesan, dikirim, dan beroperasi adalah tiga tahap berbeda. Pada 23 November, INKA menyatakan rangkaian ke-9 sampai ke-16 belum dikirim, dan operator ingin semuanya beroperasi komersial pada Juli 2027.

**s21** (C42)

EN: KAI Commuter's director said in August that there is a contract, and that fines and penalties will follow if it isn't met. No amount was given.

ID: Direktur KAI Commuter mengatakan pada Agustus bahwa ada kontraknya, dan denda serta penalti akan dikenakan bila tidak dipenuhi. Besarannya tidak disebut.

**s22** (C43, C06)

EN: The schedule reported on November tenth had one more train due in December, one in early January, and the last seven between April and July of twenty twenty-seven. The eighth train had been set to enter service on December first.

ID: Jadwal yang diberitakan 10 November: satu rangkaian pada Desember, satu pada awal Januari, dan tujuh terakhir antara April dan Juli 2027. Rangkaian kedelapan semula ditargetkan melayani penumpang mulai 1 Desember.

### When trains had problems

**s23** (C23)

EN: Delivery is only the first test, because a train also has to stay in service. On September fourth, detikcom reported two derailments of INKA trains, at Jakarta Kota and Manggarai, and seventeen cancelled trips.

ID: Pengiriman baru ujian pertama, karena kereta juga harus tetap bisa beroperasi. Pada 4 September, detikcom memberitakan dua KRL buatan INKA anjlok di Jakarta Kota dan Manggarai, dan 17 perjalanan dibatalkan.

**s24** (C23, C24)

EN: The report used here gives no cause for the derailments. That month, CNBC Indonesia reported, seven trains were pulled after a problem with an underframe part on one of them.

ID: Laporan yang dipakai di sini tidak menyebut penyebab anjlokan itu. Pada bulan itu, menurut CNBC Indonesia, tujuh rangkaian ditarik setelah ada masalah komponen rangka bawah pada salah satunya.

**s25** (C24)

EN: A recalled train goes back to the workshop to be fixed. While it sits there, it carries nobody.

ID: Kereta yang ditarik kembali masuk bengkel untuk diperbaiki. Selama di sana, ia tidak mengangkut siapa pun.

**s26** (C25, C26, C14, C15)

EN: In October, a senior rail regulator voiced concern about the recalls, and the next day INKA apologised to riders and promised fixes. KAI said the work covered door systems, springs, air springs, and the design of the wheel units, and reported five hundred test cycles on each door with good results.

ID: Pada Oktober, Dirjen Perkeretaapian menyatakan prihatin atas banyaknya kereta yang ditarik, dan sehari kemudian INKA meminta maaf kepada pengguna serta berjanji memperbaiki. KAI menyebut penyempurnaannya mencakup sistem pintu, pegas ulir, pegas udara, dan desain bogie, serta melaporkan uji pintu 500 kali per pintu dengan hasil baik.

**s27** (C05)

EN: By October fifth, KAI reported that six of the seven trains in maintenance were back in service. Returning to the track is real progress, and a long reliability record is a separate thing that this research did not find.

ID: Per 5 Oktober, KAI melaporkan enam dari tujuh rangkaian yang dirawat sudah kembali beroperasi. Kembali ke rel adalah kemajuan nyata, sedangkan catatan keandalan jangka panjang adalah hal lain yang tidak ditemukan dalam riset ini.

### The factory's cash

**s28** (C09)

EN: Late trains lead back to the factory's wallet. PEFINDO, an Indonesian ratings agency, cut INKA's credit rating, its grade for the ability to repay debt, from double B to single B, with a negative outlook, in November.

ID: Keterlambatan membawa kita ke dompet pabrik. Pada November, PEFINDO, lembaga pemeringkat di Indonesia, menurunkan peringkat kredit INKA, yaitu nilai atas kemampuan membayar utang, dari idBB menjadi idB dengan prospek negatif.

**s29** (C10)

EN: As reported, the reasons were tight cash, thin working capital, trouble paying suppliers, late projects, and heavy reliance on one customer. Working capital is the money that buys parts before a finished train earns the next payment.

ID: Seperti diberitakan, alasannya: likuiditas tertekan, modal kerja terbatas, kesulitan membayar pemasok, proyek terlambat, dan ketergantungan pada satu pelanggan. Modal kerja adalah uang untuk membeli komponen sebelum kereta yang selesai menghasilkan pembayaran berikutnya.

**s30** (C10, C28)

EN: In the house story, picture a builder short of money for bricks while the next payment waits for the next wall.

ID: Dalam cerita rumah tadi, bayangkan tukang yang kehabisan uang membeli bata, sementara bayaran berikutnya menunggu tembok berikutnya.

**s31** (C09, C31)

EN: The rating is about debt risk, so it does not grade whether a door closes. In early October, Danantara, the state investment body, said it was studying a capital injection into INKA, with no figure given.

ID: Peringkat itu soal risiko utang, jadi ia tidak menilai apakah pintu kereta menutup dengan baik. Awal Oktober, Danantara, badan pengelola investasi negara, menyatakan sedang mengkaji suntikan modal ke INKA, tanpa menyebut angka.

### What still needs answers

**s32** (C17, C43)

EN: More is on the way. KAI planned to sign for twenty-three additional trains in December, and INKA has said it is committed to them.

ID: Masih ada pesanan berikutnya. KAI berencana meneken kontrak 23 rangkaian tambahan pada Desember, dan INKA menyatakan berkomitmen.

**s33** (C19)

EN: Jakarta's commuter lines carried about three hundred forty-nine million riders in twenty twenty-five. Each of them can ask something specific.

ID: KRL Jabodetabek mengangkut sekitar 349 juta pengguna sepanjang 2025. Masing-masing bisa bertanya hal yang spesifik.

**s34** (C42, C17)

EN: What exactly was done about the finding, and has the auditor accepted it? Will late deliveries cost the maker a penalty, and how much? Will the next twenty-three be priced within the buyer's estimate, and will they stay on the rails?

ID: Apa persisnya tindak lanjut atas temuan itu, dan sudahkah diterima auditor? Apakah keterlambatan akan berbuah penalti bagi pabrik, dan berapa? Apakah harga 23 rangkaian berikutnya akan berada dalam batas perkiraan harga pembeli, dan apakah mereka akan andal di rel?

**s35** (C27, C37)

EN: You wouldn't call the house finished because the contract is signed. A train deal is finished when the price can be explained, the trains arrive, and they keep running.

ID: Kamu tidak akan menyebut rumahmu selesai hanya karena kontraknya sudah diteken. Pembelian kereta baru bisa disebut tuntas saat harganya bisa dijelaskan, keretanya tiba, dan terus beroperasi.

**s36** (C28, C16)

EN: Public money helped buy the train at your platform, which makes your questions fair ones. To see why Jakarta turned down Japan's old trains in the first place, watch that story next.

ID: Uang negara ikut membeli kereta di peronmu, jadi pertanyaanmu sah. Untuk tahu kenapa Jakarta menolak kereta bekas Jepang sejak awal, tonton cerita itu berikutnya.

## Shorts

- **S1-auditor-found**: s04, s07, s14. Judul: What did the auditor find in Jakarta's train deal? Thumbnail: WHO CHECKED THE PRICE?
- **S2-eight-a-year**: s18, s19, s21. Judul: Eight trains a year were expected. Two or three got built. Thumbnail: WHERE ARE THE TRAINS?

## Judul dan thumbnail

1. Indonesia's Auditor Flagged Its New Train Deal. Who Pays? (ID: BPK Soroti Pembelian KRL Baru. Siapa yang Bayar?)
2. Jakarta's New Trains: What the State Auditor Found (ID: KRL Baru Jakarta: Ini Temuan Auditor Negara)
3. Indonesia Rejected Japan's Old Trains. Who Pays for the New Ones? (ID: Impor KRL Bekas Batal. Siapa Bayar yang Baru?)

Thumbnail: WHO CHECKED THE PRICE? / AUDITOR FLAGGED IT

Komentar pertama (draf): "Menurut kamu, informasi apa dari pengadaan ini yang harus dibuka ke publik?"

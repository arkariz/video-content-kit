# Profil channel T07: Microcosm - Every Cell in Your Body (@microcosmis)

## Identitas (2026-12-03)

Keputusan kreator: **konsep A (maskot aksolotl)**, dengan **foto profil dari konsep B (satu sel menyala)**. **Disetujui kreator 2026-12-03: foto profil `profil-B-kerumunan.png`, banner `banner-A-senja.png`, dan lembar aksolotl.** Varian lain disimpan sebagai arsip.

| File | Isi |
| --- | --- |
| `profil-A-dunia.png` (1080×1080) | sel menyala di atas dunia bulat berisi sel jaringan, kapiler menembusnya; paling dekat dengan susunan contoh |
| `profil-B-kerumunan.png` (**dipakai**) | sel menyala di antara kerumunan redup berlapis, cincin dan busur |
| `profil-C-pembuluh.png` | sel di rongga pembuluh (potongan melintang) dikelilingi sel jaringan |
| `banner-A-senja.png` (2560×1440, **dipakai**) | aksolotl di atas kapiler, sel menyala, tengara sel saraf dan deret epitel, sel darah putih, pulau sel |
| `banner-B-lagun.png` | komposisi sama, latar siang kehijauan |
| `pratinjau.png` | potongan bulat (270, 98, 32 px) dan potongan banner di HP |
| `maskot/` | lembar karakter aksolotl |

Acuan kekayaan gambar: banner dan foto profil T02 v3 (contoh dari kreator, 2026-12-03). Benda dunia ada di `dunia.tsx`.

Palet: plum dan indigo senja, koral `#FF6B6B` (sel yang dibahas), toska `#3ED6C4`, kuning judul `#FFE24A`, magenta insang `#E8488C`.

Penyederhanaan: ukuran relatif tidak nyata; sel saraf, epitel, dan "pulau" jaringan disusun sebagai pemandangan, bukan letak anatomi; aksolotl adalah maskot. Klaim bentuk yang digambar (sel darah merah cakram bercekung tanpa inti, keping darah pecahan tanpa inti, inti neutrofil berlobus tersambung) belum masuk tabel riset.

Render ulang: `node hasil/tracks/T07-every-cell/channel/render.mjs`, lalu `python3.12 hasil/tracks/T07-every-cell/channel/pratinjau.py`. Riwayat putaran: `putaran.md`.

## Metadata channel yang terpasang (dibaca dari halaman publik, 2026-12-05)

Deskripsi:

```
Every cell has a story. Every story reveals something about being human.
```

Kata kunci channel:

```
"cell biology" "human body" "how the body works" "biology animation" "science animation" "animated documentary" "human cells" "inside the human body" "anatomy and physiology" "immune system" "blood cells" "red blood cells" "white blood cells" DNA microbiology "science explained" "biology explained" Microcosm "Every Cell in Your Body" "biologi sel" "tubuh manusia"
```

## Aturan metadata per siklus (mulai 003)

Metadata membantu YouTube dan pencarian mengenali topik. Rekomendasi terutama mengikuti perilaku penonton (riwayat tonton, porsi yang ditonton, abaikan atau "tidak tertarik"; [YouTube Help](https://support.google.com/youtube/answer/16533387)), dan tag kalah penting dibanding judul, thumbnail, dan deskripsi ([YouTube Help](https://support.google.com/youtube/answer/146402)). Hook dan retensi tetap didahulukan; kata kunci tidak boleh membuat judul atau narasi kaku.

| Bagian | Aturan |
| --- | --- |
| Pilihan topik (`01`, `02-brief.md`) | Satu sel protagonis yang masuk salah satu kata kunci channel; tulis kata kunci mana di brief |
| Janji cerita (`03-script.json`) | Sesuai deskripsi channel: ada cerita satu sel, dan penutupnya menyebut satu hal konkret yang diungkapnya tentang tubuh penonton, bersandar pada klaim di tabel. Tanpa petuah umum |
| Narasi | Nama sel dan "your body" terucap di 30 detik pertama (Short: di 2 kalimat pertama) |
| Judul | Rasa ingin tahu dulu; memuat sel, kejadian, atau bagian tubuh yang dikenal. Tanpa embel nama channel. Short ≤60 karakter, tanpa titik di akhir |
| Deskripsi master | 2 kalimat pertama memuat nama sel dan "your body" secara wajar; lalu ringkasan, chapter, blok channel di bawah, "Narration uses a synthetic voice.", sumber, 3 tagar (`#cellbiology #humanbody` + satu tagar topik) |
| `tag` (`03-script.json`) | Urutan: 5 sampai 8 tag topik, lalu tag inti `Every Cell in Your Body, Microcosm, cell biology, human body, science animation`; tambah kata kunci channel hanya bila topiknya memang itu. Total ≤500 karakter |
| Tagar Short | `#cellbiology #humanbody` + satu tagar topik + `#Shorts` |
| Terjemahan Indonesia | Judul wajar (bukan kata per kata); deskripsi memuat "biologi sel" dan "tubuh manusia" dalam kalimat |
| Playlist (`06-teks-rilis.json`) | Seri darah `Your Bloodstream, Cell by Cell` untuk 001, 002, Short trombosit, dan 003 (keputusan kreator 2026-12-05). Video di luar seri memakai playlist pilar: `Strange Cells of Your Body`, `Your Body Under Attack`, `Machines Inside Your Cells` |

Blok channel di deskripsi master:

```
Microcosm - Every Cell in Your Body. Every cell has a story. Every story reveals something about being human. Animated cell biology about what happens inside the human body, with sources for each video. Basic biology, not medical advice.
```

`buatRencana` hanya memakai `promise`, chapter, sumber, dan `tags` dari naskah, jadi deskripsi lengkap, tagar, dan playlist ditulis agen di `06-teks-rilis.json` (bidang `deskripsi`, `tag`, `playlist`).

## Usulan deskripsi channel yang lebih lengkap (belum dipasang; kreator yang mengubah di Studio)

```
Every cell has a story. Every story reveals something about being human.

Microcosm - Every Cell in Your Body is an animated cell biology series. Each video follows one kind of cell inside the human body: red blood cells, white blood cells and the immune system, and the machinery that keeps them working. Every mechanism is drawn in original animation, with sources in the description.

Basic biology for curious people, not medical advice. Narration uses a synthetic voice.
```

Belum ada: email bisnis, tautan, keterangan audio Indonesia (menunggu fiturnya terbukti ada di channel ini).

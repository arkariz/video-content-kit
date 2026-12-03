# hasil/: semua hasil kerja agent

Folder ini berisi output, bukan instruksi. Satu repo menampung beberapa **track**. Satu track = satu niche + satu sudut, dengan progres, siklus, dan pelajarannya sendiri.

```
hasil/
├── STATE.md                    # portfolio: daftar track, kapasitas, langkah berikutnya (baca pertama)
├── LOG.md                      # riwayat portfolio, tidak dibaca saat boot
├── learnings-global.md         # pelajaran yang terbukti berlaku lintas track
├── catatan-verifikasi.md       # verifikasi ulang fakta platform (dibuat bila perlu)
├── youtube-reach/              # arsip impressions dan CTR per channel, dibuat scripts/youtube/analitik.mjs
├── legal/                      # privacy policy dan terms aplikasi Meta (diunggah kreator ke web publik)
├── 00-riset-niche/
│   ├── profil-kreator.md
│   ├── kandidat-niche.md       # 10-15 kandidat + data mentah
│   └── analisa-niche.md        # skor + usulan track
├── review/
│   ├── YYYY-MM-DD-review-portfolio.md   # keputusan lanjut / scale / pivot / jeda / drop
│   ├── YYYY-MM-DD-<topik>.md|csv        # analisis lintas track: audit visual, sampel dan studi video
│   └── <ID>-<siklus>/                   # paket review video (index.html), dibuat pipeline
└── tracks/
    └── T01-slug/
        ├── TRACK.md            # status track (frontmatter) + hipotesis + siklus + keputusan
        ├── LOG.md              # riwayat track, tidak dibaca saat boot
        ├── backlog.md
        ├── learnings.md
        ├── channel/            # opsional: profil, aset, dan generator aset channel
        ├── validasi/
        │   ├── rencana.md      # kriteria lulus/gagal ditulis SEBELUM data masuk
        │   └── hasil.md
        ├── siklus/
        │   └── NNN-slug/       # isi folder: lihat "Isi folder siklus"
        └── analitik/
            └── YYYY-MM-DD.md
```

## Isi folder siklus

Tidak semua file ada di setiap siklus; siklus lama memakai sebagian saja.

**Sumber** (ditulis agent atau kreator, diedit di sini):

| File | Isi |
| --- | --- |
| `01-riset-viral.md`, `02-brief.md` | riset outlier, tabel Riset fakta, brief |
| `03-script.json`, `03-naskah.md` | naskah dan `shots` per kalimat |
| `03-visual.json` | arah visual per scene (`produksi/CONTRACT.md`) |
| `04-shots.tsx`, `parts/` | komponen adegan R3 |
| `04-audio.json` | musik dan efek suara per siklus |
| `05-qa.md` | laporan QA anti-slop dengan keputusan |
| `06-publish-manual.md`, `06-teks-rilis.json` | teks rilis |

**Catatan proses dan status** (ditulis skrip, sebagian diisi agent atau kreator; jangan dibuat ulang dari nol):

| File | Isi |
| --- | --- |
| `04-still.json`, `04-still/` | skor, kritik, persetujuan, dan riwayat putaran still |
| `04-proses.jsonl` | jejak setiap render still dan video |
| `04-assets.json` | hasil render dan catatan suara |
| `06-rilis.json` (alat rilis), `06-publish.json` + `06-publish.md` (Upload-Post) | rencana, persetujuan, dan status publish. Satu siklus memakai satu jalur |
| `publish/` | bahan rilis, misalnya subtitle `.srt` (file yang sudah ada tidak ditimpa) |

**Keluaran turunan pipeline** (dibuat ulang oleh skrip, jangan diedit tangan; tetap di-commit karena `render.mjs` dan QA membacanya):

| File | Dibuat oleh |
| --- | --- |
| `04-visual-spec.json`, `04-stage.json` | `scripts/produksi/build-visual.mjs` |
| `05-qa.pra.json/.md`, `05-qa.auto.json/.md` | `scripts/pipeline/qa.mjs` |

File lain di folder siklus adalah catatan tambahan siklus itu.

ID track: `T` + dua digit, berurutan dan tidak pernah dipakai ulang, meskipun track lama sudah di-drop. Track yang di-drop tidak dihapus. Statusnya diganti `drop` dan alasannya dicatat, supaya pelajarannya tetap bisa dipakai.

Template untuk setiap file ada di `instruksi/templates/`.

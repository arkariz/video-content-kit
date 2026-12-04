---
mode_gate: otomatis              # tanya | otomatis; gate yang tetap berhenti: AGENTS.md bagian "Mode gate"
kapasitas_jam_per_minggu: 19     # dinaikkan untuk T07 (2026-12-03, keputusan kreator; angka perkiraan agent)
batas_track_aktif: 2             # maksimal track di tahap "aktif" sekaligus
batas_track_validasi: 3          # maksimal track di tahap "validasi" sekaligus
track_fokus: T01                # track yang dikerjakan bila kreator hanya bilang "mulai", contoh T01
langkah_berikutnya: "lanjut per track: baca langkah_berikutnya di TRACK.md"
menunggu_keputusan: null
review_portfolio_berikutnya: null   # tanggal ISO
terakhir_diperbarui: 2026-12-03
---

# STATE portfolio

File ini adalah memori kerja tingkat portfolio. Progres dan langkah berikutnya per track hanya ada di `hasil/tracks/<ID>/TRACK.md`. Saat tahap track berubah, perbarui tabel ini dan tambahkan satu baris di [LOG.md](LOG.md).

## Track

| ID | Niche | Sudut | Tahap | Channel | Jam/minggu | Keputusan terakhir |
| --- | --- | --- | --- | --- | --- | --- |
| T01 | Sejarah dan cara kerja uang | The plumbing of money | validasi | Money Plumbing | 5,5 | 2026-11-27: 004 tayang |
| T02 | Indonesia dan Asia Tenggara dari dalam | Why Southeast Asia works like this | validasi | Channel Asia Tenggara (@equator.logic di TikTok) | 6 | 2026-11-27: 002 tayang, 003 terjadwal |
| T03 | Sejarah dan cara kerja uang | When money breaks | usulan | Channel uang | - | 2026-11-24: cadangan |
| T04 | Sejarah dan cara kerja uang | Asian business empires | usulan | Channel uang (atau pilar channel Asia Tenggara) | - | 2026-11-24: cadangan |
| T05 | Indonesia dan Asia Tenggara dari dalam | Nusantara before the maps | usulan | Channel Asia Tenggara | - | 2026-11-24: cadangan |
| T06 | Indonesia dan Asia Tenggara dari dalam | Indonesia dalam 60 detik (Shorts ID) | usulan | Channel Asia Tenggara + FB/IG | - | 2026-11-24: cadangan |
| T07 | Biologi sel manusia | Every Cell in Your Body | validasi | Microcosm - Every Cell in Your Body (@microcosmis) | 7 | 2026-12-04: 001 tayang, 002 naskah menunggu persetujuan |

Tahap: `usulan` → `validasi` → `aktif` ⇄ `jeda` → `drop`. Lihat `instruksi/02-validasi-niche.md` dan `instruksi/09-review-portfolio.md`.

## Log

Di [LOG.md](LOG.md): tambahkan satu baris di akhirnya. Tidak perlu dibaca saat boot.

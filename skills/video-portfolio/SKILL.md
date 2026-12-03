---
name: video-portfolio
description: Manage a portfolio of parallel video-channel tracks (niche + angle) - create tracks, run niche validation (desk research V1, then a pre-registered market test V2 with locked pass/fail criteria), enforce capacity limits, and run portfolio reviews that decide scale, continue, pivot, pause, or drop per track. Use when the user says "validasi", "validasi niche", "track baru", "review portfolio", "jeda", "drop", "pivot", or wants to compare niches/angles.
---

# Video Portfolio

Satu kreator, beberapa track. Satu track = satu niche + satu sudut, dengan progresnya sendiri. Skill ini mengatur siklus hidup track: `usulan` → `validasi` → `aktif` ⇄ `jeda` → `drop`.

## Di mana aturannya

| Pekerjaan | Aturan | Template (`instruksi/templates/`) |
| --- | --- | --- |
| Validasi V1 dan V2 | `instruksi/02-validasi-niche.md`; ambang dan aturan keputusan di template rencana | `validasi-rencana.md`, `validasi-hasil.md` |
| Review portfolio | `instruksi/09-review-portfolio.md` | `review-portfolio.md` |
| Kapasitas | `AGENTS.md` aturan 8 dan `instruksi/09-review-portfolio.md` langkah 4 | - |

## Membuat track

1. ID berikutnya: `T` + dua digit, tidak pernah dipakai ulang. Folder `hasil/tracks/<ID>-slug/`.
2. TRACK.md berisi hipotesis satu kalimat ("Penonton X mau menonton format Y tentang Z dari kreator, karena bukti W"), pilar, topik yang dihindari, channel, dan jam per minggu.
3. Niche berbeda butuh channel berbeda. Sudut berbeda di niche yang sama boleh satu channel.
4. Buat `LOG.md` di folder track, lalu tambahkan track ke tabel di STATE.

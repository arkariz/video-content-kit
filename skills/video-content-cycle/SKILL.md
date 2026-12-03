---
name: video-content-cycle
description: Run the repeatable weekly video production loop for one track (niche + angle) in a multi-track portfolio - viral outlier research, brief, script.json, ElevenLabs voice and captions, R3 Remotion visuals, anti-slop QA, multi-platform publish prep, and analytics that feed learnings into the next cycle. Use when the user says "mulai", "lanjut T01", "siklus baru", "rekap", or wants the next video made; reads hasil/STATE.md and updates hasil/tracks/<ID>/TRACK.md.
---

# Video Content Cycle

Orkestrator untuk satu siklus konten di **satu track**: satu video master, potongan Shorts, dan versi Bahasa Indonesia. Siklus berulang setiap minggu di track itu, dan setiap siklus membaca pelajaran dari siklus sebelumnya di track yang sama. Satu sesi = satu track.

## Boot

1. Cari `hasil/STATE.md`. Kalau tidak ada, cek apakah folder ini Video Content Kit (ada `AGENTS.md` dan `instruksi/`). Kalau bukan, tawarkan untuk membuat struktur minimal lewat skill `video-portfolio`.
2. Kalau belum ada track, jalankan skill `video-niche-research` dulu.
3. Tentukan track: yang disebut kreator, lalu `track_fokus`, lalu track `aktif`/`validasi` yang paling lama tertunda. Track `usulan`, `jeda`, dan `drop` tidak dijalankan siklusnya.
4. Baca `hasil/tracks/<ID>/TRACK.md`. Kalau `menunggu_keputusan` (di STATE atau TRACK) terisi, tanyakan itu dulu.
5. Jalankan `langkah_berikutnya` track itu. Kalau track sedang `validasi`, ikuti paket uji di `validasi/rencana.md` (lihat skill `video-portfolio`).

## Langkah siklus

| # | Langkah | Instruksi rinci | Output | Gate |
| --- | --- | --- | --- | --- |
| 1 | Riset viral | `instruksi/03-riset-konten-viral.md` | `01-riset-viral.md` | Pilih 1 dari 3 sudut |
| 2 | Brief + naskah | `instruksi/04-naskah.md` | `02-brief.md`, `03-script.json`, `03-naskah.md` | Setujui naskah |
| 3 | Produksi (sebelum render) | `instruksi/05-produksi.md` | audio, caption, `04-still.json`, `04-assets.json` | Setujui still |
| 4 | QA | `instruksi/06-qa-anti-slop.md` + skill `video-anti-slop` | `05-qa.md` | Harus LULUS |
| 5 | Render | `instruksi/05-produksi.md` bagian 3d, lewat `scripts/pipeline/run.mjs` | render, paket review | Hanya setelah QA LULUS |
| 6 | Publish | `instruksi/07-publish.md` | `06-rilis.json` (alat rilis) atau `06-publish.json` (Upload-Post) | Selalu minta persetujuan |
| 7 | Analitik | `instruksi/08-analitik-dan-loop.md` | `hasil/tracks/<ID>/analitik/*.md`, `learnings.md`, `backlog.md` | Keputusan besar lewat review portfolio |

Sebelum naskah, arah visual, kode adegan, still, dan video, ikuti `AGENTS.md` bagian "Aturan baku sebelum still dan video".

Semua output siklus ada di `hasil/tracks/<ID>/siklus/NNN-slug/`. Rincian tiap langkah hanya ada di file instruksi pada tabel di atas.

## Aturan loop

- Setiap siklus baru membaca `learnings.md` track itu dan `hasil/learnings-global.md`, lalu menyebut pelajaran mana yang diterapkan di brief.
- Satu pelajaran baru dianggap pasti setelah didukung 2 siklus.
- Scale, pivot, jeda, dan drop tidak diputuskan di siklus. Kalau 3 siklus berturut-turut di bawah target CTR **dan** retensi setelah hook dan judul divariasikan, tandai track untuk review portfolio.
- Setiap langkah selesai: perbarui TRACK.md dan log sesuai `AGENTS.md` aturan 5.
- Laporkan ke kreator dalam 2 sampai 4 kalimat, diawali ID track: apa yang selesai, file yang ditulis, dan langkah berikutnya.

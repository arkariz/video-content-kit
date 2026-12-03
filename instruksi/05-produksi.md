# Langkah track: Produksi

Tujuan: dari `03-script.json` menghasilkan suara, caption, visual, dan render semua format. Semua tahap membaca file data yang sama, jadi perubahan naskah cukup dilakukan di satu tempat.

**Gaya wajib:** ilustrasi gerak penjelas R3 (`instruksi/referensi/gaya-visual.md`), dijalankan lewat `scripts/pipeline/run.mjs`. Scene `shots` dirender mesin R3 (`produksi/PIPELINE.md`, bagian "Mesin R3").

**Wajib sebelum still dan video:** `AGENTS.md` bagian "Aturan baku sebelum still dan video" (contoh P01b, tabel Riset fakta, `03-visual.json` versi 2). Berlaku juga untuk produksi ulang siklus lama.

## Prasyarat

- `.env` berisi `ELEVENLABS_API_KEY` dan `ELEVENLABS_VOICE_ID` (paket berbayar, karena paket gratis tidak boleh dipakai komersial). Opsional: `PEXELS_API_KEY`, `PIXABAY_API_KEY`.
- Node.js dan satu proyek Remotion bersama di `produksi/remotion/` untuk semua track. Komposisi membaca `script.json` dari track dan siklus yang sedang diproduksi, jadi gaya visual boleh beda per track lewat props. Kalau belum ada, buat dengan `npx create-video@latest`, lalu pasang skill Remotion sesuai dokumentasi resmi (https://www.remotion.dev/docs/ai/claude-code). Perintah instalasinya pernah berubah, jadi cek dokumentasinya dulu.
- Jangan pernah memanggil API ElevenLabs dari browser atau dari kode komposisi Remotion. Panggil dari skrip Node atau Python di terminal.

## 3a. Suara (ElevenLabs TTS)

1. Untuk setiap scene, panggil Text-to-Speech dengan `ELEVENLABS_VOICE_ID`. Pakai pronunciation dari `script.json` (alias atau ejaan fonetik) untuk istilah teknis.
2. Simpan ke `produksi/audio/<ID>/<siklus>/<lang>/scene-XX.mp3`.
3. Ukur durasi setiap file, lalu tulis ke `script.json` (`duration_ms` per scene per bahasa). Durasi audio menentukan durasi scene di Remotion.
4. Dengarkan sampel atau minta kreator mendengarkan 2 scene. Salah ucap istilah teknis adalah tanda slop yang paling cepat ketahuan.

## 3b. Caption (alignment TTS)

Rinciannya di `produksi/PIPELINE.md` bagian "Narasi dan caption".

1. `tts.mjs` menyimpan waktu per karakter (`<scene>.align.json`) di samping setiap mp3.
2. `captions.mjs` menyusun `produksi/captions/<ID>/<siklus>/<lang>.json` per kata dari alignment itu, per scene, tanpa API.
3. Speech-to-text hanya untuk cek salah ucap (scene EN yang memuat istilah `pronunciations`) dan sebagai cadangan bila alignment tidak ada atau tidak cocok.

## 3c. Footage B-roll

1. Dari `broll_keywords` di setiap scene, ambil 3 sampai 5 kandidat dari API Pexels dan Pixabay. Utamakan klip tanpa wajah yang jelas.
2. Buat halaman pratinjau sederhana (`produksi/preview/<ID>-<siklus>.html` berisi thumbnail + tautan) untuk kreator.
3. **Gate:** kreator memilih klip. Di mode `otomatis`, pilih klip yang paling relevan dan tidak generik.
4. Unduh klip terpilih, lalu catat di `04-assets.json`: URL sumber, ID klip, lisensi, tanggal unduh, dan scene yang memakainya.
5. Batas: footage stok maksimal sekitar sepertiga dari total durasi. Sisanya visual Remotion.

## 3d. Visual Remotion

Komposisi standar (semua membaca `script.json` + `04-assets.json` + captions):

| ID komposisi | Rasio | Isi |
| --- | --- | --- |
| `Master16x9` | 1920x1080 | Video penuh, audio Inggris |
| `Short9x16` | 1080x1920 | Satu `shorts_cut`, audio Inggris, caption besar |
| `ClipID9x16` | 1080x1920 | Satu `shorts_cut`, audio Indonesia, caption Indonesia |
| `Thumbnail` | 1280x720 | Still frame untuk 2 varian teks thumbnail |
| `ThumbnailShort` | 1080x1920 | Satu thumbnail per `shorts_cut` |

Aturan visual (selengkapnya `instruksi/referensi/gaya-visual.md`):

- Layout 9:16 dirancang ulang, bukan di-crop dari 16:9.
- Kode tampil dari file sumber nyata, bukan diketik ulang manual (supaya tidak ada typo atau kode palsu).
- Variasikan template: jangan pakai layout, warna, dan transisi yang persis sama 3 video berturut-turut.
- Caption dibakar ke video, ukuran terbaca di HP.
- Caption muncul **per kalimat**, bukan kata per kata. Jangan menulis `caption_mode` di siklus baru.
- Setiap Short punya thumbnail sendiri (`render.mjs --thumb`, hasil `Thumbnail-Short-<name>.png`).

## 3e. QA sebelum render, lalu render

1. Setelah audio, caption, dan still, status siklus di `TRACK.md` menjadi `qa`, lalu jalankan `instruksi/06-qa-anti-slop.md` (keputusan kreator 2026-11-27: QA **sebelum** render penuh).
2. Render penuh hanya setelah `05-qa.md` `LULUS` untuk isi yang sekarang. Jalankan lewat `scripts/pipeline/run.mjs` (`produksi/PIPELINE.md`, bagian "Gate QA sebelum render"); `render.mjs` langsung tidak memeriksa gate.
3. Render semua komposisi ke `produksi/render/<ID>/<siklus>/` dan catat nama file di `04-assets.json`. Gerak, irama, dan campuran musik dicek kreator setelah render.

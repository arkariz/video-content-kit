# produksi/

Engine Remotion bersama untuk semua track. Data dan output dipisah per `<ID>/<siklus>`.

- `remotion/`: engine (komposisi, `src/themes/<ID>`, mesin R3 di `src/r3/`). Sesi track hanya mengubah tema track-nya sendiri; adegan R3 per siklus ditulis di `04-shots.tsx` folder siklus.
- `contoh-r3/`: contoh naskah dan adegan R3 di luar siklus (dirender dengan `--script`).
- `footage-cache/index.json`: katalog global klip (lisensi, tanggal unduh, dipakai di mana). Di-commit.
- `footage-lisensi/<ID>/sources.json`: sumber dan atribusi klip berlisensi pihak lain. Di-commit.
- `preview/`: pilihan footage (`*.picks.json`, di-commit); halaman pratinjau dan kandidat dibuat ulang oleh `footage.mjs search`.
- `sfx/`, `voices.json`: efek suara orisinal dan suara per bahasa.
- Dokumen: `PIPELINE.md` (tahap dan gate), `CONTRACT.md` (kontrak visual), `STYLE.md` (gambar dan pemeran), `REFERENSI-GAYA.md`.
- `audio/ captions/ footage/ render/`: di-gitignore (captions di-commit). Caption disusun dari alignment TTS; speech-to-text hanya untuk cek salah ucap (PIPELINE.md, "Narasi dan caption").

## Jalur utama

Dari root repo (`--env-file` dibaca Node, bukan agent):

```
node --env-file=.env scripts/pipeline/run.mjs --track T01 --siklus 001 [--dry]
```

`run.mjs` menjalankan tahap berurutan dan memegang gate: audio dan caption, still (`still.mjs`), QA anti-slop (`05-qa.md` harus `LULUS`), baru render. Rinciannya di `PIPELINE.md`.

## Perintah per tahap (diagnostik dan preview)

Untuk mengulang satu tahap atau melihat hasil sementara. **`render.mjs` yang dipanggil langsung tidak memeriksa gate still maupun QA**, jadi jangan dipakai untuk menggantikan jalur utama.

```
node --env-file=.env scripts/produksi/tts.mjs --track T01 --siklus 001 --lang en [--scenes s01,s02]
node --env-file=.env scripts/produksi/captions.mjs --track T01 --siklus 001 --lang en
node --env-file=.env scripts/produksi/footage.mjs search   --track T01 --siklus 001
node --env-file=.env scripts/produksi/footage.mjs download --track T01 --siklus 001   # setelah picks.json diisi kreator
node scripts/produksi/render.mjs --track T01 --siklus 001 --comp Master16x9 --lang en
node scripts/produksi/render.mjs --track T01 --siklus 001 --comp Short9x16 --cut A1-zero-dollars-moved
```

Track audio bahasa lain seukuran master (untuk YouTube Studio > Languages): `render.mjs --comp Master16x9 --lang en --dub id` menghasilkan `Master16x9-audio-id.m4a`; scene yang lebih panjang dari slotnya dipercepat dan dilaporkan.

Suara per bahasa diatur di `produksi/voices.json` (EN boleh dari `ELEVENLABS_VOICE_ID`). Ejaan fonetik `pronunciations` hanya dipakai untuk EN.

Catatan: caption dibuat per scene (waktu relatif scene), bukan dari audio gabungan. Preview satu scene: `render.mjs ... --still s10,s19` (PNG di `render/<ID>/<siklus>/stills/`; scene R3 mendapat satu PNG per shot). Itu hanya preview: putaran still yang dinilai dijalankan `scripts/pipeline/still.mjs`. Render pendek: `--scenes s05,s06`.

## Gaya visual

Aturan wajib: `instruksi/referensi/gaya-visual.md`. Cara menggambar tokoh, palet, dan pemeran: `produksi/STYLE.md`. Kontrak di naskah: `produksi/CONTRACT.md`.

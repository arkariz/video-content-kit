// ElevenLabs TTS per scene (endpoint with-timestamps). Lanjut dari scene yang belum ada (idempotent). Concurrency 2.
// Selain <scene>.mp3 ditulis <scene>.align.json (waktu per karakter), bahan caption di captions.mjs.
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
import { ROOT, args, resolveCycle, readJson, writeJson, need, pLimit } from "./lib.mjs";
import { hashBuf, sidecarPath, ucapkan } from "./alignment.mjs";
const o = args(); const lang = o.lang || "en"; const { scriptPath } = resolveCycle(o.track, o.siklus);
// suara per bahasa: produksi/voices.json (track, lalu default); hanya EN yang boleh jatuh ke ELEVENLABS_VOICE_ID
const voices = readJson(path.join(ROOT, "produksi/voices.json"), {});
const voice = () => { const v = voices[o.track]?.[lang] ?? voices.default?.[lang] ?? (lang === "en" ? need("ELEVENLABS_VOICE_ID") : null); if (!v) throw new Error(`belum ada voice untuk bahasa "${lang}" di produksi/voices.json`); return v; };
const script = readJson(scriptPath); const outDir = path.join(ROOT, "produksi/audio", o.track, o.siklus, lang);
fs.mkdirSync(outDir, { recursive: true });
const pron = lang === "en" ? script.pronunciations || [] : []; // ejaan fonetik ditulis untuk EN
const only = o.scenes ? o.scenes.split(",") : null; // contoh: --scenes s01,s02 untuk sampel
const limit = pLimit(2);
// Opsional per naskah (mulai T07 003): script.voice[lang] = { model_id, voice_settings } dan scenes[].tts[lang] =
// narasi yang sama dengan audio tag ElevenLabs v3 ([curious], [sarcastic], ...) dan jeda "...". Naskah tanpa bidang ini
// tetap memakai eleven_multilingual_v2 tanpa voice_settings, jadi track lain tidak berubah.
const vcfg = script.voice?.[lang] || {};
const model = vcfg.model_id || "eleven_multilingual_v2";
// Buang tag [..] dan karakter sisipan (mis. "...") dari alignment supaya karakternya kembali sama dengan teks naskah.
const bersihkan = (al, target) => {
  if (!al?.characters) return al;
  const sasaran = [...target].filter((c) => /\S/.test(c)); let p = 0, tag = false; const keep = [];
  al.characters.forEach((c, i) => {
    if (c === "[") { tag = true; return; } if (tag) { if (c === "]") tag = false; return; }
    if (!/\S/.test(c)) { keep.push(i); return; }
    if (c === sasaran[p]) { keep.push(i); p++; }
  });
  const ambil = (a) => keep.map((i) => a[i]);
  return { characters: ambil(al.characters), character_start_times_seconds: ambil(al.character_start_times_seconds), character_end_times_seconds: ambil(al.character_end_times_seconds) };
};
await Promise.all(script.scenes.filter((s) => !only || only.includes(s.id)).map((s) => limit(async () => {
  const f = path.join(outDir, `${s.id}.mp3`);
  if (!fs.existsSync(f)) {
    const key = need("ELEVENLABS_API_KEY"), narasi = s.narration[lang], diarahkan = s.tts?.[lang];
    const kirim = ucapkan(diarahkan || narasi, pron).teks, target = ucapkan(narasi, pron).teks;
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice()}/with-timestamps?output_format=mp3_44100_128`, {
      method: "POST", headers: { "xi-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ text: kirim, model_id: model, ...(vcfg.voice_settings ? { voice_settings: vcfg.voice_settings } : {}) }) });
    if (!r.ok) throw new Error(`${s.id}: ${r.status} ${await r.text()}`);
    const j = await r.json(); if (!j.audio_base64) throw new Error(`${s.id}: respons tanpa audio_base64`);
    const audio = Buffer.from(j.audio_base64, "base64");
    // alignment dulu, baru mp3: kalau terputus di tengah, scene ini diulang
    writeJson(sidecarPath(f), { audio: hashBuf(audio), narasi, pronunciations: pron.map(({ term, say_as }) => ({ term, say_as })), alignment: diarahkan ? bersihkan(j.alignment, target) : j.alignment ?? null, ...(diarahkan ? { tts: kirim, model } : {}) });
    fs.writeFileSync(f, audio);
  }
  const sec = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());
  s.duration_ms = { ...(s.duration_ms || {}), [lang]: Math.round(sec * 1000) };
  console.log(s.id, s.duration_ms[lang], "ms");
})));
writeJson(scriptPath, script);
const total = script.scenes.reduce((a, s) => a + (s.duration_ms?.[lang] || 0), 0);
console.log(`Total ${lang}: ${(total / 60000).toFixed(2)} menit`);

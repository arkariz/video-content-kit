// Caption per kata per scene (waktu relatif awal scene), disusun lokal dari alignment TTS (tts.mjs).
// Speech-to-text hanya untuk cek salah ucap (QA A2): scene yang memuat istilah `pronunciations`, hanya EN,
// dan hanya bila audionya berubah. STT juga jadi cadangan untuk audio tanpa alignment yang belum punya caption.
// Pemakaian: node --env-file=.env scripts/produksi/captions.mjs --track T01 --siklus 001 [--lang en|id] [--scenes s01,s02]
import fs from "node:fs"; import path from "node:path";
import { ROOT, args, resolveCycle, readJson, writeJson, need } from "./lib.mjs";
import { hashFile, bacaSidecar, berIstilah, kataDariAlignment, samakanNaskah } from "./alignment.mjs";
const o = args(); const lang = o.lang || "en"; const { scriptPath } = resolveCycle(o.track, o.siklus);
const script = readJson(scriptPath);
const only = typeof o.scenes === "string" ? o.scenes.split(",") : null;
const asing = (only || []).filter((id) => !script.scenes.some((s) => s.id === id)); if (asing.length) throw new Error(`scene tidak ada di naskah: ${asing.join(", ")}`);

const dest = path.join(ROOT, "produksi/captions", o.track, o.siklus, `${lang}.json`);
const rawPath = dest.replace(/\.json$/, ".raw.json"), cachePath = dest.replace(/\.json$/, ".cache.json");
const out = readJson(dest, {}), raw = readJson(rawPath, {}), cache = readJson(cachePath, {});
const urut = (v) => Object.fromEntries(script.scenes.filter((s) => v[s.id]).map((s) => [s.id, v[s.id]]));
// tulis hanya bila isinya berubah, setelah tiap scene, supaya hasil STT yang sudah dibayar tidak hilang
const tulis = (p, v) => { if (JSON.stringify(readJson(p, null)) !== JSON.stringify(v)) writeJson(p, v); };
const simpan = () => { tulis(dest, urut(out)); if (lang === "en") tulis(rawPath, urut(raw)); tulis(cachePath, urut(cache)); };

let panggilan = 0;
async function stt(id, f) {
  const key = need("ELEVENLABS_API_KEY"); const fd = new FormData();
  fd.append("model_id", "scribe_v1"); fd.append("timestamps_granularity", "word"); fd.append("language_code", lang === "id" ? "ind" : "eng");
  fd.append("file", new Blob([fs.readFileSync(f)], { type: "audio/mpeg" }), `${id}.mp3`);
  const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": key }, body: fd });
  if (!r.ok) throw new Error(`${id}: ${r.status} ${await r.text()}`);
  panggilan++;
  const j = await r.json();
  return (j.words || []).filter((w) => w.type === "word").map((w) => ({ text: w.text, startMs: Math.round(w.start * 1000), endMs: Math.round(w.end * 1000) }));
}

for (const s of script.scenes) {
  if (only && !only.includes(s.id)) continue;
  const f = path.join(ROOT, "produksi/audio", o.track, o.siklus, lang, `${s.id}.mp3`);
  if (!fs.existsSync(f)) { console.warn(`lewati (tanpa audio${out[s.id] ? ", caption lama dipertahankan" : ""}):`, s.id); continue; }
  const narasi = s.narration[lang], hash = hashFile(f), side = bacaSidecar(f, hash);
  // caption tanpa catatan cache dan tanpa alignment berasal dari alur lama: dianggap milik audio yang ada
  const c = cache[s.id] ?? (side ? {} : { audio: out[s.id] ? hash : undefined, narasi: out[s.id] ? narasi : undefined, stt: raw[s.id] ? hash : undefined });
  const perluCek = lang === "en" && berIstilah(narasi, script.pronunciations);
  let transkrip = c.stt === hash ? raw[s.id] : undefined;
  if (lang === "en" && c.stt !== hash) { delete raw[s.id]; delete c.stt; } // transkrip dari audio lain tidak berlaku
  const cekUcapan = async () => { transkrip ??= await stt(s.id, f); if (lang === "en") { raw[s.id] = transkrip; c.stt = hash; } return transkrip; };

  if (c.audio !== hash || c.narasi !== narasi || !out[s.id]) {
    let kata = side && kataDariAlignment(side.narasi, side.pronunciations, side.alignment);
    if (kata) {
      if (side.narasi !== narasi) { console.warn(`${s.id}: naskah berubah setelah audio dibuat; hapus mp3-nya dan ulangi tts.mjs bila ucapannya ikut berubah`); kata = samakanNaskah(kata, narasi); }
    } else if (c.audio === hash && out[s.id]) kata = samakanNaskah(out[s.id], narasi); // audio sama, hanya naskah yang disunting
    else { console.warn(`${s.id}: ${side ? "alignment tidak cocok dengan teks" : "audio tanpa alignment"}, caption diambil dari speech-to-text`); kata = samakanNaskah(await cekUcapan(), narasi); }
    out[s.id] = kata; c.audio = hash; c.narasi = narasi;
    console.log(s.id, "caption", kata.length, "kata");
  }
  if (perluCek && c.stt !== hash) { await cekUcapan(); console.log(s.id, "transkrip balik untuk cek ucapan"); }
  cache[s.id] = c; simpan();
}
console.log(`Caption ${path.relative(ROOT, dest)} - ${panggilan} panggilan speech-to-text. Periksa istilah teknis lalu perbaiki manual.`);

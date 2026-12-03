// Uji TTS + caption + QA A2 dengan API tiruan (tanpa kredit, tanpa .env). Butuh ffmpeg. Pemakaian: node scripts/produksi/uji-caption.mjs
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import assert from "node:assert/strict";
import { spawnSync, execFileSync } from "node:child_process"; import { pathToFileURL } from "node:url";
import { ROOT } from "./lib.mjs";
import { ucapkan, kataDariAlignment } from "./alignment.mjs";

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "uji-caption-"));
const tulis = (f, v) => { const p = path.join(tmp, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, typeof v === "string" ? v : JSON.stringify(v)); };
const baca = (f) => JSON.parse(fs.readFileSync(path.join(tmp, f), "utf8"));
const ada = (f) => fs.existsSync(path.join(tmp, f));
// alignment tiruan: tiap karakter 0,1 dtk
const al = (t) => { const c = [...t]; return { characters: c, character_start_times_seconds: c.map((_, i) => i / 10), character_end_times_seconds: c.map((_, i) => (i + 1) / 10) }; };

// --- fungsi murni
const pron = [{ term: "Bumitama Agri", say_as: "Boo-mee-tah-mah Agri" }, { term: "ISO 8583", say_as: "I-S-O eighty-five eighty-three" }, { term: "QRIS", say_as: "kris" }];
const narasi = "Bumitama Agri reads ISO 8583, then QRIS. \"Done\" — $5.";
const { teks } = ucapkan(narasi, pron);
assert.equal(teks, pron.reduce((s, p) => s.split(p.term).join(p.say_as), narasi), "teks yang dikirim sama dengan split/join lama");
const k = kataDariAlignment(narasi, pron, al(teks));
assert.deepEqual(k.map((w) => w.text), narasi.split(/\s+/), "kata caption berejaan naskah");
k.forEach((w, i) => { assert.ok(w.endMs >= w.startMs && (!i || w.startMs >= k[i - 1].startMs), `waktu monoton: ${w.text}`); assert.deepEqual(Object.keys(w), ["text", "startMs", "endMs"]); });
const di = (s) => teks.indexOf(s) * 100;
assert.equal(k[0].startMs, 0); assert.equal(k[1].startMs, di("Agri"), "jumlah kata sama: dipasangkan kata per kata");
assert.equal(k[2].startMs, di("reads")); assert.equal(k[3].startMs, di("I-S-O"));
assert.equal(k[6].text, "QRIS."); assert.equal(k[6].startMs, di("kris")); assert.equal(k[6].endMs, di("kris") + 400, "titik tidak ikut dihitung");
assert.equal(kataDariAlignment(narasi, pron, al("teks lain")), null);
assert.equal(kataDariAlignment(narasi, pron, null), null);

// --- skrip penuh di salinan repo sementara
fs.cpSync(path.join(ROOT, "scripts"), path.join(tmp, "scripts"), { recursive: true });
tulis("palsu.mjs", `import fs from "node:fs"; import { execFileSync } from "node:child_process";
const al = ${al.toString()};
globalThis.fetch = async (url, init) => {
  const dengar = JSON.parse(fs.readFileSync(${JSON.stringify(path.join(tmp, "dengar.json"))}, "utf8"));
  if (url.includes("/with-timestamps")) { const { text } = JSON.parse(init.body); fs.appendFileSync(${JSON.stringify(path.join(tmp, "panggilan.log"))}, "tts " + text + "\\n");
    const f = ${JSON.stringify(path.join(tmp, "nada.mp3"))};
    execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "lavfi", "-i", "sine=frequency=" + (200 + Math.floor(Math.random() * 2000)) + ":duration=1", f]);
    return new Response(JSON.stringify({ audio_base64: fs.readFileSync(f).toString("base64"), alignment: al(text), normalized_alignment: null })); }
  if (url.endsWith("/speech-to-text")) { const id = init.body.get("file").name.replace(".mp3", ""); fs.appendFileSync(${JSON.stringify(path.join(tmp, "panggilan.log"))}, "stt " + id + "\\n");
    return new Response(JSON.stringify({ words: dengar[id].split(" ").map((text, i) => ({ type: "word", text, start: i, end: i + 0.5 })) })); }
  throw new Error("url tak dikenal " + url);
};`);
const siklus = "hasil/tracks/T09-uji/siklus/001-uji"; const cap = "produksi/captions/T09/001"; const aud = "produksi/audio/T09/001/en";
const naskah = { pronunciations: [{ term: "Palapa", say_as: "Pah-lah-pah" }], scenes: [
  { id: "s01", role: "hook", narration: { en: "The Palapa satellite went up.", id: "Satelit naik." } },
  { id: "s02", role: "body", narration: { en: "Nobody noticed at first.", id: "Tidak ada yang sadar." } }] };
tulis(`${siklus}/03-script.json`, naskah); tulis("hasil/tracks/T09-uji/TRACK.md", "---\n---\n"); tulis("produksi/voices.json", { default: { en: "suara-uji" } });
tulis("dengar.json", { s01: "The Palapa satellite went up.", s02: "Nobody noticed at first." });
const jalan = (skrip, extra = [], env = { ELEVENLABS_API_KEY: "tiruan" }) => {
  fs.rmSync(path.join(tmp, "panggilan.log"), { force: true });
  const r = spawnSync("node", ["--import", pathToFileURL(path.join(tmp, "palsu.mjs")).href, path.join(tmp, "scripts", skrip), "--track", "T09", "--siklus", "001", ...extra], { cwd: tmp, encoding: "utf8", env: { PATH: process.env.PATH, ...env } });
  return { ...r, panggil: ada("panggilan.log") ? fs.readFileSync(path.join(tmp, "panggilan.log"), "utf8").trim().split("\n") : [] };
};
const ok = (r) => { assert.equal(r.status, 0, r.stderr); return r.panggil; };
const temuan = () => { jalan("pipeline/qa.mjs", ["--pra"]); return baca(`${siklus}/05-qa.pra.json`).temuan.filter((f) => /^A[126]$/.test(f.id)); };

assert.deepEqual(ok(jalan("produksi/tts.mjs")).sort(), ["tts Nobody noticed at first.", "tts The Pah-lah-pah satellite went up."]);
assert.deepEqual(ok(jalan("produksi/captions.mjs")), ["stt s01"], "STT hanya untuk scene berpronunciations");
const caps = baca(`${cap}/en.json`);
assert.deepEqual(caps.s01.map((w) => w.text), naskah.scenes[0].narration.en.split(" ")); assert.deepEqual(caps.s02.map((w) => w.text), naskah.scenes[1].narration.en.split(" "));
assert.deepEqual(Object.keys(baca(`${cap}/en.raw.json`)), ["s01"]);
assert.deepEqual(temuan(), []);

// jalankan ulang tanpa perubahan audio: tidak ada panggilan API, bahkan tanpa key
assert.deepEqual(ok(jalan("produksi/tts.mjs", [], {})), []); assert.deepEqual(ok(jalan("produksi/captions.mjs", [], {})), []);
// perbaikan caption dengan tangan bertahan
const edit = baca(`${cap}/en.json`); edit.s02[0].startMs = 7; tulis(`${cap}/en.json`, edit);
assert.deepEqual(ok(jalan("produksi/captions.mjs", [], {})), []); assert.equal(baca(`${cap}/en.json`).s02[0].startMs, 7);

// audio scene diganti: QA menolak transkrip lama, lalu STT hanya untuk scene itu dan A2 menemukan salah ucap
fs.rmSync(path.join(tmp, aud, "s01.mp3")); ok(jalan("produksi/tts.mjs", ["--scenes", "s01"]));
assert.deepEqual(temuan().map((f) => f.id), ["A6"]);
tulis("dengar.json", { s01: "The paper satellite went up." });
assert.deepEqual(ok(jalan("produksi/captions.mjs", ["--scenes", "s01"])), ["stt s01"]);
assert.deepEqual(temuan().map((f) => f.id), ["A2"]); assert.equal(baca(`${cap}/en.json`).s02[0].startMs, 7, "--scenes tidak menyentuh scene lain");

// siklus alur lama (tanpa alignment dan cache): caption dan raw tidak diubah, tanpa panggilan
for (const f of [`${aud}/s01.align.json`, `${aud}/s02.align.json`, `${cap}/en.cache.json`]) fs.rmSync(path.join(tmp, f));
const lama = [`${cap}/en.json`, `${cap}/en.raw.json`].map((f) => fs.readFileSync(path.join(tmp, f), "utf8"));
assert.deepEqual(temuan().map((f) => f.id), ["A2"]);
assert.deepEqual(ok(jalan("produksi/captions.mjs", [], {})), []);
assert.deepEqual([`${cap}/en.json`, `${cap}/en.raw.json`].map((f) => fs.readFileSync(path.join(tmp, f), "utf8")), lama);
// audio hilang (mesin lain): caption dipertahankan
fs.rmSync(path.join(tmp, aud, "s02.mp3")); ok(jalan("produksi/captions.mjs", [], {})); assert.equal(baca(`${cap}/en.json`).s02[0].startMs, 7);
// audio lama diganti tanpa alignment: jatuh ke speech-to-text
execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "lavfi", "-i", "sine=frequency=100:duration=1", path.join(tmp, aud, "s02.mp3")]);
tulis("dengar.json", { s02: "Nobody noticed at first." });
assert.deepEqual(ok(jalan("produksi/captions.mjs")), ["stt s02"]); assert.equal(baca(`${cap}/en.json`).s02[0].startMs, 0);

fs.rmSync(tmp, { recursive: true, force: true });
console.log("uji caption: LULUS");

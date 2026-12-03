// Waktu kata dari alignment karakter TTS ElevenLabs (/with-timestamps). Fungsi murni plus berkas pendamping audio.
//   <audio>/<scene>.align.json  ditulis tts.mjs: teks naskah, ejaan fonetik yang dikirim, alignment, hash mp3
//   captions/<ID>/<NNN>/<lang>.cache.json  ditulis captions.mjs: dari audio mana caption dan transkrip STT dibuat
import fs from "node:fs"; import crypto from "node:crypto";

export const hashBuf = (b) => crypto.createHash("sha256").update(b).digest("hex").slice(0, 16);
export const hashFile = (f) => hashBuf(fs.readFileSync(f));
export const sidecarPath = (mp3) => mp3.replace(/\.mp3$/, ".align.json");

/** Berkas pendamping yang masih cocok dengan audio ber-hash `hash`; selain itu null (audio lama atau diganti tangan). */
export function bacaSidecar(mp3, hash) {
  const f = sidecarPath(mp3);
  if (!fs.existsSync(f)) return null;
  const j = JSON.parse(fs.readFileSync(f, "utf8"));
  return j.audio === hash ? j : null;
}

/** Scene yang memuat istilah `pronunciations`: hanya ini yang perlu dicek salah ucap lewat STT. */
export const berIstilah = (narasi, pronunciations = []) => pronunciations.some((p) => narasi.toLowerCase().includes(p.term.toLowerCase()));

const token = (s) => [...s.matchAll(/\S+/g)].map((m) => ({ text: m[0], a: m.index, b: m.index + m[0].length }));

// peta: untuk tiap unit teks keluaran, indeks (boleh pecahan) di teks sumber yang diwakilinya
function petaGanti(term, sayAs) {
  const t = token(term), s = token(sayAs);
  if (t.length > 1 && t.length === s.length) { // jumlah kata sama: pasangkan kata per kata
    const peta = []; let i = 0, j = 0;
    s.forEach((w, k) => {
      while (i < w.a) { peta.push(j); i++; }
      const n = w.b - w.a; for (let x = 0; x < n; x++) peta.push(t[k].a + (x * (t[k].b - t[k].a)) / n);
      i = w.b; j = t[k].b;
    });
    while (i < sayAs.length) { peta.push(j); i++; }
    return peta;
  }
  return Array.from({ length: sayAs.length }, (_, x) => (x * term.length) / sayAs.length);
}

/** Terapkan ejaan fonetik (sama dengan split/join berurutan) sambil mengingat asal tiap karakter di narasi. */
export function ucapkan(narasi, pronunciations = []) {
  let teks = narasi, peta = Array.from({ length: narasi.length }, (_, i) => i);
  for (const { term, say_as } of pronunciations) {
    if (!term) continue;
    let hasil = "", baru = [], dari = 0, i;
    while ((i = teks.indexOf(term, dari)) >= 0) {
      const awal = peta[i], akhir = i + term.length < teks.length ? peta[i + term.length] : narasi.length;
      const skala = (akhir - awal) / term.length;
      hasil += teks.slice(dari, i) + say_as;
      baru.push(...peta.slice(dari, i), ...petaGanti(term, say_as).map((x) => awal + x * skala));
      dari = i + term.length;
    }
    teks = hasil + teks.slice(dari); peta = baru.concat(peta.slice(dari));
  }
  return { teks, peta };
}

// waktu per unit teks yang dikirim; spasi di alignment boleh berbeda, karakter lain harus sama persis
function waktuKarakter(teks, al) {
  const { characters: c, character_start_times_seconds: s, character_end_times_seconds: e } = al || {};
  if (!c?.length || c.length !== s?.length || c.length !== e?.length) return null;
  const isi = []; c.forEach((x, k) => { for (let n = 0; n < x.length; n++) if (/\S/.test(x[n])) isi.push({ ch: x[n], s: s[k], e: e[k] }); });
  const out = new Array(teks.length).fill(null); let p = 0;
  for (let i = 0; i < teks.length; i++) {
    if (!/\S/.test(teks[i])) continue;
    if (isi[p]?.ch !== teks[i]) return null;
    out[i] = isi[p++];
  }
  return p === isi.length ? out : null;
}

const HURUF = /[\p{L}\p{N}$%&+=#@]/u; // tanda baca di tepi kata tidak ikut dihitung agar jeda tidak masuk ke kata

/**
 * Kata caption berejaan naskah dari alignment teks fonetik.
 * @returns {{text,startMs,endMs}[] | null}  null bila alignment tidak cocok dengan teks yang dikirim
 */
export function kataDariAlignment(narasi, pronunciations, alignment) {
  const { teks, peta } = ucapkan(narasi, pronunciations);
  const w = waktuKarakter(teks, alignment);
  if (!w) return null;
  const kata = token(narasi);
  const milik = kata.map(() => []);
  let k = 0;
  for (let i = 0; i < teks.length; i++) {
    if (!w[i]) continue;
    const asal = peta[i] + 1e-6;
    while (k < kata.length - 1 && asal >= kata[k + 1].a) k++;
    while (k > 0 && asal < kata[k].a) k--;
    milik[k].push({ ...w[i], huruf: HURUF.test(teks[i]) });
  }
  const out = kata.map((x, n) => {
    const huruf = milik[n].filter((c) => c.huruf), c = huruf.length ? huruf : milik[n];
    return { text: x.text, startMs: c.length ? Math.round(Math.min(...c.map((y) => y.s)) * 1000) : null, endMs: c.length ? Math.round(Math.max(...c.map((y) => y.e)) * 1000) : null };
  });
  // kata tanpa karakter sendiri (say_as lebih pendek dari istilahnya) berbagi waktu dengan tetangganya
  out.forEach((x, n) => { if (x.startMs === null) { const prev = out[n - 1]; x.startMs = x.endMs = prev ? prev.endMs : (out.find((y) => y.startMs !== null)?.startMs ?? 0); } });
  return out;
}

const normW = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).join(" ");

/** Samakan ejaan caption dengan naskah bila kata berbeda; waktu dibagi proporsional dalam rentang scene. */
export function samakanNaskah(kata, narasi) {
  if (!kata?.length || normW(kata.map((x) => x.text).join(" ")) === normW(narasi)) return kata;
  const a = kata[0].startMs, b = kata.at(-1).endMs, toks = narasi.trim().split(/\s+/), tot = toks.reduce((n, x) => n + x.length + 1, 0); let pos = a;
  return toks.map((x) => { const d = Math.round(((b - a) * (x.length + 1)) / tot); const r = { text: x, startMs: pos, endMs: Math.min(b, pos + d) }; pos += d; return r; });
}

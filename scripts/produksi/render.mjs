// Gabungkan script.json + durasi + captions + assets -> props, lalu render komposisi. Satu render per waktu.
// Opsi: --still s06[,s07] (gambar diam; scene R3: satu per shot, atau --at 1.2,5) · --scenes s06 (render pendek beberapa scene)
//       --script <path> (naskah lain, mis. produksi/contoh-r3/...; hasil ke render/_contoh/, 04-assets.json tidak diubah)
import path from "node:path"; import fs from "node:fs"; import { execFileSync } from "node:child_process";
import { ROOT, args, resolveCycle, readJson, writeJson, pauseSec } from "./lib.mjs"; import { timeShots } from "./r3.mjs"; import { fileHash, logProses } from "./proses.mjs";
const o = args(); const lang = o.lang || "en"; const comp = o.comp || "Master16x9"; const cut = o.cut; // --cut A1-zero-dollars-moved
const cyc = resolveCycle(o.track, o.siklus); const scriptPath = o.script ? path.resolve(ROOT, o.script) : cyc.scriptPath; const { assetsPath } = cyc; const script = readJson(scriptPath);
const contoh = !!o.script; const outBase = contoh ? `render/_contoh/${path.basename(path.dirname(scriptPath))}` : `render/${o.track}/${o.siklus}`;
const caps = readJson(path.join(ROOT, "produksi/captions", o.track, o.siklus, `${lang}.json`), {}); const assets = readJson(assetsPath, { renders: [] });
if (o.thumb) { // thumbnail dari script.thumbnails -> Thumbnail-A.png, Thumbnail-B.png, ...
  const list = script.thumbnails || []; if (!list.length) throw new Error("script.thumbnails kosong");
  const outDir = path.join(ROOT, "produksi/render", o.track, o.siklus); fs.mkdirSync(outDir, { recursive: true }); const tp = path.join(ROOT, "produksi/render", `.props-${o.track}-${o.siklus}-thumb.json`); const a = readJson(assetsPath, { renders: [] });
  const jobs = list.map((th, i) => ({ th, comp: "Thumbnail", name: `Thumbnail-${String.fromCharCode(65 + i)}.png` }));
  for (const c of script.shorts_cuts || []) { // satu thumbnail tegak 1080x1920 per Short
    if (c.thumbnail) jobs.push({ th: c.thumbnail, comp: "ThumbnailShort", name: `Thumbnail-Short-${c.name}.png` });
    else console.log(`  peringatan: Short ${c.name} belum punya "thumbnail" di shorts_cuts`);
  }
  if (jobs.some((j) => j.th.stage?.engine !== "r3")) throw new Error("thumbnail tanpa stage r3; mesin lama sudah dihapus (pulihkan dari git, commit 410b8ab)");
  for (const { th, comp: tc, name } of jobs) { writeJson(tp, { trackId: o.track, vertical: tc === "ThumbnailShort", ...th });
    execFileSync("npx", ["remotion", "still", "src/index.ts", tc, path.join(outDir, name), `--props=${tp}`, `--public-dir=${path.join(ROOT, "produksi")}`, "--frame=89", ...(th.stage?.engine === "r3" ? ["--gl=angle"] : [])], { cwd: path.join(ROOT, "produksi/remotion"), stdio: "ignore" });
    const rel = `render/${o.track}/${o.siklus}/${name}`; a.renders = [...a.renders.filter((r) => r.file !== rel), { file: rel, comp: tc }]; console.log("thumbnail", rel); }
  writeJson(assetsPath, a); process.exit(0);
}
// Siklus yang memakai lapisan 3D (@r3/three) butuh WebGL di Chrome headless.
const shotsFile = path.join(path.dirname(scriptPath), "04-shots.tsx");
// Pindai 04-shots.tsx dan semua .tsx di folder siklus (mis. parts/), karena import 3D bisa ada di file bagian.
const tsxFiles = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((x) => x.isDirectory() ? tsxFiles(path.join(d, x.name)) : x.name.endsWith(".tsx") ? [path.join(d, x.name)] : []) : [];
const gl = fs.existsSync(shotsFile) && tsxFiles(path.dirname(shotsFile)).some((f) => /@r3\/three|r3\/soft\//.test(fs.readFileSync(f, "utf8"))) ? ["--gl=angle"] : [];
// Gaya transisi: "halus" untuk semua siklus baru; siklus yang sudah dirender dengan gaya lama tetap "klasik" (--transisi mengganti).
const KLASIK = new Set(["T01/001", "T01/002", "T01/004", "T01/005", "T02/001", "T02/002", "T02/003", "T02/004", "T02/005"]); // T07/001 dikeluarkan 2026-12-03: diproduksi ulang gaya sinema
const transisi = o.transisi || (!contoh && KLASIK.has(`${o.track}/${o.siklus}`) ? "klasik" : "halus");
const FPS = 30; const PAUSE = Math.round(parseFloat(o.pause ?? "0.9") * FPS); // jeda akhir scene (detik)
const cutDef = cut && script.shorts_cuts.find((c) => c.name === cut);
const ids = o.still ? o.still.split(",") : o.scenes ? o.scenes.split(",") : cutDef ? cutDef.scene_ids : script.scenes.map((s) => s.id);
const shotsModule = path.relative(ROOT, path.join(path.dirname(scriptPath), "04-shots.tsx")).split(path.sep).join("/");
const scenes = ids.map((id, idx) => { const s = script.scenes.find((x) => x.id === id); if (!s) throw new Error(`${id}: scene tidak ada di ${path.relative(ROOT, scriptPath)}`); const ms = s.duration_ms?.[lang]; if (!ms) throw new Error(`${id}: belum ada duration_ms (${lang}); jalankan tts.mjs`);
  const audioFrames = Math.ceil((ms / 1000) * FPS), durationFrames = audioFrames + Math.round((o.pause !== undefined ? parseFloat(o.pause) : pauseSec(script.scenes.find((x) => x.id === ids[idx + 1]))) * FPS);
  if (!s.shots?.length) throw new Error(`${id}: scene tanpa shots; mesin lama sudah dihapus (pulihkan dari git, commit 410b8ab)`);
  let r3; { // mesin R3: waktu shot dan label dari caption per kata (scripts/produksi/r3.mjs)
    const tm = timeShots(s, caps[id] || [], (durationFrames / FPS) * 1000); for (const w of tm.warn) console.log("  peringatan R3:", w);
    r3 = { module: shotsModule, track: o.track, shots: tm.shots, transisi }; }
  return { id, type: s.visual?.type ?? (r3 ? "r3" : ""), text: s.visual?.on_screen_text || "", description: s.visual?.description ?? "", audio: `audio/${o.track}/${o.siklus}/${lang}/${id}.mp3`, r3, audioFrames, durationFrames, captions: caps[id] || [] }; });
// --dub id : track audio bahasa lain dengan timing persis video `lang` (efek suara ikut). Hanya audio yang dirender.
const dubbed = [];
if (o.dub) for (const s of scenes) { const ms = script.scenes.find((x) => x.id === s.id).duration_ms?.[o.dub]; if (!ms) throw new Error(`${s.id}: belum ada audio ${o.dub}`);
  s.audio = `audio/${o.track}/${o.siklus}/${o.dub}/${s.id}.mp3`; const rate = (ms / 1000) * FPS / (s.durationFrames - 2); if (rate > 1) { s.audioRate = Math.round(rate * 1000) / 1000; dubbed.push([s.id, s.audioRate]); } }
// caption per kalimat untuk semua siklus; "word" hanya untuk siklus lama yang sudah dirender begitu
// Master siklus baru (gaya halus) tanpa caption terbakar: penonton memakai CC (SRT dari alat rilis). Shorts tetap bercaption. --caption memaksa caption.
const tanpaCaption = comp === "Master16x9" && transisi === "halus" && !o.caption;
const props = { trackId: o.track, lang, scenes, vertical: comp !== "Master16x9", captionMode: tanpaCaption ? "none" : script.caption_mode ?? "sentence" };
const tmp = path.join(ROOT, "produksi/render", `.props-${o.track}-${o.siklus}${contoh ? "-contoh" : ""}.json`); writeJson(tmp, props);
const tag = cut ? "-" + cut : o.scenes ? "-" + ids.join("-") : "";
const outRel = o.dub ? `${outBase}/${comp}${tag}-audio-${o.dub}.m4a` : `${outBase}/${comp}${tag}-${lang}.mp4`; fs.mkdirSync(path.dirname(path.join(ROOT, "produksi", outRel)), { recursive: true });
if (o["props-only"]) { console.log("props", path.relative(ROOT, tmp)); process.exit(0); }
if (o.still) {
  const dibuat = [];
  for (const id of ids) {
    const one = { ...props, scenes: props.scenes.filter((s) => s.id === id) }; writeJson(tmp, one); const sc = one.scenes[0];
    // scene R3: satu gambar per shot (saat label sudah tampil), atau detik yang diminta lewat --at
    const at = o.at ? String(o.at).split(",").map((x) => [`t${x}`, Math.round(parseFloat(x) * FPS)]) : sc.r3 ? sc.r3.shots.map((x, i) => [`shot${i + 1}`, Math.round(((x.startMs + Math.min(x.endMs - x.startMs - 400, Math.max(1500, ...(x.labels || []).map((l) => l.atMs - x.startMs + 500)))) / 1000) * FPS)]) : [["", Math.max(1, sc.audioFrames - 8)]];
    for (const [name, frame] of at) {
      const out = path.join(ROOT, "produksi", outBase, "stills", `${id}-${comp}${name ? "-" + name : ""}.png`); fs.mkdirSync(path.dirname(out), { recursive: true });
      dibuat.push(out);
      execFileSync("npx", ["remotion", "still", "src/index.ts", comp, out, `--props=${tmp}`, `--public-dir=${path.join(ROOT, "produksi")}`, `--frame=${Math.min(sc.durationFrames - 1, Math.max(0, frame))}`, ...gl], { cwd: path.join(ROOT, "produksi/remotion"), stdio: "inherit" }); console.log("still", path.relative(ROOT, out));
    }
  }
  logProses(path.dirname(scriptPath), { jenis: "still", comp, scenes: ids, at: o.at ?? null, still: dibuat.map((f) => ({ file: path.relative(ROOT, f), hash: fileHash(f) })), perintah: process.argv.slice(2).join(" ") });
  process.exit(0);
}
execFileSync("npx", ["remotion", "render", "src/index.ts", comp, path.join(ROOT, "produksi", outRel), `--props=${tmp}`, `--public-dir=${path.join(ROOT, "produksi")}`, `--concurrency=${process.env.RENDER_CONCURRENCY || "50%"}`, `--timeout=${process.env.RENDER_TIMEOUT || 120000}`, ...gl, ...(o.dub ? ["--codec=aac"] : [])], { cwd: path.join(ROOT, "produksi/remotion"), stdio: "inherit" });
if (!contoh && !o.scenes) { assets.renders = [...assets.renders.filter((r) => r.file !== outRel), { file: outRel, comp, lang: o.dub || lang, cut: cut || null, ...(o.dub ? { dub: true, dipercepat: Object.fromEntries(dubbed) } : {}) }]; writeJson(assetsPath, assets); }
logProses(path.dirname(scriptPath), { jenis: "video", comp, lang: o.dub || lang, cut: cut || null, scenes: o.scenes ? ids : null, file: `produksi/${outRel}`, hash: fileHash(path.join(ROOT, "produksi", outRel)), perintah: process.argv.slice(2).join(" ") });
console.log("render", outRel);
if (o.dub) console.log(`dub ${o.dub}: ${dubbed.length} scene dipercepat`, dubbed.map(([i, r]) => `${i}×${r}`).join(" "));

// Lembar gerak (gate still, produksi/PIPELINE.md "Mesin R3" bagian 10): still tunggal tidak memperlihatkan transisi dan kamera.
// Skrip ini merender 5 frame di sekitar setiap batas shot (-0,5 -0,25 0 +0,25 +0,5 detik; transisi masuk scene berpusat 0,5 detik
// setelah scene mulai) dan 5 frame kamera sepanjang segmen terpanjang, lalu menyusunnya menjadi satu lembar per scene. Satu bundle untuk semua frame (cepat).
//   node scripts/pipeline/gerak.mjs --track T07 --siklus 002 [--scenes s01,s02] [--script <naskah lain>] [--comp Short9x16]
// Hasil: produksi/render/<T>/<S>/gerak/<scene>.jpg (atau render/_contoh/<folder>/gerak/ untuk --script).
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { createRequire } from "node:module";
import { ROOT, args, readJson } from "../produksi/lib.mjs";

const o = args(); const comp = o.comp || "Master16x9"; const contoh = !!o.script;
if (!o.track || !o.siklus) { console.error("pakai: --track <ID> --siklus <NNN> [--scenes ...] [--script ...]"); process.exit(1); }
const pass = ["--track", o.track, "--siklus", o.siklus, "--comp", comp, "--props-only", ...(o.scenes ? ["--scenes", o.scenes] : []), ...(o.script ? ["--script", o.script] : [])];
execFileSync("node", [path.join(ROOT, "scripts/produksi/render.mjs"), ...pass], { cwd: ROOT, stdio: "ignore" });
const props = readJson(path.join(ROOT, "produksi/render", `.props-${o.track}-${o.siklus}${contoh ? "-contoh" : ""}.json`));
const outBase = contoh ? `render/_contoh/${path.basename(path.dirname(path.resolve(ROOT, o.script)))}` : `render/${o.track}/${o.siklus}`;
const outDir = path.join(ROOT, "produksi", outBase, "gerak"), tmp = path.join(outDir, ".frame"); fs.mkdirSync(tmp, { recursive: true });

const rq = createRequire(path.join(ROOT, "produksi/remotion/package.json"));
const { bundle } = rq("@remotion/bundler"); const { renderStill, selectComposition, openBrowser } = rq("@remotion/renderer");
const kosong = path.join(tmp, "public"); fs.mkdirSync(kosong, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "produksi/remotion/src/index.ts"), publicDir: kosong,
  webpackOverride: (c) => ({ ...c, resolve: { ...c.resolve, modules: [...(c.resolve?.modules || ["node_modules"]), path.join(ROOT, "produksi/remotion/node_modules")], alias: { ...(c.resolve?.alias || {}), "@r3": path.join(ROOT, "produksi/remotion/src/r3") } } }) });
const browser = await openBrowser("chrome", { chromiumOptions: { gl: "angle" } });
const composition = await selectComposition({ serveUrl, id: comp, inputProps: props, puppeteerInstance: browser });
const FPS = composition.fps, scale = comp === "Master16x9" ? 0.25 : 0.2;
const OFF = [-0.5, -0.25, 0, 0.25, 0.5];

let mulai = 0;
for (const s of props.scenes) {
  const batas = []; // [label, detik global]
  (s.r3?.shots || []).forEach((sh, i) => { if (i === 0 ? mulai > 0 : sh.transition !== "hold") batas.push([`${s.id} #${i + 1} ${i === 0 ? "masuk" : sh.transition}`, mulai / FPS + (i === 0 ? (sh.transition === "cut" ? 0 : 0.5) : sh.startMs / 1000)]); });
  // kamera: segmen terpanjang (shot `hold` digabung ke shot sebelumnya), lima titik sepanjang segmen
  const shots = s.r3?.shots || [], ujung = (s.durationFrames / FPS) * 1000, segs = [];
  shots.forEach((sh, i) => { if (i > 0 && sh.transition === "hold") return; segs.push({ i, a: sh.startMs }); });
  segs.forEach((g, k) => { g.d = (segs[k + 1]?.a ?? ujung) - g.a; });
  const pj = segs.reduce((m, g) => (!m || g.d > m.d ? g : m), null);
  const baris = batas.map(([nama, at]) => ({ nama, frames: OFF.map((d) => Math.round((at + d) * FPS)) }));
  if (pj && pj.d > 3000) baris.push({ nama: `${s.id} kamera shot ${pj.i + 1}`, frames: [0.1, 0.3, 0.5, 0.7, 0.92].map((k) => Math.round((mulai / FPS + (pj.a + pj.d * k) / 1000) * FPS)) });
  const files = [];
  for (const [r, b] of baris.entries()) for (const [c, f] of b.frames.entries()) {
    const out = path.join(tmp, `${s.id}-${r}-${c}.jpg`);
    await renderStill({ serveUrl, composition, inputProps: props, output: out, imageFormat: "jpeg", jpegQuality: 75, scale, frame: Math.max(0, Math.min(composition.durationInFrames - 1, f)), puppeteerInstance: browser, overwrite: true });
    files.push(out);
  }
  if (files.length) {
    const cols = OFF.length, rows = baris.length, inputs = files.flatMap((f) => ["-i", f]);
    const layout = files.map((_, i) => `${i % cols === 0 ? "0" : Array.from({ length: i % cols }, () => "w0").join("+")}_${Math.floor(i / cols) === 0 ? "0" : Array.from({ length: Math.floor(i / cols) }, () => "h0").join("+")}`).join("|");
    const lembar = path.join(outDir, `${s.id}.jpg`);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...inputs, "-filter_complex", files.length > 1 ? `xstack=inputs=${files.length}:layout=${layout}` : "null", "-q:v", "3", lembar]);
    console.log(`lembar ${path.relative(ROOT, lembar)}: ${rows} baris (${baris.map((b) => b.nama).join("; ")})`);
  }
  mulai += s.durationFrames;
}
await browser.close({ silent: true }); fs.rmSync(tmp, { recursive: true, force: true });

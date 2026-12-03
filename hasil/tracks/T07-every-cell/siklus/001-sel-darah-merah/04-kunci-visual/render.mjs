// Render kunci visual T07 001 (thumbnail A/B, alternatif, Shorts, dua still hero) lewat komposisi Thumbnail, tanpa audio.
// Dari root repo: node hasil/tracks/T07-every-cell/siklus/001-sel-darah-merah/04-kunci-visual/render.mjs [id,id] [--putaran N]
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)); const siklus = path.dirname(here); const root = path.resolve(here, "../../../../../..");
const module = path.relative(root, path.join(siklus, "04-shots.tsx")).split(path.sep).join("/");
const script = JSON.parse(fs.readFileSync(path.join(siklus, "03-script.json"), "utf8"));
const [A, B] = script.thumbnails; const [S1, S2] = script.shorts_cuts.map((c) => c.thumbnail);
const jobs = {
  thumbA: { ...A, name: "thumb-A-brain" }, thumbB: { ...B, name: "thumb-B-dna" },
  thumbS1: { ...S1, name: "short-S1", vertical: true }, thumbS2: { ...S2, name: "short-S2", vertical: true },
  kv14: { lines: [], name: "still-s14-lontar" }, kv37: { lines: [], name: "still-s37-celah" },
  kv14label: { lines: [], name: "label-s14-lontar" }, kv37label: { lines: [], name: "label-s37-celah" },
};
const arg = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2].split(",") : Object.keys(jobs);
const i = process.argv.indexOf("--putaran"); const out = path.join(root, "produksi/render/T07/001/kunci"); fs.mkdirSync(out, { recursive: true });
const arsip = i > 0 ? path.join(here, `putaran-${process.argv[i + 1]}`) : null; if (arsip) fs.mkdirSync(arsip, { recursive: true });
const tmp = path.join(os.tmpdir(), "t07-001-kv.json");
for (const id of arg) {
  const { lines, name, vertical = false, gaya } = jobs[id]; const png = path.join(out, `${name}.png`);
  fs.writeFileSync(tmp, JSON.stringify({ trackId: "T07", vertical, lines, gaya, stage: { engine: "r3", module, scene: id } }));
  execFileSync("npx", ["remotion", "still", "src/index.ts", vertical ? "ThumbnailShort" : "Thumbnail", png, `--props=${tmp}`, `--public-dir=${path.join(root, "produksi")}`, "--frame=89", "--gl=angle", ...(vertical ? [] : ["--scale=1.5"])], { cwd: path.join(root, "produksi/remotion"), stdio: ["ignore", "ignore", "inherit"] });
  if (arsip) execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "82", "-Z", vertical ? "1280" : "1280", png, "--out", path.join(arsip, `${name}.jpg`)], { stdio: "ignore" });
  console.log("ok", path.relative(root, png));
}

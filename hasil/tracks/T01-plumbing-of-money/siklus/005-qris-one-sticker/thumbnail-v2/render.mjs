// Render opsi thumbnail A/B ke produksi/render/T01/005/thumbnail-v2/ (thumbnail yang sudah terunggah tidak ditimpa).
// Jalankan dari root repo: node hasil/tracks/T01-plumbing-of-money/siklus/005-qris-one-sticker/thumbnail-v2/render.mjs [id,id]
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)); const root = path.resolve(here, "../../../../../..");
const module = path.relative(root, path.join(here, "04-shots.tsx")).split(path.sep).join("/");
const out = path.join(root, "produksi/render/T01/005/thumbnail-v2"); fs.mkdirSync(out, { recursive: true });
const W = "#ffffff", Y = "#ffd23f";
const L = (a, as, ac, b, bs, bc) => [{ text: a, size: as, color: ac }, { text: b, size: bs, color: bc }];
const jobs = {
  tA: ["Thumbnail-A", L("EVERY", 190, W, "APP?!", 225, Y)],
  tB: ["Thumbnail-B", L("ZERO", 210, Y, "FEE?!", 225, W)],
  tC: ["Thumbnail-C", L("NO US", 170, W, "DOLLARS", 170, Y)],
  tP: ["Thumbnail-Peli", L("EVERY", 180, W, "APP?!", 215, Y)],
};
const ids = process.argv[2] ? process.argv[2].split(",") : Object.keys(jobs);
const tmp = path.join(os.tmpdir(), "t01-005-thumbv2.json");
for (const id of ids) {
  const [name, lines] = jobs[id];
  fs.writeFileSync(tmp, JSON.stringify({ trackId: "T01", vertical: false, lines, stage: { engine: "r3", module, scene: id } }));
  execFileSync("npx", ["remotion", "still", "src/index.ts", "Thumbnail", path.join(out, `${name}.png`), `--props=${tmp}`, `--public-dir=${path.join(root, "produksi")}`, "--frame=89", "--gl=angle"], { cwd: path.join(root, "produksi/remotion"), stdio: ["ignore", "ignore", "inherit"] });
  console.log("ok", name);
}

// Render lembar karakter ke folder ini. Jalankan dari root repo: node <path file ini>
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)); const root = path.resolve(here, "../../../../..");
const module = path.relative(root, path.join(here, "04-shots.tsx")).split(path.sep).join("/");
const tmp = path.join(os.tmpdir(), "T07-maskot.json");
fs.writeFileSync(tmp, JSON.stringify({ trackId: "T07", vertical: false, lines: [], stage: { engine: "r3", module, scene: "lembar" } }));
execFileSync("npx", ["remotion", "still", "src/index.ts", "Thumbnail", path.join(here, "lembar.png"), `--props=${tmp}`, `--public-dir=${path.join(root, "produksi")}`, "--frame=89", "--scale=1.5", "--gl=angle"], { cwd: path.join(root, "produksi/remotion"), stdio: ["ignore", "ignore", "inherit"] });
console.log("ok lembar");

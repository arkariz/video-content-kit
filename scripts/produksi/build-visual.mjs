// Validasi kontrak naskah dan turunkan 04-visual-spec.json serta 04-stage.json dari 03-script.json (tanpa LLM).
// Kontrak: lihat produksi/CONTRACT.md. Pemakaian: node scripts/produksi/build-visual.mjs --track T01 --siklus 001 [--check] [--script <path>]
// Setiap scene wajib punya `shots` (gaya R3), divalidasi lewat scripts/produksi/r3.mjs: shots, anchor, cast, dan komponen di 04-shots.tsx.
import path from "node:path"; import { ROOT, args, resolveCycle, readJson, writeJson } from "./lib.mjs"; import { validateR3, validateVisualSpec } from "./r3.mjs";
const o = args(); const cyc = resolveCycle(o.track, o.siklus); const scriptPath = o.script ? path.resolve(ROOT, o.script) : cyc.scriptPath; const dir = o.script ? path.dirname(scriptPath) : cyc.dir; const script = readJson(scriptPath);
if (o.script) o.check = true; // naskah contoh: hanya validasi
const errs = []; const warn = []; const e = (id, m) => errs.push(`${id}: ${m}`);
const vspec = {}, stage = {};
const ids = new Set(script.scenes.map((s) => s.id));
// ---- R3 (gaya wajib sejak 2026-11-26): shots per kalimat, anchor, cast, komponen adegan
const r3v = validateR3(script, { track: o.track, scriptPath }); r3v.errs.forEach((x) => errs.push(x)); r3v.warn.forEach((x) => warn.push(x));
// ---- arah visual 03-visual.json (V-1 sampai V-14), hanya bila naskah menulis visual_spec
for (const f of validateVisualSpec(script, { scriptPath })) (f.level === "kritis" ? errs : warn).push(`${f.id}: ${f.code} ${f.msg}`);
for (const s of script.scenes) {
  if (s.shots?.length) stage[s.id] = { engine: "r3" }; else e(s.id, "tanpa `shots` (gaya R3)");
}
for (const f of script.shorts_cuts ?? []) for (const i of f.scene_ids) if (!ids.has(i)) e(f.name, `scene ${i} tidak ada`);
for (const w of warn) console.log("  peringatan:", w);
if (errs.length) { console.log(`KONTRAK TIDAK VALID (${errs.length}):`); for (const x of errs) console.log("  -", x); process.exit(1); }
if (!o.check) { writeJson(path.join(dir, "04-visual-spec.json"), vspec); writeJson(path.join(dir, "04-stage.json"), stage); }
console.log(`${o.check ? "valid" : "ditulis"}: ${Object.keys(vspec).length} spec, ${Object.keys(stage).length} adegan (${r3v.r3.length} R3)`);

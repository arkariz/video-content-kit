// T07 siklus 002: serpihan dan neutrofil (nada perang). Komponen adegan di parts/; aset subjek di parts/sel.tsx.
// Hero s01, s08, s21 di parts/hero.tsx (arah disetujui putaran 8). Kelompok 1 (s02-s11) di parts/k1.tsx, aset di parts/aset2.tsx; kelompok 2 di parts/k2.tsx, kelompok 3 (s23-s34) di parts/k3.tsx, kelompok 4 (s35-s45) di parts/k4.tsx.
// Aturan: tiap benda punya nama dan klaim (01-riset-viral.md). Arah gaya sama dengan 001 (cahaya pusat, datar bertingkat, tanpa garis tepi).
import { defineShots, shot } from "@r3";
import { S01a, S01b, S08a, S08b, S21, k } from "./parts/hero";
import { k1 } from "./parts/k1";
import { k2 } from "./parts/k2";
import { k3 } from "./parts/k3";
import { k4 } from "./parts/k4";

export default defineShots({
  // kunci adegan ditulis eksplisit agar validasi kontrak (scripts/produksi/r3.mjs) menemukannya
  s02: k1.s02,
  s03: k1.s03,
  s04: k1.s04,
  s05: k1.s05,
  s06: k1.s06,
  s07: k1.s07,
  s09: k1.s09,
  s10: k1.s10,
  s11: k1.s11,
  s12: k2.s12,
  s13: k2.s13,
  s14: k2.s14,
  s15: k2.s15,
  s16: k2.s16,
  s17: k2.s17,
  s18: k2.s18,
  s19: k2.s19,
  s20: k2.s20,
  s22: k2.s22,
  s23: k3.s23,
  s24: k3.s24,
  s25: k3.s25,
  s26: k3.s26,
  s27: k3.s27,
  s28: k3.s28,
  s29: k3.s29,
  s30: k3.s30,
  s31: k3.s31,
  s32: k3.s32,
  s33: k3.s33,
  s34: k3.s34,
  s35: k4.s35,
  s36: k4.s36,
  s37: k4.s37,
  s38: k4.s38,
  s39: k4.s39,
  s40: k4.s40,
  s41: k4.s41,
  s42: k4.s42,
  s43: k4.s43,
  s44: k4.s44,
  s45: k4.s45,
  s01: [
    shot(S01a, k({ labels: { SPLINTER: [560, 170, "none"] }, focus: 960 }, [{ at: 0, x: 960, y: 520, z: 1.12 }, { at: "splinter+0.6", x: 900, y: 470, z: 1.2 }, { at: "akhir", x: 860, y: 450, z: 1.32 }])),
    shot(S01b, k({ labels: { "THE WALL": [560, 170, "none"] }, focus: 900 }, [{ at: 0, x: 900, y: 520, z: 1.1 }, { at: "wall", x: 860, y: 560, z: 1.22 }, { at: "akhir", x: 840, y: 580, z: 1.3 }])),
  ],
  s08: [
    shot(S08a, k({ labels: { "2-5 LOBES": [560, 170, "none"], GRANULES: [560, 250, "none"] }, focus: 900 }, [{ at: 0, x: 960, y: 520, z: 1.04 }, { at: "lobes", x: 900, y: 500, z: 1.12 }, { at: "akhir", x: 880, y: 500, z: 1.16 }])),
    shot(S08b, { labels: { WEAPONS: [960, 70, "none"], MICROSCOPE: [960, 990, "none"] }, focus: 960 }),
  ],
  s21: [
    shot(S21, k({ labels: { "FORCES THROUGH": [560, 240, "none"], OUT: [560, 320, "none"] }, focus: 920 }, [{ at: 0, x: 920, y: 520, z: 1.08 }, { at: "forces", x: 910, y: 560, z: 1.14 }, { at: "akhir", x: 900, y: 600, z: 1.18 }])),
  ],
});

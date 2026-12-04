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
  ...k1,
  ...k2,
  ...k3,
  ...k4,
  s01: [
    shot(S01a, k({ labels: { SPLINTER: [560, 170, "none"] }, focus: 960 }, [{ at: 0, x: 960, y: 520, z: 1.12 }, { at: "splinter+0.6", x: 900, y: 470, z: 1.2 }, { at: "akhir", x: 860, y: 450, z: 1.32 }])),
    shot(S01b, k({ labels: { "THE WALL": [560, 170, "none"] }, focus: 900 }, [{ at: 0, x: 900, y: 520, z: 1.1 }, { at: "wall", x: 860, y: 560, z: 1.22 }, { at: "akhir", x: 840, y: 580, z: 1.3 }])),
  ],
  s08: [
    shot(S08a, k({ labels: { "2-5 LOBES": [560, 170, "none"], GRANULES: [560, 250, "none"] }, focus: 900 }, [{ at: 0, x: 960, y: 520, z: 1.04 }, { at: "lobes", x: 900, y: 500, z: 1.12 }, { at: "akhir", x: 880, y: 500, z: 1.16 }])),
    shot(S08b, { labels: { WEAPONS: [960, 70, "none"], MICROSCOPE: [960, 990, "none"] }, focus: 960 }),
  ],
  s21: [
    shot(S21, k({ labels: { "FORCES THROUGH": [560, 170, "none"], OUT: [560, 250, "none"] }, focus: 920 }, [{ at: 0, x: 920, y: 520, z: 1.08 }, { at: "forces", x: 910, y: 560, z: 1.16 }, { at: "akhir", x: 900, y: 620, z: 1.24 }])),
  ],
});

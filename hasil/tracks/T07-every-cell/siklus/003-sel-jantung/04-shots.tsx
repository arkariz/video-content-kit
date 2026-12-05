// T07 siklus 003: sel otot jantung. Komponen adegan di parts/; aset subjek di parts/jantung.tsx.
// Putaran still pertama: scene hero s02, s10, s11, s25, s36, s46 (parts/hero.tsx). Scene lain menyusul setelah arah disetujui.
import { defineShots, shot } from "@r3";
import type { KunciKamera, ShotOpts } from "@r3";
import { S02a, S02b, S10a, S10b, S11a, S11b, S25, S36a, S36b, S46 } from "./parts/hero";

const k = (opts: ShotOpts, kamera: KunciKamera[]) => ({ paralaks: true, ...opts, kamera });

export default defineShots({
  s02: [
    shot(S02a, k({ labels: { "HEART MUSCLE": [560, 130, "none"] }, focus: 940 }, [{ at: 0, x: 960, y: 540, z: 1.02 }, { at: "muscle+0.8", x: 900, y: 520, z: 1.12 }, { at: "akhir", x: 890, y: 515, z: 1.15 }])),
    shot(S02b, k({ labels: { "YOUR AGE": [560, 130, "none"] }, focus: 940 }, [{ at: 0, x: 890, y: 515, z: 1.15 }, { at: "old", x: 970, y: 500, z: 1.08 }, { at: "akhir", x: 980, y: 495, z: 1.1 }])),
  ],
  s10: [
    shot(S10a, k({ labels: { CALENDAR: [1240, 150, "none"] }, focus: 960 }, [{ at: 0, x: 920, y: 540, z: 1.08 }, { at: "calendar+0.8", x: 960, y: 540, z: 1.02 }, { at: "akhir", x: 970, y: 540, z: 1.05 }])),
    shot(S10b, k({ labels: { "THE YEAR": [560, 110, "none"] }, focus: 960 }, [{ at: 0, x: 960, y: 520, z: 1.0 }, { at: "year", x: 990, y: 530, z: 1.08 }, { at: "akhir", x: 1000, y: 535, z: 1.1 }])),
  ],
  s11: [
    shot(S11a, k({ labels: { "HEART MUSCLE CELL": [560, 130, "none"] }, focus: 900 }, [{ at: 0, x: 940, y: 540, z: 0.96 }, { at: "akhir", x: 910, y: 540, z: 1.08 }])),
    shot(S11b, k({ labels: { BRANCHED: [1520, 210, "none"], STRIPED: [330, 330, "none"], NUCLEUS: [1230, 800, "none"] }, focus: 900 }, [{ at: 0, x: 910, y: 540, z: 1.08 }, { at: "nucleus", x: 890, y: 545, z: 1.38 }, { at: "akhir", x: 885, y: 545, z: 1.46 }])),
  ],
  s25: [shot(S25, k({ labels: { RIVETS: [520, 90, "none"], "TINY DOORS": [1360, 90, "none"] }, focus: 960 }, [{ at: 0, x: 980, y: 540, z: 1.0 }, { at: "rivets+0.6", x: 1000, y: 525, z: 1.12 }, { at: "doors+0.4", x: 1005, y: 515, z: 1.26 }, { at: "akhir", x: 1010, y: 515, z: 1.3 }]))],
  s36: [
    shot(S36a, k({ labels: { "FEEDING VESSELS": [400, 140, "none"] }, focus: 940 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 990, y: 520, z: 1.12 }])),
    shot(S36b, k({ labels: { PINCHED: [560, 100, "none"] }, focus: 940 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "pinches", x: 950, y: 535, z: 1.1 }, { at: "akhir", x: 945, y: 535, z: 1.14 }])),
  ],
  s46: [shot(S46, k({ labels: { "SAME CREW": [560, 130, "none"] }, focus: 960 }, [{ at: 0, x: 990, y: 590, z: 1.42 }, { at: "crew", x: 975, y: 565, z: 1.22 }, { at: "akhir", x: 960, y: 540, z: 1.0 }]))],
});

// T07 siklus 003: sel otot jantung. Komponen adegan di parts/; aset subjek di parts/jantung.tsx.
// parts/hero.tsx: s02, s10, s11, s25, s36, s46 (arah disetujui kreator 2026-12-05). parts/dinding.tsx: dinding jantung dan pembuluh.
// parts/aula.tsx: peta jantung. parts/laut.tsx: metafora perahu. parts/luar.tsx: dunia di luar tubuh dan jaringan lain.
// Transisi "hold" menyatu dengan segmen sebelumnya, jadi shot itu memakai komponen yang sama.
import type React from "react";
import { defineShots, shot } from "@r3";
import type { KunciKamera, ShotOpts } from "@r3";
import { S02, S10a, S10b, S11, S25, S36a, S36b, S46 } from "./parts/hero";
import { S15a, S15b, S16, S17a, S17b, S18, S20, S23a, S23b, S23c, S23d, S24a, S24b, S26a, S26b, S29a, S29c, S31, S33, S34, S35, S38, S41a, S41b, S42 } from "./parts/dinding";
import { S22, S27, S28c, S30, S39a, S39c, S40, S47 } from "./parts/aula";
import { S19, S28a, S28d, S32, S39b, S43 } from "./parts/laut";
import { S01a, S01b, S03, S04, S05a, S05b, S06, S07a, S07c, S08, S09, S12, S13, S14a, S14c, S21, S37, S44a, S44b, S45 } from "./parts/luar";

const k = (opts: ShotOpts, kamera: KunciKamera[]) => ({ paralaks: true, ...opts, kamera });
type L = ShotOpts["labels"];
/** label di koordinat layar (kamera diam atau dorongan sangat kecil); xv = x untuk 9:16 */
const lab = (...d: [string, number, number][]): L => Object.fromEntries(d.map(([t, x, y]) => [t, [x, y, "none"]])) as L;
/** dorongan halus */
const d = (komp: React.FC, z0 = 1, z1 = 1.07, labels?: L, x = 960, y = 540, focus = 940) => shot(komp, k({ labels, focus }, [{ at: 0, x, y, z: z0 }, { at: "akhir", x, y, z: z1 }]));

export default defineShots({
  s01: [d(S01a, 1.02, 1.1, undefined, 900, 560), d(S01b, 1, 1.04, lab(["4 WEEKS", 760, 200], ["NO TRACE", 960, 250]))],
  s03: [d(S03, 1, 1.09, undefined, 980, 580)],
  s04: [d(S04, 1, 1.05, lab(["COLD WAR", 760, 140], ["OVER AND OVER", 1000, 420]))],
  s05: [d(S05a, 1.02, 1.08, lab(["CARBON-14", 960, 180])), d(S05b, 1, 1.05, lab(["WHOLE PLANET", 960, 130]))],
  s06: [d(S06, 1, 1.05, lab(["WHOLE PLANET", 960, 120]))],
  s07: [d(S07a, 1, 1.07, lab(["YOU EAT", 960, 190])), d(S07a, 1, 1.07), d(S07c, 1, 1.05)],
  s08: [d(S08, 1, 1.04, lab(["DATE STAMP", 960, 220]))],
  s09: [d(S09, 1, 1.05, lab(["1963", 760, 230], ["FADING", 1070, 430]))],
  s12: [d(S12, 1, 1.07, lab(["BUSINESS CARD", 950, 320]))],
  s13: [d(S13, 1, 1.04, lab(["2009", 960, 140], ["ANSWER", 1130, 720]))],
  s14: [d(S14a, 1, 1.05, lab(["CLEVER", 760, 140], ["1940", 960, 220])), d(S14a, 1, 1.05), d(S14c, 1, 1.09, lab(["PRE-BOMB", 960, 140]))],
  s15: [d(S15a, 1, 1.07, lab(["BOMB CARBON", 960, 140])), d(S15a, 1, 1.07), d(S15b, 1, 1.07, lab(["MADE AFTER", 760, 160]))],
  s16: [d(S16, 1, 1.03, lab(["REPLACED", 700, 130], ["<1% A YEAR", 1180, 215]))],
  s17: [d(S17a, 1, 1.04, lab(["60%", 640, 150])), d(S17b, 1, 1.06, lab(["NEVER", 760, 160]))],
  s18: [d(S18, 1, 1.04, lab(["RED BLOOD CELLS", 1380, 140], ["4 MONTHS", 1380, 760]))],
  s19: [shot(S19, k({ labels: lab(["NO RESERVES", 900, 170]), focus: 960 }, [{ at: 0, x: 900, y: 540, z: 1.12 }, { at: "akhir", x: 1080, y: 530, z: 1.14 }]))],
  s20: [d(S20, 1, 1.03, lab(["100,000 A DAY", 640, 160], ["3 BILLION", 900, 250]))],
  s21: [d(S21, 1, 1.05, lab(["FORGET", 960, 170]))],
  s22: [shot(S22, k({ labels: lab(["OUR CELL", 1250, 770], ["FIST", 1520, 250], ["THICKEST", 1180, 130]), focus: 960 }, [{ at: 0, x: 920, y: 540, z: 1.04 }, { at: "fist", x: 970, y: 535, z: 1.0 }, { at: "akhir", x: 940, y: 530, z: 1.07 }]))],
  s23: [
    shot(S23a, k({ labels: lab(["THREE PROBLEMS", 760, 230]), focus: 940 }, [{ at: 0, x: 940, y: 540, z: 1.0 }, { at: "akhir", x: 890, y: 525, z: 1.45 }])),
    d(S23b, 1, 1.08, lab(["ALONE", 700, 180])), d(S23c, 1.04, 1.12, lab(["LOCK UP", 700, 180])), d(S23d, 1, 1.06, lab(["EAT", 700, 160])),
  ],
  s24: [d(S24a, 1, 1.05, lab(["USELESS", 760, 160])), d(S24b, 1, 1.08, lab(["END TO END", 700, 160]))],
  s26: [d(S26a, 1, 1.06, lab(["TOGETHER", 760, 160])), d(S26b, 1, 1.05)],
  s27: [d(S27, 1, 1.03, lab(["5 LITERS", 620, 230], ["EVERY MINUTE", 1050, 110]))],
  s28: [
    shot(S28a, k({ labels: lab(["NOT THE BRAIN", 900, 150]), focus: 960 }, [{ at: 0, x: 1250, y: 590, z: 1.35 }, { at: "brain-1.6", x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 970, y: 535, z: 1.03 }])),
    d(S28a),
    shot(S28c, k({ labels: lab(["PACEMAKER", 640, 140]), focus: 900 }, [{ at: 0, x: 930, y: 520, z: 1.0 }, { at: "akhir", x: 860, y: 440, z: 1.32 }])),
    d(S28d, 1, 1.05, lab(["COACH", 700, 200])),
  ],
  s29: [d(S29a, 1, 1.06, lab(["LOCKED", 700, 160])), d(S29a), d(S29c, 1.04, 1.1)],
  s30: [d(S30, 1, 1.04, lab(["JUST A FIST", 960, 110]))],
  s31: [d(S31, 1, 1.05, lab(["IGNORES", 640, 110], ["RELAX", 1060, 200]))],
  s32: [d(S32, 1.02, 1.12, undefined, 960, 580)],
  s33: [d(S33, 1, 1.06, lab(["LUNCH", 760, 120]))],
  s34: [d(S34, 1.02, 1.1, lab(["FAT + SUGAR", 760, 110], ["POWER PLANTS", 1100, 720]))],
  s35: [shot(S35, k({ labels: lab(["SNACKS", 960, 130], ["STORES", 960, 130]), focus: 940 }, [{ at: 0, x: 880, y: 540, z: 1.04 }, { at: "snacks+0.8", x: 980, y: 540, z: 1.06 }, { at: "akhir", x: 930, y: 530, z: 1.3 }]))],
  s37: [d(S37, 1, 1.06, lab(["PINCHED", 700, 180]))],
  s38: [d(S38, 1, 1.04, lab(["RELAXES", 700, 100], ["BETWEEN BEATS", 1180, 190]))],
  s39: [d(S39a, 1, 1.05), d(S39b, 1, 1.06, lab(["RESTS", 960, 200])), d(S39c, 1, 1.08, lab(["EATS", 700, 130]))],
  s40: [d(S40, 1, 1.06)],
  s41: [d(S41a, 1, 1.05), d(S41b, 1, 1.05, lab(["STEADY", 700, 100], ["REFRESH", 1200, 100]))],
  s42: [d(S42, 1, 1.06, lab(["REPAIR", 700, 160]))],
  s43: [d(S43, 1, 1.04, lab(["EXPERIENCED", 760, 170], ["NO BENCH", 1100, 330]))],
  s44: [d(S44a, 1, 1.09, undefined, 920, 600), d(S44b, 1, 1.04, lab(["YOUR AGE", 700, 130], ["CALENDAR", 1200, 220]))],
  s45: [d(S45, 1, 1.04, lab(["LONGER", 960, 110]))],
  s47: [d(S47, 1, 1.06, lab(["PACEMAKER", 760, 120]))],
  s02: [shot(S02, k({ labels: { "HEART MUSCLE": [560, 140, "none"], "YOUR AGE": [400, 232, "none"] }, focus: 940 }, [{ at: 0, x: 960, y: 540, z: 1.02 }, { at: "muscle+0.8", x: 900, y: 520, z: 1.12 }, { at: "old-0.9", x: 910, y: 515, z: 1.13 }, { at: "old+0.4", x: 940, y: 520, z: 1.06 }, { at: "akhir", x: 945, y: 520, z: 1.08 }]))],
  s10: [
    shot(S10a, k({ labels: { CALENDAR: [1260, 190, "none"] }, focus: 960 }, [{ at: 0, x: 920, y: 540, z: 1.08 }, { at: "calendar+0.8", x: 960, y: 540, z: 1.02 }, { at: "akhir", x: 970, y: 540, z: 1.05 }])),
    shot(S10b, k({ labels: { "THE YEAR": [560, 110, "none"] }, focus: 960 }, [{ at: 0, x: 960, y: 520, z: 1.0 }, { at: "year", x: 990, y: 530, z: 1.08 }, { at: "akhir", x: 1000, y: 535, z: 1.1 }])),
  ],
  s11: [shot(S11, k({ labels: { "HEART MUSCLE CELL": [640, 265, "none"], BRANCHED: [1215, 300, "none"], STRIPED: [520, 430, "none"], NUCLEUS: [1080, 735, "none"] }, focus: 900 }, [{ at: 0, x: 940, y: 540, z: 0.96 }, { at: "branched", x: 915, y: 535, z: 1.08 }, { at: "nucleus-0.8", x: 910, y: 540, z: 1.12 }, { at: "nucleus+0.5", x: 885, y: 545, z: 1.4 }, { at: "akhir", x: 885, y: 545, z: 1.46 }]))],
  s25: [shot(S25, k({ labels: { RIVETS: [600, 190, "none"], "TINY DOORS": [1320, 270, "none"] }, focus: 960 }, [{ at: 0, x: 980, y: 540, z: 1.0 }, { at: "rivets+0.6", x: 1000, y: 525, z: 1.12 }, { at: "doors+0.4", x: 1005, y: 515, z: 1.26 }, { at: "akhir", x: 1010, y: 515, z: 1.3 }]))],
  s36: [
    shot(S36a, k({ labels: { "FEEDING VESSELS": [480, 180, "none"] }, focus: 940 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "akhir", x: 990, y: 520, z: 1.12 }])),
    shot(S36b, k({ labels: { PINCHED: [560, 100, "none"] }, focus: 940 }, [{ at: 0, x: 960, y: 540, z: 1.0 }, { at: "pinches", x: 950, y: 535, z: 1.1 }, { at: "akhir", x: 945, y: 535, z: 1.14 }])),
  ],
  s46: [shot(S46, k({ labels: { "SAME CREW": [650, 250, "none"] }, focus: 960 }, [{ at: 0, x: 990, y: 590, z: 1.42 }, { at: "crew", x: 975, y: 565, z: 1.22 }, { at: "akhir", x: 960, y: 540, z: 1.0 }]))],
});

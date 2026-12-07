// T07 siklus 003: thumbnail A/B (16:9) dan thumbnail Shorts (9:16). Modul terpisah dari ../04-shots.tsx supaya still adegan
// yang sudah disetujui tidak berubah. Dipakai lewat stage.module di 03-script.json (thumbnails dan shorts_cuts[].thumbnail).
// Gambar memakai komponen adegan yang sudah disetujui, tanpa fakta tambahan: aula jantung (parts/hero, "AS OLD AS YOU"),
// s03 (awan jamur di cakrawala pantai, "DATED BY BOMBS"), s34 (sel dengan cadangan lemak dan gula, "IT EATS BETWEEN BEATS").
import React from "react";
import { defineShots, shot, useShot } from "@r3";
import { Aula } from "../parts/hero";
import { S03 } from "../parts/luar";
import { S34 } from "../parts/dinding";

/** jantung bercahaya di aula, tanpa tambahan */
const Jantung: React.FC = () => { const { t, vertical, cam } = useShot(); return <Aula t={t} cam={cam} vertical={vertical} nyala={0.95} />; };

const satu = (C: React.FC, focus: number) => [shot(C, { labels: "own", drift: false, focus })];
export default defineShots({
  thumbA: satu(Jantung, 1000),
  thumbB: satu(S03, 1100),
  thumbS1: satu(S03, 820),
  thumbS2: satu(S34, 1000),
});

import React from "react";
import { AbsoluteFill } from "remotion";
import { R3Scene } from "../r3/engine";

const INK = "#1b1b1b";

export type ThumbProps = { trackId: string; lines: { text: string; color?: string; size?: number }[]; align?: "left" | "center"; stage: any; vertical?: boolean; gaya?: "kontur" | "polos" };

/** Thumbnail 1280x720 (atau 1080x1920 untuk Shorts, vertical): gambar R3 + judul besar. Maks. 4 kata.
 * gaya "kontur" (bawaan): huruf tebal bergaris luar. gaya "polos" (opsional per thumbnail): putih saja, berat sedang, tanpa garis luar, bayangan, dan kemiringan. */
export const Thumbnail: React.FC<ThumbProps> = ({ lines, align: al, stage, vertical = false, gaya = "kontur" }) => { const align = al ?? (vertical ? "center" : "left"); const polos = gaya === "polos"; return (
  <AbsoluteFill style={{ background: "#fff6df" }}>
    {stage?.engine === "r3" ? ( // gambar 3D: shot tunggal dari 04-shots.tsx (stage = { engine: "r3", module, scene })
      <R3Scene vertical={vertical} s={{ id: stage.scene, type: "r3", text: "", description: "", audio: "", audioFrames: 90, durationFrames: 90, captions: [], r3: { module: stage.module, track: "", shots: [{ sentence: 1, show: "thumbnail", scale: "object", motion: "-", transition: "cut", startMs: 0, endMs: 3000, words: [] }] } } as any} />
    ) : null}
    <div style={{ position: "absolute", top: vertical ? 220 : 36, left: align === "left" ? 48 : 0, right: align === "left" ? undefined : 0, textAlign: align, zIndex: 80 }}>
      {lines.map((l, i) => (
        <div key={i} style={polos
          ? { fontFamily: "'Avenir Next','Helvetica Neue',sans-serif", fontWeight: 600, fontSize: l.size ?? 140, lineHeight: 1.1, letterSpacing: "0.01em", color: "#fff", whiteSpace: "nowrap" }
          : { fontFamily: "'Arial Black','Helvetica Neue',sans-serif", fontWeight: 900, fontSize: l.size ?? 150, lineHeight: 1.02, color: l.color ?? "#fff", WebkitTextStroke: `22px ${INK}`, paintOrder: "stroke fill", textShadow: `10px 12px 0 ${INK}55`, whiteSpace: "nowrap", transform: `rotate(${i % 2 ? 1.2 : -2}deg)` }}>{l.text}</div>
      ))}
    </div>
  </AbsoluteFill>
); };

import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { themeFor } from "../themes";
import type { SceneProps, VideoProps } from "../lib/types";
import { R3Scene } from "../r3/engine";
import { SentenceCaptions } from "../lib/SentenceCaptions";

/** Caption per kata, hanya untuk siklus lama ber-`caption_mode: "word"`. */
const Captions: React.FC<{ words: SceneProps["captions"]; big: boolean }> = ({ words, big }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const w = words.find((x) => ms >= x.startMs && ms < x.endMs);
  if (!w) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, bottom: big ? 300 : 60, textAlign: "center", fontSize: big ? 74 : 54, fontWeight: 900, color: "#fff", fontFamily: "'Chalkboard SE','Marker Felt','Comic Sans MS',sans-serif", WebkitTextStroke: `${big ? 12 : 9}px #1b1b1b`, paintOrder: "stroke fill", letterSpacing: 1, lineHeight: 1.1 }}>
      <span style={{ color: "#fff", fontSize: "1.3em" }}>{w.text} </span>
    </div>
  );
};

const Scene: React.FC<{ s: SceneProps; prev?: SceneProps; trackId: string; vertical: boolean; captionMode?: VideoProps["captionMode"] }> = ({ s, prev, trackId, vertical, captionMode }) => {
  const t = themeFor(trackId);
  return (
    <AbsoluteFill style={{ background: t.bg, color: t.fg, fontFamily: t.font }}>
      {s.r3 && <R3Scene s={s} prev={prev} vertical={vertical} />}
      {s.audio && <Audio src={staticFile(s.audio)} playbackRate={s.audioRate ?? 1} />}
      {captionMode === "none" ? null : captionMode === "sentence" ? <SentenceCaptions words={s.captions} vertical={vertical} /> : <Captions words={s.captions} big={vertical} />}
    </AbsoluteFill>
  );
};

export const Video: React.FC<VideoProps & { vertical?: boolean }> = ({ scenes, trackId, vertical = false, captionMode }) => {
  let from = 0;
  return (
    <AbsoluteFill>
      {scenes.map((s, i) => {
        const el = (<Sequence key={s.id} from={from} durationInFrames={s.durationFrames}><Scene s={s} prev={scenes[i - 1]} trackId={trackId} vertical={vertical} captionMode={captionMode} /></Sequence>);
        from += s.durationFrames;
        return el;
      })}
    </AbsoluteFill>
  );
};

export const totalFrames = (scenes: SceneProps[]) => scenes.reduce((a, s) => a + s.durationFrames, 0);

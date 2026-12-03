export type Lang = "en" | "id";
export type CaptionWord = { text: string; startMs: number; endMs: number };
export type SceneProps = {
  id: string;
  type: string;
  text: string;            // on_screen_text
  description: string;
  audio?: string;          // path relatif ke public-dir (produksi/)
  audioRate?: number;      // >1 hanya untuk track dubbing yang lebih panjang dari slot scene
  audioFrames: number;     // panjang suara; animasi selesai di sini
  durationFrames: number;  // audioFrames + jeda
  captions: CaptionWord[];
  /** mesin R3 (gaya-visual.md): shot berwaktu dari render.mjs dan modul komponen adegan siklus */
  r3?: { module: string; track: string; shots: import("../r3/context").R3ShotSpec[]; transisi?: "halus" | "klasik" };
};
export type VideoProps = { trackId: string; lang: Lang; scenes: SceneProps[]; hookOverride?: string; /** "none" = tanpa caption terbakar (master siklus baru; caption diunggah sebagai SRT/CC) */
  captionMode?: "word" | "sentence" | "none" };

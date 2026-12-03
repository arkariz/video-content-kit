// Alat sinematik mesin R3 (keputusan kreator 2026-12-03, PIPELINE.md "Mesin R3" bagian 2, 4, 5, dan 6):
// kamera berkunci yang bergerak besar, bingkai depan organik gelap (boleh kabur), sumber cahaya raksasa, debu cahaya,
// kerumunan yang tiap anggotanya punya arah sendiri, dan callout lingkaran bergaris. Semua fungsi dari t (deterministik).
import React from "react";
import { Easing } from "remotion";
import { H, Pill, R, W, clamp, mix } from "./kit";

/* ------------------------------ kamera ------------------------------ */
export type Kamera = { x: number; y: number; z: number; r: number };
export const KAMERA_DIAM: Kamera = { x: W / 2, y: H / 2, z: 1, r: 0 };
/** Satu kunci kamera. at = detik sejak shot mulai, atau kata narasi ("lattice", "lattice+0.4"). x,y = titik dunia di tengah layar; z = zoom; r = putar (derajat). */
export type KunciKamera = { at: number | string; x?: number; y?: number; z?: number; r?: number; e?: "halus" | "keluar" | "masuk" | "rata" };
const EASE = { halus: Easing.inOut(Easing.cubic), keluar: Easing.out(Easing.cubic), masuk: Easing.in(Easing.cubic), rata: Easing.linear };

/** Ubah kunci ber-kata menjadi detik. word = useShot().word; kata yang tidak ditemukan memakai cadangan (urutan kunci). */
export const waktuKunci = (keys: KunciKamera[], word: (w: string) => number, dur: number) => {
  let last = 0;
  return keys.map((k, i) => {
    let at = typeof k.at === "number" ? k.at : NaN;
    if (typeof k.at === "string") {
      if (k.at === "akhir") at = dur;
      else { const [w, d] = k.at.split(/(?=[+-]\d)/); at = word(w) + (d ? parseFloat(d) : 0); }
    }
    if (!Number.isFinite(at)) at = i === 0 ? 0 : Math.min(dur, last + 1.5);
    last = Math.max(last, at); return { ...k, at: last };
  });
};
/** Keadaan kamera pada detik t. Zoom diinterpolasi geometris supaya dolly terasa rata. */
export const kameraPada = (t: number, keys: (KunciKamera & { at: number })[], dasar: Kamera = KAMERA_DIAM): Kamera => {
  if (!keys.length) return dasar;
  const isi = (c: Kamera, k: KunciKamera): Kamera => ({ x: k.x ?? c.x, y: k.y ?? c.y, z: k.z ?? c.z, r: k.r ?? c.r });
  let cur = isi(dasar, keys[0]);
  if (t <= keys[0].at) return cur;
  for (let i = 1; i < keys.length; i++) {
    const b = keys[i], nxt = isi(cur, b);
    if (t < b.at) {
      const p = EASE[b.e ?? "halus"](clamp((t - keys[i - 1].at) / Math.max(0.001, b.at - keys[i - 1].at)));
      return { x: mix(cur.x, nxt.x, p), y: mix(cur.y, nxt.y, p), z: Math.exp(mix(Math.log(cur.z), Math.log(nxt.z), p)), r: mix(cur.r, nxt.r, p) };
    }
    cur = nxt;
  }
  return cur;
};
/** Transform SVG untuk kamera pada lapisan berkedalaman d (0 diam, 1 bidang utama, >1 latar depan). */
export const lewatKamera = (c: Kamera, d = 1) => {
  const z = Math.exp(Math.log(c.z) * d), x = W / 2 + (c.x - W / 2) * d, y = H / 2 + (c.y - H / 2) * d;
  return `translate(${W / 2} ${H / 2}) rotate(${c.r * d}) scale(${z}) translate(${-x} ${-y})`;
};
/** Lapisan parallax untuk kamera berkunci (pakai dengan shot({ kamera, paralaks: true }) dan useShot().cam). */
export const Lapis: React.FC<{ cam: Kamera; d: number; children: React.ReactNode; o?: number }> = ({ cam, d, children, o }) => <g transform={lewatKamera(cam, d)} opacity={o}>{children}</g>;

/* ------------------------------ bentuk organik ------------------------------ */
/** Gumpalan halus tertutup (Catmull-Rom → bezier) dengan n tonjolan. goyang = ketidakteraturan 0..0.5. */
export const gumpalan = (x: number, y: number, r: number, seed: number, n = 9, goyang = 0.18, t = 0, sy = 1) => {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + (R(seed, 7) - 0.5) * 0.6;
    const k = r * (1 + goyang * (R(seed + i, 11) * 2 - 1) + Math.sin(t * 0.9 + i * 1.7 + seed) * goyang * 0.15);
    return [x + Math.cos(a) * k, y + Math.sin(a) * k * sy];
  });
  const P = (i: number) => pts[(i + n) % n];
  let d = `M${P(0)[0].toFixed(1)} ${P(0)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + "Z";
};

const useUid = () => React.useId().replace(/[^a-zA-Z0-9]/g, "");
/** Kabur kedalaman untuk lapisan depan saja (mahal bila dipakai di seluruh layar). */
export const Kabur: React.FC<{ b: number; children: React.ReactNode }> = ({ b, children }) => {
  const id = useUid();
  if (b <= 0) return <>{children}</>;
  return <g><defs><filter id={`kb${id}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={b} /></filter></defs><g filter={`url(#kb${id})`}>{children}</g></g>;
};

/* ------------------------------ bingkai depan ------------------------------ */
export type Sisi = "kiri" | "kanan" | "atas" | "bawah";
/**
 * Bingkai depan organik: gumpalan gelap di tepi yang mengarahkan mata ke tengah (dedaunan, dinding sel, batu).
 * warna = [paling gelap, tepi dalam, aksen tepi]. jenis "sel" memberi tiap gumpalan inti dan cincin (dinding jaringan).
 */
export const Bingkai: React.FC<{ t: number; sisi?: Sisi[]; warna?: [string, string, string]; tebal?: number; blur?: number; seed?: number; jenis?: "gumpal" | "sel" | "daun"; o?: number; rapat?: number }> = ({ t, sisi = ["kiri", "kanan", "bawah"], warna = ["#0c0418", "#2a0f3c", "#6a2a7a"], tebal = 220, blur = 0, seed = 1, jenis = "gumpal", o = 1, rapat = 1 }) => {
  const isi: React.ReactNode[] = [];
  sisi.forEach((s, si) => {
    const panjang = s === "kiri" || s === "kanan" ? H : W, n = Math.max(3, Math.round((panjang / tebal) * 1.6 * rapat));
    for (let i = 0; i <= n; i++) {
      const u = i / n, sd = seed * 97 + si * 31 + i, r = tebal * (0.55 + R(sd, 2) * 0.75);
      const masuk = tebal * (0.15 + R(sd, 3) * 0.55) * (0.6 + 0.4 * Math.sin(u * Math.PI)); // tengah sisi lebih menjorok sedikit
      const pos = mix(-tebal * 0.4, panjang + tebal * 0.4, u) + (R(sd, 4) - 0.5) * tebal * 0.5;
      const [x, y] = s === "kiri" ? [masuk - r * 0.55, pos] : s === "kanan" ? [W - masuk + r * 0.55, pos] : s === "atas" ? [pos, masuk - r * 0.55] : [pos, H - masuk + r * 0.55];
      const gx = x + Math.sin(t * 0.5 + sd) * 6, gy = y + Math.cos(t * 0.4 + sd) * 5;
      isi.push(<g key={`${si}-${i}`}>
        <path d={gumpalan(gx, gy, r, sd, jenis === "daun" ? 7 : 9, jenis === "daun" ? 0.32 : 0.16, t)} fill={warna[0]} />
        {jenis === "sel" && <><path d={gumpalan(gx, gy, r * 0.94, sd + 5, 10, 0.1, t)} fill="none" stroke={warna[2]} strokeWidth={r * 0.13} opacity={0.75} />
          <path d={gumpalan(gx + r * 0.1, gy - r * 0.05, r * 0.34, sd + 9, 8, 0.12, t)} fill={warna[1]} />
          <circle cx={gx + r * 0.02} cy={gy - r * 0.14} r={r * 0.1} fill={warna[2]} opacity={0.6} /></>}
        {jenis !== "sel" && <path d={gumpalan(gx - r * 0.12, gy - r * 0.12, r * 0.62, sd + 3, 8, 0.2, t)} fill={warna[1]} opacity={0.55} />}
      </g>);
    }
  });
  return <g opacity={o}><Kabur b={blur}>{isi}</Kabur></g>;
};

/* ------------------------------ cahaya ------------------------------ */
/**
 * Sumber cahaya raksasa: elips sangat terang yang boleh keluar bingkai, halo luas, dan garis putus melingkar yang berputar pelan.
 * warna = [inti hampir putih, tengah, halo].
 */
export const SinarBesar: React.FC<{ x: number; y: number; rx: number; ry: number; rot?: number; warna?: [string, string, string]; t: number; garis?: boolean; o?: number }> = ({ x, y, rx, ry, rot = -30, warna = ["#fffbe8", "#ffe14a", "#ff8a1e"], t, garis = true, o = 1 }) => {
  const id = useUid();
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`}>
      <defs>
        <radialGradient id={`h${id}`}><stop offset={0} stopColor={warna[1]} stopOpacity={0.85} /><stop offset={0.45} stopColor={warna[2]} stopOpacity={0.35} /><stop offset={1} stopColor={warna[2]} stopOpacity={0} /></radialGradient>
        <radialGradient id={`i${id}`}><stop offset={0.6} stopColor={warna[0]} /><stop offset={0.86} stopColor={warna[1]} stopOpacity={0.9} /><stop offset={1} stopColor={warna[1]} stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse rx={rx * 2.6} ry={ry * 2.6} fill={`url(#h${id})`} />
      <ellipse rx={rx * 1.12} ry={ry * 1.12} fill={`url(#i${id})`} />
      {garis && [1.24, 1.36].map((k, i) => <ellipse key={i} rx={rx * k} ry={ry * k} fill="none" stroke={warna[0]} strokeWidth={i ? 9 : 14} strokeLinecap="round"
        strokeDasharray={i ? "26 54" : "120 40 18 40"} strokeDashoffset={(i ? -1 : 1) * t * 40} opacity={i ? 0.55 : 0.8} />)}
    </g>
  );
};
/** Debu cahaya: bintik kecil mengambang menjauhi sumber (x,y), makin pudar makin jauh. */
export const Debu: React.FC<{ t: number; x: number; y: number; n?: number; jauh?: number; warna?: string; seed?: number; ukuran?: [number, number]; arah?: number; sebar?: number }> = ({ t, x, y, n = 60, jauh = 1400, warna = "#fff2b0", seed = 3, ukuran = [2, 7], arah = 30, sebar = 70 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const a = ((arah + (R(seed + i, 1) - 0.5) * sebar) * Math.PI) / 180, v = 0.03 + R(seed + i, 2) * 0.05, u = (R(seed + i, 3) + t * v) % 1, q = u * jauh;
    const px = x + Math.cos(a) * q + Math.sin(t * 0.7 + i) * 10, py = y + Math.sin(a) * q + Math.cos(t * 0.6 + i) * 8;
    return <circle key={i} cx={px} cy={py} r={mix(ukuran[0], ukuran[1], R(seed + i, 4))} fill={warna} opacity={(1 - u) * Math.min(1, u * 8) * 0.85} />;
  })}</g>
);

/* ------------------------------ kerumunan ------------------------------ */
export type Agen = { x: number; y: number; a: number; i: number; p: number; v: number };
type Area = [number, number, number, number];
/**
 * Kerumunan: n anggota, masing-masing mengembara dengan iramanya sendiri (dan ikut arus), lalu bisa menuju posisi formasi.
 * gambar menerima {x, y, a (arah gerak, derajat), i, p (kedatangan 0..1), v (kecepatan px/dtk)}.
 */
export const Kerumunan: React.FC<{ t: number; n: number; area: Area; gambar: (g: Agen) => React.ReactNode; seed?: number; goyang?: number; arus?: [number, number]; formasi?: (i: number) => [number, number] | null; tiba?: [number, number, number]; dari?: (i: number) => [number, number] }> = ({ t, n, area, gambar, seed = 1, goyang = 60, arus = [0, 0], formasi, tiba = [0, 2, 1.6], dari }) => {
  const [ax, ay, aw, ah] = area;
  const posisi = (i: number, tt: number): [number, number] => {
    const s = seed * 131 + i, f1 = 0.25 + R(s, 1) * 0.5, f2 = 0.2 + R(s, 2) * 0.45;
    const bx = dari ? dari(i)[0] : ax + R(s, 3) * aw, by = dari ? dari(i)[1] : ay + R(s, 4) * ah;
    let x = bx + Math.sin(tt * f1 + R(s, 5) * 6.28) * goyang + arus[0] * tt, y = by + Math.cos(tt * f2 + R(s, 6) * 6.28) * goyang * 0.7 + arus[1] * tt;
    if (arus[0]) x = ax + ((((x - ax) % aw) + aw) % aw);
    if (arus[1]) y = ay + ((((y - ay) % ah) + ah) % ah);
    const tujuan = formasi?.(i);
    if (tujuan) {
      const mulai = tiba[0] + R(s, 7) * tiba[1], p = Easing.inOut(Easing.cubic)(clamp((tt - mulai) / tiba[2]));
      const hx = tujuan[0] + Math.sin(tt * 1.3 + i) * 4, hy = tujuan[1] + Math.cos(tt * 1.1 + i) * 4;
      return [mix(x, hx, p), mix(y, hy, p)];
    }
    return [x, y];
  };
  const agen: Agen[] = Array.from({ length: n }, (_, i) => {
    const [x, y] = posisi(i, t), [x2, y2] = posisi(i, t + 0.05), s = seed * 131 + i;
    const p = formasi?.(i) ? clamp((t - (tiba[0] + R(s, 7) * tiba[1])) / tiba[2]) : 0;
    return { x, y, a: (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI, i, p, v: Math.hypot(x2 - x, y2 - y) / 0.05 };
  });
  return <g>{agen.sort((a, b) => a.y - b.y).map((g) => <g key={g.i}>{gambar(g)}</g>)}</g>;
};

/* ------------------------------ callout ------------------------------ */
/**
 * Callout: titik kecil pada benda, garis yang tergambar, lalu lingkaran pembesar berisi children (koordinat lokal, pusat 0,0,
 * jari-jari r) dengan cincin berwarna dan label di bawahnya. p = 0..1 (pakai seg/useLabel).
 */
export const Callout: React.FC<{ p: number; titik: [number, number]; pusat: [number, number]; r: number; label?: string; warna?: string; isi?: string; children?: React.ReactNode }> = ({ p, titik, pusat, r, label, warna = "#2c8c86", isi = "#160a2c", children }) => {
  const id = useUid();
  if (p <= 0) return null;
  const garis = clamp(p / 0.45), buka = Easing.out(Easing.back(1.6))(clamp((p - 0.3) / 0.5)), lbl = clamp((p - 0.65) / 0.35);
  const dx = pusat[0] - titik[0], dy = pusat[1] - titik[1], L = Math.hypot(dx, dy) || 1, ex = pusat[0] - (dx / L) * r, ey = pusat[1] - (dy / L) * r;
  return (
    <g>
      <circle cx={titik[0]} cy={titik[1]} r={10 * Math.min(1, garis * 3)} fill={warna} stroke="#fff" strokeWidth={4} />
      <line x1={titik[0]} y1={titik[1]} x2={mix(titik[0], ex, garis)} y2={mix(titik[1], ey, garis)} stroke={warna} strokeWidth={7} strokeLinecap="round" />
      {buka > 0 && <g transform={`translate(${pusat[0]} ${pusat[1]}) scale(${buka})`}>
        <defs><clipPath id={`co${id}`}><circle r={r} /></clipPath></defs>
        <circle r={r + 14} fill={warna} /><circle r={r} fill={isi} />
        <g clipPath={`url(#co${id})`}>{children}</g>
        <circle r={r} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={10} />
      </g>}
      {label && lbl > 0 && <Pill x={pusat[0]} y={pusat[1] + r + 58} text={label} p={lbl} bg={warna} ptr="none" size={40} />}
    </g>
  );
};

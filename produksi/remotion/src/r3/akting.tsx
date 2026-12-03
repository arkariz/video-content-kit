// Pustaka akting mesin R3 (keputusan kreator 2026-12-03, PIPELINE.md "Mesin R3" bagian 3): tokoh hidup lewat kedip, napas,
// gestur dengan antisipasi dan pantulan, lompat dengan squash/stretch, dan garis putih yang tergambar sebelum isi muncul.
// Semua fungsi dari t (deterministik). Orang = sosok manusia datar netral (bukan tokoh dari video lain); Akting membungkus maskot apa pun.
import React from "react";
import { Easing } from "remotion";
import { R, clamp, mix, seg } from "./kit";

/** 0..1 kelopak tertutup: kedip pada jeda acak 2,4 sampai 4,6 detik (seed), 0,16 detik per kedip. */
export const kedip = (t: number, seed = 1) => {
  let at = 0.6 + R(seed, 1) * 1.5;
  for (let i = 0; i < 400 && at < t + 0.2; i++) {
    const d = t - at; if (d >= 0 && d < 0.16) return Math.sin((d / 0.16) * Math.PI);
    at += 2.4 + R(seed + i, 2) * 2.2;
  }
  return 0;
};
/** napas -1..1 (sekitar 0,25 Hz). */
export const napas = (t: number, laju = 0.25, seed = 0) => Math.sin(t * Math.PI * 2 * laju + seed);
/** Kurva gestur: antisipasi kecil ke arah berlawanan lalu pantulan melewati target (back in-out). */
export const gestur = Easing.inOut(Easing.back(1.5));

/** Interpolasi pose berkunci. Setiap kunci {at, ...nilai}; perubahan memakai kurva gestur selama `lama` detik. */
export function pose<P extends Record<string, number>>(t: number, keys: ({ at: number } & Partial<P>)[], dasar: P, lama = 0.45): P {
  let cur: P = { ...dasar };
  for (const k of keys) {
    if (t < k.at) break;
    const p = gestur(clamp((t - k.at) / lama));
    const nxt = { ...cur } as P;
    for (const key of Object.keys(k) as (keyof P)[]) if (key !== "at" && k[key] !== undefined) (nxt as Record<keyof P, number>)[key] = mix(cur[key], k[key] as number, p);
    cur = nxt;
  }
  return cur;
}

/**
 * Pembungkus akting untuk maskot (Aksolotl dan lainnya), titik asal di kaki/dasar.
 * napas = squash/stretch pelan; lompat = daftar detik mulai lompat (antisipasi, terbang, mendarat); condong = derajat condong;
 * angguk = daftar detik mengangguk kecil.
 */
export const Akting: React.FC<{ x: number; y: number; t: number; s?: number; napasKuat?: number; lompat?: number[]; tinggi?: number; condong?: number; angguk?: number[]; children: React.ReactNode }> = ({ x, y, t, s = 1, napasKuat = 1, lompat = [], tinggi = 70, condong = 0, angguk = [], children }) => {
  let dy = 0, sx = 1, sy = 1;
  for (const a of lompat) {
    const d = t - a; if (d < 0 || d > 0.75) continue;
    if (d < 0.14) { const p = Math.sin((d / 0.14) * (Math.PI / 2)); sy -= 0.14 * p; sx += 0.1 * p; } // antisipasi: jongkok
    else if (d < 0.58) { const p = (d - 0.14) / 0.44; dy = -tinggi * 4 * p * (1 - p); sy += 0.1 * Math.sin(p * Math.PI); sx -= 0.06 * Math.sin(p * Math.PI); } // terbang, meregang
    else { const p = (d - 0.58) / 0.17; const k = Math.sin(p * Math.PI) * (1 - p * 0.4); sy -= 0.12 * k; sx += 0.09 * k; } // mendarat
  }
  const b = napas(t) * 0.018 * napasKuat; sy += b; sx -= b * 0.6;
  const ang = angguk.reduce((acc, a) => acc + Math.sin(clamp((t - a) / 0.5) * Math.PI * 2) * 4 * (t >= a && t < a + 0.5 ? 1 : 0), 0);
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${condong + ang}) scale(${s * sx} ${s * sy})`}>
      {lompat.length > 0 && <ellipse cx={0} cy={-dy / (s * sy)} rx={120 * (1 + dy / 400)} ry={16} fill="#000" opacity={0.18 * (1 + dy / 300)} />}
      {children}
    </g>
  );
};

/* ------------------------------ Orang ------------------------------ */
export type NamaPose = "berdiri" | "melambai" | "menunjuk" | "sorak" | "pikir" | "bahu" | "kaget" | "pinggang" | "makan";
/** Sudut lengan (derajat dari arah bawah; kiri layar positif = keluar, kanan layar negatif = keluar), condong badan, miring kepala. */
type Sudut = { lu: number; ll: number; ru: number; rl: number; badan: number; kepala: number; mulut: number };
export const POSE: Record<NamaPose, Sudut> = {
  berdiri: { lu: 12, ll: 6, ru: -12, rl: -6, badan: 0, kepala: 0, mulut: 0 },
  melambai: { lu: 12, ll: 6, ru: -150, rl: -25, badan: -2, kepala: 4, mulut: 0.4 },
  menunjuk: { lu: 14, ll: 8, ru: -85, rl: -6, badan: -4, kepala: -3, mulut: 0.2 },
  sorak: { lu: 155, ll: 15, ru: -155, rl: -15, badan: 0, kepala: -6, mulut: 0.8 },
  pikir: { lu: 20, ll: -95, ru: -25, rl: -140, badan: 2, kepala: 8, mulut: 0 },
  bahu: { lu: 40, ll: -70, ru: -40, rl: 70, badan: 0, kepala: 10, mulut: 0.1 },
  kaget: { lu: 125, ll: 45, ru: -125, rl: -45, badan: 6, kepala: -4, mulut: 1 },
  pinggang: { lu: 45, ll: -110, ru: -45, rl: 110, badan: 0, kepala: -3, mulut: 0.1 },
  makan: { lu: 12, ll: 6, ru: -25, rl: -150, badan: -2, kepala: 6, mulut: 0.6 },
};
export type WarnaOrang = { kulit: [string, string]; baju: [string, string]; celana: [string, string]; rambut: string; sepatu: string };
export const ORANG_HANGAT: WarnaOrang = { kulit: ["#f2b48a", "#c9805c"], baju: ["#e2573d", "#a8352a"], celana: ["#2f3a6b", "#1e254a"], rambut: "#3a1f2e", sepatu: "#1a1426" };

/**
 * Sosok manusia datar, (0,0) = di antara kaki, tinggi sekitar 540 x s. Datar bertingkat (sisi kanan lebih gelap: cahaya dari kiri atas).
 * aksi = urutan pose berkunci ({at, pose}); lihat = -1..1 putar kepala palsu; bicara = mulut bergerak; muncul 0..1 = garis putih
 * tergambar (0..0.6) lalu isi masuk (0.6..1); kedip otomatis dari seed.
 */
export const Orang: React.FC<{ x: number; y: number; t: number; s?: number; aksi?: { at: number; pose: NamaPose }[]; lihat?: number; bicara?: boolean; muncul?: number; warna?: WarnaOrang; seed?: number; flip?: boolean; ekspresi?: "netral" | "senang" | "kaget" | "sedih" }> = ({ x, y, t, s = 1, aksi = [], lihat = 0, bicara = false, muncul = 1, warna = ORANG_HANGAT, seed = 1, flip = false, ekspresi = "netral" }) => {
  const a = pose<Sudut>(t, aksi.map((k) => ({ at: k.at, ...POSE[k.pose] })), POSE.berdiri);
  const aktif = aksi.filter((k) => t >= k.at).at(-1);
  const lambai = aktif?.pose === "melambai" ? Math.sin((t - aktif.at) * 9) * 16 * seg(t, aktif.at + 0.3, aktif.at + 0.5) : 0;
  const nb = napas(t, 0.25, seed), blink = kedip(t, seed);
  const mulut = bicara ? 0.25 + 0.6 * Math.abs(Math.sin(t * 11 + Math.sin(t * 4.3))) : a.mulut;
  const garis = clamp(muncul / 0.6), isi = seg(muncul, 0.6, 1);
  const lw = 34, lu = 108, ll = 98;
  const lengan = (sx: number, up: number, low: number) => { // bahu → siku → tangan, koordinat badan
    const r1 = (up * Math.PI) / 180, r2 = ((up + low) * Math.PI) / 180, bx = sx, by = -392;
    const ex = bx - Math.sin(r1) * lu, ey = by + Math.cos(r1) * lu, hx = ex - Math.sin(r2) * ll, hy = ey + Math.cos(r2) * ll;
    return { d: `M${bx} ${by}L${ex.toFixed(1)} ${ey.toFixed(1)}L${hx.toFixed(1)} ${hy.toFixed(1)}`, hx, hy };
  };
  const L1 = lengan(-74, a.lu, a.ll), R1 = lengan(74, a.ru + lambai, a.rl + lambai * 0.6);
  const badan = "M-78 -404Q-84 -330 -70 -222L70 -222Q84 -330 78 -404Q40 -420 0 -420Q-40 -420 -78 -404Z";
  const kx = lihat * 22, ky = -486, kr = 66;
  const bentuk = (garisan: boolean) => {
    const st = garisan ? { fill: "none", stroke: "#fff", strokeWidth: 7, pathLength: 1, strokeDasharray: `${garis} 1`, strokeLinecap: "round" as const, strokeLinejoin: "round" as const } : null;
    const P = (d: string, f: string, k?: string) => <path key={k} d={d} {...(st ?? { fill: f })} />;
    const tungkai = (d: string, c: string, w: number, k: string) => <path key={k} d={d} fill="none" stroke={garisan ? "#fff" : c} strokeWidth={garisan ? w : w} strokeLinecap="round" strokeLinejoin="round" {...(garisan ? { pathLength: 1, strokeDasharray: `${garis} 1`, opacity: 0.9 } : {})} />;
    return <g>
      {tungkai("M-30 -226L-34 -18", warna.celana[0], 46, "kk")}{tungkai("M30 -226L34 -18", warna.celana[1], 46, "kn")}
      {P("M-64 -2Q-66 -26 -34 -26Q-10 -26 -10 -2Z", warna.sepatu, "sk")}{P("M64 -2Q66 -26 34 -26Q10 -26 10 -2Z", warna.sepatu, "sn")}
      <g transform={`rotate(${a.badan} 0 -222) translate(0 ${nb * -3}) scale(1 ${1 + nb * 0.008})`}>
        {tungkai(L1.d, warna.baju[0], lw, "lk")}
        {P(badan, warna.baju[0], "b")}
        {!garisan && <path d="M20 -418Q50 -414 78 -404Q84 -330 70 -222L26 -222Q40 -330 20 -418Z" fill={warna.baju[1]} />}
        {tungkai(R1.d, warna.baju[1], lw, "lr")}
        {!garisan && <><circle cx={L1.hx} cy={L1.hy} r={21} fill={warna.kulit[0]} /><circle cx={R1.hx} cy={R1.hy} r={21} fill={warna.kulit[1]} /></>}
        <g transform={`rotate(${a.kepala} 0 -430)`}>
          {!garisan && <rect x={-20} y={-440} width={40} height={30} fill={warna.kulit[1]} />}
          {P(`M${kx - kr} ${ky}a${kr} ${kr * 1.06} 0 1 0 ${kr * 2} 0a${kr} ${kr * 1.06} 0 1 0 ${-kr * 2} 0Z`, warna.kulit[0], "kp")}
          {!garisan && <>
            <path d={`M${kx + kr * 0.25} ${ky - kr}A${kr} ${kr * 1.06} 0 0 1 ${kx + kr} ${ky}A${kr} ${kr * 1.06} 0 0 1 ${kx + kr * 0.3} ${ky + kr}Q${kx + kr * 0.62} ${ky} ${kx + kr * 0.25} ${ky - kr}Z`} fill={warna.kulit[1]} />
            <path d={`M${kx - kr - 6} ${ky - 6}Q${kx - kr} ${ky - kr * 1.25} ${kx} ${ky - kr * 1.16}Q${kx + kr + 4} ${ky - kr * 1.1} ${kx + kr + 4} ${ky - 14}Q${kx + 20} ${ky - kr * 0.68} ${kx - kr * 0.5} ${ky - kr * 0.55}Z`} fill={warna.rambut} />
            {[-1, 1].map((m) => { const ex = kx * 1.5 + m * 24 + lihat * 6, ey = ky + 6, h = ekspresi === "kaget" ? 13 : 10;
              return <g key={m}><ellipse cx={ex} cy={ey} rx={7.5} ry={Math.max(1.2, h * (1 - blink))} fill="#24131f" />
                {ekspresi === "sedih" && <path d={`M${ex - 12} ${ey - 20 - m * 4}L${ex + 12} ${ey - 20 + m * 4}`} stroke="#24131f" strokeWidth={5} strokeLinecap="round" />}</g>; })}
            {ekspresi === "senang" && !bicara ? <path d={`M${kx * 1.5 - 16} ${ky + 30}Q${kx * 1.5} ${ky + 44} ${kx * 1.5 + 16} ${ky + 30}`} stroke="#24131f" strokeWidth={6} fill="none" strokeLinecap="round" />
              : <ellipse cx={kx * 1.5} cy={ky + 34} rx={mulut > 0.15 ? 11 : 13} ry={mulut > 0.15 ? 3 + mulut * 12 : 2.5} fill="#5a1f2a" />}
          </>}
        </g>
      </g>
    </g>;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {isi > 0 && <ellipse cx={0} cy={0} rx={110} ry={16} fill="#000" opacity={0.22 * isi} />}
      {muncul < 1 && garis > 0 && <g opacity={1 - isi}>{bentuk(true)}</g>}
      {isi > 0 && <g opacity={isi}>{bentuk(false)}</g>}
    </g>
  );
};

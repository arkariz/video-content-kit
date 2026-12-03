// Inti alat rilis: membaca siklus, menyusun rencana, persetujuan, checklist manual.
// Sumber data per siklus: 06-rilis.json (rencana, persetujuan, hasil, checklist). Boleh diedit sebelum disetujui.
// RILIS_ROOT mengganti akar repo (dipakai uji.mjs agar data asli tidak tersentuh).
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto";
import { ROOT as REPO, readJson, writeJson } from "../produksi/lib.mjs";
import { sceneStarts } from "../pipeline/kemasan.mjs";
import { statusGate } from "../pipeline/qa-gate.mjs";
import { bacaPanduan } from "./panduan.mjs";
import { buatSubtitle } from "./subtitle.mjs";

export const ROOT = process.env.RILIS_ROOT || REPO;
const ada = (rel) => fs.existsSync(path.join(ROOT, rel));
const baca = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "");

/** Folder siklus yang punya 03-script.json, beserta data barisnya di TRACK.md. */
export function daftarSiklus() {
  const base = path.join(ROOT, "hasil/tracks");
  return fs.readdirSync(base).flatMap((t) => {
    const sk = path.join(base, t, "siklus"); if (!fs.existsSync(sk)) return [];
    return fs.readdirSync(sk).filter((s) => fs.existsSync(path.join(sk, s, "03-script.json"))).map((s) => cari(t.split("-")[0], s.split("-")[0]));
  });
}

export function cari(track, siklus) {
  if (!/^T\d\d$/.test(track) || !/^\d{3}$/.test(siklus)) throw new Error("track/siklus tidak sah (contoh: T01 002)");
  const base = path.join(ROOT, "hasil/tracks");
  const tdir = fs.readdirSync(base).find((d) => d.startsWith(track + "-")); if (!tdir) throw new Error(`Track ${track} tidak ditemukan`);
  const sdir = fs.readdirSync(path.join(base, tdir, "siklus")).find((d) => d.startsWith(siklus + "-")); if (!sdir) throw new Error(`Siklus ${siklus} tidak ditemukan di ${tdir}`);
  const dir = path.join(base, tdir, "siklus", sdir);
  const md = baca(path.join(base, tdir, "TRACK.md"));
  const kolom = md.split("\n").find((l) => l.startsWith(`| ${sdir} `))?.split("|").map((x) => x.trim()) ?? [];
  return {
    track, siklus, nama: sdir, dir, rel: path.relative(ROOT, dir), render: `produksi/render/${track}/${siklus}`,
    channel: md.match(/^channel:[ \t]*"?([^"#\n]*)/m)?.[1]?.trim() ?? "", status: kolom[3] ?? "", tanggal: kolom[4]?.match(/20\d\d-\d\d-\d\d/)?.[0] ?? null,
  };
}

export const fileRilis = (c) => path.join(c.dir, "06-rilis.json");
export const muat = (c) => readJson(fileRilis(c), null);
export const simpan = (c, r) => writeJson(fileRilis(c), r);
/** Baca ulang, ubah, tulis: supaya suntingan di dashboard dan hasil unggah tidak saling menimpa. */
export function ubah(c, fn) { const r = muat(c); if (!r) throw new Error("rencana belum dibuat"); fn(r); simpan(c, r); return r; }

/** Kunci per siklus: satu pekerjaan kirim pada satu waktu, juga antara CLI dan dashboard. */
export async function terkunci(c, fn) {
  const f = path.join(c.dir, ".rilis.lock");
  try { fs.writeFileSync(f, String(process.pid), { flag: "wx" }); }
  catch (e) {
    if (e.code !== "EEXIST") throw e;
    if (hidup(Number(baca(f)))) throw new Error("siklus ini sedang diproses; tunggu selesai");
    fs.writeFileSync(f, String(process.pid)); // sisa proses yang sudah mati
  }
  try { return await fn(); } finally { fs.rmSync(f, { force: true }); }
}
const hidup = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
export const sibuk = (c) => { const f = path.join(c.dir, ".rilis.lock"); return fs.existsSync(f) && hidup(Number(baca(f))); };

const fmtT = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const JAM = ["10:00", "12:00", "16:00", "19:00"];

/** Rencana awal dari naskah dan hasil render. Tidak menimpa rencana yang sudah ada. */
const hash = (t) => crypto.createHash("sha256").update(t).digest("hex");
export function buatRencana(c) {
  if (muat(c)) throw new Error("06-rilis.json sudah ada; edit di dashboard atau hapus dulu bila belum ada yang terkirim");
  const script = readJson(path.join(c.dir, "03-script.json"));
  const { start } = sceneStarts(script.scenes || []);
  const chapters = (script.chapters || []).filter((x) => start[x.scene] !== undefined);
  const sumber = [...new Set((script.sources || []).map((s) => s.url).filter((u) => /^https?:\/\//.test(u)))];
  const tags = script.tags || [];
  const tagar = tags.slice(0, 3).map((t) => "#" + t.replace(/[^\p{L}\p{N}]/gu, "")).join(" ");
  const deskripsi = [script.promise, chapters.length >= 3 ? chapters.map((x) => `${fmtT(start[x.scene])} ${x.title}`).join("\n") : "", "Narration uses a synthetic voice.", sumber.length ? `Sources:\n${sumber.join("\n")}` : "", tagar].filter(Boolean).join("\n\n");
  buatSubtitle(c);
  const gambar = (f) => (ada(f) ? f : null);
  const item = (nama, i, x) => ({ nama, jadwal: c.tanggal ? `${c.tanggal}T${JAM[Math.min(i, JAM.length - 1)]}` : "", subtitle: daftarSubtitle(c, nama), playlist: "", terjemahan: { judul: "", deskripsi: "" }, ...x });
  const items = [item("master", 0, { file: `${c.render}/Master16x9-en.mp4`, thumbnail: gambar(`${c.render}/Thumbnail-A.png`), judul: script.publish_title || script.title_options?.[0] || "", deskripsi, tag: tags, komentar: "" })];
  (script.shorts_cuts || []).forEach((s, i) => items.push(item(s.name, i + 1, { file: `${c.render}/Short9x16-${s.name}-en.mp4`, thumbnail: gambar(`${c.render}/Thumbnail-Short-${s.name}.png`), judul: String(s.hook_override ?? s.name).slice(0, 100), deskripsi: `${s.hook_override ?? ""}\n\nFull video on the channel.\nNarration uses a synthetic voice.\n\n${tagar} #Shorts`.trim(), tag: [...tags.slice(0, 3), "shorts"], komentar: "" })));
  // Siklus yang sudah (atau akan) diunggah lewat jalur lain dikunci agar tidak terunggah dua kali.
  const lama = readJson(path.join(c.dir, "06-publish.json"), null);
  const alasan = c.status === "tayang" ? "status siklus di TRACK.md sudah tayang" : lama?.hasil?.length ? "sudah pernah dikirim lewat Upload-Post" : /Jangan jalankan `approve\.mjs`/.test(baca(path.join(c.dir, "06-publish-manual.md"))) ? "catatan 06-publish-manual.md: diunggah manual" : null;
  const r = { versi: 1, track: c.track, siklus: c.nama, dibuat: new Date().toISOString(), kunci_manual: alasan, youtube: { kategori: "27", bahasa: "en", untuk_anak: false, promosi_berbayar: false }, items, persetujuan: null, hasil: {}, checklist: {} };
  isiTeks(c, r);
  simpan(c, r); return r;
}

const daftarSubtitle = (c, nama) => ["en", "id"].flatMap((b) => { const f = `${c.rel}/publish/${nama}.${b}.srt`; return ada(f) ? [{ bahasa: b, file: f }] : []; });

/** Teks dari 06-publish-manual.md, lalu ditimpa 06-teks-rilis.json (ditulis agen). Mengembalikan jumlah bidang terisi. */
function isiTeks(c, r) {
  const panduan = bacaPanduan(baca(path.join(c.dir, "06-publish-manual.md")), r.items.map((i) => i.nama));
  const mentah = baca(path.join(c.dir, "06-teks-rilis.json")); let agen = {};
  if (mentah) { try { agen = JSON.parse(mentah); } catch (e) { throw new Error(`06-teks-rilis.json bukan JSON yang sah: ${e.message}`); } r.teks_sidik = hash(mentah); }
  let n = 0;
  for (const i of r.items) for (const sumber of [panduan[i.nama], agen[i.nama]]) for (const [k, v] of Object.entries(sumber ?? {})) {
    if (k === "terjemahan") { const t = typeof v === "string" ? { judul: v } : v; i.terjemahan = { judul: String(t.judul ?? i.terjemahan.judul), deskripsi: String(t.deskripsi ?? i.terjemahan.deskripsi) }; }
    else if (k === "tag") i.tag = (Array.isArray(v) ? v : String(v).split(",")).map((x) => String(x).trim()).filter(Boolean);
    else if (k === "facebook") i.facebook = { deskripsi: String(v.deskripsi ?? i.facebook?.deskripsi ?? ""), komentar: String(v.komentar ?? teksFacebook(i).komentar) };
    else if (["judul", "deskripsi", "komentar", "playlist"].includes(k)) i[k] = String(v);
    else continue;
    n++;
  }
  return n;
}
export const adaPanduan = (c) => ["06-publish-manual.md", "06-teks-rilis.json"].some((f) => fs.existsSync(path.join(c.dir, f)));
export function impor(c) {
  return ubah(c, (r) => { if (!isiTeks(c, r)) throw new Error("tidak ada teks yang bisa dibaca dari panduan unggah atau 06-teks-rilis.json"); });
}
/** Dipakai siapkan.mjs pada rencana yang sudah ada: ambil subtitle dan teks agen baru, tanpa menyentuh yang sudah disetujui atau terunggah. */
export function terapkanTeksBaru(c) {
  const r = muat(c);
  if (r.persetujuan || Object.values(r.hasil).some((v) => v.youtube?.videoId)) return "Rencana sudah disetujui atau terunggah; tidak diubah.";
  const mentah = baca(path.join(c.dir, "06-teks-rilis.json"));
  for (const i of r.items) for (const s of daftarSubtitle(c, i.nama)) if (!i.subtitle.some((x) => x.bahasa === s.bahasa)) i.subtitle.push(s);
  const baru = !!mentah && r.teks_sidik !== hash(mentah);
  if (baru) isiTeks(c, r);
  simpan(c, r);
  return baru ? "Teks dari 06-teks-rilis.json diterapkan." : "Rencana sudah ada; tidak ada teks baru.";
}

/** Teks Facebook sebuah konten; bawaan: deskripsi YouTube, dan komentar Short menaut ke master Facebook. */
export const teksFacebook = (i) => ({ deskripsi: i.facebook?.deskripsi || i.deskripsi, komentar: i.facebook?.komentar ?? (i.nama === "master" ? "" : "Full video: {master}") });

/** Konten terjadwal di YouTube yang jadwal rencananya berbeda: [{ nama, lama, baru }]. */
export function jadwalBeda(r, kini = Date.now()) {
  return r.items.flatMap((i) => {
    const h = r.hasil[i.nama]?.youtube; const lama = h?.publishAt && new Date(h.publishAt); const baru = waktu(i.jadwal);
    return h?.videoId && !h.hilang && lama > kini && baru && baru.getTime() !== lama.getTime() ? [{ nama: i.nama, lama: lama.toISOString(), baru: baru.toISOString() }] : [];
  });
}

export const waktu = (jadwal) => (jadwal ? new Date(`${jadwal}:00+07:00`) : null);

/** Jarak minimum jadwal YouTube dari sekarang; siklus uji boleh lebih dekat. */
export const minYouTube = (r) => (r.uji_alat ? 60e3 : 5 * 60e3);

/** Hal yang membuat rencana tidak boleh disetujui. */
export function masalah(c, r) {
  const m = [];
  const qa = readJson(path.join(c.dir, "05-qa.auto.json"), null);
  if (!qa) m.push("QA otomatis belum dijalankan"); else if (qa.verdict === "GAGAL") m.push("QA otomatis GAGAL");
  // QA anti-slop hanya menahan unggahan baru; siklus yang sudah terunggah tetap bisa diubah jadwalnya.
  const adaUnggahan = !r.kunci_manual && !(r.uji_alat && c.nama.endsWith("-uji-alat")) && r.items.some((i) => !r.hasil[i.nama]?.youtube?.videoId || (r.facebook?.aktif && !r.hasil[i.nama]?.facebook));
  if (adaUnggahan) { const g = statusGate(c.dir); if (g.kode !== 0) m.push(`05-qa.md belum LULUS: ${g.pesan}`); }
  for (const i of r.items) {
    const p = (s) => m.push(`${i.nama}: ${s}`); const sudah = r.hasil[i.nama]?.youtube?.videoId;
    if (!sudah && !r.kunci_manual) {
      if (!ada(i.file)) p(`file video tidak ada (${i.file})`);
      if (!i.judul.trim()) p("judul kosong");
      if (i.jadwal && !(waktu(i.jadwal) > Date.now() + minYouTube(r))) p(`jadwal sudah lewat atau kurang dari ${minYouTube(r) / 60e3} menit lagi (ubah, atau kosongkan untuk tayang segera)`);
    }
    for (const [label, judul, desk] of [["", i.judul, i.deskripsi], [" terjemahan", i.terjemahan?.judul ?? "", i.terjemahan?.deskripsi ?? ""]]) {
      if (judul.length > 100) p(`judul${label} lebih dari 100 karakter`);
      if (Buffer.byteLength(desk) > 5000) p(`deskripsi${label} lebih dari 5000 byte`);
      if (/[<>]/.test(judul + desk)) p(`judul/deskripsi${label} memuat < atau > (ditolak YouTube)`);
    }
    if (i.tag.join(",").length > 500) p("tag lebih dari 500 karakter");
    for (const f of [i.thumbnail, ...i.subtitle.map((s) => s.file)].filter(Boolean)) if (!ada(f)) p(`file tidak ada (${f})`);
    if (r.facebook?.aktif && !r.kunci_manual && !r.hasil[i.nama]?.facebook) {
      if (!ada(i.file)) p(`file video tidak ada (${i.file})`);
      const d = waktu(i.jadwal);
      if (d && !r.uji_alat && !(d - Date.now() > 11 * 60e3)) p("jadwal Facebook harus lebih dari 10 menit lagi (atau kosong)");
      if (d && i.nama !== "master" && d - Date.now() > 29 * 864e5) p("jadwal Reel Facebook maksimal 29 hari ke depan");
    }
  }
  return m;
}

/** Status QA manual (05-qa.md) untuk ditampilkan saat menyetujui. */
export function qaManual(c) {
  const t = baca(path.join(c.dir, "05-qa.md")); if (!t) return "belum ada 05-qa.md";
  return t.split("\n").find((l) => /Keputusan|LULUS|GAGAL|DILEWATI/.test(l))?.replace(/[*#]/g, "").trim() ?? "ada, tanpa keputusan terbaca";
}

/** Sidik isi yang disetujui: teks, jadwal, setelan, dan ukuran+waktu ubah setiap file. */
export function sidik(r) {
  const berkas = (f) => { try { const s = fs.statSync(path.join(ROOT, f)); return [f, s.size, Math.round(s.mtimeMs)]; } catch { return [f, null]; } };
  const isi = { y: r.youtube, f: r.facebook, kunci: r.kunci_manual, items: r.items.map((i) => ({ ...i, berkas: [i.file, i.thumbnail, ...i.subtitle.map((s) => s.file)].filter(Boolean).map(berkas) })) };
  return crypto.createHash("sha256").update(JSON.stringify(isi)).digest("hex");
}
export const disetujui = (r) => !!r.persetujuan && r.persetujuan.sidik === sidik(r);

export function setujui(c, kata, via) {
  if (kata !== "SETUJU") throw new Error("ketik SETUJU (huruf besar) untuk menyetujui");
  return ubah(c, (r) => {
    const m = masalah(c, r); if (m.length) throw new Error(`belum bisa disetujui: ${m.join("; ")}`);
    r.persetujuan = { sidik: sidik(r), waktu: new Date().toISOString(), via, qa_manual: qaManual(c) };
  });
}

const BIDANG = ["judul", "deskripsi", "komentar", "jadwal", "playlist", "tag", "terjemahan", "facebook"];
/** Suntingan dari dashboard. Perubahan apa pun membatalkan persetujuan (sidik berbeda). */
export function sunting(c, nama, data) {
  return ubah(c, (r) => {
    const i = r.items.find((x) => x.nama === nama); if (!i) throw new Error(`item ${nama} tidak ada`);
    for (const k of BIDANG) if (data[k] !== undefined) {
      if (k === "tag") i.tag = String(data.tag).split(",").map((s) => s.trim()).filter(Boolean);
      else if (k === "terjemahan") i.terjemahan = { judul: String(data.terjemahan.judul ?? ""), deskripsi: String(data.terjemahan.deskripsi ?? "") };
      else if (k === "jadwal") { if (data.jadwal && !/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(data.jadwal)) throw new Error("format jadwal: 2026-11-28T10:00"); i.jadwal = data.jadwal; }
      else if (k === "facebook") i.facebook = { deskripsi: String(data.facebook.deskripsi ?? ""), komentar: String(data.facebook.komentar ?? "") };
      else i[k] = String(data[k]);
    }
  });
}

/** Menyalakan pengiriman Facebook oleh alat untuk satu siklus. Membatalkan persetujuan. */
export const aturFacebook = (c, aktif) => ubah(c, (r) => { if (aktif) r.facebook = { aktif: true }; else delete r.facebook; });

export const idYouTube = (url) => String(url).match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/video\/)([\w-]{11})(?![\w-])/)?.[1] ?? null;
export const PLATFORM = ["youtube", "facebook", "instagram", "tiktok"];
/** URL tayang yang diisi tangan (unggahan manual). URL kosong menghapus catatan manual itu. */
export function catatUrl(c, nama, platform, url) {
  if (!PLATFORM.includes(platform)) throw new Error("platform tidak dikenal");
  url = String(url).trim();
  if (url && !/^https:\/\/[^\s"'<>]+$/.test(url)) throw new Error("URL harus diawali https://");
  return ubah(c, (r) => {
    if (!r.items.some((x) => x.nama === nama)) throw new Error(`item ${nama} tidak ada`);
    const h = (r.hasil[nama] ||= {}); const lama = h[platform];
    if (lama && lama.sumber !== "manual") throw new Error("hasil ini dicatat oleh alat; tidak ditimpa dari isian manual");
    if (!url) { delete h[platform]; return; }
    const videoId = platform === "youtube" ? idYouTube(url) : undefined;
    if (platform === "youtube" && !videoId) throw new Error("URL YouTube tidak dikenali");
    h[platform] = { sumber: "manual", url, ...(videoId && { videoId }), dicatat: new Date().toISOString() };
  });
}

/** Tugas yang tidak bisa (atau belum bisa) dikerjakan alat. `tunggu` terisi bila belum bisa dikerjakan. */
export function checklist(c, r) {
  const T = []; const url = (n, p) => r.hasil[n]?.[p]?.url ?? ""; const vid = (n) => r.hasil[n]?.youtube?.videoId;
  const studio = (n) => (vid(n) ? `https://studio.youtube.com/video/${vid(n)}/edit` : "https://studio.youtube.com");
  /** Alasan video YouTube item belum siap disentuh. */
  const belumAda = (n) => (vid(n) ? "" : `catat dulu URL YouTube ${n}`);
  const belumTayang = (n) => { const h = r.hasil[n]?.youtube; return belumAda(n) || (h.publishAt && new Date(h.publishAt) > new Date() ? `menunggu ${n} tayang` : ""); };
  const tambah = (item, platform, kunci, label, x = {}) => {
    const id = `${item}:${kunci}`; const otomatis = x.catatUrl && r.hasil[item]?.[platform];
    T.push({ id, item, platform, label, ...x, selesai: r.checklist[id] ?? (otomatis ? otomatis.dicatat ?? otomatis.diunggah : null) });
  };
  const dub = fs.existsSync(path.join(ROOT, c.render)) ? fs.readdirSync(path.join(ROOT, c.render)).filter((f) => /-audio-[a-z]+\.m4a$/.test(f)) : [];
  const fbAlat = !!r.facebook?.aktif;
  const fbPin = (n, tunggu) => { const h = r.hasil[n]?.facebook; const t = teksFacebook(r.items.find((x) => x.nama === n)).komentar; if (!t && !h?.komentar) return;
    tambah(n, "facebook", "fb-komentar", h?.komentar ? "Pin komentar" : "Posting komentar, lalu pin", { tautan: url(n, "facebook"), salin: h?.komentar ? "" : t.replaceAll("{master}", url("master", "facebook")), tunggu: !url(n, "facebook") ? `menunggu ${n} ada di Facebook` : h?.publishAt && new Date(h.publishAt) > new Date() ? `menunggu ${n} tayang` : tunggu ?? "" }); };
  for (const i of r.items) {
    const n = i.nama, master = n === "master", hy = r.hasil[n]?.youtube;
    if (r.kunci_manual) tambah(n, "youtube", "yt-unggah", "Unggah ke YouTube", { catatUrl: true, tautan: "https://studio.youtube.com" });
    if (i.komentar || r.kunci_manual) tambah(n, "youtube", "yt-pin", hy?.komentar ? "Pin komentar" : "Posting komentar pertama, lalu pin", { tautan: hy?.komentar?.url ?? studio(n), salin: hy?.komentar ? "" : i.komentar, tunggu: belumTayang(n) });
    if (master) {
      const y = (kunci, label) => tambah(n, "youtube", kunci, label, { tautan: studio(n), tunggu: belumAda(n) });
      y("yt-endscreen", "End screen: Subscribe dan video berikutnya (5–20 detik terakhir)");
      y("yt-cards", "Cards bila naskah merujuk video lain (maks. 5)");
      y("yt-ab", "A/B test judul dan thumbnail (maks. 3)");
      if (dub.length) y("yt-audio", `Multi audio: ${dub.filter((f) => f.startsWith("Master")).join(", ") || dub.join(", ")}`);
      y("yt-midroll", "Mid-roll di jeda antar bab (bila monetisasi aktif)");
      tambah(n, "facebook", "fb-unggah", fbAlat ? "Kirim master ke Facebook (tombol di langkah 2)" : "Unggah master penuh sebagai video Page, dengan subtitle publish/master.en_US.srt", { catatUrl: true, salin: fbAlat ? "" : `${i.judul}\n\n${teksFacebook(i).deskripsi}` });
      fbPin(n);
    } else {
      tambah(n, "youtube", "yt-terkait", "Pasang video terkait: master", { tautan: studio(n), salin: url("master", "youtube"), tunggu: belumAda(n) || belumTayang("master") });
      tambah(n, "facebook", "fb-unggah", fbAlat ? "Kirim Reel ke Facebook (tombol di langkah 2)" : "Unggah Reel", { catatUrl: true, salin: fbAlat ? "" : teksFacebook(i).deskripsi });
      fbPin(n, teksFacebook(i).komentar.includes("{master}") && !url("master", "facebook") ? "catat dulu URL Facebook master" : "");
      tambah(n, "instagram", "ig-unggah", "Unggah Reel (label AI nyala)", { catatUrl: true, salin: i.deskripsi });
      tambah(n, "instagram", "ig-komentar", "Komentar pertama, lalu pin", { tautan: url(n, "instagram"), tunggu: url(n, "instagram") ? "" : `catat dulu URL Instagram ${n}` });
      tambah(n, "instagram", "ig-story", "Story: bagikan Reel dengan stiker tautan ke master YouTube", { salin: url("master", "youtube"), tunggu: !url(n, "instagram") ? `catat dulu URL Instagram ${n}` : belumTayang("master") });
      tambah(n, "tiktok", "tt-unggah", "Unggah ke TikTok", { catatUrl: true, salin: i.deskripsi });
    }
  }
  for (const t of T) if (t.selesai) t.tunggu = "";
  return T;
}
export function centang(c, id, selesai) {
  return ubah(c, (r) => {
    if (!checklist(c, r).some((t) => t.id === id)) throw new Error("tugas tidak dikenal");
    if (selesai) r.checklist[id] = new Date().toISOString(); else delete r.checklist[id];
  });
}

// Adegan s10-s13 (uji "visualkan mekanisme"). Spesifikasi: 03-visual.json s10-s13; klaim C27, C28, C10.
// Semua jalur, gerobak, peti, dan palang adalah perumpamaan; yang dihitung hanya porsi program (C27) dan irisan 744B (C28).
import React from "react";
import { Easing } from "remotion";
import { Frame, Glow, Layer, Pill, SANS, cast, mix, seg, shot, useLabel, useShot, type Cam } from "@r3";
import { Cloud, Shade, Tree, rr } from "@r3/art";
import { R } from "@r3/kit";
import { AskMark, BankHouse, Cart, Coin, Consist, Crate, Depot, Dome, Factory, FEED, Frame3, Gate, Ground, MoneyWorld, Safe, Stack, TermsFolder, TRUNK_Y, WESEL, BRICK, L, SLATE, TEAL, WOOD, bez, toScreen, type Bez } from "./money";

const { Enggang } = cast.T02;
const tw = (x: number, fb: number) => (Number.isFinite(x) ? x : fb);
const io = Easing.inOut(Easing.cubic);
const camMix = (a: Cam, b: Cam, p: number): Cam => ({ x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: mix(a.z, b.z, p) });
const drift = (c: Cam, t: number): Cam => ({ x: c.x + Math.sin(t * 0.37) * 6, y: c.y + Math.cos(t * 0.29) * 3, z: c.z });

/** Latar depan: awan besar buram terpotong bingkai (s10). */
const FgCloud: React.FC<{ t: number }> = ({ t }) => (
  <g filter="url(#r3b6)" opacity={0.7}>
    <Cloud x={20 + Math.sin(t * 0.4) * 16} y={1140} s={140} seed={14} base="#e9b9ab" lit="#fff0dc" shadow="#a97a94" />
    <Cloud x={1990 + Math.cos(t * 0.35) * 14} y={1160} s={120} seed={21} base="#e9b9ab" lit="#fff0dc" shadow="#a97a94" />
  </g>
);

/* ---------------------------------- s10 ---------------------------------- */
const S10Reveal: React.FC = () => {
  const { t, word, dur } = useShot();
  const tM = tw(word("money"), 0.7), D = Math.max(dur, 3);
  const p = seg(t, 0.1, D * 0.75, io);
  const cam = drift(camMix({ x: 1450, y: 540, z: 1.35 }, { x: 760, y: 640, z: 1.02 }, p), t);
  const clear = seg(t, Math.max(tM, D * 0.5), D * 0.98, io);
  return (
    <Frame vignette={0.3}>
      <Ground t={t} cam={cam} />
      <Layer cam={cam} d={1}>
        <MoneyWorld t={t} />
        {/* kabut menutupi tiga asal uang lalu tersibak */}
        {clear < 1 && [[170, 440, 150, -1], [420, 560, 130, -1], [120, 740, 160, -1], [560, 860, 120, 1], [330, 930, 130, 1], [640, 480, 100, 1]].map(([x, y, s, dir], i) => (
          <g key={i} opacity={0.96 * (1 - clear)} transform={`translate(${Number(dir) * clear * 420 + Math.sin(t + i) * 12} ${-clear * 40})`}><Cloud x={x} y={y} s={s} seed={i + 40} base="#fbe9d4" lit="#fffaf0" shadow="#dcb8bc" /></g>
        ))}
      </Layer>
      <Layer cam={cam} d={1.35}><FgCloud t={t} /></Layer>
    </Frame>
  );
};

const CARTS: { path: Bez; delay: number }[] = [{ path: FEED.state, delay: 0 }, { path: FEED.bank, delay: 0.55 }, { path: FEED.cash, delay: 1.1 }];
/** Posisi gerobak: u 0..1 di jalur umpan. Tiga gerobak berhenti berderet di wesel, tidak menumpuk. */
const cartAt = (i: number, u: number) => bez(CARTS[i].path, u * [0.4, 0.52, 0.22][i]);

const S10Carts: React.FC = () => {
  const { t, word, dur } = useShot();
  const tI = tw(word("institutions"), 3.2), tTh = tw(word("three"), 0.5), D = Math.max(dur, 5);
  const cam = drift(camMix({ x: 760, y: 640, z: 1.02 }, { x: 1560, y: 540, z: 0.64 }, seg(t, tI - 0.5, tI + 1.1, io)), t);
  const run = seg(t, tI, D - 0.2);
  const lx = mix(WESEL[0], 2800, run);
  const stops = [WESEL[0], 1170, 1535, 1990, 2670];
  return (
    <Frame vignette={0.3}>
      <Ground t={t} cam={cam} />
      <Layer cam={cam} d={1}>
        <MoneyWorld t={t} />
        {run > 0 && <>
          <path d={`M${WESEL[0]} ${TRUNK_Y}H${lx}`} stroke="#fff2a8" strokeWidth={13} strokeLinecap="round" fill="none" />
          <Glow x={lx} y={TRUNK_Y} r={110} color="#ffd24a" t={t} />
          {stops.map((x, i) => { const on = seg(lx, x - 10, x + 120); return on > 0 && <g key={x} opacity={on}><Glow x={x} y={i ? 440 : TRUNK_Y} r={i ? 230 : 90} color="#fff0b0" t={t} p={0.75} /><path d={`M${x - 70} ${TRUNK_Y + 56}h140`} stroke="#ff9f43" strokeWidth={12} strokeLinecap="round" /></g>; })}
        </>}
        {CARTS.map((c, i) => { const u = seg(t, tTh - 0.3 + c.delay, tTh + 1.7 + c.delay, io); const [x, y] = cartAt(i, u); return <Cart key={i} x={x} y={y} s={i === 2 ? 0.62 : 1} load={i === 2 ? 1 : 3} t={t} />; })}
      </Layer>
      <Layer cam={cam} d={1.35}><FgCloud t={t + 3} /></Layer>
    </Frame>
  );
};

/** Papan jumlah program di tiang samping wesel. */
const Board: React.FC<{ x: number; y: number; p: number; t: number }> = ({ x, y, p, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={14} cy={4} rx={150} ry={16} fill="#3a2258" opacity={0.4} />
    {[-90, 90].map((a) => <Shade key={a} d={rr(a - 11, -150, 22, 154, 7, 2)} tones={SLATE} L={L} s={[2, 7, 4]} />)}
    <g transform={`translate(0 ${mix(70, 0, p)}) scale(1 ${mix(0.15, 1, p)})`}>
      <Shade d={rr(-168, -292, 336, 160, 22)} tones={TEAL} L={L} s={[5, 15, 8]} />
      <path d={rr(-148, -272, 296, 120, 14)} fill="#2c2456" />
      <text x={0} y={-170} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={27} fill="#fff6dc" opacity={p}>wider train program</text>
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-128 + i * 32} cy={-284} r={4.5} fill="#ffe08a" opacity={0.35 + 0.65 * p * (0.6 + 0.4 * Math.sin(t * 6 + i))} />)}
    </g>
  </g>
);

/** Atap gedung parlemen (hanya atap, tanpa lambang) sebagai penanda tempat pernyataan. */
const Parliament: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <Shade d={rr(-86, -22, 172, 24, 6)} tones={BRICK} L={L} s={[2, 7, 4]} />
    <Shade d="M-96 -20Q-60 -104 -6 -26Q0 -108 6 -26Q60 -104 96 -20Z" tones={TEAL} L={L} s={[4, 12, 7]} />
  </g>
);

const S10Sum: React.FC = () => {
  const { t, word } = useShot();
  const tT = tw(word("trillion"), 2.2), tP = tw(word("parliament"), 4.4);
  const cam = drift(camMix({ x: 880, y: 630, z: 1.1 }, { x: 900, y: 620, z: 1.18 }, seg(t, 0, 6, Easing.inOut(Easing.sin))), t);
  const p = seg(t, tT - 0.5, tT + 0.15, Easing.out(Easing.back(1.5)));
  const lab = useLabel("RP9.18 TRILLION");
  const [bx, by] = toScreen(cam, 960, 390);
  return (
    <Frame vignette={0.34}>
      <Ground t={t} cam={cam} />
      <Layer cam={cam} d={1}>
        <MoneyWorld t={t} />
        {CARTS.map((c, i) => { const [x, y] = cartAt(i, 1); return <Cart key={i} x={x} y={y} s={i === 2 ? 0.62 : 1} load={i === 2 ? 1 : 3} t={0} />; })}
        {p > 0 && <Glow x={960} y={380} r={290} color="#ffd24a" p={0.6 * p} t={t} />}
        <Board x={960} y={590} p={p} t={t} />
        <g opacity={seg(t, tP - 0.5, tP)} transform={`translate(0 ${mix(30, 0, seg(t, tP - 0.5, tP, io))})`}><Parliament x={1190} y={402} /></g>
      </Layer>
      <Layer cam={cam} d={1.35}><FgCloud t={t + 7} /></Layer>
      <Pill x={bx} y={by} text="RP9.18 TRILLION" p={lab} bg="#c9761c" size={36} />
    </Frame>
  );
};

/* ---------------------------------- s11 ---------------------------------- */
const KAS = (c: number, r: number) => c === 5 && r >= 8;
const NEG = (c: number, r: number) => c * 10 + r < 58;

const CrateYard: React.FC<{ t: number; lit: number; split: number; bank: number; cash: number; cam: Cam }> = ({ t, lit, split, bank, cash, cam }) => (
  <>
    <Ground t={t} cam={cam} />
    <Layer cam={cam} d={0.7}>
      {[120, 330, 640, 1290, 1620, 1830].map((x, i) => <Tree key={x} x={x} base={392 + (i % 2) * 14} s={0.62 + R(i, 3) * 0.3} seed={i + 61} t={t} />)}
      <g transform="translate(960 372) scale(0.8)"><Depot x={0} base={0} t={t} /></g>
    </Layer>
    <Layer cam={cam} d={1}>
      {/* lantai halaman: pelat bertebal dengan garis cat */}
      <path d="M520 372H1400L1860 886H60Z" fill="#f3dcb4" /><path d="M60 886H1860V920H60Z" fill="#a87480" /><path d="M520 372H1400" stroke="#fff6dc" strokeWidth={5} />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${560 + i * 80} 384L${150 + i * 162} 874`} stroke="#e2c096" strokeWidth={3} />)}
      <g transform="translate(262 520) scale(0.8)"><Dome x={0} base={0} t={t} /></g>
      <g transform="translate(1658 520) scale(0.8)"><BankHouse x={0} base={0} /></g>
      {[470, 566, 672, 790].map((y) => { const k = (y - 372) / 514; return <g key={y}><path d={`M${520 - 460 * k} ${y}H${1400 + 460 * k}`} stroke="#d9b38c" strokeWidth={4} /><path d={`M${520 - 460 * k} ${y + 5}H${1400 + 460 * k}`} stroke="#fff6dc" strokeWidth={2.5} /></g>; })}
      {Array.from({ length: 70 }, (_, i) => { const k = R(i, 31); return <ellipse key={i} cx={520 - 460 * k + R(i, 32) * (880 + 920 * k)} cy={380 + 500 * k} rx={3 + R(i, 33) * 6} ry={2} fill="#caa084" opacity={0.7} />; })}
      {/* perabot tepi halaman: lampu, palet, dan tong */}
      {[[100, 842, 1], [1822, 842, -1]].map(([x, y, d]) => <g key={x} transform={`translate(${x} ${y})`}>
        <path d="M-10 2L110 34" stroke="#3a2258" strokeWidth={14} opacity={0.2} />
        <path d={`M0 0V-250q0 -22 ${26 * d} -22h${20 * d}`} stroke="#463b72" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={50 * d} cy={-262} r={14} fill="#fff0c0" />
        {[0, 1, 2].map((k) => <g key={k} transform={`translate(${70 * d} ${-k * 24})`}><path d={rr(-46, -20, 92, 22, 5)} fill="#84502f" /><path d="M-38 -15h76" stroke="#f0c284" strokeWidth={4} /><path d="M-28 -9v9M0 -9v9M28 -9v9" stroke="#5a3424" strokeWidth={9} /></g>)}
        <Shade d={rr(-24 * d - 22, -64, 44, 66, 12)} tones={TEAL} L={L} s={[3, 9, 5]} />
      </g>)}
      {/* garis penghubung ke asal uang */}
      {split > 0 && <path d="M270 548Q300 640 400 660" stroke="#c4624e" strokeWidth={11} strokeLinecap="round" fill="none" strokeDasharray="4 24" strokeDashoffset={-t * 60} opacity={split} />}
      {bank > 0 && <path d="M1650 548Q1620 640 1520 660" stroke="#6a5e98" strokeWidth={11} strokeLinecap="round" fill="none" strokeDasharray="4 24" strokeDashoffset={-t * 60} opacity={bank} />}
      {/* kotak kas operator: kecil, di depan celah tengah */}
      {cash > 0 && <g opacity={cash}><Safe x={1146} base={846} s={0.9} /><path d="M1090 806Q1060 820 1036 806" stroke="#2c8c86" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="4 18" /></g>}
      {Array.from({ length: 10 }, (_, r) => Array.from({ length: 10 }, (_, c) => {
        const s = 0.74 + r * 0.043, y = 408 + r * 42 + r * r * 0.7;
        const k = c * 10 + r, neg = NEG(c, r), kas = KAS(c, r);
        const on = neg ? seg(lit, k / 62, k / 62 + 0.06) : 0;
        const bk = !neg && !kas ? seg(bank, (k - 60) / 55, (k - 60) / 55 + 0.2) : 0;
        const ck = kas ? seg(cash, 0, 0.5) : 0;
        const dx = (neg ? -190 * split : 0) + (!neg && !kas ? 190 * bank : 0);
        const lift = (neg ? Math.sin(Math.PI * split) * 26 : 0) + (!neg && !kas ? Math.sin(Math.PI * bank) * 26 : 0) + ck * (10 + Math.sin(t * 4 + r) * 3);
        return <Crate key={k} x={960 + (c - 4.5) * 76 * s + dx} y={y} s={s} lift={lift} kind={on > 0.5 ? 1 : bk > 0.5 ? 2 : ck > 0.5 ? 3 : 0} />;
      }))}
    </Layer>
    <Layer cam={cam} d={1.4}><g filter="url(#r3b3)"><Coin x={120} y={975 + Math.sin(t) * 5} r={112} tilt={0.9} /><Coin x={1815} y={1000 + Math.cos(t) * 5} r={96} tilt={0.9} /></g></Layer>
  </>
);

const S11State: React.FC = () => {
  const { t, word, dur } = useShot();
  const tC = tw(word("capital"), 2.6), t58 = tw(word("fifty-eight"), 1.8), D = Math.max(dur, 5);
  const cam = drift({ x: 960, y: 540, z: mix(1.07, 1.0, seg(t, 0, 2.2, io)) }, t);
  const lit = seg(t, t58 - 0.3, tC + 0.5);
  const split = seg(t, tC + 0.3, Math.min(D - 0.2, tC + 1.5), io);
  const a = useLabel("STATE CAPITAL"), b = useLabel("58%");
  return (
    <Frame vignette={0.28}>
      <CrateYard t={t} lit={lit} split={split} bank={0} cash={0} cam={cam} />
      <Pill x={420} y={196} text="STATE CAPITAL" p={a} bg="#a8473c" />
      <Pill x={420} y={344} text="58%" p={b} bg="#a8473c" size={76} />
    </Frame>
  );
};
const S11Rest: React.FC = () => {
  const { t, word } = useShot();
  const tB = tw(word("bank"), 1.5), tC = tw(word("cash"), 5.4);
  const bank = seg(t, tB - 0.35, tB + 0.9, io), cash = seg(t, tC - 0.7, tC, io);
  const cam = drift(camMix({ x: 960, y: 540, z: 1 }, { x: 975, y: 600, z: 1.1 }, seg(t, tC - 0.6, tC + 0.8, io)), t);
  const a = useLabel("BANK LOANS"), b = useLabel("OWN CASH");
  const [cx, cy] = toScreen(cam, 990, 640);
  return (
    <Frame vignette={0.28}>
      <CrateYard t={t} lit={1} split={1} bank={bank} cash={cash} cam={cam} />
      <Pill x={420} y={250} text="STATE CAPITAL 58%" p={1} bg="#a8473c" size={34} />
      <Pill x={1500} y={250} text="BANK LOANS" p={a} bg="#5a4e8a" />
      <Pill x={cx} y={cy} text="OWN CASH" p={b} bg="#2c8c86" />
    </Frame>
  );
};

/* ---------------------------------- s12 ---------------------------------- */
const FgFence: React.FC<{ t: number }> = ({ t }) => (
  <g filter="url(#r3b6)">
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-90 + i * 74} 1120V${930 + (i % 2) * 14}`} stroke="#3b1f5e" strokeWidth={20} strokeLinecap="round" />)}
    <path d="M-110 985H400" stroke="#3b1f5e" strokeWidth={18} />
    <g transform={`translate(1860 960) rotate(${Math.sin(t * 1.4) * 5})`}><path d="M-92 40Q-92 -56 0 -58Q92 -56 92 40Z" fill="#ff9f43" /><path d="M-112 40H112V62H-112Z" fill="#c9761c" /><path d="M-52 -34Q-30 -52 4 -50" stroke="#ffe0a8" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
  </g>
);

const S12Gate: React.FC = () => {
  const { t, word, dur } = useShot();
  const tS = tw(word("steps"), 1.3), D = Math.max(dur, 2.6);
  const cam = drift(camMix({ x: 1290, y: 560, z: 1.3 }, { x: 1420, y: 560, z: 1.45 }, seg(t, 0, D, io)), t);
  const x = mix(960, 1385, seg(t, 0.1, tS + 0.3, Easing.out(Easing.back(1.1))));
  return (
    <Frame vignette={0.38}>
      <Ground t={t} cam={cam} dusk />
      <Layer cam={cam} d={1}><MoneyWorld t={t} /><Cart x={x} y={TRUNK_Y} s={1.05} t={t} /></Layer>
      <Layer cam={cam} d={1.2}><FgFence t={t} /></Layer>
    </Frame>
  );
};

/** Papan kalender bulan di sisi tumpukan. */
const Calendar: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}>
    <path d="M0 4V60" stroke="#5b6280" strokeWidth={10} strokeLinecap="round" />
    <Shade d={rr(-54, -98, 108, 104, 14)} tones={["#8a6a72", "#bd9b8c", "#fff6dc", "#ffffff"]} L={L} s={[3, 9, 5]} />
    <path d="M-54 -66V-84Q-54 -98 -40 -98H40Q54 -98 54 -84V-66Z" fill="#dc4430" />
    <text x={0} y={-26} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={36} fill="#2c2456">MAY</text>
    {[-26, 26].map((a) => <path key={a} d={`M${a} -108v22`} stroke="#4a3458" strokeWidth={7} strokeLinecap="round" />)}
  </g>
);

const S12Paid: React.FC = () => {
  const { t, word, dur } = useShot();
  const tTr = tw(word("trillion"), 3.4), tMay = tw(word("May"), 5.8), tPd = tw(word("paid"), 9), tSv = tw(word("seven"), tPd - 2), D = Math.max(dur, 11);
  const cam = drift(camMix({ x: 1250, y: 560, z: 1.18 }, { x: 1530, y: 560, z: 1.08 }, seg(t, tSv - 0.3, tSv + 1.4, io)), t);
  const arrive = seg(t, 0.2, tMay - 0.2, io);
  const split = seg(t, tSv - 0.15, tSv + 0.45, io), go = seg(t, tSv + 0.45, Math.min(D - 0.6, tPd + 0.3), io);
  const H = 330, cut = H * (744.46 / 1800); // C28: irisan sekitar 41% tinggi tumpukan 2025
  const sx = mix(780, 1285, arrive);
  const slx = mix(sx, 1760, go);
  const a = useLabel("RP1.8 TRILLION"), b = useLabel("PAID: 744B");
  const [ax, ay] = toScreen(cam, sx, 250), [px, py] = toScreen(cam, slx, 330);
  return (
    <Frame vignette={0.38}>
      <Ground t={t} cam={cam} dusk />
      <Layer cam={cam} d={1}>
        <MoneyWorld t={t} gate={seg(t, tSv, tSv + 0.55, io) * (1 - seg(t, tPd + 0.7, tPd + 1.2, io))} />
        {/* alas tumpukan: gerbong datar di rel */}
        <g transform={`translate(${sx} 690)`}><ellipse cx={8} cy={14} rx={130} ry={16} fill="#2c1a4a" opacity={0.45} /><Shade d={rr(-112, -34, 224, 36, 8)} tones={WOOD} L={L} s={[3, 9, 5]} />{[-76, 76].map((o) => <circle key={o} cx={o} cy={6} r={17} fill="#2c2456" stroke="#b7a8d8" strokeWidth={5} />)}</g>
        <Stack x={sx} base={656} w={150} h={H - cut} />
        {/* irisan 744B: tetap di puncak sampai terbelah, lalu diangkut melewati palang */}
        {go > 0.01 && <g transform={`translate(${slx} 690)`}><ellipse cx={8} cy={14} rx={104} ry={13} fill="#2c1a4a" opacity={0.45} /><Shade d={rr(-90, -34, 180, 36, 8)} tones={WOOD} L={L} s={[3, 9, 5]} />{[-58, 58].map((o) => <circle key={o} cx={o} cy={6} r={16} fill="#2c2456" stroke="#b7a8d8" strokeWidth={5} />)}</g>}
        <Stack x={slx} base={mix(656 - (H - cut) - 26 * split, 656, seg(go, 0, 0.25))} w={150} h={cut} />
        <Calendar x={1060} y={760} p={seg(t, tMay - 0.1, tMay + 0.3, Easing.out(Easing.back(1.8)))} />
      </Layer>
      <Layer cam={cam} d={1.2}><FgFence t={t + 2} /></Layer>
      <Pill x={ax} y={Math.max(130, ay)} text="RP1.8 TRILLION" p={a * (1 - split)} bg="#c9761c" />
      <Pill x={ax} y={Math.max(130, ay)} text="2025 STATE CAPITAL" p={split} bg="#a8473c" size={32} />
      <Pill x={px} y={py} text="PAID: 744B" p={b} bg="#2c8c86" />
    </Frame>
  );
};

/** Lantai pabrik: sembilan rangka setengah jadi (C28); sisa uang menunggu di depan palang. */
const S12Progress: React.FC = () => {
  const { t, word, dur } = useShot();
  const tPr = tw(word("progress"), 0.9), D = Math.max(dur, 6);
  const cam = drift({ x: 960, y: 540, z: mix(1.08, 1.0, seg(t, 0, 2, io)) }, t);
  const adv = seg(t, tPr - 0.3, D - 0.3);
  const p = (i: number) => [2.1, 1.6, 1.9, 1.2, 1.5, 0.8, 1.0, 0.5, 0.7][i] + seg(adv, i / 11, i / 11 + 0.22, io) * 0.9;
  const lab = useLabel("PAY ON PROGRESS");
  return (
    <Frame vignette={0.38}>
      <Ground t={t} cam={cam} dusk />
      <Layer cam={cam} d={0.6}><g transform="translate(1190 418) scale(1.15)"><Factory x={0} base={0} t={t} /></g>{[90, 360, 1860].map((x, i) => <Tree key={x} x={x} base={430} s={0.8} seed={i + 80} t={t} />)}</Layer>
      <Layer cam={cam} d={1}>
        <path d="M470 418H1860L2060 862H380Z" fill="#c79a9a" /><path d="M380 862H2060V900H380Z" fill="#6a4264" /><path d="M470 418H1860" stroke="#ffe0c0" strokeWidth={6} />
        {/* derek gantung kuning */}
        <path d="M500 450V252M1840 450V252" stroke="#463b72" strokeWidth={18} /><Shade d={rr(486, 236, 1368, 30, 12)} tones={["#8a5410", "#c9861c", "#ffb532", "#ffe08a"]} L={L} s={[2, 7, 4]} />
        {(() => { const x = 760 + Math.sin(t * 0.6) * 300 + 300; return <g><path d={`M${x} 266V340`} stroke="#2c2456" strokeWidth={5} /><path d={rr(x - 22, 262, 44, 20, 6)} fill="#2c2456" /><path d={`M${x - 14} 340q14 22 28 0`} stroke="#2c2456" strokeWidth={7} fill="none" /></g>; })()}
        {[0, 1, 2].map((row) => { const y = [506, 640, 808][row]; return <g key={row}><path d={`M${505 - row * 30} ${y + 8}H${1850 + row * 40}`} stroke="#8a5a6a" strokeWidth={22 + row * 5} /><path d={`M${505 - row * 30} ${y + 8}H${1850 + row * 40}`} stroke="#ead3ab" strokeWidth={14 + row * 4} strokeDasharray="9 17" /><path d={`M${505 - row * 30} ${y + 8}H${1850 + row * 40}`} stroke="#fff2d8" strokeWidth={4} /></g>; })}
        {Array.from({ length: 9 }, (_, i) => { const row = Math.floor(i / 3), col = i % 3, s = [1.12, 1.34, 1.6][row], x = 1190 + (col - 1) * [370, 425, 495][row], y = [506, 640, 808][row]; return <g key={i}><Frame3 x={x} y={y} s={s} p={Math.min(3, p(i))} /><g transform={`translate(${x + 146 * s} ${y}) scale(${s * 0.8})`}><path d="M0 4V-58h-16" stroke="#463b72" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-18} cy={-58} r={7} fill="#fff0a8" opacity={p(i) < 3 ? 0.45 + 0.55 * Math.abs(Math.sin(t * 7 + i * 2)) : 0.3} /></g></g>; })}
        {/* percikan las */}
        {[[1000, 450], [1600, 720]].map(([x, y], i) => { const k = (t * 2.4 + i * 0.5) % 1; return <g key={i} opacity={1 - k} transform={`translate(${x} ${y}) scale(${0.5 + k})`}>{[0, 60, 120, 200, 290].map((a) => <path key={a} d="M10 0H34" stroke="#fff0a8" strokeWidth={5} strokeLinecap="round" transform={`rotate(${a + i * 31})`} />)}</g>; })}
        {/* palang dan sisa uang yang menunggu */}
        <path d="M-60 750H520" stroke="#4a3458" strokeWidth={30} /><path d="M-60 744H520" stroke="#fff2d8" strokeWidth={5} />
        <Cart x={175} y={742} s={1.35} t={0} load={3} />
        <Gate x={360} y={680} open={0.05 + 0.4 * adv + Math.sin(t * 5) * 0.012} t={t} />
        {[0, 1, 2].map((i) => { const k = seg(adv, 0.12 + i * 0.3, 0.3 + i * 0.3, io); if (k <= 0 || k >= 1) return null; return <g key={i}><Glow x={mix(220, 640, k)} y={mix(600, 720, k) - Math.sin(Math.PI * k) * 170} r={110} color="#ffd24a" t={t} /><Coin x={mix(220, 640, k)} y={mix(600, 720, k) - Math.sin(Math.PI * k) * 170} r={50} /></g>; })}
      </Layer>
      <Layer cam={cam} d={1.2}><FgFence t={t + 4} /></Layer>
      <Pill x={420} y={180} text="PAY ON PROGRESS" p={lab} bg="#2c8c86" />
    </Frame>
  );
};

const S12Terms: React.FC = () => {
  const { t, word } = useShot();
  const tT = tw(word("terms"), 0.8);
  const cam = drift({ x: 960, y: 540, z: mix(1.0, 1.1, seg(t, 0, 4, Easing.inOut(Easing.sin))) }, t);
  const drop = seg(t, 0.05, 0.6, Easing.out(Easing.back(1.4)));
  const swing = Math.sin(t * 2.6) * 7 * Math.exp(-t * 0.35);
  const lab = useLabel("TERMS NOT SOURCED");
  return (
    <Frame vignette={0.45}>
      <Ground t={t} cam={cam} dusk />
      <Layer cam={cam} d={0.55} blur={3}><g transform="translate(1520 520)"><Factory x={0} base={0} t={t} /></g><g transform="translate(250 520)"><Depot x={0} base={0} t={t} /></g></Layer>
      <Layer cam={cam} d={1}>
        <path d="M-300 800H2200" stroke="#6d3f6a" strokeWidth={66} /><path d="M-300 788H2200" stroke="#ead3ab" strokeWidth={46} /><path d="M-300 788H2200" stroke="#7a4c4c" strokeWidth={36} strokeDasharray="10 20" />{[776, 800].map((y) => <path key={y} d={`M-300 ${y}H2200`} stroke="#fff2d8" strokeWidth={6} />)}
        <Cart x={430} y={786} s={1.7} t={0} />
        <g transform="translate(820 745) scale(2.35)"><Gate x={0} y={0} open={0.45} t={t} /></g>
        {/* kait pada tiang, map tertutup bergantung */}
        <path d="M850 372H1150Q1172 372 1172 394V404" stroke="#4a3458" strokeWidth={17} fill="none" strokeLinecap="round" />
        <g transform={`translate(0 ${mix(-520, 0, drop)})`}><TermsFolder x={1172} y={412} s={1.45} rot={swing * (t > tT ? 1 : 0.5)} /></g>
        <g transform="translate(1640 850)"><ellipse cx={0} cy={4} rx={84} ry={13} fill="#2c1a4a" opacity={0.45} /><Enggang x={0} y={0} s={0.5} t={t} expr="neutral" /></g>
      </Layer>
      <Layer cam={cam} d={1.25}><FgFence t={t + 6} /></Layer>
      <Pill x={500} y={230} text="TERMS NOT SOURCED" p={lab} bg="#463b72" />
    </Frame>
  );
};

/* ---------------------------------- s13 ---------------------------------- */
/** Koin perumpamaan: tepi garis putus berputar (tidak literal). */
const StandIn: React.FC<{ x: number; y: number; r: number; t: number }> = ({ x, y, r, t }) => (
  <g>
    <ellipse cx={x + 8} cy={y + r + 10} rx={r * 0.9} ry={r * 0.16} fill="#2c1a4a" opacity={0.4} />
    <Glow x={x} y={y} r={r * 2.3} color="#ffd24a" t={t} />
    <Coin x={x} y={y} r={r} />
    <circle cx={x} cy={y} r={r * 1.3} fill="none" stroke="#2c2456" strokeWidth={r * 0.1} strokeDasharray={`${r * 0.28} ${r * 0.2}`} strokeLinecap="round" transform={`rotate(${t * 24} ${x} ${y})`} />
  </g>
);

const Vendor: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(${1800 + Math.sin(t * 0.7) * 6} 1030)`}>
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-420 + i * 74} 76v-92`} stroke="#4a2c52" strokeWidth={17} strokeLinecap="round" />)}<path d="M-440 8H200" stroke="#6a4264" strokeWidth={13} />
    <g transform="translate(-170 -6)"><path d="M-30 70V-30Q-30 -66 0 -66Q30 -66 30 -30V70Z" fill="#6a5e98" /><circle cy={-92} r={27} fill="#a8694c" /><path d="M-34 -98Q-26 -134 4 -126Q34 -122 32 -98Z" fill="#ff9f43" /></g>
    <path d={rr(-110, -90, 220, 110, 22)} fill="#2c8c86" /><path d="M-130 -90Q0 -200 130 -90Z" fill="#ff9f43" /><path d="M0 -140V-92" stroke="#3b1f5e" strokeWidth={10} />
    {[-64, 64].map((a) => <circle key={a} cx={a} cy={34} r={30} fill="#3b1f5e" />)}
  </g>
);

const S13Grow: React.FC = () => {
  const { t, word, dur } = useShot();
  const tC = tw(word("coin"), 0.5), D = Math.max(dur, 5);
  const cam = drift(camMix({ x: 1100, y: 540, z: 0.72 }, { x: 560, y: 565, z: 1.25 }, seg(t, tC - 0.2, tC + 1.8, io)), t);
  const g = seg(t, tC - 0.1, tC + 0.55, Easing.out(Easing.back(1.7)));
  const [x, y] = bez(FEED.state, 0.1 * seg(t, D * 0.6, D, Easing.in(Easing.quad)));
  return (
    <Frame vignette={0.36}>
      <Ground t={t} cam={cam} />
      <Layer cam={cam} d={1}><MoneyWorld t={t} /><StandIn x={x} y={y - mix(24, 88, g)} r={mix(22, 70, g)} t={t} /></Layer>
      <Layer cam={cam} d={1.35}><Vendor t={t} /><g filter="url(#r3b6)"><Tree x={-40} base={1200} s={2} seed={91} t={t} /></g></Layer>
    </Frame>
  );
};

/** Komponen (roda, panel, jendela) yang menyatu menjadi kereta: metafora "uang menjadi komponen". */
const Parts: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) => (
  <g>
    {[[-150, -190, 0], [10, -250, 1], [170, -180, 2], [-80, -100, 1], [110, -90, 0]].map(([dx, dy, kind], i) => {
      const px = x + dx * (1 - k), py = y - 50 + (dy + 50) * (1 - k) + Math.sin(t * 5 + i) * 6 * (1 - k);
      return <g key={i} transform={`translate(${px} ${py}) rotate(${(1 - k) * (i % 2 ? 24 : -20) + Math.sin(t * 3 + i) * 5 * (1 - k)})`}>
        {kind === 0 && <g><circle r={30} fill="#2c2456" /><circle r={19} fill="#cfd6df" /><circle r={7} fill="#5b6280" /></g>}
        {kind === 1 && <g><path d={rr(-48, -30, 96, 60, 12)} fill="#cfd6df" /><path d="M-48 6h96v12h-96Z" fill="#dc4430" /></g>}
        {kind === 2 && <g><path d={rr(-30, -34, 60, 68, 14)} fill="#fff6dc" /><path d={rr(-20, -24, 40, 48, 8)} fill="#2a3566" /><path d="M-14 12L8 -18" stroke="#9aa6dc" strokeWidth={7} strokeLinecap="round" /></g>}
      </g>;
    })}
  </g>
);

const S13Ride: React.FC = () => {
  const { t, word, dur } = useShot();
  const tOp = tw(word("operator"), 2.4), tFa = tw(word("factory"), 4.4), tPa = tw(word("parts"), 5.6), tTr = tw(word("train"), 7.2), tSt = tw(word("station"), 9), D = Math.max(dur, 10);
  // satu perjalanan tanpa potongan: x koin/kereta dikunci ke kata
  const first = bez(FEED.state, mix(0.1, 1, seg(t, 0.1, tOp - 0.7, Easing.inOut(Easing.sin))));
  const xTrunk = t < tOp - 0.7 ? first[0] : t < tFa - 0.5 ? mix(WESEL[0], 1170, seg(t, tOp - 0.7, tOp + 0.2, io)) : t < tPa ? mix(1170, 1880, seg(t, tFa - 0.5, tPa - 0.2, io)) : mix(1880, 2280, seg(t, tPa, tTr + 0.2, io));
  const y = t < tOp - 0.7 ? first[1] : TRUNK_Y;
  const burst = seg(t, tPa - 0.35, tPa + 0.1, io), join = seg(t, tPa + 0.5, tTr, io);
  const train = seg(t, tTr - 0.15, tTr + 0.1), tx = mix(2280, 2670, seg(t, tTr + 0.2, Math.min(D - 0.15, tSt + 0.4), io));
  const fx = train >= 1 ? tx : xTrunk;
  const cam = drift({ x: Math.max(560, Math.min(2560, fx + 80)), y: mix(565, 540, seg(t, tOp - 1, tOp, io)), z: mix(1.25, 1.1, seg(t, 0, tOp, io)) }, t);
  const a = useLabel("OPERATOR"), b = useLabel("FACTORY");
  const [ox, oy] = toScreen(cam, 1170, 310), [qx, qy] = toScreen(cam, 1900, 215);
  return (
    <Frame vignette={0.36}>
      <Ground t={t} cam={cam} />
      <Layer cam={cam} d={1}>
        <MoneyWorld t={t} gate={seg(t, tFa - 0.7, tFa - 0.2, io)} />
        {burst < 1 && <g opacity={1 - burst}><StandIn x={xTrunk} y={y - 74} r={mix(70, 54, seg(t, 0, tOp))} t={t} /></g>}
        {burst > 0 && train < 1 && <g opacity={burst * (1 - train)}><Glow x={xTrunk} y={560} r={230} color="#fff0b0" t={t} /><Parts x={xTrunk} y={TRUNK_Y} k={join} t={t} /></g>}
        {train > 0 && <g opacity={train}><Consist x={tx} y={TRUNK_Y - 4} s={1.25} /></g>}
      </Layer>
      <Layer cam={cam} d={1.35}><Vendor t={t + 2} /></Layer>
      <Pill x={Math.max(230, ox)} y={Math.max(140, oy)} text="OPERATOR" p={a * (1 - seg(t, tFa + 0.6, tFa + 1))} bg="#a8473c" />
      <Pill x={qx} y={Math.max(140, qy)} text="FACTORY" p={b} bg="#463b72" />
    </Frame>
  );
};

const S13Ask: React.FC = () => {
  const { t, word } = useShot();
  const tE = tw(word("handover"), 0.5);
  const cam = drift(camMix({ x: 2560, y: 540, z: 1.1 }, { x: 1505, y: 520, z: 0.62 }, seg(t, 0, 1.5, io)), t);
  const m = (i: number) => seg(t, tE + 0.15 + i * 0.28, tE + 0.45 + i * 0.28, Easing.out(Easing.back(1.8)));
  return (
    <Frame vignette={0.36}>
      <Ground t={t} cam={cam} />
      <Layer cam={cam} d={1}>
        <MoneyWorld t={t} />
        <Consist x={mix(2670, 2420, seg(t, 0, 1.5, io))} y={TRUNK_Y - 4} s={1.25} />
        {/* tiga perpindahan tangan: sumber ke operator, operator ke pabrik, pabrik ke penumpang */}
        {[WESEL[0], 1555, 2310].map((x, i) => <g key={x}><path d={`M${x} ${TRUNK_Y - 30}V${330}`} stroke="#4a3458" strokeWidth={7} strokeDasharray="6 20" strokeLinecap="round" opacity={m(i)} /><AskMark x={x} y={235} p={m(i) * 1.18} t={t} /></g>)}
        <g transform="translate(2880 622)"><ellipse cx={0} cy={4} rx={66} ry={11} fill="#2c1a4a" opacity={0.45} /><Enggang x={0} y={0} s={0.42} t={t} expr="neutral" /></g>
      </Layer>
      <Layer cam={cam} d={1.2}><g filter="url(#r3b3)"><Tree x={-250} base={1330} s={2.1} seed={141} t={t} /><Tree x={2240} base={1360} s={1.9} seed={143} t={t} /></g></Layer>
    </Frame>
  );
};

export const moneyShots = {
  s10: [shot(S10Reveal, { labels: "own", drift: false }), shot(S10Carts, { labels: "own", drift: false }), shot(S10Sum, { labels: "own", drift: false })],
  s11: [shot(S11State, { labels: "own", drift: false }), shot(S11Rest, { labels: "own", drift: false })],
  s12: [shot(S12Gate, { labels: "own", drift: false }), shot(S12Paid, { labels: "own", drift: false }), shot(S12Progress, { labels: "own", drift: false }), shot(S12Terms, { labels: "own", drift: false })],
  s13: [shot(S13Grow, { labels: "own", drift: false }), shot(S13Ride, { labels: "own", drift: false }), shot(S13Ask, { labels: "own", drift: false })],
};

// =====================================================================
//  IMAGINA SÓ: "E se você pudesse ver o que acontece depois da sua morte?" — the 2.5D world (styles/2.5d_cartoon, 16:9). Prefix tm / mt.
//  Cast (original designs, the channel's look): TUCO (messy black hair; TUCOE in PE clothes: white tee; TUCOG his spirit: the same
//  boy drawn in glowing blues), his MOTHER (mae; maep in black at the wake), his FATHER (pai), GRANDMA (vovo), BIEL (friend),
//  the DOCTOR (med, green scrubs and cap), a NURSE (enf), the TEACHER (prof), the GIRL from class (mina), townsfolk.
//  Sets: ROOM x 0 · KITCH x 40 (grandma's Sunday lunch) · STREET x 100 · CITY x 400 · SCHOOL COURT (-80, 0) · HOSPITAL ROOM (0, -120)
//  · CORRIDOR (40, -120) · CHAPEL wake (0, -180) · CEMETERY (0, -260) · TUNNEL of light (0, 300, 300, inside a black box)
//  · HEAVEN (0, 200, -300: clouds, stairs, golden gate)
// =====================================================================
//    · SQUARE fair (0, 60) · HIGHWAY z -200 with the gas station at x 0 and the trucks · FARM (600, -260)
// =====================================================================
const TM: { st?: ReturnType<typeof CT.stage>; earth?: THREE.Mesh; moon?: THREE.Mesh; jup?: THREE.Mesh; sun?: THREE.Mesh; star?: THREE.Mesh; starGlow?: THREE.Sprite;
  iss?: THREE.Group; mtn?: THREE.Group; mtower?: THREE.Mesh; fan?: THREE.Group; chair?: THREE.Group; cars?: THREE.Group[]; ships?: THREE.Group[]; cube?: THREE.Group; ball?: THREE.Mesh; truckJets?: THREE.Mesh[]; ring?: THREE.Mesh; ring2?: THREE.Mesh;
  goods?: THREE.Group; goodsHalf?: THREE.Group; boxes?: THREE.Group; glass?: THREE.Group; window?: THREE.Mesh; bus?: THREE.Group; army?: THREE.Group; smoke?: THREE.Group } = {};
const STU: tm_V3 = [700, 0, 400], TM_ROOM: tm_V3 = [0, 0, 0], TM_KIT: tm_V3 = [40, 0, 0], TM_ST: tm_V3 = [100, 0, 0], TM_CITY: tm_V3 = [400, 0, 0], TM_MINI: tm_V3 = [900, 0, 0], TM_SP: tm_V3 = [0, 0, 3000];
const MT_QUADRA: tm_V3 = [-80, 0, 0], MT_HROOM: tm_V3 = [0, 0, -120], MT_CORR: tm_V3 = [40, 0, -120], MT_CAP: tm_V3 = [0, 0, -180], MT_CEM: tm_V3 = [0, 0, -260], MT_TUN: tm_V3 = [0, 300, 300], MT_CEU: tm_V3 = [0, 200, -300];
const tmAdd = (a: tm_V3, b: tm_V3): tm_V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// ---------------------------------------------------------------- the cast: drawn in the 600 x 1000 card (soles y 975)
// thick black outline, big outlined eyes, white 4-finger gloves, chunky sleeves, baggy pants, white sneakers.
const TM_INK = '#141014', TM_HEAD = '#ecebfa';
type tmP = [number, number];
const tmRad = (d: number) => (d * Math.PI) / 180;
const tmCurve = (pts: tmP[], n = 8): tmP[] => { if (pts.length < 3) return pts; const P = [pts[0], ...pts, pts[pts.length - 1]], o: tmP[] = [];
  for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t, f = (j: 0 | 1) => 0.5 * (2 * P[i][j] + (-P[i - 1][j] + P[i + 1][j]) * t + (2 * P[i - 1][j] - 5 * P[i][j] + 4 * P[i + 1][j] - P[i + 2][j]) * t2 + (-P[i - 1][j] + 3 * P[i][j] - 3 * P[i + 1][j] + P[i + 2][j]) * t3); o.push([f(0), f(1)]); }
  o.push(pts[pts.length - 1]); return o; };
const tmPath = (g: CanvasRenderingContext2D, pts: tmP[], close = true) => { const P = tmCurve(close ? [...pts, pts[0], pts[1]] : pts); g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
function tmShape(g: CanvasRenderingContext2D, pts: tmP[], base: string, shade: string, ol = 11) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  tmPath(g, pts); const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0.45, base); gr.addColorStop(1, shade); g.fillStyle = gr; g.fill();
  if (ol) { g.lineWidth = ol; g.strokeStyle = TM_INK; g.lineJoin = 'round'; g.stroke(); } }
const tmLn = (g: CanvasRenderingContext2D, pts: tmP[], w: number, col = TM_INK) => { tmPath(g, pts, false); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); };
const tmDark = (hex: string, k = 0.62) => { const n = parseInt(hex.slice(1, 7), 16); const c = (v: number) => Math.round(v * k).toString(16).padStart(2, '0'); return '#' + c(n >> 16) + c((n >> 8) & 255) + c(n & 255); };
function tmGlove(g: CanvasRenderingContext2D, x: number, y: number, ang: number, s = 1) {
  const c = Math.cos(ang), sn = Math.sin(ang), T = (u: number, v: number): tmP => [x + (u * c - v * sn) * s, y + (u * sn + v * c) * s];
  for (const [v, L] of [[-24, 52], [-8, 60], [8, 58], [24, 48]]) { tmLn(g, [T(8, v), T(L, v)], 24); tmLn(g, [T(8, v), T(L, v)], 13, '#fbfbfd'); }
  tmLn(g, [T(-6, -30), T(22, -50)], 24); tmLn(g, [T(-6, -30), T(22, -50)], 13, '#fbfbfd');
  tmShape(g, [T(-30, -30), T(14, -34), T(24, 0), T(14, 34), T(-30, 30), T(-40, 0)], '#ffffff', '#d8d8e2', 9); }
// pose: e = eyes (dot wide closed half angry glow), m = mouth (smile flat open grin wavy o), a = [left, right] arm angles
// in degrees from straight down (90 = sideways, 170 = up), w = walk phase (radians), t = head tilt (degrees)
interface TmPose { e?: string; m?: string; a?: [number, number]; w?: number; t?: number }
interface TmLook { top: string; top2?: string; pants?: string; shoes?: string; hair: string; hairC?: string; hat?: string; dress?: string; glasses?: boolean; stache?: string; hood?: boolean; mask?: boolean; tired?: boolean; pack?: boolean; torn?: boolean; tee?: boolean; ghost?: boolean; apron?: string; cross?: boolean }
const TM_LOOK: Record<string, TmLook> = {
  tuco: { top: '#e0342c', top2: '#fbfbfd', pants: '#26305a', shoes: '#ffffff', hair: 'messy', hairC: '#18141a' },
  tucor: { top: '#8a6440', pants: '#3a3a46', shoes: '#9a9aa4', hair: 'messy', hairC: '#18141a', tired: true, pack: true, torn: true },
  tucom: { top: '#26242c', top2: '#8a8a94', pants: '#2a2a32', shoes: '#5a5a64', hair: 'messy', hairC: '#18141a', hood: true, mask: true, tired: true, pack: true },
  tucoe: { top: '#f4f4f8', pants: '#26305a', shoes: '#ffffff', hair: 'messy', hairC: '#18141a', tee: true },
  tucog: { top: '#9ad8ff', pants: '#6aa8e0', shoes: '#cfefff', hair: 'messy', hairC: '#2a4a7a', tee: true, ghost: true },
  maep: { top: '#2a2a30', pants: '#2a2a30', shoes: '#1c1410', hair: 'bun', hairC: '#3a2216', dress: '#2a2a30' },
  pai: { top: '#34343c', pants: '#26262e', shoes: '#1c1410', hair: 'short', hairC: '#1e1610', stache: '#1e1610' },
  med: { top: '#5aa898', pants: '#5aa898', shoes: '#f4f4f8', hair: 'short', hairC: '#2a1a12', hat: '#5aa898', glasses: true },
  prof: { top: '#8a6a4a', top2: '#f4f0e8', pants: '#3a3a44', shoes: '#1c1410', hair: 'short', hairC: '#9a9aa4', glasses: true },
  mina: { top: '#d85a8a', pants: '#2a2a3a', shoes: '#ffffff', hair: 'long', hairC: '#2a1a12' },
  cida: { top: '#e8a24a', pants: '#e8a24a', shoes: '#3a2a1a', hair: 'bun', hairC: '#6a4a2a', dress: '#c8823a', apron: '#fbf7ee' },
  enf: { top: '#eef2f6', pants: '#eef2f6', shoes: '#ffffff', hair: 'bun', hairC: '#2a1a12', cross: true },
  sold: { top: '#4f5e3a', pants: '#4f5e3a', shoes: '#1c1410', hair: 'helmet', hairC: '#3e4a2c' },
  cara1: { top: '#2e2c34', top2: '#5a5a64', pants: '#22222a', shoes: '#4a4a52', hair: 'short', hairC: '#18141a', hood: true },
  cara2: { top: '#4a3a2e', pants: '#2a2a32', shoes: '#3a3a42', hair: 'short', hairC: '#3a2216', hat: '#2a2a30' },
  mot: { top: '#3a6a9a', top2: '#e8eef4', pants: '#2a2a3a', shoes: '#1c1410', hair: 'short', hairC: '#2a1a12', hat: '#2a4a7a', stache: '#2a1a12' },
  p1: { top: '#3aa05a', pants: '#3a3a4a', shoes: '#ffffff', hair: 'short', hairC: '#3a2216' },
  p2: { top: '#f6c744', pants: '#5a4a3a', shoes: '#3a2a1a', hair: 'long', hairC: '#2a1a12' },
  p3: { top: '#5a8ad8', pants: '#2a2a3a', shoes: '#ffffff', hair: 'short', hairC: '#9a9aa4', glasses: true },
  p4: { top: '#d85a8a', pants: '#3a3a4a', shoes: '#ffffff', hair: 'bun', hairC: '#3a2216' },
  p5: { top: '#8a5ac8', pants: '#26305a', shoes: '#ffffff', hair: 'short', hairC: '#18141a', hat: '#e0302a' },
  p6: { top: '#e8e4dc', top2: '#3a6a9a', pants: '#4a4a5a', shoes: '#3a2a1a', hair: 'long', hairC: '#8a5a2a' },
  vovo: { top: '#8a5ac8', top2: '#6a3aa8', pants: '#7a5a40', shoes: '#5a3a22', hair: 'bun', hairC: '#c8c8d0', dress: '#7a5a40', glasses: true },
  mae: { top: '#c84a8a', pants: '#c84a8a', shoes: '#3a2a1a', hair: 'bun', hairC: '#3a2216', dress: '#c84a8a' },
  biel: { top: '#f29a4a', pants: '#3a3a4a', shoes: '#ffffff', hair: 'short', hairC: '#5a3a20', hat: '#2f6ad0' },
  rep: { top: '#3a6ad8', pants: '#2a2a3a', shoes: '#1c1410', hair: 'long', hairC: '#6a3a20' },
  ger: { top: '#f4f2ee', top2: '#2a3a5a', pants: '#2a3a5a', shoes: '#1c1410', hair: 'short', hairC: '#9a9aa4', glasses: true },
  tio: { top: '#e8c86a', pants: '#4a4a5a', shoes: '#3a2a1a', hair: 'short', hairC: '#3a2216', stache: '#3a2216' },
};
function tmDraw(k: string, P: TmPose = {}) {
  const L = TM_LOOK[k], e = P.e ?? 'dot', m = P.m ?? 'smile', a = P.a ?? [8, 8], w = P.w ?? 0, tilt = P.t ?? 0;
  const key = `tk-${k}-${e}-${m}-${Math.round(a[0] / 5)}-${Math.round(a[1] / 5)}-${Math.round(Math.sin(w) * 6)}-${Math.round(tilt)}`;
  return { key, draw: (p: any, light: number) => { const g: CanvasRenderingContext2D = p.g; g.save();
    if (p.rot) { const r = p.rot; g.translate(r[1] + (r[3] ?? 0), r[2] + (r[4] ?? 0)); g.rotate(r[0]); g.translate(-r[1], -r[2]); }
    const ws = Math.sin(w), top = L.top, topS = tmDark(top);
    // legs: baggy pants (or bare legs under a dress) + sneakers
    for (const [lx, d] of [[255, -1], [345, 1]] as [number, number][]) {
      const sw = ws * 34 * d, fx = lx + sw + d * 6, fy = 930 - Math.max(0, -ws * d) * 22, kx = (lx + fx) / 2 + d * 6;
      const col = L.dress ? TM_HEAD : (L.pants ?? '#26305a'), wid = L.dress ? 34 : 70;
      tmLn(g, [[lx, 680], [kx, 810], [fx, fy]], wid + 20); tmLn(g, [[lx, 680], [kx, 810], [fx, fy]], wid, col);
      const sx = fx + d * 14, sh: tmP[] = [[sx - 54, fy + 20], [sx - 46, fy - 16], [sx + 18, fy - 22], [sx + 60, fy + 10], [sx + 58, fy + 38], [sx - 54, fy + 40]];
      tmShape(g, sh, L.shoes ?? '#ffffff', tmDark(L.shoes ?? '#ffffff', 0.8), 10); tmLn(g, [[sx - 52, fy + 28], [sx + 58, fy + 28]], 6, '#9a9aa8');
    }
    // body
    const body: tmP[] = [[205, 415], [300, 398], [395, 415], [432, 540], [424, 696], [300, 710], [176, 696], [168, 540]];
    tmShape(g, body, top, topS, 12);
    if (L.dress) { const sk: tmP[] = [[178, 640], [422, 640], [470, 790], [130, 790]]; tmShape(g, sk, L.dress, tmDark(L.dress), 11); }
    if (k.startsWith('tuco') && !L.torn && !L.tee) { tmPath(g, [[222, 600], [378, 600], [400, 676], [200, 676]]); g.fillStyle = tmDark(top, 0.85); g.fill(); g.lineWidth = 8; g.strokeStyle = TM_INK; g.stroke();
      tmShape(g, [[210, 428], [250, 386], [300, 380], [350, 386], [390, 428], [300, 458]], tmDark(top, 0.85), tmDark(top, 0.6), 10);
      for (const [x0, x1] of [[278, 270], [322, 330]]) { tmLn(g, [[x0, 450], [x1, 530]], 15); tmLn(g, [[x0, 450], [x1, 530]], 8, L.top2!); g.fillStyle = L.top2!; g.strokeStyle = TM_INK; g.lineWidth = 6; g.beginPath(); g.ellipse(x1, 542, 8, 13, 0, 0, 7); g.fill(); g.stroke(); } }
    else if (k === 'ger') { tmShape(g, [[262, 404], [338, 404], [318, 600], [282, 600]], L.top2!, tmDark(L.top2!), 8); tmShape(g, [[300, 420], [314, 440], [300, 520], [286, 440]], '#c83a3a', '#8a2020', 6); }
    else if (k === 'rep') { tmShape(g, [[262, 404], [338, 404], [300, 500]], '#fbfbfd', '#d8d8e2', 8); }
    else if (L.top2) tmLn(g, [[300, 420], [300, 690]], 14, L.top2);
    // extras: torn shirt (holes, dirt), backpack straps, apron, nurse cross
    if (L.torn) { for (const [x, y, s] of [[236, 560, 1], [372, 640, 0.8], [330, 470, 0.6]] as [number, number, number][]) tmShape(g, [[x - 20 * s, y - 12 * s], [x - 4 * s, y - 22 * s], [x + 6 * s, y - 8 * s], [x + 22 * s, y - 16 * s], [x + 16 * s, y + 14 * s], [x - 10 * s, y + 18 * s]], '#e8e2d8', '#c8c0b4', 6);
      g.globalAlpha = 0.25; g.fillStyle = '#3a2a1a'; for (const [x, y, r] of [[200, 640, 30], [400, 520, 22], [300, 690, 26]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.6, 0.4, 0, 7); g.fill(); } g.globalAlpha = 1; }
    if (L.pack) for (const [x0, x1] of [[238, 226], [362, 374]]) { tmLn(g, [[x0, 408], [x1, 650]], 34); tmLn(g, [[x0, 408], [x1, 650]], 22, '#5a3a22'); }
    if (L.apron) tmShape(g, [[220, 470], [380, 470], [400, 760], [200, 760]], L.apron, '#d8d2c4', 9);
    if (L.cross) { tmShape(g, [[290, 470], [310, 470], [310, 500], [340, 500], [340, 520], [310, 520], [310, 550], [290, 550], [290, 520], [260, 520], [260, 500], [290, 500]], '#e0302a', '#b8201a', 5); }
    // arms: chunky sleeves from the shoulders, gloves at the ends
    for (const [sx, ang, d] of [[214, a[0], -1], [386, a[1], 1]] as [number, number, number][]) {
      const r = tmRad(ang), hx = sx + d * Math.sin(r) * 140, hy = 450 + Math.cos(r) * 150, mx = (sx + hx) / 2 + d * 10 * Math.cos(r), my = (450 + hy) / 2;
      tmLn(g, [[sx, 450], [mx, my], [hx, hy]], 98); tmLn(g, [[sx, 450], [mx, my], [hx, hy]], 76, top);
      const ga = Math.atan2(hy - my, hx - mx); tmGlove(g, hx + Math.cos(ga) * 19, hy + Math.sin(ga) * 19, ga, 0.85);
    }
    if (k === 'vovo') { const r = tmRad(a[1]), hx = 386 + Math.sin(r) * 140, hy = 450 + Math.cos(r) * 150; tmLn(g, [[hx + 6, hy + 10], [hx + 40, 975]], 26); tmLn(g, [[hx + 6, hy + 10], [hx + 40, 975]], 14, '#8a5a30'); tmLn(g, [[hx - 20, hy + 2], [hx + 10, hy - 8], [hx + 14, hy + 16]], 14, '#8a5a30'); }
    // head
    const R = 150, HX = 300 + Math.sin(tmRad(tilt)) * 26, HY = 238;
    if (L.hair === 'long') tmShape(g, [[HX - 162, HY - 30], [HX - 176, HY + 210], [HX + 176, HY + 210], [HX + 162, HY - 30], [HX, HY - 170]], L.hairC!, tmDark(L.hairC!), 10);
    if (L.hair === 'bun') { g.beginPath(); g.arc(HX, HY - R - 30, 56, 0, 7); g.fillStyle = L.hairC!; g.fill(); g.lineWidth = 10; g.strokeStyle = TM_INK; g.stroke(); }
    if (L.hood) { g.beginPath(); g.arc(HX, HY - 6, R + 36, 0, Math.PI * 2); g.fillStyle = L.top; g.fill(); g.lineWidth = 12; g.strokeStyle = TM_INK; g.stroke(); }
    g.beginPath(); g.arc(HX, HY, R, 0, Math.PI * 2); const hg = g.createRadialGradient(HX - 55, HY - 62, 16, HX, HY, R); if (L.ghost) { hg.addColorStop(0, '#f0faff'); hg.addColorStop(0.7, '#bfe6ff'); hg.addColorStop(1, '#6aa8e0'); } else { hg.addColorStop(0, '#ffffff'); hg.addColorStop(0.7, '#f3f2f7'); hg.addColorStop(1, '#c9c8d6'); } g.fillStyle = hg; g.fill(); g.lineWidth = 12; g.strokeStyle = TM_INK; g.stroke();
    // hair / hats
    const hc = L.hairC ?? '#18141a';
    if (L.hair === 'messy') { const ms: tmP[] = [[-150, 10], [-162, -40], [-182, -58], [-152, -92], [-174, -142], [-112, -150], [-124, -200], [-62, -170], [-34, -216], [8, -172], [62, -210], [80, -162], [146, -182], [130, -122], [178, -104], [150, -52], [162, -8], [140, -6], [118, -58], [96, -32], [70, -80], [42, -44], [12, -84], [-18, -46], [-50, -86], [-80, -42], [-106, -82], [-126, -30]];
      g.beginPath(); ms.forEach(([x, y], i) => (i ? g.lineTo(HX + x, HY + y) : g.moveTo(HX + x, HY + y))); g.closePath(); g.fillStyle = hc; g.fill(); g.lineWidth = 8; g.strokeStyle = TM_INK; g.lineJoin = 'round'; g.stroke();
      g.strokeStyle = '#3a3440'; g.lineWidth = 5; for (const [x0, y0, x1, y1] of [[-90, -120, -60, -150], [-10, -130, 10, -170], [60, -120, 90, -160], [-120, -60, -100, -100]]) { g.beginPath(); g.moveTo(HX + x0, HY + y0); g.lineTo(HX + x1, HY + y1); g.stroke(); } }
    else if (L.hair === 'helmet') { tmShape(g, [[HX - 160, HY - 10], [HX - 150, HY - 110], [HX - 80, HY - 172], [HX, HY - 184], [HX + 80, HY - 172], [HX + 150, HY - 110], [HX + 160, HY - 10], [HX + 120, HY - 40], [HX, HY - 60], [HX - 120, HY - 40]], hc, tmDark(hc), 10);
      tmLn(g, [[HX - 150, HY - 30], [HX + 150, HY - 30]], 14, tmDark(hc, 0.5)); }
    else if (L.hair === 'spiky') { const sp: tmP[] = [[-108, -100], [-136, -150], [-78, -134], [-72, -196], [-26, -150], [4, -212], [32, -150], [86, -190], [80, -130], [140, -144], [106, -94], [36, -126], [-36, -124]];
      g.beginPath(); sp.forEach(([x, y], i) => (i ? g.lineTo(HX + x, HY + y) : g.moveTo(HX + x, HY + y))); g.closePath(); g.fillStyle = hc; g.fill(); g.lineWidth = 8; g.strokeStyle = TM_INK; g.lineJoin = 'round'; g.stroke(); }
    else if (L.hair !== 'none') { const cap: tmP[] = [[HX - 148, HY - 20], [HX - 120, HY - 110], [HX, HY - 156], [HX + 120, HY - 110], [HX + 148, HY - 20], [HX + 90, HY - 74], [HX, HY - 90], [HX - 90, HY - 74]]; tmShape(g, cap, L.hat ?? hc, tmDark(L.hat ?? hc), 9);
      if (L.hat) tmShape(g, [[HX + 40, HY - 74], [HX + 196, HY - 66], [HX + 180, HY - 40], [HX + 40, HY - 46]], L.hat, tmDark(L.hat), 9); }
    if (L.hood) { tmShape(g, [[HX - 186, HY + 40], [HX - 176, HY - 120], [HX - 100, HY - 196], [HX, HY - 212], [HX + 100, HY - 196], [HX + 176, HY - 120], [HX + 186, HY + 40], [HX + 150, HY + 30], [HX + 136, HY - 70], [HX + 70, HY - 120], [HX, HY - 128], [HX - 70, HY - 120], [HX - 136, HY - 70], [HX - 150, HY + 30]], L.top, tmDark(L.top), 10); }
    // eyes
    const ey = HY + 4;
    for (const [ex, d] of [[-52, -1], [56, 1]] as [number, number][]) { const cx = HX + ex;
      if (e === 'closed') { tmLn(g, [[cx - 36, ey + 6], [cx, ey - 10], [cx + 36, ey + 6]], 10); continue; }
      const big = e === 'wide' ? 1.12 : 1; g.beginPath(); g.ellipse(cx, ey, 44 * big, 54 * big, 0, 0, 7); g.fillStyle = e === 'glow' ? '#ffe27a' : '#ffffff'; g.fill(); g.lineWidth = 8; g.strokeStyle = TM_INK; g.stroke();
      const pr = e === 'wide' ? 13 : 18; g.beginPath(); g.ellipse(cx + 4, ey + (e === 'half' ? 14 : 4), pr, pr * 1.25, 0, 0, 7); g.fillStyle = '#111016'; g.fill();
      g.beginPath(); g.arc(cx + 9, ey - 4 + (e === 'half' ? 10 : 0), 5, 0, 7); g.fillStyle = '#ffffff'; g.fill();
      if (e === 'half') { g.save(); g.beginPath(); g.ellipse(cx, ey, 44, 54, 0, 0, 7); g.clip(); g.fillStyle = '#e8e7f0'; g.fillRect(cx - 50, ey - 60, 100, 56); g.restore(); tmLn(g, [[cx - 44, ey - 4], [cx + 44, ey - 4]], 9); }
      if (e === 'angry') tmLn(g, [[cx - d * 44, ey - 76], [cx + d * 30, ey - 50]], 11);
      else tmLn(g, [[cx - 36, ey - 72 - (e === 'wide' ? 10 : 0)], [cx, ey - 82 - (e === 'wide' ? 10 : 0)], [cx + 36, ey - 72 - (e === 'wide' ? 10 : 0)]], 10);
      if (L.glasses) { const gog = k.startsWith('tuco'); g.beginPath(); g.ellipse(cx, ey, gog ? 58 : 52, gog ? 64 : 60, 0, 0, 7); g.lineWidth = gog ? 14 : 7; g.strokeStyle = gog ? '#2f9ad8' : TM_INK; g.stroke(); if (gog) { g.fillStyle = 'rgba(120,200,255,.25)'; g.fill(); } }
    }
    if (L.glasses && k.startsWith('tuco')) { tmLn(g, [[HX - 150, ey - 6], [HX - 110, ey - 4]], 14, '#2f9ad8'); tmLn(g, [[HX + 114, ey - 4], [HX + 150, ey - 6]], 14, '#2f9ad8'); }
    {
    }
    if (L.tired) { for (const ex of [-52, 56]) { tmLn(g, [[HX + ex - 34, ey + 62], [HX + ex, ey + 74], [HX + ex + 34, ey + 62]], 6, '#8a7a96'); }
      if (!L.mask) { g.globalAlpha = 0.2; g.fillStyle = '#5a4030'; g.beginPath(); g.ellipse(HX + 92, HY + 70, 30, 18, 0.3, 0, 7); g.fill(); g.globalAlpha = 1; }
      for (const [x0, y0, x1, y1] of [[-120, 40, -84, 70], [-114, 66, -84, 42], [-126, 54, -78, 56]]) tmLn(g, [[HX + x0, HY + y0], [HX + x1, HY + y1]], 5, '#7a3a3a'); }
    if (L.mask) { g.save(); g.beginPath(); g.arc(HX, HY, R - 2, 0, Math.PI * 2); g.clip(); tmPath(g, [[HX - 170, HY + 56], [HX - 60, HY + 40], [HX + 60, HY + 40], [HX + 170, HY + 56], [HX + 170, HY + 200], [HX - 170, HY + 200]]); g.fillStyle = '#1c1a20'; g.fill(); tmLn(g, [[HX - 80, HY + 90], [HX + 70, HY + 96]], 5, '#3a3840'); tmLn(g, [[HX - 60, HY + 120], [HX + 50, HY + 126]], 5, '#3a3840'); g.restore();
      tmLn(g, [[HX - 146, HY + 58], [HX - 60, HY + 42], [HX + 60, HY + 42], [HX + 146, HY + 58]], 8); }
    if (L.stache) tmShape(g, [[HX - 50, HY + 82], [HX, HY + 66], [HX + 50, HY + 82], [HX, HY + 96]], L.stache, L.stache, 6);
    // mouth
    const my = HY + 96; if (L.mask) { g.restore(); return; }
    const open = (pts: tmP[]) => { tmPath(g, pts); g.fillStyle = '#6a1424'; g.fill(); g.save(); g.clip(); g.fillStyle = '#ee6a7a'; g.beginPath(); g.ellipse(HX + 2, my + 44, 30, 18, 0, 0, 7); g.fill(); g.restore(); tmPath(g, pts); g.lineWidth = 8; g.strokeStyle = TM_INK; g.stroke(); };
    if (m === 'smile') tmLn(g, [[HX - 36, my - 8], [HX, my + 14], [HX + 36, my - 8]], 9);
    if (m === 'flat') tmLn(g, [[HX - 26, my + 4], [HX + 26, my + 4]], 9);
    if (m === 'wavy') tmLn(g, [[HX - 38, my + 4], [HX - 24, my - 6], [HX - 10, my + 4], [HX + 4, my - 6], [HX + 18, my + 4], [HX + 32, my - 6]], 8);
    if (m === 'open') open([[HX - 38, my - 8], [HX + 40, my - 10], [HX + 30, my + 36], [HX, my + 48], [HX - 28, my + 36]]);
    if (m === 'grin') { open([[HX - 52, my - 14], [HX + 54, my - 14], [HX + 38, my + 30], [HX, my + 42], [HX - 38, my + 30]]); tmShape(g, [[HX - 46, my - 12], [HX + 48, my - 12], [HX + 44, my + 2], [HX - 42, my + 2]], '#ffffff', '#e8e8ee', 0); }
    if (m === 'o') open([[HX - 20, my - 6], [HX + 20, my - 6], [HX + 24, my + 30], [HX, my + 42], [HX - 24, my + 30]]);
    g.restore();
  } };
}
// put a character in the frame: k = cast name, h = height in metres, pose
const tmPerson = (st: ReturnType<typeof CT.stage>, id: number, k: string, at: tm_V3, h: number, P: TmPose = {}, shadow = true) => {
  const tt = (st as any).t ?? 0, e = P.e ?? 'dot', blink = (e === 'dot' || e === 'wide') && ((tt + id * 0.77) % 3.3) < 0.13;
  const Q: TmPose = { ...P, e: blink ? 'closed' : e, t: (P.t ?? 0) + Math.round(Math.sin(tt * 1.7 + id) * 3), a: P.a ? [P.a[0] + Math.round(Math.sin(tt * 2 + id) * 3), P.a[1] - Math.round(Math.sin(tt * 2 + id) * 3)] : [8 + Math.round(Math.sin(tt * 2 + id) * 3), 8 - Math.round(Math.sin(tt * 2 + id) * 3)] };
  st.person({ id, who: tmDraw(k, Q), at, scale: h / 1.97, shadow, blink: false } as any);
};

// ---------------------------------------------------------------- textures and small builders
const tmTex = (key: string, w: number, h: number, fn: (g: CanvasRenderingContext2D, r: () => number) => void) => CT.paint.ctex(key, w, h, fn);
const tmWin = (base: string) => tmTex('tm-win-' + base, 256, 256, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x * 7 + y * 3) % 5 === 0 ? '#ffe9a8' : '#5c7aa0'; g.fillRect(20 + x * 60, 20 + y * 60, 34, 40); }
});
const tmBox = (b: ReturnType<typeof CT.batch>, key: string, col: string | THREE.Texture, min: tm_V3, max: tm_V3, tile = 0) =>
  CT.box(b, typeof col === 'string' ? CT.mat(key, col) : CT.mat(key, { map: col }), min, max, tile);
const tmMesh = (st: ReturnType<typeof CT.stage>, geo: THREE.BufferGeometry, col: string, at: tm_V3, key?: string) => {
  const m = new THREE.Mesh(geo, CT.mat(key ?? `tm-m-${col}`, col)); m.position.set(...at); m.castShadow = true; m.receiveShadow = true; st.add(m); return m;
};
const tmBasic = (st: ReturnType<typeof CT.stage>, geo: THREE.BufferGeometry, mat: THREE.Material, at: tm_V3) => { const m = new THREE.Mesh(geo, mat); m.position.set(...at); st.add(m); return m; };
// a planet texture: ocean with green continents, or stripes (Jupiter), or grey craters (Moon)
const tmPlanetTex = (kind: string) => tmTex('tm-pl-' + kind, 1024, 512, (g, r) => {
  if (kind === 'earth') { g.fillStyle = '#2f74d0'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#3aa05a';
    for (const [x, y, s] of [[180, 180, 90], [260, 300, 70], [520, 160, 110], [560, 300, 80], [780, 200, 120], [880, 330, 60]]) { g.beginPath(); for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, rr = s * (0.7 + r() * 0.5); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8); } g.fill(); }
    g.fillStyle = '#f4f8ff'; g.fillRect(0, 0, 1024, 30); g.fillRect(0, 482, 1024, 30);
    g.globalAlpha = 0.5; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(r() * 1024, r() * 512, 40 + r() * 60, 10 + r() * 10, 0, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1; }
  if (kind === 'jupiter') { const c = ['#d8b088', '#b88a5a', '#e8d0b0', '#a87048', '#c89a6a', '#e0c098']; for (let i = 0; i < 16; i++) { g.fillStyle = c[i % 6]; g.fillRect(0, i * 32, 1024, 32); } g.fillStyle = '#c8543a'; g.beginPath(); g.ellipse(640, 330, 70, 36, 0, 0, Math.PI * 2); g.fill(); }
  if (kind === 'moon') { g.fillStyle = '#d8d4c8'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#b8b4a8'; for (let i = 0; i < 50; i++) { g.beginPath(); g.arc(r() * 1024, r() * 512, 8 + r() * 30, 0, Math.PI * 2); g.fill(); } }
  if (kind === 'stars') { g.fillStyle = '#04050c'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.15 ? '#bcd4ff' : '#ffffff'; const s = r() < 0.08 ? 2.2 : 1; g.fillRect(r() * 1024, r() * 512, s, s); }
    const neb = (x: number, y: number, c: string) => { const gr = g.createRadialGradient(x, y, 0, x, y, 220); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512); };
    neb(300, 200, 'rgba(110,60,170,0.35)'); neb(760, 330, 'rgba(40,90,180,0.3)'); }
});

// ---------------------------------------------------------------- painted textures (the look of the approved 10 s test)
// plaster/paint: base + soft blotches + vertical brush streaks
const tmPlaster = (key: string, base: string, dark: string) => tmTex('tm-pl-' + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) { const x = r() * 512, y = r() * 512, R = 40 + r() * 110, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, dark + '28'); gr.addColorStop(1, dark + '00'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); }
  g.globalAlpha = 0.05; g.fillStyle = dark; for (let i = 0; i < 260; i++) g.fillRect(r() * 512, r() * 512, 2 + r() * 3, 30 + r() * 90); g.globalAlpha = 1; });
// wooden planks (one texture = 8 planks)
const tmPlanks = (key: string, cols: string[]) => tmTex('tm-pk-' + key, 512, 512, (g, r) => { for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 64, 512, 64);
  g.strokeStyle = 'rgba(110,64,30,.35)'; g.lineWidth = 2; for (let k = 0; k < 3; k++) { const y = i * 64 + 10 + r() * 44; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(170, y + 5, 340, y - 5, 512, y); g.stroke(); }
  g.fillStyle = '#4a2f1c'; g.fillRect(0, i * 64, 512, 4); g.fillRect(r() * 512, i * 64, 4, 64); } });
// square tiles with grout
const tmTiles = (key: string, a: string, b: string, n = 4) => tmTex('tm-ti-' + key, 256, 256, (g, r) => { const s = 256 / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * s, y * s, s, s); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x * s + 4, y * s + 4, s * 0.5, 4); }
  g.strokeStyle = 'rgba(60,50,50,.45)'; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 256); g.moveTo(0, i * s); g.lineTo(256, i * s); g.stroke(); } });
// asphalt (with grain); lane dashes are separate boxes
const tmAsphalt = tmTex('tm-asph', 256, 256, (g, r) => { g.fillStyle = '#5e6068'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1400; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.08)'; g.fillRect(r() * 256, r() * 256, 2, 2); }
  g.strokeStyle = 'rgba(30,30,36,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(20, 40); g.lineTo(90, 70); g.lineTo(120, 60); g.stroke(); });
const tmSidewalk = tmTiles('walk', '#c9c2b4', '#bdb5a6', 4);
// a facade: floors of framed windows (some lit), a darker base band; one texture tile = 3 m wide x 3 m tall (one floor)
const tmFacade = (key: string, wall: string, glass: string, frame: string) => tmTex('tm-fa-' + key, 256, 256, (g, r) => {
  g.fillStyle = wall; g.fillRect(0, 0, 256, 256); g.globalAlpha = 0.1; g.fillStyle = '#000'; for (let i = 0; i < 80; i++) g.fillRect(r() * 256, r() * 256, 2, 20 + r() * 40); g.globalAlpha = 1;
  for (const x of [28, 140]) { const lit = r() < 0.3; g.fillStyle = frame; g.fillRect(x - 6, 60, 100, 136); g.fillStyle = lit ? '#ffe7a0' : glass; g.fillRect(x, 66, 88, 124);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(x, 66); g.lineTo(x + 40, 66); g.lineTo(x, 130); g.fill(); g.fillStyle = frame; g.fillRect(x + 41, 66, 6, 124); g.fillRect(x - 10, 196, 108, 10); }
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, 248, 256, 8); });
const tmWater = tmTex('tm-water', 512, 512, (g, r) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#3f9ee6'); gr.addColorStop(1, '#2a74c0'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 3; for (let i = 0; i < 70; i++) { const x = r() * 512, y = r() * 512, w = 14 + r() * 30; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 6, x + w, y); g.stroke(); } });
const tmGrassT = tmTex('tm-grass2', 256, 256, (g, r) => { g.fillStyle = '#6aa84a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 600; i++) { g.strokeStyle = r() < 0.5 ? '#5a9640' : '#7cba58'; g.lineWidth = 2; const x = r() * 256, y = r() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 6, y - 8); g.stroke(); } });
const tmPoster = tmTex('tm-poster', 256, 340, (g) => { g.fillStyle = '#2f5aa8'; g.fillRect(0, 0, 256, 340); g.fillStyle = '#fbf7ee'; g.beginPath(); g.arc(128, 150, 70, 0, 7); g.fill(); g.fillStyle = '#231a1e';
  const pent = (x: number, y: number, rr: number) => { g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 1.2566 - 1.5708; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.fill(); }; pent(128, 150, 22);
  for (let k = 0; k < 5; k++) { const a = k * 1.2566 - 1.5708; pent(128 + 58 * Math.cos(a), 150 + 58 * Math.sin(a), 13); }
  g.lineWidth = 6; g.strokeStyle = '#231a1e'; g.beginPath(); g.arc(128, 150, 70, 0, 7); g.stroke(); g.fillStyle = '#f6c744'; g.fillRect(40, 260, 176, 20); g.lineWidth = 10; g.strokeRect(5, 5, 246, 330); });
const tmSkyWin = tmTex('tm-skywin', 256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#6cb6ea'); gr.addColorStop(1, '#d8eef6'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#ffffff'; for (const [x, y, q] of [[60, 80, 30], [100, 70, 40], [150, 84, 28], [190, 150, 24], [220, 144, 32]]) { g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); } g.fillStyle = '#7aa860'; g.fillRect(0, 220, 256, 36); });
const tmRug = tmTex('tm-rug', 256, 256, (g) => { g.fillStyle = '#d65a46'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#f6c744'; g.lineWidth = 12; g.strokeRect(18, 18, 220, 220); g.strokeStyle = '#fbf7ee'; g.lineWidth = 5; g.strokeRect(40, 40, 176, 176); });
const tmBlanket = tmTex('tm-blanket', 256, 256, (g) => { g.fillStyle = '#3f6aa8'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#f6c744'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 30 + i * 44); g.lineTo(256, 30 + i * 44); g.stroke(); } });
// a framed window on a wall (frame bars + sill + glass with sky); x0..x1, y0..y1 on the plane z (wall face), facing +z
const tmWindow = (b: ReturnType<typeof CT.batch>, x0: number, x1: number, y0: number, y1: number, z: number, sky = tmSkyWin) => {
  tmBox(b, 'tm-wsky', sky, [x0, y0, z - 0.02], [x1, y1, z]); const f = 0.07, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  for (const [a, c] of [[[x0 - f, y0 - f], [x1 + f, y0]], [[x0 - f, y1], [x1 + f, y1 + f]], [[x0 - f, y0], [x0, y1]], [[x1, y0], [x1 + f, y1]], [[mx - 0.03, y0], [mx + 0.03, y1]], [[x0, my - 0.03], [x1, my + 0.03]]] as [number, number][][])
    tmBox(b, 'tm-wframe', '#fbf7ee', [a[0], a[1], z], [c[0], c[1], z + 0.08]);
  tmBox(b, 'tm-wframe', '#fbf7ee', [x0 - 0.15, y0 - 0.1, z], [x1 + 0.15, y0 - 0.04, z + 0.2]); };
// a street lamp
const tmLamp = (b: ReturnType<typeof CT.batch>, x: number, z: number, h = 4.6) => { tmBox(b, 'tm-lpole', '#3a3f4a', [x - 0.07, 0, z - 0.07], [x + 0.07, h, z + 0.07]);
  tmBox(b, 'tm-lpole', '#3a3f4a', [x - 0.07, h - 0.1, z - 0.07], [x + 0.07, h, z + 0.8]); tmBox(b, 'tm-lhead', '#ffe9a8', [x - 0.18, h - 0.22, z + 0.6], [x + 0.18, h - 0.1, z + 1.0]); };

// ---------------------------------------------------------------- the world, built once
const tmInit = (w: World) => {
  const st = TM.st = CT.stage(w, { light: 'day', fog: false, far: 3000, clouds: false });
  CT.ground(st, { kind: 'grass', size: 1400, tile: 10, at: [400, 0] });
  const b = CT.batch();
  // ROOM (x 0): planks, painted walls with a wainscot, framed window + curtains, poster, bed with a blanket, desk with lamp and
  // books, shelf with toys, rug, door, the height ruler. (no ceiling: high cameras look in from above)
  const wall = tmPlaster('wall', '#f2dcb2', '#b88a5a'), wains = tmPlaster('wains', '#8fb4a0', '#3e6a58');
  tmBox(b, 'tm-floor', tmPlanks('room', ['#c68a52', '#b97c46', '#d39a5f', '#bf8550']), [-4, 0, -3], [4, 0.05, 3], 2.4);
  tmBox(b, 'tm-wall', wall, [-4, 0.9, -3.2], [4, 2.6, -3], 3); tmBox(b, 'tm-wains', wains, [-4, 0, -3.15], [4, 0.9, -2.95], 3);
  tmBox(b, 'tm-wall', wall, [-4.2, 0.9, -3.2], [-4, 2.6, 3], 3); tmBox(b, 'tm-wains', wains, [-4.15, 0, -3.2], [-3.95, 0.9, 3], 3);
  tmBox(b, 'tm-wall', wall, [4, 0.9, -3.2], [4.2, 2.6, 3], 3); tmBox(b, 'tm-wains', wains, [3.95, 0, -3.2], [4.15, 0.9, 3], 3);
  tmBox(b, 'tm-rail', '#6a8a78', [-4, 0.88, -2.96], [4, 0.95, -2.9]); tmBox(b, 'tm-crown', '#fbf4e6', [-4, 2.52, -3.0], [4, 2.6, -2.92]);
  tmWindow(b, -0.6, 0.9, 1.1, 2.1, -2.95);
  const cur = tmPlaster('cur', '#3e8a76', '#173e34'); tmBox(b, 'tm-cur', cur, [-1.0, 0.8, -2.94], [-0.66, 2.42, -2.84], 1); tmBox(b, 'tm-cur', cur, [0.96, 0.8, -2.94], [1.3, 2.42, -2.84], 1);
  tmBox(b, 'tm-rod', '#6a4a30', [-1.1, 2.4, -2.92], [1.4, 2.44, -2.88]);
  tmBox(b, 'tm-poster', tmPoster, [-3.2, 1.3, -2.95], [-2.4, 2.35, -2.92]);
  tmBox(b, 'tm-bedf', '#8a5632', [-3.8, 0, -2.9], [-1.6, 0.45, -1.0]); tmBox(b, 'tm-bedh', '#7a4a2a', [-3.8, 0, -2.95], [-1.6, 1.05, -2.85]);
  tmBox(b, 'tm-matt', '#f4efe4', [-3.77, 0.45, -2.85], [-1.63, 0.56, -1.03]); tmBox(b, 'tm-bed', tmBlanket, [-3.79, 0.56, -2.1], [-1.61, 0.64, -1.0], 1.2);
  tmBox(b, 'tm-pil', '#fbf7ef', [-3.6, 0.56, -2.8], [-1.8, 0.74, -2.35]);
  tmBox(b, 'tm-desk', '#a8743e', [2.2, 0.7, -2.9], [3.8, 0.78, -2.2]); for (const x of [2.25, 3.65]) tmBox(b, 'tm-dleg', '#7a5028', [x, 0, -2.85], [x + 0.08, 0.7, -2.25]);
  tmBox(b, 'tm-lampb', '#d03a30', [3.3, 0.78, -2.75], [3.46, 0.82, -2.6]); tmBox(b, 'tm-lamps', '#2e2024', [3.36, 0.82, -2.7], [3.4, 1.2, -2.66]); tmBox(b, 'tm-lamph', '#d03a30', [3.22, 1.16, -2.76], [3.48, 1.3, -2.55]);
  [['#d03a30', 0], ['#2f5aa8', 0.08], ['#f6c744', 0.16]].forEach(([c, dx], i) => tmBox(b, 'tm-book' + i, c as string, [2.35 + (dx as number), 0.78, -2.8], [2.42 + (dx as number), 1.04 - i * 0.03, -2.55]));
  tmBox(b, 'tm-shelf', '#8a5632', [1.6, 1.85, -2.98], [2.6, 1.9, -2.75]); tmBox(b, 'tm-toy', '#fbf7ee', [1.7, 1.9, -2.92], [1.9, 2.1, -2.8]); tmBox(b, 'tm-toy2', '#f6c744', [2.2, 1.9, -2.92], [2.4, 2.24, -2.82]);
  tmBox(b, 'tm-rug', tmRug, [-1.4, 0.05, -1.6], [1.6, 0.06, 1.2], 0);
  tmBox(b, 'tm-door', '#9a6038', [3.97, 0, -1.6], [4.0, 2.1, -0.5]); tmBox(b, 'tm-knob', '#f6c744', [3.93, 1.0, -1.5], [3.97, 1.06, -1.44]);
  tmBox(b, 'tm-ruler', '#f6c744', [-1.25, 0, -2.94], [-1.15, 2.0, -2.9]);
  for (let i = 0; i <= 10; i++) tmBox(b, 'tm-tick', '#2b2433', [-1.3, i * 0.2, -2.92], [-1.15 - (i % 5 ? 0 : 0.08), i * 0.2 + 0.015, -2.89]);
  // KITCHEN (x 40): checker tiles, plaster + tiled backsplash, counter run with cabinets and a stove, upper cabinets, window, table, fridge, door
  const K = TM_KIT, kw = tmPlaster('kwall', '#f4e4c0', '#b89a6a');
  tmBox(b, 'tm-kfloor', tmTiles('kfloor', '#e8e0d0', '#c84a3a', 2), [K[0] - 5, 0, -4], [K[0] + 5, 0.05, 4], 1.2);
  tmBox(b, 'tm-kwall', kw, [K[0] - 5, 0, -4.2], [K[0] + 5, 3, -4], 3);
  tmBox(b, 'tm-ksplash', tmTiles('splash', '#ffffff', '#e8f0f4', 4), [K[0] - 1.6, 0.9, -4.0], [K[0] + 2.8, 1.5, -3.98], 0.6);
  tmBox(b, 'tm-kcab', '#5a9a8a', [K[0] - 1.6, 0, -4.0], [K[0] + 2.8, 0.86, -3.4]); tmBox(b, 'tm-ktop', '#efe6d6', [K[0] - 1.65, 0.86, -4.0], [K[0] + 2.85, 0.92, -3.35]);
  for (let i = 0; i < 5; i++) tmBox(b, 'tm-khandle', '#2e2024', [K[0] - 1.4 + i * 0.88, 0.62, -3.39], [K[0] - 1.2 + i * 0.88, 0.66, -3.36]);
  tmBox(b, 'tm-stove', '#2e2024', [K[0] + 0.4, 0.92, -3.9], [K[0] + 1.2, 0.95, -3.45]); tmBox(b, 'tm-ucab', '#5a9a8a', [K[0] - 1.6, 1.7, -4.0], [K[0] - 0.2, 2.5, -3.65]); tmBox(b, 'tm-ucab', '#5a9a8a', [K[0] + 1.6, 1.7, -4.0], [K[0] + 2.8, 2.5, -3.65]);
  tmWindow(b, K[0] - 0.05, K[0] + 1.25, 1.6, 2.5, -3.98);
  tmBox(b, 'tm-door', '#5a3a20', [K[0] - 4, 0, -4.05], [K[0] - 2.8, 2.1, -3.98]); tmBox(b, 'tm-dframe', '#fbf7ee', [K[0] - 4.1, 2.1, -4.05], [K[0] - 2.7, 2.2, -3.95]); tmBox(b, 'tm-knob', '#f6c744', [K[0] - 3.0, 1.0, -3.98], [K[0] - 2.94, 1.06, -3.94]);
  tmBox(b, 'tm-table', '#8a5a30', [K[0] - 1, 0.72, -2.5], [K[0] + 1.6, 0.8, -1.2]); for (const [x, z] of [[-0.9, -2.4], [1.4, -2.4], [-0.9, -1.4], [1.4, -1.4]]) tmBox(b, 'tm-tleg', '#6a4020', [K[0] + x, 0, z], [K[0] + x + 0.1, 0.72, z + 0.1]);
  tmBox(b, 'tm-cloth', '#e8504a', [K[0] - 0.4, 0.8, -2.2], [K[0] + 1.0, 0.81, -1.5]); tmBox(b, 'tm-fruit', '#f6c744', [K[0] + 0.2, 0.81, -1.95], [K[0] + 0.4, 0.95, -1.75]);
  tmBox(b, 'tm-fridge', '#f0f0f4', [K[0] + 3, 0, -3.9], [K[0] + 4, 1.9, -3.1]); tmBox(b, 'tm-fline', '#b8b8c4', [K[0] + 3, 1.2, -3.1], [K[0] + 4, 1.23, -3.08]); tmBox(b, 'tm-fh', '#2e2024', [K[0] + 3.1, 1.35, -3.08], [K[0] + 3.14, 1.7, -3.05]);
  tmBox(b, 'tm-plant', '#3a8a4a', [K[0] + 2.4, 0.92, -3.8], [K[0] + 2.7, 1.3, -3.5]); tmBox(b, 'tm-pot', '#c86a3a', [K[0] + 2.42, 0.92, -3.78], [K[0] + 2.68, 1.05, -3.52]);
  // STREET (x 100): asphalt with dashes, curbs and sidewalks, houses both sides, trees, lamps, fences, a hydrant, the lake
  const S = TM_ST;
  [-30, -18, -6, 6, 18, 30].forEach((x, i) => { CT.house(b, S[0] + x, -9, { yaw: 0, w: 9, d: 7, h: [7, 8.4, 9.8][i % 3], style: i }); CT.house(b, S[0] + x + 6, 11, { yaw: Math.PI, w: 9, d: 7, h: [8.4, 7, 9.8][i % 3], style: i + 2 }); });
  for (let i = 0; i < 8; i++) CT.tree(b, S[0] - 34 + i * 10, i % 2 ? 4.5 : -4.5, { kind: i % 3 === 2 ? 'cone' : 'round', h: 5 + (i % 3), seed: i + 2 });
  tmBox(b, 'tm-road', tmAsphalt, [S[0] - 60, 0, -3.5], [S[0] + 60, 0.03, 3.5], 4);
  for (let x = -58; x < 60; x += 4) tmBox(b, 'tm-dash', '#f4f0e0', [S[0] + x, 0.03, -0.08], [S[0] + x + 2, 0.04, 0.08]);
  for (const z of [-1, 1]) { tmBox(b, 'tm-curb', '#9a9488', [S[0] - 60, 0, z < 0 ? -3.7 : 3.5], [S[0] + 60, 0.16, z < 0 ? -3.5 : 3.7]); tmBox(b, 'tm-walk', tmSidewalk, [S[0] - 60, 0, z < 0 ? -5.4 : 3.7], [S[0] + 60, 0.14, z < 0 ? -3.7 : 5.4], 1); }
  for (let x = -54; x < 60; x += 14) { tmLamp(b, S[0] + x, -5.0); }
  for (let x = -36; x < 40; x += 2) { tmBox(b, 'tm-fence', '#fbf7ee', [S[0] + x, 0, -5.6], [S[0] + x + 0.12, 0.9, -5.5]); } tmBox(b, 'tm-fence', '#fbf7ee', [S[0] - 36, 0.6, -5.6], [S[0] + 40, 0.68, -5.5]);
  tmBox(b, 'tm-hyd', '#e0302a', [S[0] - 3, 0.14, 4.2], [S[0] - 2.7, 0.8, 4.5]);
  tmBox(b, 'tm-pole', '#8a8f9e', [S[0] + 12, 0, -3.3], [S[0] + 12.15, 3.05, -3.15]); tmBox(b, 'tm-board', '#fbf7ef', [S[0] + 11.4, 2.9, -3.2], [S[0] + 12.8, 3.8, -3.1]);
  tmBox(b, 'tm-court', tmAsphalt, [S[0] + 8, 0.01, -3.5], [S[0] + 16, 0.035, 3.5], 4);
  // the lake (z 40) with a sandy rim and a little dock
  const rim = new THREE.Mesh(new THREE.CircleGeometry(17.5, 48).rotateX(-Math.PI / 2), CT.mat('tm-sand', '#e6d29a')); rim.position.set(S[0], 0.04, 40); st.add(rim);
  const lake = new THREE.Mesh(new THREE.CircleGeometry(16, 48).rotateX(-Math.PI / 2), CT.mat('tm-lake', { map: CT.paint.rep(tmWater, 3, 3) })); lake.position.set(S[0], 0.06, 40); st.add(lake);
  tmBox(b, 'tm-dock', tmPlanks('dock', ['#a8744a', '#9a6a40']), [S[0] - 1, 0.1, 22], [S[0] + 1, 0.2, 28], 1);
  for (let i = 0; i < 6; i++) CT.tree(b, S[0] - 24 + i * 10, 22 + (i % 2) * 3, { kind: 'round', h: 6, seed: 20 + i });
  // CITY (x 400): facades with framed windows (one texture repeat = 3 m), roof caps, the avenue with lanes and crosswalks,
  // sidewalks, lamps and trees, the hill with the statue, the needle tower
  const C = TM_CITY, fac = [tmFacade('a', '#e8d8b8', '#5c7aa0', '#fbf7ee'), tmFacade('b', '#c8a888', '#4a6a90', '#3a3040'), tmFacade('c', '#a8b8c8', '#3a5a80', '#e8eef4'), tmFacade('d', '#d8c0a0', '#6a88aa', '#7a4a2a')];
  for (let i = 0; i < 26; i++) for (const side of [-1, 1]) {
    const x = C[0] - 130 + i * 10, h = 12 + ((i * 37 + (side + 1) * 11) % 48), d = 8 + (i % 3) * 2, z0 = side < 0 ? -10 - d : 10;
    tmBox(b, `tm-fac${i % 4}`, fac[(i + (side > 0 ? 1 : 0)) % 4], [x, 0, z0], [x + 8, h, z0 + d], 3);
    tmBox(b, 'tm-roofcap', '#5a5560', [x - 0.2, h, z0 - 0.2], [x + 8.2, h + 0.5, z0 + d + 0.2]);
    tmBox(b, 'tm-shop', ['#e0302a', '#2f6ad0', '#f6c744', '#3aa05a'][(i + side + 2) % 4], [x + 0.5, 2.8, side < 0 ? z0 + d : z0 - 0.6], [x + 7.5, 3.3, side < 0 ? z0 + d + 0.6 : z0]);
  }
  tmBox(b, 'tm-ave', tmAsphalt, [C[0] - 140, 0, -8], [C[0] + 140, 0.04, 8], 6);
  for (const z of [-4, 0, 4]) for (let x = -138; x < 140; x += 6) tmBox(b, z ? 'tm-dash' : 'tm-dashY', z ? '#f4f0e0' : '#f6c744', [C[0] + x, 0.04, z - 0.1], [C[0] + x + (z ? 3 : 6), 0.05, z + 0.1]);
  for (const x of [-100, -40, 20, 80]) for (let k = 0; k < 8; k++) tmBox(b, 'tm-dash', '#f4f0e0', [C[0] + x + k * 0.9, 0.045, -7.5], [C[0] + x + k * 0.9 + 0.5, 0.055, 7.5]);
  for (const z of [-1, 1]) tmBox(b, 'tm-walk', tmSidewalk, [C[0] - 140, 0, z < 0 ? -10 : 8], [C[0] + 140, 0.16, z < 0 ? -8 : 10], 1.5);
  for (let x = -130; x < 140; x += 20) { tmLamp(b, C[0] + x, -9, 6); CT.tree(b, C[0] + x + 10, 9, { kind: 'round', h: 4.5, seed: 40 + x }); }
  const hill = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), CT.mat('tm-hill', { map: CT.paint.rep(tmGrassT, 6, 6) })); hill.scale.set(1, 0.45, 1); hill.position.set(C[0] - 60, 0, -70); st.add(hill);
  tmBox(b, 'tm-statue', '#f0ece2', [C[0] - 61, 13.5, -71], [C[0] - 59, 17, -69]); tmBox(b, 'tm-statue', '#f0ece2', [C[0] - 60.6, 17, -70.6], [C[0] - 59.4, 27, -69.4]);
  tmBox(b, 'tm-statue', '#f0ece2', [C[0] - 65, 24.5, -70.4], [C[0] - 55, 25.7, -69.6]);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 12), CT.mat('tm-statue', '#f0ece2')); head.position.set(C[0] - 60, 28, -70); st.add(head);
  const tower = new THREE.Mesh(new THREE.ConeGeometry(9, 120, 6), CT.mat('tm-tower', '#c8d8e8')); tower.position.set(C[0] + 120, 60, -60); tower.castShadow = true; st.add(tower);
  for (const y of [30, 60, 90]) { const ring = new THREE.Mesh(new THREE.CylinderGeometry(9 * (1 - y / 120) + 0.6, 9 * (1 - y / 120) + 0.6, 1.2, 6), CT.mat('tm-ring', '#7a8aa0')); ring.position.set(C[0] + 120, y, -60); st.add(ring); }
  // the STUDIO (diagrams): a navy floor with a grid and a back wall
  tmBox(b, 'tm-stf', tmTiles('stu', '#1b2a44', '#1f3050', 4), [STU[0] - 30, 0, STU[2] - 14], [STU[0] + 30, 0.06, STU[2] + 14], 4); tmBox(b, 'tm-stw', tmPlaster('stw', '#22335a', '#0e1830'), [STU[0] - 30, 0, STU[2] - 14.5], [STU[0] + 30, 24, STU[2] - 14], 8);
  // ======================= IMAGINA SÓ, MORTE: the new sets =======================
  const sgn = (key: string, text: string, bg: string, fg: string, w = 1024, h = 256, font = 150) => tmTex('mt-sg-' + key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = fg; g.font = `900 ${font}px "Arial Black", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 8); });
  // SCHOOL COURT (x -80): a sports court with painted lines, two hoops, bleachers, the school wall with windows, a mural
  const Q = MT_QUADRA;
  tmBox(b, 'mt-court', tmTiles('court', '#3a8a6a', '#378566', 2), [Q[0] - 14, 0, Q[2] - 8], [Q[0] + 14, 0.05, Q[2] + 8], 4);
  for (const [a, c] of [[[-13, -7.1], [13, -6.9]], [[-13, 6.9], [13, 7.1]], [[-13.1, -7], [-12.9, 7]], [[12.9, -7], [13.1, 7]], [[-0.1, -7], [0.1, 7]]] as number[][][]) tmBox(b, 'mt-cline', '#f4f0e0', [Q[0] + a[0], 0.05, Q[2] + a[1]], [Q[0] + c[0], 0.06, Q[2] + c[1]]);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2, 0.06, 6, 48).rotateX(Math.PI / 2), CT.mat('mt-cline', '#f4f0e0')); ring.position.set(Q[0], 0.06, Q[2]); st.add(ring);
  for (const s of [-1, 1]) { tmBox(b, 'mt-hpole', '#5a5a64', [Q[0] + s * 13.6 - 0.1, 0, Q[2] - 0.1], [Q[0] + s * 13.6 + 0.1, 3.4, Q[2] + 0.1]); tmBox(b, 'mt-board', '#f4f4f8', [Q[0] + s * 13.3 - 0.05, 2.9, Q[2] - 0.9], [Q[0] + s * 13.3 + 0.05, 3.9, Q[2] + 0.9]);
    const hp = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.03, 6, 24).rotateX(Math.PI / 2), CT.mat('mt-hoop', '#e0602a')); hp.position.set(Q[0] + s * 12.95, 3.05, Q[2]); st.add(hp); }
  const sw = tmPlaster('school', '#e8d8a8', '#b89a5a');
  tmBox(b, 'mt-swall', sw, [Q[0] - 16, 0, Q[2] - 11], [Q[0] + 16, 7, Q[2] - 10], 3); for (let i = 0; i < 6; i++) tmWindow(b, Q[0] - 14 + i * 5, Q[0] - 11.5 + i * 5, 3.5, 5.6, Q[2] - 9.98);
  tmBox(b, 'mt-sname', sgn('escola', 'ESCOLA ESTADUAL', '#2f5aa8', '#ffffff', 1024, 160, 100), [Q[0] - 6, 6.0, Q[2] - 9.96], [Q[0] + 6, 6.9, Q[2] - 9.92]);
  for (let r = 0; r < 4; r++) tmBox(b, 'mt-bleach', ['#c8c8d0', '#b8b8c4'][r % 2], [Q[0] - 12, 0, Q[2] + 9 + r * 0.8], [Q[0] + 12, 0.45 + r * 0.45, Q[2] + 9.8 + r * 0.8]);
  for (const x of [-16, 16]) tmBox(b, 'mt-swall', sw, [Q[0] + x - 0.5, 0, Q[2] - 11], [Q[0] + x + 0.5, 2.5, Q[2] + 13], 3);
  // HOSPITAL ROOM (0, -120): pale green walls, the bed, a monitor stand, a drip pole, a curtain rail, the door to the corridor; no ceiling
  const H = MT_HROOM, hw = tmPlaster('hwall', '#d8ece4', '#8ab0a0');
  tmBox(b, 'mt-hfloor', tmTiles('hfloor', '#e8ece8', '#dce2dc', 2), [H[0] - 5, 0, H[2] - 4], [H[0] + 5, 0.05, H[2] + 4], 1.4);
  tmBox(b, 'mt-hwall', hw, [H[0] - 5, 0, H[2] - 4.2], [H[0] + 5, 3.2, H[2] - 4], 3); tmBox(b, 'mt-hwall', hw, [H[0] - 5.2, 0, H[2] - 4.2], [H[0] - 5, 3.2, H[2] + 4], 3); tmBox(b, 'mt-hwall', hw, [H[0] + 5, 0, H[2] - 4.2], [H[0] + 5.2, 3.2, H[2] + 4], 3);
  tmBox(b, 'mt-hband', '#8ab8a8', [H[0] - 5, 0.9, H[2] - 3.99], [H[0] + 5, 1.0, H[2] - 3.96]);
  tmBox(b, 'mt-bedf', '#c8ccd4', [H[0] - 1.1, 0.3, H[2] - 3.6], [H[0] + 1.1, 0.7, H[2] - 0.6]); tmBox(b, 'mt-bedm', '#f4f6fa', [H[0] - 1.05, 0.7, H[2] - 3.55], [H[0] + 1.05, 0.85, H[2] - 0.65]);
  tmBox(b, 'mt-bedh', '#9aa0ac', [H[0] - 1.1, 0.3, H[2] - 3.7], [H[0] + 1.1, 1.4, H[2] - 3.6]); for (const x of [-1, 0.9]) for (const z of [-3.5, -0.8]) tmBox(b, 'mt-bedl', '#7a808c', [H[0] + x, 0, H[2] + z], [H[0] + x + 0.1, 0.3, H[2] + z + 0.1]);
  tmBox(b, 'mt-sheet', '#a8d0e8', [H[0] - 1.06, 0.85, H[2] - 2.2], [H[0] + 1.06, 0.9, H[2] - 0.66]);
  tmBox(b, 'mt-mpole', '#7a808c', [H[0] + 1.8, 0, H[2] - 3.3], [H[0] + 1.9, 1.5, H[2] - 3.2]); tmBox(b, 'mt-mon', '#2a2e36', [H[0] + 1.4, 1.5, H[2] - 3.5], [H[0] + 2.3, 2.1, H[2] - 3.1]); tmBox(b, 'mt-mons', '#0e2a1e', [H[0] + 1.48, 1.56, H[2] - 3.09], [H[0] + 2.22, 2.04, H[2] - 3.07]);
  tmBox(b, 'mt-drip', '#9aa0ac', [H[0] - 1.8, 0, H[2] - 3.0], [H[0] - 1.74, 2.2, H[2] - 2.94]); tmBox(b, 'mt-bag', '#cfe8f4', [H[0] - 1.9, 1.8, H[2] - 3.05], [H[0] - 1.64, 2.15, H[2] - 2.9]);
  tmBox(b, 'mt-rail', '#c8ccd4', [H[0] - 3, 2.8, H[2] - 3.9], [H[0] - 2.95, 2.85, H[2] + 1]); tmBox(b, 'mt-curt', tmPlaster('curt', '#8ac0d8', '#4a88a8'), [H[0] - 3.02, 0.4, H[2] - 3.9], [H[0] - 2.97, 2.8, H[2] - 1.6], 1);
  tmBox(b, 'mt-hdoor', '#b8c8d0', [H[0] + 2.5, 0, H[2] - 4.02], [H[0] + 3.9, 2.3, H[2] - 3.96]); tmBox(b, 'mt-hwin', '#cfe8f4', [H[0] + 2.9, 1.4, H[2] - 3.95], [H[0] + 3.5, 1.9, H[2] - 3.93]);
  // CORRIDOR (40, -120): a long hall along x, benches, doors, ceiling lights (boxes at 3 m)
  const R = MT_CORR;
  tmBox(b, 'mt-cfloor', tmTiles('cfloor', '#e4e8e4', '#d4dad4', 2), [R[0] - 20, 0, R[2] - 2], [R[0] + 20, 0.05, R[2] + 2], 1.4);
  for (const z of [-2.2, 2]) tmBox(b, 'mt-cwall', hw, [R[0] - 20, 0, R[2] + z], [R[0] + 20, 3.2, R[2] + z + 0.2], 3);
  for (let x = -18; x < 20; x += 6) { tmBox(b, 'mt-cdoor', '#b8c8d0', [R[0] + x, 0, R[2] - 2.0], [R[0] + x + 1.2, 2.3, R[2] - 1.96]); tmBox(b, 'mt-clamp', '#f8fbff', [R[0] + x, 3.0, R[2] - 0.4], [R[0] + x + 1.6, 3.08, R[2] + 0.4]); }
  for (let x = -15; x < 20; x += 12) { tmBox(b, 'mt-bench', '#5a7aa8', [R[0] + x, 0.42, R[2] + 1.4], [R[0] + x + 2.4, 0.5, R[2] + 1.9]); tmBox(b, 'mt-benchb', '#5a7aa8', [R[0] + x, 0.5, R[2] + 1.85], [R[0] + x + 2.4, 1.0, R[2] + 1.95]); }
  for (const x of [-20.2, 20]) tmBox(b, 'mt-cwall', hw, [R[0] + x, 0, R[2] - 2.2], [R[0] + x + 0.2, 3.2, R[2] + 2.2], 1);
  tmBox(b, 'mt-cceil', '#e8ecea', [R[0] - 20, 3.2, R[2] - 2.2], [R[0] + 20, 3.3, R[2] + 2.2]);
  tmBox(b, 'mt-csign', sgn('emerg', 'EMERGÊNCIA', '#c8302a', '#ffffff', 1024, 200, 120), [R[0] - 3, 2.4, R[2] - 1.98], [R[0] + 3, 2.9, R[2] - 1.94]);
  // CHAPEL (0, -180): the wake. Warm walls, a cross, the coffin on a stand with a white satin lining, flower stands, tall candles,
  // rows of chairs, a side table with the coffee thermos and cups, a framed photo
  const P = MT_CAP, cw = tmPlaster('chap', '#ecd8b8', '#a88a5a');
  tmBox(b, 'mt-pfloor', tmPlanks('chap', ['#8a5a3a', '#7e5234', '#946440']), [P[0] - 7, 0, P[2] - 5], [P[0] + 7, 0.05, P[2] + 6], 2.4);
  tmBox(b, 'mt-pwall', cw, [P[0] - 7, 0, P[2] - 5.2], [P[0] + 7, 4, P[2] - 5], 3); tmBox(b, 'mt-pwall', cw, [P[0] - 7.2, 0, P[2] - 5.2], [P[0] - 7, 4, P[2] + 6], 3); tmBox(b, 'mt-pwall', cw, [P[0] + 7, 0, P[2] - 5.2], [P[0] + 7.2, 4, P[2] + 6], 3);
  tmBox(b, 'mt-cross', '#6a4026', [P[0] - 0.12, 1.6, P[2] - 4.98], [P[0] + 0.12, 3.6, P[2] - 4.9]); tmBox(b, 'mt-cross', '#6a4026', [P[0] - 0.7, 2.9, P[2] - 4.98], [P[0] + 0.7, 3.12, P[2] - 4.9]);
  tmBox(b, 'mt-stand', '#3a2a22', [P[0] - 1.2, 0, P[2] - 3.0], [P[0] + 1.2, 0.6, P[2] - 2.2]);
  tmBox(b, 'mt-coffin', '#7a4424', [P[0] - 1.15, 0.6, P[2] - 3.0], [P[0] + 1.15, 1.05, P[2] - 2.2]); tmBox(b, 'mt-satin', '#f4f0f4', [P[0] - 1.05, 0.9, P[2] - 2.92], [P[0] + 1.05, 1.06, P[2] - 2.28]);
  tmBox(b, 'mt-handle', '#d8b060', [P[0] - 0.9, 0.78, P[2] - 2.19], [P[0] + 0.9, 0.82, P[2] - 2.16]);
  const flw = tmTex('mt-flowers', 256, 256, (g, r) => { g.fillStyle = '#3a6a3a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 60; i++) { g.fillStyle = ['#f4f4f8', '#f6e8a8', '#f4c8d8', '#ffffff'][i % 4]; g.beginPath(); g.arc(r() * 256, r() * 256, 10 + r() * 14, 0, 7); g.fill(); g.fillStyle = '#f6c744'; g.beginPath(); g.arc(r() * 256, r() * 256, 3, 0, 7); g.fill(); } });
  for (const x of [-2.4, 2.0]) { tmBox(b, 'mt-fstand', '#2a2a2a', [P[0] + x + 0.15, 0, P[2] - 3.4], [P[0] + x + 0.25, 1.2, P[2] - 3.3]); tmBox(b, 'mt-fl', flw, [P[0] + x - 0.2, 1.2, P[2] - 3.6], [P[0] + x + 0.6, 2.0, P[2] - 3.1]); }
  for (const x of [-1.6, 1.5]) { tmBox(b, 'mt-cstand', '#c8a860', [P[0] + x, 0, P[2] - 2.0], [P[0] + x + 0.1, 1.5, P[2] - 1.9]); tmBox(b, 'mt-candle', '#f8f4e8', [P[0] + x - 0.02, 1.5, P[2] - 2.02], [P[0] + x + 0.12, 1.75, P[2] - 1.88]); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = P[0] - 5.5 + i * 1.0 + (i > 2 ? 4.0 : 0), z = P[2] + 1 + r * 1.4; tmBox(b, 'mt-chair', '#5a3a2a', [x, 0.42, z], [x + 0.5, 0.48, z + 0.5]); tmBox(b, 'mt-chairb', '#5a3a2a', [x, 0.48, z + 0.45], [x + 0.5, 0.95, z + 0.5]); }
  tmBox(b, 'mt-ctable', '#a87848', [P[0] + 4.6, 0.75, P[2] - 4.6], [P[0] + 6.6, 0.82, P[2] - 3.8]); tmBox(b, 'mt-thermos', '#c8302a', [P[0] + 5.0, 0.82, P[2] - 4.4], [P[0] + 5.25, 1.25, P[2] - 4.15]);
  for (let i = 0; i < 5; i++) tmBox(b, 'mt-cup', '#f4f4f8', [P[0] + 5.5 + (i % 3) * 0.22, 0.82, P[2] - 4.4 + Math.floor(i / 3) * 0.25], [P[0] + 5.6 + (i % 3) * 0.22, 0.92, P[2] - 4.3 + Math.floor(i / 3) * 0.25]);
  // CEMETERY (0, -260): grass, rows of headstones and crosses, a low wall, trees, the open grave with the mound of earth
  const C2 = MT_CEM;
  for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) { if (r === 2 && i === 4) continue; const x = C2[0] - 16 + i * 4, z = C2[2] - 12 + r * 5, hh = 0.9 + ((i + r) % 3) * 0.2;
    if ((i + r) % 4 === 0) { tmBox(b, 'mt-cr', '#b8b4ac', [x - 0.06, 0, z], [x + 0.06, hh + 0.3, z + 0.12]); tmBox(b, 'mt-cr', '#b8b4ac', [x - 0.35, hh - 0.1, z], [x + 0.35, hh, z + 0.12]); }
    else tmBox(b, 'mt-stone', ['#a8a49c', '#9a968e', '#b4b0a8'][(i * 3 + r) % 3], [x - 0.4, 0, z], [x + 0.4, hh, z + 0.2]); }
  tmBox(b, 'mt-mound', '#6a4a30', [C2[0] + 1.2, 0, C2[2] - 2.6], [C2[0] + 2.6, 0.5, C2[2] - 0.4]); tmBox(b, 'mt-hole', '#2a1a12', [C2[0] - 1, 0.01, C2[2] - 2.4], [C2[0] + 1, 0.03, C2[2] - 0.6]);
  tmBox(b, 'mt-tomb', '#d8d4cc', [C2[0] - 0.7, 0, C2[2] - 3.2], [C2[0] + 0.7, 1.4, C2[2] - 2.9]);
  tmBox(b, 'mt-epitaph', tmTex('mt-epi', 256, 256, (g) => { g.fillStyle = '#d8d4cc'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#3a3634'; g.textAlign = 'center'; g.font = '900 44px Arial'; g.fillText('TUCO', 128, 70); g.font = '900 34px Arial'; g.fillText('2009  —  2026', 128, 140); g.font = 'italic 26px Arial'; g.fillText('saudades', 128, 200); }),
    [C2[0] - 0.6, 0.2, C2[2] - 2.89], [C2[0] + 0.6, 1.3, C2[2] - 2.87]);
  tmBox(b, 'mt-cwall2', tmPlaster('cwall', '#d8d0c0', '#a89a80'), [C2[0] - 22, 0, C2[2] - 18], [C2[0] + 22, 1.6, C2[2] - 17.5], 3);
  for (let i = 0; i < 7; i++) CT.tree(b, C2[0] - 21 + i * 7, C2[2] - 20 + (i % 2) * 2, { kind: i % 3 === 1 ? 'cone' : 'round', h: 6 + (i % 3), seed: 400 + i });
  // TUNNEL OF LIGHT (0, 300, 300): a black box around a long glowing tube that ends in a white sun
  const TU = MT_TUN;
  const bx = new THREE.Mesh(new THREE.BoxGeometry(80, 80, 140), new THREE.MeshBasicMaterial({ color: '#02030a', side: THREE.BackSide, fog: false })); bx.position.set(TU[0], TU[1], TU[2] - 50); st.add(bx);
  const tubeT = tmTex('mt-tube', 512, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#fff8e0'); gr.addColorStop(0.5, '#ffd88a'); gr.addColorStop(1, '#2a3a8a'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    g.globalAlpha = 0.25; g.strokeStyle = '#ffffff'; g.lineWidth = 6; for (let i = 0; i < 24; i++) { g.beginPath(); g.moveTo(i * 22, 0); g.lineTo(i * 22 + 40, 512); g.stroke(); } });
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(6, 9, 120, 48, 1, true).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: tubeT, side: THREE.BackSide, fog: false })); tube.position.set(TU[0], TU[1], TU[2] - 60); st.add(tube);
  const sunL = new THREE.Mesh(new THREE.CircleGeometry(6.2, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.8, 2.2), fog: false })); sunL.position.set(TU[0], TU[1], TU[2] - 119); st.add(sunL);
  // HEAVEN (0, 200, -300): a sea of clouds, marble stairs and a golden gate with light behind it
  const HV = MT_CEU;
  const cm = CT.mat('mt-cloud', '#f8f8ff'); for (let i = 0; i < 60; i++) { const r = 2 + ((i * 7) % 5), c = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), cm); c.position.set(HV[0] - 40 + ((i * 13.7) % 80), HV[1] - 1 + ((i * 3) % 3) * 0.6, HV[2] - 30 + ((i * 9.3) % 60)); c.scale.y = 0.45; st.add(c); }
  const marble = tmPlaster('marble', '#f4f2ee', '#c8c4bc');
  for (let i = 0; i < 8; i++) tmBox(b, 'mt-step', marble, [HV[0] - 4 + i * 0.1, HV[1] + i * 0.3, HV[2] - 6 - i * 0.6], [HV[0] + 4 - i * 0.1, HV[1] + i * 0.3 + 0.3, HV[2] - 5.4 - i * 0.6]);
  const gold = CT.mat('mt-gold', '#f2c84a'); const G0 = [HV[0], HV[1] + 2.4, HV[2] - 11] as tm_V3;
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 9, 0.8), gold); p.position.set(G0[0] + s * 4, G0[1] + 4.5, G0[2]); st.add(p); for (let k = 1; k <= 6; k++) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 7, 0.12), gold); bar.position.set(G0[0] + s * k * 0.55, G0[1] + 3.5, G0[2]); st.add(bar); } }
  const arch = new THREE.Mesh(new THREE.TorusGeometry(4, 0.3, 8, 32, Math.PI), gold); arch.position.set(G0[0], G0[1] + 7, G0[2]); st.add(arch);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(5, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.3, 1.6), fog: false })); glow.position.set(G0[0], G0[1] + 4, G0[2] - 1); st.add(glow);
  CT.build(b, st);
  // moving pieces
  TM.cars = [0, 1, 2, 3, 4, 5].map((i) => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.BoxGeometry(4, 1.4, 1.9), CT.mat('tm-car' + (i % 4), ['#e0302a', '#3a7aff', '#f6c744', '#f0ece2'][i % 4])); c.position.y = 0.9; c.castShadow = true;
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.8, 1.7), CT.mat('tm-glass', '#8ac0e8')); top.position.set(-0.2, 1.9, 0); g.add(c, top); g.position.set(C[0] - 100 + i * 34, 0, i % 2 ? 3 : -3); st.add(g); return g; });
  TM.fan = new THREE.Group(); for (let i = 0; i < 3; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.03, 0.22), CT.mat('tm-fanb', '#e8e4dc')); bl.rotation.y = (i * Math.PI * 2) / 3; bl.position.set(Math.cos((i * Math.PI * 2) / 3) * 0.55, 0, -Math.sin((i * Math.PI * 2) / 3) * 0.55); TM.fan.add(bl); }
  TM.fan.position.set(0.4, 2.45, -0.6); st.add(TM.fan);
  TM.chair = new THREE.Group(); [[0, 0.45, 0, 0.6, 0.06, 0.6], [0, 0.85, -0.27, 0.6, 0.8, 0.06], [-0.25, 0.22, -0.25, 0.06, 0.45, 0.06], [0.25, 0.22, -0.25, 0.06, 0.45, 0.06], [-0.25, 0.22, 0.25, 0.06, 0.45, 0.06], [0.25, 0.22, 0.25, 0.06, 0.45, 0.06]].forEach(([x, y, z, a, bb, c]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, bb, c), CT.mat('tm-chair', '#8a5a30')); m.position.set(x, y, z); m.castShadow = true; TM.chair!.add(m); });
  TM.chair.position.set(K[0] + 2.4, 0, -1.6); st.add(TM.chair);
  TM.ball = tmMesh(st, new THREE.SphereGeometry(0.24, 16, 12), '#e86a20', [S[0] + 12, 3.2, -2.6]);
  // the cube of eight (unit cubes), shown in the room's corner for the diagram
  return st;
};

// ---------------------------------------------------------------- world test (world.json)
const mtHide = () => { if (TM.ball) TM.ball.visible = false; if (TM.cars) TM.cars.forEach((c) => (c.visible = false)); if (TM.fan) TM.fan.visible = false; };
CT.shots([
  { id: 'test-cast', fn(t: number) { const st = TM.st!; mtHide(); st.light('day', { view: [0.3, -1] }); st.look(tmAdd(TM_ST, [0, 1.6, 10]), tmAdd(TM_ST, [0, 1.2, 0]), 48, 0);
    ['tucoe', 'tucog', 'mae', 'maep', 'pai', 'vovo', 'biel', 'med', 'enf', 'prof', 'mina', 'tio'].forEach((k, i) => tmPerson(st, i + 1, k, tmAdd(TM_ST, [-6 + i * 1.1, 0, (i % 2) * 0.6]), 1.6, { e: i % 3 ? 'dot' : 'wide', m: i % 2 ? 'smile' : 'open' })); } },
  { id: 'test-court', fn(t: number) { const st = TM.st!; mtHide(); st.light('day', { view: [0, -1] }); st.look(tmAdd(MT_QUADRA, [0, 3, 14]), tmAdd(MT_QUADRA, [0, 1.5, -2]), 50, 0);
    tmPerson(st, 1, 'tucoe', tmAdd(MT_QUADRA, [-2, 0, 2]), 1.6, { e: 'dot', m: 'open', w: 1 }); tmPerson(st, 2, 'biel', tmAdd(MT_QUADRA, [2, 0, 1]), 1.55, {}); } },
  { id: 'test-hosp', fn(t: number) { const st = TM.st!; mtHide(); st.light('store'); st.look(tmAdd(MT_HROOM, [0.5, 3.2, 3]), tmAdd(MT_HROOM, [0, 0.8, -2]), 50, 0);
    tmPerson(st, 1, 'med', tmAdd(MT_HROOM, [1.6, 0, -1.6]), 1.7, { e: 'angry', m: 'open', a: [90, 90] }); tmPerson(st, 2, 'enf', tmAdd(MT_HROOM, [-1.6, 0, -1.4]), 1.65, {});
    tmPerson(st, 3, 'tucog', tmAdd(MT_HROOM, [-2.6, 1.6, -2.6]), 1.6, { e: 'wide', m: 'o' }, false); } },
  { id: 'test-corr', fn(t: number) { const st = TM.st!; mtHide(); st.light('store'); st.look(tmAdd(MT_CORR, [-14, 1.6, 0]), tmAdd(MT_CORR, [0, 1.3, 0]), 50, 0);
    tmPerson(st, 1, 'mae', tmAdd(MT_CORR, [-6, 0, 0]), 1.65, { e: 'wide', m: 'open', w: 1 }); } },
  { id: 'test-wake', fn(t: number) { const st = TM.st!; mtHide(); st.light('lamp'); st.look(tmAdd(MT_CAP, [0, 2.2, 6]), tmAdd(MT_CAP, [0, 1.0, -2.5]), 50, 0);
    tmPerson(st, 1, 'maep', tmAdd(MT_CAP, [-1.4, 0, -1.2]), 1.65, { e: 'closed', m: 'wavy' }); tmPerson(st, 2, 'pai', tmAdd(MT_CAP, [5.5, 0, 0.5]), 1.8, { e: 'half', m: 'flat' }); tmPerson(st, 3, 'vovo', tmAdd(MT_CAP, [1.6, 0, -1.0]), 1.45, {}); } },
  { id: 'test-cem', fn(t: number) { const st = TM.st!; mtHide(); st.light('golden', { view: [0, -1] }); st.look(tmAdd(MT_CEM, [3, 2, 6]), tmAdd(MT_CEM, [0, 1, -2]), 50, 0); tmPerson(st, 1, 'tucog', tmAdd(MT_CEM, [-1.8, 0, -1]), 1.6, { e: 'half', m: 'flat' }, false); } },
  { id: 'test-tunnel', fn(t: number) { const st = TM.st!; mtHide(); st.light('night'); st.look(tmAdd(MT_TUN, [0, 0, 0]), tmAdd(MT_TUN, [0, 0, -50]), 60, 0); tmPerson(st, 1, 'tucog', tmAdd(MT_TUN, [0, -1.2, -6]), 1.6, { e: 'wide', m: 'o', a: [40, 40] }, false); } },
  { id: 'test-heaven', fn(t: number) { const st = TM.st!; mtHide(); st.light('golden', { view: [0, -1] }); st.look(tmAdd(MT_CEU, [0, 3, 10]), tmAdd(MT_CEU, [0, 4, -10]), 55, 0); tmPerson(st, 1, 'tucog', tmAdd(MT_CEU, [0, 0.4, 2]), 1.6, {}, false); } },
], tmInit, (t, u, shot) => shot.fn(t));

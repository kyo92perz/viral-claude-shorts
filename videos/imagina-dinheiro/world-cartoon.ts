// =====================================================================
//  IMAGINA SÓ: "E se o dinheiro sumisse da noite pro dia?" — the 2.5D world (styles/2.5d_cartoon, 16:9). Prefix tm / dn.
//  Drawn characters (cards that face the camera) in a painted 3D world with lens blur and a colour grade.
//  Cast (original designs, the channel's look: round white heads, small bodies, thin legs), dressed after the user's thumbnail:
//    TUCO: MESSY black hair; day 1-5 red hoodie; TUCOR (day 7-25): torn brown shirt, backpack straps, dirt, tired eyes, a scratch;
//    TUCOM (day 30): black hood up, a cloth over the face. DONA LURDES (grandma, vovo), DONA CIDA the baker (cida, apron),
//    the MOTHER (mae), BIEL (friend), the bank MANAGER (ger), the REPORTER (rep), UNCLE (tio), a NURSE (enf), SOLDIERS (sold),
//    two HOODED GUYS on the road (cara1, cara2), townsfolk (p1..p6).
//  Sets (metres; each far from the others):
//    ROOM x 0 (Tuco's bedroom) · KITCH x 40 (grandma's pantry too) · STREET x 100 (houses, the bus) · CITY x 400 (the bank at
//    C-10 on the north side, the viaduct at C+60, the army) · BAKERY (0, -60) · SUPERMARKET (200, 0) · HOSPITAL (200, 60)
//    · SQUARE fair (0, 60) · HIGHWAY z -200 with the gas station at x 0 and the trucks · FARM (600, -260)
// =====================================================================
const TM: { st?: ReturnType<typeof CT.stage>; earth?: THREE.Mesh; moon?: THREE.Mesh; jup?: THREE.Mesh; sun?: THREE.Mesh; star?: THREE.Mesh; starGlow?: THREE.Sprite;
  iss?: THREE.Group; mtn?: THREE.Group; mtower?: THREE.Mesh; fan?: THREE.Group; chair?: THREE.Group; cars?: THREE.Group[]; ships?: THREE.Group[]; cube?: THREE.Group; ball?: THREE.Mesh; truckJets?: THREE.Mesh[]; ring?: THREE.Mesh; ring2?: THREE.Mesh;
  goods?: THREE.Group; goodsHalf?: THREE.Group; boxes?: THREE.Group; glass?: THREE.Group; window?: THREE.Mesh; bus?: THREE.Group; army?: THREE.Group; smoke?: THREE.Group } = {};
const STU: tm_V3 = [700, 0, 400], TM_ROOM: tm_V3 = [0, 0, 0], TM_KIT: tm_V3 = [40, 0, 0], TM_ST: tm_V3 = [100, 0, 0], TM_CITY: tm_V3 = [400, 0, 0], TM_MINI: tm_V3 = [900, 0, 0], TM_SP: tm_V3 = [0, 0, 3000];
const DN_BAK: tm_V3 = [0, 0, -60], DN_SUP: tm_V3 = [200, 0, 0], DN_HOS: tm_V3 = [200, 0, 60], DN_PRA: tm_V3 = [0, 0, 60], DN_HWY: tm_V3 = [0, 0, -200], DN_FARM: tm_V3 = [600, 0, -260];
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
interface TmLook { top: string; top2?: string; pants?: string; shoes?: string; hair: string; hairC?: string; hat?: string; dress?: string; glasses?: boolean; stache?: string; hood?: boolean; mask?: boolean; tired?: boolean; pack?: boolean; torn?: boolean; apron?: string; cross?: boolean }
const TM_LOOK: Record<string, TmLook> = {
  tuco: { top: '#e0342c', top2: '#fbfbfd', pants: '#26305a', shoes: '#ffffff', hair: 'messy', hairC: '#18141a' },
  tucor: { top: '#8a6440', pants: '#3a3a46', shoes: '#9a9aa4', hair: 'messy', hairC: '#18141a', tired: true, pack: true, torn: true },
  tucom: { top: '#26242c', top2: '#8a8a94', pants: '#2a2a32', shoes: '#5a5a64', hair: 'messy', hairC: '#18141a', hood: true, mask: true, tired: true, pack: true },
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
  tucog: { top: '#e0342c', top2: '#fbfbfd', pants: '#26305a', shoes: '#ffffff', hair: 'spiky', hairC: '#18141a', glasses: true },
  tucos: { top: '#e0342c', top2: '#f6c744', pants: '#26305a', shoes: '#f6c744', hair: 'spiky', hairC: '#18141a', glasses: true },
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
    if (k.startsWith('tuco') && !L.torn) { tmPath(g, [[222, 600], [378, 600], [400, 676], [200, 676]]); g.fillStyle = tmDark(top, 0.85); g.fill(); g.lineWidth = 8; g.strokeStyle = TM_INK; g.stroke();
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
    g.beginPath(); g.arc(HX, HY, R, 0, Math.PI * 2); const hg = g.createRadialGradient(HX - 55, HY - 62, 16, HX, HY, R); hg.addColorStop(0, '#ffffff'); hg.addColorStop(0.7, '#f3f2f7'); hg.addColorStop(1, '#c9c8d6'); g.fillStyle = hg; g.fill(); g.lineWidth = 12; g.strokeStyle = TM_INK; g.stroke();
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
  // ======================= IMAGINA SÓ, DINHEIRO: the new sets =======================
  // a painted text texture (signs on buildings)
  const sgn = (key: string, text: string, bg: string, fg: string, w = 1024, h = 256, font = 150) => tmTex('dn-sg-' + key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = fg; g.font = `900 ${font}px "Arial Black", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 8); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 14; g.strokeRect(0, 0, w, h); });
  // BANK (in the CITY, the block at C-10..C-2 on the north side, facing the avenue at z -10): blue glass front, BANCO sign, ATMs
  tmBox(b, 'dn-bankfront', tmFacade('bank', '#2a4a8a', '#7ab0e0', '#e8eef4'), [C[0] - 10.2, 0, -10.25], [C[0] - 1.8, 9, -10.02], 3);
  tmBox(b, 'dn-banksign', sgn('banco', 'BANCO', '#1f3f8f', '#ffffff'), [C[0] - 9.4, 3.4, -10.0], [C[0] - 2.6, 5.0, -9.92]);
  tmBox(b, 'dn-bankdoor', '#bfe0f4', [C[0] - 7.2, 0.16, -10.0], [C[0] - 4.8, 2.9, -9.96]); tmBox(b, 'dn-bankdf', '#e8eef4', [C[0] - 6.04, 0.16, -9.97], [C[0] - 5.96, 2.9, -9.94]);
  for (const x of [-9.6, -8.4, -3.6]) { tmBox(b, 'dn-atm', '#d8dce4', [C[0] + x, 0.16, -10.0], [C[0] + x + 0.8, 1.9, -9.6]); tmBox(b, 'dn-atms', '#3a7ad8', [C[0] + x + 0.15, 1.2, -9.61], [C[0] + x + 0.65, 1.6, -9.58]); }
  // a viaduct over the avenue at C+60 (the banner hangs on it in the night scenes)
  tmBox(b, 'dn-via', '#9a968e', [C[0] + 56, 6, -14], [C[0] + 64, 7.2, 14]); tmBox(b, 'dn-viar', '#7a766e', [C[0] + 56, 7.2, -14], [C[0] + 56.4, 8.2, 14]);
  for (const z of [-12, 12]) tmBox(b, 'dn-vip', '#8a867e', [C[0] + 59, 0, z - 0.6], [C[0] + 61, 6, z + 0.6]);
  // BAKERY (x 60): Dona Cida's padaria: tiles, a glass counter with bread, bread shelves on the back wall, the till, a chalkboard
  const BK = DN_BAK, bw = tmPlaster('bwall', '#f6e2b0', '#c8a060');
  tmBox(b, 'dn-bfloor', tmTiles('bfloor', '#f0e8d8', '#3a6a8a', 2), [BK[0] - 5, 0, -4], [BK[0] + 5, 0.05, 4], 1.2);
  tmBox(b, 'dn-bwall', bw, [BK[0] - 5, 0, -4.2], [BK[0] + 5, 3.2, -4], 3); tmBox(b, 'dn-bwall', bw, [BK[0] - 5.2, 0, -4.2], [BK[0] - 5, 3.2, 4], 3);
  tmBox(b, 'dn-bsign', sgn('padaria', 'PADARIA DA CIDA', '#c8402c', '#fff4d8', 1024, 160, 96), [BK[0] - 3, 2.5, -3.98], [BK[0] + 3, 3.0, -3.94]);
  const breadT = tmTex('dn-bread', 512, 128, (g, r) => { g.fillStyle = '#8a5a30'; g.fillRect(0, 0, 512, 128); for (let i = 0; i < 14; i++) { g.fillStyle = ['#e0a050', '#c8823a', '#f0c070'][i % 3]; g.beginPath(); g.ellipse(20 + i * 36, 70, 30, 22, 0, 0, 7); g.fill(); g.strokeStyle = '#6a3a1a'; g.lineWidth = 3; g.stroke();
    g.beginPath(); g.moveTo(10 + i * 36, 62); g.lineTo(30 + i * 36, 58); g.stroke(); } });
  for (const y of [1.0, 1.5, 2.0]) { tmBox(b, 'dn-bshelf', '#8a5a30', [BK[0] - 4.5, y - 0.05, -3.98], [BK[0] + 4.5, y, -3.6]); tmBox(b, 'dn-breads', breadT, [BK[0] - 4.4, y, -3.95], [BK[0] + 4.4, y + 0.28, -3.62], 2.2); }
  tmBox(b, 'dn-counter', '#c8a070', [BK[0] - 3.5, 0, -1.8], [BK[0] + 3.5, 0.9, -1.0]); tmBox(b, 'dn-ctop', '#efe6d6', [BK[0] - 3.55, 0.9, -1.85], [BK[0] + 3.55, 0.96, -0.95]);
  tmBox(b, 'dn-glass', '#cfe8f4', [BK[0] - 3.4, 0.96, -1.2], [BK[0] + 1.5, 1.5, -1.12]); tmBox(b, 'dn-cbread', breadT, [BK[0] - 3.3, 0.96, -1.7], [BK[0] + 1.4, 1.2, -1.25], 2);
  tmBox(b, 'dn-till', '#2e2a34', [BK[0] + 2.2, 0.96, -1.7], [BK[0] + 3.0, 1.3, -1.2]); tmBox(b, 'dn-tills', '#7ad08a', [BK[0] + 2.3, 1.2, -1.21], [BK[0] + 2.9, 1.28, -1.18]);
  tmBox(b, 'dn-chalk', tmTex('dn-chalkt', 256, 256, (g) => { g.fillStyle = '#2a3a2e'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#f4f0e0'; g.font = '900 34px Arial'; g.fillText('PÃO  0,80', 30, 70); g.fillText('LEITE 5,50', 30, 130); g.fillText('CAFÉ  3,00', 30, 190); g.strokeStyle = '#8a5a30'; g.lineWidth = 16; g.strokeRect(0, 0, 256, 256); }),
    [BK[0] - 4.98, 1.2, 1.0], [BK[0] - 4.94, 2.2, 2.0]);
  tmBox(b, 'dn-bdoor', '#cfe8f4', [BK[0] + 3.4, 0, -4.02], [BK[0] + 4.6, 2.3, -3.96]);
  // a pantry with cans in the KITCHEN (grandma's cupboard): free-standing, left of the counter
  const cansT = tmTex('dn-cans', 256, 256, (g, r) => { g.fillStyle = '#f4ead8'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 4; y++) { g.fillStyle = '#8a5a30'; g.fillRect(0, y * 64 + 58, 256, 6); for (let x = 0; x < 6; x++) { g.fillStyle = ['#c83a2a', '#2f6ad0', '#3aa05a', '#f6c744', '#e8e8e8'][(x + y * 2) % 5];
    g.fillRect(6 + x * 42, y * 64 + 14, 34, 44); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(6 + x * 42, y * 64 + 26, 34, 8); } } });
  tmBox(b, 'dn-pantry', '#7a4a2a', [K[0] - 2.7, 0, -4.0], [K[0] - 1.7, 2.2, -3.4]); tmBox(b, 'dn-pantryc', cansT, [K[0] - 2.62, 0.2, -3.42], [K[0] - 1.78, 2.1, -3.38]);
  // SUPERMARKET (x 200): interior 20 x 14 (aisles along z), the checkouts at the front (z +5), the glass front (z +7) with the sign,
  // the car park outside (z 7..22). Shelf goods are a separate group (TM.goods) so they can run out.
  const SU = DN_SUP;
  tmBox(b, 'dn-sfloor', tmTiles('sfloor', '#e8e8e4', '#d8d8d4', 2), [SU[0] - 10, 0, -7], [SU[0] + 10, 0.05, 7], 2);
  tmBox(b, 'dn-swall', tmPlaster('swall', '#e8e4dc', '#a8a49c'), [SU[0] - 10, 0, -7.2], [SU[0] + 10, 5, -7], 4); tmBox(b, 'dn-swall', tmPlaster('swall', '#e8e4dc', '#a8a49c'), [SU[0] - 10.2, 0, -7.2], [SU[0] - 10, 5, 7], 4);
  tmBox(b, 'dn-swall', tmPlaster('swall', '#e8e4dc', '#a8a49c'), [SU[0] + 10, 0, -7.2], [SU[0] + 10.2, 5, 7], 4);
  for (const x of [-6, -2, 2, 6]) { tmBox(b, 'dn-shelfb', '#d8dce4', [SU[0] + x - 0.5, 0, -5], [SU[0] + x + 0.5, 2.1, 2]); for (const y of [0.3, 0.75, 1.2, 1.65]) tmBox(b, 'dn-shelfp', '#9aa0ac', [SU[0] + x - 0.62, y - 0.04, -5], [SU[0] + x + 0.62, y, 2]); }
  for (const x of [-7, -3.5, 0, 3.5]) { tmBox(b, 'dn-check', '#3a3a44', [SU[0] + x, 0, 4], [SU[0] + x + 2, 0.9, 4.8]); tmBox(b, 'dn-belt', '#1e1e24', [SU[0] + x, 0.9, 4.1], [SU[0] + x + 2, 0.94, 4.7]); tmBox(b, 'dn-reg', '#e8e8ee', [SU[0] + x + 1.4, 0.94, 4.2], [SU[0] + x + 1.9, 1.3, 4.6]); }
  for (const x of [-9, -5, -1, 3, 7]) tmBox(b, 'dn-lampc', '#fbf7e8', [SU[0] + x, 4.6, -6], [SU[0] + x + 0.3, 4.7, 6]);
  tmBox(b, 'dn-sfront', tmFacade('sup', '#c8402c', '#9ac0d8', '#f4f2ee'), [SU[0] - 10, 3, 6.9], [SU[0] + 10, 6, 7.1], 3);
  tmBox(b, 'dn-ssign', sgn('super', 'SUPERMERCADO', '#f4f2ee', '#c8302a', 1024, 200, 110), [SU[0] - 6, 3.6, 7.1], [SU[0] + 6, 5.2, 7.2]);
  for (const x of [-10, -5, 0, 5, 9.6]) tmBox(b, 'dn-spost', '#4a4a54', [SU[0] + x, 0, 6.9], [SU[0] + x + 0.4, 3, 7.1]);
  tmBox(b, 'dn-park', tmAsphalt, [SU[0] - 14, 0, 7.1], [SU[0] + 14, 0.03, 24], 4); for (let x = -12; x < 14; x += 3) tmBox(b, 'dn-pline', '#f4f0e0', [SU[0] + x, 0.03, 12], [SU[0] + x + 0.12, 0.04, 17]);
  // HOSPITAL (x 200, z 60): a white block with a red cross, the entrance canopy, an ambulance
  const HO = DN_HOS;
  tmBox(b, 'dn-hosp', tmFacade('hosp', '#f0f0f4', '#8ab8d8', '#c8d0dc'), [HO[0] - 14, 0, HO[2] - 10], [HO[0] + 14, 15, HO[2] - 2], 3);
  tmBox(b, 'dn-hsign', sgn('hosp', 'HOSPITAL', '#f4f4f8', '#c8302a', 1024, 200, 120), [HO[0] - 5, 10.6, HO[2] - 1.98], [HO[0] + 5, 12.4, HO[2] - 1.92]);
  tmBox(b, 'dn-cross', '#d8302a', [HO[0] - 0.5, 12.8, HO[2] - 1.96], [HO[0] + 0.5, 14.8, HO[2] - 1.9]); tmBox(b, 'dn-cross', '#d8302a', [HO[0] - 1.5, 13.3, HO[2] - 1.96], [HO[0] + 1.5, 14.3, HO[2] - 1.9]);
  tmBox(b, 'dn-hcan', '#e8e8ee', [HO[0] - 4, 3, HO[2] - 2], [HO[0] + 4, 3.3, HO[2] + 2]); for (const x of [-3.8, 3.5]) tmBox(b, 'dn-hcp', '#c8ccd4', [HO[0] + x, 0, HO[2] + 1.7], [HO[0] + x + 0.3, 3, HO[2] + 2]);
  tmBox(b, 'dn-hdoor', '#bfe0f4', [HO[0] - 2, 0, HO[2] - 2.02], [HO[0] + 2, 2.6, HO[2] - 1.96]);
  tmBox(b, 'dn-hground', tmSidewalk, [HO[0] - 16, 0, HO[2] - 2], [HO[0] + 16, 0.08, HO[2] + 10], 1.5);
  tmBox(b, 'dn-amb', '#f4f4f8', [HO[0] + 7, 0.4, HO[2] + 3], [HO[0] + 12, 2.6, HO[2] + 5.2]); tmBox(b, 'dn-ambs', '#d8302a', [HO[0] + 7, 1.4, HO[2] + 5.2], [HO[0] + 12, 1.7, HO[2] + 5.22]);
  tmBox(b, 'dn-ambl', '#3a7ad8', [HO[0] + 10.6, 2.6, HO[2] + 3.6], [HO[0] + 11.4, 2.8, HO[2] + 4.6]);
  // SQUARE (x 0, z 60): the trading fair: paved square, striped stall tents with goods tables, trees, benches, a little church
  const PR = DN_PRA;
  tmBox(b, 'dn-pfloor', tmTiles('pra', '#d8c8a8', '#c8b898', 4), [PR[0] - 20, 0, PR[2] - 14], [PR[0] + 20, 0.06, PR[2] + 14], 3);
  const stripe = (key: string, a: string) => tmTex('dn-st-' + key, 256, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4f0e4' : a; g.fillRect(i * 32, 0, 32, 256); } });
  const goodsT = tmTex('dn-goods', 512, 128, (g, r) => { g.fillStyle = '#c8a070'; g.fillRect(0, 0, 512, 128); for (let i = 0; i < 22; i++) { const x = 10 + i * 23, k = i % 6; g.fillStyle = ['#f4efe0', '#f6c744', '#e0302a', '#3aa05a', '#8a5a30', '#2f6ad0'][k];
    if (k === 0) { g.beginPath(); g.ellipse(x + 8, 80, 9, 12, 0, 0, 7); g.fill(); } else if (k === 3) { g.beginPath(); g.arc(x + 8, 84, 11, 0, 7); g.fill(); } else g.fillRect(x, 60 + (k % 2) * 10, 18, 46 - (k % 2) * 10); } });
  [[-12, -6, '#d8302a'], [-4, -6, '#2f6ad0'], [4, -6, '#3aa05a'], [12, -6, '#f6a02a'], [-8, 5, '#8a4ac8'], [0, 5, '#d8302a'], [8, 5, '#2f6ad0']].forEach(([x, z, c], i) => {
    const X = PR[0] + (x as number), Z = PR[2] + (z as number);
    tmBox(b, 'dn-tent' + i, stripe('t' + i, c as string), [X - 2.6, 2.4, Z - 1.6], [X + 2.6, 2.55, Z + 1.6], 1);
    for (const [dx, dz] of [[-2.5, -1.5], [2.4, -1.5], [-2.5, 1.4], [2.4, 1.4]]) tmBox(b, 'dn-tpole', '#e8e4dc', [X + dx, 0, Z + dz], [X + dx + 0.08, 2.4, Z + dz + 0.08]);
    tmBox(b, 'dn-ttable', '#a87848', [X - 2.2, 0.8, Z - 0.6], [X + 2.2, 0.86, Z + 0.6]); tmBox(b, 'dn-tgoods', goodsT, [X - 2.1, 0.86, Z - 0.4], [X + 2.1, 1.12, Z + 0.4], 2);
    for (const dx of [-2.1, 2.0]) tmBox(b, 'dn-tleg', '#7a5028', [X + dx, 0, Z - 0.55], [X + dx + 0.1, 0.8, Z + 0.55]); });
  for (const [x, z] of [[-18, -12], [18, -12], [-18, 12], [18, 12], [-18, 0], [18, 0]]) CT.tree(b, PR[0] + x, PR[2] + z, { kind: 'round', h: 6, seed: 60 + x + z });
  for (const x of [-14, 14]) tmBox(b, 'dn-bench', '#8a5a30', [PR[0] + x - 1, 0.45, PR[2] + 11], [PR[0] + x + 1, 0.55, PR[2] + 11.5]);
  tmBox(b, 'dn-church', tmPlaster('church', '#f4ead4', '#c8b088'), [PR[0] - 5, 0, PR[2] - 24], [PR[0] + 5, 9, PR[2] - 16], 3); tmBox(b, 'dn-ctower', tmPlaster('church', '#f4ead4', '#c8b088'), [PR[0] - 1.6, 9, PR[2] - 21], [PR[0] + 1.6, 15, PR[2] - 17.8], 3);
  tmBox(b, 'dn-croof', '#b8502a', [PR[0] - 2, 15, PR[2] - 21.4], [PR[0] + 2, 15.6, PR[2] - 17.4]); tmBox(b, 'dn-cdoor', '#6a3a1a', [PR[0] - 1.2, 0, PR[2] - 16.06], [PR[0] + 1.2, 3.2, PR[2] - 15.96]);
  for (const x of [-20, -10, 10, 20]) CT.house(b, PR[0] + x, PR[2] + 22, { yaw: Math.PI, w: 9, d: 7, h: 7 + (x % 3), style: 3 + x / 10 });
  // HIGHWAY (z -200, along x from -300 to 900): two lanes, the gas station at x 0 (canopy, pumps, shop, price pole), trucks parked on the shoulder
  const HW = DN_HWY;
  tmBox(b, 'dn-hwy', tmAsphalt, [HW[0] - 300, 0, HW[2] - 4], [HW[0] + 900, 0.04, HW[2] + 4], 6);
  for (let x = -298; x < 900; x += 8) tmBox(b, 'dn-hdash', '#f4f0e0', [HW[0] + x, 0.04, HW[2] - 0.1], [HW[0] + x + 4, 0.05, HW[2] + 0.1]);
  for (const z of [-4.3, 4.1]) tmBox(b, 'dn-hline', '#f4f0e0', [HW[0] - 300, 0.04, HW[2] + z], [HW[0] + 900, 0.05, HW[2] + z + 0.2]);
  tmBox(b, 'dn-shoulder', '#a89a7a', [HW[0] - 300, 0, HW[2] + 4.3], [HW[0] + 900, 0.03, HW[2] + 7]);
  tmBox(b, 'dn-gpave', tmTiles('gpave', '#b8b8b0', '#acaca4', 2), [HW[0] - 14, 0, HW[2] - 22], [HW[0] + 14, 0.05, HW[2] - 4.3], 3);
  tmBox(b, 'dn-canopy', '#f4f2ee', [HW[0] - 10, 5, HW[2] - 17], [HW[0] + 10, 5.8, HW[2] - 7]); tmBox(b, 'dn-canband', '#2f8a4a', [HW[0] - 10.05, 5, HW[2] - 7.05], [HW[0] + 10.05, 5.5, HW[2] - 6.95]);
  for (const x of [-8, 8]) for (const z of [-15, -9]) tmBox(b, 'dn-cpole', '#d8d8d4', [HW[0] + x - 0.2, 0, HW[2] + z - 0.2], [HW[0] + x + 0.2, 5, HW[2] + z + 0.2]);
  for (const x of [-4, 4]) { tmBox(b, 'dn-pump', '#e8e4dc', [HW[0] + x - 0.5, 0, HW[2] - 12.5], [HW[0] + x + 0.5, 1.8, HW[2] - 11.5]); tmBox(b, 'dn-pumpg', '#2f8a4a', [HW[0] + x - 0.52, 1.3, HW[2] - 11.52], [HW[0] + x + 0.52, 1.8, HW[2] - 11.48]); }
  tmBox(b, 'dn-gshop', tmPlaster('gshop', '#f4f0e4', '#b8b0a0'), [HW[0] - 8, 0, HW[2] - 30], [HW[0] + 8, 4, HW[2] - 22], 3); tmBox(b, 'dn-gshopw', '#bfe0f4', [HW[0] - 6, 0.6, HW[2] - 22.02], [HW[0] + 4, 2.8, HW[2] - 21.96]);
  tmBox(b, 'dn-gsign', sgn('posto', 'POSTO', '#2f8a4a', '#ffffff', 512, 256, 130), [HW[0] - 15.6, 6, HW[2] - 5.3], [HW[0] + -12.4, 7.6, HW[2] - 5.2]); tmBox(b, 'dn-gspole', '#5a5a64', [HW[0] - 14.2, 0, HW[2] - 5.4], [HW[0] - 13.8, 6, HW[2] - 5]);
  tmBox(b, 'dn-gprice', tmTex('dn-gpt', 256, 256, (g) => { g.fillStyle = '#1e1e24'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#f4f0e0'; g.font = '900 40px Arial'; g.fillText('DIESEL', 20, 60); g.fillText('GASOL.', 20, 170); g.fillStyle = '#e0302a'; g.font = '900 52px Arial'; g.fillText('---', 150, 110); g.fillText('---', 150, 220); }),
    [HW[0] - 15.4, 3.6, HW[2] - 5.3], [HW[0] - 12.6, 5.8, HW[2] - 5.2]);
  tmBox(b, 'dn-closed', sgn('fech', 'FECHADO', '#e0302a', '#ffffff', 512, 160, 96), [HW[0] - 3, 3, HW[2] - 21.94], [HW[0] + 3, 4, HW[2] - 21.9]);
  for (let i = 0; i < 9; i++) CT.tree(b, HW[0] - 120 + i * 45, HW[2] - 40 - (i % 3) * 12, { kind: i % 2 ? 'round' : 'fat', h: 7 + (i % 3), seed: 80 + i });
  for (let i = 0; i < 9; i++) CT.tree(b, HW[0] - 100 + i * 45, HW[2] + 30 + (i % 2) * 10, { kind: 'round', h: 6 + (i % 2), seed: 90 + i });
  // trucks parked on the shoulder (a queue that stopped): cab + trailer
  const truckT = tmTex('dn-trailer', 512, 128, (g, r) => { g.fillStyle = '#d8d4cc'; g.fillRect(0, 0, 512, 128); g.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 16; i++) g.fillRect(i * 32, 0, 3, 128); g.fillStyle = '#c8402c'; g.fillRect(0, 100, 512, 10); });
  for (let i = 0; i < 6; i++) { const x = HW[0] + 40 + i * 19, z = HW[2] + 5.5, cab = ['#d8302a', '#2f6ad0', '#f6c744', '#3aa05a', '#f4f2ee', '#8a4ac8'][i];
    tmBox(b, 'dn-trl', truckT, [x, 0.9, z - 1.25], [x + 12, 4, z + 1.25], 4); tmBox(b, 'dn-cab' + i, cab, [x + 12.2, 0.6, z - 1.25], [x + 15, 3.4, z + 1.25]); tmBox(b, 'dn-cabw', '#8ac0e8', [x + 14.98, 2.1, z - 1.1], [x + 15.02, 3.1, z + 1.1]);
    for (const wx of [1.5, 9, 13.5]) for (const wz of [-1.3, 1.25]) tmBox(b, 'dn-wheel', '#1e1e24', [x + wx - 0.5, 0, z + wz - 0.05], [x + wx + 0.5, 1.0, z + wz + 0.1]); }
  // FARM (x 600, z -260): Uncle's sítio off the highway: dirt track, a house with a porch, a manioc field, fences, hills, a barn
  const FA = DN_FARM, dirt = tmPlaster('dirt', '#b88a5a', '#7a5030');
  tmBox(b, 'dn-track', dirt, [FA[0] - 2, 0, FA[2] - 30], [FA[0] + 2, 0.04, FA[2] + 56], 4);
  tmBox(b, 'dn-yard', dirt, [FA[0] - 14, 0, FA[2] - 34], [FA[0] + 14, 0.035, FA[2] - 18], 4);
  CT.house(b, FA[0], FA[2] - 30, { yaw: 0, w: 12, d: 8, h: 6.5, style: 1 }); tmBox(b, 'dn-porch', '#8a5a30', [FA[0] - 6, 0, FA[2] - 26], [FA[0] + 6, 0.3, FA[2] - 23.6]);
  tmBox(b, 'dn-porchr', '#a8744a', [FA[0] - 6, 2.9, FA[2] - 26], [FA[0] + 6, 3.1, FA[2] - 23.4]); for (const x of [-5.9, -2, 2, 5.7]) tmBox(b, 'dn-porchp', '#7a4a2a', [FA[0] + x, 0.3, FA[2] - 23.7], [FA[0] + x + 0.2, 2.9, FA[2] - 23.5]);
  tmBox(b, 'dn-barn', tmPlanks('barn', ['#a8402a', '#983a26']), [FA[0] + 20, 0, FA[2] - 34], [FA[0] + 30, 5, FA[2] - 26], 3); tmBox(b, 'dn-barnr', '#5a3a2a', [FA[0] + 19.6, 5, FA[2] - 34.4], [FA[0] + 30.4, 5.6, FA[2] - 25.6]);
  for (let r = 0; r < 7; r++) for (let k = 0; k < 9; k++) CT.tree(b, FA[0] - 24 + k * 2.2, FA[2] - 12 + r * 2.4, { kind: 'bush', h: 1.1 + ((r + k) % 3) * 0.15, seed: 200 + r * 9 + k });
  for (let z = -16; z < 56; z += 2.5) for (const x of [-3, 3]) tmBox(b, 'dn-fpost', '#7a5028', [FA[0] + x, 0, FA[2] + z], [FA[0] + x + 0.12, 1.2, FA[2] + z + 0.12]);
  for (const x of [-3, 3]) for (const y of [0.6, 1.0]) tmBox(b, 'dn-frail', '#8a6038', [FA[0] + x, y, FA[2] - 16], [FA[0] + x + 0.08, y + 0.06, FA[2] + 56]);
  for (let i = 0; i < 8; i++) CT.tree(b, FA[0] + 14 + (i % 4) * 6, FA[2] - 4 + Math.floor(i / 4) * 8, { kind: i % 2 ? 'fat' : 'round', h: 6 + (i % 3), seed: 300 + i });
  for (const [x, z, r] of [[-60, -90, 50], [40, -110, 60], [110, -70, 40]]) { const hl = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), CT.mat('tm-hill', { map: CT.paint.rep(tmGrassT, 6, 6) })); hl.scale.set(1, 0.35, 1); hl.position.set(FA[0] + x, 0, FA[2] + z); st.add(hl); }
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
  // ======================= DINHEIRO: moving / switchable pieces =======================
  const SU2 = DN_SUP, goodsT2 = tmTex('dn-pack', 512, 128, (g, r) => { g.fillStyle = '#f4f2ee'; g.fillRect(0, 0, 512, 128); for (let i = 0; i < 16; i++) { const c = ['#e0302a', '#f6c744', '#2f6ad0', '#3aa05a', '#f08a2a', '#8a4ac8', '#f4f2ee'][i % 7]; g.fillStyle = c; g.fillRect(4 + i * 32, 18 + (i % 3) * 8, 26, 110);
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(8 + i * 32, 40 + (i % 3) * 8, 18, 10); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 2; g.strokeRect(4 + i * 32, 18 + (i % 3) * 8, 26, 110); } });
  const pm = CT.mat('dn-packm', { map: goodsT2 });
  const mkGoods = (keep: (i: number) => boolean) => { const gr = new THREE.Group(); let i = 0;
    for (const x of [-6, -2, 2, 6]) for (const side of [-1, 1]) for (const y of [0.3, 0.75, 1.2, 1.65]) { if (keep(i++)) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.38, 7), pm); m.position.set(SU2[0] + x + side * 0.42, y + 0.19, -1.5); gr.add(m); } }
    st.add(gr); return gr; };
  TM.goods = mkGoods(() => true); TM.goodsHalf = mkGoods((i) => i % 3 === 0);
  // cardboard boxes on the floor (empty shelves) and broken glass at the front (the looting night)
  TM.boxes = new THREE.Group(); for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.5), CT.mat('dn-cardb', '#c89a5a')); m.position.set(SU2[0] - 8 + (i * 1.3) % 16, 0.2, -4 + ((i * 2.7) % 8)); m.rotation.y = i; TM.boxes.add(m); } st.add(TM.boxes);
  TM.glass = new THREE.Group(); for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.3 + (i % 3) * 0.2, 0.02, 0.2 + (i % 2) * 0.2), new THREE.MeshBasicMaterial({ color: '#cfe8f4' })); m.position.set(SU2[0] - 6 + (i * 0.47) % 12, 0.06, 7.4 + (i * 0.73) % 3); m.rotation.y = i * 1.3; TM.glass.add(m); } st.add(TM.glass);
  TM.window = new THREE.Mesh(new THREE.BoxGeometry(20, 3, 0.08), new THREE.MeshBasicMaterial({ color: '#bcdcec', transparent: true, opacity: 0.35 })); TM.window.position.set(SU2[0], 1.5, 7.0); st.add(TM.window);
  // a city bus (on the STREET)
  TM.bus = new THREE.Group(); { const body = new THREE.Mesh(new THREE.BoxGeometry(11, 2.8, 2.5), CT.mat('dn-bus', '#f6c744')); body.position.y = 1.8; body.castShadow = true;
    const win = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.9, 2.56), CT.mat('dn-busw', '#8ac0e8')); win.position.y = 2.4; const band = new THREE.Mesh(new THREE.BoxGeometry(11.02, 0.25, 2.54), CT.mat('dn-busb', '#2f6ad0')); band.position.y = 1.5;
    TM.bus.add(body, win, band); for (const x of [-3.5, 3.5]) for (const z of [-1.2, 1.2]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 16).rotateX(Math.PI / 2), CT.mat('dn-wheel', '#1e1e24')); wh.position.set(x, 0.5, z); TM.bus.add(wh); } }
  TM.bus.visible = false; st.add(TM.bus);
  // the army (CITY, day 30): two olive trucks and a jeep; hidden by default
  TM.army = new THREE.Group(); [[C[0] + 22, 3], [C[0] + 36, -3]].forEach(([x, z]) => { const g = new THREE.Group(); const cab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.4, 2.4), CT.mat('dn-ol', '#4a5a34')); cab.position.set(3.4, 1.6, 0);
    const bed = new THREE.Mesh(new THREE.BoxGeometry(5, 2.8, 2.5), CT.mat('dn-olc', '#5a6a40')); bed.position.set(-0.6, 2, 0); g.add(cab, bed); for (const wx of [-2, 0.4, 3.4]) for (const wz of [-1.2, 1.2]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.35, 14).rotateX(Math.PI / 2), CT.mat('dn-wheel', '#1e1e24')); wh.position.set(wx, 0.55, wz); g.add(wh); }
    g.position.set(x, 0, z); TM.army!.add(g); }); TM.army.visible = false; st.add(TM.army);
  // smoke columns (city night): soft grey cones
  TM.smoke = new THREE.Group(); [[C[0] + 70, -40, 30], [C[0] - 40, -50, 24], [C[0] + 110, 30, 34]].forEach(([x, z, h]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(h * 0.25, h, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#4a4650', transparent: true, opacity: 0.45, depthWrite: false })); m.position.set(x, h / 2 + 8, z); TM.smoke!.add(m); });
  TM.smoke.visible = false; st.add(TM.smoke);
  return st;
};

// ---------------------------------------------------------------- world test (world.json)
const dnHide = () => { for (const k of ['goods', 'goodsHalf', 'boxes', 'glass', 'bus', 'army', 'smoke'] as const) if (TM[k]) TM[k]!.visible = false; if (TM.ball) TM.ball.visible = false; if (TM.cars) TM.cars.forEach((c) => (c.visible = false)); };
CT.shots([
  { id: 'test-cast', fn(t: number) { const st = TM.st!; dnHide(); st.light('day', { view: [0.3, -1] }); st.look(tmAdd(TM_ST, [0, 1.6, 11]), tmAdd(TM_ST, [0, 1.2, 0]), 48, 0);
    ['tuco', 'tucor', 'tucom', 'vovo', 'mae', 'cida', 'biel', 'ger', 'tio', 'enf', 'sold', 'cara1', 'cara2', 'mot'].forEach((k, i) => tmPerson(st, i + 1, k, tmAdd(TM_ST, [-6.5 + i * 1.0, 0, (i % 2) * 0.6]), 1.6, { e: i % 3 ? 'dot' : 'wide', m: i % 2 ? 'smile' : 'open' })); } },
  { id: 'test-bank', fn(t: number) { const st = TM.st!; dnHide(); st.light('day', { view: [0.2, -1] }); st.look(tmAdd(TM_CITY, [-6, 2.2, 2]), tmAdd(TM_CITY, [-6, 2.5, -10]), 46, 0);
    for (let i = 0; i < 8; i++) tmPerson(st, i + 1, ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'mae', 'tuco'][i], tmAdd(TM_CITY, [-12 + i * 1.1, 0.16, -8.8 + (i % 2) * 0.3]), 1.6, { e: 'wide', m: 'o', a: [20, 120] }); } },
  { id: 'test-bakery', fn(t: number) { const st = TM.st!; dnHide(); st.light('store'); st.look(tmAdd(DN_BAK, [0, 1.7, 4]), tmAdd(DN_BAK, [0, 1.2, -2]), 50, 0);
    tmPerson(st, 1, 'cida', tmAdd(DN_BAK, [-1, 0, -2.6]), 1.6, { e: 'wide', m: 'o' }); tmPerson(st, 2, 'mae', tmAdd(DN_BAK, [1, 0, 0.6]), 1.65, { e: 'angry', m: 'open', a: [10, 100] }); } },
  { id: 'test-super', fn(t: number) { const st = TM.st!; dnHide(); TM.goodsHalf!.visible = true; TM.boxes!.visible = true; st.light('night'); st.look(tmAdd(DN_SUP, [3, 2.4, 20]), tmAdd(DN_SUP, [0, 2.4, 6]), 46, 0);
    TM.glass!.visible = true; tmPerson(st, 1, 'tucor', tmAdd(DN_SUP, [3, 0, 14]), 1.6, { e: 'half', m: 'flat' }); tmPerson(st, 2, 'cara1', tmAdd(DN_SUP, [-2, 0, 9]), 1.7, { e: 'angry', m: 'grin', a: [60, 60] }); } },
  { id: 'test-shelves', fn(t: number) { const st = TM.st!; dnHide(); TM.goods!.visible = true; st.light('store'); st.look(tmAdd(DN_SUP, [-4, 1.6, 5]), tmAdd(DN_SUP, [-4, 1.2, -4]), 50, 0);
    tmPerson(st, 1, 'tuco', tmAdd(DN_SUP, [-4, 0, 1]), 1.6, {}); } },
  { id: 'test-hwy', fn(t: number) { const st = TM.st!; dnHide(); st.light('golden', { view: [1, -0.3] }); st.look(tmAdd(DN_HWY, [-22, 3, 14]), tmAdd(DN_HWY, [10, 2, -10]), 50, 0); } },
  { id: 'test-trucks', fn(t: number) { const st = TM.st!; dnHide(); st.light('day', { view: [1, 0] }); st.look(tmAdd(DN_HWY, [30, 2.2, 0]), tmAdd(DN_HWY, [90, 2, 6]), 46, 0); } },
  { id: 'test-fair', fn(t: number) { const st = TM.st!; dnHide(); st.light('day', { view: [0, -1] }); st.look(tmAdd(DN_PRA, [0, 4, 22]), tmAdd(DN_PRA, [0, 1.5, -2]), 52, 0);
    tmPerson(st, 1, 'tucor', tmAdd(DN_PRA, [-1, 0, 7]), 1.6, { e: 'dot', m: 'open', a: [90, 10] }); tmPerson(st, 2, 'biel', tmAdd(DN_PRA, [1, 0, 7]), 1.5, { e: 'half', m: 'flat' }); } },
  { id: 'test-farm', fn(t: number) { const st = TM.st!; dnHide(); st.light('day', { view: [0, -1] }); st.look(tmAdd(DN_FARM, [6, 3, 6]), tmAdd(DN_FARM, [0, 2, -24]), 52, 0);
    tmPerson(st, 1, 'tio', tmAdd(DN_FARM, [1, 0.3, -24.5]), 1.75, { m: 'open', a: [10, 100] }); tmPerson(st, 2, 'tucor', tmAdd(DN_FARM, [-1, 0, -21]), 1.6, {}); } },
  { id: 'test-hosp', fn(t: number) { const st = TM.st!; dnHide(); st.light('golden', { view: [0, -1] }); st.look(tmAdd(DN_HOS, [4, 2.5, 16]), tmAdd(DN_HOS, [0, 5, 0]), 54, 0); tmPerson(st, 1, 'enf', tmAdd(DN_HOS, [-1, 0.08, 2]), 1.65, {}); } },
  { id: 'test-night', fn(t: number) { const st = TM.st!; dnHide(); TM.army!.visible = true; TM.smoke!.visible = true; st.light('night', { view: [1, 0] }); st.look(tmAdd(TM_CITY, [10, 2.4, 5]), tmAdd(TM_CITY, [50, 4, 0]), 50, 0);
    tmPerson(st, 1, 'tucom', tmAdd(TM_CITY, [16, 0, -6]), 1.6, { e: 'angry', m: 'flat' }); tmPerson(st, 2, 'sold', tmAdd(TM_CITY, [26, 0, 0]), 1.75, {}); tmPerson(st, 3, 'sold', tmAdd(TM_CITY, [28, 0, -1]), 1.75, {}); } },
], tmInit, (t, u, shot) => shot.fn(t));

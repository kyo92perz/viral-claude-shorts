// <lines>
const IM_LINES = [{"who": "im_narr", "t0": 0.3, "t1": 8.64}, {"who": "im_narr", "t0": 9.44, "t1": 16.841}, {"who": "im_narr", "t0": 17.641, "t1": 24.672}, {"who": "im_narr", "t0": 25.672, "t1": 32.258}, {"who": "im_tuco", "t0": 32.858, "t1": 36.508}, {"who": "im_narr", "t0": 37.108, "t1": 43.491}, {"who": "im_narr", "t0": 44.091, "t1": 52.128}, {"who": "im_narr", "t0": 52.728, "t1": 65.858}, {"who": "im_narr", "t0": 66.658, "t1": 73.366}, {"who": "im_narr", "t0": 74.166, "t1": 83.457}, {"who": "im_tuco", "t0": 84.257, "t1": 89.544}, {"who": "im_narr", "t0": 90.344, "t1": 96.942}, {"who": "im_med", "t0": 97.542, "t1": 100.2}, {"who": "im_narr", "t0": 101.2, "t1": 112.242}, {"who": "im_narr", "t0": 113.042, "t1": 117.833}, {"who": "im_narr", "t0": 118.833, "t1": 122.415}, {"who": "im_mae", "t0": 123.015, "t1": 126.223}, {"who": "im_tuco", "t0": 126.823, "t1": 131.624}, {"who": "im_narr", "t0": 132.424, "t1": 139.372}, {"who": "im_narr", "t0": 140.372, "t1": 147.945}, {"who": "im_narr", "t0": 148.545, "t1": 157.056}, {"who": "im_biel", "t0": 157.656, "t1": 163.313}, {"who": "im_narr", "t0": 164.113, "t1": 174.607}, {"who": "im_narr", "t0": 175.507, "t1": 183.964}, {"who": "im_narr", "t0": 184.564, "t1": 190.205}, {"who": "im_pai", "t0": 190.805, "t1": 199.252}, {"who": "im_tuco", "t0": 200.252, "t1": 202.349}, {"who": "im_vo", "t0": 203.349, "t1": 208.984}, {"who": "im_tuco", "t0": 209.984, "t1": 213.118}, {"who": "im_narr", "t0": 214.118, "t1": 218.619}, {"who": "im_narr", "t0": 219.419, "t1": 227.775}, {"who": "im_narr", "t0": 228.775, "t1": 234.788}, {"who": "im_narr", "t0": 235.588, "t1": 245.537}, {"who": "im_narr", "t0": 246.137, "t1": 254.642}, {"who": "im_narr", "t0": 255.442, "t1": 265.235}, {"who": "im_narr", "t0": 266.235, "t1": 276.773}, {"who": "im_narr", "t0": 277.573, "t1": 284.146}, {"who": "im_narr", "t0": 284.946, "t1": 294.652}, {"who": "im_narr", "t0": 295.252, "t1": 303.511}, {"who": "im_narr", "t0": 304.311, "t1": 315.505}, {"who": "im_narr", "t0": 316.305, "t1": 325.112}, {"who": "im_narr", "t0": 325.912, "t1": 332.495}, {"who": "im_narr", "t0": 333.095, "t1": 340.626}, {"who": "im_narr", "t0": 341.226, "t1": 347.61}, {"who": "im_narr", "t0": 348.21, "t1": 353.505}, {"who": "im_narr", "t0": 354.305, "t1": 362.347}, {"who": "im_narr", "t0": 363.347, "t1": 369.593}, {"who": "im_mae", "t0": 370.393, "t1": 372.666}, {"who": "im_narr", "t0": 373.666, "t1": 376.985}, {"who": "im_narr", "t0": 377.585, "t1": 387.642}, {"who": "im_med", "t0": 388.442, "t1": 391.307}, {"who": "im_narr", "t0": 392.307, "t1": 398.31}, {"who": "im_tuco", "t0": 399.11, "t1": 400.496}, {"who": "im_narr", "t0": 401.496, "t1": 406.504}, {"who": "im_narr", "t0": 407.104, "t1": 415.089}, {"who": "im_narr", "t0": 415.889, "t1": 422.649}, {"who": "im_narr", "t0": 423.649, "t1": 432.023}, {"who": "im_narr", "t0": 433.023, "t1": 442.05}, {"who": "im_narr", "t0": 442.85, "t1": 452.436}, {"who": "im_narr", "t0": 453.236, "t1": 461.019}, {"who": "im_narr", "t0": 461.619, "t1": 465.778}];
// </lines>
// =====================================================================
//  IMAGINA SÓ, AFTER DEATH (2.5D): every scene poses the camera, the light, the cast and the props from t. World in
//  world-cartoon.ts, shot list and titles in tools/make-scenes.py. Heights in metres. Tuco's spirit = 'tucog' (no shadow,
//  a soft blue halo, a slow float). HUD: "DIA n • moment".
// =====================================================================
type tmS = ReturnType<typeof CT.stage>;
const tK = (s: Scene, id: string, f = s.t0 + 0.6) => s.keys?.find((k) => k.id === id)?.t ?? f;
const tE = (u: number) => u * u * (3 - 2 * u);
const tL = (a: tm_V3, b: tm_V3, k: number): tm_V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const tC = (x: number) => Math.min(1, Math.max(0, x));
// who is speaking: the mouth opens and closes on that speaker's words
const tTalk = (who: string, t: number, rest = 'smile') => (IM_LINES.some((l: any) => l.who === who && t >= l.t0 && t <= l.t1) ? (Math.floor(t * 8) % 2 ? 'open' : rest) : rest);
// camera: from (p0, q0) to (p1, q1) through the scene; shake after an impact (sign flips every frame, 7 frames)
const tCam = (st: tmS, u: number, p0: tm_V3, p1: tm_V3, q0: tm_V3, q1: tm_V3, fov = 40, roll = 2, shake: [number, number, number] | null = null) => {
  let p = tL(p0, p1, tE(u)), q = tL(q0, q1, tE(u));
  if (shake) { const d0 = shake[0] - shake[1]; if (d0 >= 0) fov -= 7 * (d0 < 0.15 ? d0 / 0.15 : Math.max(0, 1 - (d0 - 0.15) / 0.7)); }
  if (shake) { const [t, t0, a] = shake, d = t - t0; if (d >= 0 && d < 0.3) { const sg = Math.floor(d * 24) % 2 ? 1 : -1, k = a * (1 - d / 0.3); p = [p[0] + sg * k, p[1] + sg * k * 0.5, p[2]]; q = [q[0] + sg * k, q[1] + sg * k * 0.5, q[2]]; } }
  tFov = fov; st.look(p, q, fov, roll);
};
// the HUD: "DIA n • height" on a plate in front of the camera, top centre (call after tCam; no lens blur in those shots)
let tFov = 40;
const tHud = (st: tmS, d: string, h: string) => { const cam = st.cam; cam.updateMatrixWorld(); const D = 2.2, hh = D * Math.tan((tFov * Math.PI) / 360), ww = hh * (16 / 9);
  const f = new THREE.Vector3(), r = new THREE.Vector3(), up = new THREE.Vector3(); cam.getWorldDirection(f); r.setFromMatrixColumn(cam.matrixWorld, 0); up.setFromMatrixColumn(cam.matrixWorld, 1);
  const at = cam.position.clone().addScaledVector(f, D).addScaledVector(up, hh * 0.74); const text = `DIA ${d}  •  ${h}`;
  const cw = 1400, ch = 180; st.card({ key: 'tm-hud-' + text, cw, ch, at: [at.x, at.y, at.z], w: ww * 0.8, h: (ww * 0.8 * ch) / cw, draw: (p: any) => { const g: CanvasRenderingContext2D = p.g;
    g.fillStyle = '#1e2350'; g.beginPath(); (g as any).roundRect(4, 4, cw - 8, ch - 8, 40); g.fill(); g.fillStyle = '#fbf7ef'; g.beginPath(); (g as any).roundRect(14, 14, cw - 28, ch - 28, 32); g.fill();
    g.fillStyle = '#1e2350'; g.beginPath(); (g as any).roundRect(14, 14, 380, ch - 28, 32); g.fill(); g.font = '900 96px "Arial Black", Arial, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'center';
    g.fillStyle = '#f6c744'; g.fillText(`DIA ${d}`, 204, ch / 2 + 4); g.fillStyle = '#e0302a'; g.fillText(h, 400 + (cw - 414) / 2, ch / 2 + 4); } }); };
// speed lines in front of the camera (growth, impacts): k = strength 0..1 (call after tCam)
const tSpeed = (st: tmS, k: number) => { if (k <= 0.02) return; const cam = st.cam; cam.updateMatrixWorld(); const D = 2.0, hh = D * Math.tan((tFov * Math.PI) / 360), ww = hh * (16 / 9);
  const f = new THREE.Vector3(); cam.getWorldDirection(f); const at = cam.position.clone().addScaledVector(f, D); const q = Math.round(k * 8) / 8;
  st.card({ key: 'tm-speed-' + q, cw: 960, ch: 540, at: [at.x, at.y, at.z], w: ww * 2, h: hh * 2, draw: (p: any) => { const g: CanvasRenderingContext2D = p.g; g.clearRect(0, 0, 960, 540);
    for (let i = 0; i < 46; i++) { const a = (i / 46) * Math.PI * 2 + (i % 3) * 0.05, r0 = 300 - q * 60 + (i % 4) * 18, r1 = 620; g.strokeStyle = `rgba(255,255,255,${0.55 * q})`; g.lineWidth = 3 + (i % 3) * 3;
      g.beginPath(); g.moveTo(480 + Math.cos(a) * r0, 270 + Math.sin(a) * r0 * 0.62); g.lineTo(480 + Math.cos(a) * r1, 270 + Math.sin(a) * r1 * 0.62); g.stroke(); } } }); };
const tBurst = (t: number, t0: number, len = 0.9) => (t < t0 ? 0 : Math.max(0, 1 - (t - t0) / len));
const tP = (B: tm_V3, x: number, y: number, z: number): tm_V3 => [B[0] + x, B[1] + y, B[2] + z];
// a text sign card (rounded plate, big letters)
const tSign = (st: tmS, key: string, text: string, at: tm_V3, w: number, bg = '#f6c744', fg = '#1e2350', on: boolean | number = true) => {
  if (on === false) return; if (typeof on === 'number') { const d = (st as any).t - on; if (d < 0) return; if (d < 0.35) { const k = d / 0.35; w *= Math.round((1 + 0.25 * Math.sin(k * Math.PI)) * Math.min(1, k * 2.2) * 20) / 20 || 0.05; } }
  const cw = Math.max(400, text.length * 64 + 120), ch = 200;
  st.card({ key: `tm-sign-${key}-${text}`, cw, ch, at, w, h: (w * ch) / cw, draw: (p: any) => {
    const g: CanvasRenderingContext2D = p.g; g.fillStyle = '#1e2350'; g.beginPath(); (g as any).roundRect(6, 6, cw - 12, ch - 12, 40); g.fill();
    g.fillStyle = bg; g.beginPath(); (g as any).roundRect(18, 16, cw - 36, ch - 34, 32); g.fill();
    g.fillStyle = fg; let fs = 112; g.font = `900 ${fs}px "Arial Black", Arial, sans-serif`; const mw = g.measureText(text).width; if (mw > cw - 80) { fs = Math.floor(fs * (cw - 80) / mw); g.font = `900 ${fs}px "Arial Black", Arial, sans-serif`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, cw / 2, ch / 2 + 6);
  } });
};
// a picture card drawn with the canvas (props, diagrams); fn draws on a cw x ch canvas
const tPic = (st: tmS, key: string, at: tm_V3, w: number, cw: number, ch: number, fn: (g: CanvasRenderingContext2D) => void) =>
  st.card({ key: 'tm-pic-' + key, cw, ch, at, w, h: (w * ch) / cw, draw: (p: any) => fn(p.g) });
// glowing star halo card (for the star scenes)
const tGlow = (st: tmS, at: tm_V3, w: number, hot: number) => tPic(st, 'glow' + Math.round(hot * 10), at, w, 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, `rgba(255,${200 + 40 * hot},${80 + 100 * hot},${0.6 * hot})`); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
// ---------------------------------------------------------------- speed helpers
// running: pumping arms, fast legs (rate = radians per second of the stride); walking: small swing
const tRun = (t: number, rate = 14, e = 'angry', m = 'grin'): TmPose => { const q = Math.sin(t * rate); return { e, m, a: [25 + Math.max(0, q) * 75, 25 + Math.max(0, -q) * 75], w: t * rate }; };
const tWalk = (t: number, rate = 5, e = 'dot', m = 'smile'): TmPose => ({ e, m, a: [10 + Math.sin(t * rate) * 14, 10 - Math.sin(t * rate) * 14], w: t * rate });
// a runner along +x on base B (lane z) at v m/s from x0; the camera rides beside him (d = distance, hgt = height, lead = ahead)
const tRide = (st: tmS, t: number, u: number, s: Scene, B: tm_V3, x0: number, v: number, z: number, d = 5, hgt = 1.3, lead = 0.8, fov = 42, shake: [number, number, number] | null = null) => {
  const x = x0 + v * (t - s.t0); const p = tP(B, x + lead, hgt, z + d), q = tP(B, x + lead * 0.4, 1.0, z); tCam(st, u, p, p, q, q, fov, 2, shake); return x; };
// a full-frame flash card in front of the camera (k 0..1, colour)
const tFlash = (st: tmS, k: number, col = '255,255,255') => { if (k <= 0.02) return; const cam = st.cam; cam.updateMatrixWorld(); const D = 1.5, hh = D * Math.tan((tFov * Math.PI) / 360), ww = hh * (16 / 9);
  const f = new THREE.Vector3(); cam.getWorldDirection(f); const at = cam.position.clone().addScaledVector(f, D); const q = Math.round(k * 10) / 10;
  st.card({ key: `tm-flash-${col}-${q}`, cw: 64, ch: 36, at: [at.x, at.y, at.z], w: ww * 2.2, h: hh * 2.2, draw: (p: any) => { const g: CanvasRenderingContext2D = p.g; g.clearRect(0, 0, 64, 36); g.fillStyle = `rgba(${col},${q})`; g.fillRect(0, 0, 64, 36); } }); };
const INK = '#1e2350';
const ol = (g: CanvasRenderingContext2D, w = 8) => { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; };
const tTxt = (g: CanvasRenderingContext2D, txt: string, x: number, y: number, size: number, col = INK) => { g.font = `900 ${size}px "Arial Black", Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, x, y); };
// ---------------------------------------------------------------- helpers for this episode
const Q = MT_QUADRA, H = MT_HROOM, CR = MT_CORR, P = MT_CAP, CM = MT_CEM, TU = MT_TUN, HV = MT_CEU, U = STU, K = TM_KIT, S = TM_ST, RM = TM_ROOM;
const tLie = (st: tmS, k: string, at: tm_V3, w: number, P: TmPose) => { const d = tmDraw(k, P); st.card({ key: 'mt-lying-' + d.key, cw: 1000, ch: 600, at, w, h: w * 0.6, draw: (p: any) => { p.rot = [-Math.PI / 2, 300, 500, 180, -200]; d.draw(p, 0); } }); };
// the spirit: halo + the blue Tuco, floating (bob) with no shadow
const tGhost = (st: tmS, t: number, at: tm_V3, h: number, P: TmPose, halo = 1) => { const y = at[1] + Math.sin(t * 2.2) * 0.06 * h;
  if (halo > 0) tGlow(st, [at[0], y + h * 0.55, at[2] - 0.05], h * 1.9 * halo, 0.7); tmPerson(st, 9, 'tucog', [at[0], y, at[2]], h, P, false); };
const tFloat = (t: number, e = 'wide', m = 'o'): TmPose => ({ e, m, a: [35 + Math.sin(t * 2) * 10, 35 - Math.sin(t * 2) * 10] });
// a studio title card (big words on the navy studio wall)
const tStudio = (st: tmS, u: number, push = 2) => { st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 24), tP(U, 0, 6, 24 - push), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0); };
const tAppear = (t: number, t0: number) => (t < t0 ? 0 : Math.min(1, (t - t0) / 0.35));
// pictures
const tEcg = (g: CanvasRenderingContext2D, ph: number, flat: boolean, bpm: string) => { g.fillStyle = '#06140e'; g.fillRect(0, 0, 640, 360); g.strokeStyle = 'rgba(80,200,120,.18)'; g.lineWidth = 2; for (let x = 0; x < 640; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 360); g.stroke(); }
  g.strokeStyle = flat ? '#ff5a4a' : '#5aff8a'; g.lineWidth = 7; g.beginPath(); for (let x = 0; x <= 640; x += 4) { const q = ((x / 640) * 3 + ph) % 1; const y = flat ? 190 : 190 - (q > 0.42 && q < 0.46 ? 130 : q > 0.46 && q < 0.5 ? -60 : q > 0.6 && q < 0.7 ? 20 : 0); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  tTxt(g, bpm, 540, 60, 54, flat ? '#ff5a4a' : '#5aff8a'); };
const tBrain = (g: CanvasRenderingContext2D, k: number) => { g.clearRect(0, 0, 600, 500); const gr = g.createRadialGradient(300, 240, 20, 300, 240, 300); gr.addColorStop(0, `rgba(255,240,150,${0.9 * k})`); gr.addColorStop(1, 'rgba(255,240,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, 600, 500);
  ol(g, 12); g.fillStyle = `rgb(${200 + 40 * k},${130 + 60 * k},${170 + 40 * k})`; g.beginPath(); g.ellipse(300, 250, 220, 160, 0, 0, 7); g.fill(); g.stroke(); g.lineWidth = 8;
  for (const [x, y, r] of [[200, 200, 50], [300, 170, 60], [400, 210, 50], [240, 300, 55], [360, 300, 55]]) { g.beginPath(); g.arc(x, y, r, 0.3, 2.8); g.stroke(); } g.beginPath(); g.moveTo(300, 92); g.lineTo(300, 400); g.stroke(); };
const tSpike = (g: CanvasRenderingContext2D, k: number) => { g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, 900, 500); ol(g, 6); g.strokeRect(60, 40, 800, 380); tTxt(g, 'ATIVIDADE DO CÉREBRO', 450, 460, 40);
  g.strokeStyle = '#e0302a'; g.lineWidth = 9; g.beginPath(); const n = Math.floor(k * 200); for (let i = 0; i <= n; i++) { const x = 60 + i * 4, y = i < 120 ? 300 + Math.sin(i * 0.9) * 18 : i < 150 ? 360 + Math.sin(i) * 6 : i < 175 ? 360 - (i - 150) * 11 : 85 + Math.sin(i * 1.7) * 20; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.fillStyle = INK; g.fillRect(540, 40, 6, 380); tTxt(g, 'CORAÇÃO PAROU', 640, 70, 26, '#e0302a'); };
const tClk = (g: CanvasRenderingContext2D, k: number) => { g.clearRect(0, 0, 500, 500); ol(g, 14); g.fillStyle = '#fbf7ef'; g.beginPath(); g.arc(250, 250, 220, 0, 7); g.fill(); g.stroke();
  g.fillStyle = 'rgba(224,48,42,.6)'; g.beginPath(); g.moveTo(250, 250); g.arc(250, 250, 200, -Math.PI / 2 + (4 / 10) * 2 * Math.PI * Math.min(1, k * 1.5), -Math.PI / 2 + (6 / 10) * 2 * Math.PI * k); g.fill();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * 0.6283; tTxt(g, String(i), 250 + Math.cos(a) * 170, 250 + Math.sin(a) * 170, 40); }
  const a = -Math.PI / 2 + k * 6 * 0.6283; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(250, 250); g.lineTo(250 + Math.cos(a) * 150, 250 + Math.sin(a) * 150); g.stroke(); tTxt(g, 'MIN', 250, 330, 34); };
const tEar = (g: CanvasRenderingContext2D, k: number) => { g.clearRect(0, 0, 600, 500); ol(g, 12); g.fillStyle = '#f2c8a8'; g.beginPath(); g.moveTo(230, 80); g.bezierCurveTo(420, 40, 450, 300, 300, 330); g.bezierCurveTo(260, 360, 280, 430, 220, 440); g.bezierCurveTo(160, 440, 170, 380, 200, 360); g.bezierCurveTo(150, 250, 140, 110, 230, 80); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(250, 140); g.bezierCurveTo(330, 120, 340, 230, 280, 250); g.stroke(); for (let i = 0; i < 3; i++) { g.globalAlpha = Math.max(0, Math.sin(k * 6 - i)); g.beginPath(); g.arc(470, 250, 40 + i * 40, -0.8, 0.8); g.stroke(); } g.globalAlpha = 1; };
const tThings = (g: CanvasRenderingContext2D, x: number, h: number) => { g.clearRect(0, 0, 1200, 400); ol(g, 10);
  g.fillStyle = '#2a2e3a'; g.beginPath(); (g as any).roundRect(80, 80, 140, 240, 24); g.fill(); g.stroke(); g.fillStyle = '#5ab0ff'; g.fillRect(100, 110, 100, 170);
  g.fillStyle = '#e0302a'; g.beginPath(); g.moveTo(320, 280); g.lineTo(330, 200); g.lineTo(420, 190); g.lineTo(540, 250); g.lineTo(540, 290); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(320, 282, 222, 18);
  g.fillStyle = '#fbf7ef'; g.fillRect(620, 90, 180, 230); g.strokeRect(620, 90, 180, 230); tTxt(g, '10', 710, 200, 90, '#e0302a');
  if (x > 0) { g.globalAlpha = x; g.strokeStyle = '#e0302a'; g.lineWidth = 18; for (const cx of [150, 430, 710]) { g.beginPath(); g.moveTo(cx - 90, 110); g.lineTo(cx + 90, 300); g.moveTo(cx + 90, 110); g.lineTo(cx - 90, 300); g.stroke(); } g.globalAlpha = 1; }
  if (h > 0) { g.globalAlpha = h; g.fillStyle = '#ff5a7a'; g.strokeStyle = INK; g.lineWidth = 10; const hx = 1000, hy = 200; g.beginPath(); g.moveTo(hx, hy + 80); g.bezierCurveTo(hx - 140, hy - 10, hx - 70, hy - 120, hx, hy - 50); g.bezierCurveTo(hx + 70, hy - 120, hx + 140, hy - 10, hx, hy + 80); g.fill(); g.stroke(); g.globalAlpha = 1; } };
const tHeart = (g: CanvasRenderingContext2D, beat: number) => { g.clearRect(0, 0, 400, 400); const s = 1 + beat * 0.12; g.save(); g.translate(200, 210); g.scale(s, s); ol(g, 14); g.fillStyle = '#e0302a';
  g.beginPath(); g.moveTo(0, 120); g.bezierCurveTo(-200, 0, -110, -160, 0, -70); g.bezierCurveTo(110, -160, 200, 0, 0, 120); g.fill(); g.stroke(); g.restore(); };
const tMem = (g: CanvasRenderingContext2D, kind: string) => { g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, 400, 340); ol(g, 12); g.strokeRect(6, 6, 388, 328); g.fillStyle = '#cfe8f4'; g.fillRect(30, 30, 340, 230); g.lineWidth = 8;
  if (kind === 'bolo') { g.fillStyle = '#f29ab8'; g.fillRect(120, 150, 160, 90); g.strokeRect(120, 150, 160, 90); g.fillStyle = '#fff'; g.fillRect(190, 110, 20, 40); g.fillStyle = '#f6c744'; g.beginPath(); g.ellipse(200, 100, 10, 16, 0, 0, 7); g.fill(); tTxt(g, '1 ANINHO', 200, 300, 34); }
  if (kind === 'vo') { g.fillStyle = '#c8c8d0'; g.beginPath(); g.arc(200, 110, 34, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#f3f2f7'; g.beginPath(); g.arc(200, 170, 70, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(200, 185, 30, 0.2, 2.9); g.stroke(); tTxt(g, 'VÓ', 200, 300, 40); }
  if (kind === 'bici') { for (const x of [130, 270]) { g.beginPath(); g.arc(x, 200, 50, 0, 7); g.stroke(); } g.strokeStyle = '#e0302a'; g.beginPath(); g.moveTo(130, 200); g.lineTo(200, 130); g.lineTo(270, 200); g.moveTo(200, 130); g.lineTo(190, 200); g.lineTo(130, 200); g.stroke(); tTxt(g, 'TOMBO!', 200, 300, 40); } };
const tPeople = (g: CanvasRenderingContext2D, n: number) => { g.clearRect(0, 0, 1100, 320); for (let i = 0; i < 10; i++) { const x = 60 + i * 108, on = i < n; g.fillStyle = on ? '#f6c744' : '#5a6280'; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.arc(x, 90, 36, 0, 7); g.fill(); g.stroke(); g.beginPath(); (g as any).roundRect(x - 44, 140, 88, 140, 30); g.fill(); g.stroke(); } };
const tCycle = (g: CanvasRenderingContext2D, a: number) => { g.clearRect(0, 0, 600, 600); ol(g, 22); g.strokeStyle = '#7ac8ff'; for (let i = 0; i < 3; i++) { const a0 = a + i * 2.094; g.beginPath(); g.arc(300, 300, 220, a0, a0 + 1.6); g.stroke();
  const ex = 300 + Math.cos(a0 + 1.6) * 220, ey = 300 + Math.sin(a0 + 1.6) * 220, d = a0 + 1.6 + Math.PI / 2; g.fillStyle = '#7ac8ff'; g.beginPath(); g.moveTo(ex + Math.cos(d) * 40, ey + Math.sin(d) * 40); g.lineTo(ex + Math.cos(d - 2.3) * 40, ey + Math.sin(d - 2.3) * 40); g.lineTo(ex + Math.cos(d + 2.3) * 40, ey + Math.sin(d + 2.3) * 40); g.fill(); } };
const tDash = (g: CanvasRenderingContext2D, k: number) => { g.fillStyle = '#d8d4cc'; g.fillRect(0, 0, 1000, 300); ol(g, 10); g.strokeRect(5, 5, 990, 290); tTxt(g, '2009', 220, 150, 120, '#3a3634'); tTxt(g, '2026', 780, 150, 120, '#3a3634');
  g.fillStyle = k > 0 ? `rgb(${58 + 190 * k},${54 + 150 * k},${52})` : '#3a3634'; g.fillRect(420, 140 - 6 * k, 160, 22 + 12 * k); };
const tTimeline = (g: CanvasRenderingContext2D, k: number) => { g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, 1200, 400); ol(g, 8); g.strokeRect(4, 4, 1192, 392); g.fillStyle = INK; g.fillRect(80, 200, 1040 * Math.min(1, k * 1.1), 14);
  const st = [[120, '0 h', 'O CORAÇÃO PARA'], [460, '2–6 h', 'MÚSCULOS DUROS'], [820, '1–2 DIAS', 'AMOLECEM DE NOVO']] as [number, string, string][];
  st.forEach(([x, a, b2], i) => { if (k < i * 0.33) return; g.fillStyle = ['#e0302a', '#f6c744', '#3aa05a'][i]; g.beginPath(); g.arc(x, 207, 30, 0, 7); g.fill(); g.stroke(); tTxt(g, a, x + 60, 120, 54); tTxt(g, b2, x + 110, 300, 34); }); };
const tRain = (g: CanvasRenderingContext2D, ph: number) => { g.clearRect(0, 0, 960, 540); g.strokeStyle = 'rgba(200,220,255,.55)'; g.lineWidth = 3; for (let i = 0; i < 140; i++) { const x = (i * 97.3 + ph * 300) % 960, y = (i * 53.7 + ph * 900) % 540; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8, y + 30); g.stroke(); } };
const tSamu = (g: CanvasRenderingContext2D, k: number) => { g.clearRect(0, 0, 900, 500); ol(g, 12); g.fillStyle = '#e0302a'; g.beginPath(); (g as any).roundRect(40, 60, 380, 380, 60); g.fill(); g.stroke(); tTxt(g, '192', 230, 210, 150, '#fff'); tTxt(g, 'SAMU', 230, 350, 80, '#fff');
  g.fillStyle = '#f2c8a8'; const y = 300 + Math.sin(k * 30) * 18; g.beginPath(); (g as any).roundRect(560, y - 120, 200, 110, 40); g.fill(); g.stroke(); g.beginPath(); (g as any).roundRect(580, y - 30, 160, 90, 40); g.fill(); g.stroke(); g.fillStyle = INK; g.fillRect(500, 430, 340, 16); };
const tSub = (g: CanvasRenderingContext2D, k: number) => { g.clearRect(0, 0, 900, 260); ol(g, 12); g.fillStyle = k > 0.5 ? '#8a8f9e' : '#e0302a'; g.beginPath(); (g as any).roundRect(20, 30, 860, 200, 100); g.fill(); g.stroke(); tTxt(g, k > 0.5 ? 'INSCRITO ✓' : 'INSCREVA-SE', 450, 132, 96, '#fff'); };
const tRew = (g: CanvasRenderingContext2D, ph: number) => { g.clearRect(0, 0, 960, 540); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, 960, 540); g.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 6; i++) g.fillRect(0, (i * 97 + ph * 1400) % 540, 960, 10);
  tTxt(g, '◀◀', 140, 90, 90, '#fff'); };
const MTL = (k: string) => k;

// ---------------------------------------------------------------- the shots
const fx = (st: tmS, k: string, t: number) => tTalk(k, t);
const mtCourtCam = (st: tmS, u: number) => tCam(st, u, tP(Q, -3, 2.2, 12), tP(Q, 1, 2.0, 10), tP(Q, -2, 1.0, 1), tP(Q, 1, 1.0, 1), 44, 0);
const mtHospCam = (st: tmS, u: number, z = 3) => tCam(st, u, tP(H, 0.6, 3.4, z), tP(H, 0.2, 3.2, z - 0.8), tP(H, 0, 0.8, -2), tP(H, 0, 0.9, -2.1), 50, 0);
const mtBody = (st: tmS, e = 'closed', m = 'flat') => tLie(st, 'tucoe', tP(H, 0, 1.05, -2.1), 1.9, { e, m });
const mtWake = (st: tmS, t: number, many = true, body = true) => { if (body) tLie(st, 'tucoe', tP(P, 0, 1.2, -2.6), 1.7, { e: 'closed', m: 'flat' });
  tPic(st, 'photo', tP(P, -2.9, 1.3, -3.2), 0.6, 300, 380, (g) => { g.fillStyle = '#c8a050'; g.fillRect(0, 0, 300, 380); g.fillStyle = '#cfe8f4'; g.fillRect(24, 24, 252, 332); g.fillStyle = '#fff'; g.beginPath(); g.arc(150, 170, 80, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); g.fillStyle = '#18141a'; g.beginPath(); g.arc(150, 120, 70, Math.PI, 0); g.fill(); g.beginPath(); g.arc(150, 190, 30, 0.2, 2.9); g.stroke(); tTxt(g, 'TUCO', 150, 320, 40); });
  tPic(st, 'flames', tP(P, -1.55, 1.85, -1.95), 0.18, 64, 96, (g) => { g.fillStyle = '#ffd860'; g.beginPath(); g.ellipse(32, 56, 16, 34, 0, 0, 7); g.fill(); }); tPic(st, 'flames', tP(P, 1.55, 1.85, -1.95), 0.18, 64, 96, (g) => { g.fillStyle = '#ffd860'; g.beginPath(); g.ellipse(32, 56, 16, 34, 0, 0, 7); g.fill(); });
  if (many) { tmPerson(st, 21, 'maep', tP(P, -1.3, 0, -1.3), 1.65, { e: 'closed', m: 'wavy', a: [20, 60] }); tmPerson(st, 22, 'vovo', tP(P, 1.4, 0, -1.2), 1.45, { e: 'closed', m: 'flat' });
    tmPerson(st, 23, 'p3', tP(P, -3.5, 0, 0.2), 1.75, { e: 'half', m: 'flat' }); tmPerson(st, 24, 'p4', tP(P, 3.4, 0, 0.4), 1.65, { e: 'closed', m: 'flat' }); tmPerson(st, 25, 'p1', tP(P, -4.6, 0, 1.6), 1.7, { e: 'half', m: 'flat' }); } };
const mtCem = (st: tmS, t: number) => { tPic(st, 'rain' + (Math.floor(t * 8) % 4), tP(CM, 0, 2.5, 2), 12, 960, 540, (g) => tRain(g, Math.floor(t * 8) % 4 / 4)); };
const mtMourners = (st: tmS) => { [['maep', -1.6, 0.6, 1.65], ['pai', -0.5, 0.9, 1.8], ['vovo', 0.6, 0.7, 1.45], ['biel', 1.6, 0.9, 1.5], ['mina', 2.6, 1.2, 1.5], ['prof', -2.7, 1.3, 1.75]].forEach(([k, x, z, h], i) =>
  tmPerson(st, 30 + i, k as string, tP(CM, x as number, 0, z as number), h as number, { e: i === 2 ? 'closed' : 'half', m: 'flat' })); };

CT.shots([
  // ---------------- the hook
  { id: 'hook', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); tCam(st, u, tP(H, -2.4, 2.6, -1.6), tP(H, -2.0, 2.7, -1.2), tP(H, 0, 0.9, -2.1), tP(H, 0, 0.9, -2.1), 50, 0);
    mtBody(st); tmPerson(st, 1, 'med', tP(H, 1.5, 0, -1.6), 1.75, { e: 'angry', m: 'open', a: [90, 100] }); tmPerson(st, 2, 'enf', tP(H, -1.5, 0, -1.2), 1.65, { e: 'wide', m: 'o', a: [60, 20] });
    if (t > tK(s, 'v')) tGhost(st, t, tP(H, -1.2, 1.5, -0.6), 1.3, tFloat(t), tAppear(t, tK(s, 'v')));
    tPic(st, 'ecg' + Math.floor(t * 6) % 6, tP(H, 1.85, 1.8, -3.08), 0.74, 640, 360, (g) => tEcg(g, (Math.floor(t * 6) % 6) / 6, true, '0')); tFlash(st, tBurst(t, s.t0, 0.5)); } },
  { id: 'hook2', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); tCam(st, u, tP(CR, -9, 1.5, 0.6), tP(CR, -8.4, 1.5, 0.6), tP(CR, -5, 1.3, 0), tP(CR, -5, 1.3, 0), 40, 0); st.dof(4, tP(CR, -5, 1.2, 0));
    tmPerson(st, 1, 'mae', tP(CR, -5.4, 0, -0.4), 1.65, { e: 'closed', m: 'wavy', a: [20, 20] }); tGhost(st, t, tP(CR, -6.4, 0.1, 0.4), 1.6, { e: 'wide', m: 'open', a: [160, 20 + Math.sin(t * 9) * 30] }); } },
  { id: 'tease1', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, -1, 2.0, 6), tP(P, 0.5, 2.0, 5), tP(P, 0, 1.1, -2.4), tP(P, 0, 1.1, -2.4), 46, 0); mtWake(st, t); tGhost(st, t, tP(P, 2.6, 0.8, -1.8), 1.5, { e: 'half', m: 'wavy' }); } },
  { id: 'tease2', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); tCam(st, u, tP(CM, 4, 2.2, 7), tP(CM, 2, 2.0, 6), tP(CM, 0, 0.8, -2), tP(CM, 0, 0.8, -2), 46, 0); mtMourners(st); mtCem(st, t);
    tGhost(st, t, tP(CM, -1.4, 0.3, -3.4), 1.5, { e: 'half', m: 'flat' }); } },
  { id: 'tease3', fn(t: number, u: number, s: Scene, st: tmS) { st.light('night'); const d = t - s.t0; tCam(st, u, tP(TU, 0, 0, 1), tP(TU, 0, 0, -1), tP(TU, 0, -0.4, -50), tP(TU, 0, -0.4, -50), 55, 0);
    tGhost(st, t, tP(TU, 0, -1.3, -3.2 - d * 0.15), 1.6, { e: 'wide', m: 'o', a: [40, 40] }); } },
  { id: 'title', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); tCam(st, u, tP(HV, 0, 3, 14), tP(HV, 0, 3.4, 11), tP(HV, 0, 4, -10), tP(HV, 0, 4.4, -10), 50, 0);
    tGhost(st, t, tP(HV, 0, 0.4, 3), 1.6, { e: 'wide', m: 'o', a: [30, 30] }); tSign(st, 'tt', 'O QUE ACONTECE DEPOIS?', tP(HV, 0, 7.2, -2), 9, '#fbf7ef', INK, tK(s, 't')); } },
  // ---------------- the fall
  { id: 'court', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); const d = t - s.t0, x = -9 + d * 2.4;
    tCam(st, u, tP(Q, x - 1, 1.6, 7), tP(Q, x + 2, 1.6, 7), tP(Q, x, 1.0, 1.5), tP(Q, x + 2.5, 1.0, 1.5), 42, 0); st.dof(4, tP(Q, x, 1, 1.5)); tHud(st, '1', '14:28');
    tmPerson(st, 1, 'tucoe', tP(Q, x, 0, 1.5), 1.6, tRun(t, 11, 'dot', 'grin')); tmPerson(st, 2, 'biel', tP(Q, x - 2.2, 0, 2.6), 1.55, tRun(t + 0.3, 11, 'dot', 'grin')); tmPerson(st, 3, 'p5', tP(Q, x + 3, 0, 0.4), 1.6, tRun(t + 0.6, 11)); } },
  { id: 'fall', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); const c = tK(s, 'c'), pn = tK(s, 'p'), down = t > c;
    tCam(st, u, tP(Q, 1.6, 1.5, 5), tP(Q, 1.2, 1.1, 3.6), tP(Q, 0, 1.0, 1.5), tP(Q, 0, 0.5, 1.5), 40, 0, [t, c, 0.06]); tHud(st, '1', '14:28');
    if (!down) tmPerson(st, 1, 'tucoe', tP(Q, 0, 0, 1.5), 1.6, t > pn ? { e: 'wide', m: 'o', a: [70, 10], t: 10 } : tRun(t, 9, 'dot', 'grin')); else tLie(st, 'tucoe', tP(Q, 0, 0.25, 1.5), 1.9, { e: 'closed', m: 'flat' });
    if (t > pn && !down) tPic(st, 'ouch', tP(Q, 0.6, 1.7, 1.6), 0.6, 300, 300, (g) => { g.strokeStyle = '#e0302a'; g.lineWidth = 16; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(150, 150); g.lineTo(150 + Math.cos(i * 1.57 + 0.4) * 130, 150 + Math.sin(i * 1.57 + 0.4) * 130); g.stroke(); } });
    tmPerson(st, 2, 'biel', tP(Q, -2.4 + Math.min(1.6, Math.max(0, t - c) * 2), 0, 2.4), 1.55, down ? { e: 'wide', m: 'open', a: [120, 120], w: t * 9 } : tRun(t, 9, 'dot', 'grin')); } },
  { id: 'rise', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); const k = tE(tC((t - s.t0) / 2.2));
    tCam(st, u, tP(Q, 0, 1.4, 5.5), tP(Q, 0, 2.0, 5.5), tP(Q, 0, 0.8, 1.5), tP(Q, 0, 1.6, 1.5), 42, 0); tLie(st, 'tucoe', tP(Q, 0, 0.25, 1.5), 1.9, { e: 'closed', m: 'flat' });
    tGhost(st, t, tP(Q, 0, 0.1 + k * 0.8, 1.7), 1.6, { e: 'wide', m: fx(st, 'im_tuco', t) === 'open' ? 'open' : 'o', a: [30, 30], t: 12 }, k); tmPerson(st, 2, 'biel', tP(Q, -1.3, 0, 2.3), 1.55, { e: 'wide', m: 'open', a: [80, 80] }); } },
  { id: 'heart', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); const c = tK(s, 'k'); tPic(st, 'ecgB' + Math.floor(t * 6) % 6, tP(U, -5, 6, -2), 12, 640, 360, (g) => tEcg(g, (Math.floor(t * 6) % 6) / 6, t > s.t0 + 1.2, t > s.t0 + 1.2 ? '0' : '128'));
    tSign(st, 'pc', 'PARADA CARDÍACA', tP(U, 0, 11.2, -1.5), 12, '#e0302a', '#fff', s.t0 + 1.2); if (t > c) tSign(st, 'cnt', '00:0' + Math.min(9, Math.floor(t - c)), tP(U, 8.5, 6, -1.5), 6, '#fbf7ef', INK); } },
  // ---------------- the brain
  { id: 'brain', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); const k = 1 - tC((t - tK(s, 'd')) / 4); tPic(st, 'brain' + Math.round(k * 8), tP(U, 0, 6, -2), 12, 600, 500, (g) => tBrain(g, k));
    tHud(st, '1', '00:10'); tSign(st, 'lamp', 'NÃO DESLIGA DE UMA VEZ', tP(U, 0, 1.6, -1.5), 12, '#f6c744', INK, tK(s, 'l')); } },
  { id: 'spike', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); const k = tC((t - s.t0) / Math.max(1, tK(s, 's') - s.t0 + 0.4)); tPic(st, 'spike' + Math.round(k * 20), tP(U, 0, 6, -2), 15, 900, 500, (g) => tSpike(g, k));
    tSign(st, 'y', 'ESTUDO DE 2023', tP(U, 0, 11.2, -1.5), 8, '#fbf7ef', INK, s.t0 + 0.4); tFlash(st, tBurst(t, tK(s, 's'), 0.5) * 0.6, '255,240,160'); } },
  { id: 'nde', fn(t: number, u: number, s: Scene, st: tmS) { st.light('night'); const d = t - s.t0; tCam(st, u, tP(TU, 0, 0, 1), tP(TU, 0, 0, -0.5), tP(TU, 0, -0.3, -50), tP(TU, 0, -0.3, -50), 55, 0);
    tGhost(st, t, tP(TU, 0, -1.3, -3.4 - d * 0.1), 1.6, { e: 'wide', m: 'o', a: [40, 40] }); tSign(st, 'tn', 'O TÚNEL', tP(TU, -2.0, 0.6, -4), 1.4, '#fbf7ef', INK, tK(s, 't')); tSign(st, 'lz', 'A LUZ', tP(TU, 2.0, 0.6, -4), 1.2, '#f6c744', INK, tK(s, 'l'));
    tSign(st, 'fm', 'O FILME DA VIDA', tP(TU, 0, 1.25, -4), 2.2, '#e0302a', '#fff', tK(s, 'f')); } },
  { id: 'clock', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); const k = tC((t - s.t0) / (s.t1 - s.t0)); tPic(st, 'clk' + Math.round(k * 24), tP(U, -4, 6, -2), 10, 500, 500, (g) => tClk(g, k));
    tSign(st, 'm46', '4 A 6 MINUTOS', tP(U, 6, 8, -1.5), 8, '#e0302a', '#fff', tK(s, 'm')); tSign(st, 'cada', 'CADA SEGUNDO CONTA', tP(U, 6, 4.2, -1.5), 8, '#f6c744', INK, tK(s, 'm') + 1.5); } },
  { id: 'film', fn(t: number, u: number, s: Scene, st: tmS) { st.light('night'); const d = t - s.t0; tCam(st, u, tP(TU, 0, 0, 1), tP(TU, 0, 0, 0), tP(TU, 0, -0.2, -12), tP(TU, 0, -0.2, -12), 55, 0);
    tGhost(st, t, tP(TU, 0, -1.3, -3.6), 1.6, { e: 'dot', m: tTalk('im_tuco', t, 'smile'), a: [30, 30] });
    ([['bolo', 'a', -3.2], ['vo', 'v', 0], ['bici', 'b', 3.2]] as [string, string, number][]).forEach(([k, key, x]) => { const a = tAppear(t, tK(s, key)); if (a > 0) tPic(st, 'mem-' + k, tP(TU, x * 0.55, 0.8 + (1 - a) * 0.3, -4.5), 1.2 * (0.4 + 0.6 * a), 400, 340, (g) => tMem(g, k)); }); } },
  // ---------------- the hospital
  { id: 'cpr', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); const c1 = tK(s, 'c'); mtHospCam(st, u); mtBody(st); const pump = Math.sin(t * 12) > 0;
    tmPerson(st, 1, 'med', tP(H, 1.4, 0, -1.8), 1.75, { e: 'angry', m: 'open', a: pump ? [120, 120] : [100, 100] }); tmPerson(st, 2, 'enf', tP(H, -1.5, 0, -1.2), 1.65, { e: 'wide', m: 'o', a: [80, 30] });
    tPic(st, 'ecg' + Math.floor(t * 6) % 6, tP(H, 1.85, 1.8, -3.08), 0.74, 640, 360, (g) => tEcg(g, (Math.floor(t * 6) % 6) / 6, true, '0')); tFlash(st, tBurst(t, c1, 0.35) * 0.8, '200,230,255'); tFlash(st, tBurst(t, tK(s, 'd'), 0.35) * 0.8, '200,230,255'); tHud(st, '1', '14:31'); } },
  { id: 'ceiling', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); tCam(st, u, tP(H, -0.5, 4.6, -0.6), tP(H, -0.3, 4.4, -0.9), tP(H, 0, 0.8, -2.1), tP(H, 0, 0.8, -2.1), 55, 0); mtBody(st);
    tmPerson(st, 1, 'med', tP(H, 1.4, 0, -1.8), 1.75, { e: 'angry', m: 'open', a: Math.sin(t * 12) > 0 ? [120, 120] : [100, 100] }); tmPerson(st, 2, 'enf', tP(H, -1.5, 0, -1.2), 1.65, { e: 'wide', m: 'o' });
    tGhost(st, t, tP(H, -0.8, 2.4, -0.4), 1.0, { e: 'wide', m: 'o', a: [60, 60] }); } },
  { id: 'obito', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); tCam(st, u, tP(H, 0.9, 1.5, 2.4), tP(H, 0.9, 1.5, 2.0), tP(H, 1.4, 1.3, -1.8), tP(H, 1.4, 1.3, -1.8), 44, 0); st.dof(8, tP(H, 1.4, 1.6, -1.8));
    tmPerson(st, 1, 'med', tP(H, 1.4, 0, -1.8), 1.75, { e: 'closed', m: tTalk('im_med', t, 'flat'), a: [10, 10] }); tPic(st, 'wclock', tP(H, 2.6, 2.4, -3.95), 0.6, 300, 300, (g) => { ol(g, 12); g.fillStyle = '#fbf7ef'; g.beginPath(); g.arc(150, 150, 130, 0, 7); g.fill(); g.stroke(); g.lineWidth = 10; g.beginPath(); g.moveTo(150, 150); g.lineTo(150 + 60, 150 + 50); g.moveTo(150, 150); g.lineTo(150 + 30, 150 + 105); g.stroke(); });
    tHud(st, '1', '14:32'); } },
  { id: 'hear', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); tPic(st, 'ear' + Math.floor(t * 4) % 8, tP(U, -5, 6, -2), 10, 600, 500, (g) => tEar(g, (Math.floor(t * 4) % 8) / 8 + 0.3));
    tSign(st, 'aud', 'A AUDIÇÃO', tP(U, 5, 8, -1.5), 7, '#f6c744', INK, tK(s, 'o')); tSign(st, 'can', 'ESTUDO CANADENSE', tP(U, 5, 4.4, -1.5), 8, '#fbf7ef', INK, tK(s, 'c')); } },
  { id: 'speak', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); tCam(st, u, tP(H, -0.6, 1.9, 1.6), tP(H, -0.8, 1.7, 0.8), tP(H, -0.6, 1.1, -1.8), tP(H, -0.6, 1.1, -1.8), 42, 0); st.dof(6, tP(H, -1, 1, -1.5)); mtBody(st);
    tmPerson(st, 2, 'enf', tP(H, -1.5, 0, -1.3), 1.65, { e: 'half', m: 'smile', a: [10, 70] }); tSign(st, 'fala', 'FALA. ELA PODE OUVIR.', tP(H, 0, 2.6, -2.5), 2.6, '#fbf7ef', INK, s.t0 + 1); } },
  { id: 'run', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); const d = t - s.t0; tCam(st, u, tP(CR, -14, 1.5, 0), tP(CR, -12, 1.5, 0), tP(CR, 0, 1.3, 0), tP(CR, -4, 1.3, 0), 44, 0);
    tmPerson(st, 1, 'mae', tP(CR, 4 - d * 2.4, 0, -0.3), 1.65, tRun(t, 10, 'wide', 'open')); } },
  { id: 'mae', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); tCam(st, u, tP(CR, -3.2, 1.6, 0.2), tP(CR, -2.8, 1.6, 0.2), tP(CR, 0, 1.45, 0), tP(CR, 0, 1.45, 0), 34, 0, [t, s.t0, 0.04]); st.dof(10, tP(CR, 0, 1.4, 0));
    tmPerson(st, 1, 'mae', tP(CR, 0, 0, -0.2), 1.65, { e: 'wide', m: tTalk('im_mae', t, 'open'), a: [140, 140] }); tmPerson(st, 2, 'enf', tP(CR, 1.6, 0, 0.8), 1.65, { e: 'closed', m: 'flat' }); } },
  { id: 'grita', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); tCam(st, u, tP(CR, -3.4, 1.5, 1.6), tP(CR, -3.0, 1.5, 1.4), tP(CR, -0.4, 1.3, 0), tP(CR, -0.4, 1.3, 0), 40, 0);
    tmPerson(st, 1, 'mae', tP(CR, 0.4, 0, -0.2), 1.65, { e: 'closed', m: 'wavy', a: [20, 120] }); tGhost(st, t, tP(CR, -1.0, 0.05, 0.3), 1.6, { e: 'wide', m: tTalk('im_tuco', t, 'open'), a: [150, 20 + Math.abs(Math.sin(t * 8)) * 130] }); } },
  { id: 'pass', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); const p = tK(s, 'p'), k = tC((t - p) / 0.8); tCam(st, u, tP(CR, -1.4, 1.3, 2.4), tP(CR, -1.2, 1.3, 2.0), tP(CR, -0.3, 1.1, 0), tP(CR, -0.3, 1.1, 0), 36, 0); st.dof(8, tP(CR, -0.3, 1.1, 0));
    tmPerson(st, 1, 'mae', tP(CR, 0.4, 0, -0.2), 1.65, { e: 'closed', m: 'wavy', a: [20, 30] }); tGhost(st, t, tP(CR, -0.7 + k * 0.6, 0.05, 0.25), 1.6, { e: t > p ? 'wide' : 'half', m: t > p ? 'o' : 'flat', a: [20, 80] });
    if (k > 0 && k < 1) tPic(st, 'smoke' + Math.floor(k * 5), tP(CR, 0.2, 1.0, 0.4), 0.9, 300, 300, (g) => { g.clearRect(0, 0, 300, 300); g.fillStyle = `rgba(170,220,255,${0.6 * (1 - k)})`; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(80 + i * 30, 150 + Math.sin(i + k * 5) * 40, 50 - i * 4, 0, 7); g.fill(); } }); } },
  // ---------------- the wake
  { id: 'wake', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, -3, 2.6, 7), tP(P, 0, 2.4, 6.5), tP(P, 0, 1.0, -2), tP(P, 0, 1.0, -2), 50, 0); mtWake(st, t); tHud(st, '2', 'O VELÓRIO');
    tmPerson(st, 26, 'tio', tP(P, 5.4, 0, -3.4), 1.75, { e: 'half', m: 'flat', a: [10, 90] }); tSign(st, 'cafe', 'CAFÉ', tP(P, 5.6, 1.9, -4.2), 1.2, '#fbf7ef', INK, tK(s, 'c')); } },
  { id: 'guests', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); const d = t - s.t0; tCam(st, u, tP(P, -1.0, 1.6, 6.2), tP(P, -0.6, 1.6, 5.6), tP(P, -0.8, 1.2, 0.5), tP(P, -0.6, 1.2, 0.5), 48, 0);
    tmPerson(st, 1, 'prof', tP(P, -4, 0, 0.4), 1.75, { e: 'half', m: 'flat' }); tmPerson(st, 2, 'mina', tP(P, -0.8, 0, 0.6), 1.5, { e: 'closed', m: 'wavy' }); tmPerson(st, 3, 'tio', tP(P, 2.4, 0, 0.4), 1.75, { e: 'half', m: 'flat' });
    tSign(st, 'pr', 'O PROFESSOR', tP(P, -4, 2.3, 0.4), 1.4, '#fbf7ef', INK, s.t0 + 0.3); tSign(st, 'mn', 'A MENINA DA SALA', tP(P, -0.8, 2.1, 0.6), 1.7, '#f29ab8', INK, tK(s, 'm')); tSign(st, 'vz', 'O VIZINHO', tP(P, 2.4, 2.3, 0.4), 1.3, '#fbf7ef', INK, tK(s, 'v')); } },
  { id: 'biel', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, 1.2, 1.5, 0.6), tP(P, 1.0, 1.5, 0.2), tP(P, 0.6, 1.3, -1.6), tP(P, 0.6, 1.3, -1.6), 36, 0); st.dof(9, tP(P, 0.6, 1.3, -1.6));
    tmPerson(st, 1, 'biel', tP(P, 0.6, 0, -1.6), 1.55, { e: 'closed', m: tTalk('im_biel', t, 'wavy'), a: [20, 60] }); } },
  { id: 'notice', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, 0, 2.0, 4.6), tP(P, 0, 2.0, 4.0), tP(P, 0, 1.6, -1), tP(P, 0, 1.6, -1), 44, 0); mtWake(st, t, false);
    tGhost(st, t, tP(P, -1.8, 0.2, -0.4), 1.6, { e: 'half', m: 'flat', a: [10, 70], t: -8 }); const x = tC((t - tK(s, 'x')) / 0.4), h = tC((t - tK(s, 'h')) / 0.4);
    tPic(st, 'things' + Math.round(x * 4) + '-' + Math.round(h * 4), tP(P, 0.8, 2.3, -0.8), 3.2, 1200, 400, (g) => tThings(g, Math.round(x * 4) / 4, Math.round(h * 4) / 4)); } },
  { id: 'laugh', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, -2.6, 1.6, 4.4), tP(P, -2.2, 1.6, 4.0), tP(P, -2.6, 1.2, 1.4), tP(P, -2.6, 1.2, 1.4), 40, 0); const ha = Math.sin(t * 7) > 0;
    [['p3', -4.2, 1.4], ['p6', -3.0, 1.0], ['tio', -1.8, 1.3], ['p4', -0.6, 1.6]].forEach(([k, x, z], i) => tmPerson(st, 40 + i, k as string, tP(P, x as number, 0, z as number), 1.7, { e: 'closed', m: ha && i % 2 ? 'grin' : 'wavy', a: [20, i === 0 ? 120 : 30] })); } },
  { id: 'dad', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, 2.6, 1.6, 3.4), tP(P, 3.2, 1.6, 2.8), tP(P, 6.0, 1.2, -1.2), tP(P, 6.0, 1.2, -1.2), 40, 0); st.dof(7, tP(P, 6, 1.2, -1.2));
    tmPerson(st, 1, 'pai', tP(P, 6.0, 0, -1.2), 1.8, { e: 'half', m: 'flat', a: [10, 10], t: -10 }); mtWake(st, t, false); } },
  { id: 'paitalk', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, 4.2, 1.5, 2.2), tP(P, 4.4, 1.5, 1.8), tP(P, 6.0, 1.3, -1.2), tP(P, 6.0, 1.3, -1.2), 42, 0); st.dof(10, tP(P, 6, 1.6, -1.2));
    tmPerson(st, 1, 'pai', tP(P, 6.0, 0, -1.2), 1.8, { e: 'closed', m: tTalk('im_pai', t, 'flat'), a: [10, 10], t: -10 }); } },
  { id: 'tucopai', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, 4.4, 1.5, 1.6), tP(P, 4.6, 1.5, 1.2), tP(P, 5.6, 1.2, -1.1), tP(P, 5.6, 1.2, -1.1), 38, 0);
    tmPerson(st, 1, 'pai', tP(P, 6.0, 0, -1.2), 1.8, { e: 'closed', m: 'flat', a: [10, 10], t: -10 }); tGhost(st, t, tP(P, 5.0, 0.05, -0.9), 1.6, { e: 'half', m: tTalk('im_tuco', t, 'wavy'), a: [10, 110] }); } },
  { id: 'vo', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, 1.6, 1.4, 0.8), tP(P, 1.5, 1.4, 0.4), tP(P, 1.2, 1.2, -1.3), tP(P, 1.2, 1.2, -1.3), 36, 0); st.dof(9, tP(P, 1.2, 1.2, -1.3));
    tmPerson(st, 1, 'vovo', tP(P, 1.2, 0, -1.3), 1.45, { e: 'closed', m: tTalk('im_vo', t, 'smile'), a: [10, 40] }); } },
  { id: 'tucovo', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, 0.4, 1.4, 2.4), tP(P, 0.6, 1.4, 2.0), tP(P, 0.6, 1.1, -1.2), tP(P, 0.6, 1.1, -1.2), 44, 0);
    tmPerson(st, 1, 'vovo', tP(P, 1.2, 0, -1.3), 1.45, { e: 'closed', m: 'smile', a: [10, 40] }); tGhost(st, t, tP(P, 0.1, 0.05, -1.0), 1.6, { e: 'closed', m: tTalk('im_tuco', t, 'wavy'), a: [60, 10] });
    tPic(st, 'tear', tP(P, 0.2, 1.62, -0.9), 0.12, 60, 90, (g) => { g.fillStyle = '#7ac8ff'; g.beginPath(); g.moveTo(30, 0); g.quadraticCurveTo(60, 60, 30, 88); g.quadraticCurveTo(0, 60, 30, 0); g.fill(); }); } },
  // ---------------- the burial
  { id: 'burial', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); tCam(st, u, tP(CM, 6, 2.6, 8), tP(CM, 3, 2.2, 7), tP(CM, 0, 0.6, -1.5), tP(CM, 0, 0.8, -1.5), 46, 0); mtMourners(st); mtCem(st, t); tHud(st, '3', 'O ENTERRO');
    tGhost(st, t, tP(CM, 3.6, 0.2, -1.8), 1.5, { e: 'half', m: 'flat' }); } },
  { id: 'stone', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); tCam(st, u, tP(CM, 0.4, 1.2, 0.4), tP(CM, 0.1, 1.1, -0.6), tP(CM, 0, 0.8, -3), tP(CM, 0, 0.8, -3), 40, 0); mtCem(st, t);
    const k = tC((t - tK(s, 'd')) / 0.6); if (t > tK(s, 'd') - 0.2) tPic(st, 'dash' + Math.round(k * 5), tP(CM, 0, 1.9, -2.7), 1.6, 1000, 300, (g) => tDash(g, Math.round(k * 5) / 5)); } },
  { id: 'question', fn(t: number, u: number, s: Scene, st: tmS) { st.light('night'); tCam(st, u, tP(CM, 2, 1.8, 6), tP(CM, 1, 1.8, 4.5), tP(CM, -1, 1.2, -1), tP(CM, -1, 1.4, -1), 44, 0); mtCem(st, t);
    tGhost(st, t, tP(CM, -1, 0.1, -1), 1.6, { e: 'half', m: 'flat' }); tSign(st, 'q', '?', tP(CM, -1, 2.6, -1.2), 0.9, '#f6c744', INK, s.t0 + 1.0); } },
  // ---------------- the body
  { id: 'rigor', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); const k = tC((t - s.t0) / (s.t1 - s.t0 - 0.5)); tPic(st, 'tl' + Math.round(k * 12), tP(U, 0, 6, -2), 18, 1200, 400, (g) => tTimeline(g, Math.round(k * 12) / 12));
    tSign(st, 'cs', 'O QUE A CIÊNCIA SABE', tP(U, 0, 11, -1.5), 10, '#fbf7ef', INK, s.t0 + 0.3); } },
  { id: 'myth', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); tSign(st, 'cab', 'CABELO E UNHA CRESCEM?', tP(U, 0, 8.4, -1.5), 14, '#fbf7ef', INK, s.t0 + 0.3);
    tSign(st, 'mito', 'MITO!', tP(U, 0, 3.6, -1.2), 8, '#e0302a', '#fff', tK(s, 'm')); tFlash(st, tBurst(t, tK(s, 'm'), 0.4) * 0.5); } },
  { id: 'donor', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); const c = tK(s, 'c'), k = tC((t - c) / 1.6); tCam(st, u, tP(H, 0.4, 2.6, 3.4), tP(H, 0.2, 2.4, 3.0), tP(H, 0, 1.2, -2), tP(H, 0, 1.2, -2), 50, 0);
    tLie(st, 'p3', tP(H, 0, 1.05, -2.1), 1.9, { e: k >= 1 ? 'dot' : 'closed', m: k >= 1 ? 'smile' : 'flat' }); tSign(st, 'doa', 'DOAÇÃO DE ÓRGÃOS', tP(H, 0, 2.7, -3), 2.6, '#3aa05a', '#fff', tK(s, 'd'));
    if (t > c - 0.3) tPic(st, 'hb' + (Math.sin(t * 10) > 0 ? 1 : 0), tL(tP(H, -3, 2.2, -1), tP(H, 0, 1.3, -2.0), tE(k)), 0.6, 400, 400, (g) => tHeart(g, Math.sin(t * 10) > 0 ? 1 : 0)); } },
  // ---------------- beyond
  { id: 'where', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); const d = t - s.t0; tCam(st, u, tP(HV, 0, -6, 18), tP(HV, 0, -2, 16), tP(HV, 0, -4, 0), tP(HV, 0, 0, 0), 50, 0);
    tGhost(st, t, tP(HV, 0, -7 + d * 0.9, 6), 1.6, { e: 'dot', m: 'o', a: [140, 140] }); } },
  { id: 'tunnel', fn(t: number, u: number, s: Scene, st: tmS) { st.light('night'); const d = t - s.t0; tCam(st, u, tP(TU, 0, 0, 1), tP(TU, 0, 0, -1.5), tP(TU, 0, -0.3, -50), tP(TU, 0, -0.3, -50), 55, 0);
    tGhost(st, t, tP(TU, 0, -1.3, -4 - d * 0.2), 1.6, { e: 'dot', m: 'smile', a: [30, 30] }); tSign(st, 'paz', 'PAZ', tP(TU, 0, 1.1, -8), 2, '#fbf7ef', INK, tK(s, 'l') + 1.2); } },
  { id: 'aware', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); const n = t > tK(s, 'q') ? 4 : 0; tPic(st, 'ppl' + n, tP(U, 0, 5.4, -2), 18, 1100, 320, (g) => tPeople(g, n));
    tSign(st, 'aw', 'ESTUDO DE 2023', tP(U, 0, 10.4, -1.5), 9, '#fbf7ef', INK, s.t0 + 0.3); tSign(st, 'q4', '4 EM CADA 10 LEMBRAVAM', tP(U, 0, 1.4, -1.2), 14, '#f6c744', INK, tK(s, 'q')); } },
  { id: 'kin', fn(t: number, u: number, s: Scene, st: tmS) { st.light('night'); tCam(st, u, tP(TU, 0, 0, 1), tP(TU, 0, 0, 0), tP(TU, 0, -0.3, -20), tP(TU, 0, -0.3, -20), 55, 0);
    tGhost(st, t, tP(TU, -1.0, -1.3, -3.6), 1.6, { e: 'wide', m: 'o' }); [['p3', 1.0, -6], ['tio', 2.0, -7]].forEach(([k, x, z], i) => { tGlow(st, tP(TU, x as number, -0.2, z as number), 2.6, 0.6); tmPerson(st, 50 + i, k as string, tP(TU, x as number, -1.4, z as number), 1.7, { e: 'closed', m: 'smile', a: [90, 10] }, false); }); } },
  { id: 'heaven', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); tCam(st, u, tP(HV, 3, 2.6, 12), tP(HV, 0, 3.2, 9), tP(HV, 0, 4, -10), tP(HV, 0, 4.6, -10), 50, 0);
    tGhost(st, t, tP(HV, 0, 0.4, 1), 1.6, { e: 'dot', m: 'smile', a: [20, 20] }); tSign(st, 'ceu', 'CÉU', tP(HV, 5.5, 6.5, -4), 3, '#f6c744', INK, tK(s, 'c')); } },
  { id: 'reinc', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); tPic(st, 'cyc' + Math.floor(t * 6) % 12, tP(U, 0, 6, -2), 11, 600, 600, (g) => tCycle(g, (Math.floor(t * 6) % 12) * 0.5236));
    tGhost(st, t, tP(U, 0, 2.6, -1.4), 3.6, { e: 'dot', m: 'smile' }, 0.6); tSign(st, 'esp', 'ESPIRITISMO', tP(U, -9, 9.6, -1.2), 7, '#fbf7ef', INK, s.t0 + 0.4); tSign(st, 're', 'REENCARNAÇÃO', tP(U, 8, 2.4, -1.2), 8, '#7ac8ff', INK, tK(s, 'r')); } },
  { id: 'silence', fn(t: number, u: number, s: Scene, st: tmS) { st.light('blackout'); tCam(st, u, tP(TU, 0, 0, 1), tP(TU, 0, 0, 0), tP(TU, 0, -0.3, -20), tP(TU, 0, -0.3, -20), 50, 0);
    tGhost(st, t, tP(TU, 0, -1.3, -3.6), 1.6, { e: 'closed', m: 'smile' }, 0.4); tFlash(st, 0.55, '4,6,16'); } },
  { id: 'nobody', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); tCam(st, u, tP(HV, 0, 3, 16), tP(HV, 0, 3, 13), tP(HV, 0, 3, -2), tP(HV, 0, 3, -2), 50, 0);
    tGhost(st, t, tP(HV, 0, 0.4, 4), 1.6, { e: 'half', m: 'flat', t: Math.sin(t) * 10 }); tSign(st, 's1', 'CÉU', tP(HV, -6, 5, 0), 3.4, '#f6c744', INK, s.t0 + 0.3); tSign(st, 's2', 'OUTRA VIDA', tP(HV, 0, 6.4, -1), 4.4, '#7ac8ff', INK, s.t0 + 0.6); tSign(st, 's3', 'SILÊNCIO', tP(HV, 6, 5, 0), 4, '#5a6280', '#fff', s.t0 + 0.9); } },
  { id: 'light', fn(t: number, u: number, s: Scene, st: tmS) { st.light('night'); const p = tK(s, 'p'), d = Math.max(0, t - p); tCam(st, u, tP(TU, 0.4, 0, 1), tP(TU, 0.2, -0.1, -0.5), tP(TU, 0, -0.4, -40), tP(TU, 0, -0.4, -40), 55, 0);
    tGhost(st, t, tP(TU, 0, -1.3, -3.6 - Math.min(1.2, d * 0.8)), 1.6, { ...tWalk(t, 3, t > tK(s, 'v') ? 'wide' : 'dot', 'smile'), t: t > tK(s, 'v') ? 14 : 0 }); tFlash(st, tC((t - s.t0) / (s.t1 - s.t0)) * 0.35, '255,250,230'); } },
  { id: 'volta', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); tCam(st, u, tP(Q, 0.8, 1.2, 5.0), tP(Q, 0.6, 1.1, 4.4), tP(Q, 0.2, 0.6, 1.6), tP(Q, 0.2, 0.6, 1.6), 42, 0); st.dof(10, tP(Q, 0.2, 0.9, 1.6));
    tmPerson(st, 1, 'mae', tP(Q, 0.2, -0.55, 1.6), 1.65, { e: 'closed', m: tTalk('im_mae', t, 'wavy'), a: [100, 100] }); } },
  // ---------------- the twist
  { id: 'rewind', fn(t: number, u: number, s: Scene, st: tmS) { st.light('store'); const back = 1 - tC((t - s.t0) / (s.t1 - s.t0)); mtHospCam(st, back); mtBody(st); tmPerson(st, 1, 'med', tP(H, 1.4, 0, -1.8), 1.75, { e: 'angry', m: 'open', a: [110, 110] });
    tPic(st, 'rew' + Math.floor(t * 10) % 4, tP(H, 0.5, 2.0, 1.2), 2.6, 960, 540, (g) => tRew(g, (Math.floor(t * 10) % 4) / 4)); tSign(st, 'vf', 'VOLTA A FITA', tP(H, 0, 2.8, -2.6), 2.6, '#e0302a', '#fff', s.t0 + 0.3); } },
  { id: 'truth', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); tCam(st, u, tP(Q, 2.2, 2.6, 5.4), tP(Q, 1.6, 2.2, 4.4), tP(Q, 0, 0.4, 1.5), tP(Q, 0, 0.5, 1.5), 44, 0); const pump = Math.sin(t * 12) > 0;
    tLie(st, 'tucoe', tP(Q, 0, 0.25, 1.5), 1.9, { e: 'closed', m: 'flat' }); tmPerson(st, 1, 'med', tP(Q, 0.9, 0, 1.0), 1.75, { e: 'angry', m: 'open', a: pump ? [130, 130] : [110, 110] }); tmPerson(st, 2, 'mae', tP(Q, -1.2, 0, 2.2), 1.65, { e: 'closed', m: 'wavy', a: [120, 120] });
    tmPerson(st, 3, 'biel', tP(Q, -2.4, 0, 0.6), 1.55, { e: 'wide', m: 'o' }); tHud(st, '1', '14:31'); tSign(st, 'q4', 'MENOS DE 4 MINUTOS', tP(Q, 0, 2.7, 0), 2.8, '#f6c744', INK, tK(s, 'q')); } },
  { id: 'pulse', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); tCam(st, u, tP(Q, 1.8, 1.5, 4.0), tP(Q, 1.6, 1.5, 3.6), tP(Q, 0.6, 1.2, 1.0), tP(Q, 0.6, 1.2, 1.0), 42, 0, [t, s.t0 + 0.2, 0.05]);
    tmPerson(st, 1, 'med', tP(Q, 0.9, 0, 1.0), 1.75, { e: 'wide', m: tTalk('im_med', t, 'grin'), a: [160, 40] }); tPic(st, 'ecgG' + Math.floor(t * 6) % 6, tP(Q, -0.6, 1.4, 1.2), 1.1, 640, 360, (g) => tEcg(g, (Math.floor(t * 6) % 6) / 6, false, '64')); } },
  { id: 'wakeup', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0, -1] }); const o = tK(s, 'o'); tCam(st, u, tP(Q, 0.6, 2.6, 4.6), tP(Q, 0.4, 2.3, 4.0), tP(Q, -0.3, 0.4, 1.6), tP(Q, -0.3, 0.4, 1.6), 44, 0);
    tLie(st, 'tucoe', tP(Q, 0, 0.25, 1.5), 1.9, { e: t > o ? 'half' : 'closed', m: 'flat' }); tmPerson(st, 2, 'mae', tP(Q, -1.3, 0, 0.9), 1.65, { e: 'closed', m: 'wavy', a: [120, 100] }); tFlash(st, tBurst(t, tK(s, 's'), 0.35) * 0.7, '200,230,255'); } },
  { id: 'ouvi', fn(t: number, u: number, s: Scene, st: tmS) { st.light('golden', { view: [0, -1] }); tCam(st, u, tP(Q, 0.4, 1.8, 3.8), tP(Q, 0.3, 1.7, 3.4), tP(Q, -0.2, 0.4, 1.6), tP(Q, -0.2, 0.4, 1.6), 40, 0); st.dof(10, tP(Q, 0, 0.4, 1.5));
    tLie(st, 'tucoe', tP(Q, 0, 0.25, 1.5), 1.9, { e: 'half', m: tTalk('im_tuco', t, 'smile') }); tmPerson(st, 2, 'mae', tP(Q, -1.3, 0, 0.9), 1.65, { e: 'closed', m: 'grin', a: [120, 100] }); } },
  // ---------------- after
  { id: 'after', fn(t: number, u: number, s: Scene, st: tmS) { st.light('golden', { view: [0, -1] }); tCam(st, u, tP(H, 2, 1.6, 2), tP(H, 1.6, 1.6, 1.4), tP(H, 0, 1.0, -2), tP(H, 0, 1.0, -2), 44, 0);
    tmPerson(st, 1, 'tucoe', tP(H, 1.2, 0, -1.2), 1.6, { e: 'dot', m: 'smile', a: [10, 10] }); tSign(st, 'eqm', 'EXPERIÊNCIA DE QUASE-MORTE', tP(H, 0, 2.6, -3.2), 3.2, '#fbf7ef', INK, s.t0 + 0.6); } },
  { id: 'sunday', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(K, 0.3, 1.6, 2.2), tP(K, 0.5, 1.6, 1.6), tP(K, 0.3, 1.0, -1.8), tP(K, 0.3, 1.0, -1.8), 44, 0); st.dof(5, tP(K, 0.3, 1, -1.8));
    tmPerson(st, 1, 'tuco', tP(K, -0.6, 0, -1.0), 1.6, { e: 'closed', m: 'grin', a: [70, 20] }); tmPerson(st, 2, 'vovo', tP(K, 1.3, 0, -1.0), 1.45, { e: 'closed', m: 'grin', a: [20, 60] }); tHud(st, '7', 'DOMINGO'); } },
  { id: 'biel2', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(S, -1, 1.5, 6), tP(S, 0, 1.5, 5.6), tP(S, 0, 1.0, 0.5), tP(S, 0, 1.0, 0.5), 42, 0);
    tmPerson(st, 1, 'tuco', tP(S, -0.8, 0, 0.5), 1.6, { e: 'dot', m: 'grin', a: [20, 90] }); tmPerson(st, 2, 'biel', tP(S, 0.8, 0, 0.5), 1.55, { e: 'closed', m: tTalk('im_biel', t, 'grin'), a: [90, 20] });
    tPic(st, 'snk', tP(S, 0, 1.0, 0.7), 0.5, 300, 160, (g) => { ol(g, 10); g.fillStyle = '#e0302a'; g.beginPath(); g.moveTo(20, 130); g.lineTo(30, 50); g.lineTo(140, 40); g.lineTo(280, 110); g.lineTo(280, 140); g.closePath(); g.fill(); g.stroke(); });
    tSign(st, 'obr', 'OBRIGADO!', tP(S, 0.8, 2.3, 0.5), 1.6, '#fbf7ef', INK, tK(s, 'o')); } },
  { id: 'mina2', fn(t: number, u: number, s: Scene, st: tmS) { st.light('golden', { view: [0.3, -1] }); tCam(st, u, tP(S, 1, 1.5, 5.5), tP(S, 0.2, 1.5, 5), tP(S, 0, 1.0, 0.5), tP(S, 0, 1.0, 0.5), 42, 0);
    tmPerson(st, 1, 'tuco', tP(S, -0.7, 0, 0.5), 1.6, { e: 'dot', m: 'wavy', a: [10, 40] }); tmPerson(st, 2, 'mina', tP(S, 0.7, 0, 0.5), 1.5, { e: 'closed', m: 'grin', a: [10, 30] }); } },
  { id: 'lesson', fn(t: number, u: number, s: Scene, st: tmS) { st.light('golden', { view: [0.3, -1] }); tCam(st, u, tP(S, 0, 1.6, 8), tP(S, 0, 1.6, 6.5), tP(S, 0, 1.1, 0.5), tP(S, 0, 1.1, 0.5), 44, 0);
    [['pai', -1.6, 1.8], ['mae', -0.6, 1.65], ['tuco', 0.4, 1.6], ['vovo', 1.3, 1.45], ['biel', 2.2, 1.55]].forEach(([k, x, h], i) => tmPerson(st, 60 + i, k as string, tP(S, x as number, 0, 0.5), h as number, { e: 'closed', m: 'grin', a: [60, 60] }));
    tSign(st, 'les', 'COMO VOCÊ TRATA AS PESSOAS', tP(S, 0.3, 3.0, 0.3), 4.6, '#f6c744', INK, s.t0 + (s.t1 - s.t0) * 0.6); } },
  { id: 'think', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(RM, 0.4, 1.4, 2.2), tP(RM, 0.4, 1.4, 1.6), tP(RM, 0.4, 1.2, -1), tP(RM, 0.4, 1.2, -1), 40, 0); st.dof(8, tP(RM, 0.4, 1.2, -1));
    tmPerson(st, 1, 'tuco', tP(RM, 0.4, 0, -1), 1.6, { e: 'half', m: 'flat', a: [10, 80] }); tSign(st, 'vel', 'O QUE IAM CONTAR SOBRE VOCÊ?', tP(RM, 0.4, 2.2, -1.6), 2.8, '#fbf7ef', INK, s.t0 + 1); } },
  { id: 'fila', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); tPic(st, 'ppl10', tP(U, 0, 7, -2), 18, 1100, 320, (g) => tPeople(g, 10));
    tSign(st, 'fl', 'FILA DO TRANSPLANTE', tP(U, 0, 11.4, -1.5), 11, '#fbf7ef', INK, s.t0 + 0.3); tSign(st, 'av', 'AVISE A SUA FAMÍLIA', tP(U, 0, 2.4, -1.2), 13, '#3aa05a', '#fff', tK(s, 'a')); } },
  { id: 'limit', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); tPic(st, 'brain8', tP(U, -5, 6, -2), 9, 600, 500, (g) => tBrain(g, 1));
    tSign(st, 'np', 'NÃO É PROVA', tP(U, 5.5, 8, -1.5), 8, '#e0302a', '#fff', s.t0 + 0.6); tSign(st, 'ae', 'A CIÊNCIA AINDA ESTUDA', tP(U, 5.5, 4.2, -1.5), 9, '#f6c744', INK, tK(s, 'e')); } },
  { id: 'oriente', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); tPic(st, 'cyc' + Math.floor(t * 6) % 12, tP(U, 0, 6, -2), 11, 600, 600, (g) => tCycle(g, (Math.floor(t * 6) % 12) * 0.5236));
    tSign(st, 'bu', 'BUDISMO', tP(U, -9, 9.6, -1.2), 6, '#f6c744', INK, s.t0 + 0.3); tSign(st, 'hi', 'HINDUÍSMO', tP(U, 9, 9.6, -1.2), 6, '#f29a4a', INK, s.t0 + 0.6); tSign(st, 'li', 'LIBERTAR DO CICLO', tP(U, 0, 1.6, -1.2), 11, '#fbf7ef', INK, s.t0 + (s.t1 - s.t0) * 0.55); } },
  { id: 'today', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(RM, 0.4, 1.4, 2.0), tP(RM, 0.4, 1.45, 1.5), tP(RM, 0.4, 1.3, -1), tP(RM, 0.4, 1.3, -1), 38, 0); st.dof(8, tP(RM, 0.4, 1.2, -1));
    tmPerson(st, 1, 'tuco', tP(RM, 0.4, 0, -1), 1.6, { e: 'dot', m: 'grin', a: [10, 150] }); tPic(st, 'ph', tP(RM, 0.75, 1.55, -0.95), 0.22, 200, 360, (g) => { g.fillStyle = '#1e2350'; g.beginPath(); (g as any).roundRect(0, 0, 200, 360, 30); g.fill(); g.fillStyle = '#5ab0ff'; g.fillRect(16, 30, 168, 290); });
    tSign(st, 'lv', 'LIGA PRA SUA VÓ', tP(RM, 0.4, 2.3, -1.6), 2.4, '#f6c744', INK, tK(s, 'v')); } },
  { id: 'samu', fn(t: number, u: number, s: Scene, st: tmS) { tStudio(st, u); tPic(st, 'samu' + Math.floor(t * 10) % 6, tP(U, 0, 6, -2), 15, 900, 500, (g) => tSamu(g, (Math.floor(t * 10) % 6) / 6));
    tSign(st, 'mc', 'MASSAGEM CARDÍACA SALVA VIDAS', tP(U, 0, 11, -1.5), 16, '#fbf7ef', INK, s.t0 + 0.3); } },
  { id: 'ask', fn(t: number, u: number, s: Scene, st: tmS) { st.light('lamp'); tCam(st, u, tP(P, 0, 1.8, 5), tP(P, 0, 1.8, 4.2), tP(P, 0, 1.3, 0), tP(P, 0, 1.3, 0), 44, 0); mtWake(st, t, false, false);
    tmPerson(st, 1, 'tuco', tP(P, 0, 0, 0.4), 1.6, { e: 'dot', m: 'grin', a: [10, 150] }); tSign(st, 'who', 'QUEM IA ESTAR LÁ?', tP(P, 0, 2.5, 0), 2.8, '#f6c744', INK, s.t0 + 1); } },
  { id: 'sub', fn(t: number, u: number, s: Scene, st: tmS) { st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(S, 0, 1.6, 6), tP(S, 0, 1.6, 5), tP(S, 0, 1.2, 0.5), tP(S, 0, 1.2, 0.5), 42, 0);
    tmPerson(st, 1, 'tuco', tP(S, -1.2, 0, 0.5), 1.6, { e: 'dot', m: 'grin', a: [10, 120] }); const k = tC((t - s.t0 - 1.5) / 0.3); tPic(st, 'subb' + (k > 0.5 ? 1 : 0), tP(S, 1.0, 1.4, 0.6), 2.2, 900, 260, (g) => tSub(g, k)); } },
], tmInit, (t, u, shot, s) => { const st = TM.st!; if (TM.fan) TM.fan.visible = false; if (TM.cars) TM.cars.forEach((c) => (c.visible = false)); if (TM.ball) TM.ball.visible = false; shot.fn(t, u, s, st); });

// <lines>
const IM_LINES = [{"who": "im_narr", "t0": 0.3, "t1": 8.516}, {"who": "im_narr", "t0": 9.416, "t1": 19.935}, {"who": "im_narr", "t0": 20.835, "t1": 27.781}, {"who": "im_narr", "t0": 28.681, "t1": 35.198}, {"who": "im_narr", "t0": 36.098, "t1": 44.842}, {"who": "im_vo", "t0": 45.742, "t1": 47.952}, {"who": "im_narr", "t0": 48.852, "t1": 58.867}, {"who": "im_narr", "t0": 59.767, "t1": 73.945}, {"who": "im_narr", "t0": 74.845, "t1": 82.293}, {"who": "im_tuco", "t0": 83.193, "t1": 86.769}, {"who": "im_narr", "t0": 87.669, "t1": 97.228}, {"who": "im_biel", "t0": 98.128, "t1": 107.834}, {"who": "im_narr", "t0": 108.734, "t1": 120.254}, {"who": "im_narr", "t0": 121.154, "t1": 131.712}, {"who": "im_narr", "t0": 132.612, "t1": 138.375}, {"who": "im_narr", "t0": 139.275, "t1": 145.065}, {"who": "im_mae", "t0": 145.965, "t1": 149.094}, {"who": "im_narr", "t0": 149.994, "t1": 163.177}, {"who": "im_narr", "t0": 164.077, "t1": 172.797}, {"who": "im_narr", "t0": 173.697, "t1": 183.15}, {"who": "im_narr", "t0": 184.05, "t1": 196.753}, {"who": "im_narr", "t0": 197.653, "t1": 206.675}, {"who": "im_biel", "t0": 207.575, "t1": 209.896}, {"who": "im_tuco", "t0": 210.796, "t1": 214.082}, {"who": "im_narr", "t0": 214.982, "t1": 225.575}, {"who": "im_narr", "t0": 226.475, "t1": 235.495}, {"who": "im_narr", "t0": 236.395, "t1": 248.096}, {"who": "im_narr", "t0": 248.996, "t1": 258.789}, {"who": "im_biel", "t0": 259.689, "t1": 262.466}, {"who": "im_narr", "t0": 263.366, "t1": 273.814}, {"who": "im_narr", "t0": 274.714, "t1": 287.109}, {"who": "im_rep", "t0": 288.009, "t1": 295.682}, {"who": "im_narr", "t0": 296.582, "t1": 308.956}, {"who": "im_narr", "t0": 309.856, "t1": 317.986}, {"who": "im_narr", "t0": 318.886, "t1": 327.263}, {"who": "im_mae", "t0": 328.163, "t1": 330.71}, {"who": "im_narr", "t0": 331.61, "t1": 339.158}, {"who": "im_narr", "t0": 340.058, "t1": 355.371}, {"who": "im_narr", "t0": 356.271, "t1": 364.521}, {"who": "im_tuco", "t0": 365.421, "t1": 369.028}, {"who": "im_narr", "t0": 369.928, "t1": 393.795}, {"who": "im_narr", "t0": 394.695, "t1": 405.495}, {"who": "im_narr", "t0": 406.395, "t1": 411.032}, {"who": "im_narr", "t0": 411.932, "t1": 422.918}, {"who": "im_narr", "t0": 423.818, "t1": 433.987}, {"who": "im_narr", "t0": 434.887, "t1": 446.921}, {"who": "im_narr", "t0": 447.821, "t1": 461.5}, {"who": "im_narr", "t0": 462.4, "t1": 468.862}, {"who": "im_narr", "t0": 469.762, "t1": 479.099}, {"who": "im_narr", "t0": 479.999, "t1": 484.936}, {"who": "im_tuco", "t0": 485.836, "t1": 488.514}];
// </lines>
// =====================================================================
//  IMAGINA SÓ, SPEED (2.5D): every scene poses the camera, the light, the cast and the props from t. World in
//  world-cartoon.ts, shot list and titles in tools/make-scenes.py. Heights are in metres; giant days use the MINI set
//  or SPACE (Earth radius 20). HUD: day + speed.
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
    g.fillStyle = fg; g.font = '900 112px "Arial Black", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, cw / 2, ch / 2 + 6);
  } });
};
// a picture card drawn with the canvas (props, diagrams); fn draws on a cw x ch canvas
const tPic = (st: tmS, key: string, at: tm_V3, w: number, cw: number, ch: number, fn: (g: CanvasRenderingContext2D) => void) =>
  st.card({ key: 'tm-pic-' + key, cw, ch, at, w, h: (w * ch) / cw, draw: (p: any) => fn(p.g) });
// the space pieces, set every space shot (r = radius in metres; null hides)
const tSpace = (o: { earth?: [tm_V3, number] | null; moon?: [tm_V3, number] | null; jup?: [tm_V3, number] | null; sun?: [tm_V3, number] | null; star?: [tm_V3, number, string] | null; iss?: tm_V3 | null; spin?: number; rings?: number }) => {
  const set = (m: THREE.Object3D | undefined, v: [tm_V3, number] | null | undefined, base: number) => { if (!m) return; m.visible = !!v; if (v) { m.position.set(...tP(TM_SP, ...v[0])); m.scale.setScalar(v[1] / base); } };
  set(TM.earth, o.earth, 20); set(TM.moon, o.moon, 5.4); set(TM.jup, o.jup, 40); set(TM.sun, o.sun, 30);
  if (TM.star) { TM.star.visible = !!o.star; if (o.star) { TM.star.position.set(...tP(TM_SP, ...o.star[0])); TM.star.scale.setScalar(o.star[1] / 30); (TM.star.material as THREE.MeshBasicMaterial).color.set(o.star[2]); } }
  if (TM.iss) { TM.iss.visible = !!o.iss; if (o.iss) TM.iss.position.set(...tP(TM_SP, ...o.iss)); }
  if (TM.earth && o.spin !== undefined) TM.earth.rotation.y = o.spin;
  if (TM.ring && TM.ring2) { const on = o.rings !== undefined && !!o.earth; TM.ring.visible = TM.ring2.visible = on;
    if (on) { const at = tP(TM_SP, ...o.earth![0]), k = o.earth![1] / 20; TM.ring.position.set(...at); TM.ring2.position.set(...at); TM.ring.scale.setScalar(k); TM.ring2.scale.setScalar(k); TM.ring.rotation.z = o.rings!; TM.ring2.rotation.z = -o.rings! * 0.7; } }
};
const tNoSpace = () => tSpace({});
// glowing star halo card (for the star scenes)
const tGlow = (st: tmS, at: tm_V3, w: number, hot: number) => tPic(st, 'glow' + Math.round(hot * 10), at, w, 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, `rgba(255,${200 + 40 * hot},${80 + 100 * hot},${0.6 * hot})`); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
// props drawn as pictures
const tElephant = (g: CanvasRenderingContext2D) => { g.lineWidth = 10; g.strokeStyle = '#1e2350'; g.fillStyle = '#9a9aa8';
  const E = (x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.stroke(); };
  for (const x of [130, 190, 310, 370]) { g.fillRect(x - 24, 230, 48, 120); g.strokeRect(x - 24, 230, 48, 120); } E(250, 200, 170, 110); E(430, 160, 80, 80); E(390, 150, 60, 70);
  g.beginPath(); g.moveTo(490, 170); g.quadraticCurveTo(540, 260, 500, 340); g.lineWidth = 34; g.stroke(); g.strokeStyle = '#9a9aa8'; g.lineWidth = 20; g.stroke(); g.fillStyle = '#1e2350'; g.beginPath(); g.arc(455, 140, 9, 0, 7); g.fill(); };
const tFood = (g: CanvasRenderingContext2D) => { for (let i = 0; i < 14; i++) { const x = 70 + ((i * 97) % 360), y = 330 - Math.floor(i / 4) * 60; g.fillStyle = '#fbf7ef'; g.strokeStyle = '#1e2350'; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, 70, 20, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = ['#c87a3a', '#e0302a', '#f6c744', '#3aa05a'][i % 4]; g.beginPath(); g.ellipse(x, y - 14, 44, 22, 0, 0, 7); g.fill(); g.stroke(); } };
const tTruck = (g: CanvasRenderingContext2D, on: boolean) => { g.lineWidth = 8; g.strokeStyle = '#1e2350'; g.fillStyle = '#3a7aff'; g.beginPath(); (g as any).roundRect(40, 250, 280, 130, 50); g.fill(); g.stroke(); g.fillStyle = '#f6c744'; g.fillRect(320, 270, 120, 110); g.strokeRect(320, 270, 120, 110);
  g.fillStyle = '#1e2350'; for (const x of [110, 380]) { g.beginPath(); g.arc(x, 390, 36, 0, 7); g.fill(); }
  if (on) { g.strokeStyle = 'rgba(140,210,255,0.9)'; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(60, 260); g.quadraticCurveTo(10, 80, 120, 10); g.stroke(); } };
const tWhale = (g: CanvasRenderingContext2D) => { g.lineWidth = 10; g.strokeStyle = '#1e2350'; g.fillStyle = '#3a6ab0'; g.beginPath(); g.moveTo(80, 200); g.quadraticCurveTo(200, 60, 600, 90); g.quadraticCurveTo(880, 110, 920, 190); g.quadraticCurveTo(880, 270, 600, 280); g.quadraticCurveTo(300, 300, 80, 200); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(80, 200); g.lineTo(-10, 110); g.lineTo(20, 200); g.lineTo(-10, 290); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#1e2350'; g.beginPath(); g.arc(800, 160, 12, 0, 7); g.fill(); g.strokeStyle = '#9ac0e8'; g.lineWidth = 18; g.beginPath(); g.moveTo(200, 230); g.quadraticCurveTo(500, 290, 880, 210); g.stroke(); };
const tAnt = (g: CanvasRenderingContext2D) => { g.lineWidth = 8; g.strokeStyle = '#1e2350'; g.fillStyle = '#3aa05a'; g.beginPath(); g.moveTo(120, 220); g.quadraticCurveTo(260, -40, 460, 80); g.quadraticCurveTo(300, 140, 120, 220); g.fill(); g.stroke();
  g.fillStyle = '#3a2016'; for (const [x, y, r] of [[120, 300, 60], [220, 290, 40], [300, 270, 44]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.75, 0, 0, 7); g.fill(); g.stroke(); }
  for (const x of [130, 200, 260]) { g.beginPath(); g.moveTo(x, 300); g.lineTo(x - 30, 380); g.moveTo(x, 300); g.lineTo(x + 30, 380); g.stroke(); } };
const tEye = (g: CanvasRenderingContext2D, look: number) => { g.lineWidth = 16; g.strokeStyle = '#1e2350'; g.fillStyle = '#fbf7ef'; g.beginPath(); g.ellipse(400, 200, 380, 180, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#5a3a20'; g.beginPath(); g.arc(400 + look * 120, 210, 130, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#1e2350'; g.beginPath(); g.arc(400 + look * 120, 210, 60, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(360 + look * 120, 170, 24, 0, 7); g.fill(); };
const tCloud = (g: CanvasRenderingContext2D) => { g.fillStyle = 'rgba(255,255,255,0.95)'; for (const [x, y, r] of [[120, 120, 70], [200, 90, 90], [300, 110, 80], [380, 130, 60], [250, 150, 90]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } };
const tPlane = (g: CanvasRenderingContext2D) => { g.lineWidth = 8; g.strokeStyle = '#1e2350'; g.fillStyle = '#fbf7ef'; g.beginPath(); g.moveTo(20, 110); g.lineTo(360, 100); g.quadraticCurveTo(400, 110, 360, 130); g.lineTo(20, 130); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(180, 115); g.lineTo(120, 30); g.lineTo(160, 30); g.lineTo(240, 115); g.fill(); g.stroke(); g.beginPath(); g.moveTo(40, 112); g.lineTo(10, 60); g.lineTo(40, 60); g.lineTo(80, 112); g.fill(); g.stroke(); };
const tCrack = (g: CanvasRenderingContext2D, k: number) => { g.fillStyle = '#0a1a2a'; g.fillRect(0, 0, 400, 800); g.fillStyle = 'rgba(40,80,120,0.6)'; g.fillRect(80, 0, 240, 800);
  g.fillStyle = '#cfe8ff'; g.strokeStyle = '#1e2350'; g.lineWidth = 8; g.beginPath(); g.moveTo(160, 0); g.quadraticCurveTo(140, 400, 170, 800); g.lineTo(230, 800); g.quadraticCurveTo(260, 400, 240, 0); g.closePath(); g.fill(); g.stroke();
  if (k > 0) { g.strokeStyle = '#e0302a'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); const pts = [[150, 380], [190, 360], [170, 400], [220, 390], [200, 430], [252, 416]]; const n = Math.max(1, Math.round(k * 5)); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= n; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); } };
const tWave = (g: CanvasRenderingContext2D, ph: number, big: boolean) => { g.clearRect(0, 0, 1200, 300); g.strokeStyle = big ? '#e0302a' : '#3aa05a'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath();
  const L = big ? 700 : 90, A = big ? 110 : 40; for (let x = 0; x <= 1200; x += 6) { const y = 150 + Math.sin(((x + ph * L) / L) * Math.PI * 2) * A; if (x) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); };
const tCal = (g: CanvasRenderingContext2D, d: string, sub: string, c: string) => { g.fillStyle = '#fbf7ef'; g.strokeStyle = '#1e2350'; g.lineWidth = 14; g.beginPath(); (g as any).roundRect(10, 10, 580, 420, 36); g.fill(); g.stroke(); g.fillStyle = c; g.beginPath(); (g as any).roundRect(10, 10, 580, 120, 36); g.fill(); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '900 80px "Arial Black", Arial'; g.fillText(d, 300, 74); g.fillStyle = '#1e2350'; g.font = `900 ${sub.length > 10 ? 64 : 92}px "Arial Black", Arial`; g.fillText(sub, 300, 290); };
const tGrid = (g: CanvasRenderingContext2D, n: number) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 54px "Arial Black", Arial';
  for (let i = 0; i < n; i++) { const x = 20 + (i % 10) * 120, y = 20 + Math.floor(i / 10) * 120; g.fillStyle = '#fbf7ef'; g.strokeStyle = '#1e2350'; g.lineWidth = 6; g.beginPath(); (g as any).roundRect(x, y, 104, 104, 14); g.fill(); g.stroke(); g.fillStyle = '#1e2350'; g.fillText(String(i + 1), x + 52, y + 56); } };
const tPhone = (g: CanvasRenderingContext2D) => { g.fillStyle = '#1e2350'; g.beginPath(); (g as any).roundRect(10, 10, 260, 480, 36); g.fill(); g.fillStyle = '#bfe4ff'; g.fillRect(30, 50, 220, 400); g.fillStyle = '#e0342c'; g.beginPath(); g.arc(140, 220, 70, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.fillRect(122, 170, 36, 70); g.beginPath(); g.arc(140, 240, 30, 0, Math.PI); g.fill(); g.fillStyle = '#1e2350'; g.font = '900 34px Arial'; g.textAlign = 'center'; g.fillText('VOZ ×2048', 140, 360); };
const tBill = (g: CanvasRenderingContext2D) => { g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, 200, 800); g.strokeStyle = '#8a8f9e'; g.lineWidth = 8; for (let y = 40; y < 780; y += 50) { g.beginPath(); g.moveTo(24, y); g.lineTo(176, y); g.stroke(); } };
const tLying = (st: tmS, at: tm_V3, w: number, P: TmPose) => { const d = tmDraw('tuco', P); st.card({ key: 'tm-lying-' + d.key, cw: 1000, ch: 600, at, w, h: w * 0.6, draw: (p: any) => { p.rot = [-Math.PI / 2, 300, 500, 180, -200]; d.draw(p, 0); } }); };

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
// ---- props drawn as pictures
const tCheetah = (g: CanvasRenderingContext2D, run: number) => { ol(g); g.fillStyle = '#f2b84a'; const leg = (x: number, a: number) => { g.save(); g.translate(x, 190); g.rotate(a); g.fillRect(-14, 0, 28, 100); g.strokeRect(-14, 0, 28, 100); g.restore(); };
  leg(140, Math.sin(run) * 0.6); leg(420, -Math.sin(run) * 0.6); g.beginPath(); g.ellipse(280, 160, 200, 70, 0, 0, 7); g.fill(); g.stroke(); leg(180, -Math.sin(run) * 0.6); leg(460, Math.sin(run) * 0.6);
  g.beginPath(); g.ellipse(500, 120, 70, 55, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(80, 150); g.quadraticCurveTo(10, 120, 30, 60); g.lineWidth = 18; g.stroke(); g.lineWidth = 8;
  g.fillStyle = '#3a2a1a'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(120 + (i * 53) % 320, 120 + (i * 31) % 80, 9, 0, 7); g.fill(); } g.beginPath(); g.arc(520, 108, 9, 0, 7); g.fill();
  g.strokeStyle = '#3a2a1a'; g.lineWidth = 5; g.beginPath(); g.moveTo(515, 120); g.lineTo(540, 165); g.stroke(); };
const tF1 = (g: CanvasRenderingContext2D) => { ol(g); g.fillStyle = '#e0302a'; g.beginPath(); g.moveTo(20, 150); g.lineTo(620, 130); g.lineTo(680, 160); g.lineTo(600, 180); g.lineTo(20, 180); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#1e2350'; g.fillRect(260, 100, 120, 40); g.fillStyle = '#e0302a'; g.fillRect(10, 90, 60, 60); g.strokeRect(10, 90, 60, 60); g.fillStyle = '#1e2350'; for (const x of [120, 540]) { g.beginPath(); g.arc(x, 180, 40, 0, 7); g.fill(); } tTxt(g, '1', 330, 160, 40, '#fff'); };
const tTrain = (g: CanvasRenderingContext2D) => { ol(g); g.fillStyle = '#f4f6fb'; g.beginPath(); g.moveTo(0, 60); g.lineTo(760, 60); g.quadraticCurveTo(990, 70, 1000, 190); g.lineTo(0, 190); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#2f5aa8'; g.fillRect(0, 140, 990, 18); g.fillStyle = '#5a7ab0'; for (let x = 40; x < 720; x += 90) g.fillRect(x, 85, 60, 36); g.beginPath(); g.moveTo(800, 80); g.quadraticCurveTo(930, 90, 950, 130); g.lineTo(800, 130); g.fill(); };
const tBulletP = (g: CanvasRenderingContext2D) => { ol(g); g.fillStyle = '#d8a040'; g.beginPath(); g.moveTo(20, 30); g.lineTo(240, 30); g.quadraticCurveTo(380, 70, 240, 110); g.lineTo(20, 110); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#b8782a'; g.fillRect(20, 30, 40, 80); g.strokeRect(20, 30, 40, 80); };
const tChinelo = (g: CanvasRenderingContext2D, smoke: number) => { ol(g); g.fillStyle = '#3a8ad8'; g.beginPath(); g.ellipse(200, 220, 170, 60, -0.1, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#f6c744'; g.lineWidth = 16; g.beginPath(); g.moveTo(110, 220); g.quadraticCurveTo(200, 120, 300, 210); g.stroke();
  g.fillStyle = `rgba(200,200,210,${0.7 * smoke})`; for (const [x, y, r] of [[120, 120, 40], [200, 80, 55], [290, 110, 45], [240, 40, 40]]) { g.beginPath(); g.arc(x, y - smoke * 20, r * (0.6 + smoke * 0.4), 0, 7); g.fill(); } };
const tSneakers = (g: CanvasRenderingContext2D, n: number) => { for (let i = 0; i < n; i++) { const x = 90 + (i % 5) * 110, y = 380 - Math.floor(i / 5) * 70; ol(g, 6); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x - 60, y); g.lineTo(x - 50, y - 40); g.lineTo(x + 20, y - 46); g.lineTo(x + 60, y - 10); g.lineTo(x + 58, y + 12); g.lineTo(x - 60, y + 12); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#e0302a'; g.fillRect(x - 40, y - 30, 40, 10); } };
const tTicket = (g: CanvasRenderingContext2D) => { ol(g); g.fillStyle = '#fbf7ee'; g.fillRect(10, 10, 380, 500); g.strokeRect(10, 10, 380, 500); g.fillStyle = '#e0302a'; g.fillRect(10, 10, 380, 90); tTxt(g, 'MULTA', 200, 58, 64, '#fff');
  g.fillStyle = '#9ab0c8'; g.fillRect(50, 130, 300, 190); g.fillStyle = '#e0342c'; g.beginPath(); g.ellipse(200, 250, 40, 60, 0, 0, 7); g.fill(); g.fillStyle = '#ecebfa'; g.beginPath(); g.arc(200, 180, 34, 0, 7); g.fill(); tTxt(g, '75 KM/H', 200, 380, 52); tTxt(g, 'A PÉ', 200, 450, 48, '#e0302a'); };
const tFridges = (g: CanvasRenderingContext2D) => { ol(g); for (const x of [40, 280]) { g.fillStyle = '#f0f0f4'; g.beginPath(); (g as any).roundRect(x, 20, 200, 460, 20); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x, 200); g.lineTo(x + 200, 200); g.stroke(); g.fillStyle = INK; g.fillRect(x + 170, 80, 10, 80); g.fillRect(x + 170, 240, 10, 100); } };
const tCurve = (g: CanvasRenderingContext2D, k: number) => { g.fillStyle = '#3aa05a'; g.fillRect(0, 0, 1000, 600); g.fillStyle = '#6a6c74'; g.fillRect(0, 380, 700, 90); g.fillRect(610, 0, 90, 470);
  g.strokeStyle = '#fff'; g.lineWidth = 6; g.setLineDash([30, 20]); g.beginPath(); g.moveTo(0, 425); g.lineTo(655, 425); g.lineTo(655, 0); g.stroke(); g.setLineDash([]);
  g.strokeStyle = '#e0302a'; g.lineWidth = 14; g.beginPath(); g.moveTo(0, 425); g.lineTo(Math.min(1000, 655 + k * 345), 425 - k * 60); g.stroke();
  g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(720, 60, 260, 170); g.beginPath(); g.moveTo(850, 60); g.lineTo(850, 230); g.stroke(); g.beginPath(); g.arc(850, 145, 30, 0, 7); g.stroke(); };
const tHole = (g: CanvasRenderingContext2D) => { g.fillStyle = '#e8d8b8'; g.fillRect(0, 0, 600, 600); g.strokeStyle = '#b89a7a'; g.lineWidth = 4; for (let y = 0; y < 600; y += 50) for (let x = (y / 50) % 2 ? 0 : 50; x < 600; x += 100) g.strokeRect(x, y, 100, 50);
  g.fillStyle = '#1a1420'; g.beginPath(); g.arc(300, 170, 95, 0, 7); g.fill(); g.fillRect(215, 250, 170, 200); g.fillRect(225, 440, 60, 160); g.fillRect(315, 440, 60, 160); g.fillRect(120, 260, 100, 60); g.fillRect(380, 260, 100, 60);
  g.beginPath(); for (const [x, y] of [[230, 90], [260, 40], [300, 70], [340, 30], [370, 90]]) g.lineTo(x, y); g.fill(); };
const tShock = (g: CanvasRenderingContext2D, k: number) => { g.clearRect(0, 0, 800, 500); for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(255,255,255,${0.85 - i * 0.18})`; g.lineWidth = 16 - i * 3; g.beginPath(); const r = 80 + i * 80 + k * 60; g.ellipse(620, 250, r * 0.5, r, 0, Math.PI * 0.5, Math.PI * 1.5); g.stroke(); } };
const tBubbleT = (g: CanvasRenderingContext2D, txt: string) => { ol(g); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(150, 95, 140, 85, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(90, 160); g.lineTo(60, 215); g.lineTo(140, 172); g.fill(); g.stroke(); tTxt(g, txt, 150, 98, 80); };
const tWatch = (g: CanvasRenderingContext2D, txt: string) => { ol(g, 12); g.fillStyle = '#f6c744'; g.fillRect(170, 10, 60, 40); g.strokeRect(170, 10, 60, 40); g.fillStyle = '#fbf7ee'; g.beginPath(); g.arc(200, 260, 180, 0, 7); g.fill(); g.stroke(); tTxt(g, txt, 200, 265, txt.length > 4 ? 84 : 110); };
const tMap = (g: CanvasRenderingContext2D, k: number) => { ol(g, 10); g.fillStyle = '#3aa05a'; g.beginPath(); for (const [x, y] of [[300, 40], [440, 90], [520, 170], [640, 230], [660, 320], [560, 420], [520, 560], [420, 660], [330, 760], [300, 650], [210, 520], [90, 440], [60, 300], [140, 200], [230, 160]]) g.lineTo(x, y); g.closePath(); g.fill(); g.stroke();
  tTxt(g, 'OIAPOQUE', 330, 30, 34); tTxt(g, 'CHUÍ', 330, 790, 34); g.strokeStyle = '#e0302a'; g.lineWidth = 14; g.setLineDash([24, 14]); g.beginPath(); g.moveTo(320, 60); g.lineTo(320 + Math.sin(k * 3) * 30, 60 + k * 690); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#e0342c'; g.beginPath(); g.arc(320 + Math.sin(k * 3) * 30, 60 + k * 690, 22, 0, 7); g.fill(); g.stroke(); };
const tBowl = (g: CanvasRenderingContext2D) => { ol(g); g.fillStyle = '#e0302a'; g.beginPath(); g.arc(200, 140, 150, 0, Math.PI); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#f6d878'; g.beginPath(); g.ellipse(200, 140, 150, 26, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = '#a8743e'; g.lineWidth = 12; g.beginPath(); g.moveTo(240, 140); g.lineTo(360, 10); g.moveTo(270, 140); g.lineTo(390, 20); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(150, 130, 24, 0, 7); g.fill(); g.fillStyle = '#f6c744'; g.beginPath(); g.arc(150, 130, 11, 0, 7); g.fill(); };
const tCannon = (g: CanvasRenderingContext2D, k: number) => { ol(g, 10); g.fillStyle = '#2f74d0'; g.beginPath(); g.arc(450, 420, 240, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#3aa05a'; g.beginPath(); g.arc(400, 360, 80, 0, 7); g.fill(); g.fillStyle = '#e0342c'; g.beginPath(); g.arc(450, 170, 18, 0, 7); g.fill(); g.stroke();
  const n = Math.min(4, Math.floor(k * 5)); for (let i = 0; i < n; i++) { g.strokeStyle = i === 3 ? '#f6c744' : '#fbf7ee'; g.lineWidth = 8; g.setLineDash(i === 3 ? [] : [18, 12]); g.beginPath();
    if (i < 3) { const r = 160 + i * 150; g.moveTo(450, 170); g.quadraticCurveTo(450 + r * 0.8, 170, 450 + r * 0.55 + 60, 420 - 240 * Math.cos(0.4 + i * 0.25) + 40); } else g.arc(450, 420, 250, -Math.PI / 2, Math.PI * 1.5); g.stroke(); } g.setLineDash([]); };
const tProbe = (g: CanvasRenderingContext2D) => { ol(g); g.fillStyle = '#d8d8e0'; g.fillRect(150, 100, 120, 100); g.strokeRect(150, 100, 120, 100); g.fillStyle = '#f2c230'; g.beginPath(); g.ellipse(120, 150, 30, 110, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#3a5a9a'; g.fillRect(270, 130, 120, 40); g.strokeRect(270, 130, 120, 40); };
const tChart = (g: CanvasRenderingContext2D, k: number, label: string) => { ol(g, 8); g.fillStyle = '#fbf7ee'; g.beginPath(); (g as any).roundRect(10, 10, 980, 580, 30); g.fill(); g.stroke(); g.beginPath(); g.moveTo(80, 60); g.lineTo(80, 520); g.lineTo(940, 520); g.stroke();
  g.strokeStyle = '#e0302a'; g.lineWidth = 14; g.beginPath(); const n = Math.max(2, Math.round(k * 100)); for (let i = 0; i <= n; i++) { const x = 80 + (i / 100) * 840, y = 520 - (Math.pow(1.03, i * 3.64) - 1) / (Math.pow(1.03, 364) - 1) * 440; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.strokeStyle = '#3aa05a'; g.lineWidth = 8; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(80, 520); g.lineTo(80 + k * 840, 520 - k * 30); g.stroke(); g.setLineDash([]); tTxt(g, label, 500, 70, 54, '#e0302a'); tTxt(g, 'DIA 1', 120, 555, 30); tTxt(g, 'DIA 365', 900, 555, 30); };
const tIcons = (g: CanvasRenderingContext2D, n: number) => { const it = [['R$', '#3aa05a'], ['🦠', '#8a5ac8'], ['📖', '#2f74d0']]; ol(g); for (let i = 0; i < n; i++) { const x = 150 + i * 300; g.fillStyle = it[i][1]; g.beginPath(); g.arc(x, 150, 120, 0, 7); g.fill(); g.stroke();
  if (i === 0) tTxt(g, 'R$', x, 155, 100, '#fff'); if (i === 1) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, 150, 50, 0, 7); g.fill(); for (let a = 0; a < 8; a++) { g.fillRect(x + Math.cos(a * 0.785) * 60 - 8, 150 + Math.sin(a * 0.785) * 60 - 8, 16, 16); } }
  if (i === 2) { g.fillStyle = '#fff'; g.fillRect(x - 70, 100, 65, 100); g.fillRect(x + 5, 100, 65, 100); } } };
const tSubBtn = (g: CanvasRenderingContext2D, k: number) => { ol(g, 10); g.fillStyle = k > 0.5 ? '#8a8f9e' : '#e0302a'; g.beginPath(); (g as any).roundRect(10, 10, 680, 200, 100); g.fill(); g.stroke(); tTxt(g, k > 0.5 ? 'INSCRITO ✓' : 'INSCREVER-SE', 350, 112, 72, '#fff'); };
const tWall = (g: CanvasRenderingContext2D) => { const gr = g.createLinearGradient(0, 0, 1000, 0); gr.addColorStop(0, 'rgba(120,200,255,0)'); gr.addColorStop(0.7, 'rgba(160,220,255,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0.95)'); g.fillStyle = gr; g.fillRect(0, 0, 1000, 600);
  tTxt(g, 'VELOCIDADE', 820, 250, 54, INK); tTxt(g, 'DA LUZ', 820, 320, 64, INK); };
const tClock = (g: CanvasRenderingContext2D, a: number) => { ol(g, 12); g.fillStyle = '#fbf7ee'; g.beginPath(); g.arc(200, 200, 180, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(200, 200); g.lineTo(200 + Math.sin(a) * 140, 200 - Math.cos(a) * 140); g.stroke(); g.beginPath(); g.moveTo(200, 200); g.lineTo(200 + Math.sin(a / 12) * 90, 200 - Math.cos(a / 12) * 90); g.stroke(); };
const tWindL = (g: CanvasRenderingContext2D) => { g.clearRect(0, 0, 960, 200); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { g.lineWidth = 3 + (i % 3) * 3; const y = 20 + i * 15; g.beginPath(); g.moveTo((i * 137) % 400, y); g.lineTo((i * 137) % 400 + 300 + (i % 4) * 80, y); g.stroke(); } };
const tSmoke = (g: CanvasRenderingContext2D) => { g.clearRect(0, 0, 1000, 200); for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(230,230,235,${0.12 + 0.04 * (i % 3)})`; g.beginPath(); g.arc(40 + i * 60, 100 + Math.sin(i) * 20, 20 + i * 3, 0, 7); g.fill(); } };
// the speed sign: white circle with a red ring and the number
const tLimit60 = (g: CanvasRenderingContext2D) => { g.fillStyle = '#fff'; g.strokeStyle = '#e0302a'; g.lineWidth = 34; g.beginPath(); g.arc(150, 150, 120, 0, 7); g.fill(); g.stroke(); tTxt(g, '60', 150, 158, 120); };

// ---------------------------------------------------------------- the shots
const S = TM_ST, C = TM_CITY, M = TM_MINI, R = TM_ROOM, K = TM_KIT, U = STU;
const W_ = -4.5;   // the north sidewalk lane on the street
CT.shots([
  // ================================================ hook
  { id: 'hook', fn(t: number, u: number, s: Scene, st: tmS) { const a = t * 2.2; tSpace({ earth: [[0, 0, 0], 20], spin: t * 0.15, rings: t * 0.6, moon: [[70, 20, -60], 5.4] }); st.light('day', { view: [0, -1] });
    tCam(st, u, tP(TM_SP, 0, 22, 90), tP(TM_SP, 8, 16, 72), tP(TM_SP, 0, 0, 0), tP(TM_SP, 0, 2, 0), 44, 3); tSpeed(st, 0.4 + tBurst(t, tK(s, 'h'), 1) * 0.6);
    tmPerson(st, 1, 'tuco', tP(TM_SP, Math.cos(a) * 30, 4 + Math.sin(a) * 8, Math.sin(a) * 30), 9, tRun(t, 18), false); } },
  { id: 'hook2', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 26), tP(U, 0, 6, 22), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0);
    for (let i = 0; i < 6; i++) tSign(st, 'p' + i, '+3%', tP(U, -12.5 + i * 5, 3 + (i % 2) * 5, -2), 4.0, ['#f6c744', '#3aa05a', '#5ab0ff', '#f29a4a', '#e0302a', '#fbf7ef'][i], INK, s.t0 + 0.3 + i * (tK(s, 'p') - s.t0) / 6);
    tmPerson(st, 1, 'tuco', tP(U, 0, 0, 4), 3.2, tRun(t, 10 + (t - s.t0) * 4)); } },
  { id: 'tease1', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const d = t - s.t0;
    tCam(st, u, tP(S, -2, 1.4, 1.5), tP(S, -1, 1.4, 1.5), tP(S, -2, 1.0, W_), tP(S, 0, 1.0, W_), 42, 2); st.dof(6, tP(S, -1, 1, W_)); tHud(st, '1', '4 KM/H');
    tmPerson(st, 1, 'tuco', tP(S, -4 + d * 0.35, 0, W_), 1.6, tWalk(t, 3, 'half', 'wavy')); tmPerson(st, 2, 'vovo', tP(S, -6 + d * 0.9, 0, W_ + 0.6), 1.45, { ...tWalk(t, 4, 'closed', 'smile'), a: [10, 30] }); } },
  { id: 'tease2', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const f = tK(s, 'f'); const x = tRide(st, t, u, s, C, -60, 22, -4.9, 7, 2.2, 3);
    tHud(st, '100', '75 KM/H'); tmPerson(st, 1, 'tucog', tP(C, x, 0, -4.9), 1.6, tRun(t, 20)); tFlash(st, tBurst(t, f, 0.4)); tSign(st, 'mm', 'MULTA!', tP(C, x + 2.5, 2.6, -4.9), 2.4, '#e0302a', '#fff', f + 0.2); } },
  { id: 'tease3', fn(t: number, u: number, s: Scene, st: tmS) { const a = t * 3; tSpace({ earth: [[0, 0, 0], 20], spin: t * 0.2, rings: t, sun: [[160, 40, -260], 30] }); st.light('day', { view: [0, -1] });
    tCam(st, u, tP(TM_SP, -20, 10, 70), tP(TM_SP, -6, 6, 62), tP(TM_SP, 0, 0, 0), tP(TM_SP, 0, 0, 0), 44, -3); tHud(st, '365', '188.000 KM/H'); tSpeed(st, 0.6);
    tmPerson(st, 1, 'tucos', tP(TM_SP, Math.cos(a) * 30, Math.sin(a) * 6, Math.sin(a) * 30), 8, tRun(t, 20), false); } },
  { id: 'math', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 7, 28), tP(U, 0, 7, 24), tP(U, 0, 7, 0), tP(U, 0, 7, 0), 40, 0, [t, tK(s, 'm'), 0.4]);
    const k = tC((t - s.t0) / (s.t1 - s.t0)); tPic(st, 'chart' + Math.round(k * 40), tP(U, 0, 7, -3), 22, 1000, 600, (g) => tChart(g, k, '3% POR DIA'));
    tSign(st, 'perig', 'PERIGOSO!', tP(U, 9, 13, -1), 6, '#e0302a', '#fff', tK(s, 'm')); } },
  { id: 'guess', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 26), tP(U, 0, 6, 22), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0);
    tPic(st, 'bullet', tP(U, -5, 7, -2), 9, 400, 140, tBulletP); tSign(st, 'q', 'EM QUE DIA?', tP(U, 6, 8, -2), 9, '#f6c744', INK, s.t0 + 0.4); tSign(st, 'd1', 'DIA 1', tP(U, 0, 2.5, 0), 6, '#fbf7ef', INK, tK(s, 'v'));
    tmPerson(st, 1, 'tuco', tP(U, -9, 0, 3), 3.2, { e: 'wide', m: 'o', a: [10, 150] }); } },
  // ================================================ day 1-10
  { id: 'day1', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const d = t - s.t0, x = -10 + d * 0.28;
    tCam(st, u, tP(S, x + 1.2, 1.3, W_ + 3.2), tP(S, x + 1.6, 1.2, W_ + 2.6), tP(S, x, 1.0, W_), tP(S, x + 0.3, 1.0, W_), 40, 2); st.dof(4, tP(S, x, 1, W_)); tHud(st, '1', '4 KM/H');
    tmPerson(st, 1, 'tuco', tP(S, x, 0, W_), 1.6, { ...tWalk(t, 2.4, 'half', 'wavy'), t: -8 }); tSign(st, 'pad', 'PADARIA', tP(S, x + 9, 3.2, -8.8), 3.4, '#f29a4a', '#fff'); } },
  { id: 'vovo', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const d = t - s.t0;
    tCam(st, u, tP(S, -1.6, 1.3, W_ + 2.4), tP(S, -1.3, 1.3, W_ + 2.2), tP(S, -2.4, 1.15, W_), tP(S, -1.8, 1.15, W_), 38, 2); st.dof(3, tP(S, -2, 1, W_));
    tmPerson(st, 2, 'vovo', tP(S, -3.2 + d * 0.5, 0, W_ + 0.3), 1.45, { ...tWalk(t, 4, 'dot', tTalk('im_vo', t)), a: [10, 30] }); tmPerson(st, 1, 'tuco', tP(S, -3.6 + d * 0.15, 0, W_ - 0.6), 1.6, tWalk(t, 2.4, 'wide', 'o')); } },
  { id: 'passed', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const d = t - s.t0;
    tCam(st, u, tP(S, -2, 1.5, W_ + 5), tP(S, 0, 1.6, W_ + 5), tP(S, -1, 1.0, W_), tP(S, 1, 1.0, W_), 42, 2); tHud(st, '1', '4 KM/H');
    tmPerson(st, 2, 'vovo', tP(S, -2.2 + d * 0.8, 0, W_ + 0.4), 1.45, { ...tWalk(t, 5, 'closed', 'smile'), a: [10, 30] }); tmPerson(st, 1, 'tuco', tP(S, -2 + d * 0.3, 0, W_ - 0.4), 1.6, tWalk(t, 2.4, 'wide', 'open'));
    tSpeed(st, tBurst(t, tK(s, 'p'), 0.6) * 0.5); } },
  { id: 'day10', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const d = t - s.t0, n = 2 + Math.min(8, Math.floor(d * 1.6)), x = -20 + d * 0.5;
    tCam(st, u, tP(S, x + 2, 1.4, W_ + 4.5), tP(S, x + 2.6, 1.4, W_ + 4.5), tP(S, x + 1, 1.2, W_), tP(S, x + 1.4, 1.2, W_), 42, 2); tHud(st, String(n), (4 * Math.pow(1.03, n - 1)).toFixed(1).replace('.', ',') + ' KM/H');
    tmPerson(st, 1, 'tuco', tP(S, x, 0, W_), 1.6, tWalk(t, 3 + n * 0.1)); tPic(st, 'cal' + n, tP(S, x + 1.9, 1.9, W_ + 0.6), 1.1, 600, 440, (g) => tCal(g, 'DIA', String(n), '#3aa05a')); } },
  { id: 'compound', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 7, 28), tP(U, 0, 7, 25), tP(U, 0, 7, 0), tP(U, 0, 7, 0), 40, 0, [t, tK(s, 'm'), 0.4]);
    tSign(st, 'soma', '4 + 3% + 3%...', tP(U, -8, 11, -2), 10, '#fbf7ef', INK, s.t0 + 0.3); tSign(st, 'xx', 'NÃO SOMA', tP(U, -8, 7, -2), 7, '#e0302a', '#fff', tK(s, 's'));
    tSign(st, 'mul', '× 1,03 × 1,03 × 1,03...', tP(U, 6, 4, -1), 13, '#3aa05a', '#fff', tK(s, 'm')); } },
  { id: 'double', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 26), tP(U, 0, 6, 23), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0);
    tSign(st, 'cada', 'A CADA 23 DIAS: × 2', tP(U, 0, 12, -2), 14, '#f6c744', INK, tK(s, 'd'));
    ['4', '8', '16', '32', '64'].forEach((v, i) => tSign(st, 'v' + i, v + ' KM/H', tP(U, -12 + i * 6, 2.5 + i * 1.4, -1), 4.4 + i * 0.3, ['#fbf7ef', '#f6c744', '#3aa05a', '#5ab0ff', '#e0302a'][i], INK, s.t0 + 0.4 + i * 0.5)); } },
  // ================================================ day 24-82
  { id: 'day24', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, S, -30, 2.2, W_, 4.2, 1.3, 0.6); tHud(st, '24', '8 KM/H');
    tmPerson(st, 1, 'tuco', tP(S, x, 0, W_), 1.6, tWalk(t, 7, 'dot', 'grin')); tmPerson(st, 2, 'mae', tP(S, -22, 0, W_ - 1), 1.65, { e: 'wide', m: 'o' }); tmPerson(st, 3, 'biel', tP(S, -14, 0, W_ - 1), 1.5, { e: 'wide', m: 'o' }); } },
  { id: 'gate', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(S, 1.4, 1.35, W_ + 2.8), tP(S, 1.1, 1.3, W_ + 2.4), tP(S, 0.4, 1.2, W_ - 0.5), tP(S, 0.4, 1.2, W_ - 0.5), 38, 2); st.dof(3, tP(S, 0.4, 1.2, W_));
    tSign(st, 'esc', 'ESCOLA · ABRE 7:00', tP(S, -0.6, 2.05, -5.7), 1.8, '#2f5aa8', '#fff'); tSign(st, 'hr', '6:12', tP(S, 2.2, 2.2, -5.6), 1.0, '#fbf7ef', INK);
    tmPerson(st, 1, 'tuco', tP(S, 0.4, 0, W_), 1.6, { e: 'wide', m: tTalk('im_tuco', t, 'grin'), a: [20, 150] }); } },
  { id: 'day47', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, S, -45, 4.4, W_, 4.6, 1.3, 0.8); tHud(st, '47', '16 KM/H');
    tmPerson(st, 1, 'tuco', tP(S, x, 0, W_), 1.6, tRun(t, 10, 'dot', 'smile')); tSign(st, 'mar', 'RITMO DE MARATONA', tP(S, x + 1.3, 2.0, W_), 1.9, '#3aa05a', '#fff', tK(s, 'm')); tPic(st, 'pao', tP(S, x - 0.5, 0.9, W_ + 0.2), 0.5, 400, 300, (g) => { ol(g); g.fillStyle = '#e8b060'; g.beginPath(); g.ellipse(200, 150, 160, 90, 0, 0, 7); g.fill(); g.stroke(); }); } },
  { id: 'bike', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, S, -40, 4.4, 1.5, 5, 1.3, -1.0);
    tmPerson(st, 1, 'tuco', tP(S, x + 2.0 + (t - s.t0) * 0.25, 0, 1.5), 1.6, tRun(t, 10, 'dot', 'grin')); tmPerson(st, 2, 'biel', tP(S, x, 0.35, 1.5), 1.5, { e: 'half', m: tTalk('im_biel', t, 'wavy'), a: [70, 70] });
    tPic(st, 'bk' + Math.floor(t * 8) % 2, tP(S, x, 0.45, 1.55), 1.8, 600, 360, (g) => { ol(g, 12); g.beginPath(); g.arc(120, 250, 100, 0, 7); g.arc(480, 250, 100, 0, 7); g.stroke(); g.strokeStyle = '#2f9ad8'; g.beginPath(); g.moveTo(120, 250); g.lineTo(260, 120); g.lineTo(420, 120); g.lineTo(480, 250); g.moveTo(260, 120); g.lineTo(300, 250); g.lineTo(420, 120); g.stroke(); }); } },
  { id: 'day82', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, C, -120, 12, 0, 6, 1.4, 1.2); tHud(st, '82', '44 KM/H'); tSpeed(st, 0.3);
    tmPerson(st, 1, 'tuco', tP(C, x, 0, 0), 1.6, tRun(t, 16)); tSign(st, 'rec', 'NOVO RECORDE', tP(C, x + 2.2, 2.0, 0), 2.2, '#f6c744', INK, tK(s, 'r')); } },
  { id: 'hundred', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, C, -40, 12, 0, 7, 2.0, 2.5); tSpeed(st, 0.3);
    tmPerson(st, 1, 'tuco', tP(C, x, 0, 0), 1.6, tRun(t, 16)); const n = Math.min(8, (t - s.t0) * 2.4); tPic(st, 'w' + Math.floor(n * 2), tP(C, x + 3.5, 2.4, -1), 1.8, 400, 460, (g) => tWatch(g, n.toFixed(1).replace('.', ',') + ' s')); } },
  { id: 'shoes', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 24), tP(U, 0, 6, 21), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0);
    const sm = tC((t - tK(s, 'c')) / 3); tPic(st, 'chin' + Math.round(sm * 10), tP(U, -7, 6, -2), 9, 400, 300, (g) => tChinelo(g, sm)); const p = tK(s, 'p'), n = t < p ? 0 : Math.min(15, Math.floor((t - p) * 8));
    if (n) tPic(st, 'snk' + n, tP(U, 7, 5, -2), 12, 600, 420, (g) => tSneakers(g, n)); tSign(st, 'td', '1 TÊNIS POR DIA', tP(U, 7, 11, -1), 9, '#e0302a', '#fff', p); } },
  // ================================================ day 100-110
  { id: 'day100', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, C, -70, 4.5, -4.9, 7, 2.0, 2.5); tHud(st, '100', '75 KM/H'); tSpeed(st, 0.25);
    tmPerson(st, 1, 'tucog', tP(C, x, 0, -4.9), 1.6, tRun(t, 18)); tPic(st, 'lim', tP(C, -34, 3.4, -8.7), 1.4, 300, 300, tLimit60); tSign(st, 'sx', '75 > 60', tP(C, x + 3, 2.7, -4.9), 2.2, '#e0302a', '#fff', tK(s, 'l')); } },
  { id: 'radar', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const f = tK(s, 'f'), d = t - s.t0;
    tCam(st, u, tP(C, -12, 3.0, 2), tP(C, -13, 3.6, 1), tP(C, -20, 4.6, -5), tP(C, -20, 4.8, -5), 40, 2, [t, f, 0.3]); tmPerson(st, 1, 'tucog', tP(C, -26 + d * 22, 0, -4.9), 1.6, tRun(t, 20));
    tFlash(st, tBurst(t, f, 0.35)); tPic(st, 'rfl' + Math.round(tBurst(t, f, 0.5) * 5), tP(C, -19.2, 5.45, -4.9), 3, 256, 256, (g) => { const k = tBurst(t, f, 0.5); const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, `rgba(255,255,255,${k})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
    if (t > tK(s, 'm')) tPic(st, 'tk', tP(C, -15.5, 4.2, -2), 1.3, 400, 520, tTicket); } },
  { id: 'multa', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(K, 0.4, 1.4, 1.8), tP(K, 0.2, 1.4, 1.5), tP(K, 0.2, 1.3, -2), tP(K, 0.2, 1.3, -2), 40, 2); st.dof(3, tP(K, 0.2, 1.3, -2));
    tmPerson(st, 2, 'mae', tP(K, -0.5, 0, -2), 1.65, { e: 'angry', m: tTalk('im_mae', t, 'open'), a: [12, 135] }); tPic(st, 'tk', tP(K, -0.05, 1.55, -1.9), 0.42, 400, 520, tTicket);
    tmPerson(st, 1, 'tucog', tP(K, 0.9, 0, -2.2), 1.6, { e: 'wide', m: 'wavy', a: [10, 10] }); } },
  { id: 'cheetah', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, S, -40, 8, 21, 6, 1.3, 1.0); tHud(st, '110', '100 KM/H'); tSpeed(st, 0.25);
    tmPerson(st, 1, 'tucog', tP(S, x + 0.4 + (t - s.t0) * 0.5, 0, 21), 1.6, tRun(t, 20)); tPic(st, 'ch' + Math.floor(t * 10) % 4, tP(S, x - 1.4, 0.75, 21.3), 2.4, 600, 300, (g) => tCheetah(g, t * 14)); tSign(st, 'gu', 'GUEPARDO', tP(S, x - 1.4, 2.2, 21.3), 1.8, '#f6c744', INK, tK(s, 'g')); } },
  { id: 'tired', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(S, 0, 1.5, 27), tP(S, 1, 1.6, 27), tP(S, 0, 0.8, 21), tP(S, 2, 0.8, 21), 40, 2);
    tPic(st, 'cht', tP(S, -1, 0.45, 21.2), 2.0, 600, 300, (g) => { g.save(); g.translate(0, 60); g.scale(1, 0.8); tCheetah(g, 1.2); g.restore(); }); tSign(st, 'ts', 'SÓ 30 SEGUNDOS', tP(S, -1, 1.8, 21.2), 2.4, '#fbf7ef', INK, tK(s, 's'));
    tmPerson(st, 1, 'tucog', tP(S, 2 + (t - s.t0) * 6, 0, 20.5), 1.6, tRun(t, 20)); } },
  { id: 'food', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(K, 0.3, 2.0, 2.6), tP(K, 0.3, 2.2, 2.2), tP(K, 0.3, 1.0, -1.8), tP(K, 0.3, 1.1, -1.8), 42, 2);
    const p = tK(s, 'p'), n = t < p ? 4 : Math.min(15, 4 + Math.floor((t - p) * 6)); tPic(st, 'fd' + n, tP(K, 0.3, 1.05, -1.6), 1.6, 460, 400, (g) => { for (let i = 0; i < n; i++) { const x = 70 + (i % 4) * 105, y = 360 - Math.floor(i / 4) * 55; ol(g, 5); g.fillStyle = '#fbf7ef'; g.beginPath(); g.ellipse(x, y, 54, 16, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = ['#c87a3a', '#e0302a', '#f6c744', '#3aa05a'][i % 4]; g.beginPath(); g.ellipse(x, y - 10, 34, 15, 0, 0, 7); g.fill(); g.stroke(); } });
    tmPerson(st, 1, 'tucog', tP(K, -0.9, 0, -2.0), 1.6, { e: 'closed', m: Math.floor(t * 5) % 2 ? 'open' : 'smile', a: [120, 30] }); tSign(st, 'x15', '15 PRATOS', tP(K, 1.4, 2.0, -2), 1.3, '#f6c744', INK, p);
    if (t > tK(s, 'g')) tPic(st, 'fr', tP(K, 3.5, 1.1, -3.3), 2.2, 500, 500, tFridges); } },
  // ================================================ day 150-195
  { id: 'day150', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, C, -110, 14, -4.9, 6, 2.0, 3); tHud(st, '150', '330 KM/H'); tSpeed(st, 0.55);
    tmPerson(st, 1, 'tucog', tP(C, x, 0, -4.9), 1.6, tRun(t, 24)); const f = tK(s, 'f'), tr = tK(s, 't');
    if (t > f) tPic(st, 'f1', tP(C, x - 3 + (t - f) * 0.3, 0.45, -2.6), 3.6, 700, 220, tF1); if (t > tr) tPic(st, 'trn', tP(C, x + 1 - (t - tr) * 1.2, 1.4, -8.6), 11, 1000, 220, tTrain); } },
  { id: 'wind', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, C, -80, 12, -4.9, 1.8, 1.4, 0.5, 38); tSpeed(st, 0.7); const g = tK(s, 'g');
    tmPerson(st, 1, t > g ? 'tucog' : 'tuco', tP(C, x, 0, -4.9), 1.6, { e: t > tK(s, 'm') && t < g ? 'closed' : 'angry', m: 'wavy', a: [30, 30], w: t * 24, t: -10 });
    tPic(st, 'wl' + Math.floor(t * 8) % 3, tP(C, x + 0.6, 1.4, -4.6), 1.6, 960, 200, tWindL); if (Math.abs(t - tK(s, 'm')) < 0.4) tPic(st, 'mos', tP(C, x + 0.25, 1.38, -4.5), 0.14, 100, 100, (gg) => { gg.fillStyle = INK; gg.beginPath(); gg.arc(50, 50, 20, 0, 7); gg.fill(); }); } },
  { id: 'curve', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 25), tP(U, 0, 6, 22), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0);
    const k = tC((t - tK(s, 't')) / 1.2); tPic(st, 'cv' + Math.round(k * 20), tP(U, 0, 6, -2), 20, 1000, 600, (g) => tCurve(g, k)); tSign(st, 'tg', 'TANGENTE!', tP(U, 7, 11, -1), 6, '#e0302a', '#fff', tK(s, 't')); } },
  { id: 'wall', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(S, 1.5, 1.4, W_ + 3.5), tP(S, 1.2, 1.4, W_ + 3.1), tP(S, 0.4, 1.2, -5.6), tP(S, 0.4, 1.2, -5.6), 40, 2);
    tPic(st, 'hole', tP(S, -0.6, 1.0, -5.5), 2.0, 600, 600, tHole); tmPerson(st, 2, 'biel', tP(S, 1.4, 0, W_ + 0.3), 1.5, { e: 'wide', m: tTalk('im_biel', t, 'o'), a: [20, 120] }); } },
  { id: 'sorry', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(S, 0.2, 1.35, W_ + 3.2), tP(S, 0.1, 1.3, W_ + 3.0), tP(S, 0, 1.25, W_ + 0.3), tP(S, 0, 1.25, W_ + 0.3), 36, 2); st.dof(2.8, tP(S, 0, 1.25, W_ + 0.3));
    tmPerson(st, 1, 'tucog', tP(S, 0, 0, W_ + 0.3), 1.6, { e: 'half', m: tTalk('im_tuco', t, 'wavy'), a: [150, 20], t: 8 }); tPic(st, 'dust', tP(S, 0, 1.6, W_ - 0.3), 1.6, 1000, 200, tSmoke); } },
  { id: 'day185', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const x = tRide(st, t, u, s, C, -110, 14, -4.9, 8, 2.4, 3); tHud(st, '185', '920 KM/H'); tSpeed(st, 0.6);
    tmPerson(st, 1, 'tucog', tP(C, x, 0, -4.9), 1.6, t > tK(s, 'w') ? { ...tRun(t, 26), a: [25, 165] } : tRun(t, 26)); tPic(st, 'pl', tP(C, x + 1.5, 3.6 + Math.sin(t) * 0.2, -12), 8, 400, 160, tPlane); } },
  { id: 'sound', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 25), tP(U, 0, 6, 22), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0);
    tSign(st, 'kmh', '1.236 KM/H', tP(U, 0, 9, -2), 14, '#f6c744', INK, s.t0 + 0.4); tSign(st, 'som', 'A VELOCIDADE DO SOM', tP(U, 0, 3.5, -1), 16, '#e0302a', '#fff', tK(s, 's')); tHud(st, '195', '1.236 KM/H'); } },
  { id: 'boom', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const b = tK(s, 'b'), x = -30 + (t - s.t0) * 12;
    tCam(st, u, tP(C, x + 6, 2.2, 9), tP(C, x + 8, 2.6, 9), tP(C, x + 1, 2.0, -3), tP(C, x + 3, 2.2, -3), 44, 2, [t, b, 1.2]); tSpeed(st, 0.5 + tBurst(t, b, 1) * 0.5);
    tmPerson(st, 1, 'tucog', tP(C, x, 0, -3), 1.6, tRun(t, 28)); const k = tC((t - tK(s, 'w')) / Math.max(0.3, b - tK(s, 'w'))); tPic(st, 'sh' + Math.round(k * 8) + (t > b ? 'b' : ''), tP(C, x + 0.4, 1.0, -2.9), 3.2, 800, 500, (g) => tShock(g, t > b ? 1 : k * 0.6));
    tSign(st, 'bum', 'BUM!', tP(C, x + 2, 3.4, -2), 3.0, '#f6c744', '#e0302a', b); tFlash(st, tBurst(t, b, 0.25) * 0.7); } },
  { id: 'echo', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(S, 2, 1.5, W_ + 5), tP(S, 2.4, 1.5, W_ + 5), tP(S, 1, 1.1, W_), tP(S, 1.2, 1.1, W_), 42, 2);
    const r = tK(s, 'r'), o = tK(s, 'o'); tmPerson(st, 2, 'biel', tP(S, 0, 0, W_), 1.5, { e: t > o ? 'wide' : 'dot', m: t > o ? 'o' : 'smile' });
    if (t > r && t < r + 0.6) { tmPerson(st, 1, 'tucog', tP(S, -8 + (t - r) * 40, 0, W_ + 0.8), 1.6, tRun(t, 28)); tSpeed(st, 0.6); }
    if (t > o) tPic(st, 'oi', tP(S, 0.9, 2.1, W_), 1.0, 300, 220, (g) => tBubbleT(g, 'OI!')); } },
  { id: 'biel3', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); tCam(st, u, tP(S, 0.3, 1.3, W_ + 2.2), tP(S, 0.2, 1.3, W_ + 2.0), tP(S, 0, 1.15, W_), tP(S, 0, 1.15, W_), 36, 2); st.dof(2.4, tP(S, 0, 1.15, W_));
    tmPerson(st, 2, 'biel', tP(S, 0, 0, W_), 1.5, { e: 'wide', m: tTalk('im_biel', t, 'wavy'), a: [60, 60], t: Math.sin(t * 3) * 14 }); tPic(st, 'dust2', tP(S, 2, 0.4, W_ - 0.4), 2, 1000, 200, tSmoke); } },
  // ================================================ day 230-280
  { id: 'bullet', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, -2, 4, 18), tP(U, 2, 4, 16), tP(U, -2, 2, 0), tP(U, 2, 2, 0), 40, 0); tHud(st, '230', '3.500 KM/H');
    const b = tK(s, 'b'); tmPerson(st, 1, 'tucos', tP(U, -4 + (t - s.t0) * 0.6, 0, 0), 3.2, tRun(t, 30)); if (t > b) tPic(st, 'bl', tP(U, -9 + (t - b) * 0.45, 2.0, 1), 2.4, 400, 140, tBulletP);
    tSpeed(st, 0.5); tSign(st, 'ac', 'VOCÊ ACERTOU?', tP(U, 4, 7.5, -1), 8, '#f6c744', INK, tK(s, 'a')); } },
  { id: 'meteor', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('golden', { view: [0.3, -1] }); const d = t - s.t0, x = -60 + d * 9;
    tCam(st, u, tP(M, -14, 4, 26), tP(M, -10, 5, 24), tP(M, -6, 10, 0), tP(M, 0, 11, 0), 46, 2); const f = tK(s, 'f');
    tGlow(st, tP(M, x, 12.5, -6.2), 16 + tC((t - f) / 2) * 10, 1); tPic(st, 'tr', tP(M, x - 14, 12.5, -6.4), 26, 1000, 200, tSmoke); tmPerson(st, 1, 'tuco', tP(M, x, 9.4, -6), 6, tRun(t, 28, 'angry', 'open'), false); } },
  { id: 'news', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('golden', { view: [0.3, -1] }); tCam(st, u, tP(S, 0.4, 1.5, 2.8), tP(S, 0.2, 1.5, 2.4), tP(S, 0, 1.6, -3), tP(S, 0, 1.6, -3), 40, 2); st.dof(4, tP(S, 0, 1.4, -2));
    tmPerson(st, 4, 'rep', tP(S, -0.8, 0, -2), 1.7, { e: 'wide', m: tTalk('im_rep', t, 'smile'), a: [10, 140] }); tSign(st, 'aovivo', '● AO VIVO', tP(S, -1.6, 2.6, -2), 1.2, '#e0302a', '#fff');
    const k = ((t - s.t0) * 0.25) % 1; tGlow(st, tP(S, -40 + k * 80, 18, -40), 6, 0.9); } },
  { id: 'suit', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 2.2, 9), tP(U, 0, 2.0, 7.6), tP(U, 0, 1.6, 0), tP(U, 0, 1.6, 0), 40, 0);
    const sp = tK(s, 's'); tmPerson(st, 1, t > sp ? 'tucos' : 'tuco', tP(U, -0.9, 0, 0), 1.6, { e: 'wide', m: 'grin', a: [20, 160] }); tmPerson(st, 3, 'ger', tP(U, 1.0, 0, 0.3), 1.8, { e: 'dot', m: 'smile', a: [10, 110] });
    tSign(st, 'anti', 'ANTICALOR', tP(U, 0, 3.2, -1), 2.6, '#f6c744', INK, sp); } },
  { id: 'brazil', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 7, 24), tP(U, 0, 7, 21), tP(U, 0, 7, 0), tP(U, 0, 7, 0), 40, 0); tHud(st, '260', '8.400 KM/H');
    const k = tC((t - tK(s, 'l')) / 3); tPic(st, 'map' + Math.round(k * 30), tP(U, -4, 6.2, -2), 8.6, 700, 820, (g) => tMap(g, k)); tSign(st, 'mh', '30 MINUTOS', tP(U, 7, 8, -1), 7, '#e0302a', '#fff', tK(s, 'l') + 2.6); } },
  { id: 'japan', fn(t: number, u: number, s: Scene, st: tmS) { tSpace({ earth: [[0, 0, 0], 20], spin: 1.2 + (t - s.t0) * 0.5 }); st.light('day', { view: [0, -1] }); tCam(st, u, tP(TM_SP, 0, 12, 70), tP(TM_SP, 4, 10, 62), tP(TM_SP, 0, 0, 0), tP(TM_SP, 0, 0, 0), 44, 2); tHud(st, '280', '15.000 KM/H');
    const a = (t - s.t0) * 1.4; tmPerson(st, 1, 'tucos', tP(TM_SP, Math.sin(a) * 22, Math.cos(a) * 4 + 4, Math.cos(a) * 22), 3.4, tRun(t, 30), false); tSign(st, 'jp', 'ALMOÇO NO JAPÃO', tP(TM_SP, 19, 3, 20), 12, '#fbf7ef', '#e0302a', tK(s, 'j')); } },
  { id: 'hashi', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('golden', { view: [0.3, -1] }); tCam(st, u, tP(K, 0.6, 1.4, 1.6), tP(K, 0.4, 1.4, 1.3), tP(K, 0.3, 1.2, -1.8), tP(K, 0.3, 1.2, -1.8), 40, 2); st.dof(3, tP(K, 0.3, 1.2, -1.8));
    tmPerson(st, 2, 'mae', tP(K, -0.6, 0, -2), 1.65, { e: 'half', m: tTalk('im_mae', t, 'flat'), a: [12, 90] }); tmPerson(st, 1, 'tucos', tP(K, 0.9, 0, -2.1), 1.6, { e: 'closed', m: 'grin', a: [10, 120] });
    tPic(st, 'bowl', tP(K, 0.3, 0.95, -1.7), 0.6, 400, 300, tBowl); } },
  { id: 'round', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 7, 24), tP(U, 0, 7, 21), tP(U, 0, 7, 0), tP(U, 0, 7, 0), 40, 0);
    const k = tC((t - s.t0) / (s.t1 - s.t0 - 0.5)); tPic(st, 'can' + Math.round(k * 10), tP(U, 0, 7, -2), 17, 900, 700, (g) => tCannon(g, k)); } },
  // ================================================ day 300-330
  { id: 'orbit', fn(t: number, u: number, s: Scene, st: tmS) { const o = tK(s, 'o'), k = tC((t - o + 0.5) / 2.5), a = (t - s.t0) * 0.5;
    tSpace({ earth: [[0, -40, 0], 40], spin: t * 0.1, iss: [8, 8 + k * 4, 6] }); st.light('day', { view: [0, -1] }); tCam(st, u, tP(TM_SP, -4, 6, 18), tP(TM_SP, -2, 10, 16), tP(TM_SP, 0, 3.4, 6), tP(TM_SP, 0, 8, 6), 44, 3); tHud(st, '300', '27.600 KM/H');
    tmPerson(st, 1, 'tucos', tP(TM_SP, Math.sin(a) * 2, 0.2 + k * 7, 6), 3, tRun(t, 30, 'wide', k > 0.3 ? 'grin' : 'o'), false); tSpeed(st, 0.4); } },
  { id: 'sunsets', fn(t: number, u: number, s: Scene, st: tmS) { const a = (t - s.t0) * 1.2; tSpace({ earth: [[0, 0, 0], 20], spin: t * 0.6, sun: [[140, 20, -200], 30] }); st.light('day', { view: [0, -1] });
    tCam(st, u, tP(TM_SP, 0, 18, 72), tP(TM_SP, 6, 14, 66), tP(TM_SP, 0, 0, 0), tP(TM_SP, 0, 0, 0), 44, 2); tmPerson(st, 1, 'tucos', tP(TM_SP, Math.cos(a) * 28, Math.sin(a) * 5, Math.sin(a) * 28), 4, tRun(t, 26), false);
    tSign(st, 'ps', '16 PORES DO SOL POR DIA', tP(TM_SP, 0, 15, 30), 30, '#f29a4a', '#fff', tK(s, 's')); tSign(st, 'nv', '1 VOLTA = 90 MIN', tP(TM_SP, -18, -9, 30), 16, '#fbf7ef', INK, s.t0 + 1); } },
  { id: 'callhome', fn(t: number, u: number, s: Scene, st: tmS) { tSpace({ earth: [[0, -60, 0], 50], spin: t * 0.2 }); st.light('day', { view: [0, -1] }); tCam(st, u, tP(TM_SP, 0, 2, 9), tP(TM_SP, 0, 1.8, 8), tP(TM_SP, 0, 1.3, 0), tP(TM_SP, 0, 1.3, 0), 38, 3);
    tmPerson(st, 1, 'tucos', tP(TM_SP, 0, 0, 0), 1.8, { e: 'wide', m: tTalk('im_tuco', t, 'grin'), a: [150, 150], w: t * 20 }, false); tSpeed(st, 0.3); } },
  { id: 'escape', fn(t: number, u: number, s: Scene, st: tmS) { const j = tK(s, 'j'), k = tC((t - j) / 4); tSpace({ earth: [[0, -40 - k * 260, -k * 200], 40], spin: t * 0.1 }); st.light('day', { view: [0, -1] });
    tCam(st, u, tP(TM_SP, -5, 5, 26), tP(TM_SP, -5, 5, 26), tP(TM_SP, 0, 1, 0), tP(TM_SP, 0, 1, 0), 44, 3); tHud(st, '314', '41.000 KM/H');
    tmPerson(st, 1, 'tucos', tP(TM_SP, 0, 0, 6), 1.8, { e: 'wide', m: 'open', a: [160, 160], w: 0 }, false); tSpeed(st, 0.3 + k * 0.5); tSign(st, 'esc', 'VELOCIDADE DE ESCAPE', tP(TM_SP, 0, 5.2, 4), 8, '#e0302a', '#fff', s.t0 + 1.4); } },
  { id: 'moon', fn(t: number, u: number, s: Scene, st: tmS) { const k = tC((t - s.t0) / (s.t1 - s.t0)); tSpace({ earth: [[-60 + k * -40, -10, -40], 20], moon: [[60 - k * 40, 10, -40 + k * 30], 5.4 + k * 6], spin: t * 0.2 }); st.light('day', { view: [0, -1] });
    tCam(st, u, tP(TM_SP, 0, 6, 60), tP(TM_SP, 10, 8, 46), tP(TM_SP, 0, 0, -20), tP(TM_SP, 30, 4, -20), 44, 2); tHud(st, '330', '67.000 KM/H');
    tmPerson(st, 1, 'tucos', tP(TM_SP, -40 + k * 80, -2 + k * 10, -20 + k * 10), 4, tRun(t, 26), false); tSign(st, 'lh', '6 HORAS', tP(TM_SP, 22, 14, -10), 14, '#fbf7ef', INK, tK(s, 'l')); } },
  // ================================================ day 365 and beyond
  { id: 'day365', fn(t: number, u: number, s: Scene, st: tmS) { const a = t * 3.2; tSpace({ earth: [[0, 0, 0], 20], spin: t * 0.2, rings: t * 1.5, moon: [[70, 22, -70], 5.4] }); st.light('day', { view: [0, -1] });
    tCam(st, u, tP(TM_SP, 0, 30, 100), tP(TM_SP, 10, 14, 66), tP(TM_SP, 0, 0, 0), tP(TM_SP, 0, 0, 0), 44, 2, [t, tK(s, 'd'), 2]); tHud(st, '365', '188.000 KM/H'); tSpeed(st, 0.6);
    tmPerson(st, 1, 'tucos', tP(TM_SP, Math.cos(a) * 29, Math.sin(a) * 7, Math.sin(a) * 29), 8, tRun(t, 30, 'angry', 'open'), false); } },
  { id: 'lap', fn(t: number, u: number, s: Scene, st: tmS) { const a = t * 3.2; tSpace({ earth: [[0, 0, 0], 20], spin: t * 0.2, rings: t * 1.5, moon: [[60, 16, -40], 5.4] }); st.light('day', { view: [0, -1] });
    tCam(st, u, tP(TM_SP, -30, 10, 70), tP(TM_SP, -20, 12, 76), tP(TM_SP, 6, 0, 0), tP(TM_SP, 10, 0, 0), 44, -2); tHud(st, '365', '188.000 KM/H');
    tmPerson(st, 1, 'tucos', tP(TM_SP, Math.cos(a) * 29, Math.sin(a) * 7, Math.sin(a) * 29), 8, tRun(t, 30), false);
    tPic(st, 'm13', tP(TM_SP, -30, 20, 0), 14, 400, 460, (g) => tWatch(g, '13 MIN')); tSign(st, 'l2', 'LUA EM 2 HORAS', tP(TM_SP, 20, 18, 10), 22, '#fbf7ef', INK, tK(s, 'l')); } },
  { id: 'fastest', fn(t: number, u: number, s: Scene, st: tmS) { tSpace({ earth: [[0, -50, -20], 40], spin: t * 0.1, rings: t }); st.light('day', { view: [0, -1] }); tCam(st, u, tP(TM_SP, 0, 3, 14), tP(TM_SP, 0, 2.4, 11), tP(TM_SP, 0, 2, 0), tP(TM_SP, 0, 2, 0), 40, 2);
    tGlow(st, tP(TM_SP, 0, 1.8, -0.5), 6, 0.8); tmPerson(st, 1, 'tucos', tP(TM_SP, 0, 0.6, 0), 2.2, { e: 'closed', m: 'grin', a: [160, 20] }, false); tSign(st, 'f1', 'O MAIS RÁPIDO DA HISTÓRIA', tP(TM_SP, 0, 4.4, -1), 6, '#f6c744', INK, s.t0 + 0.4); } },
  { id: 'probe', fn(t: number, u: number, s: Scene, st: tmS) { tSpace({ sun: [[60, 10, -160], 30] }); st.light('day', { view: [0, -1] }); tCam(st, u, tP(TM_SP, 0, 4, 30), tP(TM_SP, 4, 4, 26), tP(TM_SP, 0, 2, 0), tP(TM_SP, 4, 2, 0), 42, 2); const p = tK(s, 'p');
    tPic(st, 'pr', tP(TM_SP, -2 + (t - s.t0) * 0.6, 4, -2), 5, 400, 300, tProbe); tmPerson(st, 1, 'tucos', tP(TM_SP, t < p ? -40 : -20 + (t - p) * 18, 0, 2), 3, tRun(t, 30), false); tSpeed(st, 0.5);
    tSign(st, 'd409', 'DIA 409', tP(TM_SP, 0, 9, -2), 7, '#f6c744', INK, p); } },
  { id: 'light', fn(t: number, u: number, s: Scene, st: tmS) { tSpace({ sun: [[40, 10, -200], 30] }); st.light('day', { view: [0, -1] }); tCam(st, u, tP(TM_SP, 0, 3, 16), tP(TM_SP, 0, 3, 12), tP(TM_SP, 0, 2, 0), tP(TM_SP, 0, 2, 0), 44, 2);
    const l = tK(s, 'l'), k = tC((t - s.t0) / Math.max(0.5, l - s.t0)); tmPerson(st, 1, 'tucos', tP(TM_SP, 0, 0, 0), 3, tRun(t, 36), false); tSpeed(st, 0.4 + k * 0.6); tFlash(st, tC((t - l) / 1.2) * 0.85);
    tSign(st, 'd658', 'DIA 658', tP(TM_SP, 0, 5.6, -1), 6, '#fbf7ef', INK, s.t0 + 0.3); } },
  { id: 'limit', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('night', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 24), tP(U, 0, 6, 21), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0, [t, tK(s, 'n'), 0.5]);
    const d = t - s.t0, x = -14 + 12 * (1 - Math.exp(-d * 0.35)); tPic(st, 'wall', tP(U, 2, 7, -3), 26, 1000, 600, tWall); tmPerson(st, 1, 'tucos', tP(U, x, 0, 1), 3.2, tRun(t, Math.max(4, 30 - d * 3)));
    tPic(st, 'clk' + Math.floor(d * 4), tP(U, -10, 11, -1), 5, 400, 400, (g) => tClock(g, d * Math.max(0.2, 3 - d * 0.4))); tSign(st, 'nao', 'NÃO!', tP(U, 5, 13, -1), 5, '#e0302a', '#fff', tK(s, 'n')); } },
  // ================================================ the end
  { id: 'lesson', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 7, 26), tP(U, 0, 7, 23), tP(U, 0, 7, 0), tP(U, 0, 7, 0), 40, 0, [t, tK(s, 'x'), 0.4]);
    tSign(st, 'x47', '× 47.000', tP(U, 0, 11, -2), 14, '#e0302a', '#fff', tK(s, 'x')); const n = (t > tK(s, 'a') ? 1 : 0) + (t > tK(s, 'b') ? 1 : 0) + (t > tK(s, 'c') ? 1 : 0);
    if (n) tPic(st, 'ic' + n, tP(U, 0, 4, -1), 16, 900, 300, (g) => tIcons(g, n)); } },
  { id: 'onepct', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 7, 26), tP(U, 0, 7, 23), tP(U, 0, 7, 0), tP(U, 0, 7, 0), 40, 0);
    tSign(st, 'p1', '1% POR DIA', tP(U, -7, 9, -2), 10, '#3aa05a', '#fff', s.t0 + 0.3); tSign(st, 'x37', '= × 37', tP(U, 7, 9, -2), 9, '#f6c744', INK, tK(s, 'x')); tmPerson(st, 1, 'tuco', tP(U, -13, 0, 2), 3.4, { e: 'closed', m: 'smile', a: [20, 150] }); } },
  { id: 'ask', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 26), tP(U, 0, 6, 23), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0);
    tSign(st, 'o1', 'DIA 100', tP(U, -12, 9, -2), 7, '#f6c744', INK, tK(s, 'a')); tSign(st, 'o2', 'DIA 300', tP(U, 0, 9, -2), 7, '#5ab0ff', INK, tK(s, 'b')); tSign(st, 'o3', 'A LUA', tP(U, 12, 9, -2), 7, '#e0302a', '#fff', tK(s, 'c'));
    tmPerson(st, 1, 'tuco', tP(U, 13, 0, 2), 3.4, { e: 'dot', m: 'grin', a: [20, 160] }); } },
  { id: 'sub', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0, -1] }); tCam(st, u, tP(U, 0, 6, 24), tP(U, 0, 6, 22), tP(U, 0, 6, 0), tP(U, 0, 6, 0), 40, 0, [t, tK(s, 'i'), 0.4]);
    const k = tC((t - tK(s, 'i') - 1.2) / 0.2); tPic(st, 'sb' + (k > 0.5 ? 1 : 0), tP(U, 0, 8, -2), 14, 700, 220, (g) => tSubBtn(g, k)); tSign(st, 'im', 'IMAGINA SÓ', tP(U, 0, 13, -2), 10, '#f6c744', INK, s.t0 + 0.2);
    tmPerson(st, 1, 'tuco', tP(U, -8, 0, 3), 3.4, { ...tRun(t, 10, 'dot', 'grin'), a: [30, 160] }); } },
  { id: 'endcard', fn(t: number, u: number, s: Scene, st: tmS) { tNoSpace(); st.light('day', { view: [0.3, -1] }); const d = t - s.t0;
    tCam(st, u, tP(S, -2, 1.4, 1.5), tP(S, -1, 1.4, 1.5), tP(S, -2, 1.0, W_), tP(S, 0, 1.0, W_), 42, 2); st.dof(6, tP(S, -1, 1, W_));
    tmPerson(st, 2, 'vovo', tP(S, -3 + d * 0.5, 0, W_ + 0.6), 1.45, { ...tWalk(t, 4, 'wide', 'o'), a: [10, 30] }); tmPerson(st, 1, 'tucos', tP(S, -12 + d * 7, 0, W_), 1.6, { ...tRun(t, 20, 'dot', tTalk('im_tuco', t, 'grin')) }); tSpeed(st, 0.3); } },
], tmInit, (t, u, shot, s) => { const st = TM.st!; if (TM.cube) TM.cube.visible = false; if (TM.fan) TM.fan.visible = false; if (TM.cars) TM.cars.forEach((c) => (c.visible = false)); if (TM.ball) TM.ball.visible = false; shot.fn(t, u, s, st); });

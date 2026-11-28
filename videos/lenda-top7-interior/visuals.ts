// <lines>
const T7_LINES = [{"who": "t7_narr", "t0": 0.3, "t1": 5.035}, {"who": "t7_narr", "t0": 5.535, "t1": 12.697}, {"who": "t7_narr", "t0": 13.197, "t1": 20.286}, {"who": "t7_narr", "t0": 20.786, "t1": 27.597}, {"who": "t7_narr", "t0": 28.097, "t1": 34.618}, {"who": "t7_narr", "t0": 35.118, "t1": 41.671}, {"who": "t7_narr", "t0": 42.171, "t1": 48.736}, {"who": "t7_narr", "t0": 49.236, "t1": 57.215}, {"who": "t7_narr", "t0": 58.115, "t1": 62.321}];
// </lines>
// =====================================================================
//  AS 7 LENDAS MAIS PERIGOSAS DO INTERIOR: the shots. Cast and sets reused in world.ts; shot list in tools/make-scenes.py.
//  Countdown 7 -> 1: each legend gets a number card shot (n*) and an action shot (a*). Captions y 1190-1400.
// =====================================================================
BZ_TALK.lines = T7_LINES;
const t7Say = (id: string, t: string, x: number, y: number, rot: number, bg = '#fff', fg = BZ.ink, size = 90) => bzSign(id, t, x, y, rot, bg, fg, size);
// the number card: a big "Nº N" at the top, the legend's name under it
const t7Card = (n: number, name: string) => `${t7Say('num', 'Nº ' + n, 540, 330, -5, BZ.red, '#fff', 150)}${t7Say('nm', name, 540, 1790, 3, '#fff', BZ.ink, 76)}${bzFlash('fl', '#ff2a1a')}`;
function t7CardGo(tl: gsap.core.Timeline, $: (q: string) => string, s: { t0: number; t1: number }, kn: number, kname: number) {
  tl.set($('#num') + ', ' + $('#nm'), { opacity: 0 }, s.t0); tl.set($('#num'), { opacity: 1 }, kn); bzHook(tl, $('#num'), kn); bzHit(tl, $('#fl'), kn, 0.25); bzShow(tl, $('#nm'), kname);
  bzShake(tl, $('#cam'), kn, kn + 0.3, 10);
}

defineVisuals({
  // ---------------- the hook: a house in the countryside, seven pairs of eyes light up around it
  hook: { bg: '#060a18', html: () => bzShot(`${t7Porch()}${t7AllEyes()}`, `${t7Say('hk', '7 LENDAS', 540, 380, -4, BZ.red, '#fff', 120)}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { for (let i = 0; i < 7; i++) tl.fromTo($('#ey' + i), { opacity: 0 }, { opacity: 1, duration: 0.12 }, s.t0 + 0.2 + i * 0.28); tl.set($('#hk'), { opacity: 0 }, s.t0); tl.set($('#hk'), { opacity: 1 }, K('h')); bzHook(tl, $('#hk'), K('h'));
      tl.to($('#win'), { fill: '#2a2a30', duration: 0.1 }, K('c')); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.15, 540, 1100); } },
  // ---------------- 7: the sow
  n7: { bg: '#060a18', html: () => bzShot(`${psRoad(true)}<g id="pp">${psPig('pg', 520, 1640, 0.8)}</g>`, `${t7Card(7, 'A PORCA DOS 7 LEITÕES')}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { t7CardGo(tl, $, s, s.t0 + 0.05, K('m')); psTrot(tl, $('#pg'), s.t0, s.t1, 0.2); tl.fromTo($('#pp'), { x: -260 }, { x: 60, duration: s.t1 - s.t0, ease: 'none' }, s.t0); } },
  a7: { bg: '#060a18', html: () => bzShot(`${psRoad()}<g id="big">${psPig('pg', 300, 1800, 1.3)}</g>${[0, 1, 2, 3, 4, 5, 6].map((i) => psPig('l' + i, 80 + i * 70, 1500 + (i % 2) * 14, 0.22)).join('')}`, `${t7Say('nc', 'ELA NÃO CANSA', 540, 380, -3, '#fff', BZ.ink, 84)}${bzVignette(0.75)}`),
    anim(tl, s, K, $) { psTrot(tl, $('#pg'), s.t0, s.t1, 0.1); tl.fromTo($('#big'), { x: -150, scale: 0.85, svgOrigin: '300 1800' }, { x: 60, scale: 1.1, duration: s.t1 - s.t0, ease: 'power1.in' }, s.t0);
      tl.set($('#nc'), { opacity: 0 }, s.t0); bzShow(tl, $('#nc'), K('r')); bzShake(tl, $('#cam'), K('r'), s.t1, 6); } },
  // ---------------- 6: the headless mule
  n6: { bg: '#0f1530', html: () => bzShot(`${muSquare(1)}${muMula('mula', 540, 1800, 1.1)}`, `${t7Card(6, 'A MULA SEM CABEÇA')}${bzVignette(0.6)}`),
    anim(tl, s, K, $) { t7CardGo(tl, $, s, s.t0 + 0.05, K('m')); muFlicker(tl, $('#mula'), s.t0, s.t1); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.1, 540, 1400); } },
  a6: { bg: '#0f1530', html: () => bzShot(`${muSquare(1)}<g id="run">${muMula('mula', 540, 1800, 1.4)}</g>`, `${t7Say('un', 'ESCONDA AS UNHAS', 540, 380, -3, '#fff', BZ.ink, 80)}${t7Say('ol', 'E OS OLHOS', 540, 1580, 3, BZ.red, '#fff', 80)}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { muGallop(tl, $('#mula'), s.t0, s.t1, 0.18); muFlicker(tl, $('#mula'), s.t0, s.t1); tl.fromTo($('#run'), { x: -700 }, { x: 500, duration: s.t1 - s.t0, ease: 'none' }, s.t0);
      tl.set($('#un') + ', ' + $('#ol'), { opacity: 0 }, s.t0); bzShow(tl, $('#un'), K('e')); bzShow(tl, $('#ol'), K('o')); bzShake(tl, $('#cam'), s.t0, s.t1, 4); } },
  // ---------------- 5: Matinta, the whistle on the roof
  n5: { bg: '#070b1c', html: () => bzShot(`${mtHouse()}${mtBird('bd', 540, 770, 0.8)}${mtWhistle('wh', 460, 560)}`, `${t7Card(5, 'A MATINTA PEREIRA')}${bzVignette(0.6)}`),
    anim(tl, s, K, $) { t7CardGo(tl, $, s, s.t0 + 0.05, K('m')); mtWhistleGo(tl, $('#wh'), s.t0, s.t1); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.12, 540, 800); } },
  a5: { bg: '#5a3e2a', html: () => bzShot(`${mtDoor()}${mtChar('matinta', 540, 1500, 1.3)}`, `${t7Say('cf', 'PROMETA CAFÉ', 540, 380, -3, '#fff', BZ.ink, 84)}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { bzFace(tl, $('#matinta'), s.t0, 'half', 'grin'); bzBlink(tl, $('#matinta'), s.t0, s.t1); tl.set($('#cf'), { opacity: 0 }, s.t0); bzShow(tl, $('#cf'), K('c'));
      bzFace(tl, $('#matinta'), K('c'), 'wide', 'grin'); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.2, 540, 900); } },
  // ---------------- 4: the Pisadeira
  n4: { bg: '#1e2a48', html: () => bzShot(`${piRoom()}${piBedBack()}${piLying(870, 1310, 1.1)}${piBlanket()}`, `${t7Card(4, 'A PISADEIRA')}${bzVignette(0.6)}`),
    anim(tl, s, K, $) { t7CardGo(tl, $, s, s.t0 + 0.05, K('m')); bzFace(tl, $('#rafa'), s.t0, 'closed', 'flat'); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.1, 700, 1300); } },
  a4: { bg: '#1e2a48', html: () => bzShot(`${piRoom()}${piBedBack()}${piLying(870, 1310, 1.1)}${piBlanket()}<g id="pz">${piPis(560, 1500, 1.0)}</g>`, `${t7Say('sm', 'SEM SE MEXER', 540, 380, -3, '#fff', BZ.ink, 84)}${bzVignette(0.75)}`),
    anim(tl, s, K, $) { bzFace(tl, $('#rafa'), s.t0, 'wide', 'flat'); bzFace(tl, $('#pis'), s.t0, 'glow', 'fangs'); tl.set($('#pz'), { opacity: 0 }, s.t0); tl.to($('#pz'), { opacity: 1, duration: 0.3 }, K('p'));
      tl.set($('#sm'), { opacity: 0 }, s.t0); bzShow(tl, $('#sm'), K('a')); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.18, 640, 1300); } },
  // ---------------- 3: the werewolf
  n3: { bg: '#0f1530', html: () => bzShot(`${loCross()}<g id="lw">${loLobo(540, 1700, 1.2)}</g>`, `${t7Card(3, 'O LOBISOMEM')}${bzVignette(0.6)}`),
    anim(tl, s, K, $) { t7CardGo(tl, $, s, s.t0 + 0.05, K('m')); bzFace(tl, $('#lobo'), s.t0, 'glow', 'fangs'); bzBob(tl, $('#lobo'), s.t0, s.t1, 6); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.12, 540, 1000); } },
  a3: { bg: '#0f1530', html: () => bzShot(`${loCoop()}<g id="lw">${loLobo(760, 1700, 1.1, true)}</g>`, `${t7Say('vb', 'VIRA BICHO', 540, 380, -3, BZ.red, '#fff', 90)}${bzFlash('fl2', '#fff')}${bzVignette(0.75)}`),
    anim(tl, s, K, $) { bzFace(tl, $('#lobo'), s.t0, 'glow', 'fangs'); tl.set($('#vb'), { opacity: 0 }, s.t0); bzShow(tl, $('#vb'), K('b')); bzHit(tl, $('#fl2'), K('b'), 0.2);
      tl.fromTo($('#lw'), { x: 300 }, { x: 0, duration: 0.8, ease: 'power2.out' }, K('g') - 0.4); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.12, 600, 1400); } },
  // ---------------- 2: Corpo Seco
  n2: { bg: '#0f1530', html: () => bzShot(`${csNight()}${csRoad()}${csTree('tree', 820, 1500, 1.1, true)}${csSeco(420, 1600, 1.1)}${bzFog(1520)}`, `${t7Card(2, 'O CORPO SECO')}${bzVignette(0.6)}`),
    anim(tl, s, K, $) { t7CardGo(tl, $, s, s.t0 + 0.05, K('m')); bzFace(tl, $('#seco'), s.t0, 'angry', 'grin'); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.1, 420, 1100); } },
  a2: { bg: '#0f1530', html: () => bzShot(`${csNight()}${csRoad()}${csTree('tree', 820, 1500, 1.1, true)}<g id="sc">${csSeco(300, 1900, 2.0)}</g>${bzFog(1600)}`, `${t7Say('es', 'ELE ESPERA', 540, 380, -3, '#fff', BZ.ink, 90)}${bzVignette(0.8)}`),
    anim(tl, s, K, $) { bzFace(tl, $('#seco'), s.t0, 'half', 'flat'); tl.set($('#es'), { opacity: 0 }, s.t0); bzShow(tl, $('#es'), K('e')); bzFace(tl, $('#seco'), K('e'), 'angry', 'grin');
      tl.to($('#seco .hd'), { rotation: 14, transformOrigin: '50% 90%', duration: 0.4 }, K('e')); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.1, 300, 900); } },
  // ---------------- 1: Mapinguari
  n1: { bg: '#060c14', html: () => bzShot(`${maJungle()}${maGiant('mapi', 540, 1750, 1.0)}`, `${t7Card(1, 'O MAPINGUARI')}${bzVignette(0.6)}`),
    anim(tl, s, K, $) { t7CardGo(tl, $, s, K('n'), K('m')); maSway(tl, $('#mapi'), s.t0, s.t1); tl.from($('#mapi'), { opacity: 0, duration: 0.3 }, K('n')); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.08, 540, 1000); } },
  a1: { bg: '#060c14', html: () => bzShot(`${maJungle()}${maGiant('mapi', 540, 1750, 1.0)}`, `${t7Say('bc', 'BOCA NA BARRIGA', 540, 380, -3, BZ.red, '#fff', 84)}${bzFlash('fl2', '#ff2a1a')}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { maSway(tl, $('#mapi'), s.t0, s.t1); tl.fromTo($('#cam'), { scale: 1.7, svgOrigin: '540 560' }, { scale: 1.9, duration: K('b') - s.t0, ease: 'none' }, s.t0);
      tl.set($('#cam'), { scale: 1.6, svgOrigin: '540 1250' }, K('b')); maMouth(tl, $('#mapi'), K('b')); tl.set($('#bc'), { opacity: 0 }, s.t0); bzShow(tl, $('#bc'), K('b')); bzHit(tl, $('#fl2'), K('b'), 0.3); } },
  // ---------------- the silence: the jungle goes quiet and dark, one eye opens
  quiet: { bg: '#060c14', html: () => bzShot(`${maJungle()}<rect width="1080" height="1920" fill="#02040a" opacity="0.75"/>${t7Eyes('big', 540, 900, 22)}`, bzVignette(0.85)),
    anim(tl, s, K, $) { tl.fromTo($('#big'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, K('s')); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.2, 540, 900); } },
  // ---------------- the end: back to the house, the eyes are closer (loops to the hook)
  end: { bg: '#060a18', html: () => bzShot(`${t7Porch()}${t7AllEyes()}`, `${t7Say('qd', 'QUAL DELAS?', 540, 380, -4, BZ.red, '#fff', 110)}${bzVignette(0.75)}`),
    anim(tl, s, K, $) { tl.set($('#qd'), { opacity: 0 }, s.t0); bzShow(tl, $('#qd'), K('q')); for (let i = 0; i < 7; i++) tl.fromTo($('#ey' + i), { scale: 1, svgOrigin: '540 1300' }, { scale: 0.8, duration: s.t1 - s.t0 }, s.t0);
      bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.2, 540, 1100); } },
});

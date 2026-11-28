// <lines>
const T7_LINES = [{"who": "t7_narr", "t0": 0.3, "t1": 5.035}, {"who": "t7_narr", "t0": 5.535, "t1": 9.527}, {"who": "t7_narr", "t0": 10.027, "t1": 17.188}, {"who": "t7_narr", "t0": 17.688, "t1": 23.008}, {"who": "t7_narr", "t0": 23.508, "t1": 30.597}, {"who": "t7_narr", "t0": 31.097, "t1": 37.4}, {"who": "t7_narr", "t0": 37.9, "t1": 44.711}, {"who": "t7_narr", "t0": 45.211, "t1": 49.054}, {"who": "t7_narr", "t0": 49.554, "t1": 56.074}, {"who": "t7_narr", "t0": 56.574, "t1": 61.523}, {"who": "t7_narr", "t0": 62.023, "t1": 68.576}, {"who": "t7_narr", "t0": 69.076, "t1": 72.56}, {"who": "t7_narr", "t0": 73.06, "t1": 79.625}, {"who": "t7_narr", "t0": 80.125, "t1": 87.133}, {"who": "t7_narr", "t0": 87.633, "t1": 91.919}, {"who": "t7_narr", "t0": 92.419, "t1": 97.357}, {"who": "t7_narr", "t0": 98.257, "t1": 102.463}];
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
  // ---------------- the extra beats (1:40-2:00 cut)
  h2: { bg: '#060a18', html: () => bzShot(`${t7Porch()}${t7AllEyes()}`, `${t7Say('s71', 'DO Nº 7 AO Nº 1', 540, 380, -4, '#fff', BZ.ink, 96)}${t7Say('q1', 'O Nº 1 NINGUÉM CONHECE', 540, 1600, 3, BZ.red, '#fff', 70)}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { tl.set($('#s71') + ', ' + $('#q1'), { opacity: 0 }, s.t0); bzShow(tl, $('#s71'), K('s')); bzShow(tl, $('#q1'), K('u')); for (let i = 0; i < 7; i++) tl.to($('#ey' + i), { opacity: 0.3, duration: 0.1, yoyo: true, repeat: 1 }, s.t0 + 0.5 + i * 0.3);
      bzPush(tl, $('#cam'), s.t0, s.t1, 1.15, 1.3, 540, 1100); } },
  b7: { bg: '#060a18', html: () => bzShot(`${psRoad(true)}<g id="ln">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => psPig('l' + i, 40 + i * 175, 1680 + (i % 2) * 20, 0.32, i === 7)).join('')}</g>`, `${t7Say('oi', '8?!', 860, 900, 8, BZ.red, '#fff', 150)}${bzFlash('fl2', '#ff2a1a')}${bzVignette(0.75)}`),
    anim(tl, s, K, $) { tl.fromTo($('#ln'), { x: -600 }, { x: -250, duration: K('o') - s.t0, ease: 'none' }, s.t0); for (let i = 0; i < 8; i++) psTrot(tl, $('#l' + i), s.t0, s.t1, 0.12);
      tl.set($('#l7'), { opacity: 0 }, s.t0); tl.to($('#l7'), { opacity: 1, duration: 0.15 }, K('o') - 0.3); tl.set($('#oi'), { opacity: 0 }, s.t0); bzShow(tl, $('#oi'), K('o')); bzHit(tl, $('#fl2'), K('o'), 0.3); bzShake(tl, $('#cam'), K('c'), s.t1, 8); } },
  b6: { bg: '#0f1530', html: () => bzShot(`${muSquare(1)}${muPrints()}<g id="run">${muMula('mula', 540, 1800, 1.0)}</g>`, `${t7Say('gl', 'ATÉ O GALO CANTAR', 540, 380, -3, '#fff', BZ.ink, 80)}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { muGallop(tl, $('#mula'), s.t0, s.t1, 0.18); muFlicker(tl, $('#mula'), s.t0, s.t1); tl.fromTo($('#run'), { x: 800 }, { x: -800, duration: s.t1 - s.t0, ease: 'none' }, s.t0);
      for (let i = 0; i < 6; i++) tl.to($('#hp' + i), { opacity: 1, duration: 0.2 }, K('v') + i * 0.25); tl.set($('#gl'), { opacity: 0 }, s.t0); bzShow(tl, $('#gl'), K('g')); } },
  b5a: { bg: '#5a3e2a', html: () => bzShot(`${mtRoom()}${mtChar('matinta', 540, 1700, 1.2)}`, `${t7Say('dd', 'DE DIA...', 540, 380, -3, '#fff', BZ.ink, 90)}${bzVignette(0.5)}`),
    anim(tl, s, K, $) { bzFace(tl, $('#matinta'), s.t0, 'dot', 'smile'); bzBlink(tl, $('#matinta'), s.t0, s.t1); tl.set($('#dd'), { opacity: 0 }, s.t0); bzShow(tl, $('#dd'), s.t0 + 0.2); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.1, 540, 900); } },
  b5b: { bg: '#070b1c', html: () => bzShot(`${mtHouse()}${mtBird('bd', 540, 770, 1.0)}`, `${t7Say('dn', '...DE NOITE', 540, 380, -3, BZ.red, '#fff', 90)}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { tl.from($('#bd'), { opacity: 0, scale: 0.4, svgOrigin: '540 770', duration: 0.4 }, K('p')); tl.set($('#dn'), { opacity: 0 }, s.t0); bzShow(tl, $('#dn'), s.t0 + 0.2); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.25, 540, 780); } },
  b4a: { bg: '#1e2a48', html: () => bzShot(`${piRoofs()}${piPis(540, 1160, 0.9)}`, bzVignette(0.7)),
    anim(tl, s, K, $) { bzFace(tl, $('#pis'), s.t0, 'glow', 'fangs'); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.2, 540, 900); } },
  b4b: { bg: '#1e2a48', html: () => bzShot(`${piKitchen()}${piTable()}${piVo(540, 1720, 1.6)}`, `${t7Say('jt', 'DEPOIS DA JANTA...', 540, 380, -3, '#fff', BZ.ink, 80)}${bzVignette(0.6)}`),
    anim(tl, s, K, $) { bzFace(tl, $('#vo'), s.t0, 'half', 'frown'); bzBlink(tl, $('#vo'), s.t0, s.t1); bzPose(tl, $('#vo'), K('d'), { aR: -120 }, 0.25); tl.set($('#jt'), { opacity: 0 }, s.t0); bzShow(tl, $('#jt'), K('j')); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.12, 540, 900); } },
  b3: { bg: '#0f1530', html: () => bzShot(`${loCross()}<g id="rl">${loLobo(540, 1700, 1.1)}</g>`, `${t7Say('ec', 'NA ENCRUZILHADA', 540, 380, -3, '#fff', BZ.ink, 84)}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { bzFace(tl, $('#lobo'), s.t0, 'glow', 'fangs'); tl.set($('#ec'), { opacity: 0 }, s.t0); bzShow(tl, $('#ec'), K('c'));
      tl.to($('#rl'), { rotation: 80, svgOrigin: '540 1700', duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, K('e')); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.12, 540, 1300); } },
  b2a: { bg: '#0f1530', html: () => bzShot(`${csNight()}${csRoad()}${csTree('tree', 600, 1500, 1.3, true)}${csSeco(560, 1560, 1.0)}${bzFog(1520)}`, `${t7Say('nc', 'NEM O CÉU, NEM O INFERNO', 540, 380, -3, '#fff', BZ.ink, 66)}${bzVignette(0.75)}`),
    anim(tl, s, K, $) { bzFace(tl, $('#seco'), s.t0, 'closed', 'flat'); bzFace(tl, $('#seco'), K('s'), 'angry', 'grin'); tl.set($('#nc'), { opacity: 0 }, s.t0); bzShow(tl, $('#nc'), s.t0 + 0.3); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.15, 560, 1100); } },
  b2b: { bg: '#0f1530', html: () => bzShot(`${csNight()}${csRoad()}<g id="sb">${csSeco(330, 1900, 2.0)}</g>${csTiao(560, 1950, 2.2)}${bzFog(1700)}`, `${t7Say('mo', 'UMA MÃO NO OMBRO', 540, 380, -3, BZ.red, '#fff', 80)}${bzFlash('fl2', '#fff')}${bzVignette(0.8)}`),
    anim(tl, s, K, $) { bzFace(tl, $('#tiao'), s.t0, 'half', 'flat'); bzFace(tl, $('#seco'), s.t0, 'angry', 'grin'); tl.set($('#sb'), { opacity: 0 }, s.t0); tl.to($('#sb'), { opacity: 1, duration: 0.25 }, K('m') - 0.5);
      bzFace(tl, $('#tiao'), K('m'), 'wide', 'o'); tl.set($('#mo'), { opacity: 0 }, s.t0); bzShow(tl, $('#mo'), K('m')); bzHit(tl, $('#fl2'), K('m'), 0.3); bzShake(tl, $('#cam'), K('m'), K('m') + 0.4, 8); } },
  b1: { bg: '#060c14', html: () => bzShot(`${maJungle()}${maGiant('mapi', 540, 1850, 1.15)}`, `${t7Say('bl', 'BALA NÃO ENTRA', 540, 380, -3, '#fff', BZ.ink, 84)}${bzParticles('sp', 'spores', 20, [0, 600, 1080, 1700], 5)}${bzVignette(0.7)}`),
    anim(tl, s, K, $) { maSway(tl, $('#mapi'), s.t0, s.t1); bzParticlesGo(tl, $('#sp'), 'spores', s.t0, s.t1); tl.set($('#bl'), { opacity: 0 }, s.t0); bzShow(tl, $('#bl'), K('b')); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.1, 540, 1000); } },
  // ---------------- the silence: the jungle goes quiet and dark, one eye opens
  quiet: { bg: '#060c14', html: () => bzShot(`${maJungle()}<rect width="1080" height="1920" fill="#02040a" opacity="0.75"/>${t7Eyes('big', 540, 900, 22)}`, bzVignette(0.85)),
    anim(tl, s, K, $) { tl.fromTo($('#big'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, K('s')); bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.2, 540, 900); } },
  // ---------------- the end: back to the house, the eyes are closer (loops to the hook)
  end: { bg: '#060a18', html: () => bzShot(`${t7Porch()}${t7AllEyes()}`, `${t7Say('qd', 'QUAL DELAS?', 540, 380, -4, BZ.red, '#fff', 110)}${bzVignette(0.75)}`),
    anim(tl, s, K, $) { tl.set($('#qd'), { opacity: 0 }, s.t0); bzShow(tl, $('#qd'), K('q')); for (let i = 0; i < 7; i++) tl.fromTo($('#ey' + i), { scale: 1, svgOrigin: '540 1300' }, { scale: 0.8, duration: s.t1 - s.t0 }, s.t0);
      bzPush(tl, $('#cam'), s.t0, s.t1, 1, 1.2, 540, 1100); } },
});

// LENDA TOP 7: as 7 lendas mais perigosas do interior. Reuses the cast and sets of EP.4-18 (their world.ts helpers, the world tests left out).
// ---------------- from lenda-porca-sete-leitoes
// =====================================================================
//  LENDA: A PORCA DOS SETE LEITÕES, Brasil Z toon look (styles/flat2d/toon.ts), 9:16. Prefix ps.
//  Cast (original designs): Tiago (the narrator, 13, green shirt), vô Bené (straw hat, white moustache), primo Zeca
//  (only his red cap is seen), the Porca (a huge black sow, red eyes, bristles) and her piglets (small, dark, red eyes;
//  the eighth wears Zeca's red cap). The only threat colour is the red of the eyes (and of the cap).
//  Sets: the farm at night with the São João party far away (flags, bonfire), the dirt road under the moon, the
//  crossroads with a wooden cross, the stream (water band) with stones.
//  Framing: captions y 1190–1400. Heads: adults 507*s above the feet, Tiago ~415*s.
// =====================================================================
const PS_SPEC: Record<string, BzSpec> = {
  tiago: { kid: true, tall: 1.2, skin: '#c98757', hair: { style: 'short', color: '#2a1a12' }, top: '#3a8a5a', top2: '#f4f2ea', pants: '#3a4a6a', shoes: '#5a3a22' },
  vo: { skin: '#b8784a', hat: { kind: 'straw', color: '#e8c870' }, mustache: '#f0ece4', top: '#e8e4dc', top2: '#3a6ac8', belt: '#4a2a1a', pants: '#5a4a3a', shoes: '#3a2a1a' },
};
const psChar = (k: string, x: number, y: number, s = 1, flip = false, id = k) => bzChar(id, PS_SPEC[k], x, y, s, flip);
// a pig, side view facing right (origin at its feet); legs .p1..p4, .eye glows; cap = Zeca's red cap on its head
function psPig(id: string, x: number, y: number, s = 1, cap = false, flip = false) {
  const body = '#34303c', dark = '#16141c';
  const leg = (c: string, lx: number) => `<g transform="translate(${lx} -60)"><g class="${c}">${bzLimb(60, 30, body)}</g></g>`;
  return `<g id="${id}"><g class="mv"><g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${leg('p2', -90)}${leg('p4', 80)}
    <ellipse cx="0" cy="-130" rx="200" ry="110" fill="${body}" ${bzO()}/><path d="M-150 -220 l 16 -30 l 16 26 l 16 -30 l 16 28 l 16 -30 l 16 30 l 16 -28 l 16 30" fill="${dark}" stroke="${BZ.ink}" stroke-width="5"/>
    <path d="M-200 -150 q -50 -10 -40 -60" stroke="${BZ.ink}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M150 -200 Q 260 -190 270 -120 Q 260 -70 160 -70 Z" fill="${body}" ${bzO()}/><ellipse cx="275" cy="-118" rx="26" ry="30" fill="#4a3a40" ${bzO('stroke-width="5"')}/><circle cx="270" cy="-128" r="5" fill="${dark}"/><circle cx="270" cy="-108" r="5" fill="${dark}"/>
    <path d="M170 -200 l 20 -50 l 30 40 z" fill="${body}" ${bzO('stroke-width="5"')}/>
    <g class="eye">${bzGlow(id + 'eg', 215, -150, 50, '#ff2a1a', 0.6)}<circle cx="215" cy="-150" r="11" fill="#ff2a1a"/></g>
    ${cap ? `<g transform="translate(200 -215) rotate(-15)"><path d="M-50 0 Q -50 -60 0 -62 Q 50 -60 50 0 Z" fill="#d8302a" ${bzO('stroke-width="5"')}/><path d="M30 -4 L 100 6 L 40 12 Z" fill="#a8201a" ${bzO('stroke-width="4"')}/></g>` : ''}
    ${leg('p1', -110)}${leg('p3', 100)}</g></g></g>`;
}
function psTrot(tl: gsap.core.Timeline, sel: string, t0: number, t1: number, d = 0.14) {
  const n = Math.max(2, Math.floor((t1 - t0) / d));
  [['p1', 30], ['p2', -30], ['p3', -30], ['p4', 30]].forEach(([c, a]) => tl.fromTo(`${sel} .${c}`, { rotation: +a, transformOrigin: '50% 0%' }, { rotation: -a, duration: d, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, t0));
  tl.fromTo(`${sel} > .mv`, { y: 0 }, { y: -10, duration: d / 2, yoyo: true, repeat: n * 2 - 1 }, t0);
}
// the night countryside: sky, moon, hills, the dirt road (from y 1300), fences
function psRoad(cross = false) {
  return `${bzSky('#060a18', '#1e2a40')}${bzStars(60, 3, 900)}${bzMoon('mn', 820, 300, 70)}<path d="M-20 1100 Q 300 960 600 1080 Q 850 1000 1100 1090 L 1100 1320 L -20 1320 Z" fill="#14281e" ${bzO()}/>
    <rect x="-20" y="1300" width="1120" height="640" fill="#1e2a1a" ${bzO()}/><path d="M380 1300 L 700 1300 L 1020 1940 L 60 1940 Z" fill="#6a5034" ${bzO()}/>
    ${cross ? `<path d="M-20 1560 L 1100 1500 L 1100 1620 L -20 1680 Z" fill="#6a5034"/><g transform="translate(860 1320)"><rect x="-14" y="-300" width="28" height="300" fill="#5a3a22" ${bzO()}/><rect x="-90" y="-240" width="180" height="26" fill="#5a3a22" ${bzO()}/></g>` : ''}
    ${[...Array(8)].map((_, i) => `<rect x="${i * 60 - 10}" y="1240" width="12" height="90" fill="#3a2a1a"/>`).join('')}<rect x="-20" y="1260" width="480" height="10" fill="#3a2a1a"/>${bzFog(1250, '#8aa0c0', 0.15)}`;
}
// the party far away: bonfire glow and flag strings behind the farmhouse
function psFarm() {
  const flags = [...Array(14)].map((_, i) => `<path d="M${20 + i * 76} ${560 + Math.sin(i * 0.8) * 30} l 18 0 l 0 40 l -9 -12 l -9 12 z" fill="${['#e0342c', '#f6c744', '#3a8ac8', '#3a8a5a'][i % 4]}"/>`).join('');
  return `${bzSky('#060a18', '#2a2040')}${bzStars(50, 5, 700)}${flags}<path d="M-20 570 Q 540 640 1100 570" stroke="${BZ.ink}" stroke-width="3" fill="none"/>
    <rect x="160" y="900" width="460" height="400" fill="#e8dcc0" ${bzO()}/><path d="M120 910 L 390 760 L 660 910 Z" fill="#a8502a" ${bzO()}/><rect x="240" y="980" width="100" height="100" fill="#ffc860" ${bzO()}/><rect x="440" y="1100" width="100" height="200" fill="#5a3a22" ${bzO()}/>
    ${bzGlow('fg', 860, 1240, 300, '#ffb050', 0.45)}<path d="M800 1300 L 920 1300 L 860 1160 Z" fill="#f6a03a" ${bzO()}/><rect x="-20" y="1300" width="1120" height="640" fill="#2a2a1a" ${bzO()}/>`;
}
// the stream: a band of water across the frame with stones; the far bank (y < 1180) and the near bank (y > 1600)
function psStream() {
  return `${bzSky('#060a18', '#1e2a40')}${bzStars(50, 8, 800)}${bzMoon('mn', 240, 260, 60)}<rect y="900" width="1080" height="300" fill="#1e2a1a" ${bzO()}/>
    <rect id="water" y="1180" width="1080" height="420" fill="#14304a"/>${[0, 1, 2, 3, 4].map((i) => `<path class="wv" d="M${(i * 230) % 1000} ${1240 + i * 70} q 30 -14 60 0 t 60 0" stroke="#9ac8e8" stroke-width="6" fill="none" opacity="0.5"/>`).join('')}
    ${[[160, 1600], [520, 1610], [880, 1590]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="90" ry="30" fill="#5a5a60" ${bzO('stroke-width="5"')}/>`).join('')}<rect y="1600" width="1080" height="340" fill="#2a3a22" ${bzO()}/>`;
}

// ---------------------------------------------------------------- the world test (world.json)
// ---------------- from lenda-mula-sem-cabeca
// =====================================================================
//  LENDA: A MULA SEM CABEÇA, in the "Brasil Z" toon look (styles/flat2d/toon.ts). Prefix mu.
//  Cast: Davi (the narrator, 13), Beto (13, red cap), the grandmother (a memory), the Mula (a dark mule seen from the
//  side, no head: fire comes out of the neck; legs gallop, hooves spark).
//  Sets: the small town square at night (church with a bell tower, cobblestones, lamps), the cobbled street.
// =====================================================================
const MU_SPEC: Record<string, BzSpec> = {
  davi: { kid: true, skin: '#c98757', hair: { style: 'short', color: '#1c1410' }, top: '#2f62b8', top2: '#f4f2ea', pants: '#3a3a4a', shoes: '#f0ece2' },
  beto: { kid: true, skin: '#e0a878', hair: { style: 'short', color: '#8a5a2a' }, hat: { kind: 'cap', color: '#d0342c' }, top: '#3a8a4a', pants: '#3a5a8a', shoes: '#2b2433' },
  vo: { tall: 0.88, skin: '#a87458', hair: { style: 'bun', color: '#ece8e0' }, top: '#3a6a8a', dress: '#3a6a8a', shoes: '#2b2433' },
};
const muDavi = (x: number, y: number, s = 1, flip = false) => bzChar('davi', MU_SPEC.davi, x, y, s, flip);
const muBeto = (x: number, y: number, s = 1, flip = false) => bzChar('beto', MU_SPEC.beto, x, y, s, flip);
const muVo = (x: number, y: number, s = 1, flip = false) => bzChar('vo', MU_SPEC.vo, x, y, s, flip);
// fire (three tongues; .fl flicker). Local origin at the base
const muFire = (cls = 'fire', k = 1) => `<g class="${cls}"><path class="fl" d="M-60 0 Q -90 -120 -30 -190 Q -20 -120 0 -110 Q 10 -220 70 -280 Q 60 -170 90 -120 Q 110 -60 60 0 Z" fill="#e0402a" ${bzO()}/>
  <path class="fl" d="M-30 0 Q -50 -80 -10 -130 Q 0 -80 20 -80 Q 30 -150 60 -190 Q 60 -110 70 -60 Q 70 -20 40 0 Z" fill="#f29a4a"/><path class="fl" d="M-10 0 Q -20 -50 10 -90 Q 20 -50 40 -40 Q 40 -10 20 0 Z" fill="#ffe08a"/>${k > 1 ? '' : ''}</g>`;
// the Mula seen from the side, facing right; legs .l1..l4 (pivot at the body), .tail, the neck with .fire; feet spark (.spark)
function muMula(id: string, x: number, y: number, s = 1, flip = false) {
  const C = '#3a2a24', leg = (cls: string, lx: number) => `<g transform="translate(${lx} -150)"><g class="${cls}">${bzLimb(150, 30, C)}<rect x="-24" y="140" width="48" height="30" rx="6" fill="#1b1418" ${bzO('stroke-width="5"')}/></g></g>`;
  return `<g id="${id}"><g class="mv"><g class="pos" transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    ${leg('l2', -110)}${leg('l4', 90)}<g class="tail"><path d="M-170 -260 Q -260 -230 -250 -110" stroke="${BZ.ink}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-170 -260 Q -260 -230 -250 -110" stroke="#1b1418" stroke-width="18" fill="none" stroke-linecap="round"/></g>
    <path d="M110 -290 Q 160 -380 200 -430 L 250 -400 Q 230 -320 170 -200 Z" fill="${C}" ${bzO()}/><ellipse cx="0" cy="-230" rx="190" ry="95" fill="${C}" ${bzO()}/>
    <ellipse cx="225" cy="-418" rx="34" ry="18" transform="rotate(30 225 -418)" fill="#8a1a14" ${bzO('stroke-width="5"')}/><circle class="halo" cx="260" cy="-520" r="190" fill="#ff8a3a" opacity="0.22"/><g transform="translate(228 -430) rotate(30) scale(1.5)">${muFire()}</g>
    ${leg('l1', -130)}${leg('l3', 110)}<path d="M-60 -300 Q 0 -320 60 -300" stroke="#5a4038" stroke-width="10" fill="none"/></g></g></g>`;
}
// gallop: legs swing in pairs, the body bobs, the fire flickers
function muGallop(tl: gsap.core.Timeline, sel: string, t0: number, t1: number, step = 0.22) {
  const n = Math.max(2, Math.floor((t1 - t0) / step));
  [['l1', 35], ['l2', -35], ['l3', -35], ['l4', 35]].forEach(([c, a]) => tl.fromTo(`${sel} .${c}`, { rotation: +a, transformOrigin: '50% 0%' }, { rotation: -a, duration: step, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, t0));
  tl.fromTo(`${sel} .mv`, { y: 0 }, { y: -26, duration: step / 2, yoyo: true, repeat: n * 2 - 1, ease: 'sine.inOut' }, t0);
  tl.fromTo(`${sel} .tail`, { rotation: -8, svgOrigin: '-170 -260' }, { rotation: 10, duration: step, yoyo: true, repeat: n - 1 }, t0);
  muFlicker(tl, sel, t0, t1);
}
function muFlicker(tl: gsap.core.Timeline, sel: string, t0: number, t1: number) {
  const n = Math.max(2, Math.floor((t1 - t0) / 0.09));
  tl.fromTo(`${sel} .fl`, { scaleY: 0.85, scaleX: 1.05, transformOrigin: '50% 100%' }, { scaleY: 1.15, scaleX: 0.92, duration: 0.09, yoyo: true, repeat: n - 1, ease: 'none', stagger: 0.03 }, t0);
}
// the town square at night: church with bell tower (#bell), houses, cobblestones, two lamps
function muSquare(dark = 0) {
  let stones = ''; for (let r = 0; r < 9; r++) for (let c = 0; c < 10; c++) stones += `<ellipse cx="${(c * 120 + (r % 2) * 60) % 1140 - 30}" cy="${1380 + r * 64}" rx="52" ry="24" fill="#5a5a6a" stroke="#2b2433" stroke-width="4"/>`;
  return `${bzSky('#0f1530', '#3a2f5a')}${bzStars(60, 8, 900)}${bzMoon('mn', 180, 330, 70)}
    <rect x="360" y="520" width="360" height="820" fill="#ece6d6" ${bzO()}/><path d="M340 540 L540 380 L740 540 Z" fill="#a8442c" ${bzO()}/><rect x="480" y="300" width="120" height="120" fill="#ece6d6" ${bzO()}/><path d="M470 300 L540 220 L610 300 Z" fill="#a8442c" ${bzO()}/>
    <rect x="528" y="160" width="24" height="70" fill="${BZ.ink}"/><rect x="510" y="180" width="60" height="18" fill="${BZ.ink}"/>
    <g id="bell"><path d="M515 330 Q 540 300 565 330 L 575 390 L 505 390 Z" fill="#c9a43a" ${bzO('stroke-width="5"')}/></g>
    <path d="M480 1340 v-260 Q 540 1000 600 1080 v260 Z" fill="#7a4a2a" ${bzO()}/><circle cx="540" cy="720" r="70" fill="#9ad0f0" ${bzO()}/>
    <rect x="-20" y="900" width="340" height="440" fill="#e8c8a0" ${bzO()}/><rect x="60" y="1000" width="110" height="110" fill="${dark ? '#2a2a3a' : '#f6e27a'}" ${bzO()}/>
    <rect x="760" y="900" width="340" height="440" fill="#a8c8d8" ${bzO()}/><rect x="880" y="1000" width="110" height="110" fill="${dark ? '#2a2a3a' : '#f6e27a'}" ${bzO()}/>
    <rect x="-20" y="1340" width="1120" height="600" fill="#6a6a7a" ${bzO()}/>${stones}${bzLamp(300, 1400, 480)}`;
}
// burnt hoof prints on the stones (ids hp0..hp5)
const muPrints = () => [[200, 1700], [380, 1610], [560, 1720], [740, 1620], [900, 1730], [1040, 1640]].map(([x, y], i) => `<g id="hp${i}" opacity="0"><path d="M${x - 34} ${y} q34 -60 68 0 q-10 14 -22 4 q-12 -24 -24 0 q-12 10 -22 -4z" fill="#14100e"/><circle cx="${x}" cy="${y - 10}" r="40" fill="#e0402a" opacity="0.25"/></g>`).join('');
// Beto's cap on the stones, on fire
const muCap = (x: number, y: number, s = 1) => `<g id="cap"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-80 0 Q -80 -90 0 -90 Q 80 -90 80 0 Z" fill="#d0342c" ${bzO()}/><path d="M60 -6 L170 6 L80 10 Z" fill="#a8241c" ${bzO('stroke-width="5"')}/><g transform="translate(0 -60) scale(0.7)">${muFire('capfire')}</g></g></g>`;

// ---------------------------------------------------------------- the world test (world.json)
// ---------------- from lenda-matinta
// =====================================================================
//  LENDA: A MATINTA PERERA, Brasil Z toon look (styles/flat2d/toon.ts), 9:16. Prefix mt.
//  Cast (original designs): Tito (the narrator, 12), his grandmother (white bun, glasses), the Matinta (an old woman no one
//  knows: black dress, black shawl over grey hair, long nails, a crooked smile) and her black bird form (glowing eyes).
//  Sets: the stilt house by the river at night (açaí palms, moon), the room inside (two hammocks, oil lamp, window), the
//  roof with the bird, the door in the morning, Tito's room today (bed, phone, clock 2:00).
//  Framing: captions y 1190–1400. Heads: adults 507*s above the feet, Tito (kid tall 1.15) ~400*s.
// =====================================================================
const MT_SHAWL = '<path d="M-120 -20 Q -130 -150 0 -170 Q 130 -150 120 -20 L 150 240 Q 0 200 -150 240 Z" fill="#141016" stroke="#2b2433" stroke-width="7" stroke-linejoin="round"/>';
const MT_SPEC: Record<string, BzSpec> = {
  tito: { kid: true, tall: 1.15, skin: '#b8784a', hair: { style: 'short', color: '#1c1410' }, top: '#e8603a', pants: '#3a4a6a', shoes: '#e8e4dc' },
  vo: { skin: '#a8683e', hair: { style: 'bun', color: '#e8e4dc' }, glasses: true, top: '#6a5a8a', dress: '#6a5a8a', shoes: '#3a2a1a' },
  matinta: { tall: 0.95, wide: 0.9, skin: '#9a8068', hair: { style: 'bald', color: '#8a8a90' }, top: '#1c1418', dress: '#1c1418', shoes: '#0c0a0e', claws: true, headBack: MT_SHAWL, glow: '#ff3a2a' },
};
const mtChar = (k: string, x: number, y: number, s = 1, flip = false, id = k) => bzChar(id, MT_SPEC[k], x, y, s, flip);
// the black bird (the Matinta's night form): origin at its feet; .eyes glow, .beak opens; #id
const mtBird = (id: string, x: number, y: number, s = 1) => `<g id="${id}"><g class="mv"><g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-20 0 l -10 30 M20 0 l 10 30" stroke="#2b2433" stroke-width="8"/><ellipse cx="0" cy="-90" rx="80" ry="100" fill="#141018" ${bzO()}/><path d="M60 -120 Q 170 -60 150 30 Q 90 -20 50 -40 Z" fill="#0c0a10" ${bzO()}/>
  <circle cx="-10" cy="-200" r="62" fill="#141018" ${bzO()}/><path d="M-70 -170 l -60 20 l 60 10 z" fill="#3a3030" class="beak" ${bzO('stroke-width="5"')}/>
  <g class="eyes">${bzGlow('bge' + id, -20, -210, 90, '#ff3a2a', 0.45)}<circle cx="-38" cy="-212" r="14" fill="#ff3a2a"/><circle cx="4" cy="-212" r="14" fill="#ff3a2a"/></g></g></g></g>`;
// the whistle: wavy sound lines (.wv) coming from (x, y) toward the left
const mtWhistle = (id: string, x: number, y: number, dir = -1) => `<g id="${id}">${[0, 1, 2].map((i) => `<path class="wv" d="M${x} ${y + i * 40 - 40} q ${dir * 40} -30 ${dir * 80} 0 t ${dir * 80} 0 t ${dir * 80} 0" stroke="#efe9d6" stroke-width="10" fill="none" stroke-linecap="round" opacity="0"/>`).join('')}</g>`;
function mtWhistleGo(tl: gsap.core.Timeline, sel: string, t0: number, t1: number) {
  tl.fromTo(`${sel} .wv`, { opacity: 0, x: 0 }, { opacity: 0.9, x: -60, duration: 0.8, stagger: 0.25, repeat: Math.max(0, Math.floor((t1 - t0) / 1.6)), yoyo: true, ease: 'sine.inOut' }, t0);
}
// the stilt house by the river at night (açaí palms, moon, black water); the roof ridge is at y 760 (x 300–780)
function mtHouse() {
  const palm = (x: number, y: number, s: number) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q 10 -300 -6 -620" stroke="#2a2016" stroke-width="22" fill="none"/>${[-60, -25, 15, 50, 85].map((a) => `<path d="M-6 -620 Q ${Math.cos(a * Math.PI / 180) * 160} ${-620 + Math.sin(a * Math.PI / 180) * 60 - 40} ${Math.cos(a * Math.PI / 180) * 240} ${-560 + Math.sin(a * Math.PI / 180) * 120}" stroke="#14281e" stroke-width="18" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  return `${bzSky('#070b1c', '#202c4a')}${bzStars(70, 5, 900)}${bzMoon('mn', 820, 300, 80)}${bzGlow('mg', 820, 300, 260, '#efe9d6', 0.2)}
    ${palm(120, 1300, 1.2)}${palm(960, 1250, 1.0)}<rect x="-20" y="1300" width="1120" height="640" fill="#0e1622"/><rect x="-20" y="1300" width="1120" height="640" fill="#1a2a3a" opacity="0.5"/>
    <rect x="300" y="900" width="480" height="300" fill="#5a3e2a" ${bzO()}/><path d="M260 910 L 540 760 L 820 910 Z" fill="#3a2a20" ${bzO()}/>${[0, 1, 2, 3, 4].map((i) => `<path d="M300 ${950 + i * 50} h480" stroke="#4a3220" stroke-width="5"/>`).join('')}
    <rect x="360" y="980" width="110" height="100" fill="#ffc860" ${bzO()}/>${bzGlow('wg', 415, 1030, 180, '#ffc860', 0.35)}<rect x="590" y="1000" width="110" height="200" fill="#2a1e14" ${bzO()}/>
    ${[320, 460, 620, 760].map((x) => `<rect x="${x}" y="1200" width="22" height="220" fill="#3a2a1a" ${bzO('stroke-width="5"')}/>`).join('')}<rect x="250" y="1196" width="580" height="22" fill="#4a3220" ${bzO('stroke-width="5"')}/>${bzFog(1300, '#8aa0c0', 0.18)}`;
}
// the room: wooden walls, two hammocks (#rede1 left, #rede2 right), the oil lamp (#lamp), the window with the night (x 640–940, y 420–760)
function mtRoom(dark = false) {
  const rede = (id: string, x0: number, x1: number, y: number, c: string) => `<g id="${id}"><path d="M${x0} ${y - 120} Q ${(x0 + x1) / 2} ${y + 90} ${x1} ${y - 120}" stroke="${BZ.ink}" stroke-width="12" fill="none"/><path d="M${x0 + 30} ${y - 100} Q ${(x0 + x1) / 2} ${y + 110} ${x1 - 30} ${y - 100} Q ${(x0 + x1) / 2} ${y + 20} ${x0 + 30} ${y - 100} Z" fill="${c}" ${bzO()}/></g>`;
  return `<rect width="1080" height="1920" fill="${dark ? '#2a1e18' : '#5a3e2a'}"/>${[...Array(9)].map((_, i) => `<path d="M${i * 130} 0 V1920" stroke="${dark ? '#1e1410' : '#4a3220'}" stroke-width="8"/>`).join('')}
    <rect x="640" y="420" width="300" height="340" fill="#0b1028" ${bzO('stroke-width="12"')}/>${bzStars(14, 3, 760).replace(/<circle cx="(\d+)"/g, (m, x) => `<circle cx="${640 + (+x % 300)}"`)}<path d="M790 420 v340 M640 590 h300" stroke="${BZ.ink}" stroke-width="10"/>
    ${dark ? '' : `${bzGlow('lg', 200, 700, 420, '#ffc860', 0.4)}<g id="lamp"><rect x="170" y="680" width="60" height="70" rx="8" fill="#c8a060" ${bzO('stroke-width="5"')}/><path d="M200 680 q -16 -40 0 -70 q 16 30 0 70 z" fill="#ffd27a" ${bzO('stroke-width="4"')}/></g>`}
    ${rede('rede1', 60, 560, 1060, '#c8542c')}${rede('rede2', 560, 1040, 1120, '#3a8a8a')}<rect y="1360" width="1080" height="560" fill="${dark ? '#1e1410' : '#3a2818'}" ${bzO()}/>`;
}
// the door in the morning (open; warm light; the porch) — the visitor stands in it at x 540
function mtDoor() {
  return `<rect width="1080" height="1920" fill="#5a3e2a"/>${[...Array(9)].map((_, i) => `<path d="M${i * 130} 0 V1920" stroke="#4a3220" stroke-width="8"/>`).join('')}
    <rect x="260" y="480" width="560" height="1000" fill="#f4d8a0" ${bzO('stroke-width="12"')}/>${bzGlow('dg', 540, 900, 600, '#fff0c0', 0.4)}<rect x="260" y="1300" width="560" height="180" fill="#c8a870" opacity="0.6"/>
    <path d="M300 520 Q 540 600 780 520" stroke="#e8c890" stroke-width="6" fill="none" opacity="0.6"/><rect x="820" y="480" width="40" height="1000" fill="#3a2818" ${bzO()}/><rect y="1480" width="1080" height="440" fill="#3a2818" ${bzO()}/>`;
}
// Tito's room today: bed, phone glowing, a digital clock 2:00 (#clk)
function mtToday() {
  return `<rect width="1080" height="1920" fill="#141a2e"/><rect x="620" y="420" width="320" height="360" fill="#070b1c" ${bzO('stroke-width="12"')}/><path d="M780 420 v360 M620 600 h320" stroke="${BZ.ink}" stroke-width="10"/>
    <g id="clk"><rect x="120" y="980" width="260" height="120" rx="14" fill="#1a1a22" ${bzO()}/><text x="250" y="1068" text-anchor="middle" font-family="Anton" font-size="84" fill="#ff3a2a">2:00</text></g>
    <rect y="1240" width="1080" height="680" fill="#1e2236" ${bzO()}/><rect x="80" y="1120" width="920" height="200" rx="30" fill="#3a4a7a" ${bzO()}/><rect x="80" y="1080" width="260" height="100" rx="30" fill="#e8e4dc" ${bzO()}/>`;
}

// ---------------------------------------------------------------- the world test (world.json)
// ---------------- from lenda-pisadeira
// =====================================================================
//  LENDA: A PISADEIRA, in the "Brasil Z" toon look (styles/flat2d/toon.ts). Prefix pi.
//  Cast: Rafa (the narrator, 15), the grandmother, the Pisadeira (very thin, long grey hair, long nails, red eyes,
//  a grin full of teeth). Sets: the bedroom at night (bed seen from the side, window, clock at 3:00), the roofs under
//  the moon, the kitchen with the feijoada, the ceiling with muddy footprints.
// =====================================================================
const PI_SPEC: Record<string, BzSpec> = {
  rafa: { kid: true, tall: 1.15, skin: '#c98757', hair: { style: 'short', color: '#1c1410' }, top: '#3a8a6a', top2: '#f4f2ea', pants: '#3a5a8a', shoes: '#c98757' },
  vo: { tall: 0.88, skin: '#e0a878', hair: { style: 'bun', color: '#ece8e0' }, glasses: true, top: '#7a5a9a', dress: '#7a5a9a', shoes: '#2b2433' },
  pis: { tall: 1.12, wide: 0.55, face: 'dead', hair: { style: 'long', color: '#8a8478' }, top: '#3a3028', dress: '#3a3028', shoes: '#9aa39a', claws: true, glow: '#ff3a2a' },
};
const piRafa = (x: number, y: number, s = 1, flip = false) => bzChar('rafa', PI_SPEC.rafa, x, y, s, flip);
const piVo = (x: number, y: number, s = 1, flip = false) => bzChar('vo', PI_SPEC.vo, x, y, s, flip);
const piPis = (x: number, y: number, s = 1, flip = false) => bzChar('pis', PI_SPEC.pis, x, y, s, flip);
// Rafa lying on his back in bed (head on the left), the blanket up to the chest
const piLying = (x: number, y: number, s = 1) => `<g id="lying"><g transform="rotate(-90 ${x} ${y})">${piRafa(x, y, s)}</g></g>`;
// the bedroom at night: blue walls, window with the moon and the roof edge, the clock, the bed (frame + blanket drawn by piBed)
function piRoom() {
  return `<rect width="1080" height="1920" fill="#1e2a48"/><rect y="1440" width="1080" height="480" fill="#2a2440" ${bzO()}/>
    <rect x="620" y="420" width="360" height="420" fill="#0f1530" ${bzO('stroke-width="12"')}/>${[[660, 470], [720, 560], [950, 640], [680, 690], [900, 450]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" opacity="0.8"/>`).join('')}${bzMoon('mn', 880, 520, 46)}
    <path d="M620 780 L800 700 L980 780" fill="#7a3a2a" ${bzO()}/><path d="M800 420 v420 M620 630 h360" stroke="${BZ.ink}" stroke-width="12"/>
    <g id="clock"><rect x="80" y="1180" width="190" height="90" rx="12" fill="#14161c" ${bzO()}/><text x="175" y="1250" text-anchor="middle" font-family="Anton" font-size="64" fill="#ff4a3a">3:00</text></g>
    <rect x="60" y="1270" width="230" height="200" fill="#7a5a3a" ${bzO()}/>`;
}
const piBedBack = () => `<rect x="300" y="1180" width="40" height="320" fill="#6a4a2a" ${bzO()}/><rect x="300" y="1330" width="760" height="150" rx="16" fill="#8a6a4a" ${bzO()}/><rect x="330" y="1270" width="200" height="80" rx="40" fill="#f4f2ea" ${bzO()}/>`;
const piBlanket = () => `<path d="M560 1300 Q 800 1250 1080 1290 L1080 1420 L560 1420 Z" fill="#c84a4a" ${bzO()}/><path d="M600 1330 h420 M620 1370 h400" stroke="#a83838" stroke-width="10"/>`;
// the roofs at night under a big moon (clay tiles), the Pisadeira crouches on the ridge
function piRoofs() {
  let tiles = ''; for (let i = 0; i < 9; i++) tiles += `<path d="M${i * 130 - 40} 1300 q65 -40 130 0" stroke="#5a2a1e" stroke-width="10" fill="none"/>`;
  return `${bzSky('#0f1530', '#3a2f5a')}${bzStars(60, 4, 1000)}${bzMoon('mn', 540, 700, 230)}
    <path d="M-20 1150 L540 1040 L1100 1150 L1100 1940 L-20 1940 Z" fill="#8a3a2a" ${bzO()}/>${tiles}${tiles.replace(/1300/g, '1420')}${tiles.replace(/1300/g, '1540')}
    <rect x="760" y="900" width="110" height="200" fill="#6a5a50" ${bzO()}/>`;
}
// the kitchen: tiles, the table with three plates of feijoada, a pan on the stove
function piKitchen() {
  let t = ''; for (let x = 0; x <= 1080; x += 90) t += `<path d="M${x} 700 V1200" stroke="#c8c0a8" stroke-width="4"/>`; for (let y = 700; y <= 1200; y += 90) t += `<path d="M0 ${y} H1080" stroke="#c8c0a8" stroke-width="4"/>`;
  const plate = (x: number) => `<ellipse cx="${x}" cy="1440" rx="110" ry="34" fill="#f4f2ea" ${bzO()}/><ellipse cx="${x}" cy="1432" rx="76" ry="20" fill="#3a2418"/><circle cx="${x - 20}" cy="1428" r="9" fill="#e8e0c8"/><circle cx="${x + 25}" cy="1432" r="7" fill="#c84a3a"/>`;
  return `<rect width="1080" height="1920" fill="#e8dcc0"/>${t}<rect x="660" y="820" width="320" height="200" fill="#f4f2ea" ${bzO()}/><ellipse cx="820" cy="800" rx="110" ry="40" fill="#5a5a66" ${bzO()}/>
    <rect y="1200" width="1080" height="720" fill="#a88a6a" ${bzO()}/>`;
}
const piTable = () => `<rect x="60" y="1440" width="960" height="60" fill="#c98a4a" ${bzO()}/><rect x="100" y="1500" width="40" height="300" fill="#8a5a2a" ${bzO()}/><rect x="940" y="1500" width="40" height="300" fill="#8a5a2a" ${bzO()}/>
  ${[300, 540, 780].map((x) => `<ellipse cx="${x}" cy="1440" rx="110" ry="34" fill="#f4f2ea" ${bzO()}/><ellipse cx="${x}" cy="1432" rx="76" ry="20" fill="#3a2418"/><circle cx="${x - 20}" cy="1428" r="9" fill="#e8e0c8"/>`).join('')}`;
// the ceiling seen from below with muddy footprints (ids fp0..fp5 to reveal one by one)
function piCeiling() {
  const fp = (i: number, x: number, y: number, r: number) => `<g id="fp${i}" opacity="0"><g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="0" cy="0" rx="34" ry="58" fill="#5a3a24"/>${[-24, -8, 8, 24].map((tx) => `<ellipse cx="${tx}" cy="-74" rx="10" ry="14" fill="#5a3a24"/>`).join('')}</g></g>`;
  return `<rect width="1080" height="1920" fill="#d8d0c0"/>${[...Array(8)].map((_, i) => `<path d="M${i * 150} 0 V1920" stroke="#c0b8a8" stroke-width="6"/>`).join('')}
    <circle cx="540" cy="960" r="60" fill="#f4f2ea" ${bzO()}/>${[[200, 1500, -10], [380, 1250, 5], [300, 980, -8], [560, 760, 12], [480, 500, -5], [700, 300, 15]].map(([x, y, r], i) => fp(i, x, y, r)).join('')}`;
}
// a bare foot sticking out of the blanket (close-up): the big toe (.toe) can wiggle
const piFoot = () => `<rect width="1080" height="1920" fill="#1e2a48"/><path d="M-20 1100 Q 400 980 1100 1060 L1100 1940 L-20 1940 Z" fill="#c84a4a" ${bzO()}/>
  <g id="foot"><path d="M260 1080 Q 300 760 520 700 Q 700 680 760 760 Q 800 860 700 960 Q 600 1060 600 1100 Z" fill="#c98757" ${bzO('stroke-width="10"')}/>
  <g class="toe"><ellipse cx="760" cy="740" rx="56" ry="70" fill="#c98757" ${bzO('stroke-width="10"')}/><ellipse cx="770" cy="712" rx="26" ry="22" fill="#e8c0a0"/></g>
  ${[[660, 690, 34], [580, 690, 30], [510, 705, 26]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#c98757" ${bzO('stroke-width="8"')}/>`).join('')}</g>`;
const piDark = (id = 'dk', c = '#05060c') => `<rect id="${id}" width="1080" height="1920" fill="${c}" opacity="0"/>`;

// ---------------------------------------------------------------- the world test (world.json)
// ---------------- from lenda-lobisomem
// =====================================================================
//  LENDA: O LOBISOMEM, in the "Brasil Z" toon look (styles/flat2d/toon.ts). Prefix lo.
//  Cast: Júlia (the narrator, 12, yellow dress), her cousin Tonho (16, red plaid shirt), the werewolf (Tonho's torn
//  shirt, fur, a snout, pointed ears, yellow eyes, fangs, claws) and a half-way stage of the change.
//  Sets: the farmhouse at night, the dirt crossroads under a huge full moon, the henhouse (slats with moonlight gaps),
//  the kitchen in the morning.
// =====================================================================
const LO_EARS = (c: string) => `<path d="M-78 -30 L-70 -150 L-12 -82 Z" fill="${c}" stroke="#2b2433" stroke-width="7" stroke-linejoin="round"/><path d="M78 -30 L70 -150 L12 -82 Z" fill="${c}" stroke="#2b2433" stroke-width="7" stroke-linejoin="round"/><path d="M-62 -60 L-60 -118 L-30 -84 Z M62 -60 L60 -118 L30 -84 Z" fill="#c88a8a"/>`;
const LO_SNOUT = '<ellipse cx="0" cy="30" rx="54" ry="40" fill="#8a7462" stroke="#2b2433" stroke-width="6"/><ellipse cx="0" cy="6" rx="20" ry="13" fill="#1b1418"/>';
const LO_SHIRT = '<path d="M-90 -520 L-40 -380 L-80 -300 L-20 -240 L-70 -160 M90 -520 L50 -400 L85 -330 L30 -260" stroke="#c8342c" stroke-width="26" stroke-linecap="round" fill="none"/>';
const LO_SPEC: Record<string, BzSpec> = {
  julia: { kid: true, skin: '#d9a27a', hair: { style: 'pony', color: '#3a2418' }, top: '#f6c744', dress: '#f6c744', shoes: '#c8342c' },
  tonho: { kid: true, tall: 1.25, skin: '#c98757', hair: { style: 'messy', color: '#1c1410' }, top: '#c8342c', top2: '#7a1a14', pants: '#3a4a6a', shoes: '#3a2a1a', glow: '#ffd23a' },
  meio: { kid: true, tall: 1.3, wide: 1.1, skin: '#a87458', hair: { style: 'spiky', color: '#4a3a32' }, top: '#c8342c', top2: '#7a1a14', pants: '#3a4a6a', shoes: '#a87458', claws: true, glow: '#ffd23a', headBack: LO_EARS('#a87458') },
  lobo: { tall: 1.38, wide: 1.3, skin: '#5a4638', hair: { style: 'spiky', color: '#3a2e28' }, top: '#5a4638', pants: '#5a4638', shoes: '#3a2e28', claws: true, glow: '#ffd23a',
    headBack: LO_EARS('#5a4638'), headFront: LO_SNOUT, extra: LO_SHIRT },
};
const loJulia = (x: number, y: number, s = 1, flip = false) => bzChar('julia', LO_SPEC.julia, x, y, s, flip);
const loTonho = (x: number, y: number, s = 1, flip = false) => bzChar('tonho', LO_SPEC.tonho, x, y, s, flip);
const loMeio = (x: number, y: number, s = 1, flip = false) => bzChar('meio', LO_SPEC.meio, x, y, s, flip);
const loLobo = (x: number, y: number, s = 1, flip = false) => bzChar('lobo', LO_SPEC.lobo, x, y, s, flip);
// night sky with a huge moon (the moon can be anywhere)
const loNight = (mx = 540, my = 620, mr = 200) => `${bzSky('#0f1530', '#4a3060')}${bzStars(70, 6, 1100)}${bzMoon('mn', mx, my, mr)}`;
// the farmhouse at night: whitewashed walls, blue window frames, a lamp at the door, the fence
function loFarm() {
  return `${loNight(820, 380, 110)}<path d="M-20 1250 Q 300 1180 600 1230 T 1100 1210 L1100 1940 L-20 1940 Z" fill="#2c3a34" ${bzO()}/>
    <rect x="100" y="880" width="620" height="420" fill="#ece6d6" ${bzO()}/><path d="M60 900 L410 700 L760 900 Z" fill="#a8442c" ${bzO()}/>
    <rect x="160" y="980" width="130" height="120" fill="#f6e27a" ${bzO()}/><rect x="160" y="980" width="130" height="120" fill="none" stroke="#2f62b8" stroke-width="12"/>
    <rect x="360" y="1060" width="130" height="240" fill="#2f62b8" ${bzO()}/><circle cx="530" cy="1040" r="18" fill="#f6e27a" ${bzO('stroke-width="5"')}/>
    ${[...Array(9)].map((_, i) => `<rect x="${740 + i * 40}" y="1180" width="18" height="140" fill="#8a6a4a" ${bzO('stroke-width="4"')}/>`).join('')}<path d="M730 1220 h380 M730 1280 h380" stroke="#8a6a4a" stroke-width="14"/>
    <rect x="-20" y="1300" width="1120" height="640" fill="#7a6248" ${bzO()}/>`;
}
// the crossroads: two dirt roads crossing, grass in the corners, a small wooden cross at the corner
function loCross() {
  return `${loNight(540, 620, 240)}<path d="M-20 1150 L1100 1150 L1100 1940 L-20 1940 Z" fill="#2c3a34" ${bzO()}/>
    <path d="M440 1150 L640 1150 L1100 1600 L1100 1760 L860 1760 L1100 1940 L-20 1940 L220 1760 L-20 1760 L-20 1600 Z" fill="#8a7458" ${bzO()}/>
    <g transform="translate(900 1380)"><rect x="-10" y="-160" width="20" height="160" fill="#5a4a3a" ${bzO()}/><rect x="-55" y="-120" width="110" height="20" fill="#5a4a3a" ${bzO()}/></g>`;
}
// the henhouse from inside: dark planks with gaps (moonlight stripes), straw, two hens; .eye at a gap (the wolf looks in)
function loCoop() {
  let planks = ''; for (let i = 0; i < 8; i++) planks += `<rect x="${i * 140}" y="0" width="128" height="1500" fill="${i % 2 ? '#3a2a20' : '#43302a'}"/><rect x="${i * 140 + 128}" y="0" width="12" height="1500" fill="#c8d8ff" opacity="0.55"/>`;
  const hen = (x: number, y: number) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="70" ry="55" fill="#f4f2ea" ${bzO()}/><circle cx="55" cy="-50" r="30" fill="#f4f2ea" ${bzO()}/><path d="M50 -82 l8 -18 l8 18 l8 -16 l6 18" fill="#c8342c"/><path d="M82 -48 l20 6 l-20 6z" fill="#f6c744"/><circle cx="62" cy="-54" r="5" fill="${BZ.ink}"/></g>`;
  return `${planks}<rect y="1500" width="1080" height="440" fill="#c8a85a" ${bzO()}/>${hen(250, 1520)}${hen(820, 1560)}
    <g id="eye" opacity="0"><rect x="380" y="600" width="12" height="200" fill="#0b0b10"/><ellipse cx="386" cy="700" rx="10" ry="18" fill="#ffd23a"/><ellipse cx="386" cy="700" rx="3" ry="12" fill="${BZ.ink}"/></g>`;
}
// the kitchen in the morning: wood stove, window with sun, the table (drawn after the people)
function loKitchen() {
  return `<rect width="1080" height="1920" fill="#f0e2c0"/><rect x="620" y="480" width="340" height="300" fill="#9ad0f0" ${bzO('stroke-width="12"')}/>${bzSun(790, 640, 70, '#ffe08a')}<path d="M790 480 v300 M620 630 h340" stroke="${BZ.ink}" stroke-width="12"/>
    <rect x="60" y="860" width="380" height="380" fill="#b8b0a0" ${bzO()}/><rect x="100" y="900" width="300" height="60" fill="#6a6a70" ${bzO()}/><rect x="320" y="600" width="60" height="260" fill="#6a6a70" ${bzO()}/>
    <rect y="1240" width="1080" height="700" fill="#b88a5a" ${bzO()}/>`;
}
const loTable = () => `<rect x="80" y="1380" width="920" height="56" fill="#a86a3a" ${bzO()}/><rect x="120" y="1436" width="40" height="320" fill="#7a4a2a" ${bzO()}/><rect x="920" y="1436" width="40" height="320" fill="#7a4a2a" ${bzO()}/>
  <rect x="560" y="1300" width="70" height="80" rx="10" fill="#f4f2ea" ${bzO()}/><rect x="300" y="1330" width="150" height="50" rx="20" fill="#f6e2a8" ${bzO()}/>`;
// a scrap of Júlia's yellow dress (in the wolf's or Tonho's teeth)
const loScrap = (id: string, x: number, y: number, s = 1) => `<g id="${id}"><path d="M${x - 30 * s} ${y} l${60 * s} ${-10 * s} l${10 * s} ${50 * s} l${-30 * s} ${-12 * s} l${-30 * s} ${30 * s} z" fill="#f6c744" ${bzO('stroke-width="5"')}/></g>`;

// ---------------------------------------------------------------- the world test (world.json)
// ---------------- from lenda-corpo-seco
// =====================================================================
//  LENDA: O CORPO-SECO, in the "Brasil Z" toon look (styles/flat2d/toon.ts). Prefix cs.
//  Cast: Seu Tião (the grandfather, straw hat, on a bicycle), the Corpo-Seco (dry leather and bone, claws), and, in the
//  past, the bad son alive and his old mother (only as shadows in a window). Sets: the dirt road at night (navy sky,
//  moon, fog), the twisted tree, the farm gate with a wooden cross, the grave that spits the coffin, the farm at dawn.
// =====================================================================
const CS_SPEC: Record<string, BzSpec> = {
  tiao: { skin: '#c98757', hat: { kind: 'straw', color: '#e8c86a' }, mustache: '#ece8e0', top: '#3a6aa8', top2: '#e8e4dc', pants: '#6a5a44', shoes: '#3a2a1a' },
  tiaoTorn: { skin: '#c98757', hat: { kind: 'straw', color: '#e8c86a' }, mustache: '#ece8e0', top: '#3a6aa8', top2: '#e8e4dc', pants: '#6a5a44', shoes: '#3a2a1a',
    extra: '<path d="M-50 -420 l70 160 M-20 -440 l70 170 M10 -450 l60 160" stroke="#c98757" stroke-width="14" stroke-linecap="round"/><path d="M-50 -420 l70 160 M-20 -440 l70 170 M10 -450 l60 160" stroke="#2b2433" stroke-width="4" stroke-linecap="round" opacity="0.6"/>' },
  seco: { tall: 1.12, wide: 0.62, face: 'dry', ribs: true, claws: true, hair: { style: 'messy', color: '#2a2018' }, top: '#7a6a55', pants: '#4a3a2a', shoes: '#7a6a55' },
  vivo: { tall: 1.05, wide: 0.8, skin: '#b8865a', hair: { style: 'messy', color: '#2a2018' }, top: '#7a3a2a', pants: '#3a3030', shoes: '#2b2433' },
  compadre: { skin: '#8a5a3a', hat: { kind: 'fedora', color: '#5a4a3a' }, beard: '#d8d4cc', top: '#a8742a', pants: '#4a4a5a', shoes: '#2b2433' },
  mae: { tall: 0.92, skin: '#d9a27a', hair: { style: 'bun', color: '#b8b4ac' }, top: '#6a4a7a', dress: '#6a4a7a', shoes: '#2b2433' },
};
const csTiao = (x: number, y: number, s = 1, flip = false, torn = false) => bzChar('tiao', torn ? CS_SPEC.tiaoTorn : CS_SPEC.tiao, x, y, s, flip);
const csSeco = (x: number, y: number, s = 1, flip = false) => bzChar('seco', CS_SPEC.seco, x, y, s, flip);
// ---- the night road: navy sky with stars and the moon, far hills, the dirt road going away, fog low
function csNight(moonX = 820, moonY = 360) {
  return `${bzSky('#0f1530', '#3a2f5a')}${bzStars(70, 3, 1000)}${bzMoon('moon', moonX, moonY, 80)}
    <path d="M-20 1120 Q 200 1010 420 1080 T 820 1050 T 1100 1070 L1100 1300 L-20 1300 Z" fill="#232848" ${bzO()}/>
    <path d="M-20 1220 Q 300 1150 600 1200 T 1100 1180 L1100 1940 L-20 1940 Z" fill="#2c3a34" ${bzO()}/>`;
}
const csRoad = () => `<path d="M470 1200 L610 1200 L1000 1940 L80 1940 Z" fill="#8a7458" ${bzO()}/><path d="M540 1210 L540 1940" stroke="#6e5c44" stroke-width="10" stroke-dasharray="40 50" opacity="0.6"/>`;
// the twisted tree (dead = bare and grey); a corpse can hide in it
function csTree(id: string, x: number, y: number, s = 1, dead = false) {
  const c = dead ? '#6a6670' : '#3a2e2a', leaf = dead ? '' : `<g class="leaves">${[[-170, -760, 150], [40, -860, 170], [210, -720, 140], [-60, -640, 120]].map(([lx, ly, r]) => `<circle cx="${lx}" cy="${ly}" r="${r}" fill="#1f3a30" ${bzO()}/>`).join('')}</g>`;
  return `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})">${leaf}
    <path d="M-60 0 C -50 -200 -90 -360 -30 -520 C 0 -600 -120 -680 -200 -720 M-30 -520 C 40 -640 160 -640 230 -730 M-10 -560 C 0 -680 30 -760 20 -860" stroke="${BZ.ink}" stroke-width="${dead ? 46 : 54}" fill="none" stroke-linecap="round"/>
    <path d="M-60 0 C -50 -200 -90 -360 -30 -520 C 0 -600 -120 -680 -200 -720 M-30 -520 C 40 -640 160 -640 230 -730 M-10 -560 C 0 -680 30 -760 20 -860" stroke="${c}" stroke-width="${dead ? 32 : 40}" fill="none" stroke-linecap="round"/>
    <path d="M-150 0 Q -60 -40 0 -380 Q 60 -40 140 0 Z" fill="${c}" ${bzO()}/><path d="M-40 -120 q20 -60 10 -140 M40 -80 q-10 -50 6 -110" stroke="${BZ.ink}" stroke-width="5" fill="none" opacity="0.5"/>
    <g class="eyes" opacity="0"><ellipse cx="-30" cy="-300" rx="16" ry="8" fill="#f0e4a0"/><ellipse cx="25" cy="-300" rx="16" ry="8" fill="#f0e4a0"/></g></g></g>`;
}
// a bicycle seen from the side (facing right): wheels spin (class .wh), the crank turns (.crank)
function csBike(id: string, x: number, y: number, s = 1) {
  const wheel = (cx: number) => `<g class="wh" data-c="${cx}"><circle cx="${cx}" cy="0" r="110" fill="none" stroke="${BZ.ink}" stroke-width="16"/><circle cx="${cx}" cy="0" r="110" fill="none" stroke="#9aa0aa" stroke-width="6"/>
    ${[0, 45, 90, 135].map((a) => `<path d="M${cx - 100 * Math.cos(a * Math.PI / 180)} ${-100 * Math.sin(a * Math.PI / 180)} L${cx + 100 * Math.cos(a * Math.PI / 180)} ${100 * Math.sin(a * Math.PI / 180)}" stroke="#c9ced8" stroke-width="3"/>`).join('')}<circle cx="${cx}" cy="0" r="12" fill="${BZ.ink}"/></g>`;
  return `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})">${wheel(-190)}${wheel(190)}
    <path d="M-190 0 L-40 0 L60 -170 L-90 -170 Z M-40 0 L-110 -210 M60 -170 L190 0 M60 -170 L90 -250 L40 -260" stroke="${BZ.ink}" stroke-width="22" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M-190 0 L-40 0 L60 -170 L-90 -170 Z M-40 0 L-110 -210 M60 -170 L190 0 M60 -170 L90 -250 L40 -260" stroke="#b8342c" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    <rect x="-150" y="-232" width="90" height="26" rx="12" fill="#3a2a1a" ${bzO('stroke-width="5"')}/>
    <g class="crank"><path d="M-40 -50 L-40 50" stroke="${BZ.ink}" stroke-width="12" stroke-linecap="round"/></g><circle cx="-40" cy="0" r="24" fill="#9aa0aa" ${bzO('stroke-width="5"')}/></g></g>`;
}
// Tião riding: the figure sits on the saddle (hips at the saddle), arms to the handlebar, legs on the pedals
const csRider = (x: number, y: number, s = 1, torn = false) => `${csBike('bike', x, y, s)}${csTiao(x - 105 * s, y - 32 * s, s, false, torn)}`;
function csPedal(tl: gsap.core.Timeline, sel: string, t0: number, t1: number, fast = false) {
  const p = fast ? 0.18 : 0.34, n = Math.max(2, Math.floor((t1 - t0) / p));
  bzPose(tl, sel + ' #tiao', t0, { aL: -62, aR: -62 }, 0.01);
  tl.fromTo(`${sel} #tiao .lL`, { rotation: -85, transformOrigin: '50% 0%' }, { rotation: -25, duration: p / 2, yoyo: true, repeat: n * 2 - 1, ease: 'sine.inOut' }, t0);
  tl.fromTo(`${sel} #tiao .lR`, { rotation: -25, transformOrigin: '50% 0%' }, { rotation: -85, duration: p / 2, yoyo: true, repeat: n * 2 - 1, ease: 'sine.inOut' }, t0);
  tl.fromTo(`${sel} #bike .wh`, { rotation: 0, transformOrigin: '50% 50%' }, { rotation: 360 * n * (fast ? 1.4 : 1), duration: t1 - t0, ease: 'none' }, t0);
  tl.fromTo(`${sel} #bike .crank`, { rotation: 0, svgOrigin: '-40 0' }, { rotation: 360 * n, duration: t1 - t0, ease: 'none' }, t0);
}
// the farm gate (porteira) between two posts, a wooden cross on the left post
function csGate(x: number, y: number, s = 1) {
  return `<g id="gate"><g transform="translate(${x} ${y}) scale(${s})"><rect x="-330" y="-420" width="60" height="440" fill="#7a5a3a" ${bzO()}/><rect x="270" y="-420" width="60" height="440" fill="#7a5a3a" ${bzO()}/>
    ${[-340, -260, -180].map((gy) => `<rect x="-270" y="${gy}" width="540" height="36" fill="#a07a4a" ${bzO()}/>`).join('')}<path d="M-270 -150 L270 -340" stroke="${BZ.ink}" stroke-width="40"/><path d="M-270 -150 L270 -340" stroke="#a07a4a" stroke-width="26"/>
    <g id="cross"><rect x="-312" y="-640" width="24" height="230" fill="#6a4a2a" ${bzO()}/><rect x="-370" y="-580" width="140" height="24" fill="#6a4a2a" ${bzO()}/></g></g></g>`;
}
// the cemetery on a hill: a grave mound with a wooden cross; the coffin (id) bursts out of the dirt
function csGrave() {
  return `${bzSky('#0f1530', '#3a2f5a')}${bzStars(50, 7, 900)}${bzMoon('moon', 240, 380, 70)}<path d="M-20 1300 Q 540 1050 1100 1300 L1100 1940 L-20 1940 Z" fill="#2c3a34" ${bzO()}/>
    ${[[160, 1260, 0.6], [900, 1240, 0.7]].map(([gx, gy, gs]) => `<g transform="translate(${gx} ${gy}) scale(${gs})"><rect x="-12" y="-200" width="24" height="200" fill="#5a4a3a" ${bzO()}/><rect x="-70" y="-150" width="140" height="24" fill="#5a4a3a" ${bzO()}/></g>`).join('')}
    <g id="coffin"><g transform="translate(540 1420) rotate(-12)"><path d="M-90 -260 L90 -260 L130 -120 L90 260 L-90 260 L-130 -120 Z" fill="#5a3a24" ${bzO()}/><path d="M0 -180 v180 M-50 -110 h100" stroke="#c9a46a" stroke-width="14"/></g></g>
    <rect x="-20" y="1530" width="1120" height="420" fill="#2c3a34"/><path d="M200 1500 Q 540 1340 880 1500 L880 1560 L200 1560 Z" fill="#6a5238" ${bzO()}/><g id="dirt">${[...Array(9)].map((_, i) => `<circle cx="${380 + i * 40}" cy="${1440 - (i % 3) * 30}" r="${14 + (i % 3) * 6}" fill="#6a5238" ${bzO('stroke-width="4"')}/>`).join('')}</g>`;
}
// a house window at night with shadows behind the curtain (the past: the son and his mother)
function csWindow() {
  return `<rect width="1080" height="1920" fill="#1c1a2a"/><rect x="0" y="0" width="1080" height="1920" fill="#3a2f4a" opacity="0.5"/>
    <rect x="150" y="520" width="780" height="880" fill="#f2c46a" ${bzO('stroke-width="14"')}/><path d="M540 520 v880 M150 960 h780" stroke="${BZ.ink}" stroke-width="16"/>
    <g id="shmae"><g transform="translate(700 1400)"><circle cx="0" cy="-520" r="70" fill="#3a2a2a"/><circle cx="0" cy="-600" r="36" fill="#3a2a2a"/><path d="M-110 0 Q -90 -400 0 -440 Q 90 -400 110 0 Z" fill="#3a2a2a"/></g></g>
    <g id="shson"><g transform="translate(360 1400)"><circle cx="0" cy="-640" r="80" fill="#2a1e1e"/><path d="M-120 0 L-100 -520 Q 0 -580 100 -520 L120 0 Z" fill="#2a1e1e"/><g class="fist"><path d="M60 -500 L190 -720" stroke="#2a1e1e" stroke-width="56" stroke-linecap="round"/><circle cx="195" cy="-730" r="46" fill="#2a1e1e"/></g></g></g>
    <path d="M150 520 Q 260 900 200 1400 L150 1400 Z M930 520 Q 820 900 880 1400 L930 1400 Z" fill="#a8342c" ${bzO()}/>`;
}
// heaven and hell both closed to him
function csNowhere() {
  return `<rect width="1080" height="960" fill="#bfe0f6"/><rect y="960" width="1080" height="960" fill="#3a0e0e"/>
    <g transform="translate(540 520)">${[[-160, 0, 120], [0, -40, 150], [170, 10, 120]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" ${bzO()}/>`).join('')}<rect x="-90" y="-60" width="180" height="200" rx="20" fill="#f6e27a" ${bzO()}/></g>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${120 + i * 170} 1560 q-60 -160 20 -280 q30 90 70 110 q10 -110 60 -180 q60 190 -20 350 z" fill="${i % 2 ? '#f29a4a' : '#e0402a'}" ${bzO()}/>`).join('')}
    <g id="x1" opacity="0"><path d="M380 360 l320 320 M700 360 l-320 320" stroke="${BZ.red}" stroke-width="44" stroke-linecap="round"/></g>
    <g id="x2" opacity="0"><path d="M380 1240 l320 320 M700 1240 l-320 320" stroke="${BZ.red}" stroke-width="44" stroke-linecap="round"/></g>
    <path d="M0 960 h1080" stroke="${BZ.ink}" stroke-width="12"/>`;
}
// the farm at dawn: orange-purple sky, the farmhouse porch
function csDawn() {
  return `${bzSky('#f29a4a', '#5a3f7a')}${bzSun(820, 1000, 120, '#ffd27a')}<path d="M-20 1200 Q 300 1120 600 1180 T 1100 1160 L1100 1940 L-20 1940 Z" fill="#4a6a44" ${bzO()}/>
    <rect x="80" y="760" width="640" height="560" fill="#e8d4b0" ${bzO()}/><path d="M40 780 L400 560 L760 780 Z" fill="#a8342c" ${bzO()}/><rect x="320" y="1040" width="150" height="280" fill="#7a4a2a" ${bzO()}/>
    <rect x="140" y="880" width="120" height="110" fill="#f6e2a8" ${bzO()}/><rect x="540" y="880" width="120" height="110" fill="#f6e2a8" ${bzO()}/><rect x="-20" y="1320" width="1120" height="620" fill="#8a7458" ${bzO()}/>`;
}
const csDark = (id = 'dk', c = '#05060c') => `<rect id="${id}" width="1080" height="1920" fill="${c}" opacity="0"/>`;

// ---------------------------------------------------------------- the world test (world.json)
// ---------------- from lenda-mapinguari
// =====================================================================
//  LENDA: O MAPINGUARI, in the "Brasil Z" toon look (styles/flat2d/toon.ts), detailed. Prefix ma.
//  Cast: Léo (the narrator, 12), vô Raimundo young (1970s: straw hat, moustache) and old (white hair and beard),
//  Chico (young rubber tapper, red cap, a rifle), the Mapinguari (4 m, shaggy, ONE eye in the forehead, a mouth that
//  opens in its belly, long arms with claws).
//  Sets: the rubber tappers' camp at night (rubber trees with cuts and latex cups, two hammocks, the campfire with embers,
//  the stream), under the stream, the camp at dawn (torn hammock, huge footprints), the family house today at night.
// =====================================================================
const MA_SPEC: Record<string, BzSpec> = {
  leo: { kid: true, skin: '#c98757', hair: { style: 'short', color: '#1c1410' }, top: '#2f8a6a', pants: '#3a3a4a', shoes: '#f0ece2' },
  rai: { skin: '#b8784a', hat: { kind: 'straw', color: '#e8c86a' }, mustache: '#2a1a12', hair: { style: 'short', color: '#2a1a12' }, top: '#e8e4dc', pants: '#4a5a6a', shoes: '#3a2a1a' },
  raiOld: { skin: '#b8784a', hair: { style: 'short', color: '#e8e4dc' }, beard: '#e8e4dc', mustache: '#f4f0e8', glasses: true, top: '#8a6a4a', pants: '#4a4a5a', shoes: '#3a2a1a' },
  chico: { skin: '#8a5a3a', hat: { kind: 'cap', color: '#d0342c' }, hair: { style: 'short', color: '#1c1410' }, top: '#5a7aa8', pants: '#4a4a3a', shoes: '#3a2a1a' },
};
const maLeo = (x: number, y: number, s = 1, flip = false) => bzChar('leo', MA_SPEC.leo, x, y, s, flip);
const maRai = (x: number, y: number, s = 1, flip = false) => bzChar('rai', MA_SPEC.rai, x, y, s, flip);
const maOld = (x: number, y: number, s = 1, flip = false) => bzChar('raiold', MA_SPEC.raiOld, x, y, s, flip);
const maChico = (x: number, y: number, s = 1, flip = false) => bzChar('chico', MA_SPEC.chico, x, y, s, flip);
// ---- the Mapinguari: local origin at the feet, ~1500 tall at s = 1. Classes: .mv (sway), .armL/.armR (pivot at the
// shoulder), .eye (the single eye: .lid closes it), .mouth (the belly mouth: .shut seam / .open jaws, scaled with scaleY)
function maGiant(id: string, x: number, y: number, s = 1) {
  const F = '#3a2c22', F2 = '#2a2018', fur = (pts: number[][]) => pts.map(([a, b]) => `${a},${b}`).join(' ');
  const body = fur([[-330, -260], [-380, -520], [-360, -800], [-300, -1050], [-220, -1250], [-120, -1360], [0, -1400], [120, -1360], [220, -1250], [300, -1050], [360, -800], [380, -520], [330, -260], [260, -160], [140, -120], [0, -110], [-140, -120], [-260, -160]]);
  const jag = (x0: number, y0: number, n: number, dx: number, dy: number) => [...Array(n)].map((_, i) => `<path d="M${x0 + i * dx} ${y0 + i * dy} l -18 34 l 32 -8" fill="${F2}"/>`).join('');
  const arm = (c: string, ax: number, sgn: number) => `<g transform="translate(${ax} -1030)"><g class="${c}"><path d="M0 0 Q ${sgn * 90} 300 ${sgn * 70} 760" stroke="${BZ.ink}" stroke-width="128" fill="none" stroke-linecap="round"/><path d="M0 0 Q ${sgn * 90} 300 ${sgn * 70} 760" stroke="${F}" stroke-width="108" fill="none" stroke-linecap="round"/>
    ${[-30, 0, 30].map((d) => `<path d="M${sgn * 70 + d} 800 q ${d * 0.4} 60 ${d * 0.2 - sgn * 10} 110" stroke="${BZ.ink}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M${sgn * 70 + d} 800 q ${d * 0.4} 60 ${d * 0.2 - sgn * 10} 110" stroke="#d8d0b8" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}</g></g>`;
  const teeth = (y0: number, dir: number) => [...Array(9)].map((_, i) => `<path d="M${-170 + i * 42} ${y0} l 20 ${dir * 46} l 20 ${-dir * 46} z" fill="#f4ecd8" stroke="${BZ.ink}" stroke-width="4"/>`).join('');
  return `<g id="${id}"><g class="mv"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="360" ry="40" fill="#000" opacity="0.3"/>
    <rect x="-230" y="-300" width="150" height="300" rx="50" fill="${F}" ${bzO()}/><rect x="80" y="-300" width="150" height="300" rx="50" fill="${F}" ${bzO()}/>
    <path d="M-240 -10 l -60 30 l 100 0 z M240 -10 l 60 30 l -100 0 z" fill="${F2}" ${bzO('stroke-width="5"')}/>
    ${arm('armL', -300, -1)}<polygon points="${body}" fill="${F}" ${bzO('stroke-width="9"')}/>${jag(-300, -900, 6, 20, 90)}${jag(220, -980, 6, 14, 100)}${jag(-150, -1300, 5, 60, 10)}
    <rect x="80" y="-1300" width="210" height="1150" fill="#000" opacity="0.14"/>
    <g class="eye"><ellipse cx="0" cy="-1180" rx="96" ry="70" fill="#f4ecd8" ${bzO('stroke-width="8"')}/>${bzGlow('mge' + id, 0, -1180, 160, '#ff3a2a', 0.35)}<circle cx="0" cy="-1180" r="44" fill="#ff3a2a" ${bzO('stroke-width="5"')}/><ellipse cx="0" cy="-1180" rx="10" ry="34" fill="${BZ.ink}"/>
      <g class="lid" opacity="0"><ellipse cx="0" cy="-1180" rx="98" ry="72" fill="${F}" ${bzO('stroke-width="8"')}/><path d="M-90 -1180 q 90 30 180 0" stroke="${BZ.ink}" stroke-width="7" fill="none"/></g></g>
    <path d="M-150 -1290 q 150 -80 300 0" stroke="${BZ.ink}" stroke-width="28" fill="none" stroke-linecap="round"/>
    <g class="mouth"><g class="shut"><path d="M-200 -620 q 200 60 400 0" stroke="${BZ.ink}" stroke-width="12" fill="none"/></g>
      <g class="open" opacity="0"><g class="jaw"><path d="M-210 -620 Q 0 -840 210 -620 Q 0 -400 -210 -620 Z" fill="#4a0e12" ${bzO('stroke-width="9"')}/>${teeth(-650, 1)}${teeth(-590, -1)}<ellipse cx="0" cy="-620" rx="80" ry="50" fill="#1a0408"/></g></g></g>
    ${arm('armR', 300, 1)}</g></g></g>`;
}
// the belly mouth opens (and shuts at t1 if given)
function maMouth(tl: gsap.core.Timeline, sel: string, t: number, t1?: number) {
  tl.set(`${sel} .shut`, { opacity: 0 }, t); tl.set(`${sel} .open`, { opacity: 1 }, t);
  tl.fromTo(`${sel} .jaw`, { scaleY: 0.05, transformOrigin: '50% 50%' }, { scaleY: 1, duration: 0.35, ease: 'back.out(2)' }, t);
  if (t1 !== undefined) { tl.to(`${sel} .jaw`, { scaleY: 0.05, duration: 0.2 }, t1); tl.set(`${sel} .open`, { opacity: 0 }, t1 + 0.2); tl.set(`${sel} .shut`, { opacity: 1 }, t1 + 0.2); }
}
// the giant sways, arms swing slowly
function maSway(tl: gsap.core.Timeline, sel: string, t0: number, t1: number) {
  const n = Math.max(1, Math.floor((t1 - t0) / 1.2));
  tl.fromTo(`${sel} > .mv`, { rotation: -2, transformOrigin: '50% 100%' }, { rotation: 2, duration: 1.2, yoyo: true, repeat: n, ease: 'sine.inOut' }, t0);
  tl.fromTo(`${sel} .armL`, { rotation: -6 }, { rotation: 6, duration: 1.0, yoyo: true, repeat: n, ease: 'sine.inOut', transformOrigin: '50% 0%' }, t0);
  tl.fromTo(`${sel} .armR`, { rotation: 6 }, { rotation: -6, duration: 1.1, yoyo: true, repeat: n, ease: 'sine.inOut', transformOrigin: '50% 0%' }, t0);
}
// ---- the jungle at night: rubber trees (cuts, a cup, a white drip), dark crowns, the stream
function maRubberTree(x: number, y: number, s: number) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-55" y="-900" width="110" height="900" fill="#3a2e26" ${bzO()}/>${[0, 1, 2, 3].map((i) => `<path d="M-50 ${-260 - i * 60} L 50 ${-300 - i * 60}" stroke="#e8e0c8" stroke-width="8"/>`).join('')}
    <path d="M10 -260 v 60" stroke="#f4f0e4" stroke-width="8" stroke-linecap="round"/><path d="M-20 -200 h 60 l -10 50 h -40 z" fill="#8a6a4a" ${bzO('stroke-width="5"')}/><ellipse cx="10" cy="-200" rx="30" ry="8" fill="#f4f0e4"/>
    ${[[-150, -980, 150], [30, -1060, 180], [180, -960, 150]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#14281e" ${bzO()}/>`).join('')}</g>`;
}
function maJungle() {
  return `${bzSky('#060c14', '#18263a')}${bzStars(30, 9, 600)}${[...Array(10)].map((_, i) => `<circle cx="${i * 120}" cy="${880 + (i % 3) * 30}" r="${150 + (i % 2) * 40}" fill="#0c1a14"/>`).join('')}
    ${maRubberTree(140, 1400, 1)}${maRubberTree(940, 1420, 1.05)}${maRubberTree(560, 1300, 0.6)}<rect x="-20" y="1300" width="1120" height="640" fill="#1a2a1a" ${bzO()}/>`;
}
// two hammocks between the trees (ids rede1, rede2), the campfire (#fire with .fl flames) and its glow
function maCamp() {
  const rede = (id: string, x0: number, x1: number, y: number, c: string) => `<g id="${id}"><path d="M${x0} ${y - 120} Q ${(x0 + x1) / 2} ${y + 90} ${x1} ${y - 120}" stroke="${BZ.ink}" stroke-width="14" fill="none"/><path d="M${x0 + 30} ${y - 100} Q ${(x0 + x1) / 2} ${y + 110} ${x1 - 30} ${y - 100} Q ${(x0 + x1) / 2} ${y + 20} ${x0 + 30} ${y - 100} Z" fill="${c}" ${bzO()}/></g>`;
  return `${maJungle()}${rede('rede1', 160, 560, 1180, '#c8542c')}${rede('rede2', 600, 920, 1220, '#3a8a8a')}
    <path d="M-20 1640 Q 300 1600 600 1650 T 1100 1630 L1100 1800 Q 700 1760 400 1820 T -20 1800 Z" fill="#1a3048" ${bzO()}/><path d="M100 1700 h120 M500 1720 h160 M820 1690 h120" stroke="#6a8ab0" stroke-width="6" stroke-linecap="round" opacity="0.5"/>
    <g id="fire">${bzGlow('fg', 540, 1460, 420, '#ff9a3a', 0.45)}<path d="M460 1500 l 160 -30 M470 1470 l 150 40" stroke="#4a2a1a" stroke-width="22" stroke-linecap="round"/>
      <g transform="translate(540 1480)"><path class="fl" d="M-60 0 Q -80 -90 -20 -150 Q -10 -90 10 -90 Q 20 -170 60 -200 Q 80 -110 60 0 Z" fill="#e0402a" ${bzO()}/><path class="fl" d="M-30 0 Q -40 -60 0 -100 Q 20 -60 30 0 Z" fill="#ffd27a"/></g></g>`;
}
function maFlicker(tl: gsap.core.Timeline, sel: string, t0: number, t1: number) {
  const n = Math.max(2, Math.floor((t1 - t0) / 0.1));
  tl.fromTo(`${sel} .fl`, { scaleY: 0.85, transformOrigin: '50% 100%' }, { scaleY: 1.15, duration: 0.1, yoyo: true, repeat: n - 1, ease: 'none', stagger: 0.04 }, t0);
  tl.fromTo(`${sel} #fg`, { opacity: 0.85 }, { opacity: 1, duration: 0.13, yoyo: true, repeat: Math.floor((t1 - t0) / 0.13) }, t0);
}
// under the stream: dark water, the bright surface far above with orange light (#surf), roots
function maUnder() {
  return `${bzSky('#3a2a1a', '#020608')}<rect width="1080" height="260" fill="#ff8a3a" opacity="0.25" id="surf"/>${bzRays('ury', 540, -100, 5, 1800, '#ffcf9a', 0.08)}
    ${[150, 900].map((x) => `<path d="M${x} -20 q 60 300 -20 700" stroke="#1a120c" stroke-width="22" fill="none"/>`).join('')}`;
}
// the camp at dawn: a torn hammock, huge footprints pointing back (ids gp0..gp3)
function maDawn() {
  return `${bzSky('#f29a4a', '#5a3f7a')}${[...Array(10)].map((_, i) => `<circle cx="${i * 120}" cy="${880 + (i % 3) * 30}" r="${150 + (i % 2) * 40}" fill="#2a3a2a"/>`).join('')}
    ${maRubberTree(140, 1400, 1)}${maRubberTree(940, 1420, 1.05)}<rect x="-20" y="1300" width="1120" height="640" fill="#4a5a3a" ${bzO()}/>
    <path d="M160 1060 Q 300 1260 360 1180 M560 1060 Q 450 1250 420 1170" stroke="#c8542c" stroke-width="40" fill="none"/><path d="M160 1060 L 560 1060" stroke="${BZ.ink}" stroke-width="8" stroke-dasharray="40 30"/>
    ${[[380, 1820, 8], [560, 1640, -6], [400, 1470, 6], [560, 1340, -4]].map(([x, y, r], i) => `<g id="gp${i}" opacity="0"><g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="0" cy="0" rx="70" ry="110" fill="#2a1e14"/>${[-48, -16, 16, 48].map((tx) => `<ellipse cx="${tx}" cy="130" rx="18" ry="26" fill="#2a1e14"/>`).join('')}</g></g>`).join('')}`;
}
// the family house today at night (a wooden house on the forest edge, a lit window), and its kitchen inside
function maHouse() {
  return `${bzSky('#060c14', '#18263a')}${bzStars(50, 3, 900)}${bzMoon('mn', 860, 320, 60)}${[...Array(10)].map((_, i) => `<circle cx="${i * 120}" cy="${1000 + (i % 3) * 30}" r="${150 + (i % 2) * 40}" fill="#0c1a14"/>`).join('')}
    <rect x="200" y="900" width="680" height="460" fill="#8a6a4a" ${bzO()}/><path d="M160 920 L 540 700 L 920 920 Z" fill="#6a3a2a" ${bzO()}/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M200 ${960 + i * 60} h680" stroke="#6a4a30" stroke-width="6"/>`).join('')}
    <rect x="300" y="1000" width="160" height="140" fill="#ffd27a" ${bzO()}/>${bzGlow('wg', 380, 1070, 240, '#ffc860', 0.35)}<rect x="580" y="1100" width="140" height="260" fill="#5a3a2a" ${bzO()}/>
    ${[220, 420, 640, 860].map((x) => `<rect x="${x}" y="1360" width="24" height="200" fill="#5a3a2a" ${bzO('stroke-width="5"')}/>`).join('')}<rect x="-20" y="1520" width="1120" height="420" fill="#1a2a1a" ${bzO()}/>`;
}
function maKitchen() {
  return `<rect width="1080" height="1920" fill="#4a3424"/>${[...Array(9)].map((_, i) => `<path d="M${i * 130} 0 V1920" stroke="#3a281a" stroke-width="8"/>`).join('')}
    <rect x="600" y="500" width="360" height="360" fill="#0c1420" ${bzO('stroke-width="12"')}/><path d="M780 500 v360 M600 680 h360" stroke="${BZ.ink}" stroke-width="12"/>${[...Array(5)].map((_, i) => `<circle cx="${640 + i * 70}" cy="${820 - (i % 2) * 40}" r="40" fill="#0e1e16"/>`).join('')}
    ${bzGlow('lmp', 300, 700, 420, '#ffc860', 0.4)}<rect x="270" y="660" width="60" height="80" rx="8" fill="#ffe8a0" ${bzO('stroke-width="5"')}/><rect y="1300" width="1080" height="640" fill="#5a4030" ${bzO()}/>`;
}

// ---------------------------------------------------------------- the world test (world.json)

// ---------------------------------------------------------------- the world test (world.json)
// the porch at night with seven pairs of eyes around it (the hook and the end)
function t7Porch() {
  return `${bzSky('#060a18', '#1e2a40')}${bzStars(60, 7, 900)}${bzMoon('mn', 840, 300, 60)}<path d="M-20 1080 Q 300 980 600 1060 Q 850 990 1100 1070 L 1100 1320 L -20 1320 Z" fill="#14281e" ${bzO()}/>
    <rect x="-20" y="1300" width="1120" height="640" fill="#1e2a1a" ${bzO()}/><rect x="300" y="900" width="480" height="420" fill="#d8ccb0" ${bzO()}/><path d="M250 910 L 540 740 L 830 910 Z" fill="#8a3a22" ${bzO()}/>
    <rect id="win" x="380" y="990" width="110" height="110" fill="#ffc860" ${bzO()}/><rect x="580" y="1110" width="110" height="210" fill="#5a3a22" ${bzO()}/>${bzFog(1260, '#8aa0c0', 0.15)}`;
}
const T7_EYES: [number, number, number][] = [[140, 1180, 9], [930, 1150, 8], [80, 1560, 12], [990, 1600, 12], [220, 1840, 10], [860, 1860, 11], [540, 700, 7]];
const t7Eyes = (id: string, x: number, y: number, r: number, c = '#ff2a1a') => `<g id="${id}">${bzGlow(id + 'g', x, y, r * 6, c, 0.5)}<circle cx="${x - r * 2}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x + r * 2}" cy="${y}" r="${r}" fill="${c}"/></g>`;
const t7AllEyes = () => T7_EYES.map(([x, y, r], i) => t7Eyes('ey' + i, x, y, r)).join('');
defineVisuals({
  'test-porch': { bg: '#060a18', html: () => svg(`${t7Porch()}${t7AllEyes()}`), anim() {} },
  'test-7': { bg: '#060a18', html: () => svg(`${psRoad(true)}${psPig('pg', 520, 1640, 0.8)}`), anim() {} },
  'test-6': { bg: '#0f1530', html: () => svg(`${muSquare(1)}${muMula('mula', 540, 1800, 1.1)}`), anim(tl, s) { muGallop(tl, '#sc-test-6 #mula', s.t0, s.t1); } },
  'test-5': { bg: '#070b1c', html: () => svg(`${mtHouse()}${mtBird('bd', 540, 770, 0.8)}${mtWhistle('wh', 460, 560)}`), anim() {} },
  'test-4': { bg: '#1e2a48', html: () => svg(`${piRoom()}${piBedBack()}${piLying(870, 1310, 1.1)}${piBlanket()}${piPis(560, 1500, 1.0)}`), anim(tl, s) { bzFace(tl, '#sc-test-4 #pis', s.t0, 'glow', 'fangs'); } },
  'test-3': { bg: '#0f1530', html: () => svg(`${loCross()}${loLobo(540, 1700, 1.2)}`), anim(tl, s) { bzFace(tl, '#sc-test-3 #lobo', s.t0, 'glow', 'fangs'); } },
  'test-2': { bg: '#0f1530', html: () => svg(`${csNight()}${csRoad()}${csTree('tree', 820, 1500, 1.1, true)}${csSeco(420, 1600, 1.1)}${bzFog(1520)}`), anim(tl, s) { bzFace(tl, '#sc-test-2 #seco', s.t0, 'angry', 'grin'); } },
  'test-1': { bg: '#060c14', html: () => svg(`${maJungle()}${maGiant('mapi', 540, 1750, 1.0)}`), anim(tl, s) { maSway(tl, '#sc-test-1 #mapi', s.t0, s.t1); } },
  'cover-a': { bg: '#060a18', html: () => svg(`${maJungle()}${maGiant('mapi', 540, 1900, 1.3)}${bzVignette(0.5)}`), anim() {} },
  'cover-b': { bg: '#060a18', html: () => svg(`${t7Porch()}${t7AllEyes()}${bzVignette(0.5)}`), anim() {} },
});

import * as T from 'three';
import { al, cl, mix, doux, rebond, toile, toon, plat, obj, boite, cyl, boule, tore, pancarte, cam } from './kit.js';
import { perso, joue, REPOS, BOUCHE, TIENT, OREILLE, HAUSSE } from './perso.js';

const noir = '#1c1826';
export const OBJETS = {
  comics: g => obj(g, boite(.8, 1.1, .07), toon({ map: toile(256, 360, (x, w, h) => { x.fillStyle = '#e8402e'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffd24a'; x.beginPath(); for (let k = 0; k < 20; k++) { const a = k / 20 * 6.283, r = k % 2 ? 62 : 118; x.lineTo(w / 2 + Math.cos(a) * r, h * .58 + Math.sin(a) * r); } x.fill(); x.fillStyle = '#fff4dc'; x.fillRect(18, 18, w - 36, 52); }) }), [0, .3, .1], .016),
  scenario: g => { for (let i = 0; i < 3; i++) obj(g, boite(.75, 1, .03), toon({ map: toile(200, 270, (x, w, h) => { x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a5a70'; x.fillRect(50, 24, 100, 14); for (let k = 0; k < 11; k++) x.fillRect(24, 62 + k * 18, 90 + al(k) * 62, 6); }) }), [i * .02, .3 + i * .015, .06 + i * .035], .012); },
  clap: g => { obj(g, boite(1, .7, .07), toon(noir), [0, .25, .1], .016); const m = toile(256, 40, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#fff' : '#1c1826'; x.fillRect(i * 32, 0, 32, h); } }); obj(g, boite(1, .15, .08), toon({ map: m }), [0, .68, .1], .016); obj(g, boite(1, .15, .08), toon({ map: m }), [-.03, .9, .1], .016, [0, 0, .28]); },
  camera: g => { obj(g, boite(.55, .5, .8), toon('#3a4058'), [0, .28, .1], .02); obj(g, cyl(.2, .24, .35, 18), toon(noir), [0, .28, .65], .016, [1.5708, 0, 0]); for (const z of [-.15, .3]) obj(g, cyl(.22, .22, .16, 20), toon('#8a90a8'), [0, .75, z], .016, [0, 0, 1.5708]); },
  cafe: g => { obj(g, cyl(.2, .16, .5, 20), toon('#fffaf0'), [0, .15, .1], .016); obj(g, cyl(.205, .18, .22, 20), toon('#a8683a'), [0, .13, .1], .008); obj(g, cyl(.22, .22, .06, 20), toon('#e8402e'), [0, .42, .1], .012); },
  telephone: g => { obj(g, boite(.36, .7, .07), toon(noir), [0, .15, .12], .016); obj(g, boite(.3, .58, .02), plat({ color: '#7fd4ff' }), [0, .16, .165], 0); },
  crayon: g => { obj(g, cyl(.06, .06, .8, 8), toon('#ffc83a'), [0, .2, .1], .012, [0, 0, .3]); obj(g, new T.ConeGeometry(.06, .16, 8), toon('#f3d0a0'), [-.14, .65, .1], .01, [0, 0, .3]); obj(g, cyl(.062, .062, .1, 8), toon('#ff7a8a'), [.13, -.23, .1], .008, [0, 0, .3]); },
  billets: g => { for (let i = 0; i < 4; i++) obj(g, boite(.9, .42, .02), toon(i % 2 ? '#6ac07a' : '#8ad89a'), [0, .3, .06 + i * .03], .012, [0, 0, (i - 1.5) * .22]); },
  trophee: g => { const o = toon('#ffc83a'); obj(g, cyl(.24, .1, .42, 20), o, [0, .55, .1], .016); obj(g, cyl(.05, .05, .25, 10), o, [0, .25, .1], .012); obj(g, cyl(.2, .22, .12, 16), toon('#7a4628'), [0, .08, .1], .014); for (const k of [-1, 1]) obj(g, tore(.13, .03), o, [k * .27, .57, .1], .01); },
  masque: g => { obj(g, boule(.42, 24).scale(1, 1.15, .5), toon('#8a5ad0'), [0, .35, .12], .02); for (const k of [-1, 1]) obj(g, boule(.12, 14).scale(1.2, .8, .4), toon('#fff6d8'), [k * .16, .42, .32], .012); },
  marteau: g => { obj(g, cyl(.055, .06, 1, 10), toon('#8a5530'), [0, .3, .1], .014); obj(g, boite(.62, .32, .32), toon('#8a94a8'), [0, .85, .1], .018); },
  gateau: g => { obj(g, cyl(.34, .3, .3, 22), toon('#ffb0c8'), [0, .2, .15], .016); obj(g, cyl(.36, .36, .1, 22), toon('#fffaf0'), [0, .38, .15], .012); obj(g, boule(.09, 12), toon('#e8402e'), [0, .5, .15], .012); },
  valise: g => { obj(g, boite(.95, .7, .3), toon('#a8683a'), [0, -.5, .05], .02); obj(g, tore(.14, .035, 3.1416), toon(noir), [0, -.13, .05], .01); for (const k of [-1, 1]) obj(g, boite(.1, .72, .32), toon('#ffc83a'), [k * .28, -.5, .05], .006); },
  micro: g => { obj(g, cyl(.07, .055, .55, 12), toon(noir), [0, .15, .1], .014); obj(g, boule(.15, 18), toon('#9aa4b8'), [0, .5, .1], .016); },
  fleur: g => { obj(g, cyl(.025, .025, .7, 6), toon('#4aa84a'), [0, .3, .1], .01); for (let i = 0; i < 6; i++) obj(g, boule(.11, 10), toon('#ff7ab0'), [Math.cos(i * 1.047) * .15, .7 + Math.sin(i * 1.047) * .15, .1], .01); obj(g, boule(.1, 10), toon('#ffc83a'), [0, .7, .16], .008); },
  chat: g => { const r = toon('#ff9a3a'), n = toon('#1c1420'); obj(g, boule(.26, 18).scale(1, 1.15, .85), r, [0, .1, .2], .016); obj(g, boule(.23, 20), r, [0, .52, .26], .016); for (const k of [-1, 1]) { obj(g, new T.ConeGeometry(.09, .18, 10), r, [k * .14, .74, .26], .012); obj(g, boule(.045, 10), n, [k * .085, .55, .47], 0); obj(g, boule(.07, 10), toon('#fff6e8'), [k * .045, .45, .46], .004); } obj(g, boule(.03, 8), toon('#ff7a8a'), [0, .49, .53], 0); obj(g, tore(.2, .05, 3.6), r, [.28, .05, .1], .012, [0, 0, -1.2]); },
  arbre: g => { obj(g, cyl(.24, .18, .32, 16), toon('#c8603a'), [0, .05, .12], .014); obj(g, cyl(.05, .07, .4, 8), toon('#7a4628'), [0, .38, .12], .01); [[0, .8, .3], [-.18, .66, .2], [.18, .68, .2]].forEach(([x, y, r]) => obj(g, boule(r, 14), toon('#5ac04a'), [x, y, .12], .014)); }
};

const GESTES = {
  raconte: t => ({ E: [-.75 + .14 * Math.sin(t * 4.2), .18, -1.15, .05], I: [-.62 + .14 * Math.sin(t * 4.2 + 2), .18, -1.25, .05], e: .1, i: .1, parle: 1, sourire: .35 }),
  parle: (t, k) => ({ E: [-.6 + .1 * Math.sin(t * 4), .15, -1.1, .1], I: [-.7 + .16 * Math.sin(t * 4.5 + 1), .2, -1.15, 0], e: .15, i: .1, parle: 1, sourire: .3, tete: [0, .45 * k, 0], regard: [.5 * k, 0] }),
  ecoute: (t, k) => ({ E: REPOS, I: REPOS, tete: [.03, .45 * k, 0], regard: [.6 * k, 0], sourire: .3 }),
  montre: (t, k) => ({ E: [-1.18, .2, -.95 + .05 * Math.sin(t * 5), .1], I: [-.95, .1, -1.35, .35], e: .75, i: .8, pI: 1, parle: 1, sourire: .6, tete: [0, -.18 * k, 0], regard: [-.4 * k, 0] }),
  tient: (t, k) => ({ E: [-.75, .12, -1.35, .2], I: REPOS, e: .75, sourire: .3, tete: [.12, -.15 * k, 0], regard: [-.4 * k, -.5] }),
  idee: () => ({ E: REPOS, I: [-.75, .3, -2.05, 0], i: .8, pI: 1, parle: 1, sourire: .8, surprise: .35 }),
  designe: (t, k) => ({ E: REPOS, I: [-.45, 1.2, -.12, 0], i: .8, pI: 1, parle: 1, tete: [0, .45 * k, 0], regard: [.6 * k, 0] }),
  reflechit: (t, k) => ({ E: [-.35, .05, -1.5, .75], I: [-1.02, .05, -2.05, .55], i: .7, e: .6, tete: [-.06, .1 * k, .12], regard: [.5 * k, .9], fache: .25 }),
  choque: () => ({ E: OREILLE, I: OREILLE, e: .1, i: .1, surprise: 1 }),
  surpris: () => ({ E: [-.95, .5, -1.5, 0], I: [-.95, .5, -1.5, 0], e: .02, i: .02, surprise: 1, tete: [-.08, 0, 0] }),
  rit: t => ({ E: REPOS, I: [-.45, .05, -1.6, .8], i: .4, sourire: 1, tronc: [-.05 + .05 * Math.sin(t * 15), 0, 0], tete: [-.14, 0, .05 * Math.sin(t * 7)] }),
  hausse: () => ({ E: HAUSSE, I: HAUSSE, e: .05, i: .05, tete: [0, 0, .13], parle: 1, surprise: .3 }),
  non: t => ({ E: REPOS, I: [-1.25, .15, -.75, 0], i: 0, tete: [0, .32 * Math.sin(t * 8), 0], fache: .7 }),
  oui: t => ({ E: REPOS, I: [-1, .2, -1.2, 0], i: .95, tete: [.14 * Math.sin(t * 8), 0, 0], sourire: .8 }),
  chuchote: (t, k) => ({ E: REPOS, I: [-1.12, .3, -1.95, .35], i: .05, parle: 1, tete: [.05, .35 * k, -.1 * k], regard: [.8 * k, 0], tronc: [.04, 0, -.07 * k], sourire: .3 }),
  colere: (t, k) => ({ E: [-.1, .75, -.4, 1.75], I: [-.1, .75, -.4, 1.75], e: .9, i: .9, fache: 1, tete: [.06, .35 * k, 0], regard: [.5 * k, 0] }),
  fete: t => ({ E: [-.35, 2.45 + .15 * Math.sin(t * 9), -.35, 0], I: [-.35, 2.45 + .15 * Math.sin(t * 9 + 1), -.35, 0], e: .1, i: .1, sourire: 1, bas: .16 * Math.abs(Math.sin(t * 7)) }),
  appelle: (t, k) => ({ E: [-.5, 1.1, -2.35, .5], I: [-.62 + .1 * Math.sin(t * 5), .2, -1.2, 0], e: .7, i: .1, parle: 1, tete: [0, -.1 * k, -.06 * k], sourire: .3 }),
  ecrit: (t, k) => ({ E: [-.95 + .08 * Math.sin(t * 9), .1, -1.1, .25 + .06 * Math.sin(t * 13)], I: [-.7, .1, -1.2, .3], e: .75, i: .15, tete: [.26, -.1 * k, 0], regard: [-.3 * k, -.9], sourire: .3 }),
  triste: () => ({ E: REPOS, I: REPOS, tete: [.3, 0, .06], regard: [0, -.7], fache: -.9, tronc: [.08, 0, 0] }),
  mange: () => ({ E: BOUCHE, I: REPOS, e: .75, mache: 1, sourire: .5 }),
  bravo: t => { const u = .16 * Math.sin(t * 16); return { E: [-1.05, .05, -1.05, .55 + u], I: [-1.05, .05, -1.05, .55 + u], e: .05, i: .05, sourire: 1 }; },
  fier: () => ({ E: [-.1, .75, -.4, 1.75], I: [-.1, .75, -.4, 1.75], e: .9, i: .9, sourire: .9, tete: [-.1, 0, 0] }),
  peur: t => ({ E: [-1.05, .05, -2, .5], I: [-1.05, .05, -2, .5], e: .8, i: .8, surprise: .9, fache: -.8, tete: [0, .05 * Math.sin(t * 24), 0], bas: -.03 })
};
export const LISTE = Object.keys(GESTES);

const pose = (nom, t, k) => {
  const { E, I, e, i, pE, pI, ...r } = (GESTES[nom] || GESTES.ecoute)(t, k), dr = k > 0;
  return { ...r, d: dr ? E : I, g: dr ? I : E, md: (dr ? e : i) ?? .35, mg: (dr ? i : e) ?? .35, pointeD: dr ? pE : pI, pointeG: dr ? pI : pE };
};
const suite = (S, cle, mot) => S.lignes.flatMap((l, i) => String(l[cle] || (i ? '' : 'ecoute')).split(' ').filter(Boolean).map(x => { const [n, m] = x.split('@'), q = m && mot(i, m); return [q ? q - .15 : S.l[i] - (i ? .12 : 9), n, i]; })).sort((a, b) => a[0] - b[0]);
const quand = (L, t) => { let r = L[0]; for (const x of L) if (t >= x[0]) r = x; return r; };

export const monte = (D, S) => {
  const { s, c, q, e } = D, seul = !S.b, A = perso(s, { graine: 3, ...S.a }), B = seul ? null : perso(s, { graine: 6, ...S.b });
  for (const [p, k, o] of [[A, 0, S.objet], [B, 1, S.objetB]]) if (p && OBJETS[o]) { const g = new T.Group(); g.rotation.x = 1.75; g.position.set(0, -.2, .05); p.mains[k].add(g); OBJETS[o](g); }
  const cartes = S.lignes.map(l => l.carte ? pancarte(s, l.carte[0], l.carte[1], l.carte[2] || '#ffc83a', [0, -99, 0], 1.6) : null), H = 5.27 * q, qb = q * (S.b?.taille || 1), hb = 5.27 * qb - H, V = new T.Vector3();
  const entree = S.arrive ?? -1;
  return (t, k, mot) => {
    D.vie(t); const [cx, cy, cz] = c, u0 = S.l.findLastIndex(x => t >= x - .1), i = Math.max(0, u0), t0 = i ? S.l[i] - .1 : S.t0, t1 = S.l[i + 1] ? S.l[i + 1] - .1 : S.t1, u = cl((t - t0) / (t1 - t0));
    const xa = seul ? 0 : -e, ar = entree < 0 ? 1 : doux((t - S.l[entree]) / .55);
    A.g.scale.setScalar(q); A.g.position.set(cx + xa, cy, cz); A.g.rotation.set(0, seul ? 0 : .12, 0);
    const ga = suite(S, 'a', mot); A.pose(t, joue(t, ga.map(x => [x[0], pose(x[1], t, 1)])));
    if (B) { B.g.visible = ar > 0; B.g.scale.setScalar(qb); B.g.position.set(cx + mix(e + 4.5 * q, e, ar), cy + Math.abs(Math.sin(t * 9)) * .08 * (1 - ar), cz - .15); B.g.rotation.set(0, mix(-1.3, -.12, ar), 0); const gb = suite(S, 'b', mot); B.pose(t, joue(t, gb.map(x => [x[0], pose(x[1], t, -1)]))); }
    const deux = !seul && ar > 0, defaut = seul ? ['duo', 'a', 'cote', 'a', 'duo'][i % 5] : i === entree ? 'duo' : ['duo', 'a', i < entree ? 'cote' : 'b', 'duo', 'a'][i % 5], pl = S.lignes[i].plan || (S.lignes[i].carte ? 'duo' : defaut), z = 1.05 - .1 * u, x0 = cx + (deux ? 0 : xa), sens = i % 2 ? 1 : -1;
    let P, L, r = .012 * sens, f = 54;
    if (i === 0 && !S.lignes[0].plan) { const w = doux(u * 1.6); P = [mix(2.2, .35, w) * q, mix(3, 1.35, w) * q, mix(12.5, seul ? 7.2 : 8, w) * q]; L = [0, mix(1.3, .52, w) * q]; r = .03 * (1 - w); }
    else if (pl === 'a') { P = [xa + .55 * q, .75 * q, 5.7 * z * q]; L = [xa + .1 * q, .42 * q]; }
    else if (pl === 'b') { P = [e - .55 * q, .75 * q + hb, 5.7 * z * qb]; L = [e - .1 * q, .42 * qb + hb]; }
    else if (pl === 'cote') { P = [xa - 2.6 * q, 1 * q, 6.4 * z * q]; L = [xa, .45 * q]; }
    else if (pl === 'large') { P = [-1.8 * q * sens, 2.6 * q, 11.5 * z * q]; L = [0, 1.1 * q]; }
    else { P = [(x0 - cx) + .4 * sens * q, 1.35 * q, (deux ? 8 : 7.2) * z * q]; L = [x0 - cx, .52 * q]; }
    cam.position.set(cx + P[0] + k, cy + H + P[1] + k * .6, cz + P[2]); cam.up.set(0, 1, 0); cam.lookAt(cx + L[0] + k, cy + H + L[1], cz); cam.rotateZ(r); cam.fov = f; cam.updateMatrixWorld();
    cartes.forEach((p, j) => { if (!p) return; const m = S.lignes[j].carte[3], q0 = (m && mot(j, m)) || S.l[j] + .25, f0 = S.l[j + 1] ? S.l[j + 1] - .12 : S.t1; p.visible = t > q0 && t < f0; if (!p.visible) return; const w = rebond((t - q0) / .32); p.quaternion.copy(cam.quaternion); p.rotateZ(-.035 + .05 * Math.sin(t * 6) * Math.exp(-Math.max(0, t - q0 - .3) * 2)); p.position.copy(cam.position).add(V.set(0, mix(-3.4, -1.12, w), -4).applyQuaternion(cam.quaternion)); });
    return s;
  };
};

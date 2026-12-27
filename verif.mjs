import fs from 'fs';
import { ANECDOTES as A } from './anecdotes.mjs';
import { compose, MONDES } from './compose.mjs';

const R = import.meta.dirname + '/';
const src = fs.readFileSync(R + 'moteur/jeu.js', 'utf8');
const n = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const connu = m => new RegExp('(^|[\\s,{])' + m + ':', 'm').test(src);
let ko = 0;
const dit = (...x) => { ko++; console.log(...x); };

for (const a of A) {
  for (const o of [a.o, a.ob]) if (o && !connu(o)) dit(a.id, 'objet', o);
  const long = a.l.reduce((s, l) => s + l[0].length, 0);
  if (long < 240) dit(a.id, 'trop court', long);
  for (const [t, x, y, e] of a.l) {
    const dedans = m => t.split(' ').some(w => n(w).includes(n(m)));
    for (const g of (x + ' ' + (y || '')).split(' ').filter(Boolean)) {
      const [q, m] = g.split('@');
      if (!connu(q)) dit(a.id, 'geste', q);
      if (m && !dedans(m)) dit(a.id, 'mot', m);
    }
    if (e?.gros && !dedans(e.gros[2])) dit(a.id, 'gros', e.gros[2]);
    if ((t.match(/\*/g) || []).length !== 2) dit(a.id, 'etoiles', t);
  }
}
const ANCIENNES = 30;
for (const a of A.slice(ANCIENNES)) {
  const sites = new Set((a.src || []).map(u => { try { return new URL(u).hostname.replace('www.', ''); } catch { return ''; } }).filter(Boolean));
  if (a.genre && a.genre !== 'theorie') dit(a.id, 'genre inconnu', a.genre);
  if (a.genre === 'theorie') {
    if (!['fans', 'maison'].includes(a.origine)) dit(a.id, 'origine : fans ou maison');
    if (!sites.size) dit(a.id, 'il faut au moins 1 page dans src pour les indices');
    if (!/th[ée]orie|et si |peut-être/i.test(a.l.map(x => x[0]).join(' '))) dit(a.id, 'le texte doit dire que c\'est une theorie');
    if (a.origine === 'maison' && !/notre théorie/i.test(a.l.map(x => x[0]).join(' '))) dit(a.id, 'dire « notre théorie maison »');
  } else if (sites.size < 2) dit(a.id, 'il faut 2 sites differents dans src');
  if (a.ti.length > 75) dit(a.id, 'titre trop long');
  if (a.l.length < 4 || a.l.length > 5) dit(a.id, '4 ou 5 phrases');
}
if (new Set(A.map(a => a.id)).size !== A.length) dit('doublon');
const lieux = fs.readFileSync(R + 'moteur/lieux.js', 'utf8');
for (const a of A) if (!lieux.includes('\n  ' + a.d + ': ')) dit(a.id, 'decor inconnu', a.d);
for (const m of MONDES) if (!lieux.includes('\n  ' + m.slice(6) + ': ')) dit('monde inconnu', m);
if (new Set(A.map(a => a.d)).size !== A.length || new Set(MONDES).size !== MONDES.length) dit('DECOR EN DOUBLE');
if (MONDES.length < A.length / 3 * 2) dit('pas assez de mondes');
console.log(A.length, 'anecdotes,', ko, 'problemes');

if (process.argv[2] === 'maquettes') {
  for (let i = 0; i + 2 < A.length; i += 3) {
    const d = R + 'episodes/test' + i / 3 + '/';
    fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(d + 'script.json', JSON.stringify(compose(A.slice(i, i + 3), new Set(MONDES.slice(0, i / 3 * 2)))));
  }
}
process.exit(ko ? 1 : 0);

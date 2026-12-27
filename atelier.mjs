import fs from 'fs';
import { createHash } from 'crypto';
import { spawnSync } from 'child_process';
import { ANECDOTES } from './anecdotes.mjs';
import { choisir, compose, genre, lieuxPris, restantes, MONDES } from './compose.mjs';

const R = import.meta.dirname + '/';
const FICHIERS = ['anecdotes.mjs', 'moteur/lieux.js'];
const CIBLE = 6, MAX = 3;
const [ordre, nombre] = process.argv.slice(2);
const git = (...a) => spawnSync('git', a, { cwd: R, encoding: 'utf8' });
const node = (...a) => spawnSync(process.execPath, a, { cwd: R, encoding: 'utf8' });
const empreinte = () => createHash('sha256').update(FICHIERS.map(f => fs.readFileSync(R + f)).join('\n')).digest('hex');
const arret = m => { console.log('STOP : ' + m); process.exit(1); };

const series = g => {
  let l = restantes().filter(a => genre(a) === g), n = 0;
  while (true) {
    const x = choisir(l);
    if (x.length < 3) return n;
    l = l.filter(a => !x.includes(a));
    n++;
  }
};
export const stock = () => {
  const pris = lieuxPris(), a = series('anecdote'), t = series('theorie');
  const m = MONDES.filter(x => !pris.has(x)).length / 2 | 0;
  return { a, t, m, total: Math.min(a + t, m) };
};

if (ordre === 'etat') {
  const s = stock();
  console.log('videos en stock', s.total, ': anecdotes', s.a, ', theories', s.t, ', mondes pour', s.m);
  let a = 0, t = 0;
  while (a + t < MAX && (s.a + a < CIBLE || s.t + t < CIBLE)) if (s.t + t <= s.a + a) t++; else a++;
  console.log('A FAIRE', a + t, ':', a, 'videos d\'anecdotes et', t, 'videos de theories');
  console.log('anecdotes deja prises :\n' + ANECDOTES.map(a => a.id + ' : ' + a.ti).join('\n'));
  console.log('lieux deja pris :', ANECDOTES.map(a => a.d).join(' '));
  console.log('mondes deja pris :', MONDES.map(m => m.slice(6)).join(' '));
}

if (ordre === 'voir') {
  const n = +nombre;
  if (!(n >= 1 && n <= MAX)) arret('indique le nombre de videos ajoutees, de 1 a ' + MAX);
  const v = node('verif.mjs');
  console.log(v.stdout + v.stderr);
  if (v.status) arret('corrige les problemes ci-dessus');
  let ok = true;
  for (let i = 0; i < n; i++) {
    const s = 'test' + i, d = R + 'episodes/' + s + '/';
    const l = ANECDOTES.slice(-3 * n).slice(i * 3, i * 3 + 3), m = MONDES.slice(-2 * n).slice(i * 2, i * 2 + 2);
    fs.rmSync(d, { recursive: true, force: true });
    fs.mkdirSync(d, { recursive: true });
    if (new Set(l.map(genre)).size > 1) { console.log(s, 'melange anecdotes et theories : les ajouter par groupes de 3'); ok = false; }
    if (choisir(l).length < 3) { console.log(s, 'deux anecdotes de cette video ont les memes personnages'); ok = false; }
    fs.writeFileSync(d + 'script.json', JSON.stringify(compose(l, new Set(MONDES.filter(x => !m.includes(x))))));
    const a = node('voix.mjs', s, 'maquette'), b = a.status ? a : node('rendu.mjs', s, 'essai');
    const bien = !b.status && b.stdout.includes('planche ok') && fs.existsSync(d + 'planche.jpg');
    console.log(s, bien ? 'image a regarder : episodes/' + s + '/planche.jpg' : 'ERREUR ' + (a.status ? a.stdout + a.stderr : b.stdout + b.stderr).slice(-1500));
    ok &&= bien;
  }
  if (!ok) arret('corrige puis relance');
  fs.writeFileSync(R + 'episodes/test0/vu.txt', empreinte());
}

if (ordre === 'envoyer') {
  const vu = R + 'episodes/test0/vu.txt';
  if (!fs.existsSync(vu) || fs.readFileSync(vu, 'utf8') !== empreinte()) arret('relance « voir » et regarde les images avant d\'envoyer');
  if (node('verif.mjs').status) arret('verif.mjs signale des problemes');
  const change = git('status', '--porcelain').stdout.split('\n').filter(Boolean).map(x => x.slice(3));
  if (!change.length) arret('rien a envoyer');
  const interdit = change.filter(f => !FICHIERS.includes(f));
  if (interdit.length) arret('fichiers a ne pas modifier : ' + interdit.join(' '));
  for (const l of git('diff', '--numstat', 'HEAD').stdout.trim().split('\n')) if (+l.split('\t')[1]) arret('des lignes existantes ont ete changees ou supprimees : ' + l);
  git('add', ...FICHIERS);
  const c = git('commit', '-m', 'stock : nouvelles anecdotes et nouveaux decors');
  if (c.status) arret('commit : ' + c.stdout + c.stderr);
  for (let i = 0; i < 4; i++) {
    const p = git('push', 'origin', 'HEAD:main');
    if (!p.status) { console.log('ENVOYE, videos en stock', stock().total); process.exit(0); }
    console.log(p.stderr.slice(-300));
    git('pull', '--rebase', 'origin', 'main');
    await new Promise(r => setTimeout(r, 5000));
  }
  arret('GitHub refuse l\'envoi');
}

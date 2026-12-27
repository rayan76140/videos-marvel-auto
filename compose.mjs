import fs from 'fs';
import { ANECDOTES } from './anecdotes.mjs';

const R = import.meta.dirname + '/';
const FAN = { haut: '#2f68b8', bas: '#34406a', cheveux: '#4a2a18', cape: '#b8281f', chaussures: '#d8d0c0', yeux: '#4a6a3a' };
export const MONDES = [...fs.readFileSync(R + 'moteur/lieux.js', 'utf8').split('const MONDES = {')[1].matchAll(/^  (\w+): /gm)].map(m => 'monde_' + m[1]);
const NOMS = ['un', 'deux', 'trois'];
const DEBUTS = [
  'Trois *secrets* Marvel que même les vrais fans ont ratés.',
  'Trois anecdotes Marvel qui vont te *retourner* le cerveau.',
  'Si tu connais ces trois *secrets* Marvel, tu es un vrai fan.',
  'Trois secrets Marvel que *personne* ne raconte.',
  'Tu crois tout savoir sur Marvel ? Voici trois *secrets*.'
];
const DEBUTS_THEORIES = [
  'Trois *théories* Marvel qui changent tout.',
  'Et si Marvel nous *cachait* des choses ? Voici trois théories.',
  'Trois théories Marvel *complètement* folles, mais qui se tiennent.',
  'Après ces trois *théories*, tu ne verras plus Marvel pareil.'
];
const scripts = () => {
  const d = R + 'episodes/';
  return fs.existsSync(d) ? fs.readdirSync(d).filter(s => !/^test\d/.test(s) && fs.existsSync(d + s + '/script.json')).map(s => JSON.parse(fs.readFileSync(d + s + '/script.json', 'utf8'))) : [];
};
export const genre = a => a.genre || 'anecdote';

export const utilisees = () => {
  const d = R + 'episodes/';
  return fs.existsSync(d) ? fs.readdirSync(d).filter(s => !/^test\d/.test(s) && fs.existsSync(d + s + '/script.json')).flatMap(s => JSON.parse(fs.readFileSync(d + s + '/script.json', 'utf8')).anecdotes || []) : [];
};

export const lieuxPris = () => {
  const d = R + 'episodes/';
  return new Set(fs.readdirSync(d).filter(s => !/^test\d/.test(s) && fs.existsSync(d + s + '/script.json')).flatMap(s => (JSON.parse(fs.readFileSync(d + s + '/script.json', 'utf8')).sections || []).map(x => x.decor)));
};

export const restantes = () => { const u = new Set(utilisees()); return ANECDOTES.filter(a => !u.has(a.id)); };

export const choisir = l => {
  const type = a => JSON.stringify(a.a) + JSON.stringify(a.b);
  const r = [];
  for (const a of l) if (r.length < 3 && !r.some(x => x.d === a.d || type(x) === type(a))) r.push(a);
  return r;
};

export const suivante = (l = restantes()) => {
  const s = scripts().filter(x => x.anecdotes), t = s.filter(x => x.genre === 'theorie').length;
  const ordre = t < s.length - t ? ['theorie', 'anecdote'] : ['anecdote', 'theorie'];
  const choix = ordre.map(g => choisir(l.filter(a => genre(a) === g)));
  return choix.find(x => x.length === 3) || [];
};

export const compose = (liste = suivante(), pris = lieuxPris()) => {
  const libres = MONDES.filter(m => !pris.has(m));
  if (libres.length < 2) throw Error('PLUS ASSEZ DE DECORS');
  if (liste.length < 3) throw Error('PLUS ASSEZ D\'ANECDOTES');
  const [x, y, z] = liste, th = genre(x) === 'theorie', n = scripts().filter(s => s.anecdotes && (s.genre === 'theorie') === th).length;
  const secret = (s, i) => ({
    decor: s.d, a: s.a, b: s.b, objet: s.o, objetB: s.ob, arrive: s.arr,
    lignes: s.l.map(([t, a, b, e], k) => ({ t: k ? t : `${th ? 'Théorie' : 'Secret'} numéro ${NOMS[i]} : ${t}`, a, b, ...e }))
  });
  return {
    genre: th ? 'theorie' : 'anecdote',
    anecdotes: liste.map(a => a.id),
    sujet: liste.map(a => a.ti).join(' / '),
    titre_youtube: (x.ti + (th ? ' ? 3 théories Marvel' : ' (et 2 autres secrets Marvel)')).slice(0, 100),
    legende: th ? `${x.ti} ? Et la théorie numéro 3 est encore plus folle. Tu y crois ? Théories de fans, rien d'officiel. Vidéo de fan, non officielle. #marvel #mcu #theorie #cinema #comics` : `${x.ti} ! Et le numéro 3 est encore plus fou. Tu en connaissais combien ? Vidéo de fan, non officielle. #marvel #mcu #anecdotes #cinema #comics`,
    miniature_ms: 2000,
    sections: [
      { decor: libres[0], nombre: '3', a: FAN, objet: 'comics', lignes: [{ t: th ? DEBUTS_THEORIES[n % DEBUTS_THEORIES.length] : DEBUTS[n % DEBUTS.length], a: 'surpris raconte@secrets raconte@marvel' }, { t: (th ? 'Et la dernière : ' : 'Et le dernier, ') + z.te, a: 'chuchote', plan: 'duo' }] },
      ...liste.map(secret),
      { decor: libres[1], nombre: '?/3', a: FAN, lignes: [{ t: th ? 'Alors, tu crois à *combien* de théories sur trois ?' : 'Alors, tu en connaissais *combien* sur trois ?', a: 'hausse' }, { t: th ? 'Donne ta *théorie* en commentaire, et abonne-toi pour la suite !' : 'Dis-le en *commentaire*, et abonne-toi pour la suite !', a: 'montre fete@abonne', plan: 'duo' }] }
    ]
  };
};

export const ecrire = () => {
  const s = compose(), slug = s.anecdotes[0];
  fs.mkdirSync(R + 'episodes/' + slug, { recursive: true });
  fs.writeFileSync(R + 'episodes/' + slug + '/script.json', JSON.stringify(s, null, 1));
  return slug;
};

if (process.argv[1] === import.meta.filename) {
  if (process.argv[2] === 'reste') console.log('anecdotes restantes', restantes().length, 'soit', restantes().length / 3 | 0, 'videos');
  else console.log(ecrire());
}
